const mongoose = require("mongoose");

// course schema
const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true }, // e.g. Web Development, Design, Marketing
    enrolledStudents: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// export the model
module.exports = mongoose.model("Course", courseSchema);
