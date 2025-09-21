import { openai } from "@ai-sdk/openai"
import { generateObject } from "ai"
import { z } from "zod"

const extractedDataSchema = z.object({
  orderTypes: z.array(z.string()).describe("Types of injuries or orders"),
  patientName: z.object({
    firstName: z.string(),
    lastName: z.string(),
  }),
  practice: z.string().optional(),
  referringProvider: z.string().optional(),
  bodyParts: z.array(z.string()).min(1).describe("Affected body parts"),
  phoneNumber: z.string().optional(),
  dateOfBirth: z.string().optional(),
  dateOfInjury: z.string().optional(),
})

export async function POST(req: Request) {
  const { file } = await req.json()

  const { object } = await generateObject({
    model: openai("gpt-4o"),
    schema: extractedDataSchema,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Extract the following information from this document:",
          },
          {
            type: "file",
            data: file.data,
            mediaType: file.mediaType || "application/pdf",
            filename: file.filename || "document.pdf",
          },
        ],
      },
    ],
  })

  return Response.json({ extractedData: object })
}
