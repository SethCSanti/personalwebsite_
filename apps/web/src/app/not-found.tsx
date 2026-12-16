import { Button } from '@mui/material';
import { SiteShell } from '@/components/SiteShell';
import Link from '@/components/NextLink';

export default function NotFound() { return <SiteShell><section className="not-found"><p className="section-label">404</p><h1>Page not found</h1><p>This page doesn’t exist—maybe it’s somewhere underground with Aiovi.</p><Button component={Link} href="/" className="button" variant="contained">Back to home</Button></section></SiteShell>; }
