const prisma = require('../src/config/db');

async function main() {
  console.log("⚡ Adding Ad-hoc & Visiting Faculty to Academics Navigation Menu...");
  await prisma.navigationItem.upsert({
    where: { id: 'academics-4' },
    update: {
      title: 'Ad-hoc & Visiting Faculty',
      href: '/academics',
      order: 3,
      parentId: 'academics'
    },
    create: {
      id: 'academics-4',
      title: 'Ad-hoc & Visiting Faculty',
      href: '/academics',
      order: 3,
      parentId: 'academics'
    }
  });
  console.log("✨ Navigation item upserted successfully in Supabase database!");
}

main()
  .catch(err => {
    console.error("❌ Error adding navigation item:", err);
  })
  .finally(() => {
    prisma.$disconnect();
  });
