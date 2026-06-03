import { getAllMenuItems } from "./actions";
import MenuSection from "./MenuSection";
import SearchBar from "./SearchBar";

export default async function Home() {
  const menuItems = await getAllMenuItems();

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: "#c0392b", color: "#fff",
        padding: "64px 40px", textAlign: "center"
      }}>
        <h1 style={{ fontSize: "40px", fontWeight: "700", letterSpacing: "-0.5px", marginBottom: "12px" }}>
          Swiggy
        </h1>
        <p style={{ fontSize: "17px", opacity: 0.88, maxWidth: "520px", margin: "0 auto" }}>
          Order from the best restaurants in your city and get it delivered to your door.
        </p>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Search */}
        <div style={{
          background: "#fafafa", border: "1px solid #eee",
          borderRadius: "10px", padding: "24px", marginBottom: "48px"
        }}>
          <h2 style={{ fontSize: "16px", fontWeight: "600", color: "#333", marginBottom: "14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Search
          </h2>
          <SearchBar />
        </div>

        {/* Menu */}
        <div>
          <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "24px", color: "#1a1a1a" }}>
            Available Items
          </h2>
          <MenuSection items={menuItems} />
        </div>

      </div>
    </div>
  );
}
