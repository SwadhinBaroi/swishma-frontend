import React from 'react';

type CustomContent = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

const OnlyDescView = ({ item }: { item: CustomContent }) => {
  return (
    <div className="">
      <div className="text-2xl font-semibold font-roboto font text-blackBold mt-10 mb-8">
        {' '}
        {item.title}{' '}
      </div>
      <div>
        {item?.desc?.map((para, idx) => (
          <div key={idx} className="mb-5">
            <p>{para}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OnlyDescView;
