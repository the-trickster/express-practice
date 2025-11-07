const express = require("express");
const dotenv = require("dotenv");

// Load env

dotenv.config({
  path: "./config/config.env",
});

const app = express();

app.get('/', (req, res) => {
    // res.sendStatus(400)
    // res.status(400).json({success: false})
    res.status(200).json({success: true, name: "john doe"})
});

app.get('/api/v1/bootcamps', (req, res) => {
    res.status(200).json({success: true, message: "get all bootcamps"})
})

app.get('/api/v1/bootcamps/:id', (req, res) => {
    res.status(200).json({success: true, message:`get single bootcamp ${req.params.id}`})
})

app.post('/api/v1/bootcamps', (req, res) => {
    res.status(200).json({success: true, message: "create new bootcamps"})
})

app.put('/api/v1/bootcamps/:id', (req, res) => {
    res.status(200).json({success: true, message:`udpate bootcamp ${req.params.id}`})
})

app.delete('/api/v1/bootcamps/:id', (req, res) => {
    res.status(200).json({success: true, message:`delete bootcamp ${req.params.id}`})
})


const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);
