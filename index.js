require("dotenv").config();

const geocode = require("./data/geocode");
const weather = require("./data/weather");

const country = process.argv[2];

if (!country) {
    console.log("Please provide a country name.");
} else {
    geocode(country, (error, location) => {
        if (error) {
            console.log(error);
        } else {
            console.log("Latitude:", location.latitude);
            console.log("Longitude:", location.longitude);

            weather(location.latitude, location.longitude, (error, weatherData) => {
                    if (error) {
                        console.log(error);
                    } else {
                        console.log("Temperature:", weatherData.temperature);
                    }
                });
        }
    });
}