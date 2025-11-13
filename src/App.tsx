import { CssBaseline, AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Divider, IconButton } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ExtensionIcon from "@mui/icons-material/Extension";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ActualizacionCursos from "./pages/ActualizacionCursos";
import Reportes from "./pages/Reportes";
import Integraciones from "./pages/Integraciones";
import { useState } from "react";

const drawerWidth = 260;

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const navItems = [
    { text: "Dashboard", icon: <DashboardIcon />, to: "/" },
    { text: "Actualización Masiva", icon: <SchoolIcon />, to: "/actualizacion-cursos" },
    { text: "Clone Instancia Moodle", icon: <ContentCopyIcon />, to: "/clone-instancia-moodle" },
    { text: "Reportes", icon: <AssessmentIcon />, to: "/reportes" },
    { text: "Integraciones", icon: <ExtensionIcon />, to: "/integraciones" },
  ];

  const DrawerContent = (
    <Box sx={{ width: drawerWidth, overflowX: "hidden" }} role="presentation">
      <Toolbar>
        <Typography variant="h6" noWrap component="div">Productivity App</Typography>
      </Toolbar>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.to} disablePadding>
            <ListItemButton component={Link} to={item.to} selected={location.pathname === item.to}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ minHeight: 84 }}>
          <IconButton color="inherit" edge="start" sx={{ mr: 2, display: { sm: "none" } }} onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>
          <Box component="img" src="/images/logo.png" alt="Awakelab" sx={{ height: 64 }} />
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="navigation">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={toggleDrawer}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: "block", sm: "none" } }}
          PaperProps={{ sx: { boxSizing: "border-box", width: drawerWidth, overflowX: "hidden" } }}
        >
          {DrawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{ display: { xs: "none", sm: "block" } }}
          PaperProps={{ sx: { boxSizing: "border-box", width: drawerWidth, overflowX: "hidden" } }}
          open
        >
          {DrawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar sx={{ minHeight: 84 }} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/actualizacion-cursos" element={<ActualizacionCursos />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/integraciones" element={<Integraciones />} />
        </Routes>
      </Box>
    </Box>
  );
}
