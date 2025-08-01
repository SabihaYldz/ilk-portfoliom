import LaptopluKiz from '../assets/LaptopluKiz.png';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { isDark } = useDarkMode();
  const { t } = useLanguage();
  
  return (
    <div className={`relative w-full h-screen transition-colors duration-300 ${
      isDark ? 'bg-[#1a1a1a]' : 'bg-[#F8F8F8]'
    }`}>
      {/* Dark/Light Mode Toggle */}
      

      {/* Main Content */}
      <div className="absolute left-[295px] top-[150px]">
        <div className="space-y-6">
          <h1 className={`text-[48px] font-medium leading-[58px] transition-colors duration-300 ${
            isDark ? 'text-white' : 'text-[#0A0A14]'
          }`}>
            {t('hi')}
          </h1>
          <div className="space-y-2">
            <p className={`text-[24px] font-medium leading-[36px] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-[#0A0A14]'
            }`}>
              {t('intro1')}
            </p>
            <p className={`text-[24px] font-medium leading-[36px] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-[#0A0A14]'
            }`}>
              {t('intro2')}
            </p>
            <p className={`text-[24px] font-medium leading-[36px] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-[#0A0A14]'
            }`}>
              {t('intro3')}
            </p>
            <p className={`text-[24px] font-medium leading-[36px] transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-[#0A0A14]'
            }`}>
              <span className="text-[#EA2678]">{t('intro4')}</span>
            </p>
          </div>
          {/* Social Links */}
          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center gap-2">
              <span className={`text-[24px] font-bold transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-[#0A0A14]'
              }`}>in</span>
              <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                isDark ? 'bg-white' : 'bg-[#0A0A14]'
              }`}>
                <svg className={`w-[20px] h-[20px] transition-colors duration-300 ${
                  isDark ? 'fill-black' : 'fill-white'
                }`} viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
            </div>
          </div>
          {/* Status */}
          <div className="space-y-2 mt-8">
            <p className="text-[16px] text-[#777777] leading-[24px]">
              {t('currentlyFreelancing')}
            </p>
            <p className="text-[16px] text-[#777777] leading-[24px]">
              {t('inviteMe')}
            </p>
          </div>
        </div>
      </div>
      {/* Sağdaki Fotoğraf */}
      <div className="absolute right-[100px] top-[100px]">
        <div className="relative">
          <img 
            src={LaptopluKiz} 
            alt="Almila working on laptop" 
            className="w-[400px] h-auto rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;