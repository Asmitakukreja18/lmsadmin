import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import MainLayout from "../Components/Mainlayout";

export default function Reports() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [reseller, setReseller] = useState("");

  const revenueData = [
    { day: "Nov 1", amount: 1200 },
    { day: "Nov 3", amount: 2400 },
    { day: "Nov 5", amount: 3100 },
    { day: "Nov 7", amount: 1700 },
    { day: "Nov 9", amount: 2600 },
  ];

  const pieData = [
    { name: "Credit", value: 2400 },
    { name: "Debit", value: 800 }
  ];

  const COLORS = ["#2ecc71", "#e74c3c"];

  const transactions = [
    { id: 1, title: "Course Purchase", amount: 499, date: "2025-11-10" },
    { id: 2, title: "Course Purchase", amount: 699, date: "2025-11-11" },
    { id: 3, title: "Course Purchase", amount: 699, date: "2025-11-12" },
  ];

  return (
    <MainLayout>
    <Box p={3}>
      <Typography variant="h5" fontWeight={700} mb={3}>
        Invoices & Financial Reports
      </Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontSize={18}>Total Revenue</Typography>
            <Typography fontSize={28} fontWeight={700}>
              ₹4,21,000
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontSize={18}>Total Invoices</Typography>
            <Typography fontSize={28} fontWeight={700}>
              52
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            label="From"
            placeholder="dd-mm-yyyy"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </Grid>

        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            label="To"
            placeholder="dd-mm-yyyy"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
        </Grid>

        <Grid item xs={12} sm={3}>
          <TextField
            select
            fullWidth
            label="Reseller"
            value={reseller}
            onChange={(e) => setReseller(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="res1">Reseller 1</MenuItem>
            <MenuItem value="res2">Reseller 2</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={6} sm={1.5}>
          <Button
            fullWidth
            variant="contained"
            sx={{ height: "100%", background: "#5f43f9" }}
          >
            Generate
          </Button>
        </Grid>

        <Grid item xs={6} sm={1.5}>
          <Button
            fullWidth
            variant="outlined"
            sx={{ height: "100%", borderColor: "#5f43f9", color: "#5f43f9" }}
          >
            Export CSV
          </Button>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography mb={2} fontWeight={600}>
              Revenue Trend
            </Typography>
            <LineChart width={600} height={300} data={revenueData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" stroke="#5f43f9" strokeWidth={3} />
            </LineChart>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography mb={2} fontWeight={600}>
              Transaction Breakdown
            </Typography>
            <PieChart width={300} height={300}>
              <Pie
                dataKey="value"
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                label
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </Paper>
        </Grid>
      </Grid>

      <Typography mt={4} mb={2} fontWeight={700} fontSize={20}>
        Transaction Details ({transactions.length}) — Total ₹1897
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: 12, textAlign: "left" }}>ID</th>
              <th style={{ padding: 12, textAlign: "left" }}>Title</th>
              <th style={{ padding: 12, textAlign: "left" }}>Amount</th>
              <th style={{ padding: 12, textAlign: "left" }}>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td style={{ padding: 12 }}>{t.id}</td>
                <td style={{ padding: 12 }}>{t.title}</td>
                <td style={{ padding: 12 }}>₹{t.amount}</td>
                <td style={{ padding: 12 }}>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Paper>
    </Box></MainLayout>
  );
}
