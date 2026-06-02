
import BookAppointmentPage from "@/src/modules/booking/page";
import VolunteerJobsPage from "@/src/modules/career/VolunteerJobsPage";
import ContentBlock from "@/src/modules/cms/blocks/ContentBlock";
import HeroBlock from "@/src/modules/cms/blocks/HeroBlock";
import TextBlock from "@/src/modules/cms/blocks/TextBlock";
import ContactSections from "@/src/modules/contactus/ContactSections";
import Donate from "@/src/modules/Give-Donate/Donate/Donate";
import DropOffDonations from "@/src/modules/Give-Donate/Donate/DropOffDonations";
import Give from "@/src/modules/Give-Donate/Give/Give";
import RequestPickup from "@/src/modules/Give-Donate/RequestPickup/RequestPickup";
import AboutSection from "@/src/modules/home/AboutSection";
import GetHelpSection from "@/src/modules/home/GetHelpSection";
import HeroSection from "@/src/modules/home/HeroSection";
import ProfessionalServices from "@/src/modules/home/ProfessionalServices";
import ServicesSection from "@/src/modules/home/ServicesSection";
import SupportSection from "@/src/modules/home/SupportSection";
import WhyServeSection from "@/src/modules/home/WhyServeSection";
import HelpSection from "@/src/modules/whyus/sections/HelpSection";
import ImpactStats from "@/src/modules/whyus/sections/ImpactStats";
import MissionVision from "@/src/modules/whyus/sections/MissionVision";
import ServicesOverview from "@/src/services/ServicesOverview";

type Section = {
  type: string;
  content?: Record<string, any>;
};

const BLOCKS: Record<string, React.ComponentType<any>> = {
  hero: HeroBlock,
  text: TextBlock,
  mission_vision: MissionVision,
  impact_stats: ImpactStats,
  help_section: HelpSection,
  services: ServicesOverview,
  booking_steps: BookAppointmentPage,
  contact_section: ContactSections,
  give_section: Give,
  donate: Donate,
  dropoff: DropOffDonations,
  request_section: RequestPickup,
  career: VolunteerJobsPage,
  home_hero: HeroSection,
  about_section: AboutSection,
  services_section: ServicesSection,
  get_help_section: GetHelpSection,
  professional_services: ProfessionalServices,
  support_section: SupportSection,
  why_serve_video: WhyServeSection,
  rich_text_content:ContentBlock
  
 
};

interface SectionRendererProps {
  sections?: Section[];
}

export default function SectionRenderer({
  sections = [],
}: SectionRendererProps) {
  return (
    <>
      {sections.map((section, index) => {
        const Component = BLOCKS[section.type];

        if (!Component) {
          console.warn(`No component found for section type: ${section.type}`);
          return null;
        }

        return <Component key={`${section.type}-${index}`} {...section.content} />;
      })}
    </>
  );
}