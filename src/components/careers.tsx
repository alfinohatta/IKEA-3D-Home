import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Briefcase, Warehouse, Wrench, Palette, Smile, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const jobOpenings = [
  {
    icon: <Wrench className="w-8 h-8 text-primary" />,
    title: '3D Furniture Modeler',
    description: 'Bring our furniture designs to life in the virtual world. Strong skills in 3D modeling software required.',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'Interior Design Consultant',
    description: 'Help customers create their dream homes using our 3D planning tools and extensive product range.',
  },
  {
    icon: <Warehouse className="w-8 h-8 text-primary" />,
    title: 'Logistics Coordinator',
    description: 'Ensure our products are available and delivered efficiently to our customers worldwide.',
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: 'UX/UI Designer for 3D Tools',
    description: 'Shape the user experience of our innovative 3D home planner. A passion for intuitive design is a must.',
  },
  {
    icon: <Smile className="w-8 h-8 text-primary" />,
    title: 'Customer Experience Specialist',
    description: 'Be the friendly voice of IKEA, assisting customers with their online and in-store journey.',
  },
  {
    icon: <Leaf className="w-8 h-8 text-primary" />,
    title: 'Sustainability Project Manager',
    description: 'Lead initiatives to make our products and operations even more environmentally friendly. Join our People & Planet Positive mission.',
  }
];

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Careers</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Join the IKEA Family</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a diverse group of down-to-earth, straightforward people with a passion for home furnishing. We are always looking for people who share our positive attitude and values. Working at IKEA means being part of a team that believes in togetherness, cost-consciousness, and a constant desire for renewal.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              It’s not just about what we do, but how we do it. We believe that every individual has something valuable to offer and we strive to create a workplace where everyone feels welcomed, respected, and has the opportunity to grow.
            </p>
            <Button asChild size="lg">
              <Link href="#">View All Open Positions</Link>
            </Button>
          </div>
          <Image
            src="https://placehold.co/600x600.png"
            alt="IKEA coworkers collaborating"
            width={600}
            height={600}
            className="mx-auto overflow-hidden rounded-xl object-cover object-center sm:w-full"
            data-ai-hint="diverse team working"
          />
        </div>

        <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">Featured Opportunities</h3>
            <p className="max-w-2xl mx-auto mt-2 text-muted-foreground">Find where you fit in. Explore some of our current openings.</p>
        </div>

        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 mt-12">
            {jobOpenings.map((job) => (
                 <Card key={job.title} className="text-left flex flex-col">
                    <CardHeader>
                        <div className="p-3 bg-secondary rounded-full w-min mb-2">
                           {job.icon}
                        </div>
                        <CardTitle>{job.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription>{job.description}</CardDescription>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
