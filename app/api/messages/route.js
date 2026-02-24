import { NextResponse } from "next/server";
import { addMessage, listMessages } from "../../../lib/message-store";

export function GET() {
  return NextResponse.json({ messages: listMessages() });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const content =
    typeof body.content === "string" ? body.content.trim() : "";

  if (!name || !content) {
    return NextResponse.json(
      { error: "Both name and content are required." },
      { status: 400 }
    );
  }

  if (name.length > 80 || content.length > 500) {
    return NextResponse.json(
      { error: "Name or content is too long." },
      { status: 400 }
    );
  }

  const message = addMessage(name, content);

  return NextResponse.json({ message }, { status: 201 });
}
