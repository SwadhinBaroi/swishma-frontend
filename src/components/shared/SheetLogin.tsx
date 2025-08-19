import React from 'react';
import { Link } from 'react-router';

const SheetLogin = () => {
  return (
    <>
      <Link
        to="/sign-in"
        className="flex items-center justify-start mt-16 mx-4 mb-0 cursor-pointer"
      >
        <img
          src="/assets/icons/user.svg" // Replace with your path
          alt="User"
          className="w-10 h-10 rounded-full object-cover cursor-pointer my-4 mx-2"
        />
        <span className="font-poppins font-normal text-[18px]">Log in</span>
      </Link>
      <div className="h-px bg-[#CFD2D9] w-9/10 mx-auto" />
      <div className="flex flex-col items-start justify-start mx-4 my-4 px-2 cursor-pointer gap-7">
        <Link
          to=""
          className="font-poppins font-semibold text-xl cursor-pointer text-[#365FC0]"
        >
          Post a job
        </Link>
        <Link
          to=""
          className="font-poppins font-semibold text-xl cursor-pointer text-[#365FC0]"
        >
          Register Your Business
        </Link>
      </div>
      <div className="h-px bg-[#CFD2D9] w-9/10 mx-auto" />
    </>
  );
};

export default SheetLogin;
