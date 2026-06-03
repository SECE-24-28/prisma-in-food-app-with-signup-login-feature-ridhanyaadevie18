"use server";

import pool from "@/lib/db";

export type Restaurant = {
  restaurant_id: number;
  name: string;
  cuisine_type: string;
  rating: number;
  address: string;
};

export type MenuItem = {
  item_id: number;
  item_name: string;
  description: string;
  price: number;
  restaurant_name: string;
};

export type Customer = {
  customer_id: number;
  first_name: string;
  last_name: string;
  email: string;
  address: string;
};

export type SearchResults = {
  restaurants: Restaurant[];
  menuItems: MenuItem[];
  customers: Customer[];
};

export async function getAllMenuItems(): Promise<MenuItem[]> {
  const result = await pool.query(
    `SELECT m.item_id, m.item_name, m.description, m.price, r.name AS restaurant_name
     FROM menu_items m
     JOIN restaurants r ON m.restaurant_id = r.restaurant_id
     WHERE m.is_available = TRUE
     ORDER BY r.name, m.item_name`
  );
  return result.rows;
}

export async function searchAll(query: string): Promise<SearchResults> {
  const q = `%${query.toLowerCase()}%`;

  const [restaurants, menuItems, customers] = await Promise.all([
    pool.query(
      `SELECT restaurant_id, name, cuisine_type, rating, address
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
      `SELECT customer_id, first_name, last_name, email, address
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
