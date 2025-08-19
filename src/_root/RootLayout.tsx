import Bottombar from '@/components/shared/Bottombar';
import Topbar from '@/components/shared/Topbar';
import React from 'react';
import { Outlet } from 'react-router';

const RootLayout = () => {
  return (
    <main className="w-full">
      <Topbar />
      <section>
        <Outlet />
      </section>
      <Bottombar />
    </main>
  );
};

export default RootLayout;
