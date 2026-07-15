import { Route, Routes } from 'react-router-dom';
import { Container } from '@components/Container';
import { Section } from '@components/Section';
import { Typography } from '@components/Typography';
import { AppLayout } from '@layout/AppLayout';

const FoundationPlaceholder = () => (
  <Section spacing="lg">
    <Container size="narrow">
      <Typography variant="eyebrow">Foundation Ready</Typography>
      <Typography className="mt-4" variant="h1">Portfolio architecture</Typography>
      <Typography className="mt-6" variant="lead">Reusable systems are configured. Page content is intentionally not generated yet.</Typography>
    </Container>
  </Section>
);

export const App = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<FoundationPlaceholder />} />
    </Route>
  </Routes>
);
