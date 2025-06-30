import Hero from "@/ui/Hero";
import Navbar from "@/ui/Navbar";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <header className="w-full mt-12">
          <Navbar />
        </header>
        {/* <motion.div className="">
          
        </motion.div> */}

        <motion.div className="mt-40">
          <Hero />
        </motion.div>
      </motion.div>
    </>
  );
}
