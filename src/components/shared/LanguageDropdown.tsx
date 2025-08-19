import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';

const LanguageDropdown = () => {
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className=" focus-visible:outline-white ">
          <Button
            variant="ghost"
            className="font-normal font-poppins text-[15px] md:text-[16px] p-2"
          >
            English{' '}
            <img
              src="/assets/icons/arrow-down-01.svg"
              alt="↓"
              height={24}
              width={24}
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-[12px]">
          <DropdownMenuItem>English</DropdownMenuItem>
          <DropdownMenuItem>Français</DropdownMenuItem>
          <DropdownMenuItem>العربية</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default LanguageDropdown;

<img src="/assets/icons/arrow-down-01.svg" alt="↓" height={24} width={24} />;
