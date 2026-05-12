export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(
      "https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL",
      {
        method: "POST",

        headers: {
          "xi-api-key": process.env.ELEVENLABS_API_KEY!,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          text: body.text,
          model_id: "eleven_multilingual_v2",
        }),
      }
    );

    // IMPORTANT
    if (!response.ok) {
      const errorText = await response.text();

      console.log("ELEVENLABS ERROR:", errorText);

      return new Response(errorText, {
        status: 500,
      });
    }

    const audioBuffer = await response.arrayBuffer();

    return new Response(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
      },
    });

  } catch (error) {
    console.log(error);

    return new Response("Voice generation failed", {
      status: 500,
    });
  }
}