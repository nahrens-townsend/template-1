import ContactSection from "@/components/sections/ContactSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import PageHero from "@/components/sections/PageHero";

export default function Contact() {
  return (
    <>
      <PageHero title="Contact Us" />
      <ContactSection />
      <ReviewsSection />
    </>
  );
}