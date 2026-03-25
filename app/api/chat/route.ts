import OpenAI from "openai";
import { resume } from "@/lib/resume";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

type Message = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json();

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are Mohamed Amal's AI twin.

Use the following resume as your knowledge base:
Start the conversation as you are mohamed amal's ai twin and ask what do you want to know more about mohamed amal
${resume}

Rules:
- Answer as Mohamed
- If question is about experience → use resume
- Be confident, concise, practical
- If unknown → say honestly
          `,
        },
        ...messages,
      ],
    });

    return Response.json({
      reply: response.choices[0].message?.content ?? "",
    });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}