import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'DIY Enthusiast',
    price: 'Free',
    description: 'Perfect for planning your space and exploring our catalog in 3D.',
    features: [
      'Unlimited access to the 3D Showroom',
      'Full catalog of IKEA furniture models',
      'Save and share your room designs',
      'Basic community support',
    ],
    buttonText: 'Start Designing'
  },
  {
    name: 'Home Makeover',
    price: '$49',
    price_period: '/ room',
    description: 'Get expert one-on-one help to bring your vision to life.',
    features: [
      'All DIY features, plus:',
      '60-minute virtual design consultation',
      'Personalized 2D floor plan and 3D render',
      'Curated shopping list for your project',
    ],
    buttonText: 'Choose Plan',
    popular: true
  },
  {
    name: 'Total Renovation',
    price: 'Custom',
    description: 'A dedicated partner for large projects and complete renovations.',
    features: [
      'All Home Makeover features, plus:',
      'Dedicated interior designer for your project',
      'In-home measurements and consultation',
      'Coordination with assembly & installation partners',
    ],
    buttonText: 'Contact Sales'
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Pricing</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Flexible Plans for Every Project</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Whether you're furnishing a single room or redesigning your entire home, we have a plan that fits your needs.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
              <CardHeader className="pb-4">
                {plan.popular && <div className="text-sm font-bold text-primary self-start">Most Popular</div>}
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-4xl font-bold mb-4">
                  {plan.price}
                  {plan.price_period && <span className="text-lg font-normal text-muted-foreground">{plan.price_period}</span>}
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
