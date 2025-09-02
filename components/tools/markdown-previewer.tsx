"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Copy, Eye } from "lucide-react"
import { marked } from "marked"
import DOMPurify from "dompurify"

export function MarkdownPreviewer() {
  const [markdown, setMarkdown] = useState(`# Welcome to Markdown Previewer

## Features
- **Bold text**
- *Italic text*
- \`Inline code\`
- [Links](https://example.com)

### Code Block
\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

### List
1. First item
2. Second item
3. Third item

> This is a blockquote

---

**Table Example:**

| Name | Age | City |
|------|-----|------|
| John | 25  | NYC  |
| Jane | 30  | LA   |`)

  const [copied, setCopied] = useState(false)

  const html = useMemo(() => {
    const raw = marked.parse(markdown, { breaks: true })
    const safe = DOMPurify.sanitize(raw.toString(), { USE_PROFILES: { html: true } })
    return safe
  }, [markdown])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Markdown Previewer
          </CardTitle>
          <CardDescription>Write Markdown and see the live preview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Markdown Input</h3>
                <Button size="sm" variant="outline" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-1" />
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
              <Textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                placeholder="Enter your Markdown here..."
                className="min-h-[400px] font-mono text-sm"
              />
            </div>

            <div className="space-y-2">
              <h3 className="font-medium">Preview</h3>
              <div
                className="min-h-[400px] p-4 border rounded-md bg-white prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
