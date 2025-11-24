import { Box, CssBaseline } from '@mui/material';
import { useLocation } from "react-router-dom";
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const drawerWidth = 260;

export default function MainLayout({ children }) {
  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/courses": "Courses",
    "/enrollment": "Enrollment",
    "/reports": "Reports",
    "/settings": "Settings",
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Sidebar */}
      <Sidebar />

      {/* Topbar AFTER sidebar (not overlapping) */}
      <Topbar title={currentTitle} drawerWidth={drawerWidth} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
      
          mt: "70px",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
