import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connexion reussi ✅"))
  .catch((err) => {
    console.log("connexion echouer ❌", err.message);
  });

const ArticleSchema = new mongoose.Schema({
  title: String,
  content: String,
});
const Article = mongoose.model("Article", ArticleSchema);

app.get("/",async(req,res) => res.send("yoo"))

app.post("/articles", async (req,res) => {
  const articles = await Article.create(req.body);
  res.status(201).json({message: "article creer avec succes ✅", articles: articles})
})

app.get("/articles", async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Backend running on  http://localhost:${PORT}`));
