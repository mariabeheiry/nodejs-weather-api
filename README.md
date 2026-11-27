# How to Run

Install the dependencies:

```bash
npm install
```

Create a `.env` file by copying `.env.example`, then add your Mapbox token:

```env
MAPBOX_TOKEN=your_actual_mapbox_token
```

Run the application with a country name:

```bash
node index.js Egypt
```

For a country name with spaces, use quotation marks:

```bash
node index.js "United States"
```
