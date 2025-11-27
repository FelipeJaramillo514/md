import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-flowers');

  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center text-center p-0">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center -z-10 brightness-50"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="container px-4 md:px-6 text-white">
        <div className="flex flex-col items-center space-y-6">
          <div className="space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl drop-shadow-md">
              Floristería Boutique
            </h1>
            <p className="mx-auto max-w-[700px] text-lg md:text-xl font-body drop-shadow-sm">
              Arte floral para momentos únicos
            </p>
          </div>
          <Button asChild size="lg" className="bg-white/90 text-primary-foreground hover:bg-white backdrop-blur-sm transition-all duration-300 ease-in-out hover:scale-105 rounded-full">
            <Link href="#catalogo">Explorar Colección</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
