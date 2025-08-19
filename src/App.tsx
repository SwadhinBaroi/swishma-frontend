import React from 'react';

import './App.css';
import { Route, Routes } from 'react-router';
import AuthLayout from './_auth/AuthLayout';
import RootLayout from './_root/RootLayout';
import {
  ConfirmPass,
  ForgotPass,
  SignInForm,
  SignUpForm,
  VerifyForm,
} from './_auth/form';
import {
  AllCategories,
  Home,
  JobPostPopUp,
  MyPost,
  PostJob,
} from './_root/pages';
import WorkDetails from './_root/pages/WorkDetails';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <main className="flex h-full">
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/sign-up" element={<SignUpForm />} />
          <Route path="/sign-in" element={<SignInForm />} />
          <Route path="/forgot-password" element={<ForgotPass />} />
          <Route path="/verify-form" element={<VerifyForm />} />
          <Route path="/confirm-password" element={<ConfirmPass />} />
        </Route>

        {/* Private Routes */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/all-categories" element={<AllCategories />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/postjob-popup" element={<JobPostPopUp />} />
          <Route path="/my-post" element={<MyPost />} />
          <Route path="/trades/:works" element={<WorkDetails />} />
        </Route>
      </Routes>
    </main>
  );
}

export default App;
