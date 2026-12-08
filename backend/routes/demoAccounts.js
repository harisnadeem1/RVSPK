
import express from "express";
import {
  verifyToken,
  requireAdmin,
} from "../middleware/auth.js";

import {
  createDemoAccount,
  getDemoAccounts,
  updateDemoAccountStatus,
  submitPmexCredentials,
} from "../controllers/demoAccountController.js";

const router = express.Router();

// Public: customer submits a demo account request
router.post("/", createDemoAccount);

// Admin: view demo account requests
router.get(
  "/",
  verifyToken,
  requireAdmin,
  getDemoAccounts
);

// Admin: update request status and comment
router.patch(
  "/:id/status",
  verifyToken,
  requireAdmin,
  updateDemoAccountStatus
);

// Admin: save PMEX credentials and email them to customer
router.post(
  "/:id/credentials",
  verifyToken,
  requireAdmin,
  submitPmexCredentials
);

export default router;
