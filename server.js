import express from 'express';
import bookStore from './utils/bookStore.js';
import Salerouter from './router/Sale.router.js';
import Userrouter from './router/Users.router.js';
const app = express();
const PORT = process.env.PORT || 6000;


app.use("/api/Sale", Salerouter);
app.use("/api/Users", Userrouter);

app.get("/", (req, res) => {
  res.send(bookStore);
});

app.listen(PORT, () => {
  console.log("This Server is running on Port", PORT);
});