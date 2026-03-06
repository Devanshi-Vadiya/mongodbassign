const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());



// Connect to MongoDB

mongoose.connect("mongodb://localhost:27017/Flipkart")
.then(() => console.log("MongoDB connected successfully"))
.catch((error) => console.error("Could not connect to MongoDB", error));


// Create Schema


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength:2
    },
    email:{
        type:String,
        required: true,
        lowercase:true,
        unique:true
    },
    password:{

    },
    age: Number,
    city: String
});


// Create Model (connects to users collection)

const User = mongoose.model("User", userSchema);


// Test Route

app.get("/", (req, res) => {
    res.send("Server is running");
});


// ===============================
// 1️⃣ GET All Users
// ===============================

app.get("/users", async (req, res) => {

    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// 2️⃣ GET User By ID
// ===============================

app.get("/users/:id", async (req, res) => {

    try {
        const user = await User.findById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// 3️⃣ POST One User
// ===============================

app.post("/users", async (req, res) => {

    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.json(newUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// 4️⃣ POST Multiple Users
// ===============================

app.post("/users/many", async (req, res) => {

    try {
        const users = await User.insertMany(req.body);
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});






// ===============================
// 5️⃣ PUT (Full Update)
// ===============================

app.put("/users/:id", async (req, res) => {

    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// 6️⃣ PATCH (Partial Update)
// ===============================

app.patch("/users/:id", async (req, res) => {

    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// 7️⃣ DELETE User
// ===============================

app.delete("/users/:id", async (req, res) => {

    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

});


// ===============================
// Start Server
// ===============================

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

//

// const express = require('express');
// const app = express();
// const mongoose = require('mongoose');


// app.use(express.json());

// mongoose.connect("mongodb://localhost:27017/Flipkart")
// .then(() => console.log("MongoDB Connected Successfully"))
// .catch((err) => console.log("MongoDB Connection Failed", err));


// const userSchema = new mongoose.Schema({
//     name: String,
//     age: Number,
//     city: String
// });

// const User = mongoose.model("User", userSchema);

// app.get("/", (req, res) => {
//     res.send("Hello World");
// });



// app.get("/users", async (req, res) => {
//     const users = await User.find();
//     res.json(users);
// });


// app.get("/users/:id", async (req, res) => {
//     const user = await User.findById(req.params.id);
//     res.json(user);
// });


// app.post("/users", async (req, res) => {
//     const newUser = new User(req.body);
//     await newUser.save();
//     res.json(newUser);
// });


// app.put("/users/:id", async (req, res) => {
//     const updatedUser = await User.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         { new: true }
//     );
//     res.json(updatedUser);
// });


// app.delete("/users/:id", async (req, res) => {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "User Deleted Successfully" });
// });


// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });