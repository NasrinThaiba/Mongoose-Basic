const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/user");

const app = express();
const PORT = 8000;

app.use(express.json());

mongoose.connect( "mongodb+srv://thaiba:Thaiba8301@nasrin.nzriwt9.mongodb.net/?appName=Nasrin", {})
  .then(() => console.log("✅ Mongoose connected"))
  .catch(err => console.error("❌ Mongoose error:", err));

app.get("/users", async(req, res) => {
    const users = await User.find();
    res.json(users);
})

app.post("/users", async(req, res) => {
    await User.create(req.body);
    res.send("User Created");
})

app.get("/users/:id", async(req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
})

app.post("/users/:id", async(req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.send("User Updated")
})

app.delete("/users/:id", async(req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.send("User Deleted")
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})