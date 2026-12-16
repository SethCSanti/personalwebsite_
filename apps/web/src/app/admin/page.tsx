import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { Paper, Typography } from '@mui/material';
import { getAuth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function Admin() { const session = await getAuth().api.getSession({ headers: await headers() }); if (!session) redirect('/admin/sign-in'); return <main className="admin-page"><Paper className="admin-card"><Typography variant="h1">Admin</Typography><Typography>Signed in as {session.user.email}.</Typography><Typography color="text.secondary">Private site tools will be added in a later phase.</Typography></Paper></main>; }
