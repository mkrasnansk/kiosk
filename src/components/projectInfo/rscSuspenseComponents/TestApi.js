import { TestRSCAPI } from "../InfoProject";

export const TestApiSus = async () => {
  // const res = await fetch("http://localhost:5140/WeatherForecast");
  const data = [
    {
      date: "2025-04-18",
      temperatureC: 10,
      temperatureF: 49,
      summary: "Cool",
    },
    {
      date: "2025-04-19",
      temperatureC: 15,
      temperatureF: 58,
      summary: "Warm",
    },
    {
      date: "2025-04-20",
      temperatureC: 2,
      temperatureF: 35,
      summary: "Balmy",
    },
    {
      date: "2025-04-21",
      temperatureC: -4,
      temperatureF: 25,
      summary: "Hot",
    },
    {
      date: "2025-04-22",
      temperatureC: 34,
      temperatureF: 93,
      summary: "Mild",
    },
  ];
  return <TestRSCAPI data={data} />;
};
