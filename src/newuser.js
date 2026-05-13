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
  const { signOut } = useClerk();
  const { isLoaded, signUp } = useSignUp();
  const navigate = useNavigate();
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
  function validatePassword(pwd) {
    const hasUpperCase = /[A-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecialChar = /[!@#$%^&*(),.?"_:{}|<>]/.test(pwd);
    const isValidLength = pwd.length >= 8;
    if (pwd === "") {
      setpasserror("");
    } else if (!isValidLength)
      setpasserror("كلمة السر يجب أن تكون 8 أحرف على الأقل");
    else if (!hasUpperCase)
      setpasserror("كلمة السر يجب أن تحتوي على حرف كبير واحد على الأقل (A-Z)");
    else if (!hasNumber)
      setpasserror("كلمة السر يجب أن تحتوي على رقم واحد على الأقل (0-9)");
    else if (!hasSpecialChar)
      setpasserror(
        "كلمة السر يجب أن تحتوي على رمز خاص واحد على الأقل (!@#$%^&*)",
      );
    else {
      setpasserror("");
    }
  }
  function handlePasswordChange(pwd) {
    setpassword(pwd);
    validatePassword(pwd);
  }
  return (
    <div className="main1">
      <div className="con1">
        <br></br>
        <h1>create new account!</h1>
        <span>
          <h2>first name</h2>
          <input
            value={firstname}
            onChange={(e) => setfirstname(e.target.value)}
            placeholder="first name"
          />
        </span>
        <span>
          <h2>last name</h2>
          <input
            value={lastname}
            onChange={(e) => setlastname(e.target.value)}
            placeholder="last name"
          />
        </span>
        <span>
          <h2>user name</h2>
          <input
            value={username}
            onChange={(e) => setusername(e.target.value)}
            placeholder="user name"
          />
        </span>
        <span>
          <h2>Email</h2>
          <input
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        </span>
        <span>
          <h2>phone number</h2>
          <input
            type="number"
            value={phonenumber}
            onChange={(e) => setphonenumber(e.target.value)}
            placeholder="phone number"
          />
        </span>
        <span>
          <h2>password</h2>
          <div className="pass_con">
            <input
              className="pass"
              type={pass ? "text" : "password"}
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              placeholder="password"
            />
            <span className="eye1" onClick={clickpass}>
              {pass ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
        </span>
        <h3 className="error">{passerror}</h3>
        <br></br>
        <button onClick={clicksub} className="btn" disabled={!isLoaded}>
submit
</button>
      </div>
    </div>
  );
}
