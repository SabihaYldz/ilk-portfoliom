import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation data
export const translations = {
  en: {
    // Header
    darkMode: 'DARK MODE',
    lightMode: 'LIGHT MODE',
    switchToTurkish: 'TÜRKÇE\'YE GEÇ',
    
    // Hero
    hi: 'HI! 👋',
    intro1: 'I\'m Almila. I\'m a full-stack',
    intro2: 'developer. I can craft solid and',
    intro3: 'scalable frontend products.',
    intro4: 'Let\'s meet!',
    currentlyFreelancing: 'Currently Freelancing for UX, UI, & Web Design Project.',
    inviteMe: 'Invite me to join your team → pratamaiosi@gmail.com',
    
    // Skills
    skills: 'Skills',
    
    // Profile
    profile: 'Profile',
    basicInformation: 'Basic Information',
    birthDate: 'Birth Date',
    residenceCity: 'Residence City',
    educationStatus: 'Education Status',
    preferredRole: 'Preferred Role',
    birthDateValue: '24.03.1996',
    residenceCityValue: 'Ankara',
    educationValue1: 'Hacettepe Unv. Biology',
    educationValue2: 'Bachelor, 2016',
    preferredRoleValue: 'Frontend, UI',
    aboutMe: 'About me',
    aboutMeText: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia. Minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!',
    
    // Projects
    projects: 'Projects',
    randomJokes: 'Random Jokes',
    projectDescription: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia.',
    viewOnGithub: 'View on Github',
    goToApp: 'Go to app',
    
    // Footer
    footerText: 'Let\'s work together on your next product.',
    github: 'Github',
    personalBlog: 'Personal Blog',
    linkedin: 'Linkedin',
    email: 'Email'
  },
  tr: {
    // Header
    darkMode: 'KARANLIK MOD',
    lightMode: 'AYDINLIK MOD',
    switchToTurkish: 'İNGİLİZCE\'YE GEÇ',
    
    // Hero
    hi: 'MERHABA! 👋',
    intro1: 'Ben Almila. Full-stack',
    intro2: 'geliştiriciyim. Sağlam ve',
    intro3: 'ölçeklenebilir frontend ürünleri yapabilirim.',
    intro4: 'Tanışalım!',
    currentlyFreelancing: 'Şu anda UX, UI ve Web Tasarım Projesi için Freelance çalışıyorum.',
    inviteMe: 'Beni ekibinize davet edin → pratamaiosi@gmail.com',
    
    // Skills
    skills: 'Yetenekler',
    
    // Profile
    profile: 'Profil',
    basicInformation: 'Temel Bilgiler',
    birthDate: 'Doğum tarihi',
    residenceCity: 'İkamet Şehri',
    educationStatus: 'Eğitim Durumu',
    preferredRole: 'Tercih Ettiği Rol',
    birthDateValue: '24.03.1996',
    residenceCityValue: 'Ankara',
    educationValue1: 'Hacettepe Ünv. Biyoloji',
    educationValue2: 'Lisans, 2016',
    preferredRoleValue: 'Frontend, UI',
    aboutMe: 'Hakkımda',
    aboutMeText: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia. Minima accusamus ratione soluta aperiam sit voluptate? Dicta quod deserunt quam temporibus cumque magnam!',
    
    // Projects
    projects: 'Projeler',
    randomJokes: 'Rastgele Şakalar',
    projectDescription: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia.',
    viewOnGithub: 'Github\'da Görüntüle',
    goToApp: 'Uygulamaya Git',
    
    // Footer
    footerText: 'Bir sonraki ürününüzde birlikte çalışalım.',
    github: 'Github',
    personalBlog: 'Kişisel Blog',
    linkedin: 'Linkedin',
    email: 'E-posta'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'tr' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
