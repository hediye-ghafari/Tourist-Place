import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-slate-900 dark:bg-slate-900 dark:text-white p-4">
      <h1 className="text-4xl font-bold mb-4 text-red-600 dark:text-red-400">
        😞 مشکلی پیش آمده!
      </h1>
      <p className="text-lg mb-6 text-center text-slate-700 dark:text-slate-300">
        متأسفانه صفحه‌ای که دنبال آن هستید پیدا نشد یا خطایی رخ داده است.
      </p>
      <Link
        to="/"
        className="bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
};

export default ErrorPage;
