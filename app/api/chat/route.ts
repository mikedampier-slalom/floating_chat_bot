import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { query } from "@/lib/snowflake";
import { randomUUID } from "crypto";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface ChatRow {
  ROLE: string;
  CONTENT: string;
}

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json();

    if (!message || !sessionId) {
      return NextResponse.json({ error: "message and sessionId required" }, { status: 400 });
    }

    const history = await query<ChatRow>(
      `SELECT ROLE, CONTENT FROM DAMPIERMIKE.PUBLIC.CHAT_MESSAGES
       WHERE SESSION_ID = :1
       ORDER BY CREATED_AT ASC`,
      [sessionId]
    );

    const messages: OpenAI.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content:
          "You are a helpful assistant embedded in a website chatbot. " +
          "You have access to the full conversation history for this session, " +
          "so the user can ask you about previous questions they asked. " +
          "Be concise and friendly.",
      },
      ...history.map((row) => ({
        role: row.ROLE as "user" | "assistant",
        content: row.CONTENT,
      })),
      { role: "user", content: message },
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: 1024,
    });

    const reply = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";

    const userMsgId = randomUUID();
    const botMsgId = randomUUID();

    await query(
      `INSERT INTO DAMPIERMIKE.PUBLIC.CHAT_MESSAGES (ID, SESSION_ID, ROLE, CONTENT)
       VALUES (:1, :2, 'user', :3)`,
      [userMsgId, sessionId, message]
    );

    await query(
      `INSERT INTO DAMPIERMIKE.PUBLIC.CHAT_MESSAGES (ID, SESSION_ID, ROLE, CONTENT)
       VALUES (:1, :2, 'assistant', :3)`,
      [botMsgId, sessionId, reply]
    );

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Failed to process chat" }, { status: 500 });
  }
}
