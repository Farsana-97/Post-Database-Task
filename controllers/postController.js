import Post from "../models/postModel.js";


//Add Post

export const createPost = async (req, res) => {
  const { title, content } = req.body;
  try {

    if(!title || !content ){
        return res.json({error:"Some fields are empty"})
    }

    const posts = await Post.create(req.body);
    res.json({message:`Post Added Successfully`, posts});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all posts

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deleted a post by id

export const deletePost = async (req, res) => {
  const id = req.params.id;
  try {
    const result = await Post.findByIdAndDelete(id);
    res.json({message:'Post deleted successfully',result});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Updated a post by id

export const updatePost = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const updatedPost = await Post.findByIdAndUpdate(id, data, { new: true });
    res.json({message : `Post Updated`, updatedPost});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
