import ImageCarousel from "../ui/ImageCarousel/ImageCarousel";

type StepperSectionProps = {
  videos: string[] | [];
};

export default function ProcessSection({ videos }: StepperSectionProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-16 mb-48">
      <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>

      <ImageCarousel videos={videos} alt="Process video" />
    </section>
  );
}
