import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, tags = [], categories = [], status = "draft", imageUrl, attachments = [] } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const post = await Post.create({
      title,
      content,
      tags,
      categories,
      status,
      imageUrl,
      attachments,
      author: req.user.userId,
    });

    res.status(201).json({ message: "Post created", post });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const getPosts = async (req, res) => {
  try {
    const { tag, category, author, status = "published" } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (tag) filter.tags = tag;
    if (category) filter.categories = category;
    if (author) filter.author = author;

    const posts = await Post.find(filter)
      .populate("author", "name email role")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "name email role");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

        
    // Only author or admin can update
    if (String(post.author) !== req.user.userId && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { title, content, tags, categories, status, imageUrl, attachments } = req.body;

    if (title) post.title = title;
    if (content) post.content = content;
    if (tags) post.tags = tags;
    if (categories) post.categories = categories;
    if (status) post.status = status;
    if (imageUrl) post.imageUrl = imageUrl;
    if (attachments) post.attachments = attachments; 

    await post.save();

    res.json({ message: "Post updated", post });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Only author or admin can delete
    if (String(post.author) !== req.user.userId && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
