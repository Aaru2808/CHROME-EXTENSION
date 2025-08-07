Chrome Productivity Tracker Extension
This is a simple and useful Chrome extension that tracks how much time you spend on different websites and shows a clean weekly productivity report. It groups websites into categories like productive, unproductive, and neutral, and gives you visual insights to help manage your focus.

What This Tool Can Do:
1. Tracks time you spend on each website while browsing

2. Categorizes sites like YouTube, LeetCode, Instagram as productive or not

3. Stores your activity in a local database and syncs it with a backend

4. Displays a weekly report with a pie chart and grouped site stats

5. Gives you a quick and clear view of where your time went

Project Structure
Here's how the project is organized:
productivity-tracker/
├── backend/        → Node.js + Express server (MongoDB)
├── extension/      → Chrome Extension UI, popup, dashboard, scripts
├── .gitignore
├── README.md       → You're reading it!

How to Use the Extension

1. Open Chrome and go to chrome://extensions/

2. Turn on Developer mode (top-right)

3. Click Load unpacked

4. Choose the extension/ folder inside this project

5. The extension icon will appear in your toolbar

6. Start browsing, and it’ll silently track your activity!


Backend Setup (Optional for Full Analytics)
To store data in MongoDB and generate reports:

Requirements:
1. Node.js

2. MongoDB

Run the server:

cd backend
npm install
node index.js

Server runs on: http://localhost:5000

Time is sent via: POST /api/time

Weekly report fetched via: GET /api/report/weekly

Technologies Used

   Frontend (Extension): HTML, JavaScript, Chart.js, Chrome Extension APIs

   Backend: Node.js, Express, MongoDB

   Storage: Chrome local storage + MongoDB database

Want to Contribute?
Got ideas to improve the time tracking logic, UI, or add custom productivity goals? Contributions are welcome — feel free to fork the project or open an issue!

  





