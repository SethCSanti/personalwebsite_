'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, Button, Paper, TextField, Typography } from '@mui/material';
import { authClient } from '@/lib/auth-client';

export default function SignIn() { const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const router = useRouter(); async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(''); const data = new FormData(event.currentTarget); const result = await authClient.signIn.email({ email: String(data.get('email')), password: String(data.get('password')) }); setBusy(false); if (result.error) setError(result.error.message || 'Sign-in failed.'); else router.replace('/admin'); } return <main className="admin-page"><Paper className="admin-card"><Typography variant="h1">Admin sign in</Typography><form onSubmit={submit} className="sign-in-form">{error && <Alert severity="error">{error}</Alert>}<TextField name="email" label="Email" type="email" autoComplete="username" required/><TextField name="password" label="Password" type="password" autoComplete="current-password" required/><Button type="submit" variant="contained" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button></form></Paper></main>; }
