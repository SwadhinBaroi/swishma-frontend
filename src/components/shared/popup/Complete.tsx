import { Button } from '@/components/ui/button';

import { Link } from 'react-router';

type CompletePageProps = {
  handleNextFn: () => void;
};

const Complete = ({ handleNextFn }: CompletePageProps) => {
  return (
    <div className="flex flex-col items-center md:flex-none">
      <div className="flex justify-center m-10">
        <img
          src="/assets/icons/frame.svg"
          alt="Complete"
          className="w-[130px] h-[130px] md:w-[142jpx] md:h-[142px]"
        />
      </div>
      <h3 className="text-center font-semibold font-roboto text-[24px] md:text-[27px] pb-5">
        You Job has been posted
      </h3>

      <Link to="/">
        <Button
          onClick={handleNextFn}
          type="submit"
          className="md:w-[577px] md:h-[55px] w-[350px]  h-[50px] font-roboto font-medium text-[18px] md:text-[20px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] "
        >
          Go to Home
        </Button>
      </Link>
    </div>
  );
};

export default Complete;
