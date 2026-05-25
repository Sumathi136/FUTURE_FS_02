import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api";
import toast from "react-hot-toast";
import { Zap } from "lucide-react";

const inputStyle = {
  width: "100%", background: "#0f1117", border: "1px solid #1e2235",
  borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 15,
  outline: "none", boxSizing: "border-box", marginBottom: 14
};

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = isRegister
        ? await registerUser(form)
        : await loginUser(form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify({ name: res.data.name, email: res.data.email }));
      toast.success(isRegister ? "Account created!" : "Welcome back!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#0f1117"
    }}>
      <div style={{
        width: 400, background: "#13151f", border: "1px solid #1e2235",
        borderRadius: 20, padding: 40
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Zap size={36} color="#6366f1" style={{ marginBottom: 12 }} />
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>MiniCRM</h1>
          <p style={{ color: "#64748b", marginTop: 6, fontSize: 14 }}>
            {isRegister ? "Create your admin account" : "Sign in to your dashboard"}
          </p>
        </div>
        <form onSubmit={submit}>
          {isRegister && (
            <input name="name" placeholder="Full Name" value={form.name}
              onChange={handle} required style={inputStyle} />
          )}
          <input name="email" type="email" placeholder="Email Address"
            value={form.email} onChange={handle} required style={inputStyle} />
          <input name="password" type="password" placeholder="Password"
            value={form.password} onChange={handle} required style={inputStyle} />
          <button type="submit" style={{
            width: "100%", padding: "13px", background: "#6366f1",
            border: "none", borderRadius: 10, color: "#fff",
            fontSize: 15, fontWeight: 700, cursor: "pointer", marginTop: 4
          }}>
            {isRegister ? "Create Account" : "Sign In"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "#64748b" }}>
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => setIsRegister(!isRegister)}
            style={{ color: "#6366f1", cursor: "pointer", fontWeight: 600 }}>
            {isRegister ? "Sign In" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
}