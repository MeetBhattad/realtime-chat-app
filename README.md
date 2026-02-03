💬 Realtime Chat Bot

A real-time web chat application that allows multiple users to communicate instantly using WebSockets (Socket.io). Messages are delivered live without refreshing the page.

🚀 Features

⚡ Real-time messaging

👥 Multiple users can join

🟢 Shows when a user connects

🔴 Shows when a user disconnects

💻 Simple and clean UI

🌐 Works locally and can be deployed online

🛠 Tech Stack
Technology	Purpose
Node.js	Backend runtime
Express.js	Server framework
Socket.io	Real-time communication
HTML	Structure
CSS	Styling
JavaScript	Frontend logic
📂 Project Structure
realtime-chatbot/
│
├── server.js          # Backend server
├── package.json       # Dependencies
├── public/
│   ├── index.html     # Chat UI
│   ├── style.css      # Styles
│   └── script.js      # Frontend socket logic

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/YOUR-USERNAME/realtime-chatbot.git
cd realtime-chatbot

2️⃣ Install dependencies
npm install

3️⃣ Start the server
node server.js


Server runs on:

http://localhost:3000


Open this link in multiple tabs or devices to test real-time chat.

🧠 How It Works

User opens the chat page

Browser connects to server using Socket.io

When a message is sent:

It goes to the server

Server broadcasts it to all users

Everyone sees the message instantly

📡 Events Used
Event	Description
connection	When user joins
chat message	When message is sent
disconnect	When user leaves
🌍 Deployment

You can deploy using:

Render

Railway

Vercel (frontend) + Render (backend)

Make sure to replace:

io("http://localhost:3000")


with your deployed backend URL.

🎯 Future Improvements

Username system

Private rooms

Emojis

Message timestamps

Database storage

👨‍💻 Author

Built as part of a Web Development learning project.
