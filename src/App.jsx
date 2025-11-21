// src/App.jsx
import { useState } from "react";
import "./App.css";
import PlatformTabs from "./components/PlatformTabs";
import CategorySelect from "./components/CategorySelect";
import FeeForm from "./components/FeeForm";
import ResultPanel from "./components/ResultPanel";
import {
  calculateOrderForPlatform,
  TIKTOK_CATEGORIES,
  SHOPEE_CATEGORIES,
} from "./utils/fees";

function App() {
  const [platform, setPlatform] = useState("tiktok"); // "tiktok" | "shopee"
  const [categoryKey, setCategoryKey] = useState("lifestyle");
  const [joinedGrowthProgram, setJoinedGrowthProgram] = useState(true); // TikTok
  const [joinedXtraProgram, setJoinedXtraProgram] = useState(false); // Shopee
  const [paymentType, setPaymentType] = useState("normal"); // Shopee
  const [result, setResult] = useState(null);

  // รีเซ็ตค่า category / options เมื่อเปลี่ยน platform
  const handlePlatformChange = (value) => {
    setPlatform(value);
    if (value === "tiktok") {
      setCategoryKey("lifestyle");
    } else {
      setCategoryKey("nonMallClothes");
    }
    setResult(null);
  };

  const handleCalculate = (formValues) => {
    const input = {
      ...formValues,
      categoryKey,
      joinedGrowthProgram,
      joinedXtraProgram,
      paymentType,
    };

    const calcResult = calculateOrderForPlatform(platform, input);
    setResult(calcResult);
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-name">FeeLab</span>
        </div>
        <p className="subtitle">
          Calculate real profit for TikTok Shop & Shopee after all fees.
        </p>
      </header>

      <main className="app-main">
        <PlatformTabs selected={platform} onChange={handlePlatformChange} />

        <div className="options-row">
          <CategorySelect
            platform={platform}
            categoryKey={categoryKey}
            onChange={setCategoryKey}
            tiktokCategories={TIKTOK_CATEGORIES}
            shopeeCategories={SHOPEE_CATEGORIES}
          />

          <div className="card small-card">
            {platform === "tiktok" ? (
              <div className="toggle-group">
                <label>
                  <input
                    type="checkbox"
                    checked={joinedGrowthProgram}
                    onChange={(e) =>
                      setJoinedGrowthProgram(e.target.checked)
                    }
                  />
                  Join Commerce Growth Program (promo/free shipping)
                </label>
              </div>
            ) : (
              <>
                <div className="toggle-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={joinedXtraProgram}
                      onChange={(e) =>
                        setJoinedXtraProgram(e.target.checked)
                      }
                    />
                    Join Xtra / campaign (Service fee)
                  </label>
                </div>

                <div className="form-group">
                  <label>Payment Type</label>
                  <select
                    value={paymentType}
                    onChange={(e) => setPaymentType(e.target.value)}
                  >
                    <option value="normal">Normal (3.21%)</option>
                    <option value="spaylater">SPayLater (~3%)</option>
                    <option value="spaylaterSpecial">
                      SPayLater Special (~6%)
                    </option>
                  </select>
                </div>
              </>
            )}
          </div>
        </div>

        <section className="layout-grid">
          <FeeForm onCalculate={handleCalculate} />
          <ResultPanel result={result} />
        </section>
      </main>

      <footer className="app-footer">
        <span>Built with React + Vite</span>
      </footer>
    </div>
  );
}

export default App;
