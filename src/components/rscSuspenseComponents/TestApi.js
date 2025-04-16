import { TestRSCAPI } from "../InfoProject";

export const TestApiSus = async () => {
  const res = await fetch("http://localhost:5140/WeatherForecast");
  const data = await res.json();
  console.log(data);
  return <TestRSCAPI data={data} />;
};
