import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ModelViewer } from './model-viewer';

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Everything you need for your home</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From planning your space to assembling your new furniture, we're here to help every step of the way.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow flex flex-col">
              <div className="flex-grow h-48 mb-4">
                <ModelViewer modelType="lamp" />
              </div>
              <CardHeader className="items-center p-0">
                <CardTitle className="mt-4">Interior Design</CardTitle>
                <CardDescription className="mt-2">Our experts help you design your dream space with personalized planning and advice.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center p-6 hover:shadow-lg transition-shadow flex flex-col">
              <div className="flex-grow h-48 mb-4">
                <ModelViewer modelType="table" />
              </div>
              <CardHeader className="items-center p-0">
                <CardTitle className="mt-4">Assembly Service</CardTitle>
                <CardDescription className="mt-2">Save time and effort. Let our professionals assemble your IKEA furniture for you.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center p-6 hover:shadow-lg transition-shadow flex flex-col">
               <div className="flex-grow h-48 mb-4">
                <ModelViewer modelType="sofa" />
              </div>
              <CardHeader className="items-center p-0">
                <CardTitle className="mt-4">Custom Installations</CardTitle>
                <CardDescription className="mt-2">We offer kitchen and bathroom installation services to bring your vision to life perfectly.</CardDescription>
              </CardHeader>
            </Card>
        </div>
      </div>
    </section>
  );
}
