import { prisma } from "./src/lib/prisma.js";

async function main() {

  // CREATE
  const user = await prisma.user.create({
    data: {
      name: "Rahul",
      email: "rahul@example.com"
    }
  });

  console.log("Created:", user);

  // READ
  const users = await prisma.user.findMany();

  console.log("All users:", users);

  // UPDATE
  const updatedUser = await prisma.user.update({
    where: {
      id: user.id
    },
    data: {
      name: "Rahul Sharma"
    }
  });

  console.log("Updated:", updatedUser);

  // DELETE
  await prisma.user.delete({
    where: {
      id: user.id
    }
  });

  console.log("User deleted");


  const category = await prisma.category.create({
  data: {
    name: "Electronics"
  }
});

const product = await prisma.product.create({
  data: {
    name: "Gaming Laptop",
    price: "75000.00",
    stock: 10,
    categoryId: category.id
  }
});

console.log(product);

//category along with all its products.

const categories = await prisma.category.findMany({
  include: {
    products: true
  }
});

console.log(categories);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });