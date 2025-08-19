import React from 'react';

type CustomContent = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

const ArrayView = ({ item }: { item: CustomContent }) => {
  return (
    <>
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
      <ul className="list-disc ml-6 mb-5">
        {item?.arrayInfo?.map((para, idx) => (
          <li key={idx} className="mt-2">
            <p>{para}</p>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ArrayView;
