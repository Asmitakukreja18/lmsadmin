import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function StatsCards() {
  const stats = [
    { label: "Total Enrollments", value: 3 },
    { label: "Total Revenue", value: "₹2,097" },
    { label: "Total Courses", value: 3 },
  ];

  return (
    <Grid container spacing={3}>
      {stats.map((s) => (
        <Grid item xs={12} md={4} key={s.label}>
          <Card elevation={1}>
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                {s.label}
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {s.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
