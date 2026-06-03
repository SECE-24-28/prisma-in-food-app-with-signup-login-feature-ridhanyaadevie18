"use client";

import { useEffect } from "react";
import { useCart } from "../CartContext";
import { useAuth } from "../auth/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: "26px", fontWeight: "700", marginBottom: "32px", color: "#1a1a1a" }}>Your Cart</h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <p style={{ fontSize: "16px", color: "#999", marginBottom: "20px" }}>Your cart is empty.</p>
          <Link href="/" style={{
            display: "inline-block", padding: "10px 28px",
            background: "#c0392b", color: "#fff", borderRadius: "6px",
            fontWeight: "600", fontSize: "14px"
          }}>
            Browse Menu
          </Link>
        </div>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.item_id} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              border: "1px solid #ebebeb", borderRadius: "8px", padding: "16px 20px",
              marginBottom: "12px", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
            }}>
              <div>
                <p style={{ fontWeight: "600", fontSize: "15px", marginBottom: "4px" }}>{item.item_name}</p>
                <p style={{ fontSize: "13px", color: "#c0392b", marginBottom: "4px" }}>{item.restaurant_name}</p>
                <p style={{ fontSize: "13px", color: "#777" }}>
                  Rs. {item.price} x {item.quantity} = Rs. {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <button onClick={() => removeFromCart(item.item_id)} style={{
                padding: "7px 16px", background: "#fff", color: "#c0392b",
                border: "1px solid #c0392b", borderRadius: "6px", fontSize: "13px", fontWeight: "500"
              }}>
                Remove
              </button>
            </div>
          ))}

          <div style={{
            borderTop: "2px solid #ebebeb", paddingTop: "20px", marginTop: "16px",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <span style={{ fontSize: "18px", fontWeight: "700", color: "#1a1a1a" }}>
              Total: Rs. {total.toFixed(2)}
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={clearCart} style={{
                padding: "10px 20px", background: "#fff", color: "#555",
                border: "1px solid #ddd", borderRadius: "6px", fontSize: "14px", fontWeight: "500"
              }}>
                Clear Cart
              </button>
              <button style={{
                padding: "10px 28px", background: "#c0392b", color: "#fff",
                border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: "600"
              }}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
