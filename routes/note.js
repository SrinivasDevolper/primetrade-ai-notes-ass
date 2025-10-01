const express = require("express");
const router = express.Router();
const {
  createNote,
  getNotes,
  deleteNotes,
  updateNotes,
} = require("../controllers/noteControllers");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("user", "admin"),
  createNote
);

router.get("/get", authMiddleware, roleMiddleware("user", "admin"), getNotes);

router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  deleteNotes
);

router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  updateNotes
);

module.exports = router;
