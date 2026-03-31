import React from "react";
import { Mail, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white text-center">
      <div className="max-w-md mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
        <div className="flex flex-col items-center gap-4 text-gray-600">
          <div className="flex items-center gap-2">
            <Mail size={20} />
            <span>contact@bikezone.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={20} />
            <span>+63 912 345 6789</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
