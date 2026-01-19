import { Button } from "@/components/ui/button"

export default function Cta() {
  return (
    <section id="story" className="container mx-auto px-4 py-24">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent p-12 md:p-20 text-center">
        <div className="absolute inset-0 bg-[url('/hero-image.jpg')] bg-cover opacity-10" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground text-balance">
            {'Ready to shape the story?'}
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-balance">
            {'Dive into the world of Alien Dawn and make choices that matter. Your decisions will define the fate of humanity.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-base px-8">
              Play Now and Decide
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              Join the Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
