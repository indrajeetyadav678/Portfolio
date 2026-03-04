import { useState } from "react";

const Contact = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });

  const inpuhandle = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setInput((item) => ({ ...item, [name]: value }));
  };

  const submithdl = () => {
    alert(`Thank you ${input.name}, we have received your message!`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Contact Us
        </h1>

        <input
          type="text"
          value={input.name}
          name="name"
          placeholder="Enter your Name"
          onChange={inpuhandle}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="email"
          value={input.email}
          name="email"
          placeholder="Enter your Email"
          onChange={inpuhandle}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="text"
          value={input.number}
          name="number"
          placeholder="Enter your Number"
          onChange={inpuhandle}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <textarea
          value={input.message}
          name="message"
          placeholder="Enter your Message"
          onChange={inpuhandle}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px]"
        />

        <button
          onClick={submithdl}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Contact;