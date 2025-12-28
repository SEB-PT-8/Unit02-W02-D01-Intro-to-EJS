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
    // locals object
    res.render('homepage.ejs',{language: 'JavaScript', teacher:'Omar'})
})



app.get('/students',(req,res)=>{
    // locals object HAS TO BE AN OBJECT
    res.render('student-list.ejs',{students: students})
})

app.get('/students/:id',(req,res)=>{
    let foundStudent

    students.forEach((oneStudent)=>{
        if(oneStudent.id == req.params.id){
            foundStudent = oneStudent
        }
    })

    foundStudent = students.find((oneStudent)=>{
        return oneStudent.id == req.params.id
    })
    console.log(req.params)
    res.render('student-details.ejs',foundStudent)
})


app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000
