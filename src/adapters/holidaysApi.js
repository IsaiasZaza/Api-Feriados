// src/adapters/holidaysApi.js
const axios = require("axios");

const BASE_URL = "https://date.nager.at/api/v3";

const getPublicHolidays = async (year, country = "BR") => {
  const { data } = await axios.get(`${BASE_URL}/PublicHolidays/${year}/${country}`);
  return data;
};

module.exports = { getPublicHolidays };
