import React, { useEffect, useState } from 'react';
import ArrayCustomView from '../differentObjectViewing/ArrayCustomView';
import ArrayView from '../differentObjectViewing/ArrayView';
import ImageView from '../differentObjectViewing/ImageView';
import QuoteView from '../differentObjectViewing/QuoteView';
import OnlyDescView from '../differentObjectViewing/OnlyDescView';

type CustomContent = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

const renderItem = (item: CustomContent) => {
  if (item?.arrayInfoCustom) {
    return <ArrayCustomView item={item} />;
  } else if (item?.arrayInfo) {
    return <ArrayView item={item} />;
  } else if (item?.image) {
    return <ImageView item={item} />;
  } else if (item?.quote) {
    return <QuoteView item={item} />;
  } else {
    return <OnlyDescView item={item} />;
  }
};

const WorkDescription = ({ data = [] }: { data: CustomContent[] }) => {
  const [details, setDetails] = useState<CustomContent[]>([]);
  useEffect(() => {
    setDetails(data);
  }, [data]);
  return (
    <div className="font-normal font-poppins text-base text-grayNormal">
      {details.map((item, index) => (
        <div key={index}>{renderItem(item)}</div>
      ))}
    </div>
  );
};

export default WorkDescription;
