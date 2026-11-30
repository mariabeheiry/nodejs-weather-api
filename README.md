# Weather App

A Node.js weather application that retrieves a country's coordinates and current temperature using the Mapbox Geocoding API and Open-Meteo API.

## How to Run

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root and add your Mapbox access token:

```env
MAPBOX_TOKEN=your_mapbox_token
```

### 3. Start the Server

```bash
node server.js
```

The server will run on:

```text
http://localhost:3000
```

### 4. Use the Application

Open `http://localhost:3000` in your browser.

Enter a country name and click **Get Weather** to view its:

- Latitude
- Longitude
- Current temperature

The application also handles invalid country names and connection errors.