import { Card, CardContent } from "@/components/ui/card"
import { Clock, Layers, Lightbulb, Rocket, Terminal } from "lucide-react"

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">PM Technical Interview</h1>
          <p className="text-muted-foreground text-lg">
            Build a working prototype that shows your product thinking.
          </p>
        </div>

        {/* Ground rules */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-muted/50">
            <CardContent className="flex items-start gap-3 p-4">
              <Clock className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">~60 minutes</p>
                <p className="text-xs text-muted-foreground">Scope ruthlessly</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="flex items-start gap-3 p-4">
              <Layers className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">2-3 core flows</p>
                <p className="text-xs text-muted-foreground">Not the whole product</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="flex items-start gap-3 p-4">
              <Lightbulb className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Product decisions</p>
                <p className="text-xs text-muted-foreground">Tradeoffs over polish</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="flex items-start gap-3 p-4">
              <Rocket className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Mock everything</p>
                <p className="text-xs text-muted-foreground">Fake data is fine</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Getting started */}
        <Card className="border-dashed">
          <CardContent className="flex items-start gap-4 p-5">
            <Terminal className="h-6 w-6 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <p className="font-medium">Get started with Claude Code</p>
              <p className="text-sm text-muted-foreground">
                Open your terminal and tell Claude what to build — e.g.
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs ml-1">"Build Google Sheets"</code>.
                Claude will help you scope, prioritize, and build your prototype.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
