"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Video, AlertCircle } from "lucide-react"

export function VideoConverter() {
  const { toast } = useToast()

  const handleComingSoon = () => {
    toast({
      title: "Coming Soon!",
      description: "Video conversion feature is under development.",
    })
  }

  return (
    <div className="space-y-6">
      <Card className="backdrop-blur-md bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Video className="h-5 w-5" />
            <span>Video Converter</span>
          </CardTitle>
          <CardDescription className="text-slate-400">Convert videos between different formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center p-8 border-2 border-dashed border-slate-600 rounded-lg">
            <div className="text-center space-y-4">
              <AlertCircle className="h-12 w-12 text-slate-400 mx-auto" />
              <div className="text-slate-300">
                <p className="text-lg font-medium">Feature Coming Soon</p>
                <p className="text-sm text-slate-400">Video conversion will be available in a future update</p>
              </div>
              <Button
                onClick={handleComingSoon}
                className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:opacity-90"
              >
                Notify Me
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
