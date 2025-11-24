import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Grid,
} from "@mui/material";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import MainLayout from "../Components/Mainlayout";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    phone: "9876543210",
  });

  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    autoBackup: false,
  });

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const handleToggle = (field) => {
    setSettings({ ...settings, [field]: !settings[field] });
  };

  return (
    <MainLayout>
    <Box sx={{ display: "flex", bgcolor: "#f5f7fb", minHeight: "100vh" }}>
   
      <Box sx={{ flex: 1 }}>
     

        <Box sx={{ p: 3 }}>
          <Typography variant="h5" mb={3}>
            Settings
          </Typography>

          <Grid container spacing={3}>
            {/* Profile Settings */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" mb={2}>
                    Profile Information
                  </Typography>

                  <TextField
                    fullWidth
                    label="Name"
                    value={profile.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    value={profile.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Phone"
                    value={profile.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    sx={{ mb: 2 }}
                  />

                  <Button variant="contained">Save Changes</Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" mb={2}>
                    App Settings
                  </Typography>

                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.darkMode}
                        onChange={() => handleToggle("darkMode")}
                      />
                    }
                    label="Dark Mode"
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.notifications}
                        onChange={() => handleToggle("notifications")}
                      />
                    }
                    label="Notifications"
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.autoBackup}
                        onChange={() => handleToggle("autoBackup")}
                      />
                    }
                    label="Auto Backup"
                  />

                  <Button variant="contained" sx={{ mt: 2 }}>
                    Update Settings
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box></MainLayout>
  );
}
