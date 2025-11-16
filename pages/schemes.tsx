import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Users, 
  FileText, 
  CheckCircle2, 
  ExternalLink,
  ScrollText,
  BadgeIndianRupee
} from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

interface Scheme {
  id: string;
  title: string;
  shortDescription: string;
  eligibility: string[];
  benefits: string[];
  documents: string[];
  applicationProcess: string[];
  lastDate?: string;
  link: string;
}

const schemes: Scheme[] = [
  {
    id: "pm-kisan",
    title: "पीएम किसान सम्मान निधि योजना",
    shortDescription: "किसानों को प्रति वर्ष ₹6,000 की वित्तीय सहायता प्रदान की जाती है, जो कि तीन समान किस्तों में दी जाती है। यह योजना 1 दिसंबर 2018 को शुरू की गई थी।",
    eligibility: [
      "2 हेक्टेयर तक की कृषि भूमि वाले किसान परिवार",
      "भूमि के रिकॉर्ड में दर्ज किसान परिवार",
      "परिवार में पति, पत्नी और नाबालिग बच्चे शामिल हैं",
      "संस्थागत भूमि धारक पात्र नहीं हैं",
      "संवैधानिक पदों के वर्तमान या पूर्व धारक पात्र नहीं हैं",
      "₹10,000 से अधिक पेंशन वाले सेवानिवृत्त कर्मचारी पात्र नहीं हैं",
      "डॉक्टर, इंजीनियर जैसे पेशेवर पात्र नहीं हैं"
    ],
    benefits: [
      "प्रति वर्ष ₹6,000 की आर्थिक सहायता",
      "प्रति 4 महीने में ₹2,000 की तीन किस्तें (अप्रैल, अगस्त और दिसंबर में)",
      "DBT के माध्यम से सीधे बैंक खाते में भुगतान",
      "कृषि खर्चों को पूरा करने में मदद",
      "आर्थिक तनाव को कम करने में सहायता"
    ],
    documents: [
      "आधार कार्ड (अनिवार्य)",
      "बैंक खाता विवरण (IFSC कोड सहित)",
      "भूमि स्वामित्व के दस्तावेज",
      "पहचान पत्र (ड्राइविंग लाइसेंस/वोटर आईडी/NREGA जॉब कार्ड)",
      "मोबाइल नंबर"
    ],
    applicationProcess: [
      "pmkisan.gov.in पर जाएं",
      "फार्मर्स कॉर्नर में नया किसान पंजीकरण पर क्लिक करें",
      "ग्रामीण या शहरी किसान श्रेणी चुनें",
      "आधार और मोबाइल नंबर दर्ज करें",
      "व्यक्तिगत विवरण, बैंक खाता जानकारी और भूमि विवरण भरें",
      "ई-केवाईसी प्रक्रिया पूरी करें",
      "कॉमन सर्विस सेंटर (CSC) या स्थानीय राजस्व अधिकारी के माध्यम से भी पंजीकरण कर सकते हैं"
    ],
    link: "https://pmkisan.gov.in/"
  },
  {
    id: "pm-fasal-bima",
    title: "प्रधानमंत्री फसल बीमा योजना",
    shortDescription: "2016 में शुरू की गई यह योजना प्राकृतिक आपदाओं, कीट और बीमारियों से फसल नुकसान की स्थिति में किसानों को वित्तीय सहायता प्रदान करती है। यह किसानों की आय को स्थिर करने और आधुनिक कृषि पद्धतियों को अपनाने को प्रोत्साहित करती है।",
    eligibility: [
      "सभी किसान (बटाईदार और किराएदार किसान सहित) जो अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाते हैं",
      "अधिसूचित/बीमित फसलों में बीमा योग्य हित रखने वाले किसान",
      "राज्य सरकार द्वारा निर्धारित कट-ऑफ तिथि से पहले नामांकन आवश्यक है",
      "सभी ऋणी और गैर-ऋणी किसान पात्र हैं"
    ],
    benefits: [
      "व्यापक कवरेज - प्राकृतिक आपदाएं, कीट और बीमारियां शामिल",
      "किफायती प्रीमियम - खरीफ फसलों के लिए 2%, रबी फसलों के लिए 1.5%, बागवानी फसलों के लिए 5%",
      "शेष प्रीमियम सरकार द्वारा सब्सिडी",
      "कटाई के बाद 14 दिनों तक के नुकसान का कवरेज",
      "प्रतिकूल मौसम के कारण बुवाई न कर पाने की स्थिति में भी कवरेज",
      "दो महीने के भीतर दावों का निपटारा",
      "बैंक से ऋण प्राप्त करने में आसानी"
    ],
    documents: [
      "आधार कार्ड (पहचान सत्यापन के लिए)",
      "भूमि रिकॉर्ड (स्वामित्व या किरायेदारी का प्रमाण)",
      "फसल विवरण",
      "बैंक खाता जानकारी (DBT के लिए)",
      "किसान पंजीकरण फॉर्म",
      "फसल बोने का प्रमाण"
    ],
    applicationProcess: [
      "ऑनलाइन आवेदन: pmfby.gov.in पर जाएं",
      "पंजीकरण खंड में जाकर आवेदन फॉर्म भरें",
      "आवश्यक दस्तावेज अपलोड करें",
      "प्रीमियम का भुगतान करें",
      "नजदीकी कॉमन सर्विस सेंटर (CSC) पर जाकर भी आवेदन कर सकते हैं",
      "स्थानीय कृषि विभाग कार्यालय से संपर्क कर सकते हैं",
      "अधिकृत बीमा एजेंटों के माध्यम से भी आवेदन कर सकते हैं"
    ],
    link: "https://pmfby.gov.in/"
  },
  {
    id: "kisan-credit-card",
    title: "किसान क्रेडिट कार्ड योजना",
    shortDescription: "1998 में शुरू की गई यह योजना किसानों को उनकी कृषि आवश्यकताओं के लिए समय पर और पर्याप्त क्रेडिट प्रदान करती है। यह योजना पशुपालन, मत्स्य पालन जैसी संबद्ध गतिविधियों के लिए भी वित्तीय सहायता प्रदान करती है।",
    eligibility: [
      "भूमि के मालिक या कृषक किसान",
      "बटाईदार और किराएदार किसान",
      "स्वयं सहायता समूह (SHG) या संयुक्त देयता समूह (JLG) के सदस्य",
      "डेयरी, मुर्गी पालन और मत्स्य पालन में शामिल किसान",
      "कृषि और संबद्ध क्षेत्रों में कार्यरत किसान"
    ],
    benefits: [
      "₹3 लाख तक का ऋण उपलब्ध",
      "₹1.6 लाख तक के ऋण के लिए कोई जमानत नहीं",
      "2% से 4% तक की ब्याज दर, सरकारी सब्सिडी उपलब्ध",
      "समय पर भुगतान पर 3% का प्रोत्साहन",
      "5 साल की वैधता, वार्षिक समीक्षा के अधीन",
      "₹50,000 तक का व्यक्तिगत दुर्घटना बीमा कवर",
      "बीज, उर्वरक और अन्य कृषि इनपुट खरीदने के लिए आसान पहुंच",
      "अनौपचारिक साहूकारों पर निर्भरता कम करता है",
      "फसल चक्र और अप्रत्याशित घटनाओं के दौरान वित्तीय स्थिरता"
    ],
    documents: [
      "आधार कार्ड (पहचान सत्यापन के लिए)",
      "भूमि स्वामित्व प्रमाण या किरायेदारी दस्तावेज",
      "बैंक खाता विवरण (ऋण वितरण के लिए)",
      "पासपोर्ट साइज फोटो",
      "आय प्रमाण पत्र",
      "पिछले ऋणों का विवरण (यदि कोई हो)"
    ],
    applicationProcess: [
      "ऑनलाइन आवेदन: बैंक की वेबसाइट या KCC पोर्टल पर जाएं",
      "आवेदन फॉर्म भरें और आवश्यक जानकारी प्रदान करें",
      "सभी आवश्यक दस्तावेज अपलोड करें",
      "नजदीकी बैंक शाखा में जाकर भी आवेदन कर सकते हैं",
      "कॉमन सर्विस सेंटर (CSC) के माध्यम से भी आवेदन कर सकते हैं",
      "बैंक द्वारा आवेदन की जांच और मूल्यांकन",
      "स्वीकृति के बाद KCC जारी किया जाता है"
    ],
    link: "https://www.india.gov.in/spotlight/kisan-credit-card-kcc"
  },
  {
    id: "e-nam",
    title: "राष्ट्रीय कृषि बाजार (ई-नाम)",
    shortDescription: "14 अप्रैल 2016 को शुरू की गई यह योजना कृषि उपज की बिक्री के लिए एक एकीकृत ऑनलाइन ट्रेडिंग प्लेटफॉर्म है। कृषि और किसान कल्याण मंत्रालय के अंतर्गत लघु किसान कृषि व्यवसाय संघ (SFAC) द्वारा कार्यान्वित, यह मंडियों को जोड़कर पूरे भारत में कृषि वस्तुओं का व्यापार सुगम बनाती है।",
    eligibility: [
      "सभी किसान जो अपनी उपज को ई-नाम से जुड़ी मंडियों में बेचना चाहते हैं",
      "पंजीकृत व्यापारी और खरीदार",
      "कमीशन एजेंट",
      "मंडी बोर्ड और बाजार समितियां",
      "FPO और किसान समूह"
    ],
    benefits: [
      "1000+ APMC मंडियों को जोड़ने वाला एकीकृत ट्रेडिंग प्लेटफॉर्म",
      "90+ कृषि वस्तुओं का ऑनलाइन व्यापार",
      "वास्तविक मांग और आपूर्ति पर आधारित पारदर्शी मूल्य निर्धारण",
      "सीधे किसानों के बैंक खातों में भुगतान",
      "मोबाइल ऐप द्वारा वास्तविक समय की जानकारी",
      "स्थानीय बाजार से परे व्यापक खरीदार आधार",
      "बिचौलियों की संख्या कम होने से लागत में कमी",
      "गुणवत्ता मूल्यांकन प्रणाली द्वारा बेहतर मूल्य प्राप्ति",
      "SMS और मोबाइल ऐप द्वारा बाजार की जानकारी"
    ],
    documents: [
      "आधार कार्ड",
      "भूमि स्वामित्व प्रमाण",
      "बैंक खाता विवरण (सीधे भुगतान के लिए)",
      "मोबाइल नंबर",
      "पैन कार्ड (वैकल्पिक)",
      "किसान पहचान पत्र"
    ],
    applicationProcess: [
      "नजदीकी ई-नाम मंडी में पंजीकरण करें",
      "ई-नाम पोर्टल पर ऑनलाइन पंजीकरण करें",
      "आवश्यक दस्तावेज जमा करें",
      "लॉट आईडी प्राप्त करें",
      "उपज की गुणवत्ता जांच कराएं",
      "ऑनलाइन नीलामी में भाग लें",
      "सर्वोच्च बोली लगाने वाले को उपज का विक्रय",
      "सीधे बैंक खाते में भुगतान प्राप्त करें"
    ],
    link: "https://enam.gov.in/"
  },
  {
    id: "pm-kmy",
    title: "प्रधानमंत्री किसान मानधन योजना",
    shortDescription: "12 सितंबर 2019 को शुरू की गई यह पेंशन योजना छोटे और सीमांत किसानों को बुढ़ापे में वित्तीय सुरक्षा प्रदान करती है। भारतीय जीवन बीमा निगम (LIC) द्वारा प्रबंधित, यह योजना 60 वर्ष की आयु के बाद ₹3,000 प्रति माह की निश्चित पेंशन प्रदान करती है।",
    eligibility: [
      "18 से 40 वर्ष की आयु के किसान",
      "2 हेक्टेयर तक की कृषि योग्य भूमि वाले छोटे और सीमांत किसान",
      "40 वर्ष की आयु से पहले नामांकन आवश्यक",
      "अन्य किसी सरकारी पेंशन योजना के लाभार्थी नहीं होने चाहिए",
      "आयकर दाता नहीं होना चाहिए"
    ],
    benefits: [
      "60 वर्ष की आयु के बाद ₹3,000 प्रति माह की निश्चित पेंशन",
      "किसान के योगदान के बराबर केंद्र सरकार का योगदान",
      "प्रवेश आयु के आधार पर ₹55 से ₹200 तक का मासिक योगदान",
      "सेवानिवृत्ति के बाद मृत्यु की स्थिति में जीवनसाथी को ₹1,500 प्रति माह पारिवारिक पेंशन",
      "PM-KISAN खाते से सीधे योगदान की कटौती की सुविधा",
      "LIC द्वारा पेंशन फंड का प्रबंधन",
      "23.38 लाख से अधिक किसान लाभान्वित"
    ],
    documents: [
      "आधार कार्ड",
      "बैंक खाता विवरण (IFSC कोड सहित)",
      "मोबाइल नंबर",
      "भूमि स्वामित्व प्रमाण",
      "आयु प्रमाण पत्र",
      "नामांकन फॉर्म"
    ],
    applicationProcess: [
      "नजदीकी कॉमन सर्विस सेंटर (CSC) पर जाएं",
      "pmkmy.gov.in पर ऑनलाइन पंजीकरण करें",
      "आवश्यक दस्तावेज जमा करें",
      "मासिक योगदान राशि का चयन करें",
      "नामांकन फॉर्म भरें",
      "राज्य नोडल अधिकारियों से सहायता प्राप्त कर सकते हैं",
      "पंजीकरण की पुष्टि प्राप्त करें",
      "नियमित मासिक योगदान सुनिश्चित करें"
    ],
    link: "https://pmkmy.gov.in/"
  },
  {
    id: "deds",
    title: "डेयरी उद्यमिता विकास योजना",
    shortDescription: "2010 में शुरू की गई यह योजना डेयरी क्षेत्र में स्वरोजगार को बढ़ावा देने और बुनियादी ढांचे को मजबूत करने के लिए है। यह व्यक्तियों और समूहों को डेयरी से संबंधित व्यवसाय स्थापित करने या विस्तार करने के लिए वित्तीय सहायता प्रदान करती है।",
    eligibility: [
      "व्यक्तिगत किसान",
      "स्वयं सहायता समूह (SHGs)",
      "सहकारी समितियां",
      "व्यवहार्य परियोजना योजना होनी चाहिए",
      "डेयरी क्षेत्र में नया व्यवसाय शुरू करने या मौजूदा को बढ़ाने की इच्छा रखने वाले",
      "भूमि स्वामित्व या पट्टे पर भूमि होनी चाहिए"
    ],
    benefits: [
      "छोटी डेयरी इकाइयों (10 पशु तक) की स्थापना के लिए सहायता",
      "बछिया पालन के लिए वित्तीय मदद",
      "दुग्ध उपकरण और मशीनों की खरीद में सहायता",
      "कोल्ड स्टोरेज और परिवहन सुविधाओं की स्थापना",
      "डेयरी विपणन आउटलेट की स्थापना",
      "सामान्य श्रेणी: परियोजना लागत का 25% सब्सिडी",
      "SC/ST किसान: 33.33% सब्सिडी",
      "छोटी डेयरी इकाइयों के लिए ₹17,500 तक की सब्सिडी",
      "3 से 7 वर्षों में ऋण चुकाने की सुविधा"
    ],
    documents: [
      "आधार कार्ड",
      "भूमि स्वामित्व दस्तावेज",
      "बैंक खाता विवरण",
      "विस्तृत परियोजना प्रस्ताव",
      "पशुपालन अनुभव प्रमाण (यदि कोई हो)",
      "आय प्रमाण पत्र",
      "जाति प्रमाण पत्र (SC/ST श्रेणी के लिए)"
    ],
    applicationProcess: [
      "विस्तृत परियोजना प्रस्ताव तैयार करें",
      "अपने बैंक में प्रस्ताव जमा करें",
      "बैंक द्वारा मूल्यांकन",
      "NABARD से सब्सिडी स्वीकृति",
      "ऋण वितरण",
      "इकाई की स्थापना",
      "नियमित ऋण चुकौती",
      "प्रगति की निगरानी और रिपोर्टिंग"
    ],
    link: "https://dahd.nic.in/related-links/dairy-entrepreneurship-development-scheme"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function SchemesPage() {
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors w-fit">
            <ArrowLeft className="w-5 h-5" />
            <span>वापस जाएं</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-emerald-500 text-emerald-400">सरकारी योजनाएं</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-400 bg-clip-text text-transparent">
            किसानों के लिए सरकारी योजनाएं
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            किसानों की आर्थिक स्थिति को मजबूत बनाने के लिए चलाई जा रही महत्वपूर्ण योजनाएं
          </p>
        </motion.div>

        {!selectedScheme ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {schemes.map((scheme) => (
              <motion.div key={scheme.id} variants={item}>
                <Card 
                  className="cursor-pointer group hover:scale-[1.02] transition-all duration-300 border-gray-800 hover:border-emerald-500/30 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 overflow-hidden relative"
                  onClick={() => setSelectedScheme(scheme)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute -right-8 -top-8 w-16 h-16 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-300" />
                  
                  <CardContent className="p-6 relative">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400">
                        नई योजना
                      </Badge>
                      <Badge variant="outline" className="border-gray-700 text-gray-400">
                        सक्रिय
                      </Badge>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                      {scheme.title}
                    </h2>
                    
                    <p className="text-gray-400 mb-6 line-clamp-3">
                      {scheme.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <Users className="w-4 h-4 text-emerald-400" />
                        <span>{scheme.eligibility.length} पात्रता मानदंड</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>{scheme.benefits.length} लाभ</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <FileText className="w-4 h-4 text-emerald-400" />
                        <span>{scheme.documents.length} दस्तावेज़</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                      <Button 
                        variant="ghost" 
                        className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 gap-2"
                      >
                        विस्तृत जानकारी
                        <ArrowLeft className="w-4 h-4 rotate-[225deg]" />
                      </Button>
                      
                      <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <BadgeIndianRupee className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto"
          >
            <Button 
              variant="ghost"
              onClick={() => setSelectedScheme(null)}
              className="mb-8 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              सभी योजनाएं देखें
            </Button>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-900 rounded-2xl shadow-lg border border-gray-800 p-8"
            >
              <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 mb-4">
                सरकारी योजना
              </Badge>
              <h1 className="text-4xl font-bold text-white mb-4">{selectedScheme.title}</h1>
              <p className="text-xl text-gray-400 mb-8">{selectedScheme.shortDescription}</p>

              <Separator className="my-8 bg-gray-800" />

              <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6 text-emerald-400" />
                  पात्रता
                </h2>
                <ul className="space-y-4">
                  {selectedScheme.eligibility.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                  <BadgeIndianRupee className="w-6 h-6 text-emerald-400" />
                  योजना के लाभ
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedScheme.benefits.map((benefit, index) => (
                    <div key={index} className="bg-gray-800/50 p-4 rounded-lg text-gray-300">
                      {benefit}
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-emerald-400" />
                  आवश्यक दस्तावेज़
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedScheme.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                      {doc}
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                  <ScrollText className="w-6 h-6 text-emerald-400" />
                  आवेदन प्रक्रिया
                </h2>
                <div className="space-y-4">
                  {selectedScheme.applicationProcess.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-300 mt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-white mb-6">अक्सर पूछे जाने वाले प्रश्न</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  <AccordionItem value="q1" className="border-gray-800">
                    <AccordionTrigger className="text-gray-200 hover:text-emerald-400">
                      क्या मैं इस योजना के लिए पात्र हूं?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400">
                      पात्रता जांचने के लिए ऊपर दी गई पात्रता सूची देखें और अपने दस्तावेज़ों को तैयार रखें।
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </section>

              <div className="flex justify-center">
                <Button 
                  asChild
                  className="bg-emerald-600 hover:bg-emerald-700 text-lg gap-2"
                >
                  <a 
                    href={selectedScheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    आधिकारिक वेबसाइट पर जाएं
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </main>
    </div>
  );
}