# Country Information Web Application

A web application built with Node.js and Express that serves static frontend pages and provides a JSON endpoint at `/country` to retrieve and display country details on user request.

## Overview

The project separates the server side route handling from the client side interface:

* **Server Side (`server.js`):** Runs an Express server on port `3000`, serves static files from the `public` folder, and responds to requests on `/country` with structured country data.
* **Client Side (`public/index.html` and `public/script.js`):** Provides the interface button and result container, requests data from `/country` when the button is clicked, and updates the page content dynamically.

## Project Structure

* `server.js`: Express server setup, static folder configuration, and the `/country` endpoint.
* `public/index.html`: Main page containing the action button and display area.
* `public/script.js`: Browser script that fetches country data and renders it inside the page.
* `package.json`: Project metadata and required packages such as Express.
* `.gitignore`: Specifies files and folders excluded from version control, including `node_modules` and environment files.

## Endpoint Summary

* `GET /country`: Returns JSON data containing the country name, capital, population, and currency.

## Getting Started

1. Install project packages using `npm install`.
2. Start the server using `node server.js`.
3. Open `http://localhost:3000` in your browser and select **Get Country Information** to view the returned data.

## Planned Improvements

* Support multiple countries through dynamic route parameters.
* Add clear error messages for failed requests or server issues.
* Move configuration values such as the port number into environment variables.

## Author

Joseph Akram (`joseph-akram`)
