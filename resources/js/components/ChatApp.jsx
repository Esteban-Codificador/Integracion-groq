import React, { useState, useRef, useEffect } from 'react';

export default function ChatApp() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
        setLoading(true);

        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                    Accept: 'application/json',
                },
                body: JSON.stringify({ message: userMessage }),
            });

            const data = await response.json();

            if (data.error) {
                setMessages((prev) => [
                    ...prev,
                    { role: 'error', content: data.error },
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: 'assistant',
                        content: data.reply,
                        model: data.model,
                        usage: data.usage,
                    },
                ]);
            }
        } catch (err) {
            setMessages((prev) => [
                ...prev,
                { role: 'error', content: 'Error de conexión con el servidor.' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-4 min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-white rounded-t-2xl shadow px-6 py-4 border-b">
                <h1 className="text-2xl font-bold text-gray-800">
                    Chat con IA
                </h1>
                <p className="text-sm text-gray-500">
                    Laravel + React + Groq (Llama 3.3 70B)
                </p>
            </header>

            {/* Messages */}
            <div className="flex-1 bg-white shadow overflow-y-auto p-6 space-y-4" style={{ maxHeight: '60vh' }}>
                {messages.length === 0 && (
                    <div className="text-center text-gray-400 py-20">
                        <p className="text-4xl mb-4">💬</p>
                        <p className="text-lg">Escribe un mensaje para comenzar</p>
                        <p className="text-sm mt-2">Puedes preguntar lo que quieras a Claude</p>
                    </div>
                )}

                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                                msg.role === 'user'
                                    ? 'bg-blue-600 text-white'
                                    : msg.role === 'error'
                                      ? 'bg-red-100 text-red-700 border border-red-300'
                                      : 'bg-gray-100 text-gray-800'
                            }`}
                        >
                            <p className="whitespace-pre-wrap">{msg.content}</p>
                            {msg.usage && (
                                <p className="text-xs mt-2 opacity-60">
                                    Tokens: {msg.usage.input_tokens} entrada / {msg.usage.output_tokens} salida
                                </p>
                            )}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 rounded-2xl px-4 py-3 text-gray-500">
                            <span className="animate-pulse">Pensando...</span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
                onSubmit={sendMessage}
                className="bg-white rounded-b-2xl shadow p-4 border-t flex gap-3"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe tu mensaje..."
                    className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Enviar
                </button>
            </form>
        </div>
    );
}
