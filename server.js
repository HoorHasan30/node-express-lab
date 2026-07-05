// imports
const express = require("express") //importing express package
const app = express() // creates a express application

app.use(express.static('public')) // serves all static files from public folder


// Routes go here
app.get('/test', 
    (req, res) => {
        console.log("testing route")
        res.send("<p>Success!</p>")
    }
)

app.get('/route', 
    (req, res) => {
        console.log("testing route")
        //res.send("Welcome to my application Hoor")
        res.sendFile(__dirname + "/views/index.html")
    }
)

app.get('/about', 
    (req, res) => {
        console.log("testing route")
        //res.send("I am a programming student")
        res.sendFile(__dirname + "/views/about.html")
    }
)


app.listen(3000,()=>{
    console.log('App is Running')
}) // listen on port 3000
