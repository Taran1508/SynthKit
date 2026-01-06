import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Explore", path: "/explore" },
    { name: "Insights", path: "/insights" },
    { name: "What's New", path: "/whats-new" },
  ];
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className=""
      >
        <NavigationMenu viewport={false} className="bg-tranparent">
          <NavigationMenuList className="">
            <NavigationMenuItem className="from-muted/50 ml-32 mr-48 text-lg text-center font-bold to-muted flex h-[5px]  flex-col justify-end rounded-md no-underline outline-hidden select-none focus:shadow-md">
              SynthKit.
            </NavigationMenuItem>
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.path} className=" mr-5">
                <NavigationMenuLink asChild>
                  <Link
                    className="from-muted/50 mr-2 text-sm text-center to-muted flex h-[5px] flex-col justify-end rounded-md no-underline outline-hidden select-none"
                    to={link.path}
                  >
                    {link.name}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem className="from-muted/50 ml-4 mt-2 mr-48 text-center to-muted flex h-[5px]  flex-col justify-end rounded-md no-underline outline-hidden select-none focus:shadow-md">
              <Link to="/login">
                <Button variant="logintype" size="login">
                  Login
                </Button>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </motion.div>
    </>
  );
}
