import { Pool } from "pg";

const pool = new Pool({
  connectionString: "postgresql://postgres:Monikha@localhost:5432/online_food_ordering_db",
});

type SearchResults = {
  restaurants: { restaurant_id: number; name: string; cuisine_type: string; rating: number }[];
  menuItems: { item_id: number; item_name: string; description: string; price: number; restaurant_name: string }[];
  customers: { customer_id: number; first_name: string; last_name: string; email: string }[];
};

async function search(query: string): Promise<SearchResults> {
  const q = `%${query.toLowerCase()}%`;

  const [restaurants, menuItems, customers] = await Promise.all([
    pool.query(
      `SELECT restaurant_id, name, cuisine_type, rating
       FROM restaurants
       WHERE LOWER(name) LIKE $1 OR LOWER(cuisine_type) LIKE $1`,
      [q]
    ),
    pool.query(
      `SELECT m.item_id, m.item_name, m.description, m.price, r.name AS restaurant_name
       FROM menu_items m
       JOIN restaurants r ON m.restaurant_id = r.restaurant_id
       WHERE LOWER(m.item_name) LIKE $1 OR LOWER(m.description) LIKE $1`,
      [q]
    ),
    pool.query(
      `SELECT customer_id, first_name, last_name, email
       FROM customers
       WHERE LOWER(first_name) LIKE $1 OR LOWER(last_name) LIKE $1 OR LOWER(email) LIKE $1`,
      [q]
    ),
  ]);

  return {
    restaurants: restaurants.rows,
    menuItems: menuItems.rows,
    customers: customers.rows,
  };
}

async function main() {
  const query = process.argv[2];

  if (!query) {
    console.log("Usage: ts-node search.ts <search_term>");
    process.exit(1);
  }

  console.log(`\nSearching for: "${query}"\n`);

  const results = await search(query);

  console.log(`Restaurants (${results.restaurants.length}):`);
  results.restaurants.forEach((r) =>
    console.log(`  - ${r.name} | ${r.cuisine_type} | Rating: ${r.rating}`)
  );

  console.log(`\nMenu Items (${results.menuItems.length}):`);
  results.menuItems.forEach((m) =>
    console.log(`  - ${m.item_name} | Rs.${m.price} | ${m.restaurant_name}`)
  );

  console.log(`\nCustomers (${results.customers.length}):`);
  results.customers.forEach((c) =>
    console.log(`  - ${c.first_name} ${c.last_name} | ${c.email}`)
  );

  await pool.end();
}

main();
