import {
  Train,
  CalendarCheck,
  Lock,
  MapPin,
  ShoppingBasket,
  CircleAlert,
} from "lucide-react";

export const features = [
  {
    icon: Train,
    title: "Live Train Tracking",
    description:
      "Monitor train locations in real time for arrival and departure times and minimize waiting.",
  },
  {
    icon: CalendarCheck,
    title: "Seamless Booking",
    description:
      "Book tickets effortlessly with a few taps — anytime, anywhere, with a simple interface.",
    featured: true,
  },
  {
    icon: Lock,
    title: "Easy Login",
    description:
      "Login made easier and secure with mPIN and biometric authentication.",
  },
  {
    icon: MapPin,
    title: "Coach Position Finder",
    description:
      "Find your coach position on the platform for smooth boarding before the train arrives.",
  },
  {
    icon: ShoppingBasket,
    title: "Order Food on the Go",
    description:
      "Order food onboard and enjoy fresh, quality meals delivered onboard.",
  },
  {
    icon: CircleAlert,
    title: "RailMadad",
    description:
      "Raise and track complaints directly with Indian Railways for fast assistance.",
  },
];

const FeatureCard = ({ icon: Icon, title, description, featured }) => {
  return (
    <div
      className={`
        rounded-[30px]
        bg-white
        dark:bg-black/50
        px-10
        py-5
        text-center
        border border-gray-400 shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-sky-400
        hover:shadow-[0_20px_50px_rgba(14,165,233,0.20)]
      `}
    >
      <Icon
        size={50}
        className={`mx-auto mb-3 ${
          featured ? "text-sky-500" : "text-blue-600"
        }`}
      />

      <h3 className="mb-2 text-2xl font-bold text-blue-800">{title}</h3>

      <p className="text-xl leading-relaxed text-gray-700">{description}</p>
    </div>
  );
};

export default FeatureCard;
