export async function GET() {
  try {
    const res = await fetch("http://localhost:5140/WeatherForecast");
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    Response.json({ status: 500, error: error });
  }
}
