const Album = require("../models/Album");

exports.getAlbums = async (req, res) => {
    const filter = {};
    if (req.query.userId) filter.userId = req.query.userId;

    const albums = await Album.find(filter).populate("userId");
    res.json(albums);
};

exports.getAlbumById = async (req, res) => {
    const album = await Album.findById(req.params.id);
    if (!album) return res.status(404).json({ message: "Not Found" });
    res.json(album);
};

exports.createAlbum = async (req, res) => {
    const album = await Album.create(req.body);
    res.json(album);
};

exports.updateAlbum = async (req, res) => {
    const album = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(album);
};

exports.deleteAlbum = async (req, res) => {
    await Album.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
