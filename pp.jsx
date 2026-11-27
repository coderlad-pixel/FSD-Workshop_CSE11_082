import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const userData = [
    {
        id: 1,
        name: "Afn",
        age: 20
    },
    {
        id: 2,
        name: "Akt", 





        










        
        age: 21
    }
];

app.get("/", (req, res) => {
    res.status(200).send(`Server is running on port ${port}`);
});

app.get("/users", (req, res) => {
    res.status(200).json(userData);
});

app.get("/registered", (req, res) => {
    res.status(200).json({
        message: "Registered users",
        users: userData
    });
});

app.get("/users/:id", (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const user = userData.find((u) => u.id === id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

app.post("/create", (req, res) => {
    try {
        const { name, age } = req.body;

        if (!name || !age) {
            return res.status(400).json({
                message: "Name and age are required"
            });
        }

        const newUser = {
            id: userData.length + 1,
            name: name,
            age: Number(age)
        };

        userData.push(newUser);

        res.status(201).json(newUser);

    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});