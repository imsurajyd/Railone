import FeatureCard from "../ui/FeatureCard";
import { features } from "../ui/FeatureCard";

const Features = ({ icon: Icon, title, description, featured }) => {
  return (
    <section id="features" className="w-full h-auto bg-[#EEF4FD] dark:bg-[#0B0F19] lg:py-10 py-10">
      <div className="container mx-auto px-5 lg:px-30">
        <div className="mb-20 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-[#002D72]">
            Explore RailOne Core Features
          </h2>

          <p className="mt-6 text-xl text-gray-600">
            Discover the key tools that make your travel smarter, faster, and
            easier.
          </p>
        </div>

        <div className="grid gap-5 lg:gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
