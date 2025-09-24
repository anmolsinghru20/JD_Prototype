import { NextResponse } from "next/server";

const API_URL = "https://api-ghz-demo-v2.azurewebsites.net/api/v2/ai/chat";
const API_KEY = process.env.GUHUZA_AI_KEY;

export async function POST(req: Request) {
  try {
    const { role, customInput } = await req.json();

    const prompt = `Generate a professional, bias-free, and well-structured job description for a ${role}.
Follow this structure and ensure clarity, compliance, and impact:

1. **Job Title**: Use a clear, standardized title. Avoid internal terms like "L5" or "2.0".
2. **Role Summary**: 2–4 concise sentences describing the purpose, scope, and outcomes of the role.
3. **Key Responsibilities**: 6–10 bullet points, each action-oriented, measurable, and focused on impact.
4. **Required Qualifications**: Clearly list must-have skills/tools. Avoid vague statements.
5. **Preferred Qualifications**: List nice-to-have skills or experiences if any.
6. **Working Conditions**: Clarify location, hybrid/remote/onsite, working hours, and travel expectations.
7. **Benefits & Perks**: Include salary range (if allowed), unique perks, or standard benefits.
8. **Company Culture & Values**: Authentic and concise values or team characteristics.
9. **Bias & Compliance**: Avoid exclusionary language (e.g., don't say "young team", say "collaborative environment").

Additional employer notes: ${customInput}

Output the job description in clear Markdown format with section headings. Avoid fluff.`;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY!,
      },
      body: JSON.stringify({
        message: prompt,
        temperature: 0.7,
        maxTokens: 1000,
      }),
    });

    const data = await res.json();
    console.log("🔎 JD Generation Response:", JSON.stringify(data, null, 2));

    return NextResponse.json({
      jd:
        data?.message ||
        data?.choices?.[0]?.message?.content ||
        JSON.stringify(data),
    });
  } catch (error) {
    console.error("JD Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate job description" },
      { status: 500 }
    );
  }
}
