// src/main.js
const express = require('express')
const app = express()
const PORT = 3000

// JSON 요청 파싱
app.use(express.json())

// 라우트 정의
app.get('/', (req, res) => {
  res.send('Hello, World!')
})

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: '태영' },
    { id: 2, name: '홍길동' }
  ])
})

app.post('/users', (req, res) => {
  const { name } = req.body
  res.status(201).json({ id: 3, name })
})

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버 실행 중: http://localhost:${PORT}`)
})