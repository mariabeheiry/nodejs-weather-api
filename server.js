require("dotenv").config();

const express = require("express");
const path = require("path");

const geocode = require("./data/geocode");
const weather = require("./data/weather");

const app = express();
const port = process.env.PORT || 3000;

const publicDirectory = path.join(__dirname, "public");

app.use(express.static(publicDirectory));

app.get("/weather", (req, res) => {
    if (!req.query.address) {
        return res.send({
            error: "You must provide a country name"
        });
    }

    geocode(req.query.address, (error, location) => {
        if (error) {
            return res.send({ error });
        }

        weather(location.latitude, location.longitude, (error, weatherData) => {
            if (error) {
                return res.send({ error });
            }

            res.send({
                country: req.query.address,
                latitude: location.latitude,
                longitude: location.longitude,
                temperature: weatherData.temperature
            });
        });
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});