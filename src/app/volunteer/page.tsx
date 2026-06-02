import Announcements from "@/src/components/volunteer/Announcements";
import CalendarWidget from "@/src/components/volunteer/CalendarWidget";
import ContactSection from "@/src/components/volunteer/ContactSection";
import StatCards from "@/src/components/volunteer/StatCards";

export default function Volunteer() {
  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
      <StatCards />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <Announcements />
        </div>
        <div className="lg:col-span-6">
          <CalendarWidget />
        </div>
      </div>
      <ContactSection />
    </div>
  );
}