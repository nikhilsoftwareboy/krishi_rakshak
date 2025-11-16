import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";
import Image from 'next/image';

function Hero() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 items-center md:grid-cols-2">
          <div className="flex gap-4 flex-col">
            <div>
              <Badge variant="outline">किसान की पहली पसंद!</Badge>
            </div>
            <div className="flex gap-4 flex-col">
              <h1 className="text-5xl md:text-7xl max-w-lg tracking-tighter text-left font-regular">
                फसल सुरक्षा, एक क्लिक दूर!
              </h1>
              <p className="text-xl leading-relaxed tracking-tight text-muted-foreground max-w-md text-left">
                आज की कृषि में बीमारियों की पहचान एक बड़ी चुनौती है। हमारी AI तकनीक आपकी फसल की सुरक्षा को सरल बनाती है। बस एक फोटो खींचें और पाएं तुरंत समाधान।
              </p>
            </div>
            <div className="flex flex-row gap-4">
              <Button size="lg" className="gap-4" variant="outline">
                विशेषज्ञ से बात करें <PhoneCall className="w-4 h-4" />
              </Button>
              <Button size="lg" className="gap-4">
                अभी शुरू करें <MoveRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-1 flex flex-col gap-4">
              <Image
                src="https://images.pexels.com/photos/162870/rye-cereals-wheat-nature-162870.jpeg"
                alt="Farmer in field"
                width={400}
                height={300}
                className="rounded-lg object-cover"
              />
              <Image
                src="https://images.pexels.com/photos/30408217/pexels-photo-30408217/free-photo-of-close-up-portrait-of-a-white-cow-with-ear-tags.jpeg"
                alt="AI analysis"
                width={400}
                height={300}
                className="rounded-lg object-cover"
              />
            </div>
            <Image
              src="https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg"
              alt="Crop inspection"
              width={800}
              height={600}
              className="rounded-lg object-cover col-span-2"
            />
            <Image
              src="https://images.pexels.com/photos/16112703/pexels-photo-16112703/free-photo-of-elderly-man-in-turban.jpeg"
              alt="Smart farming"
              width={800}
              height={600}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero }; 