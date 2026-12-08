import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  let body: { url?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const { url } = body

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 })
  }

  try {
    const response = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`,
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: `TinyURL returned status ${response.status}` },
        { status: 502 },
      )
    }

    const shortened = (await response.text()).trim()

    if (!shortened.startsWith("http")) {
      return NextResponse.json(
        { error: "TinyURL returned an unexpected response" },
        { status: 502 },
      )
    }

    return NextResponse.json({ shortened })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to reach TinyURL" },
      { status: 502 },
    )
  }
}
