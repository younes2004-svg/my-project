// Chat functionality
class ChatUI {
  constructor() {
    this.input = document.getElementById("userInput");
    this.chatArea = document.getElementById("chatArea");
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.input.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        this.sendMessage();
      }
    });

    document.querySelector("button").addEventListener("click", () => {
      this.sendMessage();
    });
  }

  appendMessage(text, isUser = false) {
    const messageEl = document.createElement("p");
    messageEl.className = isUser ? "user-message" : "bot-message";
    messageEl.textContent = `${isUser ? "🧑‍💻" : "🤖 Youni"}: ${text}`;
    this.chatArea.appendChild(messageEl);
    this.scrollToBottom();
  }

  scrollToBottom() {
    this.chatArea.scrollTop = this.chatArea.scrollHeight;
  }

  async sendMessage() {
    const message = this.input.value.trim();
    if (!message) return;

    // Add user message
    this.appendMessage(message, true);
    this.input.value = "";

    // Add loading message
    const loadingMessage = "تحليل جاري...";
    this.appendMessage(loadingMessage);

    try {
      const response = await fetch('/api/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message })
      });

      if (!response.ok) throw new Error('Network response was not ok');
      
      const data = await response.json();
      
      // Replace loading message with actual response
      const lastMessage = this.chatArea.lastElementChild;
      lastMessage.textContent = `🤖 Youni: ${data.message}`;
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = "عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.";
      const lastMessage = this.chatArea.lastElementChild;
      lastMessage.textContent = `🤖 Youni: ${errorMessage}`;
    }
  }
}

// Initialize chat
const chat = new ChatUI();
