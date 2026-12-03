const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/country", (req, res) => {
    const country = {
        country: "Nasr",
        capital: "Egypt",
        population: "1560000000000000",
        currency: "egp by joseph"
    };
    res.json(country);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});