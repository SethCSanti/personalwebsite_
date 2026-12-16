import { Box, Typography } from '@mui/material';

export function PageHero({ image, label, title, subtitle, children }: { image: string; label: string; title: string; subtitle: string; children?: React.ReactNode }) {
  return <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(13,19,26,.93), rgba(13,19,26,.55)), url('${image}')` }}><Box className="container hero__content"><Typography className="hero__label">{label}</Typography><Typography variant="h1">{title}</Typography><Typography className="hero__subtitle">{subtitle}</Typography>{children && <div className="hero__actions">{children}</div>}</Box></section>;
}
