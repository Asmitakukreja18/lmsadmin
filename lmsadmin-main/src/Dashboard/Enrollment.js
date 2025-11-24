import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
} from "@mui/material";

export default function EnrollmentsTable() {
  const enrollments = [
    { id: 1, name: "Riya Sharma", course: "React Basics", price: 499, date: "2025-11-10" },
    { id: 2, name: "Aman Verma", course: "Python Masterclass", price: 699, date: "2025-11-11" },
    { id: 3, name: "Sana Sheikh", course: "UI/UX Essentials", price: 899, date: "2025-11-12" },
  ];

  return (
    <>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Enrolled Students ({enrollments.length})
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Student Name</TableCell>
            <TableCell>Course</TableCell>
            <TableCell>Price (₹)</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {enrollments.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.course}</TableCell>
              <TableCell>{row.price}</TableCell>
              <TableCell>{row.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
