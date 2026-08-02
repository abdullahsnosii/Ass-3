const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const port = 3000;
usersFilePath = path.resolve("./users.json");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/user", (req, res, next) => {
    console.log({ body: req.body });
    const { name, age, email } = req.body;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const check = users.find((user) => user.email === email);
    if (check) {
        return res.status(409).json({ message: "Email already exists." });
    }
    users.push({ name, age, email });
    fs.writeFileSync(usersFilePath, JSON.stringify(users));
    return res.status(201).json({ message: "User added successfully." });
})




app.patch("/user/:id", (req, res, next) => {
    const { id } = req.params;
    const updatedData = req.body;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const check = users.findIndex((user) => user.id == Number(id));
    if (check === -1) {
        return res.status(404).json({ message: "User id not found." });
    }
    users[check] = { ...users[check], ...updatedData };
    fs.writeFileSync(usersFilePath, JSON.stringify(users));
    return res.status(200).json({ message: "User updated successfully." });
})


app.delete("/user{/:id}", (req, res, next) => {
    const { id } = req.params;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const check = users.findIndex((user) => user.id == Number(id));
    if (check === -1) {
        return res.status(404).json({ message: "User id not found." });
    }
    users.splice(check, 1);
    fs.writeFileSync(usersFilePath, JSON.stringify(users));
    return res.status(200).json({ message: "User deleted successfully." });
})


app.get("/user/getByName", (req, res, next) => {
    const { name } = req.query;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const check = users.find((users) => users.name == name);
    if (check === -1) {
        return res.status(404).json({ message: "User name  not found.", data: req.query });
    }
    return res.status(200).json({ message: "User found.", user: users[check], data: req.query });
})


app.get("/user", (req, res, next) => {
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    return res.status(200).json({ message: "Users retrieved successfully.", users });
})



app.get("/user/filter", (req, res, next) => {
    const { minAge } = req.query;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const filteredUsers = users.filter((user) => user.age >= Number(minAge));
    if (filteredUsers.length === 0) {
        return res.status(404).json({ message: "no user found" });
    }
    return res.status(200).json(filteredUsers);
});


app.get("/user/:id", (req, res, next) => {
    const { id } = req.params;
    const usersData = fs.readFileSync(usersFilePath, "utf-8");
    const users = JSON.parse(usersData);
    const check = users.findIndex((user) => user.id == Number(id));
    if (check === -1) {
        return res.status(404).json({ message: "User id not found." });
    }
    return res.status(200).json({ user: users[check] });
})

app.use((error, req, res, next) => {

    return res.status(500).json({ message: error.message || "Internal Server Error" });
});

app.listen(port, "127.0.0.1", () => {
    console.log(`Server is running on http://127.0.0.1:${port}`);
});