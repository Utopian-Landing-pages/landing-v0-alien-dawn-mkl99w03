import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Gamepad2 } from "lucide-react"
import Image from "next/image"

export default function Features() {
  return (
    <section id="features" className="container mx-auto px-4 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          {'Key Features'}
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {'Explore what makes Alien Dawn a unique experience in narrative-driven gaming'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src="/narrative-feature.jpg"
              alt="Gripping narrative"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-accent" />
              {'Gripping Narrative'}
            </CardTitle>
            <CardDescription>
              {'Immerse yourself in a story filled with tough choices'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {'Explore the complex moral landscape of Alien Dawn where every decision has weight and consequence.'}
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src="/character-feature.jpg"
              alt="Morally gray characters"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-accent" />
              {'Morally Gray Characters'}
            </CardTitle>
            <CardDescription>
              {'Interact with characters who have diverse backstories'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {'Characters evolve as the story unfolds, revealing layers of complexity that challenge your perceptions.'}
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-hidden group hover:shadow-xl transition-shadow">
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src="/gameplay-feature.jpg"
              alt="Unique personalities affecting gameplay"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-accent" />
              {'Unique Personalities'}
            </CardTitle>
            <CardDescription>
              {'Make decisions that significantly impact gameplay'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {'Your choices will shape the world of Alien Dawn and determine how your journey unfolds.'}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
