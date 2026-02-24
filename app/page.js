"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [health, setHealth] = useState("checking...");
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function loadMessages() {
    const res = await fetch("/api/messages", { cache: "no-store" });
    const data = await res.json();
    setMessages(data.messages || []);
  }

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [healthRes] = await Promise.all([fetch("/api/health"), loadMessages()]);

        if (healthRes.ok) {
          const data = await healthRes.json();
          setHealth(data.status);
        } else {
          setHealth("error");
        }
      } catch {
        setHealth("offline");
      }
    }

    loadInitialData();
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, content })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to submit message.");
        return;
      }

      setName("");
      setContent("");
      await loadMessages();
    } catch {
      setError("Failed to connect to backend.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container">
      <h1>Simple Next.js Site + Backend</h1>
      <p className="status">
        API status: <strong>{health}</strong>
      </p>

      <form className="form" onSubmit={onSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={80}
          required
        />

        <label htmlFor="content">Message</label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          maxLength={500}
          rows={4}
          required
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Send Message"}
        </button>

        {error ? <p className="error">{error}</p> : null}
      </form>

      <section className="messages">
        <h2>Messages</h2>
        {messages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          <ul>
            {messages.map((message) => (
              <li key={message.id}>
                <p className="message-meta">
                  <strong>{message.name}</strong> at{" "}
                  {new Date(message.createdAt).toLocaleString()}
                </p>
                <p>{message.content}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
