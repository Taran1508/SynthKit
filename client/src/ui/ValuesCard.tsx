import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { motion } from "framer-motion";

interface ValuesCardProps {
  title: string;
  description: string;
}

export default function ValuesCard({ title, description }: ValuesCardProps) {
  return (
    <>
      <motion.div className=" mt-10 mb-16 w-full flex flex-col items-center">
        <Card className="relative z-10 gradient-bar shadow hover:shadow-none w-[100%] h-74 shadow-[0_10px_20px_rgba(0,0,0,0.2)] px-1 py-4 overflow-hidden rounded-[10px] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
          <CardHeader>
            <CardTitle className="font-bold">{title}</CardTitle>
          </CardHeader>
          <CardContent className="flex relative z-10 flex-col items-start gap-5 text-gray-700 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
            <p className="mt-[-2px] ">{description}</p>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
