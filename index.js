const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')

// Expressアプリケーションの生成
const app = express()　

// Expressアプリケーションを用いてのHTTPサーバーの生成
const server = http.createServer(app)

// HTTPサーバーに socket.io を接続
const io = socketio(server)

const port = process.env.port
const publicDirectoryPath = path.join(__dirname, '../public')

app.use(express.static(publicDirectoryPath))

io.on('connect', (socket) => {
    console.log('新しい WebSocket 接続')

    socket.emit('updateMessage', 'ようこそ！')// 全てのブラウザに送られない
    socket.broadcast.emit('updateMessage', '1名入室しました。') // 他の全てのブラウザに送られる

    socket.on('sendMessage', (message) => {
        io.emit('updateMessage', message)  // 全てのブラウザに送られる
    })

    socket.on('disconnect', () => {
        io.emit('updateMessage', '1名退室しました。')  // 全てのブラウザに送られる
    })
})

server.listen(port, () => {
    console.log(`Server is up on port ${port}`)
}) 