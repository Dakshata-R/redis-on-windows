const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static(__dirname));

// API to send notification
app.post("/like/:username", (req, res) => {
  const username = req.params.username;
  const message = `${username} liked your post!`;
  io.emit("notification", message); // send to all connected clients
  res.send(`Notification sent: ${message}`);
});

// Socket.io connection
io.on("connection", () => {
  console.log("A user connected");
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
