import Hero from "@/ui/Hero";
import Navbar from "@/ui/Navbar";
import { motion } from "framer-motion";
//import { Code, Layers, Zap } from "lucide-react";
import LightRays from "@/components/LightRays";

{/*const features = [
  {
    icon: <Code className="w-8 h-8 text-blue-400" />,
    title: "Developer First",
    description: "Built by developers, for developers. Clean code and great docs.",
    gradient: "from-blue-500/10 to-transparent",
  },
  {
    icon: <Layers className="w-8 h-8 text-violet-400" />,
    title: "Curated Stack",
    description: "Only the best tools make it to our list. Quality over quantity.",
    gradient: "from-violet-500/10 to-transparent",
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    title: "Lightning Fast",
    description: "Search and discover tools instantly with our optimized engine.",
    gradient: "from-yellow-500/10 to-transparent",
  },
];*/}

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30 overflow-hidden">
      {/* LightRays Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LightRays
          raysOrigin="top-center"
          raysColor="#75a030ff" /* Indigo-600 */
          raysSpeed={0.8}
          lightSpread={0.6}
          rayLength={2.5}
          fadeDistance={2.0}
          followMouse={false}
          mouseInfluence={0.1}
          noiseAmount={0.05}
          distortion={0.05}
          className="w-full h-full opacity-40"
        />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="flex flex-col w-full relative">
          {/* Full screen Hero Section */}
          <section className="min-h-screen flex flex-col justify-center relative pt-20">
            <Hero />

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-sm"
            >
              <div className="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center pt-2">
                <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce" />
              </div>

            </motion.div>
          </section>

          {/* Vertical Feature Stack 
          <section className="py-24 px-4 max-w-7xl mx-auto w-full flex flex-col gap-32">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="group relative flex flex-col md:flex-row items-center gap-10 md:gap-20 p-8 rounded-3xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
              >
                {/* Visual Card 
                <div className={`w-full md:w-1/2 aspect-video rounded-2xl bg-gradient-to-br ${feature.gradient} border border-white/5 flex items-center justify-center p-10 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500`}>
                  <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20" />
                  <div className="relative z-10 p-6 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
                    {feature.icon}
                  </div>
                </div>

                {/* Text Content 
                <div className="w-full md:w-1/2 flex flex-col gap-4 text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    {feature.title}
                  </h2>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </section>*/}

          {/* Quick Footer 
          <footer className="py-12 border-t border-white/5 text-center text-gray-600 text-sm">
            <p>© 2026 SynthKit. Built for the future.</p>
          </footer>*/}
        </main>
      </div>
    </div>
  );
}
