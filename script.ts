import { prisma } from "./lib/prisma";

async function main() {
  const user = await prisma.users.create({
    data: {
      name: "Monikha",
      email: "monikha@gmail.com",
      password: "123456",
    },
  });

  console.log("User Created:", user);

  const restaurant = await prisma.restaurants.create({
    data: {
      name: "Food Paradise",
      email: "foodparadise@gmail.com",
      phone: "9876543210",
      address: "Coimbatore",
      cuisine_type: "South Indian",
    },
  });

  console.log("Restaurant Created:", restaurant);

  const category = await prisma.categories.create({
    data: {
      category_name: "Biryani",
      restaurant_id: restaurant.restaurant_id,
    },
  });

  console.log("Category Created:", category);

  const item = await prisma.menu_items.create({
    data: {
      item_name: "Chicken Biryani",
      description: "Spicy Chicken Biryani",
      price: 250,
      category_id: category.category_id,
      restaurant_id: restaurant.restaurant_id,
    },
  });

  console.log("Menu Item Created:", item);

  const allRestaurants = await prisma.restaurants.findMany();
  console.log("Restaurants:", allRestaurants);

  const allItems = await prisma.menu_items.findMany();
  console.log("Menu Items:", allItems);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });