import "./TransactionHistory.css";

const TransactionHistory = ({
  transactions = [],
  summary = {},
  loading = false,

  farms = [],

  transactionFilters = {},
  transactionFilterCrops = [],
  loadingTransactionFilterCrops = false,

  transactionPagination = {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  },

  deletingTransactionId = "",

  handleTransactionFilterChange,
  clearTransactionFilters,
  handleTransactionPageChange,
  handleOpenEdit,
  handleDeleteTransaction,

  getCategoryLabel,
  getPaymentMethodLabel,
  formatAmount,
  formatDate,
}) => {
  const totalTransactions =
    Number(transactionPagination.total) ||
    Number(summary.totalTransactions) ||
    0;

  return (
    <section className="transaction-history">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="transaction-history-header">
        <div>
          <div className="transaction-history-title">
            <span className="transaction-history-title-icon" aria-hidden="true">
              📋
            </span>

            <div>
              <h2>Transaction History</h2>

              <p>View, filter and manage your farming transactions.</p>
            </div>
          </div>
        </div>

        {!loading && (
          <div className="transaction-history-count">
            <strong>{totalTransactions}</strong>

            <span>
              {totalTransactions === 1 ? " transaction" : " transactions"}
            </span>
          </div>
        )}
      </div>

      {/* =================================================
          FILTERS
      ================================================= */}

      <div className="transaction-filters">
        <div className="transaction-filters-header">
          <div>
            <strong>Filter Transactions</strong>

            <span>Narrow down your farming records.</span>
          </div>

          <button
            type="button"
            className="transaction-clear-filters"
            onClick={clearTransactionFilters}
            disabled={loading}
          >
            Clear Filters
          </button>
        </div>

        <div className="transaction-filter-grid">
          {/* TYPE */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionType">Type</label>

            <select
              id="transactionType"
              name="type"
              value={transactionFilters.type || ""}
              onChange={handleTransactionFilterChange}
              disabled={loading}
            >
              <option value="">All Types</option>

              <option value="expense">Expense</option>

              <option value="income">Income</option>
            </select>
          </div>

          {/* FARM */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionFarm">Farm</label>

            <select
              id="transactionFarm"
              name="farmId"
              value={transactionFilters.farmId || ""}
              onChange={handleTransactionFilterChange}
              disabled={loading}
            >
              <option value="">All Farms</option>

              {/* Farm options are passed through
                  transactionFilters.farms when available */}
              {farms.map((farm) => (
                <option key={farm._id} value={farm._id}>
                  {farm.farmName}
                </option>
              ))}
            </select>
          </div>

          {/* CROP */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionCrop">Crop</label>

            <select
              id="transactionCrop"
              name="farmCropId"
              value={transactionFilters.farmCropId || ""}
              onChange={handleTransactionFilterChange}
              disabled={
                loading ||
                !transactionFilters.farmId ||
                loadingTransactionFilterCrops
              }
            >
              <option value="">
                {!transactionFilters.farmId
                  ? "Select farm first"
                  : loadingTransactionFilterCrops
                    ? "Loading crops..."
                    : "All Crops"}
              </option>

              {transactionFilterCrops.map((farmCrop) => (
                <option key={farmCrop._id} value={farmCrop._id}>
                  {farmCrop.crop?.name || "Unknown crop"}
                </option>
              ))}
            </select>
          </div>

          {/* CATEGORY */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionCategory">Category</label>

            <select
              id="transactionCategory"
              name="category"
              value={transactionFilters.category || ""}
              onChange={handleTransactionFilterChange}
              disabled={loading}
            >
              <option value="">All Categories</option>

              <option value="seeds">Seeds</option>

              <option value="fertilizer">Fertilizer</option>

              <option value="pesticide">Pesticide</option>

              <option value="labour">Labour</option>

              <option value="machinery">Machinery</option>

              <option value="irrigation">Irrigation</option>

              <option value="fuel">Fuel</option>

              <option value="transport">Transport</option>

              <option value="rent">Rent</option>

              <option value="crop_sale">Crop Sale</option>

              <option value="livestock_sale">Livestock Sale</option>

              <option value="government_support">Government Support</option>

              <option value="other">Other</option>
            </select>
          </div>

          {/* START DATE */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionStartDate">From</label>

            <input
              id="transactionStartDate"
              type="date"
              name="startDate"
              value={transactionFilters.startDate || ""}
              onChange={handleTransactionFilterChange}
              disabled={loading}
            />
          </div>

          {/* END DATE */}

          <div className="transaction-filter-field">
            <label htmlFor="transactionEndDate">To</label>

            <input
              id="transactionEndDate"
              type="date"
              name="endDate"
              value={transactionFilters.endDate || ""}
              onChange={handleTransactionFilterChange}
              disabled={loading}
            />
          </div>
        </div>
      </div>

      {/* =================================================
          CONTENT
      ================================================= */}

      {loading ? (
        <div
          className="transaction-history-loading"
          role="status"
          aria-live="polite"
        >
          <div className="transaction-history-spinner"></div>

          <h3>Loading transactions...</h3>

          <p>Please wait while your farming records are being loaded.</p>
        </div>
      ) : transactions.length === 0 ? (
        <div className="transaction-history-empty">
          <div className="transaction-history-empty-icon" aria-hidden="true">
            📋
          </div>

          <h3>No transactions found</h3>

          <p>No farming transactions match your current filters.</p>

          <button
            type="button"
            className="transaction-empty-clear"
            onClick={clearTransactionFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* =================================================
              TRANSACTION LIST
          ================================================= */}

          <div className="transaction-history-list">
            {transactions.map((transaction) => {
              const isIncome = transaction.type === "income";

              const amount = Number(transaction.amount) || 0;

              const farmName = transaction.farm?.farmName || "Unknown farm";

              const cropName =
                transaction.farmCrop?.crop?.name || "Unknown crop";

              const category = getCategoryLabel(transaction.category);

              const paymentMethod = getPaymentMethodLabel(
                transaction.paymentMethod,
              );

              const isDeleting = deletingTransactionId === transaction._id;

              return (
                <article
                  className={`transaction-card ${
                    isIncome
                      ? "transaction-card-income"
                      : "transaction-card-expense"
                  }`}
                  key={transaction._id}
                >
                  {/* TYPE ICON */}

                  <div
                    className={`transaction-type-icon ${
                      isIncome
                        ? "transaction-income-icon"
                        : "transaction-expense-icon"
                    }`}
                    aria-hidden="true"
                  >
                    {isIncome ? "↑" : "↓"}
                  </div>

                  {/* MAIN CONTENT */}

                  <div className="transaction-main">
                    <div className="transaction-title-row">
                      <h3>{isIncome ? "Income" : "Expense"}</h3>

                      <span
                        className={`transaction-type-badge ${
                          isIncome ? "income-badge" : "expense-badge"
                        }`}
                      >
                        {isIncome ? "Income" : "Expense"}
                      </span>
                    </div>

                    <p className="transaction-description">
                      {transaction.description || category}
                    </p>

                    <div className="transaction-meta">
                      <span>🌾 {farmName}</span>

                      <span>🌱 {cropName}</span>

                      <span>📅 {formatDate(transaction.date)}</span>

                      <span>🏷️ {category}</span>

                      <span>💳 {paymentMethod}</span>
                    </div>

                    {transaction.notes && (
                      <div className="transaction-notes">
                        <span>Note:</span>

                        <p>{transaction.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* AMOUNT */}

                  <div
                    className={`transaction-amount ${
                      isIncome ? "income-amount" : "expense-amount"
                    }`}
                  >
                    <span>{isIncome ? "Income" : "Expense"}</span>

                    <strong>
                      {isIncome ? "+" : "−"}₹{formatAmount(amount)}
                    </strong>
                  </div>

                  {/* ACTIONS */}

                  <div className="transaction-actions">
                    <button
                      type="button"
                      className="transaction-edit-button"
                      onClick={() => handleOpenEdit(transaction)}
                      disabled={isDeleting || Boolean(deletingTransactionId)}
                      aria-label={`Edit ${
                        isIncome ? "income" : "expense"
                      } transaction`}
                    >
                      ✏️
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      className="transaction-delete-button"
                      onClick={() => handleDeleteTransaction(transaction)}
                      disabled={isDeleting || Boolean(deletingTransactionId)}
                      aria-label={`Delete ${
                        isIncome ? "income" : "expense"
                      } transaction`}
                    >
                      {isDeleting ? "Deleting..." : "🗑️ Delete"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* =================================================
              PAGINATION
          ================================================= */}

          {transactionPagination.totalPages > 1 && (
            <div className="transaction-pagination">
              <button
                type="button"
                className="transaction-page-button"
                onClick={() =>
                  handleTransactionPageChange(transactionPagination.page - 1)
                }
                disabled={!transactionPagination.hasPreviousPage || loading}
              >
                ← Previous
              </button>

              <div className="transaction-page-info">
                <span>Page</span>

                <strong>{transactionPagination.page}</strong>

                <span>of</span>

                <strong>{transactionPagination.totalPages}</strong>
              </div>

              <button
                type="button"
                className="transaction-page-button"
                onClick={() =>
                  handleTransactionPageChange(transactionPagination.page + 1)
                }
                disabled={!transactionPagination.hasNextPage || loading}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default TransactionHistory;
