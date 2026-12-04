import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {ConnectSection} from './components/ConnectSection';
import {CvModal} from './components/CvModal';
import {EducationAndVision} from './components/EducationAndVision';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {SkillsSection} from './components/SkillsSection';
import {VentureModal} from './components/VentureModal';
import {VenturesSection} from './components/VenturesSection';
import {ThemeProvider} from './context/ThemeContext';
import {VentureItem} from './data/portfolio';

export default function App() {
  const [selectedVenture, setSelectedVenture] = useState<VentureItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
          <a
            href="#main"
            className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>

          <Header onOpenCv={() => setCvOpen(true)} />

          <main id="main">
            <Hero onOpenCv={() => setCvOpen(true)} />
            <AboutSection />
            <SkillsSection />
            <VenturesSection onSelectVenture={(venture) => setSelectedVenture(venture)} />
            <EducationAndVision />
            <ConnectSection />
          </main>

          <Footer onOpenCv={() => setCvOpen(true)} />

          <VentureModal
            venture={selectedVenture}
            onClose={() => setSelectedVenture(null)}
          />

          <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
