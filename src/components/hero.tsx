import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { IkeaCanvas } from './ikea-canvas';

export default function Hero() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
      <div className="container px-4 md:px-6 z-10 relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                A Better Everyday Life Starts at Home
              </h1>
              <p className="max-w-[600px] text-foreground/80 md:text-xl">
                Explore our new 3D showroom. Discover well-designed, functional, and affordable home furnishing, brought to life with interactive animations.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="shadow-lg">
                <Link href="#collections">Explore Collections</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="shadow-lg">
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
          <div className="w-full h-64 lg:h-auto mx-auto aspect-square">
             <IkeaCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
