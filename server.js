const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRouter = require("./routes/auth");

const app = express();
dotenv.config();

app.use(express.json());
app.use("/api/auth", authRouter);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err))

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is live on http://localhost:${process.env.PORT || 3000}`)
})