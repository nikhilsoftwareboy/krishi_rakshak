'use client'

import { SplineScene } from "./splite";
import { Card } from "./card"
import { Spotlight } from "./spotlight"
import { motion } from "framer-motion"
import HeroVideoDialog from "./hero-video-dialog"
import { Hero } from "./hero-with-group-of-images-text-and-two-buttons";
import { Button } from "./button";
import { BoxReveal } from "./box-reveal";
import { Cpu, GitBranch, LineChart, Cloud, Clock, Users, Leaf, Camera, Newspaper } from "lucide-react";
import Link from 'next/link';

// First, let's create a type for the feature sections
interface FeatureSection {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

// Create modular feature sections
const modelFeatures: FeatureSection[] = [
  {
    icon: <Cpu className="w-5 h-5 md:w-6 md:h-6 text-green-500" />,
    title: "मॉडल आर्किटेक्चर",
    items: [
      "CNN आधारित मॉडल जो 98.7% सटीकता के साथ 40+ फसल रोगों की पहचान करता है",
      "ResNet50 और VGG16 का उपयोग",
      "ट्रांसफर लर्निंग का उपयोग करके मॉडल को ऑप्टिमाइज़ किया गया",
      "एंसेम्बल लर्निंग तकनीक का उपयोग"
    ]
  },
  {
    icon: <GitBranch className="w-5 h-5 md:w-6 md:h-6 text-green-500" />,
    title: "प्रोसेसिंग पाइपलाइन",
    items: [
      "इमेज प्री-प्रोसेसिंग: छवि का आकार बदलना, नॉर्मलाइजेशन",
      "ऑग्मेंटेशन: रोटेशन, फ्लिपिंग, और स्केलिंग",
      "फीचर एक्सट्रैक्शन: कन्वोल्यूशनल लेयर्स द्वारा",
      "क्लासिफिकेशन: मल्टी-हेड अटेंशन मैकेनिज्म"
    ]
  },
  {
    icon: <LineChart className="w-5 h-5 md:w-6 md:h-6 text-green-500" />,
    title: "प्रदर्शन मेट्रिक्स",
    items: [
      "रीयल-टाइम प्रोसेसिंग: TensorFlow और PyTorch का उपयोग",
      "API रेस्पांस टाइम: <100ms",
      "बैच प्रोसेसिंग: 32 छवियां/सेकंड",
      "GPU एक्सेलरेशन: NVIDIA CUDA समर्थन"
    ]
  },
  {
    icon: <Cloud className="w-5 h-5 md:w-6 md:h-6 text-green-500" />,
    title: "डिप्लॉयमेंट और स्केलिंग",
    items: [
      "कंटेनराइज्ड: Docker और Kubernetes",
      "ऑटो-स्केलिंग: लोड के आधार पर",
      "एज कम्प्यूटिंग: कम लेटेंसी",
      "फॉल्ट टॉलरेंस: स्वचालित पुनर्प्राप्ति"
    ]
  }
];

// Add this after modelFeatures array

interface Challenge {
  title: string;
  problem: string;
  solution: string;
  impact: string;
  icon: React.ReactNode;
}

const farmingChallenges: Challenge[] = [
  {
    title: "रोग पहचान में देरी",
    problem: "पारंपरिक तरीकों से फसल रोगों की पहचान में समय लगता है, जिससे फसल को नुकसान होता है।",
    solution: "हमारी AI तकनीक 30 सेकंड से भी कम समय में रोग की सटीक पहचान करती है।",
    impact: "फसल की क्षति को 60% तक कम करने में सफल",
    icon: <Clock className="w-6 h-6 text-yellow-500" />
  },
  {
    title: "विशेषज्ञों तक पहुंच",
    problem: "दूरदराज के क्षेत्रों में कृषि विशेषज्ञों तक पहुंच सीमित है।",
    solution: "24x7 AI-आधारित सलाह और स्थानीय विशेषज्ञों से वीडियो परामर्श की सुविधा।",
    impact: "10,000+ किसानों को प्रतिदिन सहायता",
    icon: <Users className="w-6 h-6 text-yellow-500" />
  },
  {
    title: "उपचार की जानकारी",
    problem: "सही उपचार और दवाओं की जानकारी का अभाव।",
    solution: "स्थानीय भाषा में व्यापक उपचार गाइड और नजदीकी दुकानों की जानकारी।",
    impact: "85% सफल उपचार दर",
    icon: <Leaf className="w-6 h-6 text-yellow-500" />
  }
];

// Create a modular Feature component
const FeatureSection = ({ icon, title, items }: FeatureSection) => (
  <BoxReveal boxColor={"#22c55e"} duration={0.5}>
    <div className="space-y-4">
      <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
        <span className="bg-green-500/20 p-2 rounded-lg shrink-0">
          {icon}
        </span>
        <span className="leading-tight">{title}</span>
      </h3>
      <div className="text-gray-300 space-y-3">
        {items.map((item, index) => (
          <p key={index}>
            → <span className="font-semibold text-green-500">{item.split(":")[0]}</span>
            {item.includes(":") ? `: ${item.split(":")[1]}` : ""}
          </p>
        ))}
      </div>
    </div>
  </BoxReveal>
);

// Add this new component
const ChallengeCard = ({ title, problem, solution, impact, icon }: Challenge) => (
  <BoxReveal boxColor={"#eab308"} duration={0.5}>
    <div className="bg-black/40 p-6 rounded-xl border border-yellow-500/20 h-full">
      <div className="bg-yellow-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <div className="space-y-4">
        <div>
          <p className="text-yellow-500 font-semibold mb-1">समस्या:</p>
          <p className="text-gray-300 text-sm">{problem}</p>
        </div>
        <div>
          <p className="text-green-500 font-semibold mb-1">समाधान:</p>
          <p className="text-gray-300 text-sm">{solution}</p>
        </div>
        <div className="pt-2 border-t border-yellow-500/20">
          <p className="text-white font-semibold">प्रभाव:</p>
          <p className="text-yellow-500 font-bold">{impact}</p>
        </div>
      </div>
    </div>
  </BoxReveal>
);

// Add this section before the AI Model Technical Section
const ChallengesSection = () => (
  <div className="w-full bg-black/[0.96] py-16 mt-16">
    <div className="container mx-auto px-4">
      <BoxReveal boxColor={"#eab308"} duration={0.5}>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            किसानों की चुनौतियां और हमारा समाधान
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            हम समझते हैं कि कृषि में कई चुनौतियां आती हैं। इसलिए हमने एक व्यापक समाधान विकसित किया है।
          </p>
        </div>
      </BoxReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {farmingChallenges.map((challenge, index) => (
          <ChallengeCard key={index} {...challenge} />
        ))}
      </div>
    </div>
  </div>
);

export function SplineSceneBasic() {
  return (
    <>
      <Card className="w-full min-h-[600px] md:h-[500px] bg-black/[0.96] relative overflow-hidden border-0">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          color="white"
        />
        
        <div className="flex flex-col md:flex-row h-full w-full">
          {/* Left content */}
          <div className="flex-1 py-6 px-4 md:px-8 relative z-10 flex flex-col justify-center text-center md:text-left w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-red-500">
                कृषि रक्षक
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full"
            >
              <p className="mt-4 text-lg sm:text-xl md:text-2xl font-semibold text-yellow-500 tracking-wide">
                AI की शक्ति से आपकी फसलों की सुरक्षा
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full"
            >
              <p className="mt-6 text-neutral-300 max-w-lg mx-auto md:mx-0 leading-relaxed text-sm md:text-base">
                आधुनिक AI तकनीक के साथ, अब फसल रोग पहचान हुई और भी आसान। 
                एक क्लिक में पाएं विशेषज्ञ स्तर की सलाह और समाधान। 
                हमारी तकनीक आपकी फसल की सुरक्षा का वादा करती है।
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center md:justify-start"
            >
              <a 
                href="https://helixai.vercel.app/helix"
                target="_blank"
                rel="noopener noreferrer" 
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all hover:scale-105 transform flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                फसल स्कैन करें
              </a>
              <Link 
                href="/news"
                className="px-6 py-3 bg-transparent border-2 border-green-500 text-green-500 hover:bg-green-500/10 rounded-lg font-semibold transition-all hover:scale-105 transform flex items-center justify-center gap-2"
              >
                <Newspaper className="w-5 h-5" />
                कृषि समाचार
              </Link>
            </motion.div>
          </div>

          {/* Right content */}
          <div className="flex-1 relative h-[300px] md:h-full w-full">
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>

      {/* Video Dialog Section */}
      <div className="relative w-full mt-8">
        <HeroVideoDialog
          className="w-full"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/90SY5wAZdbc?si=tWI3-NRK5UEc8p5l"
          thumbnailSrc="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg"
          thumbnailAlt="Agricultural AI Technology - Farmer using modern technology"
        />

        {/* Overlay Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-center px-4"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-wide text-shadow-lg"
            >
              स्मार्ट खेती, बेहतर कल
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light text-shadow-md"
            >
              आधुनिक तकनीक के साथ, हर फसल सुरक्षित
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* New Hero Section with Images */}
      <Hero />

      {/* Add this line before the AI Model Technical Section */}
      <ChallengesSection />

      {/* AI Model Technical Section */}
      <div className="w-full bg-black/[0.96] py-12 md:py-20 mt-16">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column - Main Heading */}
            <div className="lg:col-span-3 w-full">
              <BoxReveal boxColor={"#22c55e"} duration={0.5}>
                <p className="text-[2.5rem] md:text-[3.5rem] font-bold text-white leading-tight">
                  AI मॉडल<br />विश्लेषण<span className="text-green-500">.</span>
                </p>
              </BoxReveal>

              <BoxReveal boxColor={"#22c55e"} duration={0.5}>
                <h2 className="mt-4 text-lg md:text-xl text-gray-300">
                  उन्नत <span className="text-green-500">कृत्रिम बुद्धिमत्ता</span> के साथ फसल रोग पहचान
                </h2>
              </BoxReveal>

              <BoxReveal boxColor={"#22c55e"} duration={0.5}>
                <Button size="lg" className="bg-green-500 hover:bg-green-600 w-full mt-8">
                  तकनीकी विवरण
                </Button>
              </BoxReveal>

              {/* Key Stats */}
              <BoxReveal boxColor={"#22c55e"} duration={0.5}>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-1 gap-6">
                  <div className="border-l-4 border-green-500 pl-4">
                    <p className="text-3xl md:text-4xl font-bold text-white">98.7%</p>
                    <p className="text-sm md:text-base text-gray-400">सटीकता दर</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <p className="text-3xl md:text-4xl font-bold text-white">40+</p>
                    <p className="text-sm md:text-base text-gray-400">रोग पहचान</p>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4 col-span-2 md:col-span-1">
                    <p className="text-3xl md:text-4xl font-bold text-white">100k+</p>
                    <p className="text-sm md:text-base text-gray-400">प्रशिक्षण छवियां</p>
                  </div>
                </div>
              </BoxReveal>
            </div>

            {/* Right Columns - Feature Sections */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-8">
              {modelFeatures.map((feature, index) => (
                <FeatureSection key={index} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
} 