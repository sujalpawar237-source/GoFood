
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
router.post('/foodData', async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const [foodItems, foodCategory] = await Promise.all([
      db.collection("food_items").find({}).toArray(),
      db.collection("foodCategory").find({}).toArray(),
    ]);
    res.send([foodItems, foodCategory]);
  } catch (error) {
    console.error(error.message);
    res.send("Internal Server Error");
  }
});

module.exports = router;
