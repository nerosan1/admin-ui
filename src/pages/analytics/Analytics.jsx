import { analyticsApi } from "../../api/analyticsApi";
import { useEffect, useState } from "react";

export default function Analytics() {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    analyticsApi.insights().then(res => {
      setInsights(res.data.data);
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Analytics</h1>

      <ul className="bg-white p-4 rounded shadow space-y-2">
        {insights.map((i, idx) => (
          <li key={idx}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}
