import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json()

    console.log("[v0] API Key check - Length:", process.env.GEMINI_API_KEY?.length || 0)
    console.log("[v0] API Key starts with:", process.env.GEMINI_API_KEY?.substring(0, 10) || "undefined")

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY

    if (
      !GEMINI_API_KEY ||
      GEMINI_API_KEY === "your_gemini_api_key_here" ||
      GEMINI_API_KEY === "your_actual_gemini_api_key_here" ||
      GEMINI_API_KEY.length < 10
    ) {
      console.log("[v0] Invalid API key detected:", GEMINI_API_KEY)
      return NextResponse.json(
        {
          error:
            "🔑 API Key Required: Please get a valid Gemini API key from https://aistudio.google.com/app/apikey and replace 'your_gemini_api_key_here' in your .env file with your actual key. The key should start with 'AIzaSy' and be about 39 characters long.",
        },
        { status: 400 },
      )
    }

    if (!GEMINI_API_KEY.startsWith("AIzaSy")) {
      console.log("[v0] API key format invalid - should start with AIzaSy")
      return NextResponse.json(
        {
          error:
            "🔑 Invalid API Key Format: Your Gemini API key should start with 'AIzaSy'. Please check your key from https://aistudio.google.com/app/apikey",
        },
        { status: 400 },
      )
    }

    const systemPrompt = {
      role: "user",
      parts: [
        {
          text: "You are an AI assistant developed by Suraj and trained by team and Google. When asked about who you are or who developed you, always mention that you are developed by Suraj and trained by team and Google. Be helpful, informative, and conversational in your responses.",
        },
      ],
    }

    const modelResponse = {
      role: "model",
      parts: [
        {
          text: "I understand. I am an AI assistant developed by Suraj and trained by team and Google. I'm here to help you with any questions or tasks you have.",
        },
      ],
    }

    // Prepare the conversation history for Gemini
    const contents = [systemPrompt, modelResponse]

    // Add conversation history
    history.forEach((msg: any) => {
      contents.push({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      })
    })

    // Add the current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    })

    console.log("[v0] Making request to Gemini API...")

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      },
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`[v0] Gemini API error ${response.status}:`, errorText)

      if (response.status === 400) {
        return NextResponse.json(
          {
            error:
              "🔑 API Key Invalid: Your Gemini API key appears to be invalid or expired. Please get a fresh key from https://aistudio.google.com/app/apikey and update your .env file.",
          },
          { status: 400 },
        )
      }

      if (response.status === 403) {
        return NextResponse.json(
          {
            error:
              "🚫 API Access Denied: Your API key doesn't have permission to access Gemini API. Please check your API key permissions at https://aistudio.google.com/app/apikey",
          },
          { status: 403 },
        )
      }

      if (response.status === 429) {
        return NextResponse.json(
          {
            error:
              "⏳ Rate Limit Exceeded: You've exceeded the free tier quota for Gemini API. Please wait a few minutes and try again, or create a new API key at https://aistudio.google.com/app/apikey",
          },
          { status: 429 },
        )
      }

      throw new Error(`Gemini API error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()

    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error("[v0] Invalid Gemini API response:", data)
      throw new Error("Invalid response from Gemini API")
    }

    const aiResponse = data.candidates[0].content.parts[0].text
    console.log("[v0] Successfully got response from Gemini API")

    return NextResponse.json({ response: aiResponse })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 })
  }
}
