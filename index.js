import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;
const API_URL = "https://api.openbrewerydb.org/v1/breweries";

app.use(express.static("public"));

// HomePage
app.get("/", (req, res) => {
  res.render("home.ejs");
});

// BreweryPage
app.get("/breweries", async (req, res) => {
  try {
    const response = await axios(API_URL);

    const breweries = response.data;

    const countryCounts = {};

    breweries.forEach((brewery) => {
      const country = brewery.country;

      if (country) {
        countryCounts[country] = (countryCounts[country] || 0) + 1;
      }
    });

    const countries = Object.keys(countryCounts).map((country) => ({
      name: country,
      count: countryCounts[country],
    }));

    res.render("breweries.ejs", { countries });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
