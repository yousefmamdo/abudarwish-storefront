
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMeta } from "../utils/meta";
import { toast } from "react-hot-toast";

// مخطط التحقق
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(4)
});

export default function Login(){
  const { t } = useTranslation();
  const { login } = useAuth();               // تأكد من المسار: ../context/AuthContext.jsx
  const nav = useNavigate();
  useMeta(t("seo.login"));

  const { register, handleSubmit, formState:{ errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data) => {
    try {
      login(data);
      toast.success("✓");
      nav("/catalog");
    } catch (e) {
      toast.error(t("auth.error_login"));
      console.error(e);
    }
  };

  return (
    <div className="container-p py-10 max-w-md">
      <h1 className="text-3xl font-bold mb-6">{t("auth.login")}</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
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
        <button className="btn-primary" disabled={isSubmitting}>{t("auth.login")}</button>
      </form>
      <p className="mt-3 text-sm">
        {t("auth.no_account")}{" "}
        <Link to="/register" className="text-amber-700">{t("auth.go_register")}</Link>
      </p>
    </div>
  );
}
