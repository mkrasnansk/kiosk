export async function GET() {
  try {
    // const res = await fetch("http://localhost:5140/WeatherForecast");
    const res = [
      {
        date: "2025-04-18",
        temperatureC: 18,
        temperatureF: 64,
        summary: "Balmy",
      },
      {
        date: "2025-04-19",
        temperatureC: 32,
        temperatureF: 89,
        summary: "Chilly",
      },
      {
        date: "2025-04-20",
        temperatureC: 41,
        temperatureF: 105,
        summary: "Bracing",
      },
      {
        date: "2025-04-21",
        temperatureC: 32,
        temperatureF: 89,
        summary: "Scorching",
      },
      {
        date: "2025-04-22",
        temperatureC: 18,
        temperatureF: 64,
        summary: "Hot",
      },
    ];
    // const data = await res.json();
    return Response.json(res);
  } catch (error) {
    Response.json({ status: 500, error: error });
  }
}
