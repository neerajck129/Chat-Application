function getMessages() {
    return JSON.parse(localStorage.getItem("chatMessages")) || [];
}
function saveMessages(messages) {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
}

function handleLogin(event, user) {
    event.preventDefault();
    document.getElementById(`loginCard${user}`).style.display = "none";
    document.getElementById(`chatCard${user}`).style.display = "block";
    loadMessages(user);
}

function sendMessage(user) {
    const input = document.getElementById(`input${user}`);
    if (!input.value.trim()) return;

    const messages = getMessages();
    messages.push({
        sender: `Person${user}`,
        text: input.value,
        time: Date.now()   
    });
    saveMessages(messages);

    input.value = "";
    loadMessages(user);
}

function clearChat(user) {
    localStorage.setItem(`lastClear${user}`, Date.now()); 
    loadMessages(user);
}

function loadMessages(user) {
    const messageBox = document.getElementById(`message${user}`);
    messageBox.innerHTML = "";

    const messages = getMessages();
    const lastClear = Number(localStorage.getItem(`lastClear${user}`)) || 0; 

    messages.forEach(msg => {
        if (msg.time > lastClear) {   
            const msgDiv = document.createElement("div");

            if (msg.sender === `Person${user}`) {
                msgDiv.className = "message-sent";     
            } else {
                msgDiv.className = "message-received";   
            }

            msgDiv.textContent = `${msg.sender}: ${msg.text}`;
            messageBox.appendChild(msgDiv);
        }
    });

    messageBox.scrollTop = messageBox.scrollHeight;
}


const input1 = document.getElementById("input1");
if (input1) {
  input1.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage(1);
    }
  });
}

const input2 = document.getElementById("input2");
if (input2) {
  input2.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage(2);
    }
  });
}



window.addEventListener("storage", () => {
    if (document.getElementById("chatCard1")?.style.display === "block") {
        loadMessages(1);
    }
    if (document.getElementById("chatCard2")?.style.display === "block") {
        loadMessages(2);
    }
});
