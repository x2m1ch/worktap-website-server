const express = require('express')
const dotenv = require('dotenv').config()

const server = express()

const main = () => {
    server.listen(process.env.PORT, (err: string) => {
        if (err) {
            console.error(`Запуск совершен с ошибкой: ${err}`)
        } 
        
        else {
            console.log('Сервер успешно запущен')
        } 
    })
}

main()