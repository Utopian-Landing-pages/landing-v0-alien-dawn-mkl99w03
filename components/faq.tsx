import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function Faq() {
  return (
    <section id="faq" className="container mx-auto px-4 py-24">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          {'Frequently Asked Questions'}
        </h2>
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-left hover:no-underline">
              {'What is Alien Dawn about?'}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {'Alien Dawn is a realistic, modern-day platformer for adults focused on compelling, morally complex characters. The game explores themes of choice, consequence, and the gray areas of morality in an engaging narrative experience.'}
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2" className="border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-left hover:no-underline">
              {'Who is the target audience?'}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {'The game is targeted towards adults who appreciate a mature narrative and morally gray characters. Players who enjoy story-driven experiences with meaningful choices will find Alien Dawn particularly engaging.'}
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3" className="border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-left hover:no-underline">
              {'How do character choices affect gameplay?'}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {'Character choices have a significant impact on the storyline, leading to multiple different outcomes. Your decisions shape not only the narrative but also how characters interact with you and the world around them, creating a truly personalized experience.'}
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4" className="border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-left hover:no-underline">
              {'What platforms will Alien Dawn be available on?'}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {'We are currently developing for multiple platforms. More details about specific platform availability and release dates will be announced soon. Join our community to stay updated on the latest news.'}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-left hover:no-underline">
              {'What makes the characters morally gray?'}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {'Each character in Alien Dawn has their own motivations, flaws, and complex backstories. There are no purely good or evil characters - instead, everyone operates in shades of gray, making choices based on their own perspectives and circumstances, just like in real life.'}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
