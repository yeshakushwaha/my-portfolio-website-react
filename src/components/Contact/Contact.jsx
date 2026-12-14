
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef(null);
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (isSending) return;

    if (!form.current) {
      toast.error("Form not found. Please refresh the page.");
      return;
    }

    setIsSending(true);

    try {
      const result = await emailjs.sendForm(
        "service_emdb80e",
        "template_m0s8kun",
        form.current,
        {
          publicKey: "-dOBvEVj26xPm8eDO",
        }
      );

      console.log("Email sent successfully:", result);

      toast.success("Message sent successfully! ✅");

      form.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);

      toast.error(
        error?.text || "Message could not be sent. Please try again."
      );

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-6 md:px-[7vw] lg:px-[20vw]"
    >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          CONTACT
        </h2>

        <div className="w-32 h-1 bg-[#f6339a] mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold">
          I'd love to hear from you! Reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Form */}
      <div className="mt-0 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700">

        <h3 className="text-xl font-semibold text-white text-center">
          Connect With Me 🚀
        </h3>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-6 flex flex-col space-y-4"
        >

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            autoComplete="name"
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-pink-500"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            autoComplete="email"
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-pink-500"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-pink-500"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-pink-500 resize-none"
          />

          <button
            type="submit"
            disabled={isSending}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;
