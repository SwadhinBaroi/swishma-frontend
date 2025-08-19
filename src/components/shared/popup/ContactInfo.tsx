import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type ContactInfoPageProps = {
  handleNextFn: () => void;
};

const ContactInfo = ({ handleNextFn }: ContactInfoPageProps) => {
  return (
    <div className="flex flex-col items-center md:flex-none">
      <h3 className="text-center font-semibold font-roboto text-[24px] md:text-[27px] pb-5">
        What do you need help with?
      </h3>
      <Input
        placeholder="Email"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />
      <Input
        placeholder="Telephone number"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />
      <Input
        placeholder="First Name"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />
      <Input
        placeholder="Surname"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />
      <Input
        placeholder="Mission Address"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />
      <Input
        placeholder="Postal Code"
        className="md:w-[577px] md:h-[55px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-10 font-roboto placeholder:font-roboto placeholder:text-[16px] "
      />

      <Button
        onClick={handleNextFn}
        type="submit"
        className="md:w-[577px] md:h-[55px] w-[350px]  h-[50px] font-roboto font-medium text-[18px] md:text-[20px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] "
      >
        Complete
      </Button>
    </div>
  );
};

export default ContactInfo;
