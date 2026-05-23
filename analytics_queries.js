db = db.getSiblingDB("ecommerceDB");

print("----- MOST VIEWED PRODUCTS -----");

db.events.aggregate([
  { $match: { event_type: "view" } },
  {
    $group: {
      _id: "$product_id",
      total_views: { $sum: 1 }
    }
  },
  { $sort: { total_views: -1 } }
]).forEach(printjson);


print("----- MOST PURCHASED PRODUCTS -----");

db.events.aggregate([
  { $match: { event_type: "purchase" } },
  {
    $group: {
      _id: "$product_id",
      total_purchases: { $sum: 1 }
    }
  },
  { $sort: { total_purchases: -1 } }
]).forEach(printjson);



print("----- CONVERSION FUNNEL -----");

db.events.aggregate([
  {
    $group: {
      _id: "$event_type",
      count: { $sum: 1 }
    }
  }
]).forEach(printjson);


print("----- MOST ACTIVE USERS -----");

db.events.aggregate([
  {
    $group: {
      _id: "$user_id",
      total_actions: { $sum: 1 }
    }
  },
  { $sort: { total_actions: -1 } }
]).forEach(printjson);

print("----- CART BUT NOT PURCHASED -----");

db.events.aggregate([
  {
    $match: { event_type: { $in: ["cart", "purchase"] } }
  },
  {
    $group: {
      _id: {
        user: "$user_id",
        product: "$product_id"
      },
      actions: { $addToSet: "$event_type" }
    }
  },
  {
    $match: {
      actions: { $all: ["cart"], $nin: ["purchase"] }
    }
  },
  {
    $project: {
      user: "$_id.user",
      product: "$_id.product",
      _id: 0
    }
  }
])

print("---------CONVERSION RATE----------");

db.events.aggregate([
  {
    $group: {
      _id: "$event_type",
      count: { $sum: 1 }
    }
  }
])

print("----- CATEGORY ANALYSIS -----");

db.events.aggregate([
  {
    $match: { event_type: "view" }
  },
  {
    $lookup: {
      from: "products",
      localField: "product_id",
      foreignField: "_id",
      as: "productInfo"
    }
  },
  {
    $unwind: "$productInfo"
  },
  {
    $group: {
      _id: "$productInfo.category",
      total_views: { $sum: 1 }
    }
  },
  {
    $sort: { total_views: -1 }
  }
])

print("----- INDEXING -----");

db.events.createIndex({ product_id: 1 });
db.events.createIndex({ user_id: 1 });
db.events.createIndex({ event_type: 1 });

print("Indexes Created ✅");