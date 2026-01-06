import { motion, type Variants } from "framer-motion";
import { Search, Filter, ArrowRight, Zap, Layers, Cpu, Music, Video, Box, Code, Image as ImageIcon, MessageSquare, Database, Shield, Globe, Terminal, PenTool, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/ui/Navbar";
import { useState } from "react";

export default function Explore() {
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Generative AI", "Design", "Development", "Audio", "Video", "3D", "Productivity"];

    const tools = [
        {
            title: "NeonOne AI",
            category: "Generative AI",
            description: "Next-gen image generation with quantum-speed processing.",
            icon: <Zap className="w-6 h-6 text-cyan-400" />,
            badge: "Trending",
        },
        {
            title: "Flux Design",
            category: "Design",
            description: "Collaborative interface design tool with real-time holographic preview.",
            icon: <Layers className="w-6 h-6 text-purple-400" />,
            badge: "New",
        },
        {
            title: "DevForge",
            category: "Development",
            description: "Automated backend scaffolding for hyper-scale applications.",
            icon: <Cpu className="w-6 h-6 text-emerald-400" />,
            badge: "Essential",
        },
        {
            title: "SynthMusic",
            category: "Audio",
            description: "AI-powered symphony composer for the modern era.",
            icon: <Music className="w-6 h-6 text-pink-400" />,
            badge: "Popular",
        },
        {
            title: "RenderFlow",
            category: "Video",
            description: "Cloud-based 8K video rendering pipeline for indie creators.",
            icon: <Video className="w-6 h-6 text-orange-400" />,
            badge: "Fast",
        },
        {
            title: "PolyMesh",
            category: "3D",
            description: "Instant 2D to 3D model conversion using neural radiance fields.",
            icon: <Box className="w-6 h-6 text-blue-500" />,
            badge: "Beta",
        },
        {
            title: "CodeWhisper",
            category: "Development",
            description: "Context-aware code completion that understands your entire codebase.",
            icon: <Code className="w-6 h-6 text-green-400" />,
            badge: "Free",
        },
        {
            title: "PixelPerfect",
            category: "Generative AI",
            description: "Upscale and restore vintage photos with unmatched clarity.",
            icon: <ImageIcon className="w-6 h-6 text-indigo-400" />,
            badge: "Hot",
        },
        {
            title: "ChatGenius",
            category: "Generative AI",
            description: "Conversational AI agent capable of executing complex workflows.",
            icon: <MessageSquare className="w-6 h-6 text-teal-400" />,
            badge: "Pro",
        },
        {
            title: "DataVault",
            category: "Productivity",
            description: "Secure, decentralized personal knowledge base.",
            icon: <Database className="w-6 h-6 text-gray-400" />,
            badge: "Secure",
        },
        {
            title: "SecureNet",
            category: "Development",
            description: "Real-time vulnerability scanning for containerized apps.",
            icon: <Shield className="w-6 h-6 text-red-400" />,
            badge: "Vital",
        },
        {
            title: "GlobalTranslate",
            category: "Productivity",
            description: "Live voice translation for over 100 languages with 0 latency.",
            icon: <Globe className="w-6 h-6 text-lime-400" />,
            badge: "New",
        },
        {
            title: "TerminalX",
            category: "Development",
            description: "A rust-based terminal emulator built for speed and customization.",
            icon: <Terminal className="w-6 h-6 text-yellow-400" />,
            badge: "Dev",
        },
        {
            title: "InkWell",
            category: "Design",
            description: "Vector illustration tool optimized for tablet and stylus input.",
            icon: <PenTool className="w-6 h-6 text-fuchsia-400" />,
            badge: "Art",
        },
        {
            title: "PodcastPro",
            category: "Audio",
            description: "All-in-one platform for recording, editing, and hosting podcasts.",
            icon: <Radio className="w-6 h-6 text-rose-400" />,
            badge: "Creator",
        }
    ];

    const filteredTools = activeCategory === "All"
        ? tools
        : tools.filter(tool => tool.category === activeCategory);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    };

    // Bubble animation configuration
    const bubbles = [
        { size: 300, x: "10%", y: "20%", bg: "bg-purple-600/20", duration: 25 },
        { size: 400, x: "80%", y: "10%", bg: "bg-cyan-600/20", duration: 30 },
        { size: 250, x: "30%", y: "70%", bg: "bg-pink-600/20", duration: 20 },
        { size: 350, x: "90%", y: "80%", bg: "bg-blue-600/20", duration: 35 },
    ];

    return (
        <div className="min-h-screen text-white overflow-hidden relative selection:bg-cyan-500/30">

            {/* Bubble Background Layer */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {bubbles.map((bubble, idx) => (
                    <motion.div
                        key={idx}
                        className={`absolute rounded-full blur-[100px] ${bubble.bg}`}
                        style={{
                            width: bubble.size,
                            height: bubble.size,
                            left: bubble.x,
                            top: bubble.y,
                        }}
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: bubble.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <header className="w-full mt-12 flex justify-center relative z-20">
                <Navbar />
            </header>

            <div className="relative z-10 container mx-auto px-6 py-24">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <Badge className="mb-4 border-cyan-100/50 text-cyan-300 px-4 py-1 rounded-full uppercase tracking-widest text-xs bg-cyan-900/30">
                        Explore The Future
                    </Badge>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white text-shadow-lg">
                        The Internet’s <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Most Powerful Tools.</span>
                    </h1>
                    <p className="text-gray-800 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
                        Unlock curated collections of AI platforms, design ecosystems, and developer utilities.
                        Supercharge your creativity faster than ever.
                    </p>
                </motion.div>

                {/* Search & Filter Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col gap-8 max-w-4xl mx-auto mb-20"
                >
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow group">
                            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search for tools, platforms, or categories..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all backdrop-blur-md shadow-lg"
                            />
                        </div>
                        <Button size="lg" className="bg-cyan-600/90 hover:bg-cyan-500 text-white border-none rounded-xl px-8 h-auto font-medium shadow-lg shadow-cyan-900/20 transition-all backdrop-blur-xs">
                            <Filter className="w-4 h-4 mr-2" /> Filters
                        </Button>
                    </div>

                    {/* Category Buttons */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((category, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveCategory(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === category
                                    ? "bg-cyan-500 text-white border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                                    : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {filteredTools.map((tool, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
                            layout
                        >
                            <Card className="bg-black/80 border-white/5 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-300 group overflow-hidden backdrop-blur-md h-full flex flex-col rounded-2xl">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-cyan-500/20 transition-colors border border-white/5 group-hover:border-cyan-500/30">
                                            {tool.icon}
                                        </div>
                                        <Badge variant="secondary" className="bg-white/5 text-gray-400 border-none text-xs hover:bg-white/10 px-3">
                                            {tool.badge}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors font-bold tracking-tight">{tool.title}</CardTitle>
                                    <CardDescription className="text-gray-500 text-xs font-semibold uppercase tracking-wider mt-1">{tool.category}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-gray-400 leading-relaxed text-sm font-light">
                                        {tool.description}
                                    </p>
                                </CardContent>
                                <CardFooter className="pt-0 border-t border-white/5 mt-4 pt-4 mx-6 px-0 pb-6">
                                    <Button variant="ghost" className="w-full justify-between text-gray-500 hover:text-cyan-300 hover:bg-cyan-500/10 p-0 h-auto font-medium transition-all hover:pl-2 rounded-lg px-2 py-2">
                                        Learn More <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
