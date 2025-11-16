import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { MainNav } from '@/components/main-nav';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// Predefined users for demo
const DEMO_USERS = {
  farmer: {
    id: "farmer123",
    name: "राम किसान",
    type: "farmer",
    location: "उत्तर प्रदेश",
  },
  vendor: {
    id: "vendor456",
    name: "कृषि व्यापार",
    type: "vendor",
    location: "दिल्ली",
  },
};

// Sample product categories
const PRODUCT_CATEGORIES = [
  "अनाज",
  "दाल",
  "मक्का",
  "सब्जियां",
  "फल",
];

interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  category: string;
  name: string;
  quantity: number;
  unit: string;
  minPrice: number;
  description: string;
  location: string;
  status: 'active' | 'pending' | 'completed';
  offers: Offer[];
}

interface Offer {
  id: string;
  vendorId: string;
  vendorName: string;
  price: number;
  status: 'pending' | 'accepted' | 'rejected';
}

// Sample products
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod1",
    farmerId: "farmer123",
    farmerName: "राम किसान",
    category: "गेहूं",
    name: "प्रीमियम गेहूं",
    quantity: 100,
    unit: "क्विंटल",
    minPrice: 2200,
    description: "उच्च गुणवत्ता का गेहूं, ऑर्गेनिक खेती",
    location: "उत्तर प्रदेश",
    status: 'active',
    offers: [
      {
        id: "offer1",
        vendorId: "vendor456",
        vendorName: "कृषि व्यापार",
        price: 2300,
        status: 'pending',
      },
    ],
  },
];

export default function Marketplace() {
  const router = useRouter();
  const [userType, setUserType] = useState<string>('');
  const [userId, setUserId] = useState<string>('');
  const [activeUser, setActiveUser] = useState(DEMO_USERS.farmer);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [newProduct, setNewProduct] = useState({
    category: '',
    name: '',
    quantity: '',
    unit: 'क्विंटल',
    minPrice: '',
    description: '',
  });

  useEffect(() => {
    // Check if user is logged in
    const storedUserType = localStorage.getItem('userType');
    const storedUserId = localStorage.getItem('userId');
    
    if (!storedUserType || !storedUserId) {
      router.push('/marketplace/login');
      return;
    }

    setUserType(storedUserType);
    setUserId(storedUserId);
    
    // Set active user based on user type
    if (storedUserType === 'farmer') {
      setActiveUser(DEMO_USERS.farmer);
    } else {
      setActiveUser(DEMO_USERS.vendor);
    }
  }, []);

  const handleAddProduct = () => {
    if (userType !== 'farmer') {
      alert('Only farmers can add products');
      return;
    }

    const product: Product = {
      id: Date.now().toString(),
      farmerId: userId,
      farmerName: activeUser.name,
      category: newProduct.category,
      name: newProduct.name,
      quantity: Number(newProduct.quantity),
      unit: newProduct.unit,
      minPrice: Number(newProduct.minPrice),
      description: newProduct.description,
      location: activeUser.location,
      status: 'active',
      offers: [],
    };

    setProducts([...products, product]);
    setNewProduct({
      category: '',
      name: '',
      quantity: '',
      unit: 'क्विंटल',
      minPrice: '',
      description: '',
    });
  };

  const handleMakeOffer = (productId: string, price: number) => {
    if (userType !== 'vendor') {
      alert('Only vendors can make offers');
      return;
    }

    setProducts(products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          offers: [...product.offers, {
            id: Date.now().toString(),
            vendorId: userId,
            vendorName: activeUser.name,
            price,
            status: 'pending',
          }],
        };
      }
      return product;
    }));
  };

  const handleOfferResponse = (productId: string, offerId: string, status: 'accepted' | 'rejected') => {
    if (userType !== 'farmer') {
      alert('Only farmers can respond to offers');
      return;
    }

    setProducts(products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          status: status === 'accepted' ? 'completed' : 'active',
          offers: product.offers.map(offer => {
            if (offer.id === offerId) {
              return { ...offer, status };
            }
            return offer;
          }),
        };
      }
      return product;
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      <MainNav />
      
      <main className="container mx-auto pt-20 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">कृषि बाज़ार</h1>
          <p className="text-gray-400">किसान और व्यापारी का सीधा संपर्क</p>
        </div>

        <Tabs defaultValue="farmer" className="space-y-4">
          <TabsList>
            <TabsTrigger 
              value="farmer" 
              onClick={() => setActiveUser(DEMO_USERS.farmer)}
            >
              किसान
            </TabsTrigger>
            <TabsTrigger 
              value="vendor" 
              onClick={() => setActiveUser(DEMO_USERS.vendor)}
            >
              व्यापारी
            </TabsTrigger>
          </TabsList>

          {/* Farmer View */}
          <TabsContent value="farmer">
            <div className="grid gap-6">
              {/* Add New Product Form */}
              <Card>
                <CardHeader>
                  <CardTitle>नया उत्पाद जोड़ें</CardTitle>
                  <CardDescription>अपनी फसल को बाज़ार में लिस्ट करें</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>श्रेणी</Label>
                      <Select 
                        value={newProduct.category}
                        onValueChange={(value) => setNewProduct({...newProduct, category: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="श्रेणी चुनें" />
                        </SelectTrigger>
                        <SelectContent>
                          {PRODUCT_CATEGORIES.map(category => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>उत्पाद का नाम</Label>
                      <Input 
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        placeholder="उत्पाद का नाम"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>मात्रा</Label>
                      <Input 
                        type="number"
                        value={newProduct.quantity}
                        onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
                        placeholder="मात्रा"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>न्यूनतम मूल्य (₹/क्विंटल)</Label>
                      <Input 
                        type="number"
                        value={newProduct.minPrice}
                        onChange={(e) => setNewProduct({...newProduct, minPrice: e.target.value})}
                        placeholder="न्यूनतम मूल्य"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>विवरण</Label>
                    <Input 
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="उत्पाद का विवरण"
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={handleAddProduct}>उत्पाद जोड़ें</Button>
                </CardFooter>
              </Card>

              {/* My Products */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">मेरे उत्पाद</h2>
                {products
                  .filter(product => product.farmerId === userId)
                  .map(product => (
                    <Card key={product.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{product.name}</CardTitle>
                            <CardDescription>{product.description}</CardDescription>
                          </div>
                          <Badge variant={product.status === 'completed' ? 'default' : 'secondary'}>
                            {product.status === 'completed' ? 'बिक गया' : 'बिक्री के लिए'}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">श्रेणी:</span> {product.category}
                          </div>
                          <div>
                            <span className="text-gray-400">मात्रा:</span> {product.quantity} {product.unit}
                          </div>
                          <div>
                            <span className="text-gray-400">न्यूनतम मूल्य:</span> ₹{product.minPrice}/{product.unit}
                          </div>
                          <div>
                            <span className="text-gray-400">स्थान:</span> {product.location}
                          </div>
                        </div>

                        {product.offers.length > 0 && (
                          <div className="mt-4">
                            <h4 className="font-semibold mb-2">प्राप्त ऑफर</h4>
                            <div className="space-y-2">
                              {product.offers.map(offer => (
                                <div key={offer.id} className="flex items-center justify-between bg-gray-800 p-2 rounded">
                                  <div>
                                    <div>{offer.vendorName}</div>
                                    <div className="text-sm text-gray-400">₹{offer.price}/{product.unit}</div>
                                  </div>
                                  {offer.status === 'pending' && (
                                    <div className="space-x-2">
                                      <Button
                                        size="sm"
                                        onClick={() => handleOfferResponse(product.id, offer.id, 'accepted')}
                                      >
                                        स्वीकार करें
                                      </Button>
                                      <Button
                                        size="sm"
                                        variant="destructive"
                                        onClick={() => handleOfferResponse(product.id, offer.id, 'rejected')}
                                      >
                                        अस्वीकार करें
                                      </Button>
                                    </div>
                                  )}
                                  {offer.status !== 'pending' && (
                                    <Badge variant={offer.status === 'accepted' ? 'default' : 'destructive'}>
                                      {offer.status === 'accepted' ? 'स्वीकृत' : 'अस्वीकृत'}
                                    </Badge>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>

          {/* Vendor View */}
          <TabsContent value="vendor">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">उपलब्ध उत्पाद</h2>
              {products
                .filter(product => product.status === 'active')
                .map(product => (
                  <Card key={product.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{product.name}</CardTitle>
                          <CardDescription>{product.description}</CardDescription>
                        </div>
                        <Badge>नया</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-400">किसान:</span> {product.farmerName}
                        </div>
                        <div>
                          <span className="text-gray-400">श्रेणी:</span> {product.category}
                        </div>
                        <div>
                          <span className="text-gray-400">मात्रा:</span> {product.quantity} {product.unit}
                        </div>
                        <div>
                          <span className="text-gray-400">न्यूनतम मूल्य:</span> ₹{product.minPrice}/{product.unit}
                        </div>
                        <div>
                          <span className="text-gray-400">स्थान:</span> {product.location}
                        </div>
                      </div>

                      {/* Make Offer Form */}
                      {!product.offers.some(offer => 
                        offer.vendorId === userId && offer.status === 'pending'
                      ) && (
                        <div className="mt-4 flex gap-4">
                          <Input
                            type="number"
                            placeholder="अपना ऑफर दें (₹)"
                            className="max-w-[200px]"
                            onChange={(e) => {
                              const price = Number(e.target.value);
                              if (price >= product.minPrice) {
                                handleMakeOffer(product.id, price);
                              }
                            }}
                          />
                          <Button>ऑफर भेजें</Button>
                        </div>
                      )}

                      {/* My Offers */}
                      {product.offers
                        .filter(offer => offer.vendorId === userId)
                        .map(offer => (
                          <div key={offer.id} className="mt-4 bg-gray-800 p-2 rounded flex justify-between items-center">
                            <div>
                              <div className="font-semibold">मेरा ऑफर</div>
                              <div className="text-sm text-gray-400">₹{offer.price}/{product.unit}</div>
                            </div>
                            <Badge variant={
                              offer.status === 'accepted' ? 'default' :
                              offer.status === 'rejected' ? 'destructive' : 
                              'secondary'
                            }>
                              {offer.status === 'accepted' ? 'स्वीकृत' :
                               offer.status === 'rejected' ? 'अस्वीकृत' :
                               'विचाराधीन'}
                            </Badge>
                          </div>
                        ))}
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
