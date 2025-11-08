const express=require('express')
const app=express()

const connectDb = require('./config/db.js')

const student = require('./model/studentModel.js')

app.use(express.static('public/'))
app.use(express.urlencoded({extends:true}))

app.get('/', async(req,res)=>{

    try {
        const studData = await student.find();
        const data = {
            obj:studData
        }
        res.render("student.ejs", data)
    } catch (error) {
        
    }
    
})

app.get('/registration',(req,res)=>{
    res.render("registration.ejs")
})

app.post('/saveform', async(req,res)=>{
    try {
        const {name,email,contactNumber,course, batchCode,joiningDate,remarks}= req.body;

        const newStud = new student({
            name,
            email,
            contactNumber,
            course,
            joiningDate,
            batchCode,
            remarks,
        })

        await newStud.save()

        res.redirect("/")
        
    } catch (error) {
        console.log("Error Message",error);
        
    }
})

app.get("/delete/:id" , async(req,res)=>{
    const id = req.params.id

    try{
        const result = await student.findByIdAndDelete(id)
        res.redirect('/')
    }
    catch(err){
        console.log(err)
    }
})


app.get("/edit/:id", async(req,res)=>{
    const id = req.params.id
    try {
        const result =  await student.findById(id)
        const obj = {
            data:result
        }
        res.render("edit.ejs",obj)
        
    } catch (error) {
        console.log(error);
        
        
    }
})


app.post("/update/:id", async(req,res)=>{
    try {
        const id = req.params.id;

        await student.findByIdAndUpdate(id,req.body)
        res.redirect("/")

    } catch (error) {
        console.log(error);
        
        
    }
})



const PORT=3000
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})