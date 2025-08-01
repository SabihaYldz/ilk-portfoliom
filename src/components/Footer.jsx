import React from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';

const Footer = () => {
  const { isDark } = useDarkMode();
  
  return (
    <div className="absolute w-[758px] h-[137px] left-[341px] top-[2777px]">
      {/* Mavi rectangle */}
      <div className="absolute w-[275px] h-[18px] left-[211px] top-[49px] bg-[#82BBFF] rounded-[4px]" />
      
      {/* Ana metin */}
      <div className={`absolute w-[541px] h-[126px] left-0 top-[7px] font-inter font-medium text-[42px] leading-[150%] text-right tracking-[0.01em] transition-colors duration-300 ${
        isDark ? 'text-white' : 'text-[#0A0A14]'
      }`}>
        Let's work together on your next product.
      </div>
      
      {/* Linkler */}
      <div className="absolute w-[158px] h-[137px] left-[600px] top-0 flex flex-col justify-center items-start gap-0">
        <span className="w-[78px] h-[36px] font-inter font-medium text-[24px] leading-[150%] text-[#1769FF] flex-none order-0">
          Github
        </span>
        <span className={`w-[158px] h-[36px] font-inter font-medium text-[24px] leading-[150%] flex-none order-1 transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-[#0A0A14]'
        }`}>
          Personal Blog
        </span>
        <span className="w-[97px] h-[36px] font-inter font-medium text-[24px] leading-[150%] text-[#0077B5] flex-none order-2">
          Linkedin
        </span>
        <span className="w-[62px] h-[29px] font-inter font-medium text-[24px] leading-[29px] text-[#AF0C48] flex-none order-3">
          Email
        </span>
      </div>
    </div>
  );
};

export default Footer;