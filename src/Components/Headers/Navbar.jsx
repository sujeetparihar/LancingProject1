import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      title: "Our Work",
      href: "/ourwork",
    },
    {
      title: "DD Insights",
      href: "/us/en/insights.html",
      dropdown: [
        {
          title: "PersPective and Reserch",
          href: "/Perspective",
        },
        { title: "Podcast", href: "/podcast" },
      ],
    },
    {
      title: "What We Do",
      href: "#",
      dropdown: [
        {
          title: "Customer Strategy",
          href: "/customerstrategy",
        },
        { title: "Advertising", href: "/advertising" },
        { title: "Marketing", href: "/marketing" },
        {
          title: "Digital Commerce",
          href: "/digital",
        },
        { title: "Sales", href: "/sales" },
        { title: "Service", href: "/service" },
        {
          title: "Digital Product",
          href: "/digitalproduct",
        },
      ],
    },
    {
      title: "Who We Are",
      href: "#",
      dropdown: [
        { title: "About Us", href: "/aboutus" },
        { title: "Careers", href: "/career" },
        { title: "Events", href: "/events" },
        { title: "News", href: "news" },
      ],
    },
    {
      title: "More",
      href: "#",
      dropdown: [
        { title: "Accelerators", href: "accelerator" },
        { title: "Alliances", href: "/alliance" },
        { title: "Industries", href: "/industrieS" },
      ],
    },
  ];

  return (
    <nav className=" bg-transparent h-[130px] flex items-center justify-between px-8 text-white shadow-md   ">
      <div className="">
        <a href="/">
          <div>
            {" "}
            <img src="" alt="Deloitte Digital Logo" className="h-20" />
          </div>
        </a>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex gap-8 items-center">
        {navItems.map((item, index) => (
          <div key={index} className="relative group">
            <div
              className="flex items-center cursor-pointer"
              onClick={() =>
                setActiveDropdown(activeDropdown === index ? null : index)
              }
            >
              <a href={item.href} className="hover:underline">
                {item.title}
              </a>
              {item.dropdown && <ChevronDown className="ml-1 w-4 h-4" />}
            </div>
            {item.dropdown && activeDropdown === index && (
              <div className="absolute top-full mt-2 left-0 bg-transparent backdrop-blur-sm text-black shadow-lg rounded-md py-2 w-56 z-50">
                {item.dropdown.map((dropItem, dropIndex) => (
                  <a
                    key={dropIndex}
                    href={dropItem.href}
                    className="block px-4 py-2 text-white"
                  >
                    {dropItem.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        <a
          href="/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-6 border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition"
        >
          Say hello
        </a>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="lg:hidden">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black text-white p-6 z-40 lg:hidden">
          {navItems.map((item, index) => (
            <div key={index} className="mb-4">
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setActiveDropdown(activeDropdown === index ? null : index)
                }
              >
                <a href={item.href} className="text-lg font-medium">
                  {item.title}
                </a>
                {item.dropdown && <ChevronDown className="ml-1 w-4 h-4" />}
              </div>
              {item.dropdown && activeDropdown === index && (
                <div className="mt-2 pl-4">
                  {item.dropdown.map((dropItem, dropIndex) => (
                    <a
                      key={dropIndex}
                      href={dropItem.href}
                      className="block py-1 hover:underline"
                    >
                      {dropItem.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a
            href="https://lp.response.deloitte.com/Contactus"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 border border-white px-4 py-2 rounded-full text-center hover:bg-white hover:text-black transition"
          >
            Say hello
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
