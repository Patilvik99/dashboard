import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as XLSX from "xlsx";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#FF33AA",
  "#AA33FF",
];

export default function DepartmentPage() {
  const { dept_name } = useParams();
  const [data, setData] = useState([]);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch Department Data (from backend if available)
  useEffect(() => {
    fetchDeptData();
  }, [dept_name]);

  const fetchDeptData = async () => {
    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/datahub/${encodeURIComponent(dept_name)}/`
      );
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error("Backend fetch error:", err);
    }
  };

  // File select
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Parse Excel/CSV in frontend
  const handleUpload = () => {
    if (!file) return alert("कृपया फाईल निवडा");

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const workbook = XLSX.read(bstr, { type: "binary" });

      // First sheet
      const wsname = workbook.SheetNames[0];
      const ws = workbook.Sheets[wsname];

      // Convert to JSON
      const parsedData = XLSX.utils.sheet_to_json(ws, { header: 1 });

      // Expecting 2 columns: Title, Value
      const formattedData = parsedData
        .slice(1) // skip header row
        .map((row) => ({
          title: row[0],
          value: Number(row[1]),
        }))
        .filter((row) => row.title && !isNaN(row.value));

      setData(formattedData);
      setMessage("फाईल यशस्वीरित्या अपलोड झाली ✅");
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{dept_name} डेटा</h2>

      {/* Admin Upload */}
      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <h3>डेटा अपलोड करा (CSV / Excel)</h3>
        <input type="file" onChange={handleFileChange} accept=".xlsx,.xls,.csv" />
        <button
          onClick={handleUpload}
          style={{
            marginLeft: 8,
            padding: "6px 12px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          अपलोड
        </button>
        {message && <p>{message}</p>}
      </div>

      {/* Charts Side by Side */}
      {data.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "20px",
            marginTop: 20,
          }}
        >
          {/* Pie Chart */}
          <ResponsiveContainer width="48%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="title"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Bar Chart */}
          <ResponsiveContainer width="48%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="title" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Data Table */}
      {data.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <h3>Data Table</h3>
          <table
            border="1"
            cellPadding="8"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
            }}
          >
            <thead style={{ background: "#f0f0f0" }}>
              <tr>
                <th>Title</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <td>{row.title}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
