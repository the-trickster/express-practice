const express = require('express')

// @Description: Get all bootcamps
// @Route: GET /api/v1/bootcamps
//@access: Public
exports.getBootcamps = (req, res, next) => {
    res.status(200).json({success: true, message: "get all bootcamps"})
}


// @Description: Get a individual bootcamps
// @Route: GET /api/v1/bootcamps/:id
//@access: Public
exports.getBootcamp = (req, res, next) => {
    res.status(200).json({success: true, message:`get single bootcamp ${req.params.id}`})
}


// @Description: Create a new bootcamp
// @Route: POST /api/v1/bootcamps
//@access: Private
exports.createBootcamp = (req, res, next) => {
    res.status(200).json({success: true, message: "create new bootcamps"})
}


// @Description: Update a bootcamp
// @Route: PUT /api/v1/bootcamps
//@access: Private
exports.updateBootcamp = (req, res, next) => {
    res.status(200).json({success: true, message:`udpate bootcamp ${req.params.id}`})
}


// @Description: Delete a bootcamp
// @Route: DELETE /api/v1/bootcamps
//@access: Private
exports.deleteBootcamp = (req, res, next) => {
    res.status(200).json({success: true, message:`delete bootcamp ${req.params.id}`})
}