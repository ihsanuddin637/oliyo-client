import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import React from "react";
import { NavLink } from "react-router";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const Footer = () => {
  const informationLinks = (
    <>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          About <span className="uppercase">Oliyo</span>
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Store Locator
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Community Guidelines
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Contact Us
        </li>
      </NavLink>
    </>
  );

  const policiesLinks = (
    <>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Delivery Policy
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Exchange Policy
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Privacy Policy
        </li>
      </NavLink>
      <NavLink to="/">
        <li className="list-none text-gray-600 hover:underline hover:text-gray-800">
          Safety Advisory
        </li>
      </NavLink>
    </>
  );
  return (
    <footer>
      <div className="footer sm:footer-horizontal text-base-content p-10">
        <aside>
          <h1 className="font-bold text-3xl text-black">Oliyo</h1>
          <p className="w-72 text-gray-600">
            Experience modern shopping with Oliyo, offering quality products
            across fashion, lifestyle, and essentials—crafted to bring style,
            comfort, and convenience to your everyday life.
          </p>
          <div className="flex items-center gap-2">
            <a
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Facebook"
              className="w-10 h-10 flex justify-center border-1 border-black items-center rounded-full"
            >
              <Facebook />
            </a>
            <a
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Instagram"
              className="w-10 h-10 flex justify-center border-1 border-black items-center rounded-full"
            >
              <Instagram />
            </a>
            <a
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Youtube"
              className="w-10 h-10 flex justify-center border-1 border-black items-center rounded-full"
            >
              <Youtube />
            </a>
            <a
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Linkedin"
              className="w-10 h-10 flex justify-center border-1 border-black items-center rounded-full"
            >
              <Linkedin />
            </a>
          </div>
        </aside>
        <nav className="flex flex-col justify-center items-center">
          <h6 className="footer-title">Information</h6>
          {informationLinks}
        </nav>

        <nav className="flex flex-col justify-center items-center">
          <h6 className="footer-title">Policies</h6>
          {policiesLinks}
        </nav>
        <nav>
          <h6 className="footer-title">Newsletter</h6>
          <p className="w-64 text-gray-600">
            Subscribe to our newsletter to receive updates and exclusive offers.
          </p>
          <form>
            <input
              type="email"
              className="input"
              placeholder="Enter Your Email"
            />
            <button className="btn w-full btn-neutral mt-4">Subscribe</button>
          </form>
        </nav>
      </div>
      <div className="divider h-0 m-1"></div>
      <aside className="footer sm:footer-horizontal footer-center text-base-content p-4">
        <p>
          <small>
            Copyright © {new Date().getFullYear()} - All right reserved by{" "}
            <span className="uppercase">Oliyo</span> Clothing <span>Ltd</span>
          </small>
        </p>
      </aside>
      <Tooltip id="my-tooltip" />
    </footer>
  );
};

export default Footer;
