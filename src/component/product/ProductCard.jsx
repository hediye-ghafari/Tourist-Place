import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product, onDelete }) => {
  return (
    <div
      className="
        bg-slate-100 text-slate-800 
        dark:bg-slate-800 dark:text-white
        p-4 rounded-lg shadow-md 
        flex flex-col justify-between 
        hover:shadow-xl transition
      "
    >
      {/* image product */}
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover rounded-md mb-4"
        />
      )}

      {/*  product information */}
      <div className="flex-1">
        <h2 className="text-lg font-bold text-center">{product.name}</h2>

        <p
          className="
            text-sm 
            text-slate-600 dark:text-slate-400 
            mt-1 text-center
          "
        >
          {product.desc?.length > 60
            ? product.desc.slice(0, 60) + "..."
            : product.desc || ""}
        </p>
      </div>

      {/* buttons */}
      <div className="flex justify-between mt-4 gap-2">
        <Link
          to={`/edit/${product.id}`}
          className="
            flex-1 text-center 
            bg-yellow-500 hover:bg-yellow-400 
            text-white font-semibold py-2 rounded-lg 
            shadow-md hover:shadow-lg transition-all duration-200
          "
        >
          ویرایش
        </Link>

        <button
          onClick={() => onDelete(product.id)}
          className="
            flex-1 
            bg-red-600 hover:bg-red-500 
            text-white font-semibold py-2 rounded-lg 
            shadow-md hover:shadow-lg transition-all duration-200
          "
        >
          حذف
        </button>

        <Link
          to={`/details/${product.id}`}
          className="
            flex-1 text-center
            bg-blue-600 hover:bg-blue-500 
            text-white font-semibold py-2 rounded-lg 
            shadow-md hover:shadow-lg transition-all duration-200
          "
        >
          جزئیات
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
