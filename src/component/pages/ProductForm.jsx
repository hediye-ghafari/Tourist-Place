import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { addProduct, updateProduct, getProductById } from "../../Api";
import { useNavigate, useParams } from "react-router-dom";

// Yup
const schema = Yup.object().shape({
  name: Yup.string().required("عنوان الزامی است"),
  desc: Yup.string().required("توضیحات الزامی است"),
  image: Yup.string().url("آدرس تصویر معتبر نیست").required("تصویر الزامی است"),
});

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      desc: "",
      image: "",
    },
  });

  useEffect(() => {
    if (isEdit) {
      const loadProduct = async () => {
        const product = await getProductById(id);
        reset(product);
      };
      loadProduct();
    }
  }, [id]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await updateProduct({ ...data, id });
      } else {
        await addProduct(data);
      }
      navigate("/");
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-4  text-slate-900 dark:bg-slate-900 dark:text-white">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {isEdit ? "ویرایش محصول" : "افزودن محصول"}
        </h2>

        <div>
          <label className="text-slate-700 dark:text-slate-300">عنوان</label>
          <input
            {...register("name")}
            className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-slate-700 dark:text-slate-300">توضیحات</label>
          <textarea
            {...register("desc")}
            className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white"
          />
          {errors.desc && <p className="text-red-500">{errors.desc.message}</p>}
        </div>

        <div>
          <label className="text-slate-700 dark:text-slate-300">
            آدرس تصویر
          </label>
          <input
            {...register("image")}
            className="w-full p-2 rounded border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white"
          />
          {errors.image && (
            <p className="text-red-500">{errors.image.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 p-2 rounded text-white transition disabled:bg-gray-400"
        >
          {isEdit ? "ثبت ویرایش" : "افزودن مکان گردشگری"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
