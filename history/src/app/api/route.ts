const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
export async function GET() {
  try {
    const response = await fetch(`${baseUrl}sensor-data`);
    const result = await response.json();
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}






