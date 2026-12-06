<div align="center">

# 🌍 Country Information Web Application

**Full Stack Node.js and Express REST API and Interactive Client**

*A lightweight full stack web application built with Node.js and Express that serves static frontend pages and exposes a JSON endpoint at `/country` to retrieve and display country details on user request.*

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-REST_API-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Frontend-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Joseph_Akram-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/josephakram)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

[Overview](#-overview) · [Key Features](#-key-features) · [System Architecture](#-system-architecture) · [API Reference](#-api-reference) · [How to Run](#-how-to-run) · [Project Structure](#-project-structure) · [Built With](#-built-with) · [Roadmap](#-roadmap) · [Contributing](#-contributing) · [License](#-license) · [LinkedIn](https://www.linkedin.com/in/josephakram) · [Author](#-author)

</div>

---

## 📖 Overview

**Country Information Web Application** is a clean modular web application built with **Node.js** and **Express** that separates server side route handling from the client side interface.

Rather than coupling data rendering directly into server templates, the server delivers static files from the `public` folder and exposes a JSON endpoint at `/country` to retrieve and display country details on user request. When triggered from the browser, the client fetches country data from `/country` and updates the page content dynamically.

The project separates the server side route handling from the client side interface across core components:
- **Server Side (`server.js`):** Runs an Express server on port `3000`, serves static files from the `public` folder, and responds to requests on `/country` with structured country data.
- **Client Side (`public/index.html` and `public/script.js`):** Provides the interface button and result container, requests data from `/country` when the button is clicked, and updates the page content dynamically.

---

## ✨ Key Features

### ⚙️ Core Application Capabilities
- **Separated Server and Client Layers:** Keeps server side Express route handling distinct from the client side frontend interface.
- **On Demand Data Fetching:** Requests data from `/country` when the user clicks the button and updates the page content dynamically without full page reloads.
- **Structured Country Endpoint (`GET /country`):** Returns JSON data containing the country name, capital, population, and currency.
- **Clean Version Control:** Excludes `node_modules` and environment files through `.gitignore`.

### 🛠️ Component Breakdown
| Component | Role and Responsibility |
| :--- | :--- |
| **`server.js`** | Express server setup on port `3000`, static `public` folder configuration, and the `/country` endpoint. |
| **`public/index.html`** | Main page containing the action button (**Get Country Information**) and display area. |
| **`public/script.js`** | Browser script that fetches country data from `/country` and renders it inside the page. |
| **`package.json`** | Project metadata and required packages such as Express. |

---

## 🏗️ System Architecture

```text
┌─────────────────────────┐     ┌──────────────────────────────┐     ┌────────────────────────────────┐
│  User Clicks Button     │ ──▶ │  public/script.js            │ ──▶ │  Express Server (Port 3000)    │
│  (public/index.html)    │     │  Requests /country Data      │     │  server.js Route Handler       │
└─────────────────────────┘     └──────────────────────────────┘     └───────────────┬────────────────┘
                                                                                     │
┌─────────────────────────┐     ┌──────────────────────────────┐                     ▼
│  Dynamic Page Update    │ ◀── │  Country JSON Received       │ ◀── ┌────────────────────────────────┐
│  (Details Rendered)     │     │  (Name, Capital, Pop, Curr)  │     │  200 OK JSON Response          │
└─────────────────────────┘     └──────────────────────────────┘     └────────────────────────────────┘
```

---

## 📡 API Reference

### Retrieve Country Details

```http
GET /country
```

Returns JSON data containing the country name, capital, population, and currency.

| Parameter | Type | Description |
| :--- | :--- | :--- |
| *None* | `N/A` | Endpoint takes no query or path parameters in the current version. |

**Example Response (`200 OK`):**

```json
{
  "name": "Egypt",
  "capital": "Cairo",
  "population": "114,500,000",
  "currency": "Egyptian Pound (EGP)"
}
```

---

## 🚀 How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (`v18+` recommended)
- `npm` (included with Node.js)

### 1. Clone the Repository
```bash
git clone https://github.com/joseph-akram/country-info-app.git
cd country-info-app
```

### 2. Install Project Packages
```bash
npm install
```

### 3. Start the Server
```bash
node server.js
```

### 4. View in Browser
1. Open `http://localhost:3000` in your browser.
2. Select **Get Country Information** to view the returned data.

---

## 📂 Project Structure

```text
country-info-app/
├── public/
│   ├── index.html              # Main page containing the action button and display area
│   └── script.js               # Browser script that fetches country data and renders it inside the page
├── .gitignore                  # Specifies files and folders excluded from version control (node_modules, env files)
├── LICENSE                     # MIT License
├── package.json                # Project metadata and required packages such as Express
├── README.md                   # Project documentation
└── server.js                   # Express server setup, static folder configuration, and /country endpoint
```

---

## 🛠️ Built With

- **[Node.js](https://nodejs.org/)** — JavaScript runtime environment for running the Express application.
- **[Express.js](https://expressjs.com/)** — Web framework for static file serving and the `/country` endpoint.
- **[HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)** — Frontend page structure with the action button and display area.
- **[JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)** — Browser script fetching `/country` data and updating page content dynamically.

---

## 🗺️ Roadmap

- Support multiple countries through dynamic route parameters.
- Add clear error messages for failed requests or server issues.
- Move configuration values such as the port number into environment variables.

---

## 🤝 Contributing

Contributions, issues, and improvements are welcome!
1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/dynamic-country-routes`).
3. Commit your changes (`git commit -m "Support multiple countries via route parameters"`).
4. Push to the branch (`git push origin feature/dynamic-country-routes`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for full terms.

---

## 👤 Author

**Joseph Akram**
- **GitHub:** [@joseph-akram](https://github.com/joseph-akram)
- **LinkedIn:** [linkedin.com/in/josephakram](https://www.linkedin.com/in/josephakram)

If this project sparked an idea, helped your workflow, or caught your eye, drop a ⭐ on the repo and hit **Follow** for more builds in full stack development and AI engineering.
