import React from "react";
import javascriptlogo from "../assets/jslogo.png";
import htmllogo from "../assets/htmllogo.png";
import springbootlogog from "../assets/springbootlogog.png";
import hibernatelogo from "../assets/hibernatelogo.jpg";

const Experience = () => {
  const cardItem = [
    { id: 1, logo: javascriptlogo, name: "JS" },
    { id: 2, logo: htmllogo, name: "Html" },
    { id: 3, logo: springbootlogog, name: "SpringBoot" },
    { id: 4, logo: hibernatelogo, name: "Hibernate" },
  ];
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
        <div>
          <h1 className="text-3xl font-bold">Experience</h1>
          <span className="underline font-semibold text-gray-600">
            I've more than 2 years Experience in below technologies.
          </span>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 my-5">
            {cardItem.map((items) => (
              <div
                className="flex flex-col items-center justify-center border-[2px] rounded-full p-1 cursor-pointer hover:scale-110 duration-300"
                key={items.id}
              >
                <div className="flex justify-center">
                  <img
                    src={items.logo}
                    className=" flex justify-center rounded-full  "
                    alt="logo"
                  />
                </div>
                <div>
                  <div className="font-bold text-2xl mb-2 px-2 text-center">
                    {items.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};

export default Experience;
