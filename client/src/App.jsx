import { useState } from "react";
import Navbar from "./components/Navbar";
import Portrait3DHero from "./components/Portrait3DHero";
import ManifestoMarquee from "./components/ManifestoMarquee";
import SelectedWork from "./components/SelectedWork";
import Capabilities from "./components/Capabilities";
import ApproachBackground from "./components/ApproachBackground";
import Footer from "./components/Footer";
import StarfieldBackground from "./components/StarfieldBackground";
import ResumeModal from "./components/ResumeModal";
import DirectChatModal from "./components/DirectChatModal";

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050507] text-white selection:bg-[#4f7df3]/30 selection:text-white">
      <StarfieldBackground />

      <div className="relative z-10 bg-transparent">
        <Navbar
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <main className="bg-transparent">
          <Portrait3DHero
            onOpenContact={() => setContactOpen(true)}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ManifestoMarquee />
          <SelectedWork />
          <Capabilities />
          <ApproachBackground />
        </main>
        <Footer onOpenContact={() => setContactOpen(true)} />
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <DirectChatModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}