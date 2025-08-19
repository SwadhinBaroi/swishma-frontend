import { Button } from '@/components/ui/button';
import React from 'react';
import { Link } from 'react-router';

const Register = () => {
  return (
    <section className="w-full bg-darkGreen">
      <div className="max-w-[1280px] mx-auto flex items-center justify-center lg:justify-between py-40 lg:py-[222px] px-4">
        {/* Left: Logo */}

        <div className="flex-shrink-0 hidden lg:block">
          <img
            src="/assets/icons/logo-body.svg"
            alt="Swish.ma Logo"
            className="w-[419px] h-auto"
          />
        </div>

        {/* Right: Text content */}
        <div className="flex flex-col lg:items-start items-center max-w-[600px]">
          <h1 className="text-2xl font-semibold font-poppins text-lightGreen mb-4 ">
            Swish.ma
          </h1>
          <h2 className="text-4xl font-semibold font-poppins text-[#F8F8F8] mb-4 text-center">
            Do you want more customers?
          </h2>
          <p className="text-[18px] font-normal font-poppins text-[#F8F8F8] mb-10 text-center">
            Register on Swish.ma and get access to thousands of new jobs every
            single week!
          </p>
          <Link to="/">
            <Button
              variant="ghost"
              className="cursor-pointer font-semibold font-poppins text-[18px] py-[25px] px-[46px] rounded-[4px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors text-textWhite hover:text-textWhite"
            >
              Register
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Register;
