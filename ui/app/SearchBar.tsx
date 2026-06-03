"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { searchAll, SearchResults, Restaurant, MenuItem, Customer } from "./actions";
import { useCart } from "./CartContext";
import { useAuth } from "./auth/AuthContext";

const sectionHeader: React.CSSProperties = {
  display: "flex", justifyContent: "space-between", alignItems: "center",
  marginBottom: "12px", marginTop: "24px"
};

const cardStyle: React.CSSProperties = {
  border: "1px solid #ebebeb", borderRadius: "8px",
  padding: "14px 16px", marginBottom: "8px", background: "#fff",
  boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
};

const selectStyle: React.CSSProperties = {
  padding: "6px 12px", borderRadius: "6px", border: "1px solid #ddd",
  fontSize: "13px", background: "#fff", color: "#333"
};

export default function SearchBar() {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState<number | null>(null);
  const [restaurantSort, setRestaurantSort] = useState("rating_desc");
  const [menuSort, setMenuSort] = useState("price_asc");
  const [customerSort, setCustomerSort] = useState("name_asc");

  async function handleSearch() {
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchAll(query);
    setResults(data);
    setLoading(false);
  }

  function handleAddToCart(item: MenuItem) {
    if (!user) { router.push("/login"); return; }
    addToCart({ item_id: item.item_id, item_name: item.item_name, price: item.price, restaurant_name: item.restaurant_name });
    setAdded(item.item_id);
    setTimeout(() => setAdded(null), 1500);
  }

  const sortedRestaurants = useMemo(() => {
    if (!results) return [];
    return [...results.restaurants].sort((a: Restaurant, b: Restaurant) =>
      restaurantSort === "rating_desc" ? b.rating - a.rating : a.rating - b.rating
    );
  }, [results, restaurantSort]);

  const sortedMenuItems = useMemo(() => {
    if (!results) return [];
    return [...results.menuItems].sort((a: MenuItem, b: MenuItem) =>
      menuSort === "price_asc" ? a.price - b.price : b.price - a.price
    );
  }, [results, menuSort]);

  const sortedCustomers = useMemo(() => {
    if (!results) return [];
    return [...results.customers].sort((a: Customer, b: Customer) => {
      const nameA = `${a.first_name} ${a.last_name}`;
      const nameB = `${b.first_name} ${b.last_name}`;
      return customerSort === "name_asc" ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });
  }, [results, customerSort]);

  return (
    <div>
      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="text" value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search restaurants, dishes, customers..."
          style={{
            flex: 1, padding: "10px 14px", borderRadius: "6px",
            border: "1px solid #ddd", fontSize: "15px", background: "#fff"
          }}
        />
        <button onClick={handleSearch} disabled={loading} style={{
          padding: "10px 24px", fontSize: "14px", fontWeight: "600", borderRadius: "6px",
          background: "#c0392b", color: "#fff", border: "none"
        }}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {results && (
        <div style={{ marginTop: "24px" }}>

          {/* Restaurants */}
          <div style={sectionHeader}>
            <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#333" }}>
              Restaurants <span style={{ color: "#999", fontWeight: "400" }}>({sortedRestaurants.length})</span>
            </h3>
            <select style={selectStyle} value={restaurantSort} onChange={(e) => setRestaurantSort(e.target.value)}>
              <option value="rating_desc">Rating: High to Low</option>
              <option value="rating_asc">Rating: Low to High</option>
            </select>
          </div>
          {sortedRestaurants.length === 0
            ? <p style={{ color: "#aaa", fontSize: "14px", marginBottom: "8px" }}>No restaurants found.</p>
            : sortedRestaurants.map((r) => (
              <div key={r.restaurant_id} style={cardStyle}>
                <p style={{ fontWeight: "600", marginBottom: "2px" }}>{r.name}</p>
                <p style={{ fontSize: "13px", color: "#777" }}>{r.cuisine_type} &nbsp;|&nbsp; Rating: {r.rating} &nbsp;|&nbsp; {r.address}</p>
              </div>
            ))}

          {/* Menu Items */}
          <div style={sectionHeader}>
            <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#333" }}>
              Menu Items <span style={{ color: "#999", fontWeight: "400" }}>({sortedMenuItems.length})</span>
            </h3>
            <select style={selectStyle} value={menuSort} onChange={(e) => setMenuSort(e.target.value)}>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
          {sortedMenuItems.length === 0
            ? <p style={{ color: "#aaa", fontSize: "14px", marginBottom: "8px" }}>No items found.</p>
            : sortedMenuItems.map((m) => (
              <div key={m.item_id} style={{ ...cardStyle, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: "600", marginBottom: "2px" }}>{m.item_name} &nbsp;—&nbsp; Rs. {m.price}</p>
                  <p style={{ fontSize: "13px", color: "#777" }}>{m.description}</p>
                  <p style={{ fontSize: "12px", color: "#c0392b", marginTop: "2px" }}>{m.restaurant_name}</p>
                </div>
                <button onClick={() => handleAddToCart(m)} style={{
                  padding: "7px 16px", border: "none", borderRadius: "6px",
                  background: added === m.item_id ? "#27ae60" : "#c0392b",
                  color: "#fff", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", marginLeft: "16px"
                }}>
                  {added === m.item_id ? "Added" : "Add to Cart"}
                </button>
              </div>
            ))}

          {/* Customers */}
          <div style={sectionHeader}>
            <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#333" }}>
              Customers <span style={{ color: "#999", fontWeight: "400" }}>({sortedCustomers.length})</span>
            </h3>
            <select style={selectStyle} value={customerSort} onChange={(e) => setCustomerSort(e.target.value)}>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
          </div>
          {sortedCustomers.length === 0
            ? <p style={{ color: "#aaa", fontSize: "14px" }}>No customers found.</p>
            : sortedCustomers.map((c) => (
              <div key={c.customer_id} style={cardStyle}>
                <p style={{ fontWeight: "600", marginBottom: "2px" }}>{c.first_name} {c.last_name}</p>
                <p style={{ fontSize: "13px", color: "#777" }}>{c.email} &nbsp;|&nbsp; {c.address}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
