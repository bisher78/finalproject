import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSignIn } from "@clerk/clerk-react";
import "./forget.css";

export default function Forget() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { isLoaded, signIn } = useSignIn();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanEmail = email.trim();

    if (!isLoaded) {
      setError("جاري تحميل خدمة Clerk، حاول مرة أخرى");
      return;
    }

    if (!cleanEmail) {
      setError("أدخلي البريد الإلكتروني أولاً");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      console.log("1. بدء عملية إعادة تعيين كلمة المرور لـ:", cleanEmail);
      
      // الطريقة الصحيحة لإرسال رمز إعادة تعيين كلمة المرور
      await signIn.create({
        strategy: "reset_password_email_code",
        identifier: cleanEmail,
      });
      
      console.log("2. تم إرسال الرمز بنجاح");
      
      // حفظ البريد الإلكتروني
      sessionStorage.setItem("resetEmail", cleanEmail);
      
      setMessage("تم إرسال رمز التحقق إلى بريدك الإلكتروني. جاري التحويل...");
      
      // التحويل إلى صفحة التحقق بعد 1.5 ثانية
      setTimeout(() => {
        console.log("3. جاري التحويل إلى صفحة التحقق");
        navigate("/verify-reset-code");
      }, 1500);
      
    } catch (err) {
      console.error("خطأ في الإرسال:", err);
      setError(err.errors?.[0]?.message || "تعذر إرسال رسالة إعادة التعيين");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="forget-page">
      <form className="forget-card" onSubmit={handleSubmit}>
        <h1>Forget Password</h1>
        <p>
          أدخلي بريدك الإلكتروني ليتم إرسال رمز التحقق. سيتم تحويلك تلقائياً إلى صفحة إدخال الرمز.
        </p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@example.com"
          autoComplete="email"
          required
          disabled={loading}
        />
        {error && <p className="error-message">{error}</p>}
        {message && <p className="status-message">{message}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "جاري الإرسال..." : "إرسال رمز التحقق"}
        </button>
        <Link className="forget-link" to="/">
          العودة إلى تسجيل الدخول
        </Link>
      </form>
    </div>
  );
}