"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { MenuItem } from "./actions";
import { useCart } from "./CartContext";
import { useAuth } from "./auth/AuthContext";

export default function MenuSection({ items }: { items: MenuItem[] }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [sort, setSort] = useState("price_asc");
  const [added, setAdded] = useState<number | null>(null);

  const sorted = useMemo(() => {
    return [...items].sort((a, b) =>
      sort === "price_asc" ? a.price - b.price : b.price - a.price
    );
  }, [items, sort]);

  function handleAdd(item: MenuItem) {
    if (!user) { router.push("/login"); return; }
    addToCart({ item_id: item.item_id, item_name: item.item_name, price: item.price, restaurant_name: item.restaurant_name });
    setAdded(item.item_id);
    setTimeout(() => setAdded(null), 1500);
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{
          padding: "8px 14px", borderRadius: "6px", border: "1px solid #ddd",
          fontSize: "14px", background: "#fff", color: "#333"
        }}>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {sorted.map((item) => (
          <div key={item.item_id} style={{
            border: "1px solid #ebebeb", borderRadius: "10px", padding: "20px",
            background: "#fff", display: "flex", flexDirection: "column",
            justifyContent: "space-between", gap: "14px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
          }}>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", marginBottom: "6px", color: "#1a1a1a" }}>
                {item.item_name}
              </h3>
              <p style={{ fontSize: "13px", color: "#777", marginBottom: "8px", lineHeight: "1.5" }}>
                {item.description}
              </p>
              <p style={{ fontSize: "12px", color: "#c0392b", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.3px" }}>
                {item.restaurant_name}
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: "700", fontSize: "17px", color: "#1a1a1a" }}>
                Rs. {item.price}
              </span>
              <button onClick={() => handleAdd(item)} style={{
                padding: "8px 20px", border: "none", borderRadius: "6px",
                background: added === item.item_id ? "#27ae60" : "#c0392b",
                color: "#fff", fontSize: "14px", fontWeight: "600"
              }}>
                {added === item.item_id ? "Added" : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
