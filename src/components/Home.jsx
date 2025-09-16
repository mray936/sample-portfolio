import React, { useEffect, useState } from "react";
import image from "../assets/download (3).jpg";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { FaJava } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import { SiMongodb } from "react-icons/si";
import { DiPostgresql } from "react-icons/di";
import { SiNestjs } from "react-icons/si";
import { ReactTyped } from "react-typed";

const Home = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
        <div className="flex flex-col md:flex-row">
          <div className="order-2 md:w-1/2 mt-10 md:mt-18 md:order-1 space-y-2">
            <span className="text-xl">Welcome To My Website</span>
            <div className="flex space-x-2 text-2xl md:text-4xl">
              <h1>Hello, I'm a </h1>
              {/* <span className="text-blue-500 font-bold">Developer</span> */}
              {isClient && (
                <ReactTyped
                  className="text-blue-500 font-bold"
                  strings={["Developer", "Programmer", "Coder"]}
                  typeSpeed={40}
                  backSpeed={50}
                  loop={true}
                />
              )}
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book. It has
              survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged. It was
              popularised in the 1960s with the release of Letraset sheets
              containing Lorem Ipsum passages, and more recently with desktop
              publishing software like Aldus PageMaker including versions of
              Lorem Ipsum.
            </p>
            <br />
            <div className=" flex flex-col md:flex-row justify-between space-y-5 md:space-y-0 items-center ">
              {/**social media icons   */}
              <div className="space-y-2 text-center">
                <h1 className="font-bold">Available on</h1>
                <ul className="flex space-x-2">
                  <li>
                    <a href="https://www.facebook.com/" target="blank">
                      <FaFacebook className="text-xl md:text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/" target="blankInst">
                      <FaInstagram className="text-xl md:text-2xl cursor-pointer" />
                    </a>
                  </li>

                  <li>
                    <a href="https://www.youtube.com/" target="blankYou">
                      <FaYoutube className="text-xl md:text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.telegram.com/">
                      <FaTelegram className="text-xl md:text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              {/* skills section */}

              <div className="space-y-2">
                <h1 className="font-bold text-center">Currently working on</h1>
                <ul className="flex space-x-2">
                  <li>
                    <FaReact className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <FaNodeJs className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <FaJava className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <DiMysql className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <SiMongodb className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <DiPostgresql className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                  <li>
                    <SiNestjs className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px]" />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 md:ml-40 md:mt-16 mt-5 ml-2 mr-2 order-1">
            <img
              src={image}
              className="rounded-full w-[380px] h-[400px] md:w-[400px] md:h-[400px] "
              alt="heroImage"
            />
          </div>
        </div>
        <br />
        <hr />
      </div>
    </>
  );
};

export default Home;
