"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Navigation } from "@/components/navigation"
import { Bot, User, Send, Loader2 } from "lucide-react"
import { useState } from "react"

export default function HealthAssistantPage() {
  const [input, setInput] = useState("")

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && status !== "in_progress") {
      sendMessage({ text: input })
      setInput("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Bot className="h-10 w-10 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Health Assistant</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get personalized health guidance, ask questions about symptoms, medications, and receive evidence-based
              health information from our AI assistant.
            </p>
          </div>

          {/* Chat Interface */}
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="border-b border-border">
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                Chat with Health Assistant
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-full p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="text-center py-12">
                      <Bot className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">Welcome to your Health Assistant</h3>
                      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                        I'm here to help with health questions, symptom guidance, and general wellness information.
                      </p>
                      <div className="grid gap-2 max-w-md mx-auto">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setInput("I have a headache and feel tired. What could be causing this?")
                          }}
                        >
                          "I have a headache and feel tired. What could be causing this?"
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setInput("What are some healthy lifestyle tips for better sleep?")
                          }}
                        >
                          "What are some healthy lifestyle tips for better sleep?"
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setInput("How can I manage stress and anxiety naturally?")
                          }}
                        >
                          "How can I manage stress and anxiety naturally?"
                        </Button>
                      </div>
                    </div>
                  )}

                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex gap-3 max-w-[80%] ${
                          message.role === "user" ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        <div className="flex-shrink-0">
                          {message.role === "user" ? (
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <User className="h-4 w-4 text-primary-foreground" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                              <Bot className="h-4 w-4 text-secondary-foreground" />
                            </div>
                          )}
                        </div>
                        <div
                          className={`rounded-lg px-4 py-2 ${
                            message.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {message.parts.map((part, index) => {
                            if (part.type === "text") {
                              return (
                                <p key={index} className="whitespace-pre-wrap">
                                  {part.text}
                                </p>
                              )
                            }
                            return null
                          })}
                        </div>
                      </div>
                    </div>
                  ))}

                  {status === "in_progress" && (
                    <div className="flex gap-3 justify-start">
                      <div className="flex gap-3 max-w-[80%]">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                            <Bot className="h-4 w-4 text-secondary-foreground" />
                          </div>
                        </div>
                        <div className="rounded-lg px-4 py-2 bg-muted text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Thinking...</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>

            {/* Input Form */}
            <div className="border-t border-border p-4">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about symptoms, health concerns, or wellness tips..."
                  className="flex-1"
                  disabled={status === "in_progress"}
                />
                <Button type="submit" disabled={!input.trim() || status === "in_progress"} size="icon">
                  {status === "in_progress" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-2">
                This AI assistant provides general health information and should not replace professional medical
                advice.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
