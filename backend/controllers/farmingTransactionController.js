const mongoose = require("mongoose");
const FarmingTransaction = require("../models/FarmingTransaction");
const Farm = require("../models/Farm");
const FarmCrop = require("../models/FarmCrop");

// =====================================================
// HELPER: CHECK FARM OWNERSHIP
// =====================================================

const checkFarmOwnership = async (farmId, user) => {
  const farm = await Farm.findById(farmId);

  if (!farm) {
    return {
      valid: false,
      status: 404,
      message: "Farm not found.",
    };
  }

  const isAdmin = user?.role === "admin";
  const isOwner =
    farm.farmer?.toString() === user?.userId;

  if (!isAdmin && !isOwner) {
    return {
      valid: false,
      status: 403,
      message: "You are not authorized to access this farm.",
    };
  }

  return {
    valid: true,
    farm,
  };
};

// =====================================================
// HELPER: CHECK FARMCROP OWNERSHIP
// =====================================================

const checkFarmCropOwnership = async (
  farmCropId,
  farmId,
  user
) => {
  const farmCrop = await FarmCrop.findById(farmCropId)
    .populate("farm")
    .populate("crop");

  if (!farmCrop) {
    return {
      valid: false,
      status: 404,
      message: "Farm crop not found.",
    };
  }

  if (
    farmCrop.farm?._id?.toString() !==
    farmId.toString()
  ) {
    return {
      valid: false,
      status: 400,
      message:
        "The selected crop does not belong to the selected farm.",
    };
  }

  const farmOwnerId =
    farmCrop.farm?.farmer?.toString();

  const isAdmin = user?.role === "admin";
  const isOwner =
    farmOwnerId === user?.userId;

  if (!isAdmin && !isOwner) {
    return {
      valid: false,
      status: 403,
      message:
        "You are not authorized to access this farm crop.",
    };
  }

  return {
    valid: true,
    farmCrop,
  };
};

// =====================================================
// CREATE FARMING TRANSACTION
// =====================================================

const createFarmingTransaction = async (
  req,
  res
) => {
  try {
    const {
      farmId,
      farmCropId,
      type,
      category,
      amount,
      date,
      description,
      paymentMethod,
      notes,
    } = req.body;

    // -------------------------------------------------
    // BASIC VALIDATION
    // -------------------------------------------------

    if (!farmId || !farmCropId) {
      return res.status(400).json({
        success: false,
        message:
          "Farm and farm crop are required.",
      });
    }

    if (!type) {
      return res.status(400).json({
        success: false,
        message: "Transaction type is required.",
      });
    }

    if (!["expense", "income"].includes(type)) {
      return res.status(400).json({
        success: false,
        message:
          "Transaction type must be expense or income.",
      });
    }

    if (!category) {
      return res.status(400).json({
        success: false,
        message:
          "Transaction category is required.",
      });
    }

    if (
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Amount is required.",
      });
    }

    const numericAmount = Number(amount);

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Amount must be greater than 0.",
      });
    }

    if (!date) {
      return res.status(400).json({
        success: false,
        message: "Transaction date is required.",
      });
    }

    // -------------------------------------------------
    // CHECK FARM OWNERSHIP
    // -------------------------------------------------

    const farmCheck =
      await checkFarmOwnership(
        farmId,
        req.user
      );

    if (!farmCheck.valid) {
      return res.status(
        farmCheck.status
      ).json({
        success: false,
        message: farmCheck.message,
      });
    }

    // -------------------------------------------------
    // CHECK FARMCROP OWNERSHIP
    // -------------------------------------------------

    const farmCropCheck =
      await checkFarmCropOwnership(
        farmCropId,
        farmId,
        req.user
      );

    if (!farmCropCheck.valid) {
      return res.status(
        farmCropCheck.status
      ).json({
        success: false,
        message: farmCropCheck.message,
      });
    }

    // -------------------------------------------------
    // CREATE TRANSACTION
    // -------------------------------------------------

    const transaction =
      await FarmingTransaction.create({
        farmer: req.user.userId,

        farm: farmId,

        farmCrop: farmCropId,

        type,

        category,

        amount: numericAmount,

        date: new Date(date),

        description:
          description?.trim() || "",

        paymentMethod:
          paymentMethod || "cash",

        notes:
          notes?.trim() || "",
      });

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(201).json({
      success: true,
      message:
        "Farming transaction created successfully.",
      data: transaction,
    });
  } catch (error) {
    console.error(
      "Create farming transaction error:",
      error
    );

    // Mongoose validation error
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message:
          "Invalid transaction data.",
        errors: Object.values(
          error.errors
        ).map(
          (item) => item.message
        ),
      });
    }

    // Invalid ObjectId
    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid farm, farm crop, or transaction data.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to create farming transaction.",
    });
  }
};

// =====================================================
// GET FARMING TRANSACTIONS
// =====================================================

const getFarmingTransactions = async (req, res) => {
  try {
    const {
      farmId,
      farmCropId,
      type,
      category,
      startDate,
      endDate,
      page = 1,
      limit = 20,
    } = req.query;

    // -------------------------------------------------
    // PAGINATION VALIDATION
    // -------------------------------------------------

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Page must be a positive integer.",
      });
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > 100
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Limit must be between 1 and 100.",
      });
    }

    const skip =
      (pageNumber - 1) * limitNumber;

    // -------------------------------------------------
    // BASE FILTER
    // -------------------------------------------------

    const filter = {
      farmer: req.user.userId,
    };

    // -------------------------------------------------
    // FARM FILTER
    // -------------------------------------------------

    if (farmId) {
      const farmCheck =
        await checkFarmOwnership(
          farmId,
          req.user
        );

      if (!farmCheck.valid) {
        return res.status(
          farmCheck.status
        ).json({
          success: false,
          message: farmCheck.message,
        });
      }

      filter.farm = farmId;
    }

    // -------------------------------------------------
    // FARM CROP FILTER
    // -------------------------------------------------

    if (farmCropId) {
      const farmCrop =
        await FarmCrop.findById(
          farmCropId
        ).populate("farm");

      if (!farmCrop) {
        return res.status(404).json({
          success: false,
          message:
            "Farm crop not found.",
        });
      }

      const cropFarmId =
        farmCrop.farm?._id?.toString();

      if (
        farmId &&
        cropFarmId !==
          farmId.toString()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "The selected crop does not belong to the selected farm.",
        });
      }

      const isAdmin =
        req.user?.role === "admin";

      const isOwner =
        farmCrop.farm?.farmer?.toString() ===
        req.user.userId;

      if (!isAdmin && !isOwner) {
        return res.status(403).json({
          success: false,
          message:
            "You are not authorized to access this farm crop.",
        });
      }

      filter.farmCrop = farmCropId;

      // If farmId was not supplied,
      // restrict transaction query to this farm.
      if (!farmId) {
        filter.farm =
          farmCrop.farm._id;
      }
    }

    // -------------------------------------------------
    // TYPE FILTER
    // -------------------------------------------------

    if (type) {
      if (
        !["expense", "income"].includes(
          type
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Type must be expense or income.",
        });
      }

      filter.type = type;
    }

    // -------------------------------------------------
    // CATEGORY FILTER
    // -------------------------------------------------

    if (category) {
      const allowedCategories = [
        "seeds",
        "fertilizer",
        "pesticide",
        "labour",
        "machinery",
        "irrigation",
        "fuel",
        "transport",
        "rent",
        "crop_sale",
        "livestock_sale",
        "government_support",
        "other",
      ];

      if (
        !allowedCategories.includes(
          category
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid transaction category.",
        });
      }

      filter.category = category;
    }

    // -------------------------------------------------
    // DATE FILTER
    // -------------------------------------------------

    if (startDate || endDate) {
      filter.date = {};

      if (startDate) {
        const start =
          new Date(startDate);

        if (
          Number.isNaN(
            start.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid start date.",
          });
        }

        start.setHours(
          0,
          0,
          0,
          0
        );

        filter.date.$gte = start;
      }

      if (endDate) {
        const end =
          new Date(endDate);

        if (
          Number.isNaN(
            end.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid end date.",
          });
        }

        end.setHours(
          23,
          59,
          59,
          999
        );

        filter.date.$lte = end;
      }
    }

    // -------------------------------------------------
    // GET TOTAL COUNT
    // -------------------------------------------------

    const totalTransactions =
      await FarmingTransaction.countDocuments(
        filter
      );

    // -------------------------------------------------
    // GET PAGINATED TRANSACTIONS
    // -------------------------------------------------

    const transactions =
      await FarmingTransaction.find(
        filter
      )
        .populate(
          "farm",
          "farmName area soilType location"
        )
        .populate(
          "farmCrop",
          "crop sowingDate season growthStage status area"
        )
        .populate(
          "farmer",
          "name phone"
        )
        .sort({
          date: -1,
          createdAt: -1,
        })
        .skip(skip)
        .limit(limitNumber);

    // -------------------------------------------------
    // PAGINATION CALCULATION
    // -------------------------------------------------

    const totalPages =
      Math.ceil(
        totalTransactions /
          limitNumber
      );

    const hasNextPage =
      pageNumber < totalPages;

    const hasPreviousPage =
      pageNumber > 1;

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,

      data: transactions,

      pagination: {
        page: pageNumber,
        limit: limitNumber,
        total: totalTransactions,
        totalPages,

        hasNextPage,
        hasPreviousPage,
      },
    });
  } catch (error) {
    console.error(
      "Get farming transactions error:",
      error
    );

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid farm, farm crop, or transaction ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch farming transactions.",
    });
  }
};

// =====================================================
// GET FARMING TRANSACTION SUMMARY
// =====================================================

const getFarmingTransactionSummary = async (req, res) => {
  try {
    const {
      farmId,
      farmCropId,
      startDate,
      endDate,
    } = req.query;

    // -------------------------------------------------
    // VALIDATE FARMER ID
    // -------------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(
        req.user.userId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID.",
      });
    }

    // -------------------------------------------------
    // BASE FILTER
    // IMPORTANT:
    // Aggregate does not automatically cast strings
    // to MongoDB ObjectIds.
    // -------------------------------------------------

    const filter = {
      farmer: new mongoose.Types.ObjectId(
        req.user.userId
      ),
    };

    // -------------------------------------------------
    // FARM FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmId
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid farm ID.",
        });
      }

      const farmCheck =
        await checkFarmOwnership(
          farmId,
          req.user
        );

      if (!farmCheck.valid) {
        return res.status(
          farmCheck.status
        ).json({
          success: false,
          message: farmCheck.message,
        });
      }

      filter.farm =
        new mongoose.Types.ObjectId(
          farmId
        );
    }

    // -------------------------------------------------
    // FARM CROP FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmCropId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmCropId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid farm crop ID.",
        });
      }

      const farmCrop =
        await FarmCrop.findById(
          farmCropId
        ).populate("farm");

      if (!farmCrop) {
        return res.status(404).json({
          success: false,
          message:
            "Farm crop not found.",
        });
      }

      const cropFarmId =
        farmCrop.farm?._id?.toString();

      if (
        farmId &&
        cropFarmId !==
          farmId.toString()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "The selected crop does not belong to the selected farm.",
        });
      }

      const isAdmin =
        req.user?.role === "admin";

      const isOwner =
        farmCrop.farm?.farmer?.toString() ===
        req.user.userId;

      if (!isAdmin && !isOwner) {
        return res.status(403).json({
          success: false,
          message:
            "You are not authorized to access this farm crop.",
        });
      }

      filter.farmCrop =
        new mongoose.Types.ObjectId(
          farmCropId
        );

      // If farmId was not supplied,
      // restrict summary to this crop's farm.
      if (!farmId) {
        filter.farm =
          farmCrop.farm._id;
      }
    }

    // -------------------------------------------------
    // DATE FILTER
    // -------------------------------------------------

    if (startDate || endDate) {
      filter.date = {};

      if (startDate) {
        const start =
          new Date(startDate);

        if (
          Number.isNaN(
            start.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid start date.",
          });
        }

        start.setHours(
          0,
          0,
          0,
          0
        );

        filter.date.$gte = start;
      }

      if (endDate) {
        const end =
          new Date(endDate);

        if (
          Number.isNaN(
            end.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid end date.",
          });
        }

        end.setHours(
          23,
          59,
          59,
          999
        );

        filter.date.$lte = end;
      }
    }

    // -------------------------------------------------
    // AGGREGATE EXPENSE / INCOME
    // -------------------------------------------------

    const summary =
      await FarmingTransaction.aggregate([
        {
          $match: filter,
        },

        {
          $group: {
            _id: "$type",

            totalAmount: {
              $sum: "$amount",
            },

            transactionCount: {
              $sum: 1,
            },
          },
        },
      ]);

    // -------------------------------------------------
    // DEFAULT VALUES
    // -------------------------------------------------

    let totalExpense = 0;
    let totalIncome = 0;

    let expenseCount = 0;
    let incomeCount = 0;

    // -------------------------------------------------
    // READ AGGREGATION RESULT
    // -------------------------------------------------

    summary.forEach((item) => {
      if (item._id === "expense") {
        totalExpense =
          item.totalAmount;

        expenseCount =
          item.transactionCount;
      }

      if (item._id === "income") {
        totalIncome =
          item.totalAmount;

        incomeCount =
          item.transactionCount;
      }
    });

    // -------------------------------------------------
    // CALCULATE PROFIT / LOSS
    // -------------------------------------------------

    const netProfitLoss =
      totalIncome - totalExpense;

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,

      data: {
        totalExpense,
        totalIncome,
        netProfitLoss,

        expenseCount,
        incomeCount,

        totalTransactions:
          expenseCount +
          incomeCount,
      },
    });
  } catch (error) {
    console.error(
      "Get farming transaction summary error:",
      error
    );

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid farm or farm crop ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to calculate farming transaction summary.",
    });
  }
};

// =====================================================
// GET EXPENSE CATEGORY BREAKDOWN
// =====================================================

const getExpenseCategoryBreakdown = async (req, res) => {
  try {
    const {
      farmId,
      farmCropId,
      startDate,
      endDate,
    } = req.query;

    // -------------------------------------------------
    // VALIDATE FARMER ID
    // -------------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(
        req.user.userId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID.",
      });
    }

    // -------------------------------------------------
    // BASE FILTER
    // -------------------------------------------------

    const filter = {
      farmer: new mongoose.Types.ObjectId(
        req.user.userId
      ),
      type: "expense",
    };

    // -------------------------------------------------
    // FARM FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmId
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid farm ID.",
        });
      }

      const farmCheck =
        await checkFarmOwnership(
          farmId,
          req.user
        );

      if (!farmCheck.valid) {
        return res.status(
          farmCheck.status
        ).json({
          success: false,
          message: farmCheck.message,
        });
      }

      filter.farm =
        new mongoose.Types.ObjectId(
          farmId
        );
    }

    // -------------------------------------------------
    // FARM CROP FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmCropId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmCropId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid farm crop ID.",
        });
      }

      const farmCrop =
        await FarmCrop.findById(
          farmCropId
        ).populate("farm");

      if (!farmCrop) {
        return res.status(404).json({
          success: false,
          message:
            "Farm crop not found.",
        });
      }

      const cropFarmId =
        farmCrop.farm?._id?.toString();

      if (
        farmId &&
        cropFarmId !==
          farmId.toString()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "The selected crop does not belong to the selected farm.",
        });
      }

      const isAdmin =
        req.user?.role === "admin";

      const isOwner =
        farmCrop.farm?.farmer?.toString() ===
        req.user.userId;

      if (!isAdmin && !isOwner) {
        return res.status(403).json({
          success: false,
          message:
            "You are not authorized to access this farm crop.",
        });
      }

      filter.farmCrop =
        new mongoose.Types.ObjectId(
          farmCropId
        );

      // If farmId was not supplied,
      // restrict breakdown to this farm.
      if (!farmId) {
        filter.farm =
          farmCrop.farm._id;
      }
    }

    // -------------------------------------------------
    // DATE FILTER
    // -------------------------------------------------

    if (startDate || endDate) {
      filter.date = {};

      if (startDate) {
        const start =
          new Date(startDate);

        if (
          Number.isNaN(
            start.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid start date.",
          });
        }

        start.setHours(
          0,
          0,
          0,
          0
        );

        filter.date.$gte = start;
      }

      if (endDate) {
        const end =
          new Date(endDate);

        if (
          Number.isNaN(
            end.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid end date.",
          });
        }

        end.setHours(
          23,
          59,
          59,
          999
        );

        filter.date.$lte = end;
      }
    }

    // -------------------------------------------------
    // AGGREGATE BY CATEGORY
    // -------------------------------------------------

    const breakdown =
      await FarmingTransaction.aggregate([
        {
          $match: filter,
        },

        {
          $group: {
            _id: "$category",

            totalAmount: {
              $sum: "$amount",
            },

            transactionCount: {
              $sum: 1,
            },
          },
        },

        {
          $sort: {
            totalAmount: -1,
          },
        },
      ]);

    // -------------------------------------------------
    // FORMAT RESPONSE
    // -------------------------------------------------

    const categories =
      breakdown.map((item) => ({
        category: item._id,
        totalAmount: item.totalAmount,
        transactionCount:
          item.transactionCount,
      }));

    const totalExpense =
      categories.reduce(
        (total, item) =>
          total + item.totalAmount,
        0
      );

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,

      data: {
        totalExpense,
        categories,
      },
    });
  } catch (error) {
    console.error(
      "Get expense category breakdown error:",
      error
    );

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid farm or farm crop ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to calculate expense category breakdown.",
    });
  }
};

// =====================================================
// UPDATE FARMING TRANSACTION
// =====================================================

const updateFarmingTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    // -------------------------------------------------
    // VALIDATE TRANSACTION ID
    // -------------------------------------------------

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID.",
      });
    }

    // -------------------------------------------------
    // FIND TRANSACTION
    // -------------------------------------------------

    const transaction =
      await FarmingTransaction.findById(id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Farming transaction not found.",
      });
    }

    // -------------------------------------------------
    // OWNERSHIP CHECK
    // -------------------------------------------------

    const isAdmin =
      req.user?.role === "admin";

    const isOwner =
      transaction.farmer?.toString() ===
      req.user.userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to update this transaction.",
      });
    }

    // -------------------------------------------------
    // ALLOWED FIELDS
    // -------------------------------------------------

    const {
      type,
      category,
      amount,
      date,
      description,
      paymentMethod,
      notes,
    } = req.body;

    // -------------------------------------------------
    // TYPE VALIDATION
    // -------------------------------------------------

    if (
      type !== undefined &&
      !["expense", "income"].includes(type)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Type must be expense or income.",
      });
    }

    // -------------------------------------------------
    // CATEGORY VALIDATION
    // -------------------------------------------------

    const allowedCategories = [
      "seeds",
      "fertilizer",
      "pesticide",
      "labour",
      "machinery",
      "irrigation",
      "fuel",
      "transport",
      "rent",
      "crop_sale",
      "livestock_sale",
      "government_support",
      "other",
    ];

    if (
      category !== undefined &&
      !allowedCategories.includes(category)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid transaction category.",
      });
    }

    // -------------------------------------------------
    // AMOUNT VALIDATION
    // -------------------------------------------------

    if (amount !== undefined) {
      const numericAmount =
        Number(amount);

      if (
        !Number.isFinite(
          numericAmount
        ) ||
        numericAmount <= 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Amount must be greater than 0.",
        });
      }

      transaction.amount =
        numericAmount;
    }

    // -------------------------------------------------
    // DATE VALIDATION
    // -------------------------------------------------

    if (date !== undefined) {
      const transactionDate =
        new Date(date);

      if (
        Number.isNaN(
          transactionDate.getTime()
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid transaction date.",
        });
      }

      transaction.date =
        transactionDate;
    }

    // -------------------------------------------------
    // UPDATE OPTIONAL FIELDS
    // -------------------------------------------------

    if (type !== undefined) {
      transaction.type = type;
    }

    if (category !== undefined) {
      transaction.category =
        category;
    }

    if (description !== undefined) {
      transaction.description =
        String(description).trim();
    }

    if (paymentMethod !== undefined) {
      const allowedPaymentMethods = [
        "cash",
        "upi",
        "bank_transfer",
        "card",
        "other",
      ];

      if (
        !allowedPaymentMethods.includes(
          paymentMethod
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid payment method.",
        });
      }

      transaction.paymentMethod =
        paymentMethod;
    }

    if (notes !== undefined) {
      transaction.notes =
        String(notes).trim();
    }

    // -------------------------------------------------
    // SAVE
    // -------------------------------------------------

    await transaction.save();

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,
      message:
        "Farming transaction updated successfully.",
      data: transaction,
    });
  } catch (error) {
    console.error(
      "Update farming transaction error:",
      error
    );

    if (
      error.name ===
      "ValidationError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid transaction data.",
        errors: Object.values(
          error.errors
        ).map(
          (item) => item.message
        ),
      });
    }

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid transaction data.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to update farming transaction.",
    });
  }
};


// =====================================================
// DELETE FARMING TRANSACTION
// =====================================================

const deleteFarmingTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    // -------------------------------------------------
    // VALIDATE TRANSACTION ID
    // -------------------------------------------------

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction ID.",
      });
    }

    // -------------------------------------------------
    // FIND TRANSACTION
    // -------------------------------------------------

    const transaction =
      await FarmingTransaction.findById(id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Farming transaction not found.",
      });
    }

    // -------------------------------------------------
    // OWNERSHIP CHECK
    // -------------------------------------------------

    const isAdmin =
      req.user?.role === "admin";

    const isOwner =
      transaction.farmer?.toString() ===
      req.user.userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to delete this transaction.",
      });
    }

    // -------------------------------------------------
    // DELETE TRANSACTION
    // -------------------------------------------------

    await FarmingTransaction.findByIdAndDelete(id);

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,
      message:
        "Farming transaction deleted successfully.",
      data: {
        transactionId: id,
      },
    });
  } catch (error) {
    console.error(
      "Delete farming transaction error:",
      error
    );

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid transaction ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to delete farming transaction.",
    });
  }
};

// =====================================================
// GET FARM / CROP WISE FINANCIAL ANALYSIS
// =====================================================

const getFarmCropFinancialAnalysis = async (req, res) => {
  try {
    const {
      farmId,
      farmCropId,
      startDate,
      endDate,
    } = req.query;

    // -------------------------------------------------
    // VALIDATE FARMER ID
    // -------------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(
        req.user.userId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID.",
      });
    }

    // -------------------------------------------------
    // BASE FILTER
    // -------------------------------------------------

    const matchFilter = {
      farmer: new mongoose.Types.ObjectId(
        req.user.userId
      ),
    };

    // -------------------------------------------------
    // FARM FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmId
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid farm ID.",
        });
      }

      const farmCheck =
        await checkFarmOwnership(
          farmId,
          req.user
        );

      if (!farmCheck.valid) {
        return res.status(
          farmCheck.status
        ).json({
          success: false,
          message: farmCheck.message,
        });
      }

      matchFilter.farm =
        new mongoose.Types.ObjectId(
          farmId
        );
    }

    // -------------------------------------------------
    // FARM CROP FILTER + OWNERSHIP CHECK
    // -------------------------------------------------

    if (farmCropId) {
      if (
        !mongoose.Types.ObjectId.isValid(
          farmCropId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid farm crop ID.",
        });
      }

      const farmCrop =
        await FarmCrop.findById(
          farmCropId
        ).populate("farm");

      if (!farmCrop) {
        return res.status(404).json({
          success: false,
          message:
            "Farm crop not found.",
        });
      }

      const cropFarmId =
        farmCrop.farm?._id?.toString();

      if (
        farmId &&
        cropFarmId !==
          farmId.toString()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "The selected crop does not belong to the selected farm.",
        });
      }

      const isAdmin =
        req.user?.role === "admin";

      const isOwner =
        farmCrop.farm?.farmer?.toString() ===
        req.user.userId;

      if (!isAdmin && !isOwner) {
        return res.status(403).json({
          success: false,
          message:
            "You are not authorized to access this farm crop.",
        });
      }

      matchFilter.farmCrop =
        new mongoose.Types.ObjectId(
          farmCropId
        );

      // If farmId is not supplied,
      // restrict analysis to this crop's farm.
      if (!farmId) {
        matchFilter.farm =
          farmCrop.farm._id;
      }
    }

    // -------------------------------------------------
    // DATE FILTER
    // -------------------------------------------------

    if (startDate || endDate) {
      matchFilter.date = {};

      if (startDate) {
        const start =
          new Date(startDate);

        if (
          Number.isNaN(
            start.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid start date.",
          });
        }

        start.setHours(
          0,
          0,
          0,
          0
        );

        matchFilter.date.$gte =
          start;
      }

      if (endDate) {
        const end =
          new Date(endDate);

        if (
          Number.isNaN(
            end.getTime()
          )
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Invalid end date.",
          });
        }

        end.setHours(
          23,
          59,
          59,
          999
        );

        matchFilter.date.$lte =
          end;
      }
    }

    // -------------------------------------------------
    // AGGREGATE FARM / CROP ANALYSIS
    // -------------------------------------------------

    const analysis =
      await FarmingTransaction.aggregate([
        {
          $match: matchFilter,
        },

        {
          $group: {
            _id: {
              farm: "$farm",
              farmCrop: "$farmCrop",
            },

            totalExpense: {
              $sum: {
                $cond: [
                  {
                    $eq: [
                      "$type",
                      "expense",
                    ],
                  },
                  "$amount",
                  0,
                ],
              },
            },

            totalIncome: {
              $sum: {
                $cond: [
                  {
                    $eq: [
                      "$type",
                      "income",
                    ],
                  },
                  "$amount",
                  0,
                ],
              },
            },

            expenseCount: {
              $sum: {
                $cond: [
                  {
                    $eq: [
                      "$type",
                      "expense",
                    ],
                  },
                  1,
                  0,
                ],
              },
            },

            incomeCount: {
              $sum: {
                $cond: [
                  {
                    $eq: [
                      "$type",
                      "income",
                    ],
                  },
                  1,
                  0,
                ],
              },
            },

            totalTransactions: {
              $sum: 1,
            },
          },
        },

        {
          $addFields: {
            netProfitLoss: {
              $subtract: [
                "$totalIncome",
                "$totalExpense",
              ],
            },
          },
        },

        {
          $sort: {
            netProfitLoss: -1,
          },
        },
      ]);

    // -------------------------------------------------
    // POPULATE FARM / FARMCROP DETAILS
    // -------------------------------------------------

    const result = [];

    for (const item of analysis) {
      const farm =
        await Farm.findById(
          item._id.farm
        ).select(
          "farmName area soilType location"
        );

      const farmCrop =
        await FarmCrop.findById(
          item._id.farmCrop
        )
          .populate(
            "crop",
            "name category"
          )
          .select(
            "crop sowingDate season growthStage status area"
          );

      result.push({
        farm: farm
          ? {
              _id: farm._id,
              farmName:
                farm.farmName,
              area: farm.area,
              soilType:
                farm.soilType,
              location:
                farm.location,
            }
          : null,

        farmCrop: farmCrop
          ? {
              _id: farmCrop._id,
              crop:
                farmCrop.crop,
              sowingDate:
                farmCrop.sowingDate,
              season:
                farmCrop.season,
              growthStage:
                farmCrop.growthStage,
              status:
                farmCrop.status,
              area:
                farmCrop.area,
            }
          : null,

        totalExpense:
          item.totalExpense,

        totalIncome:
          item.totalIncome,

        netProfitLoss:
          item.netProfitLoss,

        expenseCount:
          item.expenseCount,

        incomeCount:
          item.incomeCount,

        totalTransactions:
          item.totalTransactions,
      });
    }

    // -------------------------------------------------
    // RESPONSE
    // -------------------------------------------------

    return res.status(200).json({
      success: true,

      data: result,
    });
  } catch (error) {
    console.error(
      "Get farm crop financial analysis error:",
      error
    );

    if (
      error.name ===
      "CastError"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid farm or farm crop ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Failed to calculate farm crop financial analysis.",
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  createFarmingTransaction,
  getFarmingTransactions,
  getFarmingTransactionSummary,
  getExpenseCategoryBreakdown,
  updateFarmingTransaction,
  deleteFarmingTransaction,
  getFarmCropFinancialAnalysis,
};