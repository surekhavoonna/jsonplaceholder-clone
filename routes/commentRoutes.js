const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getComments, getCommentById, createComment, updateComment, deleteComment } = require("../controllers/commentController");

router.get("/", getComments);
router.get("/:id", getCommentById);
router.post("/", auth, createComment);
router.put("/:id", auth, updateComment);
router.delete("/:id", auth, deleteComment);

module.exports = router;
