import {
  Clock,
  Headset,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Undo2,
} from "lucide-react";
import React from "react";

const Services = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* <div className="transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <MapPin />
        </div>
        <div>
          <h4>Visit Us</h4>
          <p>New Orlean, USA</p>
        </div>
      </div>
      <div className="transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Phone />
        </div>
        <div>
          <h4>Call Us</h4>
          <p>+12 958 648 597</p>
        </div>
      </div>
      <div className="transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Clock />
        </div>
        <div>
          <h4>Working Hours</h4>
          <p>Mon - Sat: 10:00 AM - 7:00 PM</p>
        </div>
      </div>
      <div className="transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Mail />
        </div>
        <div>
          <h4>Email Us</h4>
          <p>oliyo@gmail.com</p>
        </div>
      </div> */}
      <div className="cursor-pointer transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Package />
        </div>
        <div>
          <h4>Fast Delivery</h4>
          <p>Fast delivery within 1-3 days</p>
        </div>
      </div>
      <div className="cursor-pointer transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Undo2 />
        </div>
        <div>
          <h4>Easy Return</h4>
          <p>Easy return within 14 days</p>
        </div>
      </div>
      <div className="cursor-pointer transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <ShieldCheck />
        </div>
        <div>
          <h4>Premium Quality</h4>
          <p>Premium quality, handcrafted</p>
        </div>
      </div>
      <div className="cursor-pointer transition ease-in-out duration-700 hover:-translate-y-1 hover:scale-110 hover:bg-base-100 rounded-sm flex items-center gap-2 shadow-sm px-5 py-3">
        <div>
          <Headset />
        </div>
        <div>
          <h4>Support 24/7</h4>
          <p>Customer care, 24/7 support </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
