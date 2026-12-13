# Brewery Finder 

Brewery Finder is a web application that allows users to explore breweries around the world. Users can browse breweries by country, view cities within each country, and discover brewery details such as location, brewery type, and website information.

## Features

- Browse breweries by country
- View the number of breweries available in each city
- Explore breweries in a selected city
- Search breweries by name
- View brewery addresses and details
- Open brewery locations in Google Maps
- Responsive design for desktop and mobile devices

## Built With

- Node.js
- Express.js
- EJS
- Bootstrap 5
- Axios
- Font Awesome
- Open Brewery DB API

## Installation

Clone the repository:

```bash
git clone https://github.com/boat-kofi/Using-public-api.git
```

Navigate to the project folder:

```bash
cd Using-public-api
```

Install all required dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
node index.js
```

Or run the application using Nodemon:

```bash
nodemon index.js
```

If you have a script configured in package.json, you can also run:

```bash
npm run dev
```

## Required Packages

The project relies on the following packages:

```bash
npm install express axios ejs
```

For development:

```bash
npm install --save-dev nodemon
```

## Project Structure

```text
brewery-finder/
│
├── public/
│   ├── css/
│   ├── images/
│
├── views/
│   ├── partials/
│   ├── home.ejs
│   ├── breweries.ejs
│   ├── search-results.ejs
|   ├── city-results.ejs
|   ├── country-results.ejs
│   ├── about.ejs
│   └── footer.ejs
│
├── index.js
├── package.json
└── README.md
```

## API

This project uses the Open Brewery DB API to retrieve brewery information.

```text
https://api.openbrewerydb.org
```

## Future Improvements

- Brewery detail pages
- Favorites functionality
- Brewery type filters
- User accounts
- Interactive maps
- Pagination for large result sets

## Author

Built as a full-stack web development project using Express, EJS, Bootstrap, and the Open Brewery DB API.
