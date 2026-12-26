# Weather App

A React weather application that fetches current city conditions from the OpenWeatherMap API and displays them in a clean interface.

## Key Features

- Search current weather by city
- View current, minimum, maximum, and feels-like temperatures
- Display weather descriptions and humidity levels
- Show clear feedback when a city lookup fails

## Tech Stack

- React & Vite
- Material UI & Emotion
- OpenWeatherMap API

## Setup & Run

Install dependencies:

```sh
npm install
```

Create a `.env` file in the project root (kept out of version control) and add your API key:

```sh
VITE_API_KEY=your_openweathermap_api_key
```

Start the app:

```sh
npm run dev
```