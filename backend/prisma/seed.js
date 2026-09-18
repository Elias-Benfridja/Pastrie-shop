require('dotenv/config');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Placeholder photos (picsum.photos generates a stable image per seed string).
// Swap these for real uploads later through the admin form whenever you like.
const cakesData = [
  {
    name: 'Chocolate Fudge Cake',
    price: 28.99,
    description: 'Rich dark chocolate layers with a silky fudge frosting.',
    image: 'https://picsum.photos/seed/chocolate-fudge/600/400',
  },
  {
    name: 'Pistachio Chiffon',
    price: 32.5,
    description: 'Light chiffon sponge with pistachio cream and toasted nuts.',
    image: 'https://picsum.photos/seed/pistachio-chiffon/600/400',
  },
  {
    name: 'Classic Red Velvet',
    price: 30.0,
    description: 'Velvety cocoa layers with cream cheese frosting.',
    image: 'https://picsum.photos/seed/red-velvet/600/400',
  },
  {
    name: 'Lemon Blueberry Cake',
    price: 27.75,
    description: 'Zesty lemon sponge folded with fresh blueberries.',
    image: 'https://picsum.photos/seed/lemon-blueberry/600/400',
  },
  {
    name: 'Salted Caramel Cake',
    price: 34.0,
    description: 'Caramel-soaked layers with a salted caramel drip.',
    image: 'https://picsum.photos/seed/salted-caramel/600/400',
  },
  {
    name: 'Strawberry Shortcake',
    price: 26.5,
    description: 'Vanilla sponge, whipped cream, and fresh strawberries.',
    image: 'https://picsum.photos/seed/strawberry-shortcake/600/400',
  },
  {
    name: 'Tiramisu Cake',
    price: 33.25,
    description: 'Coffee-soaked layers with mascarpone cream and cocoa dust.',
    image: 'https://picsum.photos/seed/tiramisu/600/400',
  },
  {
    name: 'Carrot Walnut Cake',
    price: 29.0,
    description: 'Spiced carrot cake with walnuts and cream cheese frosting.',
    image: 'https://picsum.photos/seed/carrot-walnut/600/400',
  },
];

// Orders reference cakes by index into cakesData (resolved to real IDs after insert).
const ordersData = [
  {
    customer_name: 'Amina Belkacem',
    customer_number: '0555123456',
    status: 'pending',
    notes: 'No nuts please',
    pickup_date: new Date('2026-09-25'),
    items: [
      { cakeIndex: 0, quantity: 1 },
      { cakeIndex: 2, quantity: 2 },
    ],
  },
  {
    customer_name: 'Yacine Meziane',
    customer_number: '0661987654',
    status: 'confirmed',
    notes: null,
    pickup_date: new Date('2026-09-22'),
    items: [{ cakeIndex: 4, quantity: 1 }],
  },
  {
    customer_name: 'Sarah Boudiaf',
    customer_number: '0770112233',
    status: 'ready',
    notes: 'Birthday cake, please write "Happy Birthday Nadia" on top',
    pickup_date: new Date('2026-09-20'),
    items: [
      { cakeIndex: 1, quantity: 1 },
      { cakeIndex: 5, quantity: 1 },
      { cakeIndex: 6, quantity: 1 },
    ],
  },
  {
    customer_name: 'Karim Haddad',
    customer_number: '0540556677',
    status: 'completed',
    notes: null,
    pickup_date: new Date('2026-09-15'),
    items: [{ cakeIndex: 3, quantity: 3 }],
  },
  {
    customer_name: 'Lina Ouahab',
    customer_number: '0699887766',
    status: 'pending',
    notes: 'Deliver to office reception',
    pickup_date: new Date('2026-09-28'),
    items: [
      { cakeIndex: 7, quantity: 1 },
      { cakeIndex: 0, quantity: 1 },
    ],
  },
];

async function main() {
  console.log('Seeding cakes...');
  const createdCakes = [];
  for (const cake of cakesData) {
    const created = await prisma.cakes.create({ data: cake });
    createdCakes.push(created);
  }
  console.log(`Created ${createdCakes.length} cakes.`);

  console.log('Seeding orders...');
  let orderCount = 0;
  let itemCount = 0;
  for (const order of ordersData) {
    const createdOrder = await prisma.orders.create({
      data: {
        customer_name: order.customer_name,
        customer_number: order.customer_number,
        status: order.status,
        notes: order.notes,
        pickup_date: order.pickup_date,
      },
    });
    orderCount += 1;

    for (const item of order.items) {
      const cake = createdCakes[item.cakeIndex];
      await prisma.order_items.create({
        data: {
          order_id: createdOrder.id,
          cake_id: cake.id,
          quantity: item.quantity,
          // price_at_order stored in cents, snapshotting the cake's price at order time
          price_at_order: Math.round(Number(cake.price) * 100),
        },
      });
      itemCount += 1;
    }
  }
  console.log(`Created ${orderCount} orders with ${itemCount} order items.`);

  console.log('Seeding complete.');
}

main()
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });