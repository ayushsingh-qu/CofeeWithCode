import React from "react";

const Footer = () => {
  return (
    <footer className="w-full h-10 mb-0 bg-(--bg-head)/60 backdrop-blur-md border-t border-(--base-border) flex items-center justify-between px-6
      text-sm text-(--text-main) mt-6 ">
      
   
      <p className="tracking-wide">
        © {new Date().getFullYear()} CoffeeWithCode
      </p>


      <p className="hidden md:block text-[#C89B7B]">
        Code. Brew. Repeat ☕
      </p>


      <div className="flex gap-4">
        <a href="#" className="hover:text-(--primary-color) transition">
          Privacy
        </a>
        <a href="#" className="hover:text-(--primary-color) transition">
          Terms
        </a>
        <a href="#" className="hover:text-(--primary-color) transition">
          Contact
        </a>
      </div>

    </footer>
  );
};

export default Footer;