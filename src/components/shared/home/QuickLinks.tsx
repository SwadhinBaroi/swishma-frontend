import React from 'react';

const QuickLinks = () => {
  return (
    <section className="w-full bg-[#0C381B] pt-16 pb-27 text-anotherWhite ">
      <div className="max-w-[1536px] mx-auto px-6 md:px-4 flex  justify-around mid:flex-none  mid:grid mid:grid-cols-4 gap-3 md:gap-8">
        {/* 1st Column - Logo */}
        <div className="mid:flex items-center hidden">
          <img
            src="/assets/icons/logo-body.svg"
            alt="Swish.ma Logo"
            className="w-[202px] h-auto"
          />
        </div>

        {/* 2nd Column */}
        <div className="hidden md:block ">
          <h3 className="font-semibold text-[16px] font-poppins mb-4">
            Swish.ma
          </h3>
          <ul className="space-y-4 ">
            <li className="hover:underline cursor-pointer">Contact</li>
            <li className="hover:underline cursor-pointer">Post a job</li>
            <li className="hover:underline cursor-pointer">Register Company</li>
          </ul>
        </div>

        {/* 3rd Column */}
        <div className="">
          <h3 className="font-semibold text-[16px] font-poppins mb-4">
            Quick Links
          </h3>
          <ul className="space-y-4 ">
            <li className="hover:underline cursor-pointer">
              New Construction & Permits
            </li>
            <li className="hover:underline cursor-pointer">
              Exterior & Garden
            </li>
            <li className="hover:underline cursor-pointer">
              Trades & Specialized Crafts
            </li>
            <li className="hover:underline cursor-pointer">
              Home Services & Installations
            </li>
            <li className="hover:underline cursor-pointer">
              Indoor Renovation
            </li>
          </ul>
        </div>

        {/* 4th Column */}
        <div>
          <h3 className="font-semibold text-[16px] font-poppins mb-4">
            Customer Service
          </h3>
          <p className="">
            09:00 - 16:00 on weekdays. <br /> Closed on weekends
          </p>
          <p className="mt-4 ">
            Send e-post: <br />
            <a href="mailto:info@swish.ma.no" className=" hover:underline">
              info@swish.ma.no
            </a>
          </p>
          <p className="mt-4 ">
            Ring oss: <br />
            <a href="tel:22000930" className=" hover:underline">
              22 00 09 30
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
