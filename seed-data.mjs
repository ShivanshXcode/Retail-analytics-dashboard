import mysql from 'mysql';
import { faker } from '@faker-js/faker';

const url = new URL(process.env.DATABASE_URL);
const connection = mysql.createConnection({
  host: url.hostname,
  user: url.username,
  password: url.password,
  database: url.pathname.slice(1),
  port: url.port || 3306,
  ssl: {
    rejectUnauthorized: false,
  },
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection error:', err);
    process.exit(1);
  }
  console.log('✓ Connected to database');
});

const query = (sql, values = []) => {
  return new Promise((resolve, reject) => {
    connection.query(sql, values, (error, results) => {
      if (error) reject(error);
      else resolve(results);
    });
  });
};

(async () => {
  try {
    // Clear existing data
    await query('DELETE FROM orderItems');
    await query('DELETE FROM orders');
    await query('DELETE FROM inventory');
    await query('DELETE FROM products');
    await query('DELETE FROM customers');
    await query('DELETE FROM categories');
    console.log('✓ Cleared existing data');

    // Seed categories
    const categories = [
      { name: 'Electronics', description: 'Computers, phones, and accessories' },
      { name: 'Apparel', description: 'Clothing and fashion items' },
      { name: 'Home & Garden', description: 'Furniture and home decor' },
      { name: 'Sports & Outdoors', description: 'Sports equipment and outdoor gear' },
      { name: 'Beauty & Personal Care', description: 'Cosmetics and personal care products' },
    ];

    const categoryResults = [];
    for (const cat of categories) {
      const results = await query('INSERT INTO categories (name, description) VALUES (?, ?)', [cat.name, cat.description]);
      categoryResults.push(results.insertId);
    }
    console.log(`✓ Seeded ${categories.length} categories`);

    // Seed products
    const productNames = {
      Electronics: ['Laptop Pro', 'Wireless Headphones', 'USB-C Hub', 'Monitor 4K', 'Keyboard Mechanical', 'Mouse Ergonomic', 'Webcam HD', 'Speaker Bluetooth'],
      Apparel: ['T-Shirt Classic', 'Jeans Slim', 'Hoodie Comfort', 'Jacket Winter', 'Shorts Summer', 'Socks Pack', 'Hat Baseball', 'Scarf Wool'],
      'Home & Garden': ['Sofa Sectional', 'Dining Table', 'Lamp Modern', 'Rug Persian', 'Curtains Blackout', 'Pillow Memory Foam', 'Plant Artificial', 'Mirror Wall'],
      'Sports & Outdoors': ['Running Shoes', 'Yoga Mat', 'Dumbbell Set', 'Tent Camping', 'Backpack Hiking', 'Bicycle Mountain', 'Skateboard Pro', 'Roller Skates'],
      'Beauty & Personal Care': ['Moisturizer Face', 'Shampoo Organic', 'Lipstick Red', 'Perfume Luxury', 'Sunscreen SPF50', 'Face Mask Sheet', 'Deodorant Natural', 'Toothbrush Electric'],
    };

    const products = [];
    let productId = 1;
    for (const [categoryName, categoryId] of Object.entries(categoryResults).map((e, i) => [categories[i].name, e])) {
      const names = productNames[categoryName] || [];
      for (const name of names) {
        const unitPrice = parseFloat((Math.random() * 200 + 10).toFixed(2));
        const costPrice = parseFloat((unitPrice * (0.4 + Math.random() * 0.3)).toFixed(2));
        const sku = `SKU-${String(productId).padStart(4, '0')}`;
        
        const results = await query('INSERT INTO products (sku, name, categoryId, unitPrice, costPrice) VALUES (?, ?, ?, ?, ?)', [sku, name, categoryId, unitPrice, costPrice]);
        products.push({ id: results.insertId, name, unitPrice, costPrice, categoryId });
        productId++;
      }
    }
    console.log(`✓ Seeded ${products.length} products`);

    // Seed inventory
    for (const product of products) {
      const currentStock = Math.floor(Math.random() * 300 + 5);
      const minStockLevel = Math.floor(Math.random() * 20 + 5);
      const maxStockLevel = minStockLevel + Math.floor(Math.random() * 300 + 100);
      
      await query('INSERT INTO inventory (productId, currentStock, minStockLevel, maxStockLevel) VALUES (?, ?, ?, ?)', [product.id, currentStock, minStockLevel, maxStockLevel]);
    }
    console.log(`✓ Seeded inventory for ${products.length} products`);

    // Seed customers
    const regions = ['North', 'South', 'East', 'West', 'Central'];
    const segments = ['Premium', 'Standard', 'Budget', 'VIP'];
    const customers = [];

    for (let i = 0; i < 200; i++) {
      const name = faker.person.fullName();
      const email = faker.internet.email();
      const phone = faker.phone.number();
      const region = regions[Math.floor(Math.random() * regions.length)];
      const segment = segments[Math.floor(Math.random() * segments.length)];
      
      const results = await query('INSERT INTO customers (name, email, phone, region, segment) VALUES (?, ?, ?, ?, ?)', [name, email, phone, region, segment]);
      customers.push({ id: results.insertId, name, email, region, segment });
    }
    console.log(`✓ Seeded ${customers.length} customers`);

    // Seed orders
    const today = new Date();
    const startDate = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000); // 1 year ago

    for (let i = 0; i < 1000; i++) {
      const customer = customers[Math.floor(Math.random() * customers.length)];
      const orderDate = new Date(startDate.getTime() + Math.random() * (today.getTime() - startDate.getTime()));
      const orderNumber = `ORD-${String(i + 1).padStart(6, '0')}`;
      
      const itemCount = Math.floor(Math.random() * 5 + 1);
      let totalAmount = 0;
      let discountAmount = 0;
      let taxAmount = 0;
      
      // Calculate totals
      const selectedProducts = [];
      for (let j = 0; j < itemCount; j++) {
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 5 + 1);
        const lineTotal = parseFloat((product.unitPrice * quantity).toFixed(2));
        selectedProducts.push({ product, quantity, lineTotal });
        totalAmount += lineTotal;
      }
      
      discountAmount = parseFloat((totalAmount * (Math.random() * 0.2)).toFixed(2));
      totalAmount -= discountAmount;
      taxAmount = parseFloat((totalAmount * 0.1).toFixed(2));
      totalAmount = parseFloat((totalAmount + taxAmount).toFixed(2));
      
      const orderDateStr = orderDate.toISOString().split('T')[0];
      const orderResults = await query('INSERT INTO orders (orderNumber, customerId, orderDate, totalAmount, discountAmount, taxAmount, status) VALUES (?, ?, ?, ?, ?, ?, ?)', [orderNumber, customer.id, orderDateStr, totalAmount, discountAmount, taxAmount, 'completed']);
      
      // Insert order items
      for (const item of selectedProducts) {
        await query('INSERT INTO orderItems (orderId, productId, quantity, unitPrice, lineTotal) VALUES (?, ?, ?, ?, ?)', [orderResults.insertId, item.product.id, item.quantity, item.product.unitPrice, item.lineTotal]);
      }
    }
    console.log('✓ Seeded 1000 orders with line items');

    connection.end();
    console.log('\n✅ Database seeding complete!');
  } catch (error) {
    console.error('Error during seeding:', error);
    connection.end();
    process.exit(1);
  }
})();
