// src/components/ResultPanel.jsx

function formatMoney(value) {
  if (value == null || Number.isNaN(value)) return "-";
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function ResultPanel({ result }) {
  if (!result) {
    return (
      <div className="card">
        <div className="card-header">
          <h2>Result Summary</h2>
          <p>Fill the form and click Calculate.</p>
        </div>
        <p className="placeholder-text">
          No result yet. Please calculate first.
        </p>
      </div>
    );
  }

  const {
    platform,
    grossSales,
    sellerDiscountValue,
    platformDiscountValue,
    priceAfterSellerDiscount,
    customerPayment,
    commission,
    commerceGrowth,
    serviceFee,
    transactionFee,
    infraFee,
    totalPlatformFees,
    totalProductCost,
    payoutBeforeProductCost,
    profit,
  } = result;

  const netMargin =
    customerPayment > 0 ? (profit / customerPayment) * 100 : 0;

  return (
    <div className="card results-wrapper">
      <div className="card-header">
        <h2>Result Summary</h2>
        <p>
          Platform:{" "}
          <strong>{platform === "tiktok" ? "TikTok Shop" : "Shopee"}</strong>
        </p>
      </div>

      <div className="results-grid">
        <div className="result-card card">
          <h3>Gross Sales</h3>
          <p className="result-value">{formatMoney(grossSales)}</p>
          <span className="result-label">Before all discounts & fees</span>
        </div>

        <div className="result-card card">
          <h3>Discounts</h3>
          <p className="result-value">
            {formatMoney((sellerDiscountValue || 0) + (platformDiscountValue || 0))}
          </p>
          <span className="result-label">
            Seller {formatMoney(sellerDiscountValue || 0)} · Platform{" "}
            {formatMoney(platformDiscountValue || 0)}
          </span>
        </div>

        <div className="result-card card">
          <h3>After Seller Discount</h3>
          <p className="result-value">
            {formatMoney(priceAfterSellerDiscount)}
          </p>
          <span className="result-label">Base for commission / service</span>
        </div>

        <div className="result-card card">
          <h3>Customer Payment</h3>
          <p className="result-value">{formatMoney(customerPayment)}</p>
          <span className="result-label">After discounts + shipping</span>
        </div>

        <div className="result-card card">
          <h3>Platform Fees</h3>
          <p className="result-value">
            {formatMoney(totalPlatformFees)}
          </p>
          <span className="result-label">
            Comm {formatMoney(commission || 0)} ·{" "}
            {platform === "tiktok"
              ? `Growth ${formatMoney(commerceGrowth || 0)}`
              : `Service ${formatMoney(serviceFee || 0)}`}{" "}
            · Tx {formatMoney(transactionFee || 0)} · Infra{" "}
            {formatMoney(infraFee || 0)}
          </span>
        </div>

        <div className="result-card card">
          <h3>Product Cost</h3>
          <p className="result-value">
            {formatMoney(totalProductCost)}
          </p>
          <span className="result-label">Total cost of goods sold</span>
        </div>

        <div
          className={`result-card card ${
            profit >= 0 ? "positive" : "negative"
          }`}
        >
          <h3>Profit</h3>
          <p className="result-value">{formatMoney(profit)}</p>
          <span className="result-label">
            Margin: {netMargin.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="extra-line">
        <span>
          Payout from platform before product cost:{" "}
          <strong>{formatMoney(payoutBeforeProductCost)}</strong>
        </span>
      </div>
    </div>
  );
}

export default ResultPanel;
