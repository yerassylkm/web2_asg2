# Personal & Country Insight Dashboard (Assignment 2)

This application is a web-based service that generates a random user profile, analyzes their country of residence, provides real-time currency exchange rates, and fetches the latest news from that specific country.

The project was developed as part of a Node.js assignment focusing on server-side API integration.

## 📋 Features
- **Random User API**: Generates a random profile (Name, Age, Photo, Date of Birth, Address).
- **REST Countries API**: Retrieves country-specific data (Capital, Languages, Flag) based on the user's location.
- **ExchangeRate-API**: Provides currency conversion rates for the country's currency relative to USD and KZT.
- **News API**: Fetches the top 5 news articles related to the country in English.

## 🛠 Technologies
- **Backend**: Node.js, Express.js
- **Libraries**: Axios (HTTP requests), Dotenv (Security/Environment variables).
- **Frontend**: HTML5, CSS3 (Flexbox/Grid), JavaScript (Fetch API).

## 🚀 Installation and Setup

1. **Clone the project or extract the archive:**
   cd api

2. **Install dependencies:**
   npm install


3. **Configure API Keys:**
Create a file named `.env` in the root directory and add your credentials:
EXCHANGE_RATE_KEY=your_key_here
NEWS_API_KEY=your_key_here
PORT=3000


4. **Run the server:**
node server.js

5. **Access the application:**
Open `http://localhost:3000` in your web browser.

## 📁 Project Structure

* `server.js` — The core logic of the application, handling all server-side API requests.
* `public/` — Contains static frontend files.
* `index.html` — The main page structure.
* `style.css` — Modern, responsive styles (Mobile & Desktop).
* `script.js` — Handles button interaction and data rendering.


* `.env` — Secure storage for sensitive API keys.
* `package.json` — List of project dependencies and metadata.

## 💡 Key Design Decisions (Defense)

1. **Security (Server-side API)**: All API requests are executed on the server side. This hides sensitive API keys from the client-side, preventing key exposure in the browser's developer tools.
2. **UI/UX Design**:
* Utilized **CSS Grid** to create a structured "Dashboard" look.
* Implemented **Responsive Design**: The layout automatically switches to a single-column view on mobile devices for better readability.
* Added hover effects, soft shadows, and card-based layouts for a "visually appealing" modern feel.


3. **Clean Code Practices**:
* Business logic is strictly separated: `server.js` manages data fetching, while `script.js` only handles DOM updates.
* Used `async/await` for asynchronous operations to ensure non-blocking performance and better error handling.
