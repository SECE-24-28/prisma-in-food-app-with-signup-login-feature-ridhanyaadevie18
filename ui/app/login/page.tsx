"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginUser } from "../auth/actions";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const result = await loginUser(formData);
    if (result.error) {
      setError(result.error);
    } else if (result.success) {
      login({ name: result.name!, email: result.email!, token: result.token! });
      router.push("/");
    }
    setLoading(false);
  }

  const inputStyle: React.CSSProperties = {
    padding: "11px 14px", borderRadius: "6px",
    border: "1px solid #ddd", fontSize: "15px", width: "100%"
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f7f7f7" }}>
      <div style={{
        background: "#fff", padding: "44px 40px", borderRadius: "12px",
        border: "1px solid #e8e8e8", width: "100%", maxWidth: "400px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.07)"
      }}>
        <Link href="/" style={{ display: "block", fontSize: "20px", fontWeight: "700", color: "#c0392b", marginBottom: "6px" }}>
          Swiggy
        </Link>
        <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Sign in to your account</p>

        {error && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", padding: "10px 14px", borderRadius: "6px", fontSize: "14px", marginBottom: "16px" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <input name="email" type="email" placeholder="Email address" required style={inputStyle} />
          <input name="password" type="password" placeholder="Password" required style={inputStyle} />
          <button type="submit" disabled={loading} style={{
            padding: "12px", background: "#c0392b", color: "#fff",
            border: "none", borderRadius: "6px", fontSize: "15px", fontWeight: "600", marginTop: "4px"
          }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#777" }}>
          Don&apos;t have an account?{" "}
          <Link href="/register" style={{ color: "#c0392b", fontWeight: "600" }}>Create one</Link>
        </p>
      </div>
    </div>
  );
}
