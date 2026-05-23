db = db.getSiblingDB("ecommerceDB");

// =====================
// 👤 USERS (10)
// =====================
db.users.insertMany([
  { _id: "u1", name: "Ali", email: "ali@gmail.com" },
  { _id: "u2", name: "Sara", email: "sara@gmail.com" },
  { _id: "u3", name: "Ahmed", email: "ahmed@gmail.com" },
  { _id: "u4", name: "Ayesha", email: "ayesha@gmail.com" },
  { _id: "u5", name: "Usman", email: "usman@gmail.com" },
  { _id: "u6", name: "Fatima", email: "fatima@gmail.com" },
  { _id: "u7", name: "Bilal", email: "bilal@gmail.com" },
  { _id: "u8", name: "Hina", email: "hina@gmail.com" },
  { _id: "u9", name: "Zain", email: "zain@gmail.com" },
  { _id: "u10", name: "Noor", email: "noor@gmail.com" }
]);

// =====================
// 🛍️ PRODUCTS (10)
// =====================
db.products.insertMany([
  { _id: "p1", name: "Shoes", category: "Fashion", price: 3000 },
  { _id: "p2", name: "Watch", category: "Accessories", price: 5000 },
  { _id: "p3", name: "Bag", category: "Fashion", price: 2000 },
  { _id: "p4", name: "Headphones", category: "Electronics", price: 4000 },
  { _id: "p5", name: "T-Shirt", category: "Clothing", price: 1500 },
  { _id: "p6", name: "Laptop", category: "Electronics", price: 80000 },
  { _id: "p7", name: "Mobile", category: "Electronics", price: 60000 },
  { _id: "p8", name: "Perfume", category: "Beauty", price: 2500 },
  { _id: "p9", name: "Sunglasses", category: "Accessories", price: 1800 },
  { _id: "p10", name: "Jacket", category: "Clothing", price: 3500 }
]);

// =====================
// 📊 EVENTS (REALISTIC)
// =====================
db.events.insertMany([

  // 🟢 ACTIVE BUYERS
  { user_id: "u1", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u1", product_id: "p2", event_type: "cart", timestamp: new Date() },
  { user_id: "u1", product_id: "p2", event_type: "purchase", timestamp: new Date() },

  { user_id: "u2", product_id: "p1", event_type: "view", timestamp: new Date() },
  { user_id: "u2", product_id: "p1", event_type: "cart", timestamp: new Date() },
  { user_id: "u2", product_id: "p1", event_type: "purchase", timestamp: new Date() },

  // 🟡 CART ABANDON
  { user_id: "u3", product_id: "p4", event_type: "view", timestamp: new Date() },
  { user_id: "u3", product_id: "p4", event_type: "cart", timestamp: new Date() },

  { user_id: "u4", product_id: "p5", event_type: "view", timestamp: new Date() },
  { user_id: "u4", product_id: "p5", event_type: "cart", timestamp: new Date() },

  // 🔵 BROWSING USERS
  { user_id: "u5", product_id: "p3", event_type: "view", timestamp: new Date() },
  { user_id: "u5", product_id: "p6", event_type: "view", timestamp: new Date() },

  { user_id: "u6", product_id: "p7", event_type: "view", timestamp: new Date() },
  { user_id: "u6", product_id: "p8", event_type: "view", timestamp: new Date() },

  // 🔥 HEAVY USER
  { user_id: "u7", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u7", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u7", product_id: "p2", event_type: "cart", timestamp: new Date() },
  { user_id: "u7", product_id: "p2", event_type: "purchase", timestamp: new Date() },

  // 🟣 MIXED USERS
  { user_id: "u8", product_id: "p9", event_type: "view", timestamp: new Date() },
  { user_id: "u8", product_id: "p9", event_type: "cart", timestamp: new Date() },

  { user_id: "u9", product_id: "p10", event_type: "view", timestamp: new Date() },

  { user_id: "u10", product_id: "p1", event_type: "view", timestamp: new Date() },
  { user_id: "u10", product_id: "p1", event_type: "purchase", timestamp: new Date() },

  // 🔥 EXTRA DATA (TRENDING PRODUCT p2)
  { user_id: "u3", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u4", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u5", product_id: "p2", event_type: "view", timestamp: new Date() },
  { user_id: "u6", product_id: "p2", event_type: "view", timestamp: new Date() }

]);

print("🔥 Realistic Dataset Inserted Successfully!");

