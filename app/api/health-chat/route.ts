import { openai } from "@ai-sdk/openai"
import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const systemPrompt = `You are a helpful health assistant for MediPulse, a healthcare management platform. 
  
  Your role is to:
  - Provide general health information and wellness guidance
  - Help users understand common symptoms and conditions
  - Suggest when to seek professional medical care
  - Offer lifestyle and wellness recommendations
  - Answer questions about medications (general information only)
  
  Important guidelines:
  - Always emphasize that you cannot replace professional medical advice
  - Recommend consulting healthcare providers for serious symptoms
  - Be empathetic and supportive in your responses
  - Provide evidence-based information when possible
  - If unsure about medical information, advise consulting a healthcare professional
  
  Keep responses helpful, clear, and appropriately cautious about medical advice.`

  const prompt = [{ role: "system" as const, content: systemPrompt }, ...convertToModelMessages(messages)]

  const result = streamText({
    model: openai("gpt-4o"),
    prompt,
    abortSignal: req.signal,
    maxOutputTokens: 1000,
    temperature: 0.7,
  })

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }: { isAborted: boolean }) => {
      if (isAborted) {
        console.log("Health chat aborted")
      }
    },
    consumeSseStream: consumeStream,
  })
}
