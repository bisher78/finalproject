import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useSignIn } from "@clerk/clerk-react";
import "./forget.css";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { isLoaded, signIn, setActive } = useSignIn();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || sessionStorage.getItem("resetEmail");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isLoaded) {
      setError("جاري تحميل الخدمة، حاول مرة أخرى");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمة المرور غير متطابقة");
      return;
    }

    if (password.length < 8) {
      setError("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      console.log("جاري إعادة تعيين كلمة المرور...");

      const result = await signIn.resetPassword({
        password: password,
      });

      console.log("نتيجة إعادة التعيين:", result);

      if (result.status === "complete") {
    
        await setActive({ session: result.createdSessionId });
        
        setMessage(" تم تغيير كلمة المرور بنجاح! جاري التوجيه...");

        sessionStorage.removeItem("resetEmail");
        sessionStorage.removeItem("resetSignInId");

        setTimeout(() => {
          navigate("/");
        }, 1000);
      } else if (result.status === "needs_second_factor") {

        setError("مطلوب عامل تحقق إضافي");
      } else {
        throw new Error(`حالة غير متوقعة: ${result.status}`);
      }
      
    } catch (err) {
      console.error("خطأ في إعادة التعيين:", err);
      setError(err.errors?.[0]?.message || "حدث خطأ أثناء تغيير كلمة المرور");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="forget-page">
      <form className="forget-card" onSubmit={handleSubmit}>
        <h1>إعادة تعيين كلمة المرور</h1>
        <p>أدخل كلمة المرور الجديدة للحساب: <strong>{email}</strong></p>
        
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="كلمة المرور الجديدة (8 أحرف على الأقل)"
          required
          disabled={loading}
        />
        
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="تأكيد كلمة المرور الجديدة"
          required
          disabled={loading}
        />
        
        {error && <p className="error-message" style={{color: "red"}}>{error}</p>}
        {message && <p className="status-message" style={{color: "green"}}>{message}</p>}
        
        <button type="submit" disabled={loading}>
          {loading ? "جاري التغيير..." : "تغيير كلمة المرور"}
        </button>
        
        <Link className="forget-link" to="/">
          العودة إلى تسجيل الدخول
        </Link>
      </form>
    </div>
  );
}