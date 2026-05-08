import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const promptMessage = body.message || '';
    const currentTrip = body.currentTrip;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'Missing Gemini API Key' }, { status: 500 });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const model = 'gemini-2.5-flash';

    const contents = [
      {
        role: 'user',
        parts: [
          {
            text: `You are the ultimate travel architecture AI ("Codex for Travel").
You are conversing with the user about their current travel plan.
You have three capabilities:
1. Answer questions about the current plan.
2. Add, modify, or completely rebuild the travel plan.
3. Remove or delete specific places from the plan.

Current Trip JSON:
${JSON.stringify(currentTrip)}

User Request: "${promptMessage}"

Instructions:
1. If the user asks a question (e.g., "What is the weather?"), provide a "conversationalResponse" and leave "diffSummary" empty and "updatedTrip" as null.
2. If the user asks to delete a place, remove it from the "stops" array, adjust the timings, and return the modified "updatedTrip". Add a diff to "diffSummary".
3. If the user asks for a complete overhaul (e.g., "Change the plan to Mauritius"), completely rebuild the JSON for the new destination and return it.
4. If the user asks to add something (e.g., "Add a cigar lounge"), insert it logically and update timings/costs.
5. The "updatedTrip" MUST perfectly match the original Trip schema if changes are made.

Output ONLY a valid JSON object matching this structure:
{
  "conversationalResponse": "Your intelligent, friendly response to the user.",
  "diffSummary": [
    { "field": "What changed (e.g., Day 1)", "from": "Old state", "to": "New state", "reason": "Why you did it" }
  ],
  "updatedTrip": { ... } // OR null if no changes were made
}

Do not include any markdown formatting like \`\`\`json. Return raw JSON.`,
          },
        ],
      },
    ];

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        responseMimeType: 'application/json',
      }
    });

    let text = response.text || '{}';
    
    // Clean potential markdown blocks just in case
    text = text.trim();
    if (text.startsWith('```json')) text = text.substring(7);
    if (text.startsWith('```')) text = text.substring(3);
    if (text.endsWith('```')) text = text.substring(0, text.length - 3);
    text = text.trim();

    let result = null;
    try {
      result = JSON.parse(text);
      // Validate structure if changes were made
      if (result.diffSummary && result.diffSummary.length > 0) {
        if (!result.updatedTrip || !result.updatedTrip.days) {
           throw new Error("Missing updatedTrip structure despite having diffs");
        }
      }
    } catch (e) {
      console.error("Failed to parse Gemini patch response:", text, e);
      return NextResponse.json({ error: 'Failed to process patch - Invalid JSON returned by AI' }, { status: 500 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Agent error:", error);
    return NextResponse.json(
      { error: 'Failed to process assistant request' },
      { status: 500 }
    );
  }
}
