'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const products = [
  { id: 'catalog-item-1', name: 'Amor Eterno', description: 'Una docena de rosas rojas premium.', price: '250.000' },
  { id: 'catalog-item-2', name: 'Sueño de Verano', description: 'Composición silvestre con girasoles y lavanda.', price: '180.000' },
  { id: 'catalog-item-3', name: 'Jardín Secreto', description: 'Bouquet romántico con peonías y eucalipto.', price: '280.000' },
  { id: 'catalog-item-4', name: 'Cielo Estrellado', description: 'Flores azules y blancas que evocan la noche.', price: '210.000' },
  { id: 'catalog-item-5', name: 'Nube Blanca', description: 'Elegancia pura con liliums y rosas blancas.', price: '260.000' },
  { id: 'catalog-item-6', name: 'Sonrisa Rosa', description: 'Tulipanes y fresias en tonos rosados.', price: '195.000' },
];

export default function ProductCatalog() {
  return (
    <section id="catalogo" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Nuestro Catálogo</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Cada ramo es una obra de arte, creada con las flores más frescas y exclusivas.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const image = PlaceHolderImages.find((img) => img.id === product.id);
            return (
              <Card key={product.id} className="group flex flex-col rounded-lg overflow-hidden border-0 shadow-none hover:shadow-xl transition-all duration-500 bg-transparent">
                {image && (
                  <CardContent className="p-0">
                    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-lg">
                      <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  </CardContent>
                )}
                <CardHeader className='bg-card rounded-b-lg flex-grow'>
                  <CardTitle className="font-headline text-2xl">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                
                  <div className="flex-grow flex items-center justify-between pt-4">
                    <p className="text-xl font-semibold text-foreground">
                      <span className="text-sm font-normal text-muted-foreground">COP</span> ${product.price}
                    </p>
                    <Button asChild variant="outline">
                      <Link href="#contacto">Ordenar</Link>
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
