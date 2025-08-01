import React from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';
import JavaScriptLogo from '../assets/Logo/JavaScript.png';
import ReactLogo from '../assets/Logo/React.png';
import ReduxLogo from '../assets/Logo/Redux.svg';
import NodeLogo from '../assets/Logo/Node.png';
import VsCodeLogo from '../assets/Logo/VsCode.png';
import FigmaLogo from '../assets/Logo/figma.png';

const Skills = () => {
  const { isDark } = useDarkMode();
  
  return (
    <div className="absolute w-[942px] h-[280px] left-[259px] top-[818px]">
      {/* Skills Title */}
      <h2 className={`absolute w-[122px] h-[58px] left-[399px] top-0 font-inter font-medium text-[48px] leading-[58px] tracking-[0.01em] transition-colors duration-300 ${
        isDark ? 'text-white' : 'text-[#0A0A14]'
      }`}>
        SKILLS
      </h2>
      {/* Skill Boxes */}
      <div className="absolute w-[942px] h-[166px] left-0 top-[114px] flex flex-row flex-wrap items-start content-start gap-[35px]">
        {/* JavaScript */}
        <div className="flex flex-col items-center gap-[10px] w-[146px] h-[166px] flex-none order-0">
          <div className="w-[120px] h-[120px] rounded-[6px]" style={{backgroundImage: `url(${JavaScriptLogo})`}} />
          <span className={`w-[146px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            JavaScript
          </span>
        </div>
        {/* React */}
        <div className="flex flex-col items-center gap-[10px] w-[120px] h-[166px] flex-none order-1">
          <div className="w-[120px] h-[120px] rounded-[6px]" style={{backgroundImage: `url(${ReactLogo})`}} />
          <span className={`w-[80px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            REACT
          </span>
        </div>
        {/* Redux */}
        <div className="flex flex-col items-center gap-[10px] w-[120px] h-[166px] flex-none order-2">
          <div className="relative w-[120px] h-[120px]">
            <div className="absolute w-[120px] h-[120px] left-0 top-0 bg-[#764ABC] rounded-[6px]" />
            <div className="absolute w-[85px] h-[85px] left-[17px] top-[17px]" style={{backgroundImage: `url(${ReduxLogo})`}} />
          </div>
          <span className={`w-[81px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            REDUX
          </span>
        </div>
        {/* Node */}
        <div className="flex flex-col items-center gap-[10px] w-[120px] h-[166px] flex-none order-3">
          <div className="w-[120px] h-[120px] rounded-[6px]" style={{backgroundImage: `url(${NodeLogo})`}} />
          <span className={`w-[69px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            NODE
          </span>
        </div>
        {/* VS Code */}
        <div className="flex flex-col items-center gap-[10px] w-[120px] h-[166px] flex-none order-4">
          <div className="relative w-[120px] h-[120px]">
            <div className="absolute w-[120px] h-[120px] left-0 top-0 bg-[#038FD6] rounded-[6px]" />
            <div className="absolute w-[85px] h-[85px] left-[17px] top-[17px]" style={{backgroundImage: `url(${VsCodeLogo})`}} />
          </div>
          <span className={`w-[107px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            VS CODE
          </span>
        </div>
        {/* Figma */}
        <div className="flex flex-col items-center gap-[10px] w-[120px] h-[166px] flex-none order-5">
          <div className="w-[120px] h-[120px] rounded-[6px]" style={{backgroundImage: `url(${FigmaLogo})`}} />
          <span className={`w-[77px] h-[36px] font-inter font-medium text-[24px] leading-[150%] uppercase text-center transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-[#777777]'
          }`}>
            FIGMA
          </span>
        </div>
      </div>
    </div>
  );
};

export default Skills;
