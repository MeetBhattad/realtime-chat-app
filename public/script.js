const socket = io();

let joined = false;

function sendMessage() {
  const usernameInput = document.getElementById("username");
  const messageInput = document.getElementById("messageInput");

  if (!joined) {
    const username = usernameInput.value.trim();
    if (username === "") return alert("Enter username");
    socket.emit("join", username);
    joined = true;
    usernameInput.disabled = true;
  }

  const message = messageInput.value.trim();
  if (message === "") return;

  socket.emit("chatMessage", message);
  messageInput.value = "";
}

socket.on("message", (msg) => {
  const div = document.createElement("div");
  div.textContent = msg;
  document.getElementById("messages").appendChild(div);
});
