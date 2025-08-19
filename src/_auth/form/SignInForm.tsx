import React from 'react';
import LogForm from '@/components/shared/LogForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';

const SignUpForm = () => {
  return (
    // <main className="flex w-full">
    //   {/* Left Section - Logo */}
    //   <section className="flex-1 bg-darkGreen relative hidden lg:block">
    //     <div className="flex items-center justify-center h-screen sticky top-0">
    //       <img
    //         src="/assets/icons/logo-body.svg"
    //         alt="logo-main"
    //         className="w-[500px] h-[100px]"
    //       />
    //     </div>
    //   </section>
    //   {/* Right Section - Sign Up Form */}
    //   <section className="flex-1 bg-mainBg flex items-center justify-center min-h-screen">
    //     <div className="w-full max-w-[534px]">
    //       <div className="flex justify-center mt-10 mb-6">
    //         <img
    //           src="/assets/icons/logo-main.svg"
    //           alt="logo-main"
    //           className="w-[328px] h-[66px]"
    //         />
    //       </div>

    //       <header className="mb-11 text-center">
    //         <h2 className="text-[32px] font-lato text-lightGreen font-normal">
    //           WelCome Back!
    //         </h2>
    //       </header>
    <main className="flex w-full bg-mainBg">
      {/* Left Section - Logo */}
      <section className="flex-1 bg-darkGreen relative hidden lg:block">
        <div className="flex items-center justify-center h-screen sticky top-0">
          <img
            src="/assets/icons/logo-body.svg"
            alt="logo-main"
            className="w-[500px] h-[100px]"
          />
        </div>
      </section>
      {/* Right Section - Sign Up Form */}
      <section className="flex-1 bg-mainBg flex items-center justify-center min-h-screen">
        <div className="w-full max-w-[534px] ">
          <div className="flex justify-center mt-10 mb-6">
            <img
              src="/assets/icons/logo-main.svg"
              alt="logo-main"
              className="md:w-[328px] md:h-[66px] w-[300px] h-[58px]"
            />
          </div>

          <header className="mb-11 text-center">
            <h2 className="md:text-[32px] text-[28px] font-lato text-lightGreen font-normal">
              Welcome Back!
            </h2>
          </header>

          <LogForm />

          <p className="text-[17px] md:text-[18px] font-normal font-lato text-center mb-11 ">
            Don't have an account?{' '}
            <Link to="/sign-up">
              <span className="underline cursor-pointer text-[17px] md:text-[18px] font-semibold text-lightGreen">
                Sign Up
              </span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default SignUpForm;
