import "./CategoryAnalytics.css";

const CategoryAnalytics = ({
  categoryBreakdown = {},
  loading = false,
  getCategoryLabel,
  formatAmount,
}) => {
  const categories = Array.isArray(
    categoryBreakdown.categories
  )
    ? categoryBreakdown.categories
    : [];

  const totalExpense =
    Number(categoryBreakdown.totalExpense) || 0;

  /* =========================================================
     LOADING STATE
  ========================================================= */

  if (loading) {
    return (
      <section className="category-analytics">
        <div className="category-analytics-header">
          <div>
            <h2>Expense Analytics</h2>

            <p>
              Understand where your farming
              money is being spent.
            </p>
          </div>
        </div>

        <div className="category-analytics-loading">
          <div className="category-loading-spinner"></div>

          <h3>Loading expense analytics...</h3>

          <p>
            Please wait while we calculate
            your category-wise expenses.
          </p>
        </div>
      </section>
    );
  }

  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (categories.length === 0) {
    return (
      <section className="category-analytics">
        <div className="category-analytics-header">
          <div>
            <h2>Expense Analytics</h2>

            <p>
              Understand where your farming
              money is being spent.
            </p>
          </div>
        </div>

        <div className="category-analytics-empty">
          <div className="category-empty-icon">
            📊
          </div>

          <h3>No expense data yet</h3>

          <p>
            Add farming expenses to see
            category-wise financial analytics.
          </p>
        </div>
      </section>
    );
  }

  /* =========================================================
     SORT CATEGORIES
  ========================================================= */

  const sortedCategories = [
    ...categories,
  ].sort(
    (a, b) =>
      Number(b.totalAmount || 0) -
      Number(a.totalAmount || 0)
  );

  const highestCategory =
    sortedCategories[0];

  const highestAmount =
    Number(
      highestCategory?.totalAmount
    ) || 0;

  const highestPercentage =
    totalExpense > 0
      ? (highestAmount / totalExpense) * 100
      : 0;

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <section className="category-analytics">

      <div className="category-analytics-header">
        <div>
          <h2>
            Expense Analytics
          </h2>

          <p>
            Understand where your farming
            money is being spent.
          </p>
        </div>

        <div className="category-total">
          <span>
            Total Expenses
          </span>

          <strong>
            ₹{formatAmount(totalExpense)}
          </strong>
        </div>
      </div>

      {/* Highest Spending Category */}

      <div className="highest-category-card">
        <div className="highest-category-icon">
          💡
        </div>

        <div className="highest-category-content">
          <span>
            Highest Spending Category
          </span>

          <strong>
            {getCategoryLabel(
              highestCategory.category
            )}
          </strong>

          <p>
            ₹
            {formatAmount(
              highestAmount
            )}{" "}
            ({highestPercentage.toFixed(1)}%
            of total expenses)
          </p>
        </div>
      </div>

      {/* Category List */}

      <div className="category-analytics-list">
        {sortedCategories.map(
          (item) => {
            const amount =
              Number(
                item.totalAmount
              ) || 0;

            const count =
              Number(
                item.transactionCount
              ) || 0;

            const percentage =
              totalExpense > 0
                ? Math.min(
                    100,
                    (amount /
                      totalExpense) *
                      100
                  )
                : 0;

            return (
              <article
                className="category-analytics-item"
                key={item.category}
              >
                <div className="category-item-top">

                  <div className="category-item-name">
                    <div className="category-item-icon">
                      🏷️
                    </div>

                    <div>
                      <h3>
                        {getCategoryLabel(
                          item.category
                        )}
                      </h3>

                      <span>
                        {count}{" "}
                        {count === 1
                          ? "transaction"
                          : "transactions"}
                      </span>
                    </div>
                  </div>

                  <div className="category-item-amount">
                    <strong>
                      ₹{formatAmount(amount)}
                    </strong>

                    <span>
                      {percentage.toFixed(1)}%
                    </span>
                  </div>

                </div>

                <div
                  className="category-analytics-progress"
                  aria-hidden="true"
                >
                  <span
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </article>
            );
          }
        )}
      </div>

    </section>
  );
};

export default CategoryAnalytics;