import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogActions,
  Paper,
  TextField,
  MenuItem,
} from "@mui/material";
import Sidebar from "../Components/Sidebar";
import api from "../api/Axios";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

export default function Courses() {
  const [rows, setRows] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);

  const navigate = useNavigate();

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses");
      const data = Array.isArray(res.data) ? res.data : res.data.courses;

      setRows(
        data.map((c) => ({
          id: c.id,
          title: c.title,
          price: c.price,
          gst: c.gst,
          hsn: c.hsn,
          createdAt: new Date(c.dateAdded || c.createdAt).toLocaleDateString(),
        }))
      );
    } catch (err) {
      console.error("Error loading courses:", err);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleDeleteClick = (id) => {
    setCourseToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await api.delete("/courses/" + courseToDelete);
      setDeleteDialogOpen(false);
      setCourseToDelete(null);
      loadCourses();
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };

  const cols = [
    { field: "title", headerName: "Title", flex: 1 },
    { field: "price", headerName: "Price", width: 120 },
    { field: "gst", headerName: "GST %", width: 120 },
    { field: "hsn", headerName: "HSN Code", width: 150 },
    { field: "createdAt", headerName: "Added", width: 180 },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      renderCell: (params) => (
        <>
          <IconButton
            onClick={() => navigate(`/courses/${params.id}/edit`)}
            color="primary"
          >
            <EditIcon />
          </IconButton>
          <IconButton onClick={() => handleDeleteClick(params.id)} color="error">
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box sx={{ p: 3, width: "100%" }}>
  
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold">
            Courses
          </Typography>

          <Button variant="contained" sx={{ borderRadius: 2 }} onClick={() => navigate("/courses/new")}>
            Add Course
          </Button>
        </Box>

        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Paper sx={{ p: 2, width: 200, borderRadius: 3 }}>
            <Typography fontSize={14} color="gray">
              Total Courses
            </Typography>
            <Typography fontSize={24} fontWeight={700}>
              {rows.length}
            </Typography>
          </Paper>

          <Paper sx={{ p: 2, width: 200, borderRadius: 3 }}>
            <Typography fontSize={14} color="gray">
              Total Revenue
            </Typography>
            <Typography fontSize={24} fontWeight={700}>
              ₹0
            </Typography>
          </Paper>

          <Paper sx={{ p: 2, width: 200, borderRadius: 3 }}>
            <Typography fontSize={14} color="gray">
              Last Added
            </Typography>
            <Typography fontSize={20} fontWeight={600}>
              {rows.length > 0 ? rows[0].createdAt : "-"}
            </Typography>
          </Paper>
        </Box>

        <Box
          sx={{
            mt: 3,
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <TextField
            label="Search by Title"
            size="small"
            sx={{ width: 220 }}
          />

          <TextField select label="Sort" size="small" sx={{ width: 140 }} value="Newest">
            <MenuItem value="Newest">Newest</MenuItem>
            <MenuItem value="Oldest">Oldest</MenuItem>
          </TextField>

          <TextField select label="Price" size="small" sx={{ width: 140 }} value="All">
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Paid">Paid</MenuItem>
            <MenuItem value="Free">Free</MenuItem>
          </TextField>
        </Box>

        <Box sx={{ mt: 3, height: 520 }}>
          <DataGrid
            rows={rows}
            columns={cols}
            pageSize={10}
            disableRowSelectionOnClick
          />
        </Box>
      </Box>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete this course?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button color="error" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
