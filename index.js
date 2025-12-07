const { faker } = require('@faker-js/faker');
const mysql  = require('mysql2');
const express= require("express");
const app= express();
const path= require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"))

var connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  password : 'Madanraj@12345',
  database : 'delta_app'
});



 let getRandomuser= ()=>{
  return[
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}
//above function creates a random user object with various properties using faker library


app.get("/",(req,res)=>{
  let q=`select count(*) from user`;

  
try{
connection.query(q,(err,result)=>{
  if(err) throw err;
  let count=result[0]['count(*)'];
  res.render("home.ejs",{count});
});
}catch(err){
  console.log("Error connecting to database:", err);
  res.send("Some error in database!");
}

});

app.get("/user",(req,res)=>{
  let q = "select userid,usename,email from user";

try{
connection.query(q,(err,users)=>{
  if(err) throw err;
  // console.log(users);
  res.render("showusers.ejs",{users});
});
}catch(err){
  console.log("Error connecting to database:", err);
  res.send("Some error in database!");
}
});

//edit route
app.get("/user/:id/edit",(req,res)=>{
    let id= req.params.id;
    // console.log(id);
    let q=`select *from user where userid='${id}'`;
    
    try{
       connection.query(q,(err,result)=>{
        if(err) throw err;
        //  console.log(user);
        let user= result[0];
         res.render("edit.ejs",{user});
      });
      }catch(err){
        console.log("Error connecting to database:", err);
        res.send("Some error in database!");
      }
          
      });

//update route
  app.patch("/user/:id/",(req,res) => {

    let {id}= req.params;
    let q =`select * from user where userid='${id}'`;

    try {
      connection.query(q, (err, result) => {
        if (err) throw err;
        let user = result[0];
        if (user.password === req.body.password) {
          let updateQ = `update user set usename ='${req.body.username}' where userid='${id}'`;
          connection.query(updateQ, (err, result) => {
            if (err) throw err;
            res.redirect("/user");
          }
          );

        } else {
          res.send("Password incorrect! Cannot update user");
        }
      });
    } catch (err) {
      console.log("Error connecting to database:", err);
      res.send("Some error in database!");
    }


  });

  app.get("/user/new",(req,res)=>{
    res.render("Adduser.ejs");
  });

  app.post("/user",(req,res)=>{
    let user= req.body; 
    let q=`insert into user (userid,usename,email,password) values('${user.userid}','${user.username}','${user.email}','${user.password}')`;
    try{
      connection.query(q,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      });
  }catch (err) {
      console.log("Error connecting to database:", err);
      res.send("Some error in database!");
    }
  });


  app.delete("/user/:id",(req,res)=>{
    let id =req.params.id;
    
    let q=`delete from user where userid='${id}'`;
    try{
          connection.query(q,(err,result)=>{
            if(err) throw err;
            res.redirect("/user");
          });
      }catch (err) {
          console.log("Error connecting to database:", err);
          res.send("Some error in database!");
        }
    
});

app.listen("8080",()=>
{
  console.log("Server started on port 8080");
});


// connection.end();