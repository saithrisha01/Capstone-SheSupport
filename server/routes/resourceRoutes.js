
const express = require("express");

const {
  getResources,
  getResourceById,
  addResource,
  updateResource,
  deleteResource
} = require("../controllers/resourceController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes - visitors can view resources
router.get("/", getResources);
router.get("/:id", getResourceById);

// Protected routes - only logged-in admins
router.post("/", protect, addResource);
router.put("/:id", protect, updateResource);
router.delete("/:id", protect, deleteResource);

module.exports = router;
