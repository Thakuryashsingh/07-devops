import express from "express";
import morgan from "morgan";
const app = express();
app.use(morgan("dev"));
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello world"
    });
});
app.get("/api/help", (req, res) => {
    res.status(200).json({
        message: "Status ok"
    });
});
export default app;
//# sourceMappingURL=app.js.map