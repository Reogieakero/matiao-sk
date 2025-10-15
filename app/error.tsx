"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertTriangle, RefreshCw } from "lucide-react"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md border-destructive">
        <CardContent className="py-12 text-center">
          <AlertTriangle size={64} className="mx-auto mb-4 text-destructive" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Something went wrong!</h2>
          <p className="text-muted-foreground mb-6">An error occurred while loading this page. Please try again.</p>
          <Button onClick={reset} className="w-full sm:w-auto">
            <RefreshCw size={18} className="mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
