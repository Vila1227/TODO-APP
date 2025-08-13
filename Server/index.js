const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test')
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Get all todos
app.get('/get', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

// Update (toggle done if value is passed)
app.put('/update/:id', (req, res) => {
  const { id } = req.params;
  const { done } = req.body; // expects true/false from frontend
  TodoModel.findByIdAndUpdate(id, { done }, { new: true })
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

// Delete todo
app.delete('/delete/:id', (req, res) => {
  const { id } = req.params;
  TodoModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

// Add new todo
app.post('/add', (req, res) => {
  const { task } = req.body;
  TodoModel.create({ task })
    .then(result => res.json(result))
    .catch(err => res.json(err));
});

app.listen(3001, () => {
  console.log("🚀 Server is Running on port 3001");
});
