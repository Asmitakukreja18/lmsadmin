
import React from "react";
import { Grid, Box, Typography, Paper } from "@mui/material";
import MainLayout from "../Components/Mainlayout";
import { useAppData } from "../Context/AppDataContext";

import RevenueChart from "../Dashboard/Revenue";
import TransactionPie from "../Dashboard/Transactionpie";
import EnrollmentsTable from "../Dashboard/Enrollment";

export default function DashboardPage() {
  const { enrollments, courses, users } = useAppData();

  const stats = [
    { label: "Total Enrollments", value: enrollments.length },
    { label: "Total Revenue", value: "₹" + enrollments.reduce((a, b) => a + (b.price || 0), 0) },
    { label: "Total Students", value: users.length },
    { label: "Total Courses", value: courses.length },
  ];

  return (
    <MainLayout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Dashboard Overview
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 2 }}>
        {stats.map((s, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: "16px",
                background: "linear-gradient(145deg, #ffffff, #f5f7fb)",
                border: "1px solid #ececec"
              }}
            >
              <Typography fontSize="14px" color="gray">
                {s.label}
              </Typography>
              <Typography fontSize="26px" fontWeight={700} mt={1}>
                {s.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: "350px",
              borderRadius: "16px",
              border: "1px solid #ececec",
              background: "#fff",
            }}
          >
            <Typography fontWeight={600} mb={2}>
              Revenue Growth
            </Typography>
            <RevenueChart />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              height: "350px",
              borderRadius: "16px",
              border: "1px solid #ececec",
              background: "#fff",
            }}
          >
            <Typography fontWeight={600} mb={2}>
              Course Categories
            </Typography>
            <TransactionPie />
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: "16px",
              border: "1px solid #ececec",
              background: "#fff",
            }}
          >
            <Typography variant="h6" fontWeight={600} mb={2}>
              Recent Enrollments ({enrollments.length})
            </Typography>

            <EnrollmentsTable />
          </Paper>
        </Grid>
      </Grid>
    </MainLayout>
  );
}
