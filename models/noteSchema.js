const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, required: true },
    content: { type: String, required: true }, // 👈 required
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // 👈 required
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
