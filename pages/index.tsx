import { SplineSceneBasic } from "../components/ui/code.demo";
import { Geist, Geist_Mono } from "next/font/google";
import { motion } from "framer-motion";
import { Leaf, Shield, Users, Clock, Github, Instagram, Linkedin, LucideIcon } from "lucide-react";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { MainNav } from "@/components/main-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Feature card interface
interface FeatureCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const features: FeatureCard[] = [
  {
    title: "तत्काल पहचान",
    description: "मात्र एक फोटो से 30 सेकंड में रोग की पहचान",
    icon: <Clock className="w-6 h-6" />,
    color: "from-purple-500 to-blue-500"
  },
  {
    title: "विशेषज्ञ समाधान",
    description: "विस्तृत उपचार सुझाव और रोकथाम के उपाय",
    icon: <Shield className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "स्थानीय सहायता",
    description: "आपके क्षेत्र के कृषि विशेषज्ञों से जुड़ें",
    icon: <Users className="w-6 h-6" />,
    color: "from-orange-500 to-yellow-500"
  }
];

const FeatureCard = ({ title, description, icon, color }: FeatureCard) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="relative group"
  >
    <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-2xl blur-xl opacity-25 group-hover:opacity-40 transition-opacity`} />
    <div className="relative p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/20 transition-all">
      <div className={`w-12 h-12 mb-4 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  </motion.div>
);

const SocialLink = ({ 
  href, 
  icon: Icon, 
  label 
}: { 
  href: string; 
  icon: LucideIcon;
  label: string; 
}) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-green-500 transition-all duration-300"
    aria-label={label}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    <Icon className="w-6 h-6" />
  </motion.a>
);

export default function Home() {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen w-full font-[family-name:var(--font-geist-sans)] bg-gradient-to-b from-black via-gray-900 to-black overflow-x-hidden`}>
      {/* Navigation */}
      <MainNav />

      {/* Hero Section */}
      <main className="flex flex-col w-full">
        <section className="w-full pt-16">
          <SplineSceneBasic />
        </section>

        {/* Features Section */}
        <section className="w-full px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-green-500" />
                <span className="text-sm font-semibold text-green-500 uppercase tracking-wider">
                  कृषि का भविष्य
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                स्मार्ट खेती का नया युग
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                आधुनिक तकनीक और पारंपरिक ज्ञान का संगम, आपकी फसल की बेहतर सुरक्षा के लिए
              </p>
            </motion.div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 sm:px-0">
              {features.map((feature, index) => (
                <FeatureCard key={index} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* Creator Section */}
        <section className="w-full py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <HandWrittenTitle />
              
              <motion.div 
                className="flex items-center gap-8 mt-8"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <SocialLink 
                  href="https://github.com/nikhilsoftwareboy" 
                  icon={Github}
                  label="GitHub"
                />
                <SocialLink 
                  href="https://www.instagram.com/nikhil24_.__" 
                  icon={Instagram}
                  label="Instagram"
                />
                <SocialLink 
                  href="https://www.linkedin.com/in/nikhil--kumar--singh/" 
                  icon={Linkedin}
                  label="LinkedIn"
                />
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
