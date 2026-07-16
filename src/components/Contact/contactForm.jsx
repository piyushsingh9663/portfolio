import { useState } from "react";
import toast from "react-hot-toast";

const ContactForm = () => {

    const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    );

    formData.append("subject", "New Portfolio Contact");

    formData.append(
      "from_name",
      "Piyush Portfolio"
    );

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.success) {
      toast.success("Message sent successfully!");
      event.target.reset();
    } else {
      toast.error("Failed to send message.");    }

    setLoading(false);
  };

   return (
  <form
    onSubmit={onSubmit}
    className="
      w-full
      max-w-2xl
      mx-auto
      lg:mx-0
      space-y-5
      rounded-3xl
      border
      border-slate-200
      dark:border-white/10
      bg-white/80
      dark:bg-white/5
      backdrop-blur-xl
      p-5
      sm:p-6
      md:p-8
      shadow-xl
    "
  >
    {/* Name */}
    <input
      type="text"
      name="name"
      required
      placeholder="Your Name"
      className="
        w-full
        h-12
        sm:h-14
        rounded-xl
        border
        border-slate-300
        dark:border-white/10
        bg-white
        dark:bg-white/5
        px-4
        text-sm
        sm:text-base
        text-slate-900
        dark:text-white
        placeholder:text-slate-500
        dark:placeholder:text-gray-400
        outline-none
        transition-all
        duration-300
        focus:border-red-500
        focus:ring-2
        focus:ring-red-500/20
      "
    />

    {/* Email */}
    <input
      type="email"
      name="email"
      required
      placeholder="Your Email"
      className="
        w-full
        h-12
        sm:h-14
        rounded-xl
        border
        border-slate-300
        dark:border-white/10
        bg-white
        dark:bg-white/5
        px-4
        text-sm
        sm:text-base
        text-slate-900
        dark:text-white
        placeholder:text-slate-500
        dark:placeholder:text-gray-400
        outline-none
        transition-all
        duration-300
        focus:border-red-500
        focus:ring-2
        focus:ring-red-500/20
      "
    />

    {/* Subject */}
    <input
      type="text"
      name="subject"
      required
      placeholder="Subject"
      className="
        w-full
        h-12
        sm:h-14
        rounded-xl
        border
        border-slate-300
        dark:border-white/10
        bg-white
        dark:bg-white/5
        px-4
        text-sm
        sm:text-base
        text-slate-900
        dark:text-white
        placeholder:text-slate-500
        dark:placeholder:text-gray-400
        outline-none
        transition-all
        duration-300
        focus:border-red-500
        focus:ring-2
        focus:ring-red-500/20
      "
    />

    {/* Message */}
    <textarea
      name="message"
      rows={6}
      required
      placeholder="Your Message..."
      className="
        w-full
        rounded-xl
        border
        border-slate-300
        dark:border-white/10
        bg-white
        dark:bg-white/5
        px-4
        py-4
        text-sm
        sm:text-base
        text-slate-900
        dark:text-white
        placeholder:text-slate-500
        dark:placeholder:text-gray-400
        outline-none
        resize-none
        transition-all
        duration-300
        focus:border-red-500
        focus:ring-2
        focus:ring-red-500/20
      "
    />

    {/* Honeypot */}
    <input
      type="checkbox"
      name="botcheck"
      className="hidden"
      style={{ display: "none" }}
    />

    {/* Button */}
    <button
      type="submit"
      disabled={loading}
      className="
        w-full
        h-12
        sm:h-14
        rounded-xl
        bg-red-500
        hover:bg-red-600
        active:scale-[0.98]
        disabled:opacity-60
        disabled:cursor-not-allowed
        text-white
        font-semibold
        text-sm
        sm:text-base
        transition-all
        duration-300
      "
    >
      {loading ? "Sending..." : "Send Message"}
    </button>
  </form>
);
};

export default ContactForm;