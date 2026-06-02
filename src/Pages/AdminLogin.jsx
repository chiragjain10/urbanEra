import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = ({ theme = "dark" }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await login(username, password);
      if (res.ok) {
        navigate("/admin");
      } else {
        setError(res.message || "Login failed");
      }
    } catch (err) {
      setError("Unexpected error");
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  // Tailwind classes for dark/light theme
  const bgClass = theme === "dark" ? "bg-gray-900" : "bg-gray-100";
  const textClass = theme === "dark" ? "text-white" : "text-gray-900";
  const inputBg = theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-300";

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${bgClass}`}>
      <div className={`w-full max-w-md rounded-xl shadow-lg p-6 ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}>
        <h2 className={`text-2xl font-semibold mb-4 text-center ${textClass}`}>Admin Login</h2>
        {error && <div className="mb-3 text-sm text-red-500">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label className={`block mb-2 text-sm ${textClass}`}>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder='enter your username"'
            className={`w-full px-3 py-2 mb-4 border rounded ${inputBg} ${borderColor}`}
          />
          <label className={`block mb-2 text-sm ${textClass}`}>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder='enter your password"'
            className={`w-full px-3 py-2 mb-4 border rounded ${inputBg} ${borderColor}`}
          />
          <button
            type="submit"
            className="w-full py-2 bg-[#34509F] text-white rounded font-semibold disabled:opacity-50"
            disabled={busy}
          >
            {busy ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className={`mt-4 text-xs ${textClass}`}>
      
          <p className="mt-2">Note: For production use proper server-side or Firebase Authentication.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
