import contact from "../../data/contact";
import ContactCard from "./contactCard";
import ContactForm from "./contactForm";

const Contact = () => {

  return (

    <section
      id="Contact"
      className="relative py-20 md:py-32 lg:py-40 px-5 sm:px-8 lg:px-6 overflow-hidden"
    >

      {/* Background Glow */}

<div
  className="
    absolute
    -left-20
    bottom-0
    w-56
    h-56
    sm:w-80
    sm:h-80
    md:w-[420px]
    md:h-[420px]
    rounded-full
    bg-red-500/10
    blur-[140px]
    md:blur-[180px]
    pointer-events-none
  "
/>
<div
  className="
    absolute
    -right-20
    bottom-0
    w-56
    h-56
    sm:w-80
    sm:h-80
    md:w-[420px]
    md:h-[420px]
    rounded-full
    bg-red-500/10
    blur-[140px]
    md:blur-[180px]
    pointer-events-none
  "
/>
      <div className=" relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <div className="inline-flex items-center gap-2 px-3 sm:px-5 py-2 rounded-full bg-green-500/10 text-green-500 border border-green-500/20">

            🟢 Available for Work

          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-slate-900 dark:text-white">
            Let's Work Together
          </h2>

          <p className="max-w-2xl mx-auto mt-4 md:mt-6 text-base sm:text-lg md:text-xl text-slate-700 dark:text-gray-400">
            I'm currently looking for Software Development Engineer opportunities.
          </p>

        </div>

        {/* Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 mt-12 md:mt-24">

          {/* Left */}

          <div className="space-y-6">

            {contact.map((item) => (

              <ContactCard
                key={item.title}
                item={item}
              />

            ))}

          </div>

          {/* Right */}

          <ContactForm />

        </div>

      </div>

    </section>

  );

};

export default Contact;