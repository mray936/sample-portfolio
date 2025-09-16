import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <hr />
      <footer className="py-5">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-10">
          <div className="flex flex-col items-center justify-center">
            <div className="flex justify-center space-x-5">
              <FaFacebook size={24} />
              <FaInstagram size={24} />
              <FaTwitter size={24} />
              <FaLinkedinIn size={24} />
            </div>
            <div className="mt-5 border-t border-gray-600 pt-5 flex flex-col items-center ">
              <p className="text-sm">
                &copy; 2025 Your Company- All rights reserved-
              </p>
              <p className="text-sm">Support partner abc</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
