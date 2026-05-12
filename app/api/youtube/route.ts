export async function POST(req: Request) {
  const body = await req.json();

  const query = encodeURIComponent(body.query);

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&key=${process.env.YOUTUBE_API_KEY}&maxResults=1&type=video`,
  );

  const data = await response.json();

  const videoId = data.items[0].id.videoId;

  return Response.json({
    url: `https://www.youtube.com/watch?v=${videoId}`,
  });
}
