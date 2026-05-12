import { openai } from "@/app/lib/openai";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const userMessage = body.message;

    const response = await openai.chat.completions.create({
      model: "meta-llama/llama-3-8b-instruct",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI assistant",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    return Response.json({
      reply: response.choices[0].message.content,
    });
  } catch (error) {
    console.log(error);

    return Response.json({
      error: "Something went wrong",
    });
  }
}
