import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

const collections = [
  { name: 'Living Room', image: 'https://placehold.co/600x400.png', hint: 'cozy living room' },
  { name: 'Bedroom', image: 'https://placehold.co/600x400.png', hint: 'serene bedroom' },
  { name: 'Kitchen', image: 'https://placehold.co/600x400.png', hint: 'modern kitchen' },
  { name: 'Workspace', image: 'https://placehold.co/600x400.png', hint: 'home office' },
  { name: 'Dining', image: 'https://placehold.co/600x400.png', hint: 'dining area' },
  { name: 'Outdoor', image: 'https://placehold.co/600x400.png', hint: 'patio furniture' },
];

export default function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Collections</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Explore Our Curated Collections</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover furniture and inspiration for every room in your home. Each piece designed with your life in mind.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {collections.map((collection) => (
            <Link href="#" key={collection.name} className="group">
              <Card className="overflow-hidden group-hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover aspect-video group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={collection.hint}
                  />
                  <div className="p-4 bg-background">
                    <h3 className="text-lg font-semibold">{collection.name}</h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
