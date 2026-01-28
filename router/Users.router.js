import { Router } from "express";   
import bookStore from "../utils/bookStore.js";

const Userrouter = Router();

Userrouter.get("/users", (req, res) => {
  res.json(bookStore.Users);
}   );          

Userrouter.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = bookStore.Users.find((u) => u.id === userId);     
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

Userrouter.post("/users", (req, res) => {
  const newUser = req.body;
  bookStore.Users.push(newUser);
  res.status(201).json({ message: "New user created", user: newUser });
});

Userrouter.put("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const userIndex = bookStore.Users.findIndex((u) => u.id === userId);
  if (userIndex !== -1) {
    bookStore.Users[userIndex] = { ...bookStore.Users[userIndex], ...req.body };
    res.json({ message: "User updated", user: bookStore.Users[userIndex] });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

Userrouter.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const userIndex = bookStore.Users.findIndex((u) => u.id === userId);  
    if (userIndex !== -1) { 
    bookStore.Users.splice(userIndex, 1);
    res.json({ message: "User deleted" });
  } else {
    res.status(404).json({ message: "User not found" });
  } 
});
export default Userrouter;