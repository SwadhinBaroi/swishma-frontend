import { skillsData } from '@/constants';

type SkillCardProps = {
  title: string;
  description: string;
  skills: string[];
  icon: string;
};

const SkillCard = ({ title, description, skills, icon }: SkillCardProps) => {
  return (
    <div className=" px-3 md:px-15 pt-10 md:pt-15 pb-6 md:pb-9 bg-white shadow rounded break-inside-avoid overflow-hidden mb-10 mx-auto md:w-[618px] border border-lightGreen ">
      <div className="flex gap-2.5 items-center mb-5">
        <img src={icon} alt={title} className="h-9 w-9" />
        <h2 className="text-[16px] font-semibold font-poppins text-blackBold ">
          {title}
        </h2>
      </div>
      <p className="text-[16px] font-normal font-roboto text-[#676767] mb-8">
        {description}
      </p>
      <div className="space-y-2 grid grid-cols-2 ">
        {skills.map((skill, idx) => (
          <div key={idx} className="">
            <p className="w-full  inline-block text-[15px] md:text-[16px] font-semibold font-roboto mb-4 md:mb-6 text-grayNormal">
              {skill}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ShowingCategories = () => {
  return (
    <div className="max-w-[1296px] mx-2 md:mx-auto lg:[column-gap:60px]  lg:columns-2 flex-col mt-17.5 mb-25 md:mb-30 lg:!mb-[205px]">
      {skillsData.map((item, index) => (
        <SkillCard
          key={index}
          title={item.title}
          description={item.desc}
          skills={item.skills}
          icon={item.icon}
        />
      ))}
    </div>
  );
};

export default ShowingCategories;
