import crisLogo from "../../assets/logo/cris.png";

const Footer = () => {
  return (
    <footer className="bg-[#121417] border-t-4 border-[#00AEEF]">
      <div className="flex flex-col items-center justify-center py-10 px-8 lg:px-4">

        <p className="text-center text-gray-400 text-sm md:text-xl">
          © 2025 Centre for Railway Information Systems (CRIS) | Build by : Surajydv
        </p>

        <img
          src={crisLogo}
          alt="CRIS Logo"
          className="mt-5 h-10 lg:h-13 w-auto object-contain"
        />
      </div>
    </footer>
  );
};

export default Footer;