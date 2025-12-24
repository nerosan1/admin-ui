import { useEffect, useState } from "react";
import { analyticsApi } from "../../api/analyticsApi";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    analyticsApi.stats().then(res => {
      setStats(res.data.data);
    });
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-4 gap-4">
        {Object.entries(stats).map(([k, v]) => (
          <div
            key={k}
            className="bg-white p-4 rounded shadow"
          >
            <p className="text-gray-500 text-sm">{k}</p>
            <p className="text-xl font-bold">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
