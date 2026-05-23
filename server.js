const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());

const uri = your_connection_string;

const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.log("MongoDB Error ❌", err);
  }
}
connectDB();

const db = () => client.db("ecommerceDB");


// 🔥 TOP VIEWED
app.get("/top-viewed", async (req, res) => {
  const data = await db().collection("events").aggregate([
    { $match: { event_type: "view" } },
    {
      $lookup: {
        from: "products",
        localField: "product_id",
        foreignField: "_id",
        as: "product"
      }
    },
    { $unwind: "$product" },
    {
      $group: {
        _id: "$product.name",
        views: { $sum: 1 }
      }
    },
    { $sort: { views: -1 }  } ,
{ $limit: 3 }
  ]).toArray();

  res.json(data);
});


// 💰 TOP PURCHASED
app.get("/top-purchased", async (req, res) => {
  const data = await db().collection("events").aggregate([
    { $match: { event_type: "purchase" } },
    {
      $lookup: {
        from: "products",
        localField: "product_id",
        foreignField: "_id",
        as: "product"
      }
    },
    { $unwind: "$product" },
    {
      $group: {
        _id: "$product.name",
        purchases: { $sum: 1 }
      }
    },
    { $sort: { purchases: -1 } }
  ]).toArray();

  res.json(data);
});


// 👤 ACTIVE USERS
app.get("/active-users", async (req, res) => {
  const data = await db().collection("events").aggregate([
    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $group: {
        _id: "$user.name",
        activity: { $sum: 1 }
      }
    },
    { $sort: { activity: -1 } } ,
{ $limit: 3 }
  ]).toArray();

  res.json(data);
});


// 📈 CONVERSION FUNNEL
app.get("/conversion-funnel", async (req, res) => {
  const data = await db().collection("events").aggregate([
    {
      $group: {
        _id: "$event_type",
        count: { $sum: 1 }
      }
    }
  ]).toArray();

  res.json(data);
});


// 🛒 CART NOT PURCHASED
app.get("/cart-not-purchased", async (req, res) => {
  const data = await db().collection("events").aggregate([
    { $match: { event_type: { $in: ["cart", "purchase"] } } },
    {
      $group: {
        _id: { user: "$user_id", product: "$product_id" },
        actions: { $addToSet: "$event_type" }
      }
    },
    { $match: { actions: { $all: ["cart"], $nin: ["purchase"] } } },

    {
      $lookup: {
        from: "users",
        localField: "_id.user",
        foreignField: "_id",
        as: "user"
      }
    },
    {
      $lookup: {
        from: "products",
        localField: "_id.product",
        foreignField: "_id",
        as: "product"
      }
    },

    { $unwind: "$user" },
    { $unwind: "$product" },

    {
      $project: {
        user: "$user.name",
        product: "$product.name",
        _id: 0
      }
    }
  ]).toArray();

  res.json(data);
});


// 📊 CONVERSION RATE
app.get("/conversion-rate", async (req, res) => {
  const data = await db().collection("events").aggregate([
    { $group: { _id: "$event_type", count: { $sum: 1 } } }
  ]).toArray();

  let views = data.find(x => x._id === "view")?.count || 0;
  let purchases = data.find(x => x._id === "purchase")?.count || 0;

  let rate = views ? ((purchases / views) * 100).toFixed(2) : 0;

  res.json({ conversionRate: rate });
});


// 🏷️ CATEGORY ANALYSIS
app.get("/category-analysis", async (req, res) => {
  const data = await db().collection("events").aggregate([
    { $match: { event_type: "view" } },
    {
      $lookup: {
        from: "products",
        localField: "product_id",
        foreignField: "_id",
        as: "product"
      }
    },
    { $unwind: "$product" },
    {
      $group: {
        _id: "$product.category",
        total_views: { $sum: 1 }
      }
    },
    { $sort: { total_views: -1 } }
  ]).toArray();

  res.json(data);
});


// ⭐ RECOMMENDATION SYSTEM

app.get("/recommendations", async (req, res) => {
  const data = await db().collection("events").aggregate([

    {
      $addFields: {
        score: {
          $switch: {
            branches: [
              { case: { $eq: ["$event_type", "view"] }, then: 1 },
              { case: { $eq: ["$event_type", "cart"] }, then: 2 },
              { case: { $eq: ["$event_type", "purchase"] }, then: 3 }
            ],
            default: 0
          }
        }
      }
    },

    {
      $lookup: {
        from: "products",
        localField: "product_id",
        foreignField: "_id",
        as: "product"
      }
    },

    { $unwind: "$product" },

    {
      $group: {
        _id: "$product.name",
        totalScore: { $sum: "$score" }
      }
    },

    { $sort: { totalScore: -1 } },
    { $limit: 5 }

  ]).toArray();

  res.json(data);
});

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});