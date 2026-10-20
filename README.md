Currency Compass

Currency Compass is a web application that converts amounts between supported currencies using the API Ninjas currency conversion API.


Features:

Convert amounts between USD, EUR, GBP, and CAD.
Retrieve conversion results through a backend API endpoint.
Validate user input before requesting a conversion.
Display conversion results and error messages.
Keep the API key on the server instead of exposing it in browser-side JavaScript.


Technologies Used:

HTML
CSS
JavaScript
Node.js
Express
dotenv
API Ninjas Currency Conversion API
Git

Prerequisites:

Install the following before running the application:
Node.js and npm
An API Ninjas account and API key
Git (for version control)

Installation and Setup:
Clone or copy the project repository to your computer.
Open a terminal in the project directory.
Install the dependencies:
npm install

Create a .env file in the project root directory.
Add your API key and port to .env:
API_NINJAS_KEY=your_actual_api_key_here
PORT=3000

Replace the placeholder with your own API Ninjas key. Never commit the real .env file or expose the key in frontend JavaScript.

Start the server:
npm start

Open the application in your browser:
http://localhost:3000

API Configuration

The backend reads the API key from the environment using dotenv and makes requests to API Ninjas. The browser communicates with the local backend endpoint instead of sending the API key directly to the external API.

The .env file is excluded from Git using .gitignore. The .env.example file provides a template without a real secret.

Project Structure

currencyConverter/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── .env.
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
├── AI_LOG.md
└── REFLECTION.md





Security

Did not place API keys in public/script.js, public/index.html, screenshots, documentation, or Git commits.

Version Control

Git was used to track the development of the application through separate commits representing the initial interface, backend/API integration, and final improvements and documentation.

