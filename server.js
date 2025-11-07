const express = require("express");
const dotenv = require("dotenv");
// Route files 

const bootcamps = require('./routes/bootcamps')
// Load env

const logger = require('./middleware/logger')

const morgan = require('morgan');
dotenv.config({
  path: "./config/config.env",
});

const app = express();



// app.use(logger)

//Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// app.get('/', (req, res) => {
//     // res.sendStatus(400)
//     // res.status(400).json({success: false})
//     res.status(200).json({success: true, name: "john doe"})
// });

//Mount routers

app.use('/api/v1/bootcamps', bootcamps)


const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);
