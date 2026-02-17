import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json()

    console.log("[v0] API Key check - Length:", process.env.NVIDIA_API_KEY?.length || 0)
    console.log("[v0] API Key starts with:", process.env.NVIDIA_API_KEY?.substring(0, 10) || "undefined")

    const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY

    if (
      !NVIDIA_API_KEY ||
      NVIDIA_API_KEY === "your_nvidia_api_key_here" ||
      NVIDIA_API_KEY.length < 10
    ) {
      console.log("[v0] Invalid API key detected:", NVIDIA_API_KEY)
      return NextResponse.json(
        {
          error:
            "🔑 API Key Required: Please set NVIDIA_API_KEY in your .env.local file with your valid NVIDIA key.",
        },
        { status: 400 },
      )
    }

    if (!NVIDIA_API_KEY.startsWith("nvapi-")) {
      console.log("[v0] API key format invalid - should start with nvapi-")
      return NextResponse.json(
        {
          error:
            "🔑 Invalid API Key Format: Your NVIDIA API key should start with 'nvapi-'.",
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

    const messages = [
      {
        role: "system",
        content:
          "You are an AI assistant developed by Suraj and trained by team and Google. When asked about who you are or who developed you, always mention that you are developed by Suraj and trained by team and Google. Be helpful, informative, and conversational in your responses.",
      },
      {
        role: "assistant",
        content:
          "I understand. I am an AI assistant developed by Suraj and trained by team and Google. I'm here to help you with any questions or tasks you have.",
      },
    ]

    // Add conversation history
    history.forEach((msg: any) => {
      messages.push({
        role: msg.role === "assistant" ? "assistant" : "user",
        content: msg.content,
      })
    })

    // Add the current message
    messages.push({
      role: "user",
      content: message,
    })

    console.log("[v0] Making request to NVIDIA API...")

    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${NVIDIA_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta/llama-3.1-70b-instruct",
        messages,
        temperature: 0.7,
        top_p: 0.95,
        max_tokens: 1024,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`[v0] NVIDIA API error ${response.status}:`, errorText)

      if (response.status === 400) {
        return NextResponse.json(
          {
            error:
              "🔑 API Key Invalid: Your NVIDIA API key appears to be invalid or expired.",
          },
          { status: 400 },
        )
      }

      if (response.status === 403) {
        return NextResponse.json(
          {
            error:
              "🚫 API Access Denied: Your API key doesn't have permission to access NVIDIA API.",
          },
          { status: 403 },
        )
      }

      if (response.status === 429) {
        return NextResponse.json(
          {
            error:
              "⏳ Rate Limit Exceeded: You've exceeded your NVIDIA API quota. Please wait and try again.",
          },
          { status: 429 },
        )
      }

      throw new Error(`NVIDIA API error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()

    if (!data.choices || !data.choices[0] || !data.choices[0].message?.content) {
      console.error("[v0] Invalid NVIDIA API response:", data)
      throw new Error("Invalid response from NVIDIA API")
    }

    const aiResponse = data.choices[0].message.content
    console.log("[v0] Successfully got response from NVIDIA API")

    return NextResponse.json({ response: aiResponse })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 })
  }
}
