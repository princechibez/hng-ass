const express = require("express");
const cors = require("cors");
const databaseConnection = require("./utility/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

const PORT = process.env.PORT || 8080;

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({ message: "server is running" });
});

app.use("/api", userRoutes);

databaseConnection(() => {
  app.listen(PORT, () => {
    console.log(`Server is live at http://localhost:${PORT}`);
  });
});
