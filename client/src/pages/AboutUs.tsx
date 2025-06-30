import AboutMe from "@/ui/AboutMe";
import Navbar from "@/ui/Navbar";
import ValuesCard from "@/ui/ValuesCard";
import { motion } from "framer-motion";

export default function AboutUs() {
  const coreValues = [
    {
      title: "💡 Minimalism",
      description:
        "We believe in the power of simplicity — SynthKit focuses solely on the best resources, cutting through the noise so you can stay focused, efficient, and productive without distractions.",
    },
    {
      title: "🔒 Privacy-first",
      description:
        "Your privacy is our top priority — we never compromise on security, ensuring that your data remains safe, private, and free from unwanted tracking at all times.",
    },
    {
      title: "🧠 Community-driven",
      description:
        "SynthKit thrives on the insights and feedback from our community, empowering you to shape the tools we offer, so you can trust that every recommendation is backed by real user experience and collective knowledge.",
    },
    {
      title: "⚙️ Curated, Not Scraped",
      description:
        "Unlike other platforms, we don't scrape the web — every tool featured on SynthKit is handpicked, thoroughly tested, and personally vetted to ensure it meets our high standards for quality, usability, and innovation.",
    },
  ];
  return (
    <>
      <motion.div
        // initial={{ opacity: 0, y: 40 }}
        // animate={{ opacity: 1, y: 0 }}
        // transition={{ duration: 0.6 }}
        className="flex flex-col w-full items-center"
      >
        <motion.div className="mt-10">
          <Navbar />
        </motion.div>

        {/* About Us */}
        <motion.div className="mt-26 w-[80%] items-center">
          {/* Parent-Container   */}
          <motion.div className="flex flex-row">
            {/* Left-Container  */}
            <motion.div className="float-left w-[60%]">
              <h2 className="text-4xl font-bold">The Origins of SynthKit.</h2>
              <p className="mt-4 text-2xl leading-relaxed">
                <b>SynthKit</b> was born out of a simple frustration: wasting
                time digging through cluttered directories and endless browser
                tabs just to find a decent tool. I wanted a better way <br /> —
                so I built it.
              </p>

              <p className="mt-4 text-2xl leading-relaxed">
                <b>
                  SynthKit is a curated collection of the best free, ethical,
                  and focused tools
                </b>{" "}
                across <b> 14+ creative and technical fields</b>. Whether you're
                building, designing, writing, or just trying to get things done,
                this is your clean, no-noise starting point.
              </p>
            </motion.div>
            {/* Right- Container  */}
            <motion.div className="float-right mt-[-5%]">
              <img
                src="/origin.svg"
                height="700px"
                width="500px"
                alt="Origin of SynthKit"
              />
            </motion.div>
          </motion.div>

          {/* Mission */}
          <motion.div className="w-full flex flex-col items-center">
            <h2 className="mt-18 text-4xl font-bold">Mission</h2>
            <motion.div className="flex flex-col items-center">
              <p className="mt-6 text-center text-xl">
                To make powerful, ethical, and free tools{" "}
                <b>discoverable — without distractions or noise.</b>
              </p>
              <img
                src="/mission.svg"
                height="700px"
                width="500px"
                alt="Origin of SynthKit"
              />
            </motion.div>
          </motion.div>

          {/* Core Values */}

          <motion.div className="w-full flex flex-col items-center">
            <h2 className="mt-18 text-4xl font-bold">Core Values</h2>
            <motion.div className="flex gap-5 flex-row w-full">
              {coreValues.map((item) => (
                <ValuesCard
                  title={item.title}
                  description={item.description}
                  key={item.title}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* About Me */}

          <motion.div className="flex mt-2 mb-14 flex-row">
            {/* Left-Container  */}
            <motion.div className="float-left">
              <h2 className="text-4xl font-bold">About Me.</h2>
              <AboutMe />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
