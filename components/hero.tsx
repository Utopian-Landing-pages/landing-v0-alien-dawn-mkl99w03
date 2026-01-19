import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-image.jpg"
          alt="Alien Dawn cityscape"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>
      
      <div className="container relative z-10 px-4 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          {'Compelling characters with '}
          <span className="text-accent">{'morally gray aspects'}</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          {'A realistic, modern-day platformer targeted at adults. Dive into a narrative where every choice shapes the story.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="text-base px-8">
            Experience the Story
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
            Watch Trailer
          </Button>
        </div>
      </div>
    </section>
  )
}
