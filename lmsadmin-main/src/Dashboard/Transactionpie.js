import { Box, Typography } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function TransactionPie() {
  const pieData = [
    { name: "Credit", value: 2400 },
    { name: "Debit", value: 800 },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <>
      <Typography fontWeight={600} mb={2}>
        Transaction Breakdown
      </Typography>

      <Box sx={{ width: "100%", height: 240 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </>
  );
}
