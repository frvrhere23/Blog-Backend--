const Post = require('../models/post');


exports.getPosts = (req, res) => {
  const posts = Post.getAllPosts();
  res.json(posts);
};


exports.createPost = (req, res) => {
  const { id,title, content, author } = req.body;

  
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  const newPost = {
    id,
    title,
    content,
    author: author || 'Anonymous',
    createdAt: new Date().toISOString()
  };

  const created = Post.createPost(newPost);
  res.status(201).json(created);
};


exports.updatePost = (req, res) => {
  const { id } = req.params;

  const updated = Post.updatePost(id, req.body);

  if (!updated) {
    return res.status(404).json({ message: 'Post not found' });
  }

  res.json(updated);
};

// DELETE a post
exports.deletePost = (req, res) => {
  const { id } = req.params;

  const deleted = Post.deletePost(id);

  if (!deleted) {
    return res.status(404).json({ message: 'Post not found' });
  }

  res.json({ message: 'Post deleted' });
};
