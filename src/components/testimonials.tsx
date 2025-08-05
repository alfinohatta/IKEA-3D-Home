import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    title: 'Homeowner',
    quote: 'The 3D showroom was a game-changer! I could visualize everything in my space before buying. The design service helped me create my dream living room.',
  },
  {
    name: 'Michael B.',
    avatar: 'MB',
    title: 'First-time Buyer',
    quote: 'As someone who struggles with design, the AI recommendations were incredibly helpful. I found the perfect pieces for my new apartment in minutes.',
  },
  {
    name: 'Emily C.',
    avatar: 'EC',
    title: 'DIY Renovator',
    quote: 'IKEA has always been my go-to. This new website takes the experience to another level. It\'s so easy to plan and shop for my projects.',
  },
  {
    name: 'David R.',
    avatar: 'DR',
    title: 'Small Business Owner',
    quote: 'I used IKEA for my new office space. The pricing plans for design help were very affordable and the results were fantastic. Highly recommend!',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Testimonials</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">What Our Customers Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We love our customers, and they love us. Here's what they have to say about their IKEA experience.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between">
                    <CardContent className="p-6">
                      <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                    </CardContent>
                    <div className="p-6 pt-0 flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={`https://placehold.co/40x40.png?text=${testimonial.avatar}`} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
