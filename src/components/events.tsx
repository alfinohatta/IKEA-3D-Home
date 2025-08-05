import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Utensils, Sparkles, ToyBrick } from 'lucide-react';

const events = [
  {
    icon: <Sparkles className="w-6 h-6 text-primary" />,
    title: 'IKEA Family Workshop: Small Space Living',
    date: 'Saturday, August 10, 2024',
    time: '2:00 PM - 3:00 PM',
    location: 'In-Store & Online',
    description: 'Join us to learn tips and tricks for making the most of a small living space. Free for IKEA Family members.',
  },
  {
    icon: <Calendar className="w-6 h-6 text-primary" />,
    title: 'Sustainable Home Seminar',
    date: 'Wednesday, August 21, 2024',
    time: '6:00 PM - 7:30 PM',
    location: 'Online Webinar',
    description: 'Discover how to make your home more eco-friendly with our range of sustainable products.',
  },
  {
    icon: <ToyBrick className="w-6 h-6 text-primary" />,
    title: 'Kitchen Planning Masterclass',
    date: 'Sunday, September 1, 2024',
    time: '11:00 AM - 1:00 PM',
    location: 'In-Store Event',
    description: 'Planning a new kitchen? Our experts will guide you through the process from start to finish.',
  },
  {
    icon: <Utensils className="w-6 h-6 text-primary" />,
    title: 'A Taste of Sweden: Food Festival',
    date: 'Saturday, September 14, 2024',
    time: '12:00 PM - 4:00 PM',
    location: 'IKEA Restaurant',
    description: 'Explore Swedish cuisine with samples of our classic meatballs, salmon, and delicious pastries.',
  },
];

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Join Us for Upcoming Events</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From workshops to seminars, there's always something happening at IKEA. Check out our upcoming events.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 lg:grid-cols-2 mt-12">
          {events.map((event, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                  <div className="p-3 bg-secondary rounded-full w-min">
                    {event.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle>{event.title}</CardTitle>
                    <CardDescription className="mt-1">{event.description}</CardDescription>
                  </div>
              </CardHeader>
              <CardContent className="space-y-2 flex-grow pl-16">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
              <CardFooter className="pl-16">
                <Button variant="outline" className="w-full">Register Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
