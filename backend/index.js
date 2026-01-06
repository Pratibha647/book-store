require('dotenv').config()

import express from 'express';
import mongoose from 'mongoose';
import { port, mongoDBURL } from './config.js';
import bookRouter from "./routes/bookRoute.js";
import cors from "cors";
const app = express();
app.use(express.json());

// Middleware for handling CORS Policy
// Option 1: Allow all Origins with default of cors(*)
app.use(cors());

// Option 2: Allow custom Origins
// app.use(cors({
//   origin: 'http://localhost:3000',
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   allowedHeaders: ['Content-Type']
// }))

app.get('/', (req, res) => {
  console.log('Hello World!');
  return res.status(234).send('Welcome to the backend server.');   
});

app.use("/books", bookRouter);

async function main(){
  try {
    await mongoose.connect(mongoDBURL);
    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
  } catch (error) {
    console.error('Error connecting to the database');
  }
}
main();