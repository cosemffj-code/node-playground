// src/main.js
const app = require('./app')
const PORT = 3000

// watch test
app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`)
})