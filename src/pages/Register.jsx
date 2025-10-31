import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMeta } from "../utils/meta";
import { toast } from "react-hot-toast";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(4)
});

export default function Register(){
  const { t } = useTranslation();
  const { register: reg } = useAuth();
  const nav = useNavigate();
  useMeta(t("seo.register"));

  const { register, handleSubmit, formState:{ errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data) => {
    try { reg(data); toast.success("✓"); nav("/catalog"); }
    catch (e) { toast.error(t("auth.error_email_used")); }
  };

  return (
    <div className="container-p py-10 max-w-md">
      <h1 className="text-3xl font-bold mb-6">{t("auth.register")}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div>
          <label className="label">{t("auth.name")}</label>
          <input className="input" {...register("name")} />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label">{t("auth.email")}</label>
          <input className="input" {...register("email")} />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="label">{t("auth.password")}</label>
          <input type="password" className="input" {...register("password")} />
          {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
        </div>
        <button className="btn-primary" disabled={isSubmitting}>{t("auth.register")}</button>
      </form>
      <p className="mt-3 text-sm">{t("auth.have_account")} <Link to="/login" className="text-amber-700">{t("auth.go_login")}</Link></p>
    </div>
  );
}
