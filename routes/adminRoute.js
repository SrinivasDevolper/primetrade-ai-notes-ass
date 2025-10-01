const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { deleteUser, getAllUsers } = require("../controllers/userControllers");

router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteUser
);

router.get("/allusers", authMiddleware, roleMiddleware("admin"), getAllUsers);

module.exports = router;
