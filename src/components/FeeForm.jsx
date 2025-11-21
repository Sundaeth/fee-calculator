// src/components/FeeForm.jsx
import { useState } from "react";

const toStr = (v) => (v === "" ? "" : String(v));

function FeeForm({ onCalculate }) {
  const [itemPrice, setItemPrice] = useState(299);
  const [quantity, setQuantity] = useState(1);
  const [productCostPerItem, setProductCostPerItem] = useState(150);

  // value ในช่อง (ใช้ได้ทั้งตอนเป็น % และ THB)
  const [sellerDiscountValue, setSellerDiscountValue] = useState(0);
  const [platformDiscountValue, setPlatformDiscountValue] = useState(0);

  // โหมดของส่วนลด: 'percent' | 'amount'
  const [sellerDiscountMode, setSellerDiscountMode] = useState("percent");
  const [platformDiscountMode, setPlatformDiscountMode] =
    useState("percent");

  const [shippingPaidByBuyer, setShippingPaidByBuyer] = useState(0);

  // แปลงค่าที่กรอกให้เป็น "เปอร์เซ็นต์" ก่อนส่งไปสมองหลังบ้าน
  const normalizePercent = (mode, value, grossSales) => {
    const numVal = Number(value) || 0;
    if (mode === "percent") return numVal;
    if (grossSales <= 0) return 0;
    // mode = amount (THB) → แปลงเป็น % ของ grossSales
    return (numVal / grossSales) * 100;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const priceNum = Number(itemPrice) || 0;
    const qtyNum = Number(quantity) || 0;
    const grossSales = priceNum * qtyNum;

    const sellerDiscountPercent = normalizePercent(
      sellerDiscountMode,
      sellerDiscountValue,
      grossSales
    );

    const platformDiscountPercent = normalizePercent(
      platformDiscountMode,
      platformDiscountValue,
      grossSales
    );

    onCalculate({
      itemPrice,
      quantity,
      productCostPerItem,
      sellerDiscountPercent,
      platformDiscountPercent,
      shippingPaidByBuyer,
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h2>Order Input</h2>
        <p>Fill in price, cost, discount, and shipping.</p>
      </div>

      <div className="form-grid">
        {/* Price */}
        <div className="form-group">
          <label>Price per item (THB)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={toStr(itemPrice)}
            onChange={(e) => setItemPrice(e.target.value)}
          />
        </div>

        {/* Quantity */}
        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            min="1"
            step="1"
            value={toStr(quantity)}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        {/* Product cost */}
        <div className="form-group">
          <label>Product cost per item</label>
          <div className="discount-group">
            <input
              type="number"
              min="0"
              step="0.01"
              value={toStr(productCostPerItem)}
              onChange={(e) =>
                setProductCostPerItem(e.target.value)
              }
            />
          </div>
        </div>

        {/* Seller discount */}
        <div className="form-group">
          <label>Seller discount</label>
          <div className="discount-group">
            <input
              type="number"
              min="0"
              step="0.01"
              value={toStr(sellerDiscountValue)}
              onChange={(e) =>
                setSellerDiscountValue(e.target.value)
              }
            />
            <select
              value={sellerDiscountMode}
              onChange={(e) =>
                setSellerDiscountMode(e.target.value)
              }
            >
              <option value="percent">%</option>
              <option value="amount">THB</option>
            </select>
          </div>
        </div>

        {/* Platform discount */}
        <div className="form-group">
          <label>Platform discount</label>
          <div className="discount-group">
            <input
              type="number"
              min="0"
              step="0.01"
              value={toStr(platformDiscountValue)}
              onChange={(e) =>
                setPlatformDiscountValue(e.target.value)
              }
            />
            <select
              value={platformDiscountMode}
              onChange={(e) =>
                setPlatformDiscountMode(e.target.value)
              }
            >
              <option value="percent">%</option>
              <option value="amount">THB</option>
            </select>
          </div>
        </div>

        {/* Shipping fee */}
        <div className="form-group">
          <label>Buyer Shipping Fee</label>
          <div className="discount-group">
            <input
              type="number"
              min="0"
              step="0.01"
              value={toStr(shippingPaidByBuyer)}
              onChange={(e) =>
                setShippingPaidByBuyer(e.target.value)
              }
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-button">
          Calculate
        </button>
      </div>
    </form>
  );
}

export default FeeForm;
