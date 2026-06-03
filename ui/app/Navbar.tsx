"use client";

import Link from "next/link";
import { useCart } from "./CartContext";
import { useAuth } from "./auth/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <nav style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "0 40px", height: "64px", background: "#fff",
      borderBottom: "1px solid #e8e8e8", position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
    }}>
      <Link href="/" style={{ fontSize: "20px", fontWeight: "700", color: "#c0392b", letterSpacing: "-0.3px" }}>
        Swiggy
      </Link>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <Link href="/" style={{ padding: "8px 14px", fontSize: "14px", color: "#444", borderRadius: "6px" }}>
          Home
        </Link>

        {user ? (
          <>
            <span style={{
              padding: "8px 14px", fontSize: "14px", color: "#555",
              background: "#f5f5f5", borderRadius: "6px"
            }}>
              {user.name}
            </span>
            <Link href="/cart" style={{
              padding: "8px 18px", fontSize: "14px", background: "#c0392b",
              color: "#fff", borderRadius: "6px", fontWeight: "600", position: "relative"
            }}>
              Cart
              {totalItems > 0 && (
                <span style={{
                  position: "absolute", top: "-7px", right: "-7px",
                  background: "#1a1a1a", color: "#fff", borderRadius: "50%",
                  width: "18px", height: "18px", fontSize: "11px",
                  display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700"
                }}>{totalItems}</span>
              )}
            </Link>
            <button onClick={handleLogout} style={{
              padding: "8px 16px", fontSize: "14px", borderRadius: "6px",
              border: "1px solid #ddd", background: "#fff", color: "#444"
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" style={{ padding: "8px 16px", fontSize: "14px", color: "#444", borderRadius: "6px", border: "1px solid #ddd" }}>
              Login
            </Link>
            <Link href="/register" style={{
              padding: "8px 18px", fontSize: "14px", background: "#c0392b",
              color: "#fff", borderRadius: "6px", fontWeight: "600"
            }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
