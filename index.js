// var express = require("express");
// var app =express();

// app.get('/',function(req,resp){
//     resp.send("Hello from API");
// });

// app.get('/square/:n',function(req,resp){
//     var n = req.params.n;
//     resp.send(`Square of ${n} is ${n*n}`);
// });
// app.get('/addition/:a/:b',function(req,resp){
//     var a = Number(req.params.a);
//     var b = Number(req.params.b);
//     var c = a + b;
//     resp.send(`Addition of ${a} and ${b} is ${c}`);
// });
// app.listen(9000, ()=>console.log("API started listening..."));

// app.use(express.json());

// let users = [
//     {id:1, name:"John", age:30},
//     {id:2, name:"Jane", age:25},
// ];
// app.post("/users",(req,res) =>{
//     const newUser = {
//         id:users.length +1,
//         name: req.body.name,
//         age:req.body.age
//     };
//     users.push(newUser);
//     res.send(newUser);
// });



// let students = [
//   { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
//   { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
// ];


// function addStudent(student) {
//   students.push(student);
// }

// addStudent({
//   id: 3,
//   name: "C",
//   mobileno: 9876543210,
//   address: "XYZ",
//   age: 22
// });

// console.log("After Add:", students);



// function findStudentById(id) {
//   return students.find(student => student.id === id);
// }

// console.log("Find ID 2:", findStudentById(2));


// function updateStudent(id, newData) {
//   let student = students.find(s => s.id === id);
//   if (student) {
//     Object.assign(student, newData);
//   }
// }

// updateStudent(1, { age: 21, address: "Updated ABC" });
// console.log("After Update:", students);


// function deleteStudent(id) {
//   students = students.filter(student => student.id !== id);
// }

// deleteStudent(2);
// console.log("After Delete:", students);



const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");


//  THIS LINE WAS MISSING IN YOUR FILE
const app = express();


app.use(bodyParser.json());


const PORT = 4000;
const SECRET_KEY = "mysecret123";


// Fake users (no DB)
const users = [
  { id: 1, username: "admin", password: "1234" },
  { id: 2, username: "user", password: "abcd" }
];


// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;


  const user = users.find(
    u => u.username === username && u.password === password
  );


  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }


  const token = jwt.sign(
    { id: user.id, username: user.username },
    SECRET_KEY,
    { expiresIn: "1h" }
  );


  res.json({ token });
});


// JWT Middleware
function verifyToken(req, res, next) {
  const header = req.headers["authorization"];


  if (!header)
    return res.status(403).json({ message: "Token missing" });


  const token = header.split(" ")[1];


  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });


    req.user = decoded;
    next();
  });
}


// Protected Route
app.get("/dashboard", verifyToken, (req, res) => {
  res.json({
    message: "Welcome Dashboard",
    user: req.user
  });
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server Security running on port ${PORT}`);
});
