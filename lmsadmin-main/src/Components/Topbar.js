import { AppBar, Toolbar, Typography, Avatar, Box } from '@mui/material';

export default function Topbar({ title, drawerWidth }) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: '#fff',
        color: '#111',
        borderBottom: '1px solid #eee',
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={600}>
          {title}
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: '#e0e0e0' }}>A</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
