const express = require("express");
const app = express();

const { User, Post } = require("./models");

app.use(express.json());


app.get("/", (req, res) => {
  res.send("API is working 🚀");
});


app.get("/users", async (req, res) => {
  const users = await User.findAll({
    include: "posts"
  });
  res.json(users);
});


app.post("/users", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.post("/posts", async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.get("/posts", async (req, res) => {
  const posts = await Post.findAll({
    include: "user"
  });
  res.json(posts);
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});