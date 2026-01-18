const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const MONGODB_URI = 'mongodb://localhost:27017';
const client = new MongoClient(MONGODB_URI);

let tasks;

async function connectDB() {
  await client.connect();
  const db = client.db('taskApp');
  tasks = db.collection('tasks');
  console.log('mongo dziala');
}

connectDB();

const path = require('path');


app.post('/tasks', async (req, res) => {
  const { title, description, status } = req.body;

  const result = await tasks.insertOne({
    title,
    description,
    status
  });

  res.json(result);
});

app.get('/tasks', async (req, res) => {
  const allTasks = await tasks.find().toArray();
  res.json(allTasks);
});

app.get('/tasks/:id', async (req, res) => {
  const task = await tasks.findOne({
    id: new ObjectId(req.params.id)
  });

  res.json(task);
});

app.put('/tasks/:id', async (req, res) => {
  const updateData = {};

  if (req.body.title !== undefined) {
    updateData.title = req.body.title;
  }
  if (req.body.description !== undefined) {
    updateData.description = req.body.description;
  }
  if (req.body.status !== undefined) {
    updateData.status = req.body.status;
  }

  res.json(
    await tasks.updateOne(
      { id: new ObjectId(req.params.id) },
      { $set: updateData }
    )
  );
});

app.delete('/tasks/:id', async (req, res) => {
  const result = await tasks.deleteOne({
    id: new ObjectId(req.params.id)
  });

  res.json(result);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

module.exports = app;
