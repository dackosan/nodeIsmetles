import express from "express";

const PORT = 3000;
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Egy" },
  { id: 2, name: "Ketto" },
  { id: 3, name: "Harom" },
];

app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
  const id = +req.params.id;
  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }

  res.status(200).json(user);
});

app.post("/users", (req, res) => {
  //const name = req.body.name;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Invalid credentials!0" });
  }

  const id = users[users.length - 1]?.id + 1 || 1;
  const user = { id, name };

  users.push(user);
  res.status(201).json(user);
});

app.put("/users/:id", (req, res) => {
  const id = +req.params.id;
  let user = users.find((user) => user.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }

  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Invalid credentials!0" });
  }

  const index = users.indexOf(user);
  user = { ...user, name };
  users[index] = user;

  res.status(200).json(user);
});

app.delete("/users/:id", (req, res) => {
  const id = +req.params.id;

  users = users.filter((user) => user.id !== id);

  res.status(200).json({ message: "Delete successful!" });
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});
