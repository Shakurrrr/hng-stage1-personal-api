const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.status(200).json({
        message: "API is running"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        message: "healthy"
    });
});

app.get("/me", (req, res) => {
    res.status(200).json({
        name: "Shehu Yusuf",
        email: "Yusufelpercy@gmail.com",
        github: "https://github.com/Shakurrrr/hng-stage1-personal-api.git"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});