import React, { useState } from "react";
import image from "../assets/download (3).jpg";
import { MdMenu } from "react-icons/md";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const navitems = [
    {
      id: 1,
      text: "Home",
      // fields: {
      //   id: 1,
      //   address: "Home",
      // },
    },
    {
      id: 2,
      text: "About",
    },
    {
      id: 3,
      text: "Portfolio",
    },
    {
      id: 4,
      text: "Experience",
    },
    {
      id: 5,
      text: "Blogs",
    },
    {
      id: 6,
      text: "Contact",
    },
  ];
  const [menu, setMenu] = useState(false);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0 bg-red-200 z-50">
        <div className="flex justify-between items-center h-16 ">
          <div className="flex space-x-2">
            <img
              src={image}
              className="h-16 w-16 rounded-full  "
              alt="heroimage"
            />
            <h1 className="font-semibold text-xl cursor-pointer text-center">
              Mamta <span className="md:text-2xl text-green-600">Singh</span>
              <p className="text-sm">Web developer</p>
            </h1>
          </div>

          {/* desktop navbar */}
          <div>
            <ul className="hidden md:flex space-x-8 font-bold">
              {navitems.map((items) => (
                <li
                  className="hover:scale-125 cursor-pointer duration-200"
                  key={items.id}
                >
                  {items.text}
                  {/* <li>{items.id === 1 ? `${items.fields.address}` : ""}</li> */}
                </li>
              ))}
            </ul>
            <div onClick={() => setMenu(!menu)} className="md:hidden">
              {" "}
              {menu ? <MdMenu size={20} /> : <IoClose size={20} />}
            </div>
          </div>
        </div>
        {/* mobile navbar */}
        {menu && (
          <div>
            <ul className="md:hidden flex h-screen items-center flex-col justify-center space-y-3 text-xl font-bold">
              {navitems.map((items) => (
                <li
                  className="hover:scale-125 font-semibold cursor-pointer  duration-200"
                  key={items.id}
                >
                  {items.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
