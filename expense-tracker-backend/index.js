import express from "express";
import expenseRoutes from "./src/routes/expenseRoutes.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors";

const app = express();
const PORT = 5006;
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Expense Tracker is running");
});

app.use("/expenses", expenseRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log("server running on port 5006");
})