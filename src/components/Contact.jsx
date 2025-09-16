import React, { useEffect, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    message: "",
  });
  const [state, handleSubmit] = useForm("xldgwaer");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  useEffect(() => {
    if (state.succeeded) {
      alert("Message sent successfully");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }
  }, [state.succeeded]);
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16 ">
        <h1 className="text-3xl font-bold mb-4">Contact me</h1>
        <span>Please fill out the form below to contact me</span>
        <div className="flex flex-col justify-center items-center mt-10">
          <form
            onSubmit={handleSubmit}
            className="bg-slate-200 w-96 px-8 py-6 rounded-xl"
          >
            <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>

            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Full Name</label>
              <input
                className="shadow appearance-none border rounded-lg py-2 px-3 text-gray-700 leading tight focus:out-of-range:"
                id="name"
                type="text"
                placeholder="Enter your fullname"
                name="fullname"
                value={formData.fullname}
                onChange={handleChange}
              />
              <ValidationError
                field="fullname"
                prefix="Full Name"
                errors={state.errors}
              />
            </div>

            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Email Address</label>
              <input
                className="shadow appearance-none border rounded-lg py-2 px-3 text-gray-700 leading tight focus:out-of-range:"
                id="name"
                type="text"
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <ValidationError
                field="email"
                prefix="Email"
                errors={state.errors}
              />
            </div>

            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Message</label>
              <textarea
                className="shadow appearance-none border rounded-lg py-2 px-3 text-gray-700 leading tight focus:out-of-range:"
                id="name"
                type="text"
                placeholder="Enter your message"
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
              <ValidationError
                field="message"
                prefix="Message"
                errors={state.errors}
              />
            </div>
            <div className="flex flex-col items-center">
              <button className="bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300">
                {" "}
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
      <hr />
    </>
  );
};

export default Contact;
