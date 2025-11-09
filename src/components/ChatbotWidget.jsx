import { useState } from 'react';

const cannedResponses = [
  'Hi! I am Ease, your passport assistant. How can I help you today?',
  'You can track your application anytime using the tracking ID on the Track page.',
  'Need appointment help? Check new slots under the Application Portal scheduler.',
  'Our support team is available 24×7 at 1800-123-4567.',
];

function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 'msg-1', from: 'bot', text: cannedResponses[0], timestamp: '09:00' },
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = data.get('message');
    if (!message) {
      return;
    }
    const userMessage = {
      id: crypto.randomUUID(),
      from: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    const reply = {
      id: crypto.randomUUID(),
      from: 'bot',
      text: cannedResponses[(messages.length + 1) % cannedResponses.length],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMessage, reply]);
    event.currentTarget.reset();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div className="card w-96 max-w-[calc(100vw-3rem)] shadow-elevated">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-semibold text-brand-700">Ask Ease</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xl leading-none text-slate-400 transition hover:text-slate-600"
            >
              ×
            </button>
          </div>
          <div className="mb-3 flex max-h-72 flex-col gap-2 overflow-y-auto pr-1">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-1 rounded-xl px-3 py-2 ${
                  message.from === 'user'
                    ? 'self-end bg-gradient-to-r from-brand-600 to-sky-400 text-white'
                    : 'self-start bg-slate-100 text-slate-700'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <small
                  className={`text-xs ${
                    message.from === 'user' ? 'text-white/70' : 'text-slate-500'
                  }`}
                >
                  {message.timestamp}
                </small>
              </div>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={handleSubmit}>
            <input
              name="message"
              type="text"
              placeholder="Type your question..."
              className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
            <button className="btn-primary px-4 py-2 text-sm" type="submit">
              Send
            </button>
          </form>
        </div>
      ) : null}
      <button
        className="btn-primary shadow-elevated"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? 'Hide Help' : 'Need help?'}
      </button>
    </div>
  );
}

export default ChatbotWidget;
