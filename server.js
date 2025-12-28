const express = require('express') // import the express package


const app = express() // creates an instance of express Server




app.use(express.static('public')) // my app will serve all static files from public folder


// DATABASE
const students = [
    {
        id: 1,
        name: 'Husain'
    },
    {
        id: 2,
        name: 'Ahmad'
    },
    {
        id: 3,
        name: 'Sara'
    },
    {
        id: 4,
        name: 'Taha'
    }
]


// Routes go here
// where am i sending the request
// what is happening when we get the request
app.get('/home',(req,res)=>{
    res.render('homepage.ejs')
})




app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000
