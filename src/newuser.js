import { useState } from "react";
import "./Newuser.css";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useSignUp, useClerk } from "@clerk/clerk-react";

const REGISTERED_USERS_KEY = "registeredUsers";

function readRegisteredUsers() {
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRegisteredUsers(users) {
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

export default function Newuser() {
  let [firstname, setfirstname] = useState("");
  let [lastname, setlastname] = useState("");
  let [username, setusername] = useState("");
  let [Email, setEmail] = useState("");
  let [phonenumber, setphonenumber] = useState("");
  let [password, setpassword] = useState("");
  let [pass, setpass] = useState(false);
  let [passerror, setpasserror] = useState("");
  let [passwordStrength, setPasswordStrength] = useState(0);
  let [age, setAge] = useState("");
  const { signOut } = useClerk();
  const { isLoaded, signUp } = useSignUp();
  const navigate = useNavigate();
  function checkPasswordStrength(pwd) {
  let strength = 0;
  
  if (pwd.length >= 6) strength++;
  if (pwd.length >= 10) strength++;
  if (/[A-Z]/.test(pwd)) strength++;
  if (/[0-9]/.test(pwd)) strength++;
  if (/[^A-Za-z0-9]/.test(pwd)) strength++;

  if (strength <= 2) return 0;      
  if (strength <= 4) return 1;    
  return 2;                          
}
  function clickpass() {
    if (pass === false) {
      setpass(true);
    } else {
      setpass(false);
    }
  }
  async function clicksub(e) {
    e.preventDefault();
    
    const isFormComplete = [firstname, lastname, username, Email, phonenumber, password]
    .every((field) => field !== "");
    if (!isFormComplete) {
    alert("you must fill all fields!");
    return;
  }
    if (!isFormComplete) {
      alert("you must fill all fields!");
      return;
    }
    if (!isLoaded) {
    alert("Authentication is still loading, please try again.");
    return;
  }
    if (passerror || !password) {
      alert(passerror || "Please enter a valid password");
      return;
    }
    if (!isLoaded) return;
    await signOut();
    try {
      await signUp.create({
        emailAddress: Email,
        password: password,
        firstName: firstname,
        lastName: lastname,
        unsafeMetadata: {
          username: username,
        },
      });
      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      const users = readRegisteredUsers();
      const normalizedEmail = Email.trim().toLowerCase();
      const userRecord = {
        email: normalizedEmail,
        username: username.trim(),
        firstName: firstname.trim(),
        lastName: lastname.trim(),
        phoneNumber: phonenumber.trim(),
        password,
      };

      const existingUserIndex = users.findIndex(
        (user) => user.email?.toLowerCase() === normalizedEmail,
      );

      if (existingUserIndex >= 0) {
        users[existingUserIndex] = userRecord;
      } else {
        users.push(userRecord);
      }

      writeRegisteredUsers(users);
      navigate("/Authentication");
    } catch (err) {
      alert("فشل إنشاء الحساب: " + (err.errors?.[0]?.message || "حدث خطأ"));
    }
  }

  return (
    <div className="main4">
<div className="main9">
      <div className="con1">
        <br></br>
        <h1>انشاء حساب جديد</h1>
        <p>مرحباً بكِ في ملاذ لومينا للجمال. يرجى إدخال تفاصيلكِ للانضمام.</p>
        <div className="names">
<span className="all">
          <h2>الاسم الاول</h2>
          <input
            value={firstname}
            onChange={(e) => setfirstname(e.target.value)}
            placeholder="محمد الاحمد"
          />
        </span>
<span className="all">
          <h2>Email</h2>
          <input
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@gmail.com"
          />
        </span>
        </div>
        <div className="names">
           <span className="all">
<h2>العمر(+16)</h2>
<input value={age} placeholder="25" onChange={(e) => setAge(e.target.value)} />
        </span>       
        <span className="all">
          <h2>phone number</h2>
          <input
          className="no-spinner"
            type="number"
            value={phonenumber}
            onChange={(e) => setphonenumber(e.target.value)}
            placeholder="099xxxxxxx"
          />
        </span>
        </div>
        <div className="all">
          <h2>password</h2>
          <div className="pass_con">
            <input
              className="pass"
              value={password}
              onChange={(e) => {
    setpassword(e.target.value);
    setPasswordStrength(checkPasswordStrength(e.target.value));
    if (e.target.value.length > 0 && e.target.value.length < 6) {
      setpasserror("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
    } else {
      setpasserror("");
    }
  }}
              placeholder="........"
            />
            <span className="eye1" onClick={clickpass}>
              {pass ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          {password && (
  <div className="password-strength">
    <div className="strength-bars">
      <div className={`strength-bar ${passwordStrength >= 0 ? 'active' : ''} ${passwordStrength === 0 ? 'weak' : ''}`}></div>
      <div className={`strength-bar ${passwordStrength >= 1 ? 'active' : ''} ${passwordStrength === 1 ? 'medium' : ''}`}></div>
      <div className={`strength-bar ${passwordStrength >= 2 ? 'active' : ''} ${passwordStrength === 2 ? 'strong' : ''}`}></div>
    </div>
    <p className={`strength-text ${
      passwordStrength === 0 ? 'weak' : passwordStrength === 1 ? 'medium' : 'strong'
    }`}>
      {passwordStrength === 0 && 'كلمة مرور ضعيفة'}
      {passwordStrength === 1 && 'كلمة مرور متوسطة'}
      {passwordStrength === 2 && 'كلمة مرور قوية'}
    </p>
  </div>
)}
        </div>
        <h3 className="error">{passerror}</h3>
        <br></br>
        <button onClick={clicksub} className="btn" disabled={!isLoaded}>
استمرار
</button>
<span>
<p className="p1">لديك حساب بالفعل؟ <a className="links" href="/">تسجيل الدخول</a></p>
</span>
      </div>
      <div className="lumina"><h1>Lumina</h1></div>
            
    </div>
<div className="main8">
  <div>
 <p>© 2024 Lumina Beauty Sanctuary. جميع الحقوق محفوظة.</p>
  </div>
</div>
    </div> 
  );
}