import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { SafeImage } from '@/components/ui/safe-image';

interface NewsDataArticle {
  title: string;
  description: string;
  pubDate: string;
  source_id: string;
  image_url: string;
  link: string;
}

// Define interfaces
interface NewsArticle {
  id: string;
  title: string;
  description: string;
  date: string;
  source: string;
  imageUrl: string;
  url?: string;
}

const NEWS_DATA_API_KEY = 'pub_67069adeca90b097e0821af6c1f31cf6961b0';

export default function NewsPage() {
  const [hindiNews, setHindiNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hindiNewsNextPage, setHindiNewsNextPage] = useState<string | null>(null);

  // Function to check if user has scrolled near bottom
  const handleScroll = () => {
    if (
      window.innerHeight + document.documentElement.scrollTop
      === document.documentElement.offsetHeight
    ) {
      if (hindiNewsNextPage && !loading) {
        fetchHindiNews();
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    fetchHindiNews(); // Initial fetch
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Fetch Hindi agriculture news
  const fetchHindiNews = async () => {
    try {
      setLoading(true);
      console.log('Fetching Hindi agriculture news...');
      
      const response = await fetch(
        `https://newsdata.io/api/1/news?` +
        `apikey=${NEWS_DATA_API_KEY}&` +
        `country=in&` +
        `language=hi&` +
        `category=business,environment&` + 
        `q=कृषि OR किसान OR खेती OR फसल` +
        (hindiNewsNextPage ? `&page=${hindiNewsNextPage}` : '')
      );
      
      const result = await response.json();
      console.log('Hindi Agriculture News API Response:', result);

      if (result.status !== 'success') {
        throw new Error(result.message || 'Failed to fetch agriculture news');
      }

      setHindiNewsNextPage(result.nextPage);

      const transformedData: NewsArticle[] = result.results?.map((article: NewsDataArticle, index: number) => ({
        id: `hindi-${hindiNews.length + index}`,
        title: article.title || 'शीर्षक उपलब्ध नहीं',
        description: article.description || 'विवरण उपलब्ध नहीं',
        date: article.pubDate || new Date().toISOString(),
        source: article.source_id || 'अज्ञात स्रोत',
        imageUrl: article.image_url || 'https://images.pexels.com/photos/2434851/pexels-photo-2434851.jpeg',
        url: article.link
      })) || [];

      setHindiNews(prev => [...prev, ...transformedData]);
    } catch (err: unknown) {
      console.error('Hindi Agriculture News API Error:', err);
      setError(`कृषि समाचार प्राप्त करने में समस्या: ${err instanceof Error ? err.message : 'अज्ञात त्रुटि'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Navigation Bar */}
      <nav className="bg-black/50 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-white hover:text-green-500 transition-colors w-fit">
            <ArrowLeft className="w-5 h-5" />
            <span>वापस जाएं</span>
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 relative"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>

          {/* Main heading with gradient and animation */}
          <motion.h1 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-4xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            <span className="inline-block bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 text-transparent bg-clip-text">
              कृषि समाचार
            </span>
          </motion.h1>

          {/* Stylish divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
            <Newspaper className="w-6 h-6 text-green-500" />
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
          </div>

          {/* Enhanced subheading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <p className="text-xl md:text-2xl text-gray-300 font-medium">
              खेती-बाड़ी से जुड़ी ताज़ा खबरें और जानकारी
            </p>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              किसानों की आवाज़ • कृषि तकनीक • मौसम अपडेट • बाज़ार भाव • नीतिगत समाचार
            </p>
          </motion.div>

          {/* Stats or highlights */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 mt-8"
          >
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-800">
              <span className="text-green-500 font-semibold">24/7</span>
              <span className="text-gray-400 ml-2">लाइव अपडेट</span>
            </div>
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-800">
              <span className="text-green-500 font-semibold">द्विभाषी</span>
              <span className="text-gray-400 ml-2">समाचार</span>
            </div>
            <div className="bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full border border-gray-800">
              <span className="text-green-500 font-semibold">विश्वसनीय</span>
              <span className="text-gray-400 ml-2">जानकारी</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg mb-8">
            {error}
          </div>
        )}

        {/* Hindi News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hindiNews.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        {/* Loading and Load More Section */}
        <div className="text-center mt-8 space-y-4">
          {loading && (
            <div className="inline-flex flex-col items-center">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-green-500 border-r-transparent"></div>
              <p className="text-gray-400 mt-2">समाचार लोड हो रहे हैं...</p>
            </div>
          )}
          
          {!loading && hindiNewsNextPage && (
            <Button 
              onClick={() => fetchHindiNews()}
              className="bg-green-600 hover:bg-green-700 text-white px-8"
              size="lg"
            >
              <Newspaper className="w-5 h-5 mr-2" />
              और कृषि समाचार देखें
            </Button>
          )}

          {!loading && !hindiNewsNextPage && hindiNews.length > 0 && (
            <p className="text-gray-400">सभी समाचार लोड हो चुके हैं</p>
          )}
        </div>
      </main>
    </div>
  );
}

// Separate NewsCard component
const NewsCard = ({ article }: { article: NewsArticle }) => (
  <Card className="overflow-hidden bg-black/50 border-gray-800 hover:border-gray-700 transition-all h-full flex flex-col hover:shadow-lg hover:shadow-green-500/10">
    <div className="w-full h-48 shrink-0">
      <SafeImage
        src={article.imageUrl}
        alt={article.title}
        width={400}
        height={192}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        // hope
      />
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
        {article.title}
      </h3>
      <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
        {article.description}
      </p>
      <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
        <span className="line-clamp-1 mr-2">{article.source}</span>
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-green-500 hover:text-green-400 transition-colors whitespace-nowrap"
        >
          {article.title.match(/[\u0900-\u097F]/) ? 'पूरा लेख पढ़ें →' : 'Read More →'}
        </a>
      </div>
    </div>
  </Card>
); 
