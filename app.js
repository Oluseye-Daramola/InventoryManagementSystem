const express = require("express");
const app = express(); // Create an instance of the Express application
const dotenv = require("dotenv"); // Import the dotenv package to load environment variables
const connectDB = require("./Config/databaseConfig"); // Import the database connection function
dotenv.config(); // Load environment variables from .env file
const mongoose = require("mongoose");

const productRoute = require("./Routes/ProductRoute");
const userRoute = require("./Routes/UserRoute");

app.use(express.json()); //middleware to parse JSON request bodies

app.use("/api/products", productRoute); // use the product route for all requests starting with /api/products
app.use("/api/users", userRoute); // use the user route for all requests starting with /api/users

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT; // Use the PORT from environment variables or default to 5000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
})
.catch((error) => {
    console.error("MongoDB connection failed:", error);
});


