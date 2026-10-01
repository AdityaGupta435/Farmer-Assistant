import { useEffect, useRef, useState } from "react";
import FinancialAnalytics from "./FinancialAnalytics";
import CategoryAnalytics from "./CategoryAnalytics";
import TransactionHistory from "./TransactionHistory";
import FarmCropFinancialAnalysis from "./FarmCropFinancialAnalysis";
import "./FarmingExpenses.css";

import {
  createFarmingTransaction,
  getFarmerFarms,
  getFarmCrops,
  getFarmingTransactions,
  getFarmingTransactionSummary,
  getExpenseCategoryBreakdown,
  getFarmCropFinancialAnalysis,
  updateFarmingTransaction,
  deleteFarmingTransaction,
} from "../../services/api/api";

import { getAuthSession } from "../../services/storage/authStorage";
import {
  saveFarmingTransactionOffline,
  getFarmingTransactionsOffline,
  addFarmingTransactionToSyncQueue,
  getFarmingTransactionSyncQueue,
  updateFarmingTransactionOffline,
  deleteFarmingTransactionSyncQueueItem,
} from "../../services/storage/offlineStorage";

/* =========================================================
   EXPENSE CATEGORIES
========================================================= */

const EXPENSE_CATEGORIES = [
  { value: "seeds", label: "Seeds" },
  { value: "fertilizer", label: "Fertilizer" },
  { value: "pesticide", label: "Pesticide" },
  { value: "labour", label: "Labour" },
  { value: "machinery", label: "Machinery" },
  { value: "irrigation", label: "Irrigation" },
  { value: "fuel", label: "Fuel" },
  { value: "transport", label: "Transport" },
  { value: "rent", label: "Rent" },
  { value: "other", label: "Other" },
];

/* =========================================================
   INCOME CATEGORIES
========================================================= */

const INCOME_CATEGORIES = [
  { value: "crop_sale", label: "Crop Sale" },
  { value: "livestock_sale", label: "Livestock Sale" },
  { value: "government_support", label: "Government Support" },
  { value: "other", label: "Other" },
];

/* =========================================================
   PAYMENT METHODS
========================================================= */

const PAYMENT_METHODS = [
  { value: "cash", label: "Cash" },
  { value: "upi", label: "UPI" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "card", label: "Card" },
  { value: "other", label: "Other" },
];

/* =========================================================
   TODAY DATE
========================================================= */

const getTodayDate = () => {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

/* =========================================================
   TRANSACTION VALIDATION
========================================================= */

const validateTransactionAmount = (
  amount,
  label
) => {
  const value = String(amount ?? "").trim();

  if (!value) {
    return `Please enter the ${label} amount.`;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    return `${label} amount must be a valid number with up to 2 decimal places.`;
  }

  const numericAmount = Number(value);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return `${label} amount must be greater than 0.`;
  }

  return "";
};

const validateTransactionDate = (
  date,
  label
) => {
  const value = String(date ?? "").trim();

  if (!value) {
    return `Please select the ${label} date.`;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return `Please select a valid ${label.toLowerCase()} date.`;
  }

  const [year, month, day] =
    value.split("-").map(Number);

  const parsedDate = new Date(
    year,
    month - 1,
    day
  );

  if (
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return `Please select a valid ${label.toLowerCase()} date.`;
  }

  return "";
};


/* =========================================================
   INITIAL EXPENSE FORM
========================================================= */

const initialExpenseForm = {
  farmId: "",
  farmCropId: "",
  category: "",
  amount: "",
  date: getTodayDate(),
  description: "",
  paymentMethod: "cash",
  notes: "",
};

/* =========================================================
   INITIAL INCOME FORM
========================================================= */

const initialIncomeForm = {
  farmId: "",
  farmCropId: "",
  category: "",
  amount: "",
  date: getTodayDate(),
  description: "",
  paymentMethod: "cash",
  notes: "",
};

/* =========================================================
   FORMAT AMOUNT
========================================================= */

const formatAmount = (amount) => {
  const numericAmount = Number(amount || 0);

  return numericAmount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
};

/* =========================================================
   FORMAT DATE
========================================================= */

const formatDate = (date) => {
  if (!date) {
    return "-";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "-";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================================================
   CATEGORY LABEL
========================================================= */

const getCategoryLabel = (category) => {
  const expenseCategory = EXPENSE_CATEGORIES.find(
    (item) => item.value === category,
  );

  if (expenseCategory) {
    return expenseCategory.label;
  }

  const incomeCategory = INCOME_CATEGORIES.find(
    (item) => item.value === category,
  );

  if (incomeCategory) {
    return incomeCategory.label;
  }

  return category || "-";
};

/* =========================================================
   PAYMENT METHOD LABEL
========================================================= */

const getPaymentMethodLabel = (paymentMethod) => {
  const foundMethod = PAYMENT_METHODS.find(
    (item) => item.value === paymentMethod,
  );

  return foundMethod?.label || paymentMethod || "-";
};

/* =========================================================
   COMPONENT
========================================================= */

const FarmingExpenses = () => {
  /* =======================================================
     FORM VISIBILITY
  ======================================================= */

  const [showExpenseForm, setShowExpenseForm] = useState(false);

  const [showIncomeForm, setShowIncomeForm] = useState(false);

  /* =======================================================
     EXPENSE FORM
  ======================================================= */

  const [formData, setFormData] = useState(initialExpenseForm);

  /* =======================================================
     INCOME FORM
  ======================================================= */

  const [incomeFormData, setIncomeFormData] = useState(initialIncomeForm);

  /* =======================================================
     FARM DATA
  ======================================================= */

  const [farms, setFarms] = useState([]);

  const [farmCrops, setFarmCrops] = useState([]);

  const [incomeFarmCrops, setIncomeFarmCrops] = useState([]);

  /* =======================================================
     LOADING STATES
  ======================================================= */

  const [loadingFarms, setLoadingFarms] = useState(false);

  const [loadingCrops, setLoadingCrops] = useState(false);

  const [loadingIncomeCrops, setLoadingIncomeCrops] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [loadingFinancialData, setLoadingFinancialData] = useState(true);

  /* =======================================================
     FINANCIAL SUMMARY
  ======================================================= */

  const [summary, setSummary] = useState({
    totalExpense: 0,
    totalIncome: 0,
    netProfitLoss: 0,
    expenseCount: 0,
    incomeCount: 0,
    totalTransactions: 0,
  });

  /* =======================================================
     TRANSACTIONS
  ======================================================= */

  const [transactions, setTransactions] = useState([]);

  /* =======================================================
     TRANSACTION HISTORY FILTERS
  ======================================================= */

  const [transactionFilters, setTransactionFilters] = useState({
    type: "",
    farmId: "",
    farmCropId: "",
    category: "",
    startDate: "",
    endDate: "",
  });

  const [transactionFilterCrops, setTransactionFilterCrops] = useState([]);

  const [loadingTransactionFilterCrops, setLoadingTransactionFilterCrops] =
    useState(false);

  const [transactionPagination, setTransactionPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  /* =======================================================
     EDIT TRANSACTION
  ======================================================= */

  const [editingTransaction, setEditingTransaction] = useState(null);

  const [editFormData, setEditFormData] = useState({
    type: "expense",
    category: "",
    amount: "",
    date: "",
    description: "",
    paymentMethod: "cash",
    notes: "",
  });

  const [updatingTransaction, setUpdatingTransaction] = useState(false);

  const [deletingTransactionId, setDeletingTransactionId] = useState("");

  /* =======================================================
     EXPENSE CATEGORY BREAKDOWN
  ======================================================= */

  const [categoryBreakdown, setCategoryBreakdown] = useState({
    totalExpense: 0,
    categories: [],
  });

  const [loadingCategoryBreakdown, setLoadingCategoryBreakdown] =
    useState(true);

  /* =======================================================
     FARM / CROP FINANCIAL ANALYSIS
  ======================================================= */

  const [financialAnalysis, setFinancialAnalysis] = useState([]);

  const [loadingFinancialAnalysis, setLoadingFinancialAnalysis] =
    useState(true);

  /* =======================================================
     GENERAL STATE
  ======================================================= */

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true,
  );

  const [offlineTransactions, setOfflineTransactions] = useState([]);

  const [syncingOfflineTransactions, setSyncingOfflineTransactions] =
    useState(false);

  const syncInProgressRef = useRef(false);

  /* =======================================================
     GET FARMER ID
  ======================================================= */

  const getFarmerId = () => {
    const authSession = getAuthSession();

    return (
      authSession?.user?.id ||
      authSession?.user?._id ||
      authSession?.userId ||
      null
    );
  };

  /* =======================================================
     SYNC OFFLINE TRANSACTIONS
  ======================================================= */

  const syncOfflineTransactions = async () => {
    if (
      typeof navigator !== "undefined" &&
      !navigator.onLine
    ) {
      return {
        synced: 0,
        failed: 0,
      };
    }

    if (syncInProgressRef.current) {
      return {
        synced: 0,
        failed: 0,
      };
    }

    const authSession = getAuthSession();

    if (!authSession) {
      return {
        synced: 0,
        failed: 0,
      };
    }

    syncInProgressRef.current = true;
    setSyncingOfflineTransactions(true);

    let syncedCount = 0;
    let failedCount = 0;

    try {
      const queue =
        await getFarmingTransactionSyncQueue();

      if (!Array.isArray(queue) || queue.length === 0) {
        return {
          synced: 0,
          failed: 0,
        };
      }

      for (const queueItem of queue) {
        if (
          typeof navigator !== "undefined" &&
          !navigator.onLine
        ) {
          break;
        }

        if (
          !queueItem?.localId ||
          queueItem?.operation !== "create"
        ) {
          failedCount += 1;
          continue;
        }

        try {
          const result =
            await createFarmingTransaction(
              queueItem.payload
            );

          if (!result?.success) {
            throw new Error(
              result?.message ||
              "Server rejected the transaction."
            );
          }

          const serverTransaction =
            result?.data || {};

          const serverId =
            serverTransaction?._id ||
            serverTransaction?.id ||
            null;

          /*
           * Remove the local pending transaction after
           * successful server creation.
           *
           * This prevents the same transaction from being
           * displayed twice after synchronization.
           */
          await updateFarmingTransactionOffline(
            queueItem.localId,
            {
              serverId,
              syncStatus: "synced",
              syncError: "",
            }
          );

          await deleteFarmingTransactionSyncQueueItem(
            queueItem.localId
          );

          /*
           * The server is now the source of truth.
           * Remove the local copy so it cannot remain as
           * an old offline record.
           */
          const latestLocalTransactions =
            await getFarmingTransactionsOffline();

          const localTransaction =
            latestLocalTransactions.find(
              (transaction) =>
                transaction?.localId ===
                queueItem.localId
            );

          if (localTransaction) {
            const {
              deleteFarmingTransactionOffline,
            } = await import(
              "../../services/storage/offlineStorage"
            );

            await deleteFarmingTransactionOffline(
              queueItem.localId
            );
          }

          syncedCount += 1;
        } catch (err) {
          failedCount += 1;

          console.error(
            "Failed to sync offline farming transaction:",
            queueItem.localId,
            err
          );

          /*
           * Keep failed transactions locally and update
           * their error state. They remain pending for the
           * next reconnect/retry.
           */
          try {
            const latestLocalTransactions =
              await getFarmingTransactionsOffline();

            const localTransaction =
              latestLocalTransactions.find(
                (transaction) =>
                  transaction?.localId ===
                  queueItem.localId
              );

            if (localTransaction) {
              await updateFarmingTransactionOffline(
                queueItem.localId,
                {
                  syncStatus: "pending",
                  syncError:
                    err?.message ||
                    "Unable to sync transaction.",
                }
              );
            }
          } catch (localError) {
            console.error(
              "Failed to update local sync error:",
              localError
            );
          }
        }
      }

      return {
        synced: syncedCount,
        failed: failedCount,
      };
    } finally {
      syncInProgressRef.current = false;
      setSyncingOfflineTransactions(false);
    }
  };

  /* =======================================================
   NETWORK STATUS
======================================================= */

  useEffect(() => {
    const handleOnline = async () => {
      setIsOnline(true);

      const result =
        await syncOfflineTransactions();

      if (result.synced > 0) {
        setSuccessMessage(
          `${result.synced} offline transaction${
            result.synced > 1 ? "s" : ""
          } synced successfully.`
        );

        await loadOfflineTransactions();
        await loadFinancialData();

        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      }

      if (result.failed > 0) {
        setError(
          `${result.failed} offline transaction${
            result.failed > 1 ? "s" : ""
          } could not be synced. They will be retried when the connection is available.`
        );

        await loadOfflineTransactions();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener("online", handleOnline);

    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);

      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  /* =======================================================
     LOAD FARMS
  ======================================================= */

  useEffect(() => {
    const loadFarms = async () => {
      try {
        const farmerId = getFarmerId();

        if (!farmerId) {
          setError("Farmer information could not be found.");

          return;
        }

        setLoadingFarms(true);

        const result = await getFarmerFarms(farmerId);

        const farmList = Array.isArray(result?.data) ? result.data : [];

        setFarms(farmList);
      } catch (err) {
        console.error("Failed to load farms:", err);

        setError(err?.message || "Unable to load farms.");
      } finally {
        setLoadingFarms(false);
      }
    };

    loadFarms();
  }, []);

  /* =======================================================
     LOAD EXPENSE FORM CROPS
  ======================================================= */

  useEffect(() => {
    const loadFarmCrops = async () => {
      if (!formData.farmId) {
        setFarmCrops([]);
        return;
      }

      try {
        setLoadingCrops(true);

        setFarmCrops([]);

        const result = await getFarmCrops(formData.farmId);

        const cropList = Array.isArray(result?.data) ? result.data : [];

        setFarmCrops(cropList);
      } catch (err) {
        console.error("Failed to load farm crops:", err);

        setFarmCrops([]);

        setError(err?.message || "Unable to load crops for this farm.");
      } finally {
        setLoadingCrops(false);
      }
    };

    loadFarmCrops();
  }, [formData.farmId]);

  /* =======================================================
     LOAD INCOME FORM CROPS
  ======================================================= */

  useEffect(() => {
    const loadIncomeFarmCrops = async () => {
      if (!incomeFormData.farmId) {
        setIncomeFarmCrops([]);
        return;
      }

      try {
        setLoadingIncomeCrops(true);

        setIncomeFarmCrops([]);

        const result = await getFarmCrops(incomeFormData.farmId);

        const cropList = Array.isArray(result?.data) ? result.data : [];

        setIncomeFarmCrops(cropList);
      } catch (err) {
        console.error("Failed to load income farm crops:", err);

        setIncomeFarmCrops([]);

        setError(err?.message || "Unable to load crops for this farm.");
      } finally {
        setLoadingIncomeCrops(false);
      }
    };

    loadIncomeFarmCrops();
  }, [incomeFormData.farmId]);

  /* =======================================================
     LOAD SUMMARY
  ======================================================= */

  const loadSummary = async (filters = transactionFilters) => {
    try {
      const result = await getFarmingTransactionSummary({
        farmId: filters.farmId,
        farmCropId: filters.farmCropId,
        startDate: filters.startDate,
        endDate: filters.endDate,
      });

      if (result?.success && result?.data) {
        setSummary({
          totalExpense: Number(result.data.totalExpense) || 0,

          totalIncome: Number(result.data.totalIncome) || 0,

          netProfitLoss: Number(result.data.netProfitLoss) || 0,

          expenseCount: Number(result.data.expenseCount) || 0,

          incomeCount: Number(result.data.incomeCount) || 0,

          totalTransactions: Number(result.data.totalTransactions) || 0,
        });
      } else {
        setSummary({
          totalExpense: 0,
          totalIncome: 0,
          netProfitLoss: 0,
          expenseCount: 0,
          incomeCount: 0,
          totalTransactions: 0,
        });
      }
    } catch (err) {
      console.error("Failed to load financial summary:", err);

      throw err;
    }
  };

  /* =======================================================
     LOAD EXPENSE CATEGORY BREAKDOWN
  ======================================================= */

  const loadCategoryBreakdown = async (filters = transactionFilters) => {
    try {
      setLoadingCategoryBreakdown(true);

      const result = await getExpenseCategoryBreakdown({
        farmId: filters.farmId,
        farmCropId: filters.farmCropId,
        startDate: filters.startDate,
        endDate: filters.endDate,
      });

      if (result?.success && result?.data) {
        setCategoryBreakdown({
          totalExpense: Number(result.data.totalExpense) || 0,

          categories: Array.isArray(result.data.categories)
            ? result.data.categories
            : [],
        });
      } else {
        setCategoryBreakdown({
          totalExpense: 0,
          categories: [],
        });
      }
    } catch (err) {
      console.error("Failed to load expense category breakdown:", err);

      throw err;
    } finally {
      setLoadingCategoryBreakdown(false);
    }
  };

  /* =======================================================
     LOAD FARM / CROP FINANCIAL ANALYSIS
  ======================================================= */

  const loadFinancialAnalysis = async (filters = transactionFilters) => {
    try {
      setLoadingFinancialAnalysis(true);

      const result = await getFarmCropFinancialAnalysis({
        farmId: filters.farmId,
        farmCropId: filters.farmCropId,
        startDate: filters.startDate,
        endDate: filters.endDate,
      });

      if (result?.success && Array.isArray(result?.data)) {
        setFinancialAnalysis(result.data);
      } else {
        setFinancialAnalysis([]);
      }
    } catch (err) {
      console.error("Failed to load farm/crop financial analysis:", err);

      throw err;
    } finally {
      setLoadingFinancialAnalysis(false);
    }
  };

  /* =======================================================
     LOAD TRANSACTIONS
  ======================================================= */

  const loadTransactions = async (
    page = transactionPagination.page,
    filters = transactionFilters,
  ) => {
    try {
      const result = await getFarmingTransactions({
        type: filters.type,
        farmId: filters.farmId,
        farmCropId: filters.farmCropId,
        category: filters.category,
        startDate: filters.startDate,
        endDate: filters.endDate,
        page,
        limit: 10,
      });

      const transactionList = Array.isArray(result?.data) ? result.data : [];

      setTransactions(transactionList);

      if (result?.pagination) {
        setTransactionPagination({
          page: Number(result.pagination.page) || page,

          limit: Number(result.pagination.limit) || 10,

          total: Number(result.pagination.total) || 0,

          totalPages: Number(result.pagination.totalPages) || 0,

          hasNextPage: Boolean(result.pagination.hasNextPage),

          hasPreviousPage: Boolean(result.pagination.hasPreviousPage),
        });
      }
    } catch (err) {
      console.error("Failed to load transactions:", err);

      throw err;
    }
  };

  /* =======================================================
   LOAD OFFLINE TRANSACTIONS
======================================================= */

  const loadOfflineTransactions = async () => {
    try {
      const localTransactions = await getFarmingTransactionsOffline();

      setOfflineTransactions(
        Array.isArray(localTransactions) ? localTransactions : [],
      );
    } catch (err) {
      console.error("Failed to load offline transactions:", err);

      setOfflineTransactions([]);
    }
  };

  const displayedTransactions = (() => {
    const matchesOfflineFilters = (transaction) => {
      if (!transaction) {
        return false;
      }

      if (
        transactionFilters.type &&
        transaction.type !== transactionFilters.type
      ) {
        return false;
      }

      if (
        transactionFilters.farmId &&
        transaction.farmId !== transactionFilters.farmId &&
        transaction.farm?._id !== transactionFilters.farmId
      ) {
        return false;
      }

      if (
        transactionFilters.farmCropId &&
        transaction.farmCropId !==
          transactionFilters.farmCropId &&
        transaction.farmCrop?._id !==
          transactionFilters.farmCropId
      ) {
        return false;
      }

      if (
        transactionFilters.category &&
        transaction.category !== transactionFilters.category
      ) {
        return false;
      }

      const transactionDate = String(
        transaction.date || ""
      ).slice(0, 10);

      if (
        transactionFilters.startDate &&
        transactionDate < transactionFilters.startDate
      ) {
        return false;
      }

      if (
        transactionFilters.endDate &&
        transactionDate > transactionFilters.endDate
      ) {
        return false;
      }

      return true;
    };

    const offlineItems = offlineTransactions
      .filter(
        (transaction) =>
          transaction?.syncStatus !== "synced" &&
          matchesOfflineFilters(transaction)
      )
      .map((transaction) => ({
        ...transaction,
        _id: transaction.localId,
        isOffline: true,
      }));

    const syncedServerIds = new Set(
      offlineTransactions
        .map(
          (transaction) =>
            transaction?.serverId
        )
        .filter(Boolean)
    );

    const onlineItems = transactions.filter(
      (transaction) =>
        !syncedServerIds.has(transaction?._id)
    );

    return [
      ...offlineItems,
      ...onlineItems,
    ];
  })();

  /* =======================================================
     LOAD FILTER CROPS
  ======================================================= */

  useEffect(() => {
    const loadTransactionFilterCrops = async () => {
      if (!transactionFilters.farmId) {
        setTransactionFilterCrops([]);
        return;
      }

      try {
        setLoadingTransactionFilterCrops(true);

        const result = await getFarmCrops(transactionFilters.farmId);

        const cropList = Array.isArray(result?.data) ? result.data : [];

        setTransactionFilterCrops(cropList);
      } catch (err) {
        console.error("Failed to load transaction filter crops:", err);

        setTransactionFilterCrops([]);
      } finally {
        setLoadingTransactionFilterCrops(false);
      }
    };

    loadTransactionFilterCrops();
  }, [transactionFilters.farmId]);

  /* =======================================================
     TRANSACTION FILTER CHANGE
  ======================================================= */

  const handleTransactionFilterChange = async (event) => {
    const { name, value } = event.target;

    const nextFilters = {
      ...transactionFilters,
      [name]: value,
    };

    /*
     * Changing farm means the previously
     * selected crop is no longer valid.
     */
    if (name === "farmId") {
      nextFilters.farmCropId = "";
    }

    setTransactionFilters(nextFilters);

    try {
      setLoadingFinancialData(true);

      setError("");

      /*
       * Apply the same farm/crop/date
       * filters to all financial sections.
       */
      await Promise.all([
        loadSummary(nextFilters),

        loadTransactions(1, nextFilters),

        loadCategoryBreakdown(nextFilters),

        loadFinancialAnalysis(nextFilters),
      ]);
    } catch (err) {
      console.error("Failed to apply financial filters:", err);

      setError(err?.message || "Unable to apply financial filters.");
    } finally {
      setLoadingFinancialData(false);
    }
  };

  /* =======================================================
     DATE FOR EDIT INPUT
  ======================================================= */

  const getEditDateValue = (dateValue) => {
    if (!dateValue) {
      return "";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  /* =======================================================
     OPEN EDIT
  ======================================================= */

  const handleOpenEdit = (transaction) => {
    if (
      !transaction?._id ||
      transaction?.isOffline
    ) {
      return;
    }

    setEditingTransaction(transaction);

    setEditFormData({
      type: transaction.type || "expense",

      category: transaction.category || "",

      amount: transaction.amount ?? "",

      date: getEditDateValue(transaction.date),

      description: transaction.description || "",

      paymentMethod: transaction.paymentMethod || "cash",

      notes: transaction.notes || "",
    });

    setError("");
    setSuccessMessage("");
  };

  /* =======================================================
     EDIT CHANGE
  ======================================================= */

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccessMessage("");
  };

  /* =======================================================
     CLOSE EDIT
  ======================================================= */

  const handleCloseEdit = () => {
    if (updatingTransaction) {
      return;
    }

    setEditingTransaction(null);

    setEditFormData({
      type: "expense",
      category: "",
      amount: "",
      date: "",
      description: "",
      paymentMethod: "cash",
      notes: "",
    });

    setError("");
  };

  /* =======================================================
     UPDATE TRANSACTION
  ======================================================= */

  const handleUpdateTransaction = async (event) => {
    event.preventDefault();

    if (
      !editingTransaction?._id ||
      editingTransaction?.isOffline
    ) {
      return;
    }

    const amount = Number(editFormData.amount);

    if (!editFormData.category) {
      setError("Please select a category.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount must be greater than 0.");
      return;
    }

    if (!editFormData.date) {
      setError("Please select a date.");
      return;
    }

    try {
      setUpdatingTransaction(true);

      setError("");
      setSuccessMessage("");

      await updateFarmingTransaction(editingTransaction._id, {
        type: editFormData.type,

        category: editFormData.category,

        amount,

        date: editFormData.date,

        description: editFormData.description.trim(),

        paymentMethod: editFormData.paymentMethod,

        notes: editFormData.notes.trim(),
      });

      setEditingTransaction(null);

      setSuccessMessage("Transaction updated successfully.");

      await Promise.all([
        loadSummary(),
        loadTransactions(transactionPagination.page, transactionFilters),
        loadCategoryBreakdown(),
      ]);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Failed to update transaction:", err);

      setError(
        err?.message || "Unable to update transaction. Please try again.",
      );
    } finally {
      setUpdatingTransaction(false);
    }
  };

  /* =======================================================
     DELETE TRANSACTION
  ======================================================= */

  const handleDeleteTransaction = async (transaction) => {
    if (
      !transaction?._id ||
      transaction?.isOffline ||
      deletingTransactionId
    ) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?",
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingTransactionId(transaction._id);

      setError("");
      setSuccessMessage("");

      await deleteFarmingTransaction(transaction._id);

      setSuccessMessage("Transaction deleted successfully.");

      const currentPage = transactionPagination.page;

      const shouldMoveBack = transactions.length === 1 && currentPage > 1;

      const nextPage = shouldMoveBack ? currentPage - 1 : currentPage;

      await Promise.all([
        loadSummary(),
        loadTransactions(nextPage, transactionFilters),
        loadCategoryBreakdown(),
      ]);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Failed to delete transaction:", err);

      setError(
        err?.message || "Unable to delete transaction. Please try again.",
      );
    } finally {
      setDeletingTransactionId("");
    }
  };

  /* =======================================================
     CLEAR TRANSACTION FILTERS
  ======================================================= */

  const clearTransactionFilters = async () => {
    const clearedFilters = {
      type: "",
      farmId: "",
      farmCropId: "",
      category: "",
      startDate: "",
      endDate: "",
    };

    setTransactionFilters(clearedFilters);

    setTransactionFilterCrops([]);

    try {
      setLoadingFinancialData(true);

      setError("");

      await Promise.all([
        loadSummary(clearedFilters),

        loadTransactions(1, clearedFilters),

        loadCategoryBreakdown(clearedFilters),

        loadFinancialAnalysis(clearedFilters),
      ]);
    } catch (err) {
      console.error("Failed to clear financial filters:", err);

      setError(err?.message || "Unable to clear financial filters.");
    } finally {
      setLoadingFinancialData(false);
    }
  };

  /* =======================================================
     TRANSACTION PAGINATION
  ======================================================= */

  const handleTransactionPageChange = async (page) => {
    if (
      page < 1 ||
      page > transactionPagination.totalPages ||
      page === transactionPagination.page
    ) {
      return;
    }

    try {
      setLoadingFinancialData(true);

      await loadTransactions(page, transactionFilters);
    } catch (err) {
      setError(err?.message || "Unable to load transactions.");
    } finally {
      setLoadingFinancialData(false);
    }
  };

  /* =======================================================
     LOAD ALL FINANCIAL DATA
  ======================================================= */

  const loadFinancialData = async (filters = transactionFilters) => {
    try {
      setLoadingFinancialData(true);

      setError("");

      await Promise.all([
        loadSummary(filters),

        loadTransactions(1, filters),

        loadCategoryBreakdown(filters),

        loadFinancialAnalysis(filters),
      ]);
    } catch (err) {
      console.error("Failed to load financial data:", err);

      setError(err?.message || "Unable to load farming financial data.");
    } finally {
      setLoadingFinancialData(false);
    }
  };

  /* =======================================================
     INITIAL FINANCIAL LOAD
  ======================================================= */

  useEffect(() => {
    const initializeFinancialData = async () => {
      await Promise.all([
        loadFinancialData(),
        loadOfflineTransactions(),
      ]);

      if (
        typeof navigator === "undefined" ||
        navigator.onLine
      ) {
        const result =
          await syncOfflineTransactions();

        if (result.synced > 0) {
          await Promise.all([
            loadOfflineTransactions(),
            loadFinancialData(),
          ]);
        }
      }
    };

    initializeFinancialData();
  }, []);

  /* =======================================================
     EXPENSE FORM CHANGE
  ======================================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setError("");
    setSuccessMessage("");

    if (name === "farmId") {
      setFormData((previous) => ({
        ...previous,
        farmId: value,
        farmCropId: "",
      }));

      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =======================================================
     INCOME FORM CHANGE
  ======================================================= */

  const handleIncomeChange = (event) => {
    const { name, value } = event.target;

    setError("");
    setSuccessMessage("");

    if (name === "farmId") {
      setIncomeFormData((previous) => ({
        ...previous,
        farmId: value,
        farmCropId: "",
      }));

      return;
    }

    setIncomeFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =======================================================
     CLOSE EXPENSE FORM
  ======================================================= */

  const handleCloseForm = () => {
    if (submitting) {
      return;
    }

    setShowExpenseForm(false);

    setFormData(initialExpenseForm);

    setFarmCrops([]);

    setError("");
  };

  /* =======================================================
     CLOSE INCOME FORM
  ======================================================= */

  const handleCloseIncomeForm = () => {
    if (submitting) {
      return;
    }

    setShowIncomeForm(false);

    setIncomeFormData(initialIncomeForm);

    setIncomeFarmCrops([]);

    setError("");
  };

  /* =======================================================
     EXPENSE VALIDATION
  ======================================================= */

  const validateForm = () => {
    if (!formData.farmId) {
      return "Please select a farm.";
    }

    const selectedFarm = farms.find((farm) => farm._id === formData.farmId);

    if (!selectedFarm) {
      return "The selected farm is not available. Please select a valid farm.";
    }

    if (!formData.farmCropId) {
      return "Please select a crop.";
    }

    const selectedCrop = farmCrops.find(
      (farmCrop) => farmCrop._id === formData.farmCropId,
    );

    if (!selectedCrop) {
      return "The selected crop is not available for this farm. Please select a valid crop.";
    }

    if (!formData.category) {
      return "Please select an expense category.";
    }

    const validExpenseCategory = EXPENSE_CATEGORIES.some(
      (category) => category.value === formData.category,
    );

    if (!validExpenseCategory) {
      return "Please select a valid expense category.";
    }

    const amountError = validateTransactionAmount(formData.amount, "expense");

    if (amountError) {
      return amountError;
    }

    const dateError = validateTransactionDate(formData.date, "Expense");

    if (dateError) {
      return dateError;
    }

    if (!formData.paymentMethod) {
      return "Please select a payment method.";
    }

    const validPaymentMethod = PAYMENT_METHODS.some(
      (method) => method.value === formData.paymentMethod,
    );

    if (!validPaymentMethod) {
      return "Please select a valid payment method.";
    }

    return "";
  };

  /* =======================================================
     INCOME VALIDATION
  ======================================================= */

  const validateIncomeForm = () => {
    if (!incomeFormData.farmId) {
      return "Please select a farm.";
    }

    const selectedFarm = farms.find(
      (farm) => farm._id === incomeFormData.farmId,
    );

    if (!selectedFarm) {
      return "The selected farm is not available. Please select a valid farm.";
    }

    if (!incomeFormData.farmCropId) {
      return "Please select a crop.";
    }

    const selectedCrop = incomeFarmCrops.find(
      (farmCrop) => farmCrop._id === incomeFormData.farmCropId,
    );

    if (!selectedCrop) {
      return "The selected crop is not available for this farm. Please select a valid crop.";
    }

    if (!incomeFormData.category) {
      return "Please select an income category.";
    }

    const validIncomeCategory = INCOME_CATEGORIES.some(
      (category) => category.value === incomeFormData.category,
    );

    if (!validIncomeCategory) {
      return "Please select a valid income category.";
    }

    const amountError = validateTransactionAmount(
      incomeFormData.amount,
      "income",
    );

    if (amountError) {
      return amountError;
    }

    const dateError = validateTransactionDate(incomeFormData.date, "Income");

    if (dateError) {
      return dateError;
    }

    if (!incomeFormData.paymentMethod) {
      return "Please select a payment method.";
    }

    const validPaymentMethod = PAYMENT_METHODS.some(
      (method) => method.value === incomeFormData.paymentMethod,
    );

    if (!validPaymentMethod) {
      return "Please select a valid payment method.";
    }

    return "";
  };

  /* =======================================================
     SUBMIT EXPENSE
  ======================================================= */

  const handleSubmitExpense = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setError("");
    setSuccessMessage("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        farmId: formData.farmId,

        farmCropId: formData.farmCropId,

        type: "expense",

        category: formData.category,

        amount: Number(formData.amount),

        date: formData.date,

        description: formData.description.trim(),

        paymentMethod: formData.paymentMethod,

        notes: formData.notes.trim(),
      };

      if (!isOnline) {
        const localTransaction = await saveFarmingTransactionOffline({
          ...payload,

          syncStatus: "pending",
          operation: "create",
        });

        if (!localTransaction) {
          throw new Error("Unable to save expense offline.");
        }

        await addFarmingTransactionToSyncQueue(localTransaction);

        setSuccessMessage(
          "Expense saved offline. It will sync when internet is available.",
        );

        setFormData(initialExpenseForm);

        setFarmCrops([]);

        setShowExpenseForm(false);

        await loadOfflineTransactions();

        return;
      }

      await createFarmingTransaction(payload);

      setSuccessMessage("Expense added successfully.");

      setFormData(initialExpenseForm);

      setFarmCrops([]);

      setShowExpenseForm(false);

      await Promise.all([
        loadSummary(),
        loadTransactions(),
        loadCategoryBreakdown(),
        loadFinancialAnalysis(),
      ]);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Failed to create expense:", err);

      setError(err?.message || "Unable to add expense. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* =======================================================
     SUBMIT INCOME
  ======================================================= */

  const handleSubmitIncome = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    setError("");
    setSuccessMessage("");

    const validationError = validateIncomeForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        farmId: incomeFormData.farmId,

        farmCropId: incomeFormData.farmCropId,

        type: "income",

        category: incomeFormData.category,

        amount: Number(incomeFormData.amount),

        date: incomeFormData.date,

        description: incomeFormData.description.trim(),

        paymentMethod: incomeFormData.paymentMethod,

        notes: incomeFormData.notes.trim(),
      };

      if (!isOnline) {
        const localTransaction = await saveFarmingTransactionOffline({
          ...payload,

          syncStatus: "pending",
          operation: "create",
        });

        if (!localTransaction) {
          throw new Error("Unable to save income offline.");
        }

        await addFarmingTransactionToSyncQueue(localTransaction);

        setSuccessMessage(
          "Income saved offline. It will sync when internet is available.",
        );

        setIncomeFormData(initialIncomeForm);

        setIncomeFarmCrops([]);

        setShowIncomeForm(false);

        await loadOfflineTransactions();

        return;
      }

      await createFarmingTransaction(payload);

      setSuccessMessage("Income added successfully.");

      setIncomeFormData(initialIncomeForm);

      setIncomeFarmCrops([]);

      setShowIncomeForm(false);

      await Promise.all([
        loadSummary(),
        loadTransactions(),
        loadCategoryBreakdown(),
        loadFinancialAnalysis(),
      ]);

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Failed to create income:", err);

      setError(err?.message || "Unable to add income. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="farming-expenses-page">
      <div className="farming-expenses-container">
        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <header className="farming-expenses-header">
          <div className="farming-expenses-title-section">
            <span className="farming-expenses-icon">💰</span>

            <div>
              <h1>Farming Expenses</h1>

              <p>Track your farming expenses, income and profit.</p>
              <div
  className={`farming-network-status ${
    isOnline
      ? "farming-network-online"
      : "farming-network-offline"
  }`}
>
  <span className="farming-network-dot" />

  {syncingOfflineTransactions
    ? "Syncing offline data..."
    : isOnline
      ? "Online"
      : "Offline — Data saved locally"}
</div>
            </div>
          </div>
        </header>

        {/* =================================================
            SUMMARY
        ================================================= */}

        <section className="farming-expenses-summary">
          <div className="expense-summary-card">
            <span className="summary-card-icon">💸</span>

            <div>
              <span className="summary-card-label">Total Expenses</span>

              <strong className="summary-card-value">
                ₹{formatAmount(summary.totalExpense)}
              </strong>
            </div>
          </div>

          <div className="expense-summary-card">
            <span className="summary-card-icon">📈</span>

            <div>
              <span className="summary-card-label">Total Income</span>

              <strong className="summary-card-value">
                ₹{formatAmount(summary.totalIncome)}
              </strong>
            </div>
          </div>

          <div className="expense-summary-card">
            <span className="summary-card-icon">💰</span>

            <div>
              <span className="summary-card-label">Net Profit / Loss</span>

              <strong
                className={`summary-card-value ${
                  summary.netProfitLoss > 0
                    ? "profit-value"
                    : summary.netProfitLoss < 0
                      ? "loss-value"
                      : ""
                }`}
              >
                ₹{formatAmount(summary.netProfitLoss)}
              </strong>
            </div>
          </div>
        </section>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <section className="farming-expenses-actions">
          <button
            type="button"
            className="expense-action-button expense-button"
            onClick={() => {
              setShowExpenseForm(true);
              setShowIncomeForm(false);
              setError("");
              setSuccessMessage("");
            }}
          >
            <span>＋</span>
            Add Expense
          </button>

          <button
            type="button"
            className="expense-action-button income-button"
            onClick={() => {
              setShowIncomeForm(true);
              setShowExpenseForm(false);
              setError("");
              setSuccessMessage("");
            }}
          >
            <span>＋</span>
            Add Income
          </button>
        </section>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="expense-alert expense-alert-error" role="alert">
            <span>⚠️</span>

            <p>{error}</p>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Close error"
            >
              ×
            </button>
          </div>
        )}

        {/* =================================================
            SUCCESS
        ================================================= */}

        {successMessage && (
          <div className="expense-alert expense-alert-success" role="status">
            <span>✓</span>

            <p>{successMessage}</p>
          </div>
        )}

        {/* =================================================
            ADD EXPENSE FORM
        ================================================= */}

        {showExpenseForm && (
          <section className="expense-form-card">
            <div className="expense-form-header">
              <div>
                <h2>Add Farming Expense</h2>

                <p>Enter the details of your farming expense.</p>
              </div>

              <button
                type="button"
                className="expense-form-close"
                onClick={handleCloseForm}
                disabled={submitting}
                aria-label="Close expense form"
              >
                ×
              </button>
            </div>

            <form className="expense-form" onSubmit={handleSubmitExpense}>
              <div className="expense-form-field">
                <label htmlFor="farmId">
                  Farm
                  <span>*</span>
                </label>

                <select
                  id="farmId"
                  name="farmId"
                  value={formData.farmId}
                  onChange={handleChange}
                  disabled={loadingFarms || submitting}
                >
                  <option value="">
                    {loadingFarms ? "Loading farms..." : "Select farm"}
                  </option>

                  {farms.map((farm) => (
                    <option key={farm._id} value={farm._id}>
                      {farm.farmName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="farmCropId">
                  Crop
                  <span>*</span>
                </label>

                <select
                  id="farmCropId"
                  name="farmCropId"
                  value={formData.farmCropId}
                  onChange={handleChange}
                  disabled={!formData.farmId || loadingCrops || submitting}
                >
                  <option value="">
                    {!formData.farmId
                      ? "Select farm first"
                      : loadingCrops
                        ? "Loading crops..."
                        : "Select crop"}
                  </option>

                  {farmCrops.map((farmCrop) => (
                    <option key={farmCrop._id} value={farmCrop._id}>
                      {farmCrop.crop?.name || "Unknown crop"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="category">
                  Expense Category
                  <span>*</span>
                </label>

                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="">Select category</option>

                  {EXPENSE_CATEGORIES.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="amount">
                  Amount
                  <span>*</span>
                </label>

                <div className="expense-amount-input">
                  <span>₹</span>

                  <input
                    id="expenseAmount"
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="Enter expense amount"
                    value={formData.amount}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="expense-form-field">
                <label htmlFor="date">
                  Date
                  <span>*</span>
                </label>

                <input
                  id="date"
                  name="date"
                  type="date"
                  max={getTodayDate()}
                  value={formData.date}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-field">
                <label htmlFor="paymentMethod">
                  Payment Method
                  <span>*</span>
                </label>

                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method.value} value={method.value}>
                      {method.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="description">Description</label>

                <input
                  id="description"
                  name="description"
                  type="text"
                  maxLength="500"
                  placeholder="e.g. Purchased Urea fertilizer"
                  value={formData.description}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="notes">Notes</label>

                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  maxLength="1000"
                  placeholder="Add any additional notes..."
                  value={formData.notes}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-actions">
                <button
                  type="button"
                  className="expense-cancel-button"
                  onClick={handleCloseForm}
                  disabled={submitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="expense-submit-button"
                  disabled={submitting}
                >
                  {submitting ? "Saving..." : "Save Expense"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* =================================================
            ADD INCOME FORM
        ================================================= */}

        {showIncomeForm && (
          <section className="expense-form-card">
            <div className="expense-form-header">
              <div>
                <h2>Add Farming Income</h2>

                <p>Enter the details of your farming income.</p>
              </div>

              <button
                type="button"
                className="expense-form-close"
                onClick={handleCloseIncomeForm}
                disabled={submitting}
                aria-label="Close income form"
              >
                ×
              </button>
            </div>

            <form className="expense-form" onSubmit={handleSubmitIncome}>
              <div className="expense-form-field">
                <label htmlFor="incomeFarmId">
                  Farm
                  <span>*</span>
                </label>

                <select
                  id="incomeFarmId"
                  name="farmId"
                  value={incomeFormData.farmId}
                  onChange={handleIncomeChange}
                  disabled={loadingFarms || submitting}
                >
                  <option value="">
                    {loadingFarms ? "Loading farms..." : "Select farm"}
                  </option>

                  {farms.map((farm) => (
                    <option key={farm._id} value={farm._id}>
                      {farm.farmName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="incomeFarmCropId">
                  Crop
                  <span>*</span>
                </label>

                <select
                  id="incomeFarmCropId"
                  name="farmCropId"
                  value={incomeFormData.farmCropId}
                  onChange={handleIncomeChange}
                  disabled={
                    !incomeFormData.farmId || loadingIncomeCrops || submitting
                  }
                >
                  <option value="">
                    {!incomeFormData.farmId
                      ? "Select farm first"
                      : loadingIncomeCrops
                        ? "Loading crops..."
                        : "Select crop"}
                  </option>

                  {incomeFarmCrops.map((farmCrop) => (
                    <option key={farmCrop._id} value={farmCrop._id}>
                      {farmCrop.crop?.name || "Unknown crop"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="incomeCategory">
                  Income Category
                  <span>*</span>
                </label>

                <select
                  id="incomeCategory"
                  name="category"
                  value={incomeFormData.category}
                  onChange={handleIncomeChange}
                  disabled={submitting}
                >
                  <option value="">Select income category</option>

                  {INCOME_CATEGORIES.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field">
                <label htmlFor="incomeAmount">
                  Amount
                  <span>*</span>
                </label>

                <div className="expense-amount-input">
                  <span>₹</span>

                  <input
                    id="incomeAmount"
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Enter income amount"
                    value={incomeFormData.amount}
                    onChange={handleIncomeChange}
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="expense-form-field">
                <label htmlFor="incomeDate">
                  Date
                  <span>*</span>
                </label>

                <input
                  id="incomeDate"
                  name="date"
                  type="date"
                  value={incomeFormData.date}
                  onChange={handleIncomeChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-field">
                <label htmlFor="incomePaymentMethod">
                  Payment Method
                  <span>*</span>
                </label>

                <select
                  id="incomePaymentMethod"
                  name="paymentMethod"
                  value={incomeFormData.paymentMethod}
                  onChange={handleIncomeChange}
                  disabled={submitting}
                >
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method.value} value={method.value}>
                      {method.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="incomeDescription">Description</label>

                <input
                  id="incomeDescription"
                  name="description"
                  type="text"
                  maxLength="500"
                  placeholder="e.g. Soybean crop sale"
                  value={incomeFormData.description}
                  onChange={handleIncomeChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-field expense-form-field-full">
                <label htmlFor="incomeNotes">Notes</label>

                <textarea
                  id="incomeNotes"
                  name="notes"
                  rows="3"
                  maxLength="1000"
                  placeholder="Add any additional notes..."
                  value={incomeFormData.notes}
                  onChange={handleIncomeChange}
                  disabled={submitting}
                />
              </div>

              <div className="expense-form-actions">
                <button
                  type="button"
                  className="expense-cancel-button"
                  onClick={handleCloseIncomeForm}
                  disabled={submitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="expense-submit-button"
                  disabled={submitting}
                >
                  {submitting ? "Saving..." : "Save Income"}
                </button>
              </div>
            </form>
          </section>
        )}
        {/* =================================================
    FINANCIAL ANALYTICS
================================================= */}

        <FinancialAnalytics summary={summary} />

        {/* =================================================
            EXPENSE BREAKDOWN
        ================================================= */}

        <CategoryAnalytics
          categoryBreakdown={categoryBreakdown}
          loading={loadingCategoryBreakdown}
          getCategoryLabel={getCategoryLabel}
          formatAmount={formatAmount}
        />

        {/* =================================================
    FARM / CROP FINANCIAL ANALYSIS
================================================= */}

        <FarmCropFinancialAnalysis
          financialAnalysis={financialAnalysis}
          loading={loadingFinancialAnalysis}
          formatAmount={formatAmount}
        />

        {/* =================================================
    TRANSACTION HISTORY
================================================= */}

        <TransactionHistory
          transactions={displayedTransactions}
          summary={summary}
          loading={loadingFinancialData}
          farms={farms}
          transactionFilters={transactionFilters}
          transactionFilterCrops={transactionFilterCrops}
          loadingTransactionFilterCrops={loadingTransactionFilterCrops}
          transactionPagination={transactionPagination}
          deletingTransactionId={deletingTransactionId}
          handleTransactionFilterChange={handleTransactionFilterChange}
          clearTransactionFilters={clearTransactionFilters}
          handleTransactionPageChange={handleTransactionPageChange}
          handleOpenEdit={handleOpenEdit}
          handleDeleteTransaction={handleDeleteTransaction}
          getCategoryLabel={getCategoryLabel}
          getPaymentMethodLabel={getPaymentMethodLabel}
          formatAmount={formatAmount}
          formatDate={formatDate}
        />

        {/* =================================================
            EDIT TRANSACTION MODAL
        ================================================= */}

        {editingTransaction && (
          <div
            className="transaction-edit-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-transaction-title"
          >
            <div className="transaction-edit-modal">
              <div className="transaction-edit-header">
                <div>
                  <span className="transaction-edit-icon">✏️</span>

                  <div>
                    <h2 id="edit-transaction-title">Edit Transaction</h2>

                    <p>Update transaction details.</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="transaction-edit-close"
                  onClick={handleCloseEdit}
                  disabled={updatingTransaction}
                  aria-label="Close edit form"
                >
                  ×
                </button>
              </div>

              <form
                className="transaction-edit-form"
                onSubmit={handleUpdateTransaction}
              >
                {/* Transaction Type */}

                <div className="transaction-edit-field">
                  <label>Type</label>

                  <input
                    type="text"
                    value={
                      editFormData.type === "income" ? "Income" : "Expense"
                    }
                    disabled
                  />
                </div>

                {/* Category */}

                <div className="transaction-edit-field">
                  <label htmlFor="editCategory">
                    Category
                    <span>*</span>
                  </label>

                  <select
                    id="editCategory"
                    name="category"
                    value={editFormData.category}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                    required
                  >
                    <option value="">Select category</option>

                    {(editFormData.type === "income"
                      ? INCOME_CATEGORIES
                      : EXPENSE_CATEGORIES
                    ).map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amount */}

                <div className="transaction-edit-field">
                  <label htmlFor="editAmount">
                    Amount
                    <span>*</span>
                  </label>

                  <input
                    id="editAmount"
                    type="number"
                    name="amount"
                    min="0.01"
                    step="0.01"
                    value={editFormData.amount}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                    required
                  />
                </div>

                {/* Date */}

                <div className="transaction-edit-field">
                  <label htmlFor="editDate">
                    Date
                    <span>*</span>
                  </label>

                  <input
                    id="editDate"
                    type="date"
                    name="date"
                    value={editFormData.date}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                    required
                  />
                </div>

                {/* Description */}

                <div className="transaction-edit-field transaction-edit-full">
                  <label htmlFor="editDescription">Description</label>

                  <input
                    id="editDescription"
                    type="text"
                    name="description"
                    maxLength="500"
                    value={editFormData.description}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                    placeholder="Enter description"
                  />
                </div>

                {/* Payment Method */}

                <div className="transaction-edit-field">
                  <label htmlFor="editPaymentMethod">Payment Method</label>

                  <select
                    id="editPaymentMethod"
                    name="paymentMethod"
                    value={editFormData.paymentMethod}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                  >
                    {PAYMENT_METHODS.map((method) => (
                      <option key={method.value} value={method.value}>
                        {method.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Notes */}

                <div className="transaction-edit-field transaction-edit-full">
                  <label htmlFor="editNotes">Notes</label>

                  <textarea
                    id="editNotes"
                    name="notes"
                    maxLength="1000"
                    value={editFormData.notes}
                    onChange={handleEditChange}
                    disabled={updatingTransaction}
                    placeholder="Additional notes"
                    rows="3"
                  />
                </div>

                {/* Actions */}

                <div className="transaction-edit-actions">
                  <button
                    type="button"
                    className="transaction-edit-cancel"
                    onClick={handleCloseEdit}
                    disabled={updatingTransaction}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="transaction-edit-save"
                    disabled={updatingTransaction}
                  >
                    {updatingTransaction ? "Updating..." : "Update Transaction"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmingExpenses;
