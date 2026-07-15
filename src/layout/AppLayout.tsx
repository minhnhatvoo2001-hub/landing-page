import { Outlet } from 'react-router-dom';
import { AnimatedGrid } from '@components/AnimatedGrid';
import { useLenis } from '@hooks/useLenis';

export const AppLayout = () => {
  useLenis();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedGrid />
      <Outlet />
    </div>
  );
};
