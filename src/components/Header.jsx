import { useState } from 'react';
import { useDarkMode } from '../contexts/DarkModeContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const { isDark, toggleDarkMode } = useDarkMode();
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <div className="absolute top-0 right-0 px-6 py-4 flex gap-3 items-center bg-transparent text-[#000] dark:text-[#fff] text-sm z-50">
      {/* Dark Mode Tasarımı */}
      <button
        onClick={toggleDarkMode}
        style={{
          width: 167,
          height: 24,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        {/* Rectangle 1 */}
        <span
          style={{
            position: 'absolute',
            width: 55,
            height: 24,
            left: 0,
            top: 0,
            background: isDark ? '#777777' : '#E92577',
            borderRadius: 100,
            transform: 'matrix(-1, 0, 0, 1, 0, 0)',
            zIndex: 1,
            transition: 'background 0.3s ease',
          }}
        />
        {/* Ellipse 1 */}
        <span
          style={{
            position: 'absolute',
            width: 15,
            height: 16,
            left: isDark ? 5 : 35,
            top: 4,
            background: '#FFE86E',
            borderRadius: '50%',
            transform: 'matrix(-1, 0, 0, 1, 0, 0)',
            zIndex: 2,
            transition: 'left 0.3s ease',
          }}
        />
        {/* Ellipse 2 */}
        <span
          style={{
            position: 'absolute',
            width: 2,
            height: 2,
            left: 50,
            top: 11,
            background: isDark ? '#777777' : '#E92577',
            borderRadius: '50%',
            transform: 'matrix(-1, 0, 0, 1, 0, 0)',
            zIndex: 3,
            transition: 'background 0.3s ease',
          }}
        />
        {/* DARK MODE Yazısı */}
        <span
          style={{
            position: 'absolute',
            width: 103,
            height: 18,
            left: 64,
            top: 3,
            opacity: 1,
            fontFamily: 'Inter, sans-serif',
            fontStyle: 'normal',
            fontWeight: 700,
            fontSize: 13, // Yazı boyutu küçültüldü
            lineHeight: '16px',
            letterSpacing: '0.1em',
            color: '#777777',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            transform: 'rotate(0deg)',
          }}
        >
          {isDark ? t('lightMode') : t('darkMode')}
        </span>
      </button>

      <span
        style={{
          color: '#C0C0C0',
          fontSize: 18,
          fontWeight: 700,
          margin: '0 12px',
          userSelect: 'none',
        }}
      >
        |
      </span>

      <button
        onClick={toggleLanguage}
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          padding: 10,
          gap: 10,
          width: 158,
          height: 38,
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          flex: 'none',
          order: 2,
          flexGrow: 0,
        }}
      >
        <span
          style={{
            width: 138,
            height: 18,
            fontFamily: 'Inter, sans-serif',
            fontStyle: 'normal',
            fontWeight: 700,
            fontSize: 13,
            lineHeight: '16px',
            letterSpacing: '0.1em',
            color: '#E92577',
            flex: 'none',
            order: 0,
            flexGrow: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {t('switchToTurkish')}
        </span>
      </button>
    </div>
  );
}