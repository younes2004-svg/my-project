// Chat functionality
class ChatUI {
  constructor() {
    this.input = document.getElementById("userInput");
    this.chatArea = document.getElementById("chatArea");
    this.sendButton = document.querySelector(".input-row button");
    this.setupEventListeners();
    this.checkConnection();
  }

  setupEventListeners() {
    // Enter key handler
    this.input.addEventListener("keypress", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        this.sendMessage();
      }
    });

    // Send button handler
    this.sendButton.addEventListener("click", () => this.sendMessage());

    // Auto-resize input
    this.input.addEventListener("input", () => this.resizeInput());
  }

  async checkConnection() {
    try {
      const response = await fetch('/api/health');
      const data = await response.json();
      if (data.status !== 'OK') {
        this.appendMessage('عذراً، هناك مشكلة في الاتصال بالخادم. يرجى المحاولة لاحقاً.', false, true);
      }
    } catch (error) {
      this.appendMessage('عذراً، لا يمكن الاتصال بالخادم.', false, true);
    }
  }

  resizeInput() {
    this.input.style.height = 'auto';
    this.input.style.height = this.input.scrollHeight + 'px';
  }

  appendMessage(text, isUser = false, isError = false) {
    const messageEl = document.createElement("div");
    messageEl.className = `message ${isUser ? "user-message" : "bot-message"} ${isError ? "error" : ""}`;
    
    const content = document.createElement("p");
    content.textContent = `${isUser ? "🧑‍💻" : "🤖 Youni"}: ${text}`;
    
    const time = document.createElement("span");
    time.className = "message-time";
    time.textContent = new Date().toLocaleTimeString('ar-SA');
    
    messageEl.appendChild(content);
    messageEl.appendChild(time);
    
    this.chatArea.appendChild(messageEl);
    this.scrollToBottom();
    return messageEl;
  }

  scrollToBottom() {
    this.chatArea.scrollTop = this.chatArea.scrollHeight;
  }

  setLoading(enabled) {
    this.sendButton.disabled = enabled;
    this.input.disabled = enabled;
    if (enabled) {
      this.sendButton.textContent = "...";
    } else {
      this.sendButton.textContent = "إرسال";
    }
  }

  async sendMessage() {
    const message = this.input.value.trim();
    if (!message) return;

    // Clear input and disable
    this.input.value = "";
    this.resizeInput();
    this.setLoading(true);

    // Add user message
    this.appendMessage(message, true);

    // Add loading message
    const loadingMsg = this.appendMessage("تحليل جاري...");

    try {
      const response = await fetch('/api/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message })
      });

      if (!response.ok) {
        throw new Error('Error: ' + response.status);
      }
      
      const data = await response.json();
      
      // Replace loading message with actual response
      loadingMsg.querySelector('p').textContent = '🤖 Youni: ' + data.message;
      
    } catch (error) {
      console.error('Error:', error);
      loadingMsg.classList.add('error');
      loadingMsg.querySelector('p').textContent = 
        '🤖 Youni: عذراً، حدث خطأ. يرجى المحاولة مرة أخرى.';
    } finally {
      this.setLoading(false);
      this.input.focus();
    }
  }
}

// Initialize chat when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const chat = new ChatUI();
});
