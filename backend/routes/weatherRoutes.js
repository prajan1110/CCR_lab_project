const express = require('express');
const axios = require('axios');
const Weather = require('../models/Weather');

const router = express.Router();
const API_KEY = 'cc2a7614f3db4792bcaf026b46d55624';
const API_URL = `http://api.openweathermap.org/data/2.5/forecast?id=524901&appid=${API_KEY}`;

// Fetch and save weather data
router.get('/fetch', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    const data = response.data;

    const weather = new Weather({
      location: data.city.name,
      temperature: (data.list[0].main.temp - 273.15).toFixed(2), // Kelvin to Celsius
      description: data.list[0].weather[0].description,
    });

    await weather.save();
    res.status(201).json(weather);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get saved weather data
router.get('/', async (req, res) => {
  try {
    const weatherData = await Weather.find();
    res.status(200).json(weatherData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
