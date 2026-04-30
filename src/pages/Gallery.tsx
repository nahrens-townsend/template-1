import GallerySection from "@/components/sections/GallerySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import PageHero from "@/components/sections/PageHero";

export default function Gallery() {
  return (
    <>
      <PageHero title="Gallery" />
      <GallerySection />
      <ReviewsSection />
    </>
  );
}
