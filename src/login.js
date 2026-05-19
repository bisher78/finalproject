import { useEffect, useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, useSignIn, useUser } from "@clerk/clerk-react";
import "./login.css";

const REGISTERED_USERS_KEY = "registeredUsers";

function readRegisteredUsers() {
  try {
    const parsed = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRegisteredUsers(users) {
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { isLoaded, signIn, setActive } = useSignIn();
  const { signOut } = useClerk();
  const { user, isSignedIn } = useUser();
  const navigate = useNavigate();
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    const users = readRegisteredUsers();
    setRegisteredUsers(users);

    return () => {
      isMounted.current = false;
    };
  }, []);

  async function authenticateWithClerk(cleanEmail, cleanPassword) {
    const result = await signIn.create({
      identifier: cleanEmail,
      password: cleanPassword,
    });

    if (result.status === "complete") {
      const sessionId = result.createdSessionId ?? result.session?.id;
      if (!sessionId) throw new Error("الجلسة لم تُنشأ بنجاح");
      await setActive({ session: sessionId });
    }
  }

function upsertUser(cleanEmail, cleanPassword) {
  const normalized = cleanEmail.toLowerCase();
  setRegisteredUsers((prev) => {
    const exists = prev.some((u) => u.email?.toLowerCase() === normalized);
    if (exists) return prev;

    const record = {
      email: normalized,
      username: normalized.split("@")[0],
      password: cleanPassword,
    };
    const updated = [record, ...prev];
    writeRegisteredUsers(updated);
    return updated;
  });
}

  function clerkErrorMessage(err) {
    const code = err.errors?.[0]?.code;
    if (code === "session_exists")
      return "هناك جلسة مسجّلة بالفعل، سجّل الخروج أولاً";
    if (code === "form_identifier_invalid") return "البريد الإلكتروني غير صالح";
    if (code === "form_password_incorrect") return "كلمة المرور غير صحيحة";
    return err.errors?.[0]?.message ?? "حدث خطأ، يرجى المحاولة مرة أخرى";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError("يجب ملء كلا الحقلين!");
      return;
    }

    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setError("البريد الإلكتروني غير صالح (مثال: name@example.com)");
      return;
    }

    if (!isLoaded) {
      setError("جاري تحميل الخدمة، يرجى المحاولة مرة أخرى");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await authenticateWithClerk(cleanEmail, cleanPassword);

      if (rememberMe) {
        upsertUser(cleanEmail, cleanPassword);
      }

      if (isMounted.current) {
        setError("");
        setEmail("");
        setPassword("");
        navigate("/MainWeb", { replace: true });
      }
    } catch (err) {
      if (isMounted.current) setError(clerkErrorMessage(err));
    } finally {
      if (isMounted.current) setLoading(false);
    }
  }

  async function loginWithSavedAccount(savedUser) {
  if (!isLoaded) {
    setError("جاري تحميل الخدمة...");
    return;
  }

  if (!savedUser.password) {
    setEmail(savedUser.email);
    setError("يرجى إدخال كلمة المرور للمتابعة");
    return;
  }

  setLoading(true);
  setError("");

  try {
    await authenticateWithClerk(savedUser.email, savedUser.password);
    navigate("/MainWeb", { replace: true });
  } catch (err) {
    if (isMounted.current) setError(clerkErrorMessage(err));
  } finally {
    if (isMounted.current) setLoading(false);
  }
}

function forget() {
 navigate("/forget");
}

  async function deleteUser(emailToDelete) {
    if (!emailToDelete) return;

    const currentEmail = user?.primaryEmailAddress?.emailAddress;
    if (currentEmail?.toLowerCase() === emailToDelete.toLowerCase()) {
      try {
        await user.delete();
        await signOut();
      } catch (err) {
        console.error("Failed to delete Clerk user:", err);
        setError("تعذّر حذف الحساب من Clerk، حاول مرة أخرى");
        return;
      }
    }

    setRegisteredUsers((prev) => {
      const updated = prev.filter(
        (u) => u.email?.toLowerCase() !== emailToDelete.toLowerCase(),
      );
      writeRegisteredUsers(updated);
      return updated;
    });

    if (email.toLowerCase() === emailToDelete.toLowerCase()) {
      setEmail("");
    }
  }

  async function handleLogout() {
    await signOut();
    setEmail("");
    setPassword("");
    setError("");
    navigate("/login");
  }

  return (
    <div className="main">
      <div className="con">
<h1>lumina</h1>

        <label className="login">LogIn</label>

        <form className="inputs" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            name="email"
            placeholder="Email"
          />

          <div className="pass_eye">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              name="password"
              placeholder="Password"
            />
            <span onClick={() => setShowPass((s) => !s)} className="eye">
              {showPass ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          <div className="remember_con">
<div className="remember">
            <input
              className="check"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span className="remember-text">Remember me</span>
            <p onClick={forget} className="forget">forget password?</p>
          </div>
          </div>
          {error && (
            <p
              className="errorauth"
              style={{ color: error.includes("مرحباً") ? "#4CAF50" : "red" }}
            >
              {error}
            </p>
          )}

          <button className="submit" type="submit" disabled={loading}>
            {loading ? "جاري التسجيل..." : "Submit"}
          </button>
        </form>
        <Link to="/Newuser" className="text">
          New user?
        </Link>
        <div className="users_list">
          <h3>Registered users</h3>
          {registeredUsers.length === 0 ? (
            <p className="empty-users">No registered users yet.</p>
          ) : (
            <ul>
              {registeredUsers.map((u) => (
                <li key={u.email} className="item">
                  <button
                    type="button"
                    className="user_select"
                    onClick={() => loginWithSavedAccount(u)}
                  >
                    <span>{u.email}</span>
                  </button>
                  <button
                    type="button"
                    className="delete_btn"
                    onClick={() => deleteUser(u.email)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {isSignedIn && (
          <button
            onClick={handleLogout}
            className="logout_btn"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}