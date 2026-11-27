const request = require("request");

const weather = (latitude, longitude, callback) => {
    const weatherUrl =
    "https://api.open-meteo.com/v1/forecast?latitude="+latitude +"&longitude="+longitude+"&current=temperature_2m";

    request({ url: weatherUrl, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to weather service", undefined);
        } else if (response.body.error) {
            callback(response.body.error, undefined);
        } else {
            callback(undefined, {
                temperature: response.body.current.temperature_2m
            });
        }
    });
};

module.exports = weather;