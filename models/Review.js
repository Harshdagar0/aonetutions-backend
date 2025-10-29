import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// ✅ Schema
const reviewSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  review: {
    type: String,
    required: true,
  },
});

// ✅ Model
const Review = mongoose.model("Review", reviewSchema);

// 🟢 POST API — Add new review
router.post("/", async (req, res) => {
  try {
    const { name, review } = req.body;
    if (!name || !review)
      return res.json({ success: false, message: 'Review and Name are requied' })
    const newReview = new Review({ name, review });
    await newReview.save();
    res.status(201).json({ message: "Review added successfully", data: newReview, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error adding review", error, success: false });
  }
});

// 🔵 GET API — Get all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find();
    res.status(200).json({ reviews, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error fetching reviews", error, success: false });
  }
});

export default router;
