import express from "express"
import path from "path";//to use path.resolve for the actual path of public folder
import mongoose from "mongoose";//(mongoose first step)

//mongoose second step connnecting to mongodb
mongoose.connect("mongodb://127.0.0.1:27017",{
  dbName:"Newbackend",
}).then(()=>console.log("Sucessfully connected"))

// mongo third step creating schema 
const MessageSchema = new mongoose.Schema({
  name:String,
  email:String,
})
//mongo fourth step
const Message = mongoose.model("mesages",MessageSchema);

//creating server using express
const app = express();

app.use(express.static(path.join(path.resolve(), 'public')));//TO make public folder a static folder(middleware)
app.use(express.urlencoded({extended:true}));//middleware for accessing body elements

app.get("/",(req,res)=>{
   res.render("index.ejs")
})


// app.get("/sucess",async(req,res)=>{
//   await Message.create({name:"Ronaldo",email:"ronaldo@gmail.com"})
//     res.send("good");  
// })

//created new messages in mongo db with name and email
app.post("/",async(req,res)=>{
 await Message.create({
  name:req.body.name,
  email:req.body.email,
 })
 res.send("sucessfully sent")
})

app.listen("8000");