const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");

const router = express.Router();

// check if id is a valid mongodb id
const validId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/courses -> add new course
router.post("/", async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/courses -> get all courses (can filter by ?category=)
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/courses/:id -> get one course
router.get("/:id", async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/courses/:id -> update course
router.put("/:id", async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }
  try {
    const result = await Course.updateOne(
      { _id: req.params.id },
      { $set: req.body },
      { runValidators: true }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course updated successfully", result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PATCH /api/courses/:id/enroll -> add one student to the course
router.patch("/:id/enroll", async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }
  try {
    const result = await Course.updateOne({ _id: req.params.id }, { $inc: { enrolledStudents: 1 } });
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Student enrolled successfully", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/courses/:id -> delete course
router.delete("/:id", async (req, res) => {
  if (!validId(req.params.id)) {
    return res.status(400).json({ message: "Invalid course id" });
  }
  try {
    const result = await Course.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json({ message: "Course deleted successfully", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
