// app/api/jdFeedback/route.ts
import { NextRequest, NextResponse } from 'next/server';

const API_URL = "https://api-ghz-demo-v2.azurewebsites.net/api/v2/ai/chat";
const API_KEY = process.env.GUHUZA_AI_KEY;

export async function POST(req: NextRequest) {
  const { jdText } = await req.json();

  if (!jdText || jdText.trim() === "") {
    return NextResponse.json({ success: false, error: "No JD text provided" }, { status: 400 });
  }

  try {
    const aiRes = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY!,
      },
      body: JSON.stringify({
        message: jdText,
        temperature: 0.3,
        maxTokens: 800,
        systemPrompt: `You are a job description optimization expert. Analyze the provided job description and respond with valid JSON:
{
  "total_score": "out of 10",
  "strengths": ["List 3 strengths"],
  "weaknesses": ["List 3 weaknesses"],
  "suggested_improvements": ["3 ways to improve"],
  "required_changes": ["Mandatory edits for clarity or compliance"]
}`
      })
    });

    const rawText = await aiRes.text();
    let jsonFromAI: any;

    try {
      jsonFromAI = JSON.parse(rawText);
    } catch (err) {
      console.error("⚠️ AI returned non-JSON text:", rawText);
      return NextResponse.json({
        success: false,
        error: "AI response was not valid JSON.",
        raw: rawText,
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      feedback: rawText, // we still return the raw text for frontend to parse
    });

  } catch (err: any) {
    console.error("🔥 JD Feedback API Error:", err.message);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
