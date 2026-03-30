require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));


const nutrientSchema = new mongoose.Schema(
  {
    calories: String,
    carbohydrateContent: String,
    cholesterolContent: String,
    fiberContent: String,
    proteinContent: String,
    saturatedFatContent: String,
    sodiumContent: String,
    sugarContent: String,
    fatContent: String,
    unsaturatedFatContent: String,
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema({
  cuisine: String,
  title: String,
  rating: Number,
  prep_time: Number,
  cook_time: Number,
  total_time: Number,
  description: String,
  nutrients: nutrientSchema,
  serves: String,
});

const Recipe = mongoose.model("recipe", recipeSchema);

app.post("/recipes", async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      const recipes = await Recipe.insertMany(req.body);
      res.status(201).json(recipes);
    } else {
      const newRecipe = new Recipe(req.body);
      await newRecipe.save();
      res.status(201).json(newRecipe);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/recipes", async (req, res) => {
  const recipes = await Recipe.find();
  res.json(recipes);
});


app.get("/recipes/search", async (req, res) => {
  try {
    const search = req.query.q;

    if (!search) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const recipes = await Recipe.find({
      $or: [
        { title: { $regex: search, $options: "i" } },
        { cuisine: { $regex: search, $options: "i" } }
      ]
    });

    res.json(recipes);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/recipes/:id", async (req, res) => {
  const id = req.params.id;
  const recipe = await Recipe.findById(id);
  res.json(recipe);
});


app.put("/recipes/:id", async (req, res) => {
  const id = req.params.id;

  const updatedRecipe = await Recipe.findByIdAndUpdate(
    id,
    req.body,
    { new: true }
  );

  res.json(updatedRecipe);
});


app.delete("/recipes/:id", async (req, res) => {
  const id = req.params.id;

  await Recipe.findByIdAndDelete(id);

  res.status(204).end();
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});