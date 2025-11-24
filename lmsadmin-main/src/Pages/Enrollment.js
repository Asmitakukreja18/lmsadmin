import React, { useState, useMemo } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  MenuItem,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import MainLayout from "../Components/Mainlayout";
import { useAppData } from "../Context/AppDataContext";

export default function EnrollmentsPage() {

  const { enrollments, setEnrollments, users, courses, teachers } = useAppData();


  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    studentId: "",
    courseId: "",
    teacherId: "",
    date: new Date().toISOString().slice(0, 10),
    price: "",
  });

  const totalEnrollments = enrollments?.length ?? 0;
  const totalRevenue = useMemo(() => {
    return (
      enrollments?.reduce((sum, e) => {
        const p = Number(e.price || 0);
        return sum + (isNaN(p) ? 0 : p);
      }, 0) ?? 0
    );
  }, [enrollments]);

  const rows = (enrollments || []).map((e) => {
    const student = (users || []).find((u) => u.id === Number(e.studentId)) || {};
    const course = (courses || []).find((c) => c.id === Number(e.courseId)) || {};
    return {
      id: e.id,
      studentName: student.name || "—",
      courseTitle: course.title || course.name || "—",
      price: e.price ?? course.price ?? "—",
      date: e.date || e.createdAt || "—",
    };
  });

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "studentName", headerName: "Student Name", flex: 1, minWidth: 180 },
    { field: "courseTitle", headerName: "Course", flex: 1, minWidth: 180 },
    {
      field: "price",
      headerName: "Price (₹)",
      width: 140,
      headerAlign: "left",
      align: "left",
      valueFormatter: (params) => {
        const v = params.value;
        if (v === "—" || v === undefined || v === null) return "—";
        return Number(v).toLocaleString("en-IN");
      },
    },
    { field: "date", headerName: "Date", width: 150 },
  ];

  const openAdd = () => {
    setForm({
      studentId: "",
      courseId: "",
      teacherId: "",
      date: new Date().toISOString().slice(0, 10),
      price: "",
    });
    setOpen(true);
  };
  const close = () => setOpen(false);

  const save = () => {
    if (!form.studentId || !form.courseId) {
      alert("Choose student and course");
      return;
    }

    const newEnroll = {
      id: Date.now(),
      studentId: Number(form.studentId),
      courseId: Number(form.courseId),
      teacherId: form.teacherId ? Number(form.teacherId) : null,
      date: form.date,
      price: form.price ? Number(form.price) : (courses.find(c=>c.id===Number(form.courseId))?.price ?? 0),
    };

    setEnrollments((prev) => [newEnroll, ...(prev || [])]);
    close();
  };

  return (
    <MainLayout>
      <Box>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
          Student Enrollments
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
          <Paper sx={{ p: 3, borderRadius: 3, minWidth: 220 }}>
            <Typography fontSize={14} color="text.secondary">
              Total Enrollments
            </Typography>
            <Typography fontSize={26} fontWeight={700} mt={1}>
              {totalEnrollments}
            </Typography>
          </Paper>

          <Paper sx={{ p: 3, borderRadius: 3, minWidth: 220 }}>
            <Typography fontSize={14} color="text.secondary">
              Total Revenue
            </Typography>
            <Typography fontSize={26} fontWeight={700} mt={1}>
              ₹{Number(totalRevenue).toLocaleString("en-IN")}
            </Typography>
          </Paper>

          <Box sx={{ flex: 1 }} />
          <Button variant="contained" onClick={openAdd} sx={{ height: 44, borderRadius: 2 }}>
            New Enrollment
          </Button>
        </Box>

        <Paper sx={{ p: 0, borderRadius: 3, overflow: "hidden" }}>
          <Box sx={{ height: 520 }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSizeOptions={[10, 25, 50, 100]}
              initialState={{ pagination: { paginationModel: { pageSize: 100, page: 0 } } }}
              disableRowSelectionOnClick
              sx={{
                border: "none",
                "& .MuiDataGrid-columnHeaders": {
                  background: "transparent",
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                },
                "& .MuiDataGrid-row": {
                  borderBottom: "1px solid rgba(0,0,0,0.03)",
                },
              }}
            />
          </Box>
        </Paper>

        <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
          <DialogTitle>New Enrollment</DialogTitle>
          <DialogContent>
            <Stack spacing={2} mt={1}>
              <TextField
                select
                label="Student"
                value={form.studentId}
                onChange={(e) => setForm((f) => ({ ...f, studentId: e.target.value }))}
                fullWidth
                size="small"
              >
                <MenuItem value="">-- Select student --</MenuItem>
                {(users || []).map((u) => (
                  <MenuItem key={u.id} value={u.id}>
                    {u.name} — {u.email}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Course"
                value={form.courseId}
                onChange={(e) => setForm((f) => ({ ...f, courseId: e.target.value }))}
                fullWidth
                size="small"
              >
                <MenuItem value="">-- Select course --</MenuItem>
                {(courses || []).map((c) => (
                  <MenuItem key={c.id} value={c.id}>
                    {c.title ?? c.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                select
                label="Teacher (optional)"
                value={form.teacherId}
                onChange={(e) => setForm((f) => ({ ...f, teacherId: e.target.value }))}
                fullWidth
                size="small"
              >
                <MenuItem value="">-- Select teacher --</MenuItem>
                {(teachers || []).map((t) => (
                  <MenuItem key={t.id} value={t.id}>
                    {t.name}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Date"
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                size="small"
              />

              <TextField
                label="Price (optional)"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                size="small"
                placeholder="₹"
              />
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={close}>Cancel</Button>
            <Button variant="contained" onClick={save}>
              Enroll
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </MainLayout>
  );
}
