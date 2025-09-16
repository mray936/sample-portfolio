import React from "react";
import javalogo from "../assets/javalogo.jpg";
import reactlogo from "../assets/reactlogo.png";
import mongologo from "../assets/mongologo.jpg";
import mysqllogo from "../assets/mysqllogo.png";
import postgreslogo from "../assets/postgreslogo.png";
import nodelogo from "../assets/nodelogo.png";
import nestlogo from "../assets/nestlogo.png";

const Portfolio = () => {
  const portfolioCards = [
    { id: 1, logo: mongologo, name: "MongoDB" },
    { id: 2, logo: reactlogo, name: "ReactJs" },
    { id: 3, logo: nestlogo, name: "NestJS" },
    { id: 4, logo: postgreslogo, name: "Postgres" },
    { id: 5, logo: nodelogo, name: "NodeJs" },
    { id: 6, logo: mysqllogo, name: "MySql" },
    { id: 7, logo: javalogo, name: "Java" },
  ];
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
        <div>
          <h1 className="text-3xl font-bold">Portfolio</h1>
          <span className="underline font-semibold text-gray-600">
            Featured Projects
          </span>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 my-5">
            {portfolioCards.map((items) => (
              <div
                className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
                key={items.id}
              >
                <div className="flex justify-center">
                  <img
                    src={items.logo}
                    className="w-[120px] h-[120px] p-1 rounded-full border-[2px]"
                    alt="logo"
                  />
                </div>

                <div>
                  <div className="font-bold text-xl mb-2 px-2 text-center">
                    {items.name}
                  </div>
                  <p className="px-2 md:-gray-400 items-center">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry.
                  </p>
                  <div className="flex justify-center">
                    <div className="px-2 py-2 space-x-4">
                      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold rounded px-4 py-2 mr-5">
                        Video
                      </button>
                      <button className="bg-green-500 hover:bg-green-700  text-white font-bold rounded px-4 py-2">
                        Source Code
                      </button>
                    </div>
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

export default Portfolio;
