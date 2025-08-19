import React from 'react';

type CustomContent = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

const QuoteView = ({ item }: { item: CustomContent }) => {
  return (
    <div className="">
      <div className="text-2xl font-semibold font-roboto font text-blackBold mt-10 mb-8">
        {' '}
        {item.title}{' '}
      </div>
      <div className="mb-5">
        <p> {item?.desc?.[0]} </p>
      </div>
      <div className="mb-5 mt-10 relative flex justify-center">
        <div className="  absolute w-10/12 text-center left-1/2 -translate-x-1/2 top-10 ">
          {item.quote}
        </div>
        <img src="/assets/icons/quoteback.svg" alt="background " />
      </div>
      <div>
        {item?.desc?.slice(1).map((para, idx) => (
          <div key={idx} className="mb-5">
            <p>{para}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuoteView;
