const request = require('request');
require("dotenv").config();

const geocode = (country, callback) => {
    const geocodeUrl = "https://api.mapbox.com/geocoding/v5/mapbox.places/" + country + ".json?access_token=" + process.env.MAPBOX_TOKEN;

    request({ url: geocodeUrl, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to geocoding service", undefined);
        } else if (response.body.message) {
            callback(response.body.message, undefined);
        } else if (response.body.features.length === 0) {
            callback("Unable to find location", undefined);
        } else {
            callback(undefined, {
                longitude: response.body.features[0].center[0],
                latitude: response.body.features[0].center[1]
            });
        }
    });

};

module.exports = geocode;