import { useProducts } from "../context/ProductsContext";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useMeta } from "../utils/meta";
import { toast } from "react-hot-toast";

const schema = z.object({
  name: z.string().min(2),
  price: z.string().refine((v) => !isNaN(parseFloat(v)), "Must be a number"),
  category: z.string().min(1),
  image: z.string().url(),
  tags: z.string().optional()
});

export default function AddProduct(){
  const { addProduct } = useProducts();
  const { t } = useTranslation();
  useMeta(t("seo.add"));

  const { register, handleSubmit, formState:{ errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name:"", price:"", category:"", image:"", tags:"" }
  });

  const onSubmit = (form) => {
    const price = parseFloat(form.price || "0");
    const payload = {
      name: form.name.trim(),
      price: isNaN(price)?0:price,
      category: form.category || "أخرى",
      image: form.image,
      tags: form.tags ? form.tags.split(",").map(t=>t.trim()).filter(Boolean) : []
    };
    addProduct(payload);
    toast.success(t("add.success"));
    reset();
  };

  return (
    <div className="container-p py-10 max-w-xl">
      <h1 className="text-3xl font-bold mb-6">{t("add.title")}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div><label className="label">{t("auth.name")}</label><input className="input" {...register("name")} />{errors.name&&<p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}</div>
        <div><label className="label">{t("add.price")}</label><input className="input" {...register("price")} />{errors.price&&<p className="text-red-600 text-sm mt-1">{errors.price.message}</p>}</div>
        <div><label className="label">{t("product.category")}</label><input className="input" {...register("category")} />{errors.category&&<p className="text-red-600 text-sm mt-1">{errors.category.message}</p>}</div>
        <div><label className="label">{t("add.image")}</label><input className="input" {...register("image")} />{errors.image&&<p className="text-red-600 text-sm mt-1">{errors.image.message}</p>}</div>
        <div><label className="label">{t("add.tags_hint")}</label><input className="input" {...register("tags")} /></div>
        <button className="btn-primary w-fit" disabled={isSubmitting}>{t("add.submit")}</button>
      </form>
    </div>
  );
}
