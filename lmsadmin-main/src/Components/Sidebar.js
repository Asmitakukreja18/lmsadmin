
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Box, Avatar, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BookIcon from '@mui/icons-material/Book';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Courses', icon: <BookIcon />, path: '/courses' },
  { text: 'Enrollment', icon: <PeopleIcon />, path: '/enrollment' },
  { text: 'Reports', icon: <BarChartIcon />, path: '/reports' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function Sidebar() {
  const drawerWidth = 260;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          bgcolor: '#fafafa',
          borderRight: '1px solid #f0f0f0',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
     
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Avatar sx={{ width: 56, height: 56 }}>A</Avatar>
          <Box>
            <Typography fontWeight={600}>LMS Admin</Typography>
            <Typography variant="caption" color="text.secondary">
              Admin Panel
            </Typography>
          </Box>
        </Box>

        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              component={NavLink}
              to={item.path}
              sx={{
                borderRadius: 2,
                mb: 1,
                '&.active': {
                  bgcolor: '#e3f2fd',
                  fontWeight: 600,
                },
                '&:hover': { bgcolor: '#e3f2fd' },
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
