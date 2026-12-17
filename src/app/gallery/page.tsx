"use client";

import { useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import Image from 'next/image';
import AnimateOnScroll from '@/components/AnimateOnScroll';

export default function Gallery() {
  const galleryCategories = [
    {
      name: "Windows",
      images: [
        "/stock_images/window_01.jpeg",
        "/stock_images/window_02.jpeg",
        "/stock_images/window_03.jpeg",
        "/stock_images/window_04.jpeg",
        "/stock_images/window_05.jpeg",
        "/stock_images/window_06.jpeg",
        "/stock_images/window_07.jpeg",
        "/stock_images/window_08.jpeg",
        "/stock_images/window_09.jpeg",
        "/stock_images/window_10.jpeg",
        "/stock_images/window_11.jpeg",
        "/stock_images/window_12.jpeg",
        "/stock_images/window_13.jpeg",
        "/stock_images/window_14.jpeg",
        "/stock_images/window_15.jpeg",
        "/stock_images/window_16.jpeg",
        "/stock_images/window_17.jpeg",
        "/stock_images/window_18.jpeg",
        "/stock_images/window_19.jpeg",
        "/stock_images/window_20.jpeg",
        "/stock_images/window_21.jpeg",
        "/stock_images/window_22.jpeg",
        "/stock_images/window_23.jpeg",
        "/stock_images/window_24.jpeg",
        "/stock_images/window_25.jpeg",
        "/stock_images/window_26.jpeg",
        "/stock_images/window_27.jpeg",
        "/stock_images/window_28.jpeg",
        "/stock_images/window_29.jpeg",
        "/stock_images/window_30.jpeg",
        "/stock_images/window_31.jpeg",
        "/stock_images/window_32.jpeg",
        "/stock_images/window_34.jpeg",
        "/stock_images/window_35.jpeg",
        "/stock_images/window_36.jpeg",
        "/stock_images/window_37.jpeg",
        "/stock_images/window_38.jpeg",
        "/stock_images/window_39.jpeg",
        "/stock_images/window_40.jpeg",
        "/stock_images/window_41.jpeg",
        "/stock_images/window_42.jpeg",
        "/stock_images/window_43.jpeg",
        "/stock_images/window_44.jpeg",
        "/stock_images/window_45.jpeg",
        "/stock_images/window_46.jpeg",
        "/stock_images/window_47.jpeg",
        "/stock_images/window_48.jpeg",
        "/stock_images/window_49.jpeg",
        "/stock_images/window_50.jpeg",
        "/stock_images/window_51.jpeg",
        "/stock_images/window_52.jpeg",
        "/stock_images/window_53.jpeg",
        "/stock_images/window_54.jpeg",
        "/stock_images/window_55.jpeg",
        "/stock_images/window_56.jpeg",
        "/stock_images/window_57.jpeg",
        "/stock_images/window_58.jpeg",
        "/stock_images/window_59.jpeg",
        "/stock_images/window_60.jpeg",
       
      ],
    },
    {
      name: "Upvc Doors",
      images: [
        "/stock_images/pvc_door_01.jpeg",
        "/stock_images/pvc_door_02.jpeg",
        "/stock_images/pvc_door_03.jpeg",
        "/stock_images/pvc_door_04.jpeg",
        "/stock_images/pvc_door_05.jpeg",
        "/stock_images/pvc_door_06.jpeg",
        "/stock_images/pvc_door_07.jpeg",
        "/stock_images/pvc_door_08.jpeg",
        "/stock_images/pvc_door_10.jpeg",
        "/stock_images/pvc_door_11.jpeg",
      ],
    },
      {
      name: "Composite Doors",
      images: [
        "/stock_images/composite_door_01.jpeg",
        "/stock_images/composite_door_02.jpeg",
        "/stock_images/composite_door_03.jpeg",
        "/stock_images/composite_door_04.jpeg",
        "/stock_images/composite_door_05.jpeg",
        "/stock_images/composite_door_06.jpeg",
        "/stock_images/composite_door_07.jpeg",
        "/stock_images/composite_door_08.jpeg",
        "/stock_images/composite_door_09.jpeg",
        "/stock_images/composite_door_10.jpeg",
        "/stock_images/composite_door_11.jpeg",
        "/stock_images/composite_door_12.jpeg",
      ],
      },
     {
      name: "French Doors",
      images: [
        "/stock_images/french_door_01.jpeg",
        "/stock_images/french_door_02.jpeg",
        "/stock_images/french_door_03.jpeg",
        "/stock_images/french_door_04.jpeg",
        "/stock_images/french_door_05.jpeg",
        "/stock_images/french_door_06.jpeg",
        "/stock_images/french_door_07.jpeg",
        "/stock_images/french_door_08.jpeg",
        "/stock_images/french_door_09.jpeg",
      ],
      },
      {
      name: "Heritage Doors",
      images: [
        "/stock_images/heritage_door_01.jpeg",
        "/stock_images/heritage_door_02.jpeg",
        "/stock_images/heritage_door_03.jpeg",
        "/stock_images/heritage_door_04.jpeg",
        "/stock_images/heritage_door_05.jpeg",
      ],
      },
     {
      name: "Patio Doors",
      images: [
        "/stock_images/patio_door_01.jpeg",
        "/stock_images/patio_door_02.jpeg",
        "/stock_images/patio_door_03.jpeg",
        "/stock_images/patio_door_04.jpeg",
      ],
      },
    {
      name: "Porch",
      images: [
        "/stock_images/porch_01.jpeg",
        "/stock_images/porch_02.jpeg",
        "/stock_images/porch_03 .jpeg",
        "/stock_images/porch_04.jpeg",
        "/stock_images/porch_05.jpeg",
        "/stock_images/porch_06.jpeg",
        "/stock_images/porch_07.jpeg",
        "/stock_images/porch_08.jpeg",
        "/stock_images/porch_09.jpeg",
        "/stock_images/porch_10.jpeg",
        "/stock_images/porch_11.jpeg",
        "/stock_images/porch_12.jpeg",
        "/stock_images/porch_13.jpeg",
        "/stock_images/porch_14.jpeg",
        "/stock_images/porch_15.jpeg",
      ],
    },
     {
      name: "Consevtories",
      images: [
        "/stock_images/consevtory_01.jpeg",
        "/stock_images/consevtory_02.jpeg",
        "/stock_images/consevtory_03.jpeg",
        "/stock_images/consevtory_04.jpeg",
        "/stock_images/consevtory_05.jpeg",
        "/stock_images/consevtory_06.jpeg",
        "/stock_images/consevtory_07.jpeg",
        "/stock_images/consevtory_08.jpeg",
        "/stock_images/consevtory_09.jpeg",
        "/stock_images/consevtory_10.jpeg",
        "/stock_images/consevtory_11.jpeg",
        "/stock_images/consevtory_12.jpeg",
      ],
     },
    {
      name: "Bifold Doors",
      images: [
        "/stock_images/bifold_01.jpeg",
        "/stock_images/bifold_02.jpeg",
        "/stock_images/bifold_03.jpeg",
        "/stock_images/bifold_04.jpeg",
        "/stock_images/bifold_05.jpeg",
      ],
    },
     {
      name: "Skylight",
      images: [
        "/stock_images/skylight_01.jpeg",
        "/stock_images/skylight_02.jpeg",
        "/stock_images/skylight_03.jpeg",
      ],
    },
  ];

  const PREVIEW_COUNT = 8; // photos per category on the "All" view
  const PAGE_SIZE = 12; // photos added each time "Load more" is clicked

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  const galleryRef = useRef<HTMLDivElement>(null);

  const selectCategory = (name: string, scroll = false) => {
    setActiveCategory(name);
    setShownCount(PAGE_SIZE);
    if (scroll) galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const categories = galleryCategories.filter((c) => c.images.length > 0);
  const visibleCategories =
    activeCategory === 'All' ? categories : categories.filter((c) => c.name === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Project Gallery</h1>
            <p className="text-xl max-w-3xl mx-auto mb-8">
              Browse through our completed glazing projects
            </p>
          </div>
        </section>

        {/* Image Gallery */}
        <section className="py-16">
          <div ref={galleryRef} className="container mx-auto px-4 scroll-mt-24">
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {[
                { name: 'All', count: categories.reduce((total, c) => total + c.images.length, 0) },
                ...categories.map((c) => ({ name: c.name, count: c.images.length })),
              ].map(({ name, count }) => (
                <Button
                  key={name}
                  variant={activeCategory === name ? 'default' : 'outline'}
                  onClick={() => selectCategory(name)}
                >
                  {name}
                  <span className="ml-2 text-xs opacity-70">{count}</span>
                </Button>
              ))}
            </div>

            <div className="space-y-16">
              {visibleCategories.map((category) => {
                const limit = activeCategory === 'All' ? PREVIEW_COUNT : shownCount;
                const hiddenCount = category.images.length - limit;
                return (
                <div key={category.name} id={category.name.toLowerCase().replace(/\s+/g, '-')}>
                  <AnimateOnScroll className="flex items-center gap-3 mb-8">
                    <div className="-skew-x-12 bg-primary px-6 md:px-8 py-2.5 md:py-3 rounded-sm shadow-lg shadow-primary/25">
                      <h2 className="skew-x-12 text-xl md:text-2xl font-bold tracking-wide text-primary-foreground whitespace-nowrap">
                        {category.name}
                      </h2>
                    </div>
                    <span aria-hidden className="-skew-x-12 self-stretch w-2 bg-primary/40 rounded-sm" />
                    <span aria-hidden className="-skew-x-12 self-stretch w-1 bg-primary/20 rounded-sm" />
                    <span className="ml-2 rounded-full bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 whitespace-nowrap">
                      {category.images.length} {category.images.length === 1 ? 'photo' : 'photos'}
                    </span>
                    <span aria-hidden className="h-px flex-1 bg-border" />
                  </AnimateOnScroll>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {category.images.slice(0, limit).map((image, index) => (
                    <Dialog key={image}>
                      <DialogTrigger asChild>
                        <Card className="overflow-hidden hover-elevate cursor-pointer group">
                          <div className="relative aspect-square overflow-hidden">
                            <Image 
                              src={image} 
                              alt={`${category.name} project ${index + 1}`}
                              width={300}
                              height={300}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        </Card>
                      </DialogTrigger>
                  
                      <DialogContent className="max-w-fit w-auto p-2 border-0 bg-transparent shadow-none [&>button]:w-8 [&>button]:h-8 [&>button]:bg-black/50 [&>button]:hover:bg-black/70 [&>button]:rounded-full [&>button]:opacity-100 [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button>svg]:w-5 [&>button>svg]:h-5 [&>button>svg]:text-white">
                        <DialogTitle className="sr-only">{category.name} image {index + 1}</DialogTitle>
                        <div className="flex items-center justify-center">
                            <Image 
                            src={image} 
                            alt={`${category.name} project ${index + 1}`}
                            width={1200}
                            height={800}
                            className="w-auto h-auto max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                    ))}
                  </div>

                  {hiddenCount > 0 && (
                    <div className="mt-8 text-center">
                      {activeCategory === 'All' ? (
                        <Button size="lg" variant="outline" onClick={() => selectCategory(category.name, true)}>
                          View all {category.images.length} {category.name} photos
                        </Button>
                      ) : (
                        <Button size="lg" variant="outline" onClick={() => setShownCount((n) => n + PAGE_SIZE)}>
                          Load more ({hiddenCount} left)
                        </Button>
                      )}
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Contact us today to discuss your glazing needs and get a personalized quote for your project
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                data-testid="button-get-quote"
                onClick={() => window.location.href = '/contact'}
              >
                Get Free Quote
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                data-testid="button-view-services"
                onClick={() => window.location.href = '/services'}
              >
                View Our Services
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
