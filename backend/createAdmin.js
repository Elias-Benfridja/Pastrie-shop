require('dotenv').config();
const prisma = require("./prisma");
const bcrypt = require("bcrypt");

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.admins.create({
    data: {
      username: "admin",
      password: hashedPassword,
    },
  });
  console.log("Admin created: ", admin);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

