// Category pills plus the price sort dropdown, shown above the product grid.
function CategoryFilter({
  categories,
  activeCategory,
  setActiveCategory,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="filters">
      <div className="category-pills">
        <button
          className={
            activeCategory === "all" ? "pill pill-active" : "pill"
          }
          onClick={() => setActiveCategory("all")}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "pill pill-active" : "pill"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <select
        className="sort-select"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="default">Sort: Default</option>
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
