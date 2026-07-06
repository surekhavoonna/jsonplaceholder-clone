const Comment = require("../models/Comment");

exports.getComments = async (req, res) => {
    const filter = {};
    if (req.query.postId) filter.postId = req.query.postId;

    const comments = await Comment.find(filter).populate("postId");
    res.json(comments);
};

exports.getCommentById = async (req, res) => {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Not Found" });
    res.json(comment);
};

exports.createComment = async (req, res) => {
    const comment = await Comment.create(req.body);
    res.json(comment);
};

exports.updateComment = async (req, res) => {
    const comment = await Comment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(comment);
};

exports.deleteComment = async (req, res) => {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
