// src/routes/users.js
const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.json([{ id: 1, name: '태영' }])
})

router.post('/', (req, res) => {
  const { name } = req.body
  res.status(201).json({ id: 2, name })
})

module.exports = router