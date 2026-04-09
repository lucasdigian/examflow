import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.route";

const app = express();

app.use(cors({
  origin: "http://localhost:3333"
}));
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ message: "o Server Vive" });
});

app.use("/auth", authRouter);

export { app };