import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductGrid from "./components/ProductGrid";
import ProductDetail from "./components/ProductDetail";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch the product list from the Fake Store API.
  async function fetchProducts() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Could not load products. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  // Fetch the category list for the filter pills.
  async function fetchCategories() {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products/categories"
      );
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      // If categories fail, the "All" filter still works on its own.
      setCategories([]);
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Search, category filter and sorting all work together here.
  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "all") {
      list = list.filter((product) => product.category === activeCategory);
    }

    if (searchText.trim() !== "") {
      list = list.filter((product) =>
        product.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (sortOrder === "low-to-high") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-to-low") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activeCategory, searchText, sortOrder]);

  return (
    <>
      <Header searchText={searchText} setSearchText={setSearchText} />

      <main className="container main-content">
        <section className="page-intro">
          <h1>Shop the latest products</h1>
          <p>Clothing, jewellery, electronics and more — all in one place.</p>
        </section>

        {loading ? (
          <div className="empty-state">
            <h3>Loading products...</h3>
            <p>Please wait a moment.</p>
          </div>
        ) : error ? (
          <div className="empty-state">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="btn" onClick={fetchProducts}>
              Try Again
            </button>
          </div>
        ) : (
          <>
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />
            <ProductGrid
              products={visibleProducts}
              onSelect={setSelectedProduct}
            />
          </>
        )}
      </main>

      <Footer />

      <ProductDetail
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <CartDrawer />
    </>
  );
}

export default App;
