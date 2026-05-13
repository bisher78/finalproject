import { useState } from "react";
import "./Authentication.css";
import { useNavigate } from "react-router-dom";
import { useSignUp } from "@clerk/clerk-react";

export default function Authentication() {
  let [code, setcode] = useState("");
  let [error, setError] = useState("");

  const { isLoaded, signUp } = useSignUp();
  const navigate = useNavigate();

  async function click(e) {
    e.preventDefault();

    if (!code || code.length < 6) {
      setError("الرجاء إدخال رمز مكون من 6 أرقام");
      return;
    }
    if (!isLoaded) return;
    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: code,
      });
      if (completeSignUp.status === "complete") {
        navigate("/", { replace: true });
      }
    } catch (err) {
      if (err.errors?.[0]?.code === "verification_code_incorrect") {
        setError("الرمز غير صحيح، حاول مرة أخرى");
      } else if (err.errors?.[0]?.code === "verification_code_expired") {
        setError("انتهت صلاحية الرمز، اطلب رمزاً جديداً");
      } else {
        setError("فشل التحقق: " + (err.errors?.[0]?.message || "حدث خطأ"));
      }
    }
  }
  return (
    <div className="main2">
      <div className="con2">
        <br />
        <h3>تم ارسال رسالة تحقق للايميل تفقده وادخل الرمز ادناه</h3>
        <input
          value={code}
          onChange={(e) => {
            setcode(e.target.value);
            setError("");
          }}
          className="au"
          placeholder="الرمز"
        />
        {error && <p className="errorauth">{error}</p>}
        <button onClick={click} className="btnmain">
          تحقق
        </button>
      </div>
    </div>
  );
}