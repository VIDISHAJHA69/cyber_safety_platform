// Sakhi AI - 2.0 Core Logic
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const messagesContainer = document.getElementById('chat-messages');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const quickReplyContainer = document.getElementById('quick-replies');

    let currentMode = 'emotional'; // 'emotional' | 'legal'

    // --- KNOWLEDGE BASE ---
    const emotionalIntents = [
        {
            keywords: ['scared', 'afraid', 'panic', 'help', 'terrified', 'anxious'],
            response: "I hear you, and I want you to know you are safe here. Take a deep breath. You are not alone in this. 🛡️ Can you tell me a little more about what's making you feel this way?"
        },
        {
            keywords: ['sad', 'depressed', 'crying', 'low', 'hurt'],
            response: "I'm so sorry you're going through this. It takes a lot of strength to speak up. ❤️ I am here to listen. Do you want to talk about what happened?"
        },
        {
            keywords: ['suicide', 'kill myself', 'die', 'end it'],
            response: "⚠️ I care about you, and your life matters. Please, reach out to a human who can help immediately. \n\n📞 **Call 988 or 112** now.\n\nYou are not alone.",
            isCritical: true
        }
    ];

    const legalIntents = [
        {
            keywords: ['stalking', 'following', 'watching', 'peecha', 'stalk'],
            response: "Under **Section 354D of the IPC**, cyber stalking is a punishable offense. ⚖️\n\n**Actionable Steps:**\n1. Do not engage or reply.\n2. Take screenshots of all interactions.\n3. Use the 'Report Incident' feature here to generate a legal log."
        },
        {
            keywords: ['photos', 'images', 'nudes', 'leaked', 'morph', 'tasveer', 'video', 'ganda'],
            response: "**Section 66E (IT Act)** and **Section 354C (IPC)** protect you against privacy violation and voyeurism. 📸\n\n**Immediate Advice:**\n- Do not delete the messages (they are evidence).\n- We can help you file a takedown request immediately."
        },
        {
            keywords: ['blackmail', 'money', 'threat', 'paisa', 'dhamki'],
            response: "This sounds like cyber extortion (**Section 384 IPC**). 🛑\n\n- **NEVER pay the ransom.** It rarely stops the harassment.\n- Secure your accounts immediately.\n- Shall I guide you to the reporting wizard?"
        }
    ];

    // --- EVENT LISTENERS ---

    // Mode Switcher
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.getAttribute('data-mode');

            // System Message
            addMessage(`Switched to **${currentMode === 'emotional' ? 'Emotional Support' : 'Legal Aid'}** mode.`, 'bot');
        });
    });

    // Send Message
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Quick Replies
    quickReplyContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-reply-btn')) {
            const text = e.target.innerText;
            chatInput.value = text;
            sendMessage();
        }
    });

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        // 1. User Message
        addMessage(text, 'user');
        chatInput.value = '';

        // 2. Typing Indicator
        showTypingIndicator();

        // 3. AI Processing
        setTimeout(() => {
            const response = generateResponse(text);
            removeTypingIndicator();
            addMessage(response, 'bot');
        }, 1500);
    }

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        msgDiv.style.display = 'flex';
        msgDiv.style.gap = '1rem';
        msgDiv.style.maxWidth = '80%';

        if (sender === 'bot') {
            msgDiv.innerHTML = `
                <div style="width: 35px; height: 35px; border-radius: 50%; background: ${currentMode === 'legal' ? '#5856D6' : 'rgba(255,255,255,0.1)'}; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${currentMode === 'legal' ? '⚖️' : '🤖'}</div>
                <div class="message-content" style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 0 16px 16px 16px; border: 1px solid rgba(255,255,255,0.1);">
                    <p style="margin: 0; line-height: 1.5;">${parseMarkdown(text)}</p>
                </div>
            `;
        } else {
            msgDiv.innerHTML = `
                <div class="message-content" style="background: #5856D6; color: white; padding: 1rem; border-radius: 16px 16px 0 16px; box-shadow: 0 4px 15px rgba(88, 86, 214, 0.3);">
                    <p style="margin: 0; line-height: 1.5;">${text}</p>
                </div>
            `;
        }

        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function generateResponse(input) {
        const lowerInput = input.toLowerCase();
        let intents = currentMode === 'emotional' ? emotionalIntents : legalIntents;

        // Critical overrides (always check suicide/harm)
        const critical = emotionalIntents.find(i => i.isCritical && i.keywords.some(k => lowerInput.includes(k)));
        if (critical) return critical.response;

        // Check Match
        const match = intents.find(intent => intent.keywords.some(k => lowerInput.includes(k)));

        if (match) {
            return match.response;
        }

        // Fallback
        if (currentMode === 'emotional') {
            return "I'm listening. Tell me more about how that makes you feel. ❤️";
        } else {
            return "I can help you with specific laws. Try asking about 'stalking', 'photos', or 'blackmail'.";
        }
    }

    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const div = document.createElement('div');
        div.id = 'typing-indicator';
        div.className = 'message bot-message';
        div.innerHTML = `
            <div style="width: 35px; height: 35px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center;">⏳</div>
            <div style="padding: 1rem; color: #aaa; font-style: italic;">Sakhi is typing...</div>
        `;
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    function parseMarkdown(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\n/g, '<br>'); // Newlines
    }
});
