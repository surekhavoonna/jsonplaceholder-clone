const Post = require("../models/Post");

exports.getPosts = async (req, res) => {
    const filter = {};

    if (req.query.userId) filter.userId = req.query.userId;
    if (req.query.title) filter.title = { $regex: req.query.title, $options: "i" };

    const page = req.query.page || 1;
    const limit = req.query.limit || 10;

    const posts = await Post.find(filter)
        .populate("userId")
        .skip((page - 1) * limit)
        .limit(limit);

    res.json(posts);
};

exports.getPostById = async (req, res) => {
    const post = await Post.findById(req.params.id).populate("userId");
    if (!post) return res.status(404).json({ message: "Not Found" });
    res.json(post);
};

exports.createPost = async (req, res) => {
    try {
        const post = await Post.create(req.body);
        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updatePost = async (req, res) => {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(post);
};

exports.deletePost = async (req, res) => {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
