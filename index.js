import express from "express";
import mongoose from "mongoose";

import productRoute from "./routes/product.route.js";
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});

mongoose
  .connect(
    "mongodb+srv://admin:<password>@backenddb.xfjouhg.mongodb.net/?appName=backenddb",
  )
  .then(() => {
    console.log("Connected to the DB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.log("Connection Failed", error.message);
  });
