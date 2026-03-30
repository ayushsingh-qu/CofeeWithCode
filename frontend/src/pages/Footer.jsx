import React from "react";

const Footer = () => {
  return (
    <footer className="
      bottom-0 left-0 w-full h-10
      bg-(--bgh)/60 backdrop-blur-md
      border-t border-(--bb)
      flex items-center justify-between px-6
      text-sm text-[#E6D3C5] mt-10
    ">
      
   
      <p className="tracking-wide">
        © {new Date().getFullYear()} CoffeeWithCode
      </p>


      <p className="hidden md:block text-[#C89B7B]">
        Code. Brew. Repeat ☕
      </p>


      <div className="flex gap-4">
        <a href="#" className="hover:text-orange-400 transition">
          Privacy
        </a>
        <a href="#" className="hover:text-orange-400 transition">
          Terms
        </a>
        <a href="#" className="hover:text-orange-400 transition">
          Contact
        </a>
      </div>

    </footer>
  );
};

export default Footer;