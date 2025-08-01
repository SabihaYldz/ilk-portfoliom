import React from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';
import Laptop1 from '../assets/Laptop1.png';
import Laptop2 from '../assets/Laptop2.png';

const Project = () => {
  const { isDark } = useDarkMode();
  
  return (
    <div className="absolute w-[1064px] h-[792px] left-[193px] top-[1856px]">
      {/* Projects Title */}
      <h2 className={`absolute w-[144px] h-[44px] left-[460px] top-0 font-inter font-medium text-[36px] leading-[44px] tracking-[0.01em] transition-colors duration-300 ${
        isDark ? 'text-white' : 'text-[#0A0A14]'
      }`}>
        Projects
      </h2>
      
      {/* Random Jokes Project */}
      <div className="absolute w-[500px] h-[668px] left-0 top-[80px]">
        {/* Background */}
        <div className={`absolute w-[500px] h-[668px] left-0 top-0 rounded-[12px] transition-colors duration-300 ${
          isDark ? 'bg-[#3a3a3a]' : 'bg-[#DDEEFE]'
        }`} />
        {/* Title */}
        <h3 className={`absolute w-[207px] h-[39px] left-[40px] top-[46px] font-['Playfair_Display'] font-bold text-[29px] leading-[39px] tracking-[0.05em] transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          Random Jokes
        </h3>
        {/* Description */}
        <p className={`absolute w-[368px] h-[72px] left-[40px] top-[104px] font-inter font-normal text-[16px] leading-[150%] transition-colors duration-300 ${
          isDark ? 'text-gray-300' : 'text-black'
        }`}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia.
        </p>
        {/* Tech Stack Row 1 */}
        <div className="absolute w-[270px] h-[32px] left-[40px] top-[203px] flex flex-row items-start gap-[9px]">
          <div className={`rounded-[76px] px-[20px] py-[6px] pb-[10px] transition-colors duration-300 ${
            isDark ? 'bg-[#555555]' : 'bg-white'
          }`}>
            <span className={`font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-black'
            }`}>react</span>
          </div>
          <div className={`rounded-[76px] px-[20px] py-[6px] pb-[10px] transition-colors duration-300 ${
            isDark ? 'bg-[#555555]' : 'bg-white'
          }`}>
            <span className={`font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-black'
            }`}>vercel</span>
          </div>
          <div className={`rounded-[76px] px-[20px] py-[6px] pb-[10px] transition-colors duration-300 ${
            isDark ? 'bg-[#555555]' : 'bg-white'
          }`}>
            <span className={`font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-black'
            }`}>axios</span>
          </div>
        </div>
        {/* Tech Stack Row 2 */}
        <div className="absolute w-[91px] h-[32px] left-[40px] top-[245px]">
          <div className={`rounded-[76px] px-[20px] py-[6px] pb-[10px] transition-colors duration-300 ${
            isDark ? 'bg-[#555555]' : 'bg-white'
          }`}>
            <span className={`font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-black'
            }`}>router</span>
          </div>
        </div>
        {/* Links */}
        <span className={`absolute w-[149px] h-[30px] left-[40px] top-[312px] font-inter font-semibold text-[20px] leading-[150%] transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          View on Github
        </span>
        <div className="absolute w-[122px] h-[30px] left-[339px] top-[312px] flex flex-row items-center gap-[4px]">
          <span className="font-inter font-semibold text-[20px] leading-[150%] text-black">Go to app</span>
          <div className="w-[24px] h-[24px] relative">
            <div className="absolute border-2 border-black" style={{left: '20.83%', right: '20.83%', top: '50%', bottom: '50%'}} />
            <div className="absolute border-2 border-black" style={{left: '62.5%', right: '20.83%', top: '33.33%', bottom: '35.42%'}} />
          </div>
        </div>
        {/* Laptop Image */}
        <div className="absolute w-[500px] h-[287px] left-0 top-[425px]">
          <div className="absolute w-[500px] h-[287px] left-0 top-0" style={{backgroundImage: 'url(PngItem_451179.png)'}} />
          <div className="absolute w-[458px] h-[263px] left-[21px] top-[12px]" style={{backgroundImage: `url(${Laptop1})`}} />
        </div>
      </div>
      {/* Are you bored Project */}
      <div className="absolute w-[500px] h-[668px] left-[564px] top-[80px]">
        {/* Background */}
        <div className="absolute w-[500px] h-[668px] left-0 top-0 bg-[#D9F6F1] rounded-[12px]" />
        {/* Title */}
        <h3 className="absolute w-[221px] h-[39px] left-[40px] top-[46px] font-['Playfair_Display'] font-bold text-[29px] leading-[39px] tracking-[0.05em] text-black">
          Are you bored?
        </h3>
        {/* Description */}
        <p className="absolute w-[368px] h-[120px] left-[40px] top-[104px] font-inter font-normal text-[16px] leading-[150%] text-black">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!
        </p>
        {/* Tech Stack Row 1 */}
        <div className="absolute w-[268px] h-[32px] left-[40px] top-[243px] flex flex-row items-start gap-[9px]">
          <div className="bg-white rounded-[76px] px-[20px] py-[6px] pb-[10px]">
            <span className="font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] text-black">react</span>
          </div>
          <div className="bg-white rounded-[76px] px-[20px] py-[6px] pb-[10px]">
            <span className="font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] text-black">redux</span>
          </div>
          <div className="bg-white rounded-[76px] px-[20px] py-[6px] pb-[10px]">
            <span className="font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] text-black">axios</span>
          </div>
        </div>
        {/* Tech Stack Row 2 */}
        <div className="absolute w-[189px] h-[32px] left-[40px] top-[285px] flex flex-row items-start gap-[9px]">
          <div className="bg-white rounded-[76px] px-[20px] py-[6px] pb-[10px]">
            <span className="font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] text-black">router</span>
          </div>
          <div className="bg-white rounded-[76px] px-[20px] py-[6px] pb-[10px]">
            <span className="font-['Playfair_Display'] font-bold text-[16px] leading-[100%] tracking-[0.05em] text-black">vercel</span>
          </div>
        </div>
        {/* Links */}
        <span className="absolute w-[149px] h-[30px] left-[40px] top-[352px] font-inter font-semibold text-[20px] leading-[150%] text-black">
          View on Github
        </span>
        <div className="absolute w-[122px] h-[30px] left-[339px] top-[352px] flex flex-row items-center gap-[4px]">
          <span className="font-inter font-semibold text-[20px] leading-[150%] text-black">Go to app</span>
          <div className="w-[24px] h-[24px] relative">
            <div className="absolute border-2 border-black" style={{left: '20.83%', right: '20.83%', top: '50%', bottom: '50%'}} />
            <div className="absolute border-2 border-black" style={{left: '62.5%', right: '20.83%', top: '33.33%', bottom: '35.42%'}} />
          </div>
        </div>
        {/* Laptop Image */}
        <div className="absolute w-[500px] h-[287px] left-0 top-[425px]">
          <div className="absolute w-[500px] h-[287px] left-0 top-0" style={{backgroundImage: 'url(PngItem_451179.png)'}} />
          <div className="absolute w-[458px] h-[263px] left-[21px] top-[12px]" style={{backgroundImage: `url(${Laptop2})`}} />
        </div>
      </div>
    </div>
  );
};

export default Project;
