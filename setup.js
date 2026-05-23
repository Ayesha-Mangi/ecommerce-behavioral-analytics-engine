// Switch database (correct way for script)
db = db.getSiblingDB("ecommerceDB");

// (Optional) Drop old collections if exist
db.users.drop();
db.products.drop();
db.events.drop();

// Create collections
db.createCollection("users");
db.createCollection("products");
db.createCollection("events");

print("Database & Collections Created Successfully ✅");