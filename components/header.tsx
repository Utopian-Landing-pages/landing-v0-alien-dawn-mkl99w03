import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a className="font-bold text-xl tracking-tight" href="/">
          ALIEN DAWN
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="#features">
            Features
          </a>
          <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="#story">
            Story
          </a>
          <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" href="#faq">
            FAQ
          </a>
          <Button size="sm" className="ml-4">
            Play Now
          </Button>
        </nav>
        <Button size="sm" className="md:hidden">
          Menu
        </Button>
      </div>
    </header>
  )
}
