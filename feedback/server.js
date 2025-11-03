const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Feedback = require("./models/feedback");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb+srv://vm523518:RVhIGugnHqZtejZs@cluster0.9a7i3w6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));

app.get("/home" ,async(req,res)=>{
  res.render("pulic/index.html");
})

app.post("/submit-feedback", async (req, res) => {
  try {
    const { name, email, rating, comments } = req.body;
    const feedback = new Feedback({ name, email, rating, comments });
    await feedback.save();
    res.json({ message: "Feedback submitted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error submitting feedback." });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

// RVhIGugnHqZtejZs