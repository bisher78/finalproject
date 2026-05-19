import "./App.css";
import Login from "./login.js";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Newuser from "./newuser.js";
import Authentication from "./Authentication.js";
import MainWeb from "./MainWeb.js";
import SalonPage from "./SalonPages.js";
import Forget from "./forget.js";
import ResetPassword from "./ResetPassword.js";
import VerifyResetCode from "./VerifyResetCode.js";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Newuser" element={<Newuser />} />
          <Route path="/Authentication" element={<Authentication />} />
          <Route path="/forget" element={<Forget />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/MainWeb" element={<MainWeb />} />
        <Route path="/verify-reset-code" element={<VerifyResetCode />} />
          <Route path="/page/:slug" element={<SalonPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;