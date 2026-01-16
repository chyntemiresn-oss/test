import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Admin123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password,
      role: 'ADMIN',
    },
  });

  const categories = await prisma.category.createMany({
    data: [
      { name: 'Кроссовки', slug: 'sneakers' },
      { name: 'Сумки', slug: 'bags' },
      { name: 'Аксессуары', slug: 'accessories' },
    ],
    skipDuplicates: true,
  });

  const brands = await prisma.brand.createMany({
    data: [
      { name: 'Urban Step', slug: 'urban-step' },
      { name: 'Nova Bag', slug: 'nova-bag' },
      { name: 'Pulse Gear', slug: 'pulse-gear' },
    ],
    skipDuplicates: true,
  });

  const [sneakers, bags, accessories] = await prisma.category.findMany({
    where: { slug: { in: ['sneakers', 'bags', 'accessories'] } },
  });

  const [urbanStep, novaBag, pulseGear] = await prisma.brand.findMany({
    where: { slug: { in: ['urban-step', 'nova-bag', 'pulse-gear'] } },
  });

  await prisma.product.createMany({
    data: [
      {
        name: 'Кроссовки Air Motion',
        slug: 'krossovki-air-motion',
        description:
          'Легкие городские кроссовки с амортизацией и дышащей сеткой. Идеальны для повседневной носки.',
        price: 1299900,
        discount: 10,
        stock: 42,
        images: [
          'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        ],
        tags: ['хит', 'город'],
        categoryId: sneakers.id,
        brandId: urbanStep.id,
      },
      {
        name: 'Сумка Metro Tote',
        slug: 'sumka-metro-tote',
        description:
          'Минималистичная сумка с усиленными швами, отделением под ноутбук и скрытым карманом.',
        price: 899000,
        discount: 0,
        stock: 18,
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
        ],
        tags: ['офис', 'travel'],
        categoryId: bags.id,
        brandId: novaBag.id,
      },
      {
        name: 'Аксессуар Pulse Band',
        slug: 'accessuar-pulse-band',
        description:
          'Умный браслет с NFC, сменными ремешками и влагозащитой IP68.',
        price: 499000,
        discount: 5,
        stock: 60,
        images: [
          'https://images.unsplash.com/photo-1511379938547-c1f69419868d',
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        ],
        tags: ['умный', 'спорт'],
        categoryId: accessories.id,
        brandId: pulseGear.id,
      },
    ],
    skipDuplicates: true,
  });

  await prisma.order.create({
    data: {
      userId: admin.id,
      status: 'PAID',
      total: 1299900,
      shippingCity: 'Москва',
      shippingLine1: 'ул. Тверская, 1',
      shippingLine2: 'офис 5',
      shippingZip: '125009',
      shippingName: 'Администратор',
      items: {
        create: [
          {
            product: {
              connect: { slug: 'krossovki-air-motion' },
            },
            quantity: 1,
            price: 1299900,
          },
        ],
      },
    },
  });

  console.log({ admin, categories, brands });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
