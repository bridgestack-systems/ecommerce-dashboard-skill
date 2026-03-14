import type { Order, RevenueDataPoint, ChartDataPoint } from '../types';

const firstNames = ['James', 'Emma', 'Oliver', 'Sophia', 'William', 'Ava', 'Benjamin', 'Isabella', 'Lucas', 'Mia', 'Henry', 'Charlotte', 'Alexander', 'Amelia', 'Mason', 'Harper', 'Ethan', 'Evelyn', 'Daniel', 'Abigail'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Moore', 'Young', 'Allen'];

const products = [
  { name: 'ProMax Headphones', category: 'Electronics' },
  { name: 'Wireless Keyboard', category: 'Electronics' },
  { name: 'USB-C Hub 7-in-1', category: 'Electronics' },
  { name: 'Mechanical Keyboard', category: 'Electronics' },
  { name: 'Yoga Mat Premium', category: 'Fitness' },
  { name: 'Resistance Bands Set', category: 'Fitness' },
  { name: 'Foam Roller Pro', category: 'Fitness' },
  { name: 'Running Shoes X2', category: 'Fitness' },
  { name: 'Leather Wallet Slim', category: 'Fashion' },
  { name: 'Canvas Backpack', category: 'Fashion' },
  { name: 'Silk Scarf Classic', category: 'Fashion' },
  { name: 'Sunglasses UV400', category: 'Fashion' },
  { name: 'Coffee Table Book', category: 'Home & Garden' },
  { name: 'Ceramic Plant Pot', category: 'Home & Garden' },
  { name: 'LED Desk Lamp', category: 'Home & Garden' },
  { name: 'Bamboo Cutting Board', category: 'Home & Garden' },
  { name: 'Vitamin D3 Complex', category: 'Health' },
  { name: 'Omega-3 Fish Oil', category: 'Health' },
  { name: 'Protein Powder Whey', category: 'Health' },
  { name: 'Essential Oil Diffuser', category: 'Health' },
];

const statuses: Order['status'][] = ['completed', 'processing', 'shipped', 'cancelled', 'refunded'];
const statusWeights = [0.50, 0.20, 0.18, 0.07, 0.05];

function weightedRandom<T>(items: T[], weights: number[]): T {
  const r = Math.random();
  let cum = 0;
  for (let i = 0; i < items.length; i++) {
    cum += weights[i];
    if (r < cum) return items[i];
  }
  return items[items.length - 1];
}

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

export function generateOrders(count = 120): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
    const product = products[randomBetween(0, products.length - 1)];
    const priceMap: Record<string, [number, number]> = {
      Electronics: [49, 349],
      Fitness: [19, 129],
      Fashion: [25, 189],
      'Home & Garden': [15, 99],
      Health: [18, 79],
    };
    const [min, max] = priceMap[product.category];
    const unitPrice = randomBetween(min, max);
    const items = randomBetween(1, 4);
    return {
      id: `ORD-${String(10000 + i).padStart(5, '0')}`,
      customer: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      product: product.name,
      category: product.category,
      amount: unitPrice * items,
      status: weightedRandom(statuses, statusWeights),
      date: generateDate(randomBetween(0, 89)),
      items,
    };
  });
}

export const revenueData: RevenueDataPoint[] = [
  { month: 'Mar', revenue: 42300, orders: 312 },
  { month: 'Apr', revenue: 51200, orders: 381 },
  { month: 'May', revenue: 48900, orders: 356 },
  { month: 'Jun', revenue: 63400, orders: 471 },
  { month: 'Jul', revenue: 58700, orders: 428 },
  { month: 'Aug', revenue: 71200, orders: 524 },
  { month: 'Sep', revenue: 66800, orders: 489 },
  { month: 'Oct', revenue: 79400, orders: 582 },
  { month: 'Nov', revenue: 94200, orders: 697 },
  { month: 'Dec', revenue: 112800, orders: 831 },
  { month: 'Jan', revenue: 87600, orders: 643 },
  { month: 'Feb', revenue: 96300, orders: 711 },
];

export const categoryData: ChartDataPoint[] = [
  { label: 'Electronics', value: 34 },
  { label: 'Fitness', value: 22 },
  { label: 'Fashion', value: 19 },
  { label: 'Home & Garden', value: 15 },
  { label: 'Health', value: 10 },
];

export const topProductsData: ChartDataPoint[] = [
  { label: 'ProMax Headphones', value: 8420 },
  { label: 'USB-C Hub 7-in-1', value: 6340 },
  { label: 'Mechanical Keyboard', value: 5890 },
  { label: 'Running Shoes X2', value: 5120 },
  { label: 'Yoga Mat Premium', value: 4670 },
  { label: 'Canvas Backpack', value: 4210 },
  { label: 'LED Desk Lamp', value: 3980 },
];

export const metrics = {
  totalRevenue: '$96,300',
  revenueChange: 9.9,
  totalOrders: 711,
  ordersChange: 10.6,
  totalCustomers: 4821,
  customersChange: 4.2,
  conversionRate: '3.24%',
  conversionChange: -0.3,
};
