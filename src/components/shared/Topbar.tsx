import LanguageDropdown from './LanguageDropdown';
import { Button } from '../ui/button';

import SheetNav from './SheetNav';
import { Link } from 'react-router';

const Topbar = () => {
  return (
    <section className="w-full bg-white ">
      <div className="px-3 md:px-6 py-[10px] flex items-center justify-between">
        {/* Left: Logo */}
        <Link to="/">
          <img
            src="/assets/icons/logo-main.svg"
            alt="Logo"
            className="h-8 w-40 mdj:h-10 md:w-50"
          />
        </Link>

        {/* Right: Nav Options */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <LanguageDropdown />

          {/* Register Company */}
          <Link
            to="/my-post"
            className=" hidden md:block font-normal font-poppins text-[16px] px-2"
          >
            My Post
          </Link>
          <Link
            to="/"
            className=" hidden md:block font-normal font-poppins text-[16px] px-1"
          >
            Register a company
          </Link>

          {/* Post a Job Button */}
          <Link to="/post-job">
            <Button
              variant="ghost"
              className="box-border hidden md:flex font-normal font-poppins text-[16px] py-[24px] px-[22px] mx-2 rounded-[4px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors text-textWhite hover:text-textWhite cursor-pointer"
            >
              Post a Job
            </Button>
          </Link>
          {/* User Profile Pic */}
          <div className=" md:w-22 md:h-12 border rounded-full border-[#CFD2D9] py-1 px-2 md:py-2 md:px-3 md:box-border">
            <SheetNav />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Topbar;
