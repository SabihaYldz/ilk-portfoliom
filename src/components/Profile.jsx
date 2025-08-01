import React from "react";
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Profile = () => {
  const { isDark } = useDarkMode();
  const { t } = useLanguage();
  
  return (
    <div className="absolute w-[1440px] h-[546px] left-0 top-[1228px]">
      {/* Background */}
      <div className={`absolute w-[1440px] h-[546px] left-0 top-0 transition-colors duration-300 ${
        isDark ? 'bg-[#2a2a2a]' : 'bg-[#F4F4F4]'
      }`} />
      
      {/* Profile Title */}
      <div className="absolute w-[113px] h-[44px] left-[663px] top-[72px]">
        <span className={`font-inter font-medium text-[36px] leading-[44px] tracking-[0.01em] transition-colors duration-300 ${
          isDark ? 'text-white' : 'text-black'
        }`}>{t('profile')}</span>
      </div>
      
      {/* Card */}
      <div className="absolute w-[508px] h-[322px] left-[193px] top-[152px]">
        {/* Card Shadow */}
        <div className="absolute w-[500px] h-[313px] left-[8px] top-[9px] bg-[rgba(82,82,82,0.5)] rounded-[12px]" />
        
        {/* Card Background */}
        <div className={`absolute w-[500px] h-[313px] left-0 top-0 rounded-[12px] transition-colors duration-300 ${
          isDark ? 'bg-[#3a3a3a]' : 'bg-white'
        }`} />
        
        {/* Basic Information Title */}
        <div className="absolute w-[197px] h-[32px] left-[41px] top-[36px]">
          <span className="font-['Playfair_Display'] font-normal text-[24px] leading-[32px] tracking-[0.01em] text-[#EA2678]">Basic Information</span>
        </div>
        
        {/* Left Column - Labels */}
        <div className="absolute w-[139px] h-[176px] left-[41px] top-[101px]">
          <div className={`font-inter font-semibold text-[18px] leading-[22px] tracking-[0.01em] transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-black'
          }`}>
            Doğum tarihi<br/>
            İkamet Şehri<br/>
            Eğitim Durumu<br/>
            Tercih Ettiği Rol
          </div>
        </div>
        
        {/* Right Column - Values */}
        <div className="absolute w-[207px] h-[176px] left-[202px] top-[100px]">
          <div className={`font-inter font-normal text-[18px] leading-[22px] tracking-[0.01em] transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-black'
          }`}>
            24.03.1996<br/>
            Ankara<br/>
            Hacettepe Ünv. Biyoloji<br/>
            Lisans, 2016<br/>
            Frontend, UI
          </div>
        </div>
      </div>
      
      {/* About Section */}
      <div className="absolute w-[476px] h-[241px] left-[748px] top-[189px]">
        {/* Blue Rectangle */}
        <div className="absolute w-[90px] h-[18px] left-0 top-[18px] bg-[#82BBFF] rounded-[4px]" />
        
        {/* About me Title */}
        <div className="absolute w-[105px] h-[32px] left-[11px] top-0">
          <span className={`font-['Playfair_Display'] font-normal text-[24px] leading-[32px] tracking-[0.01em] transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-black'
          }`}>About me</span>
        </div>
        
        {/* About Text */}
        <div className="absolute w-[467px] h-[189px] left-[9px] top-[52px]">
          <span className={`font-inter font-normal text-[18px] leading-[150%] tracking-[0.01em] transition-colors duration-300 ${
            isDark ? 'text-gray-300' : 'text-black'
          }`}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia. Minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!
          </span>
        </div>
      </div>
    </div>
  );
};

export default Profile;