// Part1:Simple CRUD Operations Using Express.js:

// ı.For all the following tasks, you must use the fs module to read and write data from a JSON file (e.g.,
// users.json). Do not store or manage data using arrays. (2 Grades)

// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1
// Grades)
// o URL: POST /user

// Answer:

const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());
function readData() {
  return JSON.parse(fs.readFileSync(FILE, "utf8"));
}
function writeData(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// 1.

// const FILE = "users.json";
// app.post("/user", (req, res) => {
//   const { name, age, email } = req.body;
//   const data = readData();
//   const exists = data.users.find(u => u.email === email);
//   if (exists) {
//     return res.status(400).json({
//       message: "Email already exists."
//     });
//   }
//   const newUser = {
//     id: data.users.length + 1,
//     name,
//     age,
//     email
//   };
//   data.users.push(newUser);
//   writeData(data);
//   res.status(201).json({
//     message: "User added successfully."
//   });
// });
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/:id

// Answer:

// const FILE = "students.json";
// app.patch("/students/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const data = readData();
//   const student = data.students.find(u => u.id === id);
//   if (!student) {
//     return res.json({ message: "Student ID not found." });
//   }
//   if (req.body.name) student.name = req.body.name;
//   if (req.body.age) student.age = req.body.age;
//   if (req.body.email) student.email = req.body.email;
//   writeData(data);
//   res.json({ message: "Student age updated successfully." });
// });
//  app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// o URL: DELETE /user{/:id}

// Answer:

// const FILE = "customers.json";
// app.delete("/customers/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const data = readData();
//   const index = data.findIndex(u => u.id === id);
//   if (index === -1) {
//     return res.json({ message: "Customer ID not found." });
//   }
//   data.splice(index, 1);
//   writeData(data);
//   res.json({ message: "Customer deleted successfully." });
// });
//  app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// o URL: GET /user/getByName

// Answer:

// const FILE = "admins.json";
// app.get("/admin/getByName", (req, res) => {
//   const { name } = req.query;
//   const data = readData();
//   const admin = data.find(u => u.name === name);
//   if (!admin) {
//     return res.json({ message: "Admin name not found." });
//   }
//   res.json(admin);
// });
//  app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 5. Create an API that gets all users from the JSON file. (1 Grade)
// o URL: GET /user

// Answer:

// const FILE = "employees.json";
// app.get("/employee", (req, res) => {
//   const employees = readData();
//   res.json(employees);
// });
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 6. Create an API that filters users by minimum age. (1 Grade)
// o URL: GET /user/filter

// Answer:

// const FILE = "guests.json";
// app.get("/guest/filter", (req, res) => {
//   const { minAge } = req.query;
//   const guests = readData();
//   const filteredGuests = guests.filter(
//     g => g.age >= Number(minAge)
//   );
//   if (filteredGuests.length === 0) {
//     return res.json({ message: "no guest found" });
//   }
//   res.json(filteredGuests);
// });
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
// --------------------------------------------------------------------------

// 7. Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id
// o Output:

// Answer:

// const FILE = "clients.json";
// app.get("/client/:id", (req, res) => {
//   const { id } = req.params;
//   const clients = readData();
//   const client = clients.find(
//     c => c.id === Number(id)
//   );
//   if (!client) {
//     return res.json({ message: "Client not found." });
//   }
//   res.json(client);
// });
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });