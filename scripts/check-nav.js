const prisma = require('../src/config/db');

async function main() {
  console.log("Querying NavigationItems...");
  const items = await prisma.navigationItem.findMany({
    orderBy: { order: 'asc' }
  });
  console.log("All items in DB:\n", JSON.stringify(items, null, 2));
}

main().finally(() => prisma.$disconnect());
