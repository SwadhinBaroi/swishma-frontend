import React from 'react';

type CustomContent = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

const ArrayCustomView = ({ item }: { item: CustomContent }) => {
  return (
    <div className="bg-mainBg py-5 px-7 rounded-[8px]">
      <div className="text-2xl font-semibold font-roboto font text-blackBold mt-10 mb-8">
        {' '}
        {item.title}{' '}
      </div>
      <ul className="list-disc ml-6 mb-5">
        {item?.arrayInfoCustom?.map((para, idx) => (
          <li key={idx} className="mt-2">
            <p>{para}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ArrayCustomView;
