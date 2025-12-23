const express = require('express')
const dotenv = require('dotenv').config()
const path = require('path')

const server = express()

server.listen(process.env.PORT, (err) => {
    if (err) {
        console.log(err)
    } else {
        console.log('Сервер запущен!')
    }
})