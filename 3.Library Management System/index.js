const express = require("express");
const { users } = require("./data/users.json");

//Importing The Routers
const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

const app = express();

const PORT = 8081;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Home Page :-)",
  });
});

app.use("/users", usersRouter);
app.use("/books", booksRouter);

app.listen(PORT, () => {
  console.log(`Server Is Up And Running In http://localhost:${PORT}`);
});
