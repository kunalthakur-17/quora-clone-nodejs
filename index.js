const express = require("express")
const app = express()
let port = 8000;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

let posts = [
  {
    id: uuidv4(),
    userName: "ArtiSharma",
    content: "Finally completed my first Node.js project! Feeling proud today.",
  },
  {
    id: uuidv4(),
    userName: "KunalThakur",
    content: "Why do backend errors always show up at 2 AM? 😂",
  },
  {
    id: uuidv4(),
    userName: "ManishVerma",
    content: "How long did it take you to understand Promises and async/await?",
  },
  {
    id: uuidv4(),
    userName: "RitikaJ",
    content: "Started gym today… let’s see if I survive the leg day tomorrow!",
  },
  {
    id: uuidv4(),
    userName: "HarshitM",
    content: "Is MongoDB better than SQL for large-scale applications?",
  },
  {
    id: uuidv4(),
    userName: "SnehaKapoor",
    content: "Learning React has changed the way I think about UI development.",
  },
  {
    id: uuidv4(),
    userName: "PradeepS",
    content: "Does anyone else get random bursts of motivation at midnight?",
  },
  {
    id: uuidv4(),
    userName: "NikitaR",
    content: "What are the best habits to build confidence in communication?",
  },
  {
    id: uuidv4(),
    userName: "AmitKumar",
    content: "I made my first API in Express today! Feeling like a pro 😎",
  },
  {
    id: uuidv4(),
    userName: "AnkitaS",
    content: "Why is consistency so hard even when the goal is clear?",
  },
  {
    id: uuidv4(),
    userName: "RohitSh",
    content: "Finally started reading Atomic Habits. This book is fire 🔥",
  },
];


app.get("/",(req,res)=>{
    res.render("home.ejs",{posts})
})

app.get("/newPost",(req,res)=>{
    res.render("newPost.ejs")
})



app.post("/posts",(req,res)=>{
let id = uuidv4();
let {userName,content} = req.body;
posts.push({id, userName,content})
res.redirect("/")
})


app.get("/posts/:id",(req, res)=>{
    let {id} = req.params
    let post = posts.find((p)=>p.id == id);
    res.render("viewDetails.ejs", { post })
})


app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params
    let post = posts.find((p)=>p.id == id);
    res.render("Update.ejs", { post })
})
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => p.id == id);
  if (!post) {
    return res.send("Post not found");
  }
  post.content = newContent;
  // res.redirect(`/posts/${id}`);
  res.redirect(`/`);

});

app.delete("/posts/:id", (req,res)=>{
 let { id } = req.params;
   posts = posts.filter((p) => p.id !== id);
  if (!posts) {
    return res.send("Post not found");
  }
  res.redirect(`/`);
})
app.listen(port,(req,res)=>{
    console.log(` Project run on this port ${port}`)
})