import { ModelViewer } from './model-viewer';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">About Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Creating a better everyday life</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              The IKEA vision is to create a better everyday life for the many people. Our business idea is to offer well-designed, functional and affordable, high-quality home furnishing, produced with care for people and the environment.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From product development and design to supply, manufacturing, and sales, our value chain is unique. It all begins and ends with our customers, because we believe that home is the most important place in the world.
            </p>
          </div>
           <div className="w-full h-auto min-h-[400px]">
             <ModelViewer modelType="sofa" />
           </div>
        </div>
      </div>
    </section>
  );
}
