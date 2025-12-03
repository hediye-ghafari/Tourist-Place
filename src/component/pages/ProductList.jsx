import { useEffect, useState } from "react";
import ProductCard from "../product/ProductCard";
import { fetchProducts, deleteProduct } from "../../Api";
import { Link } from "react-router-dom";
import Spinner from "../ui/Spinner";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError("خطا در دریافت اطلاعات!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setModalOpen(true);
  };

  const confirmDelete = async () => {
    await deleteProduct(selectedId);
    setProducts((prev) => prev.filter((p) => p.id !== selectedId));
    setModalOpen(false);
  };

  const cancelDelete = () => {
    setSelectedId(null);
    setModalOpen(false);
  };

  const filteredProducts = products.filter(
    (p) => p.name && p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <div className="text-center text-slate-600 dark:text-slate-300 mt-6">
        <Spinner />
      </div>
    );

  if (error)
    return (
      <p className="text-center text-red-600 dark:text-red-400 mt-6">{error}</p>
    );

  return (
    <div className="p-6">
      {/* Search + Add Button */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="جستجو..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full md:w-1/2 p-2 rounded 
            bg-slate-200 text-slate-900 
            border border-slate-300
            dark:bg-slate-800 dark:text-white 
            dark:border-slate-700
            transition
          "
        />

        <Link
          to="/add"
          className="
            bg-blue-600 text-white px-4 py-2 rounded ml-4
            hover:bg-blue-700 
            dark:bg-blue-500 dark:hover:bg-blue-600
            transition
          "
        >
          افزودن مکان گردشگری جدید
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} onDelete={handleDeleteClick} />
        ))}
      </div>
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl w-80">
            <h2 className="text-lg font-semibold text-center mb-4">
              مطمئنی میخوای حذفش کنی؟
            </h2>

            <div className="flex justify-between gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg"
              >
                حذف کن
              </button>

              <button
                onClick={cancelDelete}
                className="flex-1 bg-slate-400 text-white py-2 rounded-lg"
              >
                لغو
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty Result */}
      {filteredProducts.length === 0 && (
        <p className="text-center mt-6 text-slate-500 dark:text-slate-400">
          هیچ محصولی یافت نشد.
        </p>
      )}
    </div>
  );
};

export default ProductList;
