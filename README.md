React Random User Profile

A React application that fetches and displays data of a random user using the public Random User API.

This project demonstrates fundamental React concepts such as state management, side effects, asynchronous data fetching, and component-based architecture.

🚀 Tech Stack

React (Functional Components)

Vite

Axios

CSS Modules

JavaScript (ES6+)

📂 Project Structure
react-random-user-profile/
│
├── public/
│
├── src/
│ ├── components/
│ │ └── userProfile/
│ │ ├── index.jsx
│ │ └── style.module.css
│ │
│ ├── App.jsx
│ ├── App.css
│ ├── main.jsx
│ └── index.css
│
├── screenshot.png
├── package.json
├── vite.config.js
└── README.md

🌐 API

The application uses the public API:

https://randomuser.me/api/

The API returns a randomly generated user object, which is then processed and stored in the component state.

⚙️ Features

Automatically fetches a random user on initial render
Displays a loading state while data is being fetched

Shows:

User photo
First and last name
Email address
Country

Button to load a new random user
Error handling using try/catch
Clean and modular component structure

🧠 Implementation Details
State Management
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

user stores the fetched user object

loading controls conditional rendering

Data Fetching Logic
const fetchUser = async () => {
setLoading(true);

try {
const response = await axios.get("https://randomuser.me/api/");
setUser(response.data.results[0]);
} catch (error) {
console.error("Error loading data:", error);
} finally {
setLoading(false);
}
};

Uses async/await
Handles errors properly
Ensures loading state resets in finally

useEffect
useEffect(() => {
fetchUser();
}, []);

Runs once when the component mounts.

▶️ Installation & Run

Clone the repository:

git clone https://github.com/your-username/react-random-user-profile.git

Install dependencies:

npm install

Run development server:

npm run dev

Open in browser:
http://localhost:5173

📸 Screenshot

<p align="center"> <img src="./screenshot.png" alt="React Random User Profile Screenshot" width="800"/> </p>
