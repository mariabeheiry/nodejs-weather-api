let form = document.getElementById("form1");

const errorF = document.getElementById("error");
const locationF = document.getElementById("location");
const latitudeF = document.getElementById("latitude");
const longitudeF = document.getElementById("longitude");
const forecastF = document.getElementById("forecast");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    weatherFun();
});

let weatherFun = async () => {
    try {
        const address = document.getElementById("address").value;

        const res = await fetch(
            "/weather?address=" + encodeURIComponent(address)
        );

        const data = await res.json();

        if (data.error) {
            errorF.innerText = data.error;

            locationF.innerText = "";
            latitudeF.innerText = "";
            longitudeF.innerText = "";
            forecastF.innerText = "";
        } else {
            locationF.innerText = "Country: " + data.country;
            latitudeF.innerText = "Latitude: " + data.latitude;
            longitudeF.innerText = "Longitude: " + data.longitude;
            forecastF.innerText = "Temperature: " + data.temperature + " °C";

            errorF.innerText = "";
        }
    } catch (e) {
        console.log(e);
        errorF.innerText = "Unable to connect to the server";
    }
};