import ProfileHeader from "@/components/ProfileHeader";
import IntroSection from "@/components/IntroSection";
import InfoGrid from "@/components/InfoGrid";
import ContactsSection from "@/components/ContactsSection";
import TechStack from "@/components/TechStack";
import Languages from "@/components/Languages";
import Certificates from "@/components/Certificates";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left sidebar - Profile */}
          <aside className="lg:w-48 flex-shrink-0">
            <ProfileHeader />
          </aside>

          {/* Main content */}
          <main className="flex-1 space-y-4">
            <IntroSection />
            <InfoGrid />
            <ContactsSection />
            <TechStack />
            <Languages />
            <Certificates />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}
