import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { MOCK_TRIP } from '@/lib/mock-data';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = body.prompt || '';

    if (!process.env.GEMINI_API_KEY) {
      console.warn("No API key, returning mock trip.");
      return NextResponse.json(MOCK_TRIP);
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const model = 'gemini-flash-lite-latest';
    const contents = [
      {
        role: 'user',
        parts: [
          {
            text: `You are an expert travel planner algorithm.
Create a highly detailed, realistic trip itinerary based on this prompt: "${prompt}"
You MUST output ONLY a valid JSON object representing the entire trip.
Do not wrap it in markdown blockquotes like \`\`\`json. Just output the raw JSON object.

The JSON MUST conform to this exact structure:
{
  "id": "unique-id",
  "title": "A catchy title for the trip",
  "destination": "The primary destination city/country",
  "totalBudget": 2000,
  "version": 1,
  "updatedAt": "2026-05-08T00:00:00Z",
  "days": [
    {
      "dayNumber": 1,
      "date": "2026-06-01",
      "weather": { "tempHigh": 28, "tempLow": 22, "condition": "sunny" },
      "totalCost": 150,
      "totalTravelMinutes": 45,
      "routeRationale": "A brief explanation of why these places were grouped today geographically.",
      "stops": [
        {
          "id": "stop-1",
          "name": "Name of the place",
          "category": "attraction", // Must be one of: 'attraction' | 'dining' | 'hotel' | 'transit' | 'leisure'
          "lat": 20.1234, // Must be realistic map coordinates for the place
          "lng": 57.5678,
          "address": "Full physical address",
          "arrivalTime": "10:00",
          "departureTime": "12:00",
          "dwellMinutes": 120,
          "openingHours": "09:00 - 18:00",
          "hoursConfidence": "confirmed", // 'confirmed' | 'estimated' | 'unknown'
          "rating": 4.5,
          "cost": { "amount": 25, "currency": "EUR", "category": "tickets", "breakdown": "Entry fee" },
          "weather": { "temp": 26, "condition": "sunny", "suitability": "excellent" }, // suitability: 'excellent' | 'good' | 'fair' | 'poor'
          "significance": "Why this place matters.",
          "whyItFits": "Why this matches the user's specific prompt.",
          "swapCandidates": [],
          "travelFromPrevious": null // Null for the first stop. Otherwise: { "mode": "drive", "durationMinutes": 15, "distanceKm": 5.2 }
        }
        // Generate at least 3-4 realistic stops per day, in chronological and geographic order.
      ]
    }
  ]
}

Make sure to generate 3 days of travel. Ensure coordinates (lat/lng) are highly accurate for the destination!`,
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

    const text = response.text || '{}';
    let trip = null;
    try {
      trip = JSON.parse(text);
      // Basic validation
      if (!trip.days) {
        throw new Error("Missing days");
      }
    } catch (e) {
      console.error("Failed to parse Gemini response:", text);
      return NextResponse.json(MOCK_TRIP);
    }

    return NextResponse.json(trip);
  } catch (error) {
    console.error("Agent error:", error);
    return NextResponse.json(MOCK_TRIP);
  }
}
