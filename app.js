'use strict'

const express = require('express')

const PORT = 8000
const HOST = '0.0.0.0'

const app = express()

// Existing route
app.get('/', (req, res) => {
    res.send('Hello world!\n')
})

// New route for '/me'
app.get('/me', (req, res) => {
    res.send('galihajip')
})

app.listen(PORT, HOST)
console.log(`Running on http://${HOST}:${PORT}`)
