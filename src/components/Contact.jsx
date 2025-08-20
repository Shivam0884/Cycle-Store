import React, { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    phone: "",
    price: "",
  });

  const [status, setStatus] = useState(""); // success/error message

  // handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("⏳ Sending...");

    try {
      const response = await fetch(
        "https://cycle-store-q95c.vercel.app/send-sms",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData), // send form data
        }
      );

      const data = await response.json();

      if (data.success) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", brand: "", phone: "", price: "" }); // reset form
      } else {
        setStatus("❌ Failed to send message: " + data.error);
      }
    } catch (error) {
      setStatus("❌ Error connecting to server");
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#1A251D] flex items-center justify-center px-4 border-t-1 border-black">
      {/* Contact Form */}
      <section className="w-full">
        <h2
          className="text-3xl md:text-4xl font-extrabold text-center mb-8 mt-0 
     bg-gradient-to-r from-emerald-400 via-yellow-300 to-emerald-500 
     bg-clip-text text-transparent 
     drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] tracking-wide"
        >
          ✨ Get in Touch ✨
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 max-w-lg mx-auto bg-black/40 backdrop-blur-md p-8 rounded-2xl shadow-lg"
        >
          <div className="grid grid-cols-1 gap-4">
            <label htmlFor="name" className="block border-b border-gray-400">
              <input
                type="text"
                name="name"
                id="name"
                required
                placeholder="Your Name*"
                value={formData.name}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="brand" className="block border-b border-gray-400">
              <input
                type="text"
                name="brand"
                id="brand"
                placeholder="CYCLE BRAND"
                value={formData.brand}
                onChange={handleChange}
                onBlur={(e) => {
                  if (!e.target.value.trim()) {
                    setFormData({ ...formData, brand: "Any" });
                  }
                }}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="phone" className="block border-b border-gray-400">
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                placeholder="Your Phone Number*"
                value={formData.phone}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="price" className="block border-b border-gray-400">
              <input
                type="text"
                name="price"
                id="price"
                required
                placeholder="Price Range (e.g. 4000 - 15000)*"
                value={formData.price}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <div className="text-center mt-20">
              <button
                type="submit"
                className="w-full bg-[#FFC107] text-black font-semibold py-2 px-4 rounded-lg hover:bg-[#e0a800] transition"
              >
                Send Message
              </button>
            </div>
          </div>
        </form>

        {/* Status message */}
        {status && (
          <p className="text-center mt-4 text-lg text-white">{status}</p>
        )}
      </section>
    </div>
  );
}
