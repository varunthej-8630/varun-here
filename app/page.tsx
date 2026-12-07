import { Hero } from "./components/hero";
import { BuilderIntro } from "./components/builder-intro";
import { CustosShowcase } from "./components/custos-showcase";
import { HomiesShowcase } from "./components/homies-showcase";
import { LabShowcase } from "./components/lab-showcase";
import { JourneyTimeline } from "./components/journey-timeline";
import { PrinciplesShowcase } from "./components/principles-showcase";
import { ToolboxShowcase } from "./components/toolbox-showcase";
import { AiNative } from "./components/ai-native";
import { NotesPreview } from "./components/notes-preview";
import { Currently } from "./components/currently";
import { ContactSection } from "./components/contact-section";

export default function Page() {
  return (
    <div className="w-full space-y-2">
      {/* 01 — HERO */}
      <Hero />

      {/* 02 — BUILDER INTRO */}
      <BuilderIntro />

      {/* 03 — CUSTOS (FLAGSHIP) */}
      <CustosShowcase />

      {/* 04 — HOMIES DIGITAL SOLUTIONS PVT LTD */}
      <HomiesShowcase />

      {/* 05 — THE LAB */}
      <LabShowcase />

      {/* 06 — THE JOURNEY */}
      <JourneyTimeline />

      {/* 07 — HOW I BUILD */}
      <PrinciplesShowcase />

      {/* 08 — TOOLBOX */}
      <ToolboxShowcase />

      {/* WORKFLOW — AI NATIVE */}
      <AiNative />

      {/* 09 — NOTES FROM THE BUILD */}
      <NotesPreview />

      {/* 10 — CURRENTLY */}
      <Currently />

      {/* 11 — CONTACT */}
      <ContactSection />
    </div>
  );
}
