import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Profile from './components/Profile';
import Project from './components/Project';
import Skills from './components/Skills';

function App() {
  return (
    <div className="relative w-[1440px] min-h-screen bg-white dark:bg-[#181824] text-gray-900 dark:text-white transition-colors duration-300 mx-auto overflow-x-hidden">
      <Header />
      <Hero />
      <Skills />
      <Profile />
      <Project />
      <Footer />
    </div>
  );
}

export default App;