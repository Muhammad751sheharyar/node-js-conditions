const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true }));
const userData=[
    {
        userEmail:"Sheharyar@gmail.com",
        pass:"123456"
    },
    {
        userEmail:"Danish@gmail.com",
        pass:"1234567"
    },
    {
        userEmail:"Faizan@gmail.com",
        pass:"112233"
    },
    {
        userEmail:"Waqar@gmail.com",
        pass:"11222"
    },
    {
        userEmail:"Umar@gmail.com",
        pass:"345"
    },
    {
        userEmail:"Usama@gamil.com",
        pass:"1253"
    },
    {
        userEmail:"Usman@gmail.com",
        pass:"3214"
    }
];



app.get('/login',function(req,res,next){
    const {Email,password}=req.body;
    let isfound=false;
// console.log(Email,password)
for(var i=0;i < userData.length;i++){
    if(Email === userData[i].userEmail  && password === userData[i].pass){
        isfound=true;
        res.send("log in seccessfully");
    }
}
if(isfound === false){
    res.send("login failed")
}

})

app.listen(PORT,()=>{
    console.log("server is running")
})
