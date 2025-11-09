import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:5174",
        ],
        methods: ["GET"],
    })
);

app.get("/msg", (req, res) => {
    res.status(200).json({message: "Data from Server"});
})

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
})