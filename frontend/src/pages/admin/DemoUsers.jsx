
import React, { useEffect, useMemo, useState } from 'react';

import {
  Users,
  Search,
  RefreshCw,
  Mail,
  Phone,
  UserRound,
  KeyRound,
  CalendarDays,
  Eye,
  EyeOff,
  Copy,
  CheckCircle2,
  FileDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  Settings,
  X,
  MessageSquare,
  UserCheck,
  Clock,
  Loader2,
} from 'lucide-react';

import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const API_URL = import.meta.env.VITE_API_URL;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const STATUS_OPTIONS = [
  {
    value: 'pending',
    label: 'Pending',
  },
  {
    value: 'in_process',
    label: 'In Process',
  },
  {
    value: 'closed',
    label: 'Closed',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
];

const getStatusLabel = (status) => {
  const option = STATUS_OPTIONS.find(
    (item) => item.value === status
  );

  return option?.label || status || 'Pending';
};

const getStatusClasses = (status) => {
  switch (status) {
    case 'in_process':
      return 'bg-blue-500/10 text-blue-600 border-blue-500/20';

    case 'closed':
      return 'bg-green-500/10 text-green-600 border-green-500/20';

    case 'rejected':
      return 'bg-red-500/10 text-red-600 border-red-500/20';

    case 'pending':
    default:
      return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
  }
};

function DemoUsers() {
  const { authFetch } = useAdminAuth();

  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');

  const [selectedMonth, setSelectedMonth] =
    useState('all');

  const [selectedYear, setSelectedYear] =
    useState('all');

  const [selectedStatus, setSelectedStatus] =
    useState('all');

  const [sortBy, setSortBy] =
    useState('newest');

  const [currentPage, setCurrentPage] =
    useState(1);

  const [itemsPerPage, setItemsPerPage] =
    useState(10);

  const [visiblePasswords, setVisiblePasswords] =
    useState({});

  const [copiedField, setCopiedField] =
    useState(null);

  // Manage Modal
  const [selectedAccount, setSelectedAccount] =
    useState(null);

  const [editStatus, setEditStatus] =
    useState('pending');

  const [adminComment, setAdminComment] =
    useState('');

  const [saving, setSaving] =
    useState(false);

  const [saveError, setSaveError] =
    useState('');

  const [saveSuccess, setSaveSuccess] =
    useState('');

  // PMEX credentials
  const [pmexLogin, setPmexLogin] = useState('');
  const [pmexPassword, setPmexPassword] = useState('');
  const [sendingCredentials, setSendingCredentials] = useState(false);
  const [credentialsError, setCredentialsError] = useState('');

  // ─────────────────────────────────────────────
  // Fetch Accounts
  // ─────────────────────────────────────────────

  const fetchAccounts = async () => {
    try {
      setLoading(true);

      const response = await authFetch(
        `${API_URL}/api/demo-accounts`
      );

      if (!response) return;

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          'Failed to fetch demo accounts'
        );
      }

      setAccounts(data.accounts || []);

    } catch (error) {
      console.error(
        'Fetch demo accounts error:',
        error
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  // ─────────────────────────────────────────────
  // Manage Modal
  // ─────────────────────────────────────────────

  const openManageModal = (account) => {
    setSelectedAccount(account);

    setEditStatus(
      account.status || 'pending'
    );

    setAdminComment(
      account.admin_comment || ''
    );

    setPmexLogin(account.pmex_login || '');
    setPmexPassword(account.pmex_password || '');

    setSaveError('');
    setSaveSuccess('');
    setCredentialsError('');
  };

  const closeManageModal = () => {
    if (saving || sendingCredentials) return;

    setSelectedAccount(null);
    setEditStatus('pending');
    setAdminComment('');
    setPmexLogin('');
    setPmexPassword('');
    setSaveError('');
    setSaveSuccess('');
    setCredentialsError('');
  };

  const handleSendCredentials = async () => {
    if (!selectedAccount) return;

    if (!pmexLogin.trim() || !pmexPassword.trim()) {
      setCredentialsError('Enter both the PMEX login and password.');
      return;
    }

    try {
      setSendingCredentials(true);
      setCredentialsError('');

      const response = await authFetch(
        `${API_URL}/api/demo-accounts/${selectedAccount.id}/credentials`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            login: pmexLogin.trim(),
            password: pmexPassword.trim(),
          }),
        }
      );

      if (!response) {
        throw new Error('No response received from server');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Failed to send PMEX credentials'
        );
      }

      await fetchAccounts();
      setSelectedAccount(null);
    } catch (error) {
      console.error('Send PMEX credentials error:', error);
      setCredentialsError(
        error.message || 'Failed to send PMEX credentials'
      );
    } finally {
      setSendingCredentials(false);
    }
  };

  const handleSaveChanges = async () => {
    if (!selectedAccount) return;

    try {
      setSaving(true);
      setSaveError('');
      setSaveSuccess('');

      const response = await authFetch(
        `${API_URL}/api/demo-accounts/${selectedAccount.id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            status: editStatus,
            comment: adminComment,
          }),
        }
      );

      if (!response) {
        throw new Error(
          'No response received from server'
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          'Failed to update demo account'
        );
      }

      setSaveSuccess(
        'Demo account updated successfully.'
      );

      // Refresh so Updated By name and timestamp
      // come directly from the server.
      await fetchAccounts();

      setTimeout(() => {
        setSelectedAccount(null);
        setSaveSuccess('');
      }, 700);

    } catch (error) {
      console.error(
        'Update demo account error:',
        error
      );

      setSaveError(
        error.message ||
        'Failed to update demo account'
      );

    } finally {
      setSaving(false);
    }
  };

  // ─────────────────────────────────────────────
  // Available Years
  // ─────────────────────────────────────────────

  const availableYears = useMemo(() => {
    const years = accounts
      .map((account) => {
        const date = new Date(
          account.created_at
        );

        return date.getFullYear();
      })
      .filter((year) => !Number.isNaN(year));

    return [...new Set(years)]
      .sort((a, b) => b - a);

  }, [accounts]);

  // ─────────────────────────────────────────────
  // Search + Filter + Sort
  // ─────────────────────────────────────────────

  const filteredAccounts = useMemo(() => {
    let result = [...accounts];

    const query = search
      .toLowerCase()
      .trim();

    if (query) {
      result = result.filter((account) => {
        return [
          account.first_name,
          account.last_name,
          account.email,
          account.phone,
          account.pmex_login,
          account.status,
          account.status_updated_by_name,
          account.admin_comment,
        ].some((value) =>
          value
            ?.toString()
            .toLowerCase()
            .includes(query)
        );
      });
    }

    if (selectedMonth !== 'all') {
      result = result.filter((account) => {
        const date = new Date(
          account.created_at
        );

        return (
          date.getMonth() ===
          Number(selectedMonth)
        );
      });
    }

    if (selectedYear !== 'all') {
      result = result.filter((account) => {
        const date = new Date(
          account.created_at
        );

        return (
          date.getFullYear() ===
          Number(selectedYear)
        );
      });
    }

    if (selectedStatus !== 'all') {
      result = result.filter(
        (account) =>
          account.status === selectedStatus
      );
    }

    result.sort((a, b) => {
      if (sortBy === 'oldest') {
        return (
          new Date(a.created_at) -
          new Date(b.created_at)
        );
      }

      if (sortBy === 'name-asc') {
        const nameA =
          `${a.first_name || ''} ${a.last_name || ''}`;

        const nameB =
          `${b.first_name || ''} ${b.last_name || ''}`;

        return nameA.localeCompare(nameB);
      }

      if (sortBy === 'name-desc') {
        const nameA =
          `${a.first_name || ''} ${a.last_name || ''}`;

        const nameB =
          `${b.first_name || ''} ${b.last_name || ''}`;

        return nameB.localeCompare(nameA);
      }

      return (
        new Date(b.created_at) -
        new Date(a.created_at)
      );
    });

    return result;

  }, [
    accounts,
    search,
    selectedMonth,
    selectedYear,
    selectedStatus,
    sortBy,
  ]);

  // ─────────────────────────────────────────────
  // Pagination
  // ─────────────────────────────────────────────

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredAccounts.length /
      itemsPerPage
    )
  );

  const paginatedAccounts = useMemo(() => {
    const startIndex =
      (currentPage - 1) *
      itemsPerPage;

    return filteredAccounts.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  }, [
    filteredAccounts,
    currentPage,
    itemsPerPage,
  ]);

  useEffect(() => {
    setCurrentPage(1);

  }, [
    search,
    selectedMonth,
    selectedYear,
    selectedStatus,
    sortBy,
    itemsPerPage,
  ]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }

  }, [currentPage, totalPages]);

  // ─────────────────────────────────────────────
  // Password
  // ─────────────────────────────────────────────

  const togglePassword = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // ─────────────────────────────────────────────
  // Copy
  // ─────────────────────────────────────────────

  const copyText = async (
    text,
    field
  ) => {
    if (!text) return;

    try {
      await navigator.clipboard
        .writeText(text);

      setCopiedField(field);

      setTimeout(() => {
        setCopiedField(null);
      }, 1500);

    } catch (error) {
      console.error(
        'Copy failed:',
        error
      );
    }
  };

  // ─────────────────────────────────────────────
  // Date Format
  // ─────────────────────────────────────────────

  const formatDate = (date) => {
    if (!date) return '—';

    return new Date(date)
      .toLocaleString(
        'en-PK',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }
      );
  };

  // ─────────────────────────────────────────────
  // PDF Export
  // ─────────────────────────────────────────────

  const exportPDF = () => {
    if (filteredAccounts.length === 0) {
      return;
    }

    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    let filterTitle =
      'All Demo Users';

    if (
      selectedMonth !== 'all' &&
      selectedYear !== 'all'
    ) {
      filterTitle =
        `${MONTHS[
          Number(selectedMonth)
        ]} ${selectedYear}`;

    } else if (
      selectedMonth !== 'all'
    ) {
      filterTitle =
        MONTHS[
          Number(selectedMonth)
        ];

    } else if (
      selectedYear !== 'all'
    ) {
      filterTitle =
        selectedYear;
    }

    if (selectedStatus !== 'all') {
      filterTitle +=
        ` - ${getStatusLabel(selectedStatus)}`;
    }

    doc.setFontSize(18);

    doc.text(
      'Right Vision Securities',
      14,
      15
    );

    doc.setFontSize(13);

    doc.text(
      'PMEX Demo Account Users',
      14,
      23
    );

    doc.setFontSize(9);

    doc.text(
      `Filter: ${filterTitle}`,
      14,
      30
    );

    doc.text(
      `Total Records: ${filteredAccounts.length}`,
      14,
      35
    );

    doc.text(
      `Generated: ${new Date()
        .toLocaleString('en-PK')}`,
      14,
      40
    );

    autoTable(doc, {
      startY: 47,

      head: [[
        '#',
        'Name',
        'Email',
        'Phone',
        'PMEX Login',
        'Status',
        'Updated By',
        'Created',
      ]],

      body: filteredAccounts.map(
        (account, index) => [
          index + 1,

          `${account.first_name || ''} ${
            account.last_name || ''
          }`.trim(),

          account.email || '—',

          account.phone || '—',

          account.pmex_login || '—',

          getStatusLabel(
            account.status
          ),

          account.status_updated_by_name ||
            '—',

          account.created_at
            ? new Date(
                account.created_at
              ).toLocaleDateString(
                'en-PK',
                {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                }
              )
            : '—',
        ]
      ),

      styles: {
        fontSize: 7.5,
        cellPadding: 2.2,
        overflow: 'linebreak',
      },

      headStyles: {
        fontStyle: 'bold',
      },

      margin: {
        left: 10,
        right: 10,
      },

      didDrawPage: () => {
        const pageCount =
          doc.internal
            .getNumberOfPages();

        doc.setFontSize(8);

        doc.text(
          `Page ${pageCount}`,
          doc.internal.pageSize
            .getWidth() - 28,
          doc.internal.pageSize
            .getHeight() - 8
        );
      },
    });

    let fileName =
      'demo-users-all';

    if (
      selectedMonth !== 'all'
    ) {
      fileName +=
        `-${MONTHS[
          Number(selectedMonth)
        ].toLowerCase()}`;
    }

    if (
      selectedYear !== 'all'
    ) {
      fileName +=
        `-${selectedYear}`;
    }

    if (
      selectedStatus !== 'all'
    ) {
      fileName +=
        `-${selectedStatus}`;
    }

    if (search.trim()) {
      fileName +=
        '-search-results';
    }

    doc.save(
      `${fileName}.pdf`
    );
  };

  // ─────────────────────────────────────────────
  // Clear Filters
  // ─────────────────────────────────────────────

  const clearFilters = () => {
    setSearch('');
    setSelectedMonth('all');
    setSelectedYear('all');
    setSelectedStatus('all');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const hasFilters =
    search ||
    selectedMonth !== 'all' ||
    selectedYear !== 'all' ||
    selectedStatus !== 'all' ||
    sortBy !== 'newest';

  // ─────────────────────────────────────────────
  // Summary Counts
  // ─────────────────────────────────────────────

  const pendingCount =
    accounts.filter(
      (account) =>
        account.status === 'pending'
    ).length;

  const inProcessCount =
    accounts.filter(
      (account) =>
        account.status === 'in_process'
    ).length;

  const closedCount =
    accounts.filter(
      (account) =>
        account.status === 'closed'
    ).length;

  const rejectedCount =
    accounts.filter(
      (account) =>
        account.status === 'rejected'
    ).length;

  const accountCreatedCount =
    accounts.filter(
      (account) =>
        account.pmex_login &&
        account.pmex_password
    ).length;

  // ─────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────

  return (
    <AdminLayout>

      <div className="max-w-[1600px] mx-auto">

        {/* Header */}
        <div className="mb-6">

          <div className="
            flex flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-4
          ">

            <div className="flex items-center gap-3">

              <div className="
                h-10
                w-10
                bg-accent/10
                rounded-xl
                flex
                items-center
                justify-center
                flex-shrink-0
              ">
                <Users className="h-5 w-5 text-accent" />
              </div>

              <div>

                <h2 className="
                  text-xl
                  sm:text-2xl
                  font-bold
                  text-foreground
                  leading-tight
                ">
                  Demo Users
                </h2>

                <p className="
                  text-sm
                  text-muted-foreground
                ">
                  View and manage PMEX demo account requests
                </p>

              </div>

            </div>

            <Button
              variant="outline"
              onClick={fetchAccounts}
              disabled={loading}
            >

              <RefreshCw
                className={`
                  h-4
                  w-4
                  mr-2
                  ${
                    loading
                      ? 'animate-spin'
                      : ''
                  }
                `}
              />

              Refresh

            </Button>

          </div>

        </div>

        {/* Summary Cards */}
        <div className="
          grid
          grid-cols-2
          md:grid-cols-3
          xl:grid-cols-5
          gap-4
          mb-6
        ">

          <SummaryCard
            label="Total Users"
            value={accounts.length}
            stripe="bg-accent"
          />

          <SummaryCard
            label="Pending"
            value={pendingCount}
            stripe="bg-yellow-500"
          />

          <SummaryCard
            label="In Process"
            value={inProcessCount}
            stripe="bg-blue-500"
          />

          <SummaryCard
            label="Closed"
            value={closedCount}
            stripe="bg-green-500"
          />

          <SummaryCard
            label="Rejected"
            value={rejectedCount}
            stripe="bg-red-500"
          />

         

        </div>

        {/* Main Card */}
        <div className="
          bg-card
          rounded-2xl
          border
          border-border
          overflow-hidden
        ">

          <div className="
            h-1
            w-full
            bg-gradient-to-r
            from-accent/60
            via-accent
            to-accent/60
          " />

          {/* Toolbar */}
          <div className="
            p-4
            sm:p-5
            border-b
            border-border
          ">

            <div className="flex flex-col gap-4">

              <div className="
                flex
                flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-3
              ">

                <div>

                  <h3 className="
                    text-sm
                    font-semibold
                    text-foreground
                  ">
                    Demo Account Requests
                  </h3>

                  <p className="
                    text-xs
                    text-muted-foreground
                    mt-0.5
                  ">
                    {filteredAccounts.length}{' '}
                    record
                    {
                      filteredAccounts.length !== 1
                        ? 's'
                        : ''
                    }{' '}
                    found
                  </p>

                </div>

                <div className="
                  flex
                  flex-col
                  sm:flex-row
                  gap-2
                ">

                  <div className="
                    relative
                    w-full
                    sm:w-72
                  ">

                    <Search
                      className="
                        absolute
                        left-3
                        top-1/2
                        -translate-y-1/2
                        h-4
                        w-4
                        text-muted-foreground
                      "
                    />

                    <Input
                      type="text"
                      placeholder="Search users..."
                      value={search}
                      onChange={(e) =>
                        setSearch(
                          e.target.value
                        )
                      }
                      className="pl-9"
                    />

                  </div>

                  <Button
                    onClick={exportPDF}
                    disabled={
                      filteredAccounts.length === 0
                    }
                    className="
                      bg-accent
                      text-accent-foreground
                      hover:bg-accent/90
                    "
                  >

                    <FileDown className="h-4 w-4 mr-2" />

                    Export PDF

                  </Button>

                </div>

              </div>

              {/* Filters */}
              <div className="
                flex
                flex-wrap
                items-center
                gap-2
              ">

                <div className="
                  flex
                  items-center
                  gap-2
                  text-xs
                  text-muted-foreground
                  mr-1
                ">

                  <Filter className="h-4 w-4" />

                  Filters

                </div>

                {/* Status */}
                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(
                      e.target.value
                    )
                  }
                  className="
                    h-9
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    text-sm
                    text-foreground
                    focus:outline-none
                    focus:ring-2
                    focus:ring-ring
                  "
                >
                  <option value="all">
                    All Statuses
                  </option>

                  {STATUS_OPTIONS.map(
                    (status) => (
                      <option
                        key={status.value}
                        value={status.value}
                      >
                        {status.label}
                      </option>
                    )
                  )}
                </select>

                {/* Month */}
                <select
                  value={selectedMonth}
                  onChange={(e) =>
                    setSelectedMonth(
                      e.target.value
                    )
                  }
                  className="
                    h-9
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    text-sm
                    text-foreground
                  "
                >

                  <option value="all">
                    All Months
                  </option>

                  {MONTHS.map(
                    (month, index) => (
                      <option
                        key={month}
                        value={index}
                      >
                        {month}
                      </option>
                    )
                  )}

                </select>

                {/* Year */}
                <select
                  value={selectedYear}
                  onChange={(e) =>
                    setSelectedYear(
                      e.target.value
                    )
                  }
                  className="
                    h-9
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    text-sm
                    text-foreground
                  "
                >

                  <option value="all">
                    All Years
                  </option>

                  {availableYears.map(
                    (year) => (
                      <option
                        key={year}
                        value={year}
                      >
                        {year}
                      </option>
                    )
                  )}

                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value
                    )
                  }
                  className="
                    h-9
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    text-sm
                    text-foreground
                  "
                >

                  <option value="newest">
                    Newest First
                  </option>

                  <option value="oldest">
                    Oldest First
                  </option>

                  <option value="name-asc">
                    Name A-Z
                  </option>

                  <option value="name-desc">
                    Name Z-A
                  </option>

                </select>

                {hasFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                )}

              </div>

            </div>

          </div>

          {/* Loading */}
          {loading ? (

            <div className="
              py-20
              flex
              flex-col
              items-center
              justify-center
            ">

              <RefreshCw
                className="
                  h-6
                  w-6
                  text-accent
                  animate-spin
                  mb-3
                "
              />

              <p className="
                text-sm
                text-muted-foreground
              ">
                Loading demo users...
              </p>

            </div>

          ) : filteredAccounts.length === 0 ? (

            <div className="
              py-20
              text-center
              px-4
            ">

              <div className="
                h-12
                w-12
                rounded-xl
                bg-muted
                flex
                items-center
                justify-center
                mx-auto
                mb-3
              ">

                <Users
                  className="
                    h-5
                    w-5
                    text-muted-foreground
                  "
                />

              </div>

              <h3 className="
                text-sm
                font-semibold
                text-foreground
              ">
                No demo users found
              </h3>

              <p className="
                text-xs
                text-muted-foreground
                mt-1
              ">
                There are currently no matching demo account requests.
              </p>

            </div>

          ) : (

            /* Table */
            <div className="overflow-x-auto">

              <table className="
                w-full
                min-w-[1450px]
              ">

                <thead>

                  <tr className="
                    bg-muted/40
                    border-b
                    border-border
                  ">

                    <TableHeader>
                      User
                    </TableHeader>

                    <TableHeader>
                      Contact
                    </TableHeader>

                    

                    <TableHeader>
                      Status
                    </TableHeader>

                    <TableHeader>
                      Updated By
                    </TableHeader>

                      <TableHeader>
                      Action
                    </TableHeader>

                    <TableHeader>
                      PMEX Login
                    </TableHeader>

                    <TableHeader>
                      Password
                    </TableHeader>

                    <TableHeader>
                      Created
                    </TableHeader>

                  

                  </tr>

                </thead>

                <tbody className="
                  divide-y
                  divide-border
                ">

                  {paginatedAccounts.map(
                    (account) => (

                      <tr
                        key={account.id}
                        className="
                          hover:bg-muted/30
                          transition-colors
                        "
                      >

                        {/* User */}
                        <td className="px-5 py-4">

                          <div className="
                            flex
                            items-center
                            gap-3
                          ">

                            <div className="
                              h-9
                              w-9
                              rounded-xl
                              bg-accent/10
                              flex
                              items-center
                              justify-center
                              flex-shrink-0
                            ">

                              <UserRound
                                className="
                                  h-4
                                  w-4
                                  text-accent
                                "
                              />

                            </div>

                            <div className="min-w-0">

                              <p className="
                                text-sm
                                font-semibold
                                text-foreground
                                whitespace-nowrap
                              ">
                                {account.first_name}{' '}
                                {account.last_name}
                              </p>

                              {account.admin_comment && (
                                <div
                                  className="
                                    flex
                                    items-center
                                    gap-1
                                    mt-1
                                    text-xs
                                    text-muted-foreground
                                    max-w-[180px]
                                  "
                                  title={
                                    account.admin_comment
                                  }
                                >
                                  <MessageSquare className="h-3 w-3 flex-shrink-0" />

                                  <span className="truncate">
                                    {account.admin_comment}
                                  </span>
                                </div>
                              )}

                            </div>

                          </div>

                        </td>

                        {/* Contact */}
                        <td className="px-5 py-4">

                          <div className="space-y-1.5">

                            <div className="
                              flex
                              items-center
                              gap-2
                              text-sm
                              text-foreground
                            ">

                              <Mail className="
                                h-3.5
                                w-3.5
                                text-muted-foreground
                              " />

                              <span>
                                {account.email}
                              </span>

                            </div>

                            <div className="
                              flex
                              items-center
                              gap-2
                              text-xs
                              text-muted-foreground
                            ">

                              <Phone className="h-3.5 w-3.5" />

                              <span>
                                {account.phone}
                              </span>

                            </div>

                          </div>

                        </td>

                      

                        {/* Status */}
                        <td className="px-5 py-4">

                          <span
                            className={`
                              inline-flex
                              items-center
                              px-2.5
                              py-1
                              rounded-full
                              border
                              text-xs
                              font-semibold
                              whitespace-nowrap
                              ${getStatusClasses(
                                account.status
                              )}
                            `}
                          >
                            {getStatusLabel(
                              account.status
                            )}
                          </span>

                        </td>

                        {/* Updated By */}
                        <td className="px-5 py-4">

                          {account.status_updated_by_name ? (

                            <div className="space-y-1">

                              <div className="
                                flex
                                items-center
                                gap-1.5
                                text-sm
                                text-foreground
                              ">

                                <UserCheck className="
                                  h-3.5
                                  w-3.5
                                  text-muted-foreground
                                " />

                                <span className="font-medium">
                                  {
                                    account
                                      .status_updated_by_name
                                  }
                                </span>

                              </div>

                              {account.status_updated_at && (

                                <div className="
                                  flex
                                  items-center
                                  gap-1.5
                                  text-xs
                                  text-muted-foreground
                                  whitespace-nowrap
                                ">

                                  <Clock className="h-3 w-3" />

                                  {formatDate(
                                    account.status_updated_at
                                  )}

                                </div>

                              )}

                            </div>

                          ) : (

                            <span className="
                              text-xs
                              text-muted-foreground
                            ">
                              Not updated
                            </span>

                          )}

                        </td>

                          {/* Action */}
                        <td className="px-5 py-4">

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              openManageModal(
                                account
                              )
                            }
                            className="
                              whitespace-nowrap
                            "
                          >

                            <Settings className="
                              h-3.5
                              w-3.5
                              mr-2
                            " />

                            Manage

                          </Button>

                        </td>

                          {/* Login */}
                        <td className="px-5 py-4">

                          {account.pmex_login ? (

                            <div className="
                              flex
                              items-center
                              gap-2
                            ">

                              <span className="
                                text-sm
                                font-mono
                                text-foreground
                              ">
                                {account.pmex_login}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  copyText(
                                    account.pmex_login,
                                    `login-${account.id}`
                                  )
                                }
                                className="
                                  p-1.5
                                  rounded-md
                                  text-muted-foreground
                                  hover:text-accent
                                  hover:bg-accent/10
                                  transition-colors
                                "
                                title="Copy login"
                              >

                                {copiedField ===
                                `login-${account.id}` ? (

                                  <CheckCircle2
                                    className="
                                      h-3.5
                                      w-3.5
                                      text-green-500
                                    "
                                  />

                                ) : (

                                  <Copy className="h-3.5 w-3.5" />

                                )}

                              </button>

                            </div>

                          ) : (

                            <span className="
                              text-sm
                              text-muted-foreground
                            ">
                              —
                            </span>

                          )}

                        </td>

                        {/* Password */}
                        <td className="px-5 py-4">

                          {account.pmex_password ? (

                            <div className="
                              flex
                              items-center
                              gap-1
                            ">

                              <KeyRound className="
                                h-3.5
                                w-3.5
                                text-muted-foreground
                                mr-1
                              " />

                              <span className="
                                text-sm
                                font-mono
                                text-foreground
                                min-w-[80px]
                              ">
                                {
                                  visiblePasswords[
                                    account.id
                                  ]
                                    ? account.pmex_password
                                    : '••••••••'
                                }
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  togglePassword(
                                    account.id
                                  )
                                }
                                className="
                                  p-1.5
                                  rounded-md
                                  text-muted-foreground
                                  hover:text-accent
                                  hover:bg-accent/10
                                "
                              >

                                {
                                  visiblePasswords[
                                    account.id
                                  ]
                                    ? (
                                      <EyeOff className="h-3.5 w-3.5" />
                                    )
                                    : (
                                      <Eye className="h-3.5 w-3.5" />
                                    )
                                }

                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  copyText(
                                    account.pmex_password,
                                    `password-${account.id}`
                                  )
                                }
                                className="
                                  p-1.5
                                  rounded-md
                                  text-muted-foreground
                                  hover:text-accent
                                  hover:bg-accent/10
                                "
                              >

                                {copiedField ===
                                `password-${account.id}` ? (

                                  <CheckCircle2 className="
                                    h-3.5
                                    w-3.5
                                    text-green-500
                                  " />

                                ) : (

                                  <Copy className="h-3.5 w-3.5" />

                                )}

                              </button>

                            </div>

                          ) : (

                            <span className="
                              text-sm
                              text-muted-foreground
                            ">
                              —
                            </span>

                          )}

                        </td>

                        {/* Created */}
                        <td className="px-5 py-4">

                          <div className="
                            flex
                            items-center
                            gap-2
                            text-xs
                            text-muted-foreground
                            whitespace-nowrap
                          ">

                            <CalendarDays className="
                              h-3.5
                              w-3.5
                            " />

                            {formatDate(
                              account.created_at
                            )}

                          </div>

                        </td>

                      

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

          {/* Pagination */}
          {!loading &&
            filteredAccounts.length > 0 && (

            <div className="
              px-5
              py-3
              border-t
              border-border
              bg-muted/20
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-3
            ">

              <div className="
                flex
                flex-wrap
                items-center
                gap-3
              ">

                <p className="
                  text-xs
                  text-muted-foreground
                ">

                  Showing{' '}

                  {
                    (currentPage - 1) *
                    itemsPerPage +
                    1
                  }

                  {' - '}

                  {
                    Math.min(
                      currentPage *
                      itemsPerPage,
                      filteredAccounts.length
                    )
                  }

                  {' of '}

                  {
                    filteredAccounts.length
                  }

                </p>

                <select
                  value={itemsPerPage}
                  onChange={(e) =>
                    setItemsPerPage(
                      Number(
                        e.target.value
                      )
                    )
                  }
                  className="
                    h-8
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-2
                    text-xs
                    text-foreground
                  "
                >

                  <option value={10}>
                    10 per page
                  </option>

                  <option value={25}>
                    25 per page
                  </option>

                  <option value={50}>
                    50 per page
                  </option>

                  <option value={100}>
                    100 per page
                  </option>

                </select>

              </div>

              <div className="
                flex
                items-center
                gap-2
              ">

                <Button
                  variant="outline"
                  size="sm"
                  disabled={
                    currentPage === 1
                  }
                  onClick={() =>
                    setCurrentPage(
                      (prev) =>
                        Math.max(
                          prev - 1,
                          1
                        )
                    )
                  }
                >

                  <ChevronLeft className="h-4 w-4" />

                </Button>

                <span className="
                  text-xs
                  text-muted-foreground
                  px-2
                  whitespace-nowrap
                ">
                  Page {currentPage}{' '}
                  of{' '}
                  {totalPages}
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  disabled={
                    currentPage ===
                    totalPages
                  }
                  onClick={() =>
                    setCurrentPage(
                      (prev) =>
                        Math.min(
                          prev + 1,
                          totalPages
                        )
                    )
                  }
                >

                  <ChevronRight className="h-4 w-4" />

                </Button>

              </div>

            </div>

          )}

        </div>

      </div>

      {/* ─────────────────────────────────────── */}
      {/* Manage Modal */}
      {/* ─────────────────────────────────────── */}

      {selectedAccount && (

        <div className="
          fixed
          inset-0
          z-50
          flex
          items-center
          justify-center
          overflow-y-auto
          p-3
          sm:p-4
          bg-black/50
          backdrop-blur-sm
        ">

          <div
            className="
              absolute
              inset-0
            "
            onClick={closeManageModal}
          />

          <div className="
            relative
            z-10
            w-full
            max-w-lg
            max-h-[calc(100dvh-1.5rem)]
            flex
            flex-col
            bg-card
            border
            border-border
            rounded-2xl
            shadow-2xl
            overflow-hidden
          ">

            {/* Modal Header */}
            <div className="
              px-5
              sm:px-6
              py-4
              sm:py-5
              border-b
              border-border
              flex-shrink-0
              flex
              items-start
              justify-between
              gap-4
            ">

              <div>

                <h3 className="
                  text-lg
                  font-bold
                  text-foreground
                ">
                  Manage Demo Request
                </h3>

                <p className="
                  text-sm
                  text-muted-foreground
                  mt-1
                ">
                  Add PMEX credentials, update the request status, or leave an admin comment.
                </p>

              </div>

              <button
                type="button"
                onClick={closeManageModal}
                disabled={saving || sendingCredentials}
                className="
                  p-2
                  rounded-lg
                  text-muted-foreground
                  hover:text-foreground
                  hover:bg-muted
                  transition-colors
                "
              >
                <X className="h-4 w-4" />
              </button>

            </div>

            {/* Modal Body */}
            <div className="
              px-5
              sm:px-6
              py-4
              sm:py-5
              space-y-5
              flex-1
              min-h-0
              overflow-y-auto
              overscroll-contain
            ">

              {/* Customer */}
              <div className="
                rounded-xl
                border
                border-border
                bg-muted/30
                p-4
              ">

                <p className="
                  text-xs
                  font-medium
                  text-muted-foreground
                  uppercase
                  tracking-wide
                  mb-2
                ">
                  Customer
                </p>

                <p className="
                  text-sm
                  font-semibold
                  text-foreground
                ">
                  {selectedAccount.first_name}{' '}
                  {selectedAccount.last_name}
                </p>

                <p className="
                  text-xs
                  text-muted-foreground
                  mt-1
                ">
                  {selectedAccount.email}
                </p>

              </div>

              {/* PMEX Credentials */}
              <div className="
                rounded-xl
                border
                border-border
                p-4
                space-y-3
              ">
                <div>
                  <p className="
                    text-sm
                    font-semibold
                    text-foreground
                  ">
                    PMEX Account Credentials
                  </p>
                  <p className="
                    text-xs
                    text-muted-foreground
                    mt-1
                  ">
                    Enter the account details created manually in PMEX. They will be emailed to {selectedAccount.email}.
                  </p>
                </div>

                <div>
                  <label className="
                    block
                    text-xs
                    font-medium
                    text-foreground
                    mb-1.5
                  ">
                    PMEX Login
                  </label>
                  <Input
                    type="text"
                    value={pmexLogin}
                    onChange={(e) => setPmexLogin(e.target.value)}
                    disabled={sendingCredentials}
                    placeholder="Enter PMEX login"
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label className="
                    block
                    text-xs
                    font-medium
                    text-foreground
                    mb-1.5
                  ">
                    PMEX Password
                  </label>
                  <Input
                    type="text"
                    value={pmexPassword}
                    onChange={(e) => setPmexPassword(e.target.value)}
                    disabled={sendingCredentials}
                    placeholder="Enter PMEX password"
                    autoComplete="new-password"
                  />
                </div>

                {credentialsError && (
                  <div className="
                    rounded-lg
                    border
                    border-red-500/20
                    bg-red-500/10
                    px-3
                    py-2.5
                    text-xs
                    text-red-600
                  ">
                    {credentialsError}
                  </div>
                )}

                <Button
                  type="button"
                  onClick={handleSendCredentials}
                  disabled={
                    sendingCredentials ||
                    !pmexLogin.trim() ||
                    !pmexPassword.trim()
                  }
                  className="
                    w-full
                    bg-accent
                    text-accent-foreground
                    hover:bg-accent/90
                  "
                >
                  {sendingCredentials ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving & Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 mr-2" />
                      Save & Send Credentials
                    </>
                  )}
                </Button>
              </div>

              {/* Status */}
              <div>

                <label className="
                  block
                  text-sm
                  font-semibold
                  text-foreground
                  mb-2
                ">
                  Status
                </label>

                <select
                  value={editStatus}
                  onChange={(e) =>
                    setEditStatus(
                      e.target.value
                    )
                  }
                  disabled={saving}
                  className="
                    w-full
                    h-10
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    text-sm
                    text-foreground
                    focus:outline-none
                    focus:ring-2
                    focus:ring-ring
                  "
                >

                  {STATUS_OPTIONS.map(
                    (status) => (
                      <option
                        key={status.value}
                        value={status.value}
                      >
                        {status.label}
                      </option>
                    )
                  )}

                </select>

              </div>

              {/* Comment */}
              <div>

                <label className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  text-foreground
                  mb-2
                ">

                  <MessageSquare className="h-4 w-4" />

                  Admin Comment

                </label>

                <textarea
                  value={adminComment}
                  onChange={(e) =>
                    setAdminComment(
                      e.target.value
                    )
                  }
                  disabled={saving}
                  rows={5}
                  maxLength={2000}
                  placeholder="Add notes about this demo account request..."
                  className="
                    w-full
                    rounded-md
                    border
                    border-input
                    bg-background
                    px-3
                    py-2.5
                    text-sm
                    text-foreground
                    resize-none
                    focus:outline-none
                    focus:ring-2
                    focus:ring-ring
                    placeholder:text-muted-foreground
                  "
                />

                <div className="
                  flex
                  justify-end
                  mt-1
                ">
                  <span className="
                    text-xs
                    text-muted-foreground
                  ">
                    {adminComment.length}/2000
                  </span>
                </div>

              </div>

              {/* Previous Update */}
              {selectedAccount.status_updated_by_name && (

                <div className="
                  rounded-xl
                  border
                  border-border
                  p-4
                ">

                  <p className="
                    text-xs
                    font-medium
                    text-muted-foreground
                    uppercase
                    tracking-wide
                    mb-3
                  ">
                    Last Update
                  </p>

                  <div className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-foreground
                  ">

                    <UserCheck className="
                      h-4
                      w-4
                      text-muted-foreground
                    " />

                    <span>
                      {
                        selectedAccount
                          .status_updated_by_name
                      }
                    </span>

                  </div>

                  {selectedAccount.status_updated_at && (

                    <div className="
                      flex
                      items-center
                      gap-2
                      text-xs
                      text-muted-foreground
                      mt-2
                    ">

                      <Clock className="h-3.5 w-3.5" />

                      {formatDate(
                        selectedAccount
                          .status_updated_at
                      )}

                    </div>

                  )}

                </div>

              )}

              {/* Error */}
              {saveError && (

                <div className="
                  rounded-lg
                  border
                  border-red-500/20
                  bg-red-500/10
                  px-4
                  py-3
                  text-sm
                  text-red-600
                ">
                  {saveError}
                </div>

              )}

              {/* Success */}
              {saveSuccess && (

                <div className="
                  rounded-lg
                  border
                  border-green-500/20
                  bg-green-500/10
                  px-4
                  py-3
                  text-sm
                  text-green-600
                  flex
                  items-center
                  gap-2
                ">

                  <CheckCircle2 className="h-4 w-4" />

                  {saveSuccess}

                </div>

              )}

            </div>

            {/* Modal Footer */}
            <div className="
              px-5
              sm:px-6
              py-3
              sm:py-4
              border-t
              border-border
              bg-muted/20
              flex-shrink-0
              flex
              justify-end
              gap-3
            ">

              <Button
                variant="outline"
                onClick={closeManageModal}
                disabled={saving || sendingCredentials}
              >
                Cancel
              </Button>

              <Button
                onClick={handleSaveChanges}
                disabled={saving || sendingCredentials}
                className="
                  bg-accent
                  text-accent-foreground
                  hover:bg-accent/90
                "
              >

                {saving ? (

                  <>
                    <Loader2 className="
                      h-4
                      w-4
                      mr-2
                      animate-spin
                    " />

                    Saving...
                  </>

                ) : (

                  <>
                    <CheckCircle2 className="
                      h-4
                      w-4
                      mr-2
                    " />

                    Save Changes
                  </>

                )}

              </Button>

            </div>

          </div>

        </div>

      )}

    </AdminLayout>
  );
}

// ─────────────────────────────────────────────
// Summary Card
// ─────────────────────────────────────────────

function SummaryCard({
  label,
  value,
  stripe,
}) {
  return (
    <div className="
      bg-card
      rounded-2xl
      border
      border-border
      overflow-hidden
    ">

      <div
        className={`h-1 w-full ${stripe}`}
      />

      <div className="p-5">

        <p className="
          text-xs
          font-medium
          text-muted-foreground
          uppercase
          tracking-wide
        ">
          {label}
        </p>

        <p className="
          text-2xl
          font-bold
          text-foreground
          mt-1
        ">
          {value}
        </p>

      </div>

    </div>
  );
}

// ─────────────────────────────────────────────
// Table Header
// ─────────────────────────────────────────────

function TableHeader({ children }) {
  return (
    <th className="
      px-5
      py-3
      text-left
      text-xs
      font-semibold
      text-muted-foreground
      whitespace-nowrap
    ">
      {children}
    </th>
  );
}

export default DemoUsers;

