import "./FarmCropFinancialAnalysis.css";

const FarmCropFinancialAnalysis = ({
  financialAnalysis = [],
  loading = false,
  formatAmount,
}) => {
  /* =========================================================
     LOADING STATE
  ========================================================= */

  if (loading) {
    return (
      <section className="farm-crop-financial-analysis">
        <div className="farm-crop-analysis-header">
          <div className="farm-crop-analysis-heading">
            <span
              className="farm-crop-analysis-icon"
              aria-hidden="true"
            >
              📊
            </span>

            <div>
              <h2>
                Farm & Crop Analysis
              </h2>

              <p>
                Track income, expenses and
                profitability for each crop.
              </p>
            </div>
          </div>
        </div>

        <div
          className="farm-crop-analysis-loading"
          role="status"
          aria-live="polite"
        >
          <div className="farm-crop-loading-spinner"></div>

          <h3>
            Loading financial analysis...
          </h3>

          <p>
            Please wait while your farm and
            crop financial data is calculated.
          </p>
        </div>
      </section>
    );
  }

  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (!Array.isArray(financialAnalysis) ||
      financialAnalysis.length === 0) {
    return (
      <section className="farm-crop-financial-analysis">
        <div className="farm-crop-analysis-header">
          <div className="farm-crop-analysis-heading">
            <span
              className="farm-crop-analysis-icon"
              aria-hidden="true"
            >
              📊
            </span>

            <div>
              <h2>
                Farm & Crop Analysis
              </h2>

              <p>
                Track income, expenses and
                profitability for each crop.
              </p>
            </div>
          </div>
        </div>

        <div className="farm-crop-analysis-empty">
          <div
            className="farm-crop-empty-icon"
            aria-hidden="true"
          >
            🌾
          </div>

          <h3>
            No financial analysis available
          </h3>

          <p>
            Add farming expenses or income to
            see farm-wise and crop-wise
            financial results.
          </p>
        </div>
      </section>
    );
  }

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <section className="farm-crop-financial-analysis">

      <div className="farm-crop-analysis-header">

        <div className="farm-crop-analysis-heading">
          <span
            className="farm-crop-analysis-icon"
            aria-hidden="true"
          >
            📊
          </span>

          <div>
            <h2>
              Farm & Crop Analysis
            </h2>

            <p>
              Track income, expenses and
              profitability for each crop.
            </p>
          </div>
        </div>

        <div className="farm-crop-analysis-count">
          <strong>
            {financialAnalysis.length}
          </strong>

          <span>
            {financialAnalysis.length === 1
              ? " crop"
              : " crops"}
          </span>
        </div>

      </div>

      <div className="farm-crop-analysis-grid">

        {financialAnalysis.map(
          (item, index) => {

            const totalExpense =
              Number(
                item.totalExpense
              ) || 0;

            const totalIncome =
              Number(
                item.totalIncome
              ) || 0;

            const netProfitLoss =
              Number(
                item.netProfitLoss
              ) || 0;

            const expenseCount =
              Number(
                item.expenseCount
              ) || 0;

            const incomeCount =
              Number(
                item.incomeCount
              ) || 0;

            const totalTransactions =
              Number(
                item.totalTransactions
              ) || 0;

            const farmName =
              item.farm?.farmName ||
              "Unknown Farm";

            const cropName =
              item.farmCrop?.crop?.name ||
              "Unknown Crop";

            const cropCategory =
              item.farmCrop?.crop?.category ||
              "";

            const cropArea =
              item.farmCrop?.area?.value;

            const cropAreaUnit =
              item.farmCrop?.area?.unit ||
              "";

            const isProfit =
              netProfitLoss > 0;

            const isLoss =
              netProfitLoss < 0;

            const isBreakEven =
              netProfitLoss === 0;

            /*
             * Profit margin is calculated against
             * total income. When there is no income,
             * margin is not meaningful.
             */
            const profitMargin =
              totalIncome > 0
                ? (netProfitLoss /
                    totalIncome) *
                  100
                : null;

            /*
             * Return on investment is calculated
             * against total expenses.
             */
            const returnOnInvestment =
              totalExpense > 0
                ? (netProfitLoss /
                    totalExpense) *
                  100
                : null;

            let resultLabel =
              "Break-even";

            let resultClass =
              "analysis-result-break-even";

            let resultIcon =
              "⚖️";

            if (isProfit) {
              resultLabel = "Profit";
              resultClass =
                "analysis-result-profit";
              resultIcon = "📈";
            } else if (isLoss) {
              resultLabel = "Loss";
              resultClass =
                "analysis-result-loss";
              resultIcon = "📉";
            }

            return (
              <article
                className="farm-crop-analysis-card"
                key={
                  item.farmCrop?._id ||
                  `${item.farm?._id}-${index}`
                }
              >

                {/* =========================================
                    CARD HEADER
                ========================================= */}

                <div className="farm-crop-card-header">

                  <div className="farm-crop-card-identity">

                    <div
                      className="farm-crop-card-icon"
                      aria-hidden="true"
                    >
                      🌱
                    </div>

                    <div>
                      <h3>
                        {cropName}
                      </h3>

                      <p>
                        🌾 {farmName}
                      </p>
                    </div>

                  </div>

                  {cropCategory && (
                    <span className="farm-crop-category">
                      {cropCategory}
                    </span>
                  )}

                </div>

                {/* =========================================
                    CROP AREA
                ========================================= */}

                {cropArea !== undefined &&
                  cropArea !== null && (
                    <div className="farm-crop-area">

                      <span>
                        Crop Area
                      </span>

                      <strong>
                        {cropArea}{" "}
                        {cropAreaUnit}
                      </strong>

                    </div>
                  )}

                {/* =========================================
                    PROFIT / LOSS RESULT
                ========================================= */}

                <div
                  className={`farm-crop-result ${resultClass}`}
                >

                  <div className="farm-crop-result-icon">
                    {resultIcon}
                  </div>

                  <div className="farm-crop-result-content">

                    <span>
                      Financial Result
                    </span>

                    <strong>
                      {resultLabel}
                    </strong>

                  </div>

                  <div className="farm-crop-result-amount">
                    <span>
                      Net
                    </span>

                    <strong>
                      {isProfit
                        ? "+"
                        : isLoss
                        ? "−"
                        : ""}

                      ₹
                      {formatAmount(
                        Math.abs(
                          netProfitLoss
                        )
                      )}
                    </strong>
                  </div>

                </div>

                {/* =========================================
                    FINANCIAL METRICS
                ========================================= */}

                <div className="farm-crop-financial-metrics">

                  <div className="farm-crop-metric expense-metric">

                    <span>
                      Expenses
                    </span>

                    <strong>
                      ₹
                      {formatAmount(
                        totalExpense
                      )}
                    </strong>

                  </div>

                  <div className="farm-crop-metric income-metric">

                    <span>
                      Income
                    </span>

                    <strong>
                      ₹
                      {formatAmount(
                        totalIncome
                      )}
                    </strong>

                  </div>

                </div>

                {/* =========================================
                    MARGIN / ROI
                ========================================= */}

                <div className="farm-crop-performance">

                  <div className="farm-crop-performance-item">

                    <span>
                      Profit Margin
                    </span>

                    <strong
                      className={
                        profitMargin === null
                          ? "metric-unavailable"
                          : profitMargin >= 0
                          ? "metric-positive"
                          : "metric-negative"
                      }
                    >
                      {profitMargin === null
                        ? "—"
                        : `${profitMargin.toFixed(
                            1
                          )}%`}
                    </strong>

                  </div>

                  <div className="farm-crop-performance-divider"></div>

                  <div className="farm-crop-performance-item">

                    <span>
                      Return on Investment
                    </span>

                    <strong
                      className={
                        returnOnInvestment ===
                        null
                          ? "metric-unavailable"
                          : returnOnInvestment >=
                            0
                          ? "metric-positive"
                          : "metric-negative"
                      }
                    >
                      {returnOnInvestment ===
                      null
                        ? "—"
                        : `${returnOnInvestment.toFixed(
                            1
                          )}%`}
                    </strong>

                  </div>

                </div>

                {/* =========================================
                    TRANSACTION STATS
                ========================================= */}

                <div className="farm-crop-transaction-stats">

                  <div>
                    <span>
                      Expenses
                    </span>

                    <strong>
                      {expenseCount}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Income
                    </span>

                    <strong>
                      {incomeCount}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Transactions
                    </span>

                    <strong>
                      {totalTransactions}
                    </strong>
                  </div>

                </div>

              </article>
            );
          }
        )}

      </div>

    </section>
  );
};

export default FarmCropFinancialAnalysis;