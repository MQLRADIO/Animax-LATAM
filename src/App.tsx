import { CommunityAndSupport } from './components/CommunityAndSupport';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100">
      <Navbar />

      <main>
        <HeroSection />
        <CommunityAndSupport />
      </main>

      <Footer />
    </div>
  );
}
