import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className=""
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-center font-bold">
            Find the Best Tools <br /> for Every Creator and Developer.
          </h1>
          <h3 className="mt-6">
            <b>SynthKit</b> is your centralized, categorized collection of the
            best tools on the internet — curated for developers, designers,
            students, and creators.
          </h3>

          <motion.div className="flex gap-10 justify-center">
            <Button asChild className="mt-10 " variant="outline">
              <Link to="/explore">
                <Search /> Explore Tools
              </Link>
            </Button>

            <Button className="mt-10 " variant="logintype">
              📝 Suggest a Tool
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
