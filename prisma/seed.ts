// Seed script for AI Voice CFO - creates test user with sample data
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database with test user...');

  // Create a test user with hashed password
  const hashedPassword = await bcrypt.hash('test123', 12);

  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: hashedPassword,
      name: 'Test User',
      businessName: 'Sharma General Store',
      businessType: 'kirana',
      city: 'Delhi',
      onboarded: true,
    },
  });

  console.log(`✅ Created test user: ${user.email}`);

  // Delete existing transactions for this user
  await prisma.transaction.deleteMany({
    where: { userId: user.id },
  });

  // Create sample transactions for the test user
  const now = new Date();
  const transactions = [
    { type: 'income', amount: 15000, note: 'Daily sales', category: 'Sales', daysAgo: 7 },
    { type: 'expense', amount: 8000, note: 'Stock purchase', category: 'Purchase', daysAgo: 7 },
    { type: 'income', amount: 12000, note: 'Daily sales', category: 'Sales', daysAgo: 5 },
    { type: 'expense', amount: 5000, note: 'Electricity bill', category: 'Utilities', daysAgo: 5 },
    { type: 'income', amount: 10000, note: 'Daily sales', category: 'Sales', daysAgo: 3 },
    { type: 'expense', amount: 3500, note: 'Rent payment', category: 'Rent', daysAgo: 3 },
    { type: 'income', amount: 8000, note: 'Daily sales', category: 'Sales', daysAgo: 1 },
    { type: 'expense', amount: 2000, note: 'Transport', category: 'Transport', daysAgo: 1 },
  ];

  for (const tx of transactions) {
    const createdAt = new Date(now);
    createdAt.setDate(createdAt.getDate() - tx.daysAgo);

    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: tx.type,
        amount: tx.amount,
        note: tx.note,
        category: tx.category,
        createdAt,
      },
    });
  }

  console.log(`✅ Created ${transactions.length} sample transactions`);
  console.log('\n📝 Test Login Credentials:');
  console.log('   Email: test@example.com');
  console.log('   Password: test123');
  console.log('\n✨ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
