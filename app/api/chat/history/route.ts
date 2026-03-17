import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/snowflake";

interface ChatRow {
  ID: string;
  ROLE: string;
  CONTENT: string;
  CREATED_AT: string;
}

export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json({ error: "sessionId required" }, { status: 400 });
    }

    const rows = await query<ChatRow>(
      `SELECT ID, ROLE, CONTENT, CREATED_AT
       FROM DAMPIERMIKE.PUBLIC.CHAT_MESSAGES
       WHERE SESSION_ID = :1
       ORDER BY CREATED_AT ASC`,
      [sessionId]
    );

    return NextResponse.json({ messages: rows });
  } catch (error: unknown) {
    const e = error as { message?: string };
    console.error("History API error:", e.message);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}
