const express = require('express');
const dotEnv = require('dotenv');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();

dotEnv.config();
mongoose.connect(process.env.MONGODB_URL);

app.use(express.json());
app.use("/users", userRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started at ${PORT}`);
})