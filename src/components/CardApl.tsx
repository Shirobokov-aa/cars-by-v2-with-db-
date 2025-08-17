import React from 'react';
import Image from 'next/image';

const Card = () => {
  return (
    <div className="relative flex justify-center h-[600px] w-[320px]  border-4 border-black rounded-2xl bg-gray-50" style={{boxShadow: '5px 5px 2.5px 6px rgb(209, 218, 218)'}}>
      <Image src="/img/about-img.png" alt="Logo" width={550} height={30} className="object-contain" />
      <span className="border border-black bg-black w-20 h-2 rounded-br-xl rounded-bl-xl" />
      <span className="absolute -right-2 top-14  border-4 border-black h-7 rounded-md" />
      <span className="absolute -right-2 bottom-36  border-4 border-black h-10 rounded-md" />
    </div>
  );
}

export default Card;
