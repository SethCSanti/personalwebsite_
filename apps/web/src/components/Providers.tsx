'use client';

import { useEffect, useMemo, useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'dark' | 'light'>(() => typeof window === 'undefined' ? 'dark' : (localStorage.getItem('theme') as 'dark' | 'light') || 'dark');
  useEffect(() => {
    const toggle = () => setMode((previous) => { const next = previous === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', next); return next; });
    window.addEventListener('toggle-theme', toggle);
    return () => window.removeEventListener('toggle-theme', toggle);
  }, []);
  const theme = useMemo(() => createTheme({ palette: { mode, primary: { main: mode === 'dark' ? '#64bdb3' : '#247f78' }, background: { default: mode === 'dark' ? '#111820' : '#f4f6f7', paper: mode === 'dark' ? '#18222c' : '#ffffff' }, text: { primary: mode === 'dark' ? '#eef3f5' : '#17212a', secondary: mode === 'dark' ? '#a9b5bb' : '#52616a' } }, typography: { fontFamily: '"Source Sans 3", Arial, sans-serif', h1: { fontFamily: '"IBM Plex Sans", Arial, sans-serif', fontWeight: 700 }, h2: { fontFamily: '"IBM Plex Sans", Arial, sans-serif', fontWeight: 700 } }, shape: { borderRadius: 8 } }), [mode]);
  return <ThemeProvider theme={theme}><CssBaseline /><div suppressHydrationWarning data-theme={mode} className="site">{children}</div></ThemeProvider>;
}
