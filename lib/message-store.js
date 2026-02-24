const messages = [
  {
    id: "1",
    name: "System",
    content: "Backend is running.",
    createdAt: new Date().toISOString()
  }
];

export function listMessages() {
  return [...messages].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addMessage(name, content) {
  const entry = {
    id: String(Date.now()),
    name,
    content,
    createdAt: new Date().toISOString()
  };

  messages.push(entry);
  return entry;
}
