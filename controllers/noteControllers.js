const noteSchema = require("../models/noteSchema");
const mongoose = require("mongoose");

const createNote = async (req, res) => {
  try {
    console.log("DEBUG req.user:", req.user);

    if (!req.user || !req.user._id) {
      return res.status(400).json({ message: "require user Id" });
    }

    const { title, content } = req.body;
    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const note = new noteSchema({
      title,
      content,
      user: req.user._id,
    });

    await note.save();
    res.status(201).json({ message: "Note created", note });
  } catch (err) {
    console.error("ERROR creating note:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const getNotes = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(400).json({ message: "require user Id" });
    }
    const userNotes = await noteSchema.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({ notes: userNotes });
  } catch (err) {
    console.error("Error fetching notes:", err);
    return res
      .status(500)
      .json({ message: `Internal Server Error: ${err.message}` });
  }
};

const deleteNotes = async (req, res) => {
  try {
    const noteId = req.params.id; // just the string from URL
    console.log(noteId, "noteId");
    const result = await noteSchema.deleteOne({
      _id: noteId,
      user: req.user._id,
    });
    console.log(result, "result");

    if (result.deletedCount === 0) {
      return res
        .status(404)
        .json({ message: "Note not found or not authorized" });
    }

    res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.log(`Internal Server Error ${err.message}`);
    return res.status(500).json({ message: err.message });
  }
};

const updateNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const noteId = req.params.id;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
      return res.status(400).json({ message: "Invalid Note ID" });
    }

    console.log("Incoming Update:", { noteId, user: req.user });

    const query =
      req.user.role === "admin"
        ? { _id: noteId }
        : { _id: noteId, user: new mongoose.Types.ObjectId(req.user._id) };

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (content !== undefined) updateFields.content = content;

    const updatedNote = await noteSchema.findOneAndUpdate(
      query,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found or you are not authorized to update it",
      });
    }

    return res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (e) {
    console.error("Error updating note:", e);
    return res
      .status(500)
      .json({ message: `Internal Server Error: ${e.message}` });
  }
};

module.exports = { createNote, getNotes, deleteNotes, updateNotes };
