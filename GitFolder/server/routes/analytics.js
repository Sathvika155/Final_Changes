// import express from "express"
// import Post from "../models/Post.js"

// const router = express.Router()

// // GET /api/v1/analytics/authors-performance
// router.get("/authors-performance", async (req, res) => {
//   try {
//     const authorsPerformance = await Post.aggregate([
//       {
//         $group: {
//           _id: "$author",
//           totalViews: { $sum: { $ifNull: ["$views", 0] } },
//           totalPosts: { $sum: 1 },
//         },
//       },
//       {
//         $lookup: {
//           from: "users",
//           localField: "_id",
//           foreignField: "_id",
//           as: "authorDetails",
//         },
//       },
//       { $unwind: { path: "$authorDetails", preserveNullAndEmptyArrays: true } },
//       {
//         $project: {
//           authorId: "$_id",
//           authorName: { $ifNull: ["$authorDetails.name", "Unknown"] },
//           totalViews: 1,
//           totalPosts: 1,
//           _id: 0,
//         },
//       },
//     ])

//     res.json(authorsPerformance)
//   } catch (error) {
//     console.error("❌ Error in authors-performance route:", error)
//     res.status(500).json({ error: "Server error", details: error.message })
//   }
// })

// export default router

const express = require("express")
const Post = require("../models/Post")
const router = express.Router()

// GET /api/v1/analytics/authors-performance
router.get("/authors-performance", async (req, res) => {
  try {
    const authorsPerformance = await Post.aggregate([
      {
        $group: {
          _id: "$author",
          totalViews: { $sum: { $ifNull: ["$views", 0] } },
          totalPosts: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "authorDetails",
        },
      },
      { $unwind: { path: "$authorDetails", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          authorId: "$_id",
          authorName: { $ifNull: ["$authorDetails.name", "Unknown"] },
          totalViews: 1,
          totalPosts: 1,
          _id: 0,
        },
      },
    ])

    res.json(authorsPerformance)
  } catch (error) {
    console.error("❌ Error in authors-performance route:", error)
    res.status(500).json({ error: "Server error", details: error.message })
  }
})

module.exports = router
