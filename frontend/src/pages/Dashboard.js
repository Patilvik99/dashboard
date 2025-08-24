import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, Legend, ResponsiveContainer } from "recharts";

const departments = [
  "कृषी विभाग",
  "आरोग्य विभाग",
  "शिक्षण विभाग",
  "पाणीपुरवठा विभाग",
  "महसूल विभाग",
  "गृहनिर्माण विभाग",
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#FF33AA", "#AA33FF"];

export default function Dashboard() {
  const navigate = useNavigate();
  const [combinedData, setCombinedData] = useState([]);

  useEffect(() => {
    fetchCombinedData();
  }, []);

  const fetchCombinedData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/datahub/all/");
      setCombinedData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ width: "100%", padding: 2 }}>
      {/* Department Tabs */}
      <Tabs
        variant="fullWidth"
        textColor="primary"
        indicatorColor="primary"
        sx={{ borderBottom: 1, borderColor: "divider", "& .MuiTab-root": { fontSize: "16px", fontWeight: "bold", minHeight: "64px" } }}
      >
        {departments.map((dept, index) => (
          <Tab
            key={index}
            label={dept}
            onClick={() => navigate(`/department/${encodeURIComponent(dept)}`)}
          />
        ))}
      </Tabs>

      {/* Combined Charts */}
      <Box sx={{ marginTop: 4 }}>
        <h2>सर्व विभागांचे डेटा</h2>

        {/* Charts Side by Side */}
        <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
          {/* Pie Chart */}
          <ResponsiveContainer width="48%" height={300}>
            <PieChart>
              <Pie data={combinedData} dataKey="value" nameKey="department" cx="50%" cy="50%" outerRadius={100} label>
                {combinedData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Bar Chart */}
          <ResponsiveContainer width="48%" height={300}>
            <BarChart data={combinedData}>
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Table */}
        <Box sx={{ marginTop: 4 }}>
          <h3>Data Table</h3>
          <table border="1" cellPadding="8" style={{ width: "100%", marginTop: 16, borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Department</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {combinedData.map((row, i) => (
                <tr key={i}>
                  <td>{row.department}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Box>
    </Box>
  );
}
