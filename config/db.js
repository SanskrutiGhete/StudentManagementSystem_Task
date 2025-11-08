const mongoose=require('mongoose')

const connectDb= async ()=>{
try{
        await mongoose.connect('mongodb://localhost:27017/student')
        console.log('Mongoose Connected')
        console.log(mongoose.connection.readyState)
}
catch(err){
        console.log("Connection is Failed",err)
    }

}
connectDb()

module.exports={connectDb}