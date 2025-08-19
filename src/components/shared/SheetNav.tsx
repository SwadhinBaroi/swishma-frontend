import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet';
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import SheetLogin from './SheetLogin';
import { categories } from '@/constants';

type Subcategory = string;
type Category = {
  title: string;
  subcategories: Subcategory[];
};

const SheetNav = () => {
  const [currentSubCategory, setCurrentSubCategory] = useState<Category | null>(
    null
  );
  const [triggerSubCategory, setTriggerSubCategory] = useState<boolean>(false);
  const [open, setOpen] = useState(false);

  const handleCategories = (item: Category | null) => {
    setCurrentSubCategory(item);
    setTriggerSubCategory((prev) => !prev);
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      console.log('Sheet closed!');
      setTriggerSubCategory(false);
      setCurrentSubCategory(null);
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger className="flex items-center justify-center gap-4 cursor-pointer">
        <Menu className="h-4 w-4" />
        <img
          src="/assets/icons/user.svg" // Replace with your path
          alt="User"
          className="w-7 h-7 md:w-8 md:h-8 rounded-full object-cover cursor-pointer"
        />
      </SheetTrigger>
      <SheetContent side="right" className="w-[380px] md:w-[440px] z-9999">
        {!triggerSubCategory ? (
          <>
            <SheetLogin />
            <div className="px-2">
              <h2 className="font-poppins font-semibold text-2xl text-[#101F41] mb-8 mt-3 mx-4">
                Categories
              </h2>
              <ul className="mx-4">
                {categories.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleCategories(item)}
                    className="flex justify-between cursor-pointer"
                  >
                    <li className="font-poppins font-medium text-[16px] mb-6">
                      {item.title}
                    </li>
                    <ChevronRight className="h-4 w-4 text-lightGreen" />
                  </div>
                ))}
              </ul>
            </div>
            <div className="h-px bg-[#CFD2D9] w-9/10 mx-auto" />
            <div className="px-2 mt-5 mx-4">
              <div className="flex justify-between cursor-pointer">
                <Link
                  to="/my-post"
                  className="font-poppins font-medium text-[16px] mb-6"
                >
                  My Post
                </Link>
                <ChevronRight className="h-4 w-4 text-lightGreen" />
              </div>
              <div className="flex justify-between cursor-pointer">
                <Link
                  to="/message"
                  className="font-poppins font-medium text-[16px] mb-6"
                >
                  Message
                </Link>
                <ChevronRight className="h-4 w-4 text-lightGreen" />
              </div>
            </div>
          </>
        ) : (
          <div>
            <div
              onClick={() => handleCategories(null)}
              className="inline-block"
            >
              <ChevronLeft className="mt-3 ml-3" />
            </div>
            <div>
              <ul className="px-2 mt-6 mx-4">
                <h3 className=" font-poppins font-semibold text-xl mb-8">
                  {currentSubCategory?.title}
                </h3>
                {currentSubCategory?.subcategories.map((subItem, index) => (
                  <li
                    key={index}
                    className="font-roboto font-medium text-[16px] text-[#404C67] mb-6"
                  >
                    {subItem}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default SheetNav;
