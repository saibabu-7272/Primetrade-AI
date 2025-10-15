import Post from '../models/Post.js';

export const createPost = async (req, res) => {
  const { title, content, tags } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'invalid input' });
  const post = await Post.create({ user: req.user._id, title, content, tags: Array.isArray(tags) ? tags : [] });
  res.status(201).json(post);
};

export const listPosts = async (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  const filter = { user: req.user._id };
  if (q) {
    filter.$or = [
      { title: { $regex: q, $options: 'i' } },
      { content: { $regex: q, $options: 'i' } },
      { tags: { $in: [new RegExp(q, 'i')] } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Post.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Post.countDocuments(filter)
  ]);
  res.json({ items, total, page: Number(page), limit: Number(limit) });
};

export const getPost = async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
  if (!post) return res.status(404).json({ message: 'not found' });
  res.json(post);
};

export const updatePost = async (req, res) => {
  const { title, content, tags } = req.body;
  if (!title || !content) return res.status(400).json({ message: 'invalid input' });
  const post = await Post.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { title, content, tags: Array.isArray(tags) ? tags : [] },
    { new: true }
  );
  if (!post) return res.status(404).json({ message: 'not found' });
  res.json(post);
};

export const deletePost = async (req, res) => {
  const post = await Post.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!post) return res.status(404).json({ message: 'not found' });
  res.json({ ok: true });
};
