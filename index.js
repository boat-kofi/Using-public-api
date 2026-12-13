import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;
const API_URL = "https://api.openbrewerydb.org/v1/breweries";

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// HomePage
app.get("/", (req, res) => {
  res.render("home.ejs", { page: "home" });
});

// BreweryPage
app.get("/breweries", async (req, res) => {
  try {
    const response = await axios(API_URL);

    const breweries = response.data;

    const countryCounts = {};

    breweries.forEach((brewery) => {
      const country = brewery.country;
      const city = brewery.city;

      if (!countryCounts[country]) {
        countryCounts[country] = { count: 0, cities: {} };
      }

      countryCounts[country].count++;

      if (city) {
        countryCounts[country].cities[city] =
          (countryCounts[country].cities[city] || 0) + 1;
      }
    });

    const countries = Object.keys(countryCounts).map((country) => ({
      name: country,
      count: countryCounts[country].count,
      cities: countryCounts[country].cities,
    }));

    res.render("breweries.ejs", { countries, page: "breweries" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// Country results
app.get("/breweries/:country", async (req, res) => {
  try {
    const response = await axios(API_URL + "?by_country=" + req.params.country);
    const breweries = response.data;

    res.render("country-results.ejs", {
      breweries,
      country: req.params.country,
      page: "breweries",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// City results
app.get("/breweries/:country/:city", async (req, res) => {
  try {
    const response = await axios(
      API_URL +
        "?by_country=" +
        req.params.country +
        "&by_city=" +
        req.params.city,
    );

    res.render("city-results.ejs", {
      breweries: response.data,
      country: req.params.country,
      city: req.params.city,
      page: "breweries",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// Search results
app.post("/breweries", async (req, res) => {
  const word = req.body.query;

  try {
    const response = await axios(API_URL + "/search?query=" + word);
    const breweries = response.data;

    res.render("search-results.ejs", {
      breweries,
      country: word,
      page: "breweries",
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
});

// About page
app.get("/about", (req, res) => {
  res.render("about.ejs", { page: "about" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
