import { Box, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function RevenueChart() {
  const revenueData = [
    { date: "Nov 1", revenue: 1200 },
    { date: "Nov 3", revenue: 1600 },
    { date: "Nov 5", revenue: 2000 },
    { date: "Nov 7", revenue: 2800 },
    { date: "Nov 9", revenue: 4500 },
  ];

  return (
    <>
      <Typography fontWeight={600} mb={2}>
        Revenue Growth
      </Typography>

      <Box sx={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#5569FF"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </>
  );
}
