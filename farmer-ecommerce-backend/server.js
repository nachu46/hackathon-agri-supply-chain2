require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");


connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/farmer", require("./routes/farmer"));
app.use("/api/product", require("./routes/product"));
app.use("/api/order", require("./routes/order"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/demand", require("./routes/demandRoutes"));
app.use("/api/franchise", require("./routes/franchise"));
app.use("/api/wholesaler", require("./routes/wholesaler"));
app.use("/api/order", require("./routes/order"));
app.use("/api/demand", require("./routes/demand"));


// Static uploads
app.use("/uploads", express.static("uploads"));

// Home test route
app.get("/", (req, res) => {
  res.send("Farmer eCommerce API Running...");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
