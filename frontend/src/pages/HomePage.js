import React, { useState, useEffect } from "react";
import axios from "axios";

const departments = [
  { key: "health", label: "आरोग्य विभाग" },
  { key: "education", label: "शिक्षण विभाग" },
  { key: "agriculture", label: "कृषी विभाग" },
  { key: "water", label: "पाणीपुरवठा विभाग" },
  { key: "village", label: "ग्रामविकास विभाग" },
  { key: "transport", label: "परिवहन विभाग" },
];

export default function HomePage() {
  const [activeDept, setActiveDept] = useState("health");
  const [data, setData] = useState(null);

  // Fetch API data when tab changes
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/datahub/${activeDept}/`)
      .then((res) => setData(res.data))
      .catch((err) => console.error("API Error:", err));
  }, [activeDept]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        महाराष्ट्र डॅशबोर्ड
      </h1>

      {/* Tabs */}
      <div className="flex justify-center space-x-4 mb-8">
        {departments.map((dept) => (
          <button
            key={dept.key}
            onClick={() => setActiveDept(dept.key)}
            className={`px-4 py-2 rounded-lg text-lg font-semibold ${
              activeDept === dept.key
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {dept.label}
          </button>
        ))}
      </div>

      {/* Dashboard Content */}
      <div className="p-6 bg-white rounded-xl shadow-lg text-center">
        <h2 className="text-2xl font-semibold mb-4">
          {departments.find((d) => d.key === activeDept)?.label}
        </h2>

        {data ? (
          <pre className="text-left bg-gray-100 p-4 rounded-lg">
            {JSON.stringify(data, null, 2)}
          </pre>
        ) : (
          <p className="text-gray-600">लोड करत आहे...</p>
        )}
      </div>
    </div>
  );
}
