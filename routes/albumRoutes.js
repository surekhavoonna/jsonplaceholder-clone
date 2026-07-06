const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getAlbums, getAlbumById, createAlbum, updateAlbum, deleteAlbum } = require("../controllers/albumController");

router.get("/", getAlbums);
router.get("/:id", getAlbumById);
router.post("/", auth, createAlbum);
router.put("/:id", auth, updateAlbum);
router.delete("/:id", auth, deleteAlbum);

module.exports = router;
