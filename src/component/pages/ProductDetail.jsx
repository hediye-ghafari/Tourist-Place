import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../../Api";
import Spinner from "./../ui/Spinner";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const fetchedProduct = await getProductById(Number(id));
        setProduct(fetchedProduct);
      } catch (err) {
        console.error("خطا در دریافت اطلاعات محصول:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  if (loading)
    return (
      <div className="text-center text-slate-600 dark:text-slate-300 mt-6">
        <Spinner />
      </div>
    );

  if (!product)
    return (
      <p className="text-center text-red-600 dark:text-red-400 mt-6">
        محصولی یافت نشد!
      </p>
    );

  return (
    <div className="flex justify-center p-6">
      <div
        className="
          w-full max-w-md 
          bg-slate-100 text-slate-800 
          dark:bg-slate-800 dark:text-white
          rounded-xl shadow-lg p-6 space-y-4
        "
      >
        <h1 className="text-2xl font-bold">{product.name}</h1>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded-lg shadow-md"
        />

        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-center">
          <strong className=" text-slate-800 dark:text-white">توضیحات:</strong>
          {product.desc}
        </p>

        <Link
          to="/"
          className="
            inline-block mt-4
            bg-blue-600 hover:bg-blue-500
            dark:bg-blue-500 dark:hover:bg-blue-400
            text-white font-medium
            px-4 py-2 rounded-lg transition
          "
        >
          بازگشت به لیست
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
