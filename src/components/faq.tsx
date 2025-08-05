import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How accurate are the 3D models to the real products?',
    answer: 'Our 3D models are crafted with meticulous attention to detail to be as true-to-life as possible in terms of dimensions, color, and texture. However, we always recommend checking the product specifications or viewing a sample in-store for final decisions.',
  },
  {
    question: 'Can I save my 3D room designs and come back to them later?',
    answer: 'Absolutely! You can create an account to save your projects. This allows you to pause your design process and pick up right where you left off, across any of your devices.',
  },
  {
    question: 'What are the system requirements to use the 3D showroom?',
    answer: 'Our 3D showroom is optimized to run on most modern web browsers on desktops, laptops, and mobile devices. For the best experience, we recommend using a recent version of Chrome, Firefox, Safari, or Edge and a stable internet connection.',
  },
  {
    question: 'Is it possible to see my own room\'s dimensions in the 3D planner?',
    answer: 'Yes, our tool allows you to input your room\'s specific dimensions to create a virtual replica of your own space. This ensures that the furniture you choose will fit perfectly in your home.',
  },
  {
    question: 'Can I share my designs with friends or a professional designer?',
    answer: 'Yes, our platform includes a sharing feature that lets you send a link to your design. This is perfect for getting a second opinion from a friend or collaborating with one of our professional interior designers.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mx-auto max-w-3xl w-full mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
