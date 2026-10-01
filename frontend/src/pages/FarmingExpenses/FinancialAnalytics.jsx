import "./FinancialAnalytics.css";

const formatAmount = (amount) => {
  const value = Number(amount) || 0;

  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const FinancialAnalytics = ({
  summary = {},
}) => {
  const totalIncome =
    Number(summary.totalIncome) || 0;

  const totalExpense =
    Number(summary.totalExpense) || 0;

  const netProfitLoss =
    Number(summary.netProfitLoss) || 0;

  const totalTransactions =
    Number(summary.totalTransactions) || 0;

  const incomeCount =
    Number(summary.incomeCount) || 0;

  const expenseCount =
    Number(summary.expenseCount) || 0;

  /*
   * Profit margin:
   * Net Profit / Total Income × 100
   */
  const profitMargin =
    totalIncome > 0
      ? (netProfitLoss / totalIncome) * 100
      : 0;

  /*
   * Income vs Expense percentage
   */
  const totalFinancialValue =
    totalIncome + totalExpense;

  const incomePercentage =
    totalFinancialValue > 0
      ? (totalIncome / totalFinancialValue) * 100
      : 0;

  const expensePercentage =
    totalFinancialValue > 0
      ? (totalExpense / totalFinancialValue) * 100
      : 0;

  const isProfit =
    netProfitLoss > 0;

  const isLoss =
    netProfitLoss < 0;

  const isNeutral =
    netProfitLoss === 0;

  return (
    <section className="financial-analytics">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="financial-analytics-header">

        <div>
          <h2>
            Financial Overview
          </h2>

          <p>
            Understand your farming income,
            expenses and overall profitability.
          </p>
        </div>

        <div className="financial-analytics-status">

          <span className="financial-status-dot"></span>

          <span>
            Financial Summary
          </span>

        </div>

      </div>

      {/* =================================================
          OVERVIEW CARDS
      ================================================= */}

      <div className="financial-overview-grid">

        {/* TOTAL INCOME */}

        <article className="financial-overview-card income-card">

          <div className="financial-overview-icon">
            ↑
          </div>

          <div className="financial-overview-content">

            <span>
              Total Income
            </span>

            <strong>
              ₹{formatAmount(totalIncome)}
            </strong>

            <small>
              {incomeCount}{" "}
              {incomeCount === 1
                ? "income transaction"
                : "income transactions"}
            </small>

          </div>

        </article>

        {/* TOTAL EXPENSE */}

        <article className="financial-overview-card expense-card">

          <div className="financial-overview-icon">
            ↓
          </div>

          <div className="financial-overview-content">

            <span>
              Total Expenses
            </span>

            <strong>
              ₹{formatAmount(totalExpense)}
            </strong>

            <small>
              {expenseCount}{" "}
              {expenseCount === 1
                ? "expense transaction"
                : "expense transactions"}
            </small>

          </div>

        </article>

        {/* NET PROFIT / LOSS */}

        <article
          className={`financial-overview-card ${
            isProfit
              ? "profit-card"
              : isLoss
              ? "loss-card"
              : "neutral-card"
          }`}
        >

          <div className="financial-overview-icon">
            {isProfit
              ? "↗"
              : isLoss
              ? "↘"
              : "—"}
          </div>

          <div className="financial-overview-content">

            <span>
              Net Profit / Loss
            </span>

            <strong>
              {isProfit
                ? "+"
                : isLoss
                ? "-"
                : ""}
              ₹
              {formatAmount(
                Math.abs(netProfitLoss)
              )}
            </strong>

            <small>
              {isProfit
                ? "Currently profitable"
                : isLoss
                ? "Currently running at a loss"
                : "No profit or loss yet"}
            </small>

          </div>

        </article>

        {/* PROFIT MARGIN */}

        <article className="financial-overview-card margin-card">

          <div className="financial-overview-icon">
            %
          </div>

          <div className="financial-overview-content">

            <span>
              Profit Margin
            </span>

            <strong>
              {profitMargin.toFixed(1)}%
            </strong>

            <small>
              Based on total income
            </small>

          </div>

        </article>

      </div>

      {/* =================================================
          FINANCIAL PERFORMANCE
      ================================================= */}

      <div className="financial-performance">

        <div className="financial-performance-header">

          <div>
            <h3>
              Financial Performance
            </h3>

            <p>
              Income compared with farming expenses.
            </p>
          </div>

          <div className="financial-total-transactions">

            <span>
              Transactions
            </span>

            <strong>
              {totalTransactions}
            </strong>

          </div>

        </div>

        {/* =================================================
            INCOME / EXPENSE BAR
        ================================================= */}

        <div className="financial-comparison">

          <div className="financial-comparison-labels">

            <div>
              <span className="comparison-income-dot"></span>

              <span>
                Income
              </span>

              <strong>
                ₹{formatAmount(totalIncome)}
              </strong>
            </div>

            <div>
              <span className="comparison-expense-dot"></span>

              <span>
                Expenses
              </span>

              <strong>
                ₹{formatAmount(totalExpense)}
              </strong>
            </div>

          </div>

          <div
            className="financial-comparison-bar"
            aria-label="Income and expense comparison"
          >

            <div
              className="financial-income-bar"
              style={{
                width: `${incomePercentage}%`,
              }}
            ></div>

            <div
              className="financial-expense-bar"
              style={{
                width: `${expensePercentage}%`,
              }}
            ></div>

          </div>

          <div className="financial-comparison-percentages">

            <span>
              Income{" "}
              {incomePercentage.toFixed(1)}%
            </span>

            <span>
              Expenses{" "}
              {expensePercentage.toFixed(1)}%
            </span>

          </div>

        </div>

        {/* =================================================
            FINANCIAL RESULT
        ================================================= */}

        <div
          className={`financial-result ${
            isProfit
              ? "result-profit"
              : isLoss
              ? "result-loss"
              : "result-neutral"
          }`}
        >

          <div className="financial-result-icon">

            {isProfit
              ? "✓"
              : isLoss
              ? "!"
              : "—"}

          </div>

          <div className="financial-result-content">

            <span>
              Financial Result
            </span>

            <strong>
              {isProfit
                ? "Your farming activities are currently profitable."
                : isLoss
                ? "Your expenses are currently higher than your income."
                : "Income and expenses are currently balanced."}
            </strong>

          </div>

          <div className="financial-result-amount">

            <span>
              Net Result
            </span>

            <strong>
              {isProfit
                ? "+"
                : isLoss
                ? "-"
                : ""}
              ₹
              {formatAmount(
                Math.abs(netProfitLoss)
              )}
            </strong>

          </div>

        </div>

      </div>

    </section>
  );
};

export default FinancialAnalytics;