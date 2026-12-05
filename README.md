<div align="center">

# 🌍 Country Information Web Application

**Full Stack Node.js and Express REST API and Interactive Client**

*A lightweight full stack web application built with Node.js and Express that serves a clean frontend interface and exposes a RESTful JSON endpoint at `/country` to retrieve and render structured country details on demand.*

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

**Country Information Web Application** is a clean modular web application built with **Node.js** and **Express** that separates backend API routing from asynchronous client side DOM updates.

Rather than coupling data rendering directly into server templates, the server delivers static frontend assets from `public/` and exposes a dedicated JSON endpoint at `GET /country`. When triggered from the browser, the client fetches structured country metadata via the Fetch API and updates the page dynamically without full page reloads.

It is built around three core components:
- **Backend Server (`server.js`):** Initializes an Express server on port `3000`, configures static asset middleware, and serves JSON payloads from `/country`.
- **Interactive Frontend (`public/index.html`):** Provides the user interface layout, trigger button, and dynamic result container.
- **Client Side Fetch Controller (`public/script.js`):** Handles user click events, dispatches asynchronous HTTP requests to `/country`, and renders returned fields cleanly into the DOM.

---

## ✨ Key Features

### ⚙️ Core Application Capabilities
- **Decoupled Client Server Architecture:** Separates static UI delivery from RESTful JSON data endpoints for cleaner maintainability and scalability.
- **Asynchronous Fetch Integration:** Uses the native browser Fetch API in `public/script.js` to request and display country details smoothly without reloading the page.
- **Dedicated JSON Endpoint (`GET /country`):** Returns structured country attributes including name, capital city, population, and local currency.
- **Zero Bloat Lightweight Stack:** Relies purely on Node.js, Express, and standard web APIs for fast startup and minimal dependency overhead.

### 🛠️ Component Breakdown
| Component | Role and Responsibility |
| :--- | :--- |
| **`server.js`** | Configures Express middleware (`express.static`), binds port `3000`, and defines the `GET /country` route handler. |
| **`public/index.html`** | Houses the main user interface, **Get Country Information** action trigger, and output display container. |
| **`public/script.js`** | Listens for button interactions, queries `/country`, parses the JSON payload, and injects formatted details into the page. |
| **`package.json`** | Tracks project metadata, entry point configuration, and the Express framework dependency. |

---

## 🏗️ System Architecture

```text
┌─────────────────────────┐     ┌──────────────────────────────┐     ┌────────────────────────────────┐
│  User Clicks Button     │ ──▶ │  public/script.js            │ ──▶ │  Express Server (Port 3000)    │
│  (public/index.html)    │     │  Async GET /country Request  │     │  server.js Route Handler       │
└─────────────────────────┘     └──────────────────────────────┘     └───────────────┬────────────────┘
                                                                                     │
┌─────────────────────────┐     ┌──────────────────────────────┐                     ▼
│  Dynamic DOM Update     │ ◀── │  JSON Payload Parsed         │ ◀── ┌────────────────────────────────┐
│  (Country Card Rendered)│     │  (Name, Capital, Pop, Curr)  │     │  200 OK JSON Response          │
└─────────────────────────┘     └──────────────────────────────┘     └────────────────────────────────┘
