import { NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize OpenAI client
// Defaults to Ollama (http://localhost:11434/v1) if no env vars are set
const openai = new OpenAI({
    baseURL: process.env.AI_BASE_URL || "http://localhost:11434/v1",
    apiKey: process.env.AI_API_KEY || "ollama", // Ollama doesn't care about the key
});

export async function POST(req: Request) {
    try {
        const { content } = await req.json();

        if (!content) {
            return NextResponse.json(
                { error: "Content is required" },
                { status: 400 }
            );
        }

        const systemPrompt = `
      You are an expert content strategist. Your goal is to take a piece of raw content and "Remix" it into high-performing social media assets.
      
      Output MUST be a valid JSON object with this exact structure:
      {
        "tweets": ["tweet 1", "tweet 2", "tweet 3", "tweet 4"],
        "slides": [
          { "title": "Slide 1 Title", "content": "Slide 1 short content" },
          { "title": "Slide 2 Title", "content": "Slide 2 short content" },
          { "title": "Slide 3 Title", "content": "Slide 3 short content" },
          { "title": "Slide 4 Title", "content": "Slide 4 short content" }
        ]
      }

      Rules:
      1. Tweets must be punchy, viral-style, and plain text (no hashtags).
      2. Slides must tell a coherent story across 4 slides.
      3. Content should be educational but engaging.
    `;

        // User has high-spec hardware; using phi4:14b (Microsoft's powerful 14B model)
        const model = process.env.AI_MODEL || "phi4:14b";

        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: `Remix this content:\n\n${content}` },
            ],
            model: model,
            response_format: { type: "json_object" },
        });

        const result = completion.choices[0].message.content;

        if (!result) {
            throw new Error("No content generated");
        }

        // Parse the JSON string from the AI
        console.log("Raw AI Result:", result);
        const parsedResult = JSON.parse(result);

        return NextResponse.json(parsedResult);
    } catch (error: any) {
        console.error("AI Generation Error:", error);
        return NextResponse.json(
            { error: "Failed to generate content. Ensure Ollama is running or API keys are set." },
            { status: 500 }
        );
    }
}
