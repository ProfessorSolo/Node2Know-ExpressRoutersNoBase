"use strict";

const express = require("express");
const router = express.Router(); // A mini-app instance

// We define our routes here
// Note: We are using the FULL path for now.
router.get("/things", (req, res) => {
  res.send("List of Things");
});

router.get("/things/:id", (req, res) => {
  res.send(`Details of Thing ${req.params.id}`);
});

module.exports = router;
