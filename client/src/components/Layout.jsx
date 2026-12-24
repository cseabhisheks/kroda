import Header from './Header';
import TextSlider from './TextSlider';
import Footer from './Footer';
import ThemePopup from './ThemePopup';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header />
      <TextSlider />
      <main className="flex-1">{children}</main>
      <Footer />
      <ThemePopup />
    </div>
  );
}
