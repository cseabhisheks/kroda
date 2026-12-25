import { useLocation } from 'react-router-dom';
import Header from './Header';
import TextSlider from './TextSlider';
import Footer from './Footer';
import ThemePopup from './ThemePopup';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header />
      {!isHome && <TextSlider />}
      <main key={pathname} className="flex-1 animate-page-enter">
        {children}
      </main>
      {isHome && <TextSlider />}
      <Footer />
      <ThemePopup />
    </div>
  );
}
