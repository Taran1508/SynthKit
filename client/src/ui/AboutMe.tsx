import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <>
      <div className="h-full w-full">
        <div className="w-full flex justify-center">
          <div className="flex mt-8 justify-center" id="about">
            <motion.div className="w-5/6">
              <div className="flex w-5/6 flex-col text-2xl leading-relaxed animate-fade-in">
                Hi, I’m a Full-Stack Developer passionate about building clean,
                purposeful tools that solve real problems. I created SynthKit
                out of frustration — tired of wasting time sifting through
                bloated directories and endless browser tabs just to find the
                tools that actually worked. So, I built something better.
                {/* <!-- pursuing a B.Tech in Computer Science<br> at CMR College of Engineering and Technology.<br> --> */}
              </div>
              <div className="flex mt-2">
                <div className="flex w-5/6 text-left text-2xl flex-col md:flex animate-fade-in">
                  With experience in real-time collaborative platforms, chat
                  applications, and high-performance backend systems, I focus on
                  creating fast, efficient, and privacy-respecting digital
                  products. SynthKit reflects my values: simplicity, usefulness,
                  and ethical design.
                </div>
              </div>
              <div className="flex mt-2">
                <div className="flex w-5/6 text-left text-2xl flex-col md:flex animate-fade-in">
                  When I’m not coding, you’ll usually find me gaming, watching
                  anime, or hacking away at side projects that keep things fun
                  and experimental.
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col w-35% h-40% px-2 py-2 mt-[-4] rounded-[10px] border-box float-right bg-black backdrop-blur-md">
              <div className="flex flex-col items-center">
                <span className="text-xs py-1 text-white">
                  Full-Stack Developer | Tech Enthusiast | Freelancer
                </span>
                {/* style="font-family: 'Space Grotesk', sans-serif;" */}
              </div>
              <img
                src="/myanipic.jpg"
                className="rounded-[10px] border-box w-85 h-90 "
              />
              <div className="flex flex-row gap-5 px-2 mt-4 justify-between">
                <a href="https://github.com/Taran1508">
                  <i className="fab fa-github text-2xl text-white hover:text-gray-500"></i>
                </a>
                <a href="https://www.linkedin.com/in/taran-mesala">
                  <i className="fab fa-linkedin text-2xl text-white hover:text-blue-700"></i>
                </a>
                <a href="https://www.instagram.com/__im.john.__/">
                  <i className="fab fa-instagram text-2xl text-white hover:text-pink-500"></i>
                </a>
                <a href="https://www.snapchat.com/add/roxtar_john?share_id=rYFrymadGAk&locale=en-US">
                  <i className="fab fa-snapchat text-2xl text-white hover:text-yellow-300"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
