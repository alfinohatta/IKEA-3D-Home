import Image from 'next/image';

const partners = [
  { name: 'EcoFriendly Materials', logo: 'https://placehold.co/150x50.png', hint: 'environmental logo' },
  { name: 'Design Innovate', logo: 'https://placehold.co/150x50.png', hint: 'design logo' },
  { name: 'Global Logistics', logo: 'https://placehold.co/150x50.png', hint: 'shipping logo' },
  { name: 'Smart Home Tech', logo: 'https://placehold.co/150x50.png', hint: 'technology logo' },
  { name: 'People Planet', logo: 'https://placehold.co/150x50.png', hint: 'sustainability logo' },
];

export default function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Our Partners</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Proudly Working Together</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We collaborate with hundreds of companies and suppliers around the world to bring you high-quality, sustainable products.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16 mt-12">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale hover:grayscale-0 transition-all duration-300">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={50}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
