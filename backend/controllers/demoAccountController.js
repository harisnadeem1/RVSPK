
import pool from "../config/db.js";
import { sendDemoAccountEmail } from "../services/demoAccountEmail.js";
import { sendDemoAccountThankYouEmail } from "../services/demoAccountThankYouEmail.js";
import { sendDiscordNotification } from "../utils/discordNotifier.js";

// Update request status and admin comment
export const updateDemoAccountStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, comment } = req.body;

    const allowedStatuses = [
      "pending",
      "in_process",
      "closed",
      "rejected",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const result = await pool.query(
      `
      UPDATE demo_accounts
      SET
        status = $1,
        admin_comment = $2,
        status_updated_by = $3,
        status_updated_at = NOW()
      WHERE id = $4
      RETURNING *
      `,
      [
        status,
        comment?.trim() || null,
        req.user.id,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Demo account not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Demo account updated successfully",
      account: result.rows[0],
    });
  } catch (error) {
    console.error("Update demo account status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update demo account",
    });
  }
};


// Get all demo account requests
export const getDemoAccounts = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        da.id,
        da.first_name,
        da.last_name,
        da.email,
        da.phone,
        da.dummy_email,
        da.dummy_phone,
        da.pmex_login,
        da.pmex_password,
        da.status,
        da.admin_comment,
        da.status_updated_at,
        da.status_updated_by,
        da.created_at,

        u.full_name AS status_updated_by_name,
        u.email AS status_updated_by_email

      FROM demo_accounts da

      LEFT JOIN users u
        ON da.status_updated_by = u.id

      ORDER BY da.created_at DESC
    `);

    return res.status(200).json({
      success: true,
      accounts: result.rows,
    });
  } catch (error) {
    console.error("Get demo accounts error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch demo accounts",
    });
  }
};


// Generate random dummy phone number
function generateRandomNumber() {
  return Array.from(
    { length: 10 },
    () => Math.floor(Math.random() * 10)
  ).join("");
}


// Customer submits a demo account request
export const createDemoAccount = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
    } = req.body;

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !phone?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 1. Save customer details
    const result = await pool.query(
      `
      INSERT INTO demo_accounts
      (first_name, last_name, email, phone)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        firstName.trim(),
        lastName.trim(),
        email.trim(),
        phone.trim(),
      ]
    );

    const customer = result.rows[0];

    // 2. Send Discord notification
    void sendDiscordNotification({
      type: "Demo Account Request",
      name: `${customer.first_name} ${customer.last_name}`,
      email: customer.email,
      phone: customer.phone,
      details: `Demo request ID: ${customer.id}`,
    }).catch((error) => {
      console.error("Discord notification error:", error);
    });

    // 3. Generate dummy details
    const shortId = String(customer.id)
      .replaceAll("-", "")
      .slice(0, 8);

    const cleanFirstName = customer.first_name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    const cleanLastName = customer.last_name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    const dummyEmail =
      `${cleanFirstName}.${cleanLastName}.${shortId}@gmail.com`;

    const dummyPhone = generateRandomNumber();

    // 4. Save dummy details
    await pool.query(
      `
      UPDATE demo_accounts
      SET
        dummy_email = $1,
        dummy_phone = $2
      WHERE id = $3
      `,
      [
        dummyEmail,
        dummyPhone,
        customer.id,
      ]
    );

    return res.status(201).json({
      success: true,
      message:
        "Your demo account request has been received. Our team will process it and email your credentials.",
    });
  } catch (error) {
    console.error("Create demo account error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit demo account request",
    });
  }
};


// Admin manually submits PMEX credentials

export const submitPmexCredentials = async (req, res) => {
  try {
    const { id } = req.params;
    const { login, password } = req.body;

    if (
      typeof login !== "string" ||
      typeof password !== "string" ||
      !login.trim() ||
      !password.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "PMEX login and password are required",
      });
    }

    // 1. Find customer request
    const result = await pool.query(
      `
      SELECT
        id,
        first_name,
        email,
        pmex_login,
        pmex_password
      FROM demo_accounts
      WHERE id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Demo account not found",
      });
    }

    const customer = result.rows[0];

    // 2. Save PMEX credentials without changing status
    await pool.query(
      `
      UPDATE demo_accounts
      SET
        pmex_login = $1,
        pmex_password = $2
      WHERE id = $3
      `,
      [
        login.trim(),
        password.trim(),
        id,
      ]
    );

    // 3. Email credentials to customer
    try {
      await sendDemoAccountEmail({
        email: customer.email,
        firstName: customer.first_name,
        login: login.trim(),
        password: password.trim(),
      });
    } catch (emailError) {
      console.error("PMEX credentials email error:", emailError);

      return res.status(502).json({
        success: false,
        credentialsSaved: true,
        message:
          "Credentials were saved, but the email could not be sent. Please try again.",
      });
    }

    // 4. Send thank-you email
    try {
      await sendDemoAccountThankYouEmail({
        email: customer.email,
        firstName: customer.first_name,
      });
    } catch (thankYouError) {
      console.error("Thank-you email error:", thankYouError);
    }

    return res.status(200).json({
      success: true,
      message:
        "PMEX credentials saved and emailed successfully.",
    });

  } catch (error) {
    console.error("Submit PMEX credentials error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit PMEX credentials",
    });
  }
};

