'use client';

import { useState } from 'react';
import { useTheme } from '@mui/material/styles';
import { AppBar, Box, Button, IconButton, Link as MuiLink, Toolbar, Typography } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon, DarkMode, LightMode } from '@mui/icons-material';
import Link from '@/components/NextLink';

const nav = [['/', 'Software'], ['/author', 'Author'], ['/about', 'About']] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const toggle = () => window.dispatchEvent(new CustomEvent('toggle-theme'));
  return <>
    <AppBar position="fixed" elevation={0} color="transparent" sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default', backdropFilter: 'blur(12px)' }}><Toolbar className="container nav-toolbar">
      <Typography component={Link} href="/" className="brand" color="text.primary">Seth Conner</Typography>
      <Box className="desktop-nav">{nav.map(([href, label]) => <Button key={href} component={Link} href={href} color="inherit" className="nav-link">{label}</Button>)}<IconButton id="theme-toggle" onClick={toggle} aria-label="Toggle color theme">{theme.palette.mode === 'dark' ? <LightMode /> : <DarkMode />}</IconButton></Box>
      <IconButton className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation menu" aria-expanded={open}>{open ? <CloseIcon /> : <MenuIcon />}</IconButton>
    </Toolbar>{open && <Box className="mobile-menu">{nav.map(([href, label]) => <Button key={href} component={Link} href={href} onClick={() => setOpen(false)}>{label}</Button>)}<Button onClick={toggle}>Toggle theme</Button></Box>}</AppBar>
    <main className="content">{children}</main>
    <footer className="footer"><div className="container footer-inner"><div className="socials"><MuiLink href="https://www.instagram.com/sethcsanti/" aria-label="Instagram">Instagram</MuiLink><MuiLink href="https://www.linkedin.com/in/seth-conner-ba580b2a9/" aria-label="LinkedIn">LinkedIn</MuiLink><MuiLink href="https://github.com/SethCSanti" aria-label="GitHub">GitHub</MuiLink></div><Typography color="text.secondary">© {new Date().getFullYear()} Seth Conner</Typography></div></footer>
  </>;
}
