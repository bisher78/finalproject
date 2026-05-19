import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSignIn } from "@clerk/clerk-react";
import "./forget.css";

export default function VerifyResetCode() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const { isLoaded, signIn } = useSignIn();
  const navigate = useNavigate();

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("resetEmail");
    if (!storedEmail) {
      setError("لم يتم العثور على البريد الإلكتروني. يرجى المحاولة مرة أخرى.");
      setTimeout(() => {
        navigate("/forget");
      }, 3000);
    } else {
      setEmail(storedEmail);
    }
  }, [navigate]);

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanCode = code.trim();

    if (!isLoaded) {
      setError("جاري تحميل خدمة Clerk، حاول مرة أخرى");
      return;
    }

    if (!cleanCode) {
      setError("أدخلي رمز التحقق أولاً");
      return;
    }

    setLoading(true);
    setError("");

    try {
      console.log("جاري التحقق من الرمز:", cleanCode);
      
      // استخدم المحاولة الحالية من signIn
      const result = await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code: cleanCode,
      });

      console.log("نتيجة التحقق:", result);
      console.log("حالة النتيجة:", result.status);

      // تحقق من الحالة الصحيحة - needs_new_password هي الحالة الصحيحة
      if (result.status === "needs_new_password") {
        console.log("✓ الرمز صحيح! جاري التحويل إلى reset-password");
        
        // تخزين معلومات الجلسة
        sessionStorage.setItem("resetSignInId", result.id);
        
        navigate("/reset-password", { 
          state: { 
            email: email,
            signInId: result.id 
          }
        });
      } else if (result.status === "needs_reset_password") {
        // بعض الإصدارات تستخدم needs_reset_password
        console.log("✓ الرمز صحيح (needs_reset_password)! جاري التحويل");
        sessionStorage.setItem("resetSignInId", result.id);
        navigate("/reset-password", { 
          state: { 
            email: email,
            signInId: result.id 
          }
        });
      } else if (result.status === "complete") {
        // إذا اكتملت العملية مباشرة
        console.log("✓ العملية مكتملة!");
        navigate("/");
      } else {
        throw new Error(`حالة غير متوقعة: ${result.status}. المتوقعة: needs_new_password`);
      }
      
    } catch (err) {
      console.error("خطأ في التحقق:", err);
      // رسالة خطأ واضحة للمستخدم
      if (err.errors?.[0]?.message === "Incorrect code") {
        setError("❌ الرمز الذي أدخلته غير صحيح. تأكدي من الرقم المكون من 6 أرقام ثم حاولي مرة أخرى.");
      } else {
        setError(err.errors?.[0]?.message || "حدث خطأ أثناء التحقق من الرمز");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleResendCode() {
    setLoading(true);
    setError("");
    
    try {
      // إعادة إرسال الرمز
      await signIn.create({
        strategy: "reset_password_email_code",
        identifier: email,
      });
      
      // عرض رسالة نجاح
      const msg = document.createElement("p");
      msg.className = "status-message";
      msg.textContent = "✓ تم إعادة إرسال رمز التحقق إلى بريدك الإلكتروني";
      msg.style.color = "green";
      msg.style.marginTop = "10px";
      const card = document.querySelector(".forget-card");
      const oldMsg = card?.querySelector(".status-message");
      if (oldMsg) oldMsg.remove();
      card?.insertBefore(msg, card.querySelector("button"));
      setTimeout(() => msg.remove(), 5000);
      
      // تفريغ حقل الرمز
      setCode("");
      
    } catch (err) {
      setError("تعذر إعادة إرسال الرمز. حاولي مرة أخرى لاحقاً.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="forget-page">
      <form className="forget-card" onSubmit={handleSubmit}>
        <h1>Verify Reset Code</h1>
        <p>
          تم إرسال رمز التحقق إلى البريد الإلكتروني: <strong>{email}</strong>
          <br />
          الرجاء إدخال رمز التحقق المكون من <strong>6 أرقام</strong> في الحقل أدناه.
        </p>
        
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="مثال: 123456"
          inputMode="numeric"
          autoComplete="one-time-code"
          required
          disabled={loading}
          style={{ 
            textAlign: "center", 
            fontSize: "1.5rem", 
            letterSpacing: "5px",
            fontWeight: "bold"
          }}
          maxLength={6}
        />
        
        {error && <p className="error-message" style={{color: "red", marginTop: "10px"}}>{error}</p>}
        
        <button type="submit" disabled={loading} style={{marginTop: "20px"}}>
          {loading ? "جاري التحقق..." : "تأكيد الرمز"}
        </button>
        
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1rem" }}>
          <button 
            type="button"
            onClick={handleResendCode}
            disabled={loading}
            style={{ background: "none", border: "none", color: "#007bff", cursor: "pointer", fontSize: "0.9rem" }}
          >
            إعادة إرسال الرمز
          </button>
          <Link className="forget-link" to="/forget" style={{ fontSize: "0.9rem" }}>
            استخدام بريد إلكتروني مختلف
          </Link>
        </div>
        
        <Link className="forget-link" to="/" style={{ marginTop: "1rem" }}>
          العودة إلى تسجيل الدخول
        </Link>
      </form>
    </div>
  );
}