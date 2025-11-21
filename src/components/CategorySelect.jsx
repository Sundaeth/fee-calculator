// src/components/CategorySelect.jsx

function CategorySelect({ platform, categoryKey, onChange, tiktokCategories, shopeeCategories }) {
  const categories =
    platform === "tiktok" ? Object.values(tiktokCategories) : Object.values(shopeeCategories);

  return (
    <div className="card small-card">
      <div className="form-group">
        <label>Category</label>
        <select
          value={categoryKey}
          onChange={(e) => onChange(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat.key} value={cat.key}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default CategorySelect;
