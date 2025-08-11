const chatEl = document.getElementById('chat');
const formEl = document.getElementById('chat-form');
const inputEl = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');

function appendMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.className = `message message--${role}`;

  const bubble = document.createElement('div');
  bubble.className = `bubble bubble--${role}`;
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatEl.appendChild(wrapper);

  chatEl.scrollTop = chatEl.scrollHeight;
  return bubble; // Return bubble for updating (e.g. replace placeholder)
}

async function sendMessage(text) {
  // Render user message
  appendMessage('user', text);

  // Render placeholder AI bubble while waiting
  const aiBubble = appendMessage('ai', 'Thinking...');

  try {
    sendBtn.disabled = true;
    inputEl.disabled = true;

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();

    if (!res.ok) {
      aiBubble.textContent = data.error || 'Something went wrong.';
    } else {
      aiBubble.textContent = data.reply || '';
    }
  } catch (err) {
    aiBubble.textContent = 'Network error. Please try again.';
  } finally {
    sendBtn.disabled = false;
    inputEl.disabled = false;
    inputEl.focus();
  }
}

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = '';
  sendMessage(text);
});