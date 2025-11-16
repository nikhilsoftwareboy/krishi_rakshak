import { useState } from 'react';
import { useRouter } from 'next/router';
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
import { MainNav } from '@/components/main-nav';

// Predefined credentials for demo
const DEMO_CREDENTIALS = {
  farmer: {
    id: "farmer123",
    password: "demo123"
  },
  vendor: {
    id: "vendor456",
    password: "demo456"
  }
};

export default function Login() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // Check if credentials match any demo user
    if (
      (userId === DEMO_CREDENTIALS.farmer.id && password === DEMO_CREDENTIALS.farmer.password) ||
      (userId === DEMO_CREDENTIALS.vendor.id && password === DEMO_CREDENTIALS.vendor.password)
    ) {
      // Store user type in localStorage
      const userType = userId === DEMO_CREDENTIALS.farmer.id ? 'farmer' : 'vendor';
      localStorage.setItem('userType', userType);
      localStorage.setItem('userId', userId);
      
      // Redirect to marketplace
      router.push('/marketplace');
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-[350px]">
          <CardHeader>
            <CardTitle>कृषि राक्षक मार्केटप्लेस</CardTitle>
            <CardDescription>
              किसान या विक्रेता के रूप में लॉगिन करें
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="userId">यूजर आईडी</Label>
                <Input 
                  id="userId"
                  placeholder="अपना आईडी दर्ज करें"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">पासवर्ड</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="अपना पासवर्ड दर्ज करें"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && (
                <div className="text-red-500 text-sm">{error}</div>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleLogin}>
              लॉगिन करें
            </Button>
          </CardFooter>
          <div className="px-6 pb-4 text-sm text-gray-500">
            <p>डेमो क्रेडेंशियल्स:</p>
            <p>किसान - ID: farmer123, पासवर्ड: demo123</p>
            <p>विक्रेता - ID: vendor456, पासवर्ड: demo456</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
