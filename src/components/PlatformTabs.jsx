// src/components/PlatformTabs.jsx

function PlatformTabs({ selected, onChange }) {
  return (
    <div className="tabs">
      <button
        className={`tab-button ${selected === "tiktok" ? "active" : ""}`}
        onClick={() => onChange("tiktok")}
      >
        TikTok Shop
      </button>
      <button
        className={`tab-button ${selected === "shopee" ? "active" : ""}`}
        onClick={() => onChange("shopee")}
      >
        Shopee
      </button>
    </div>
  );
}

export default PlatformTabs;
