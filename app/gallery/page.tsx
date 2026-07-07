'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Images,
  Calendar,
  Trophy,
  Microscope,
  Palette,
  Building2,
  PartyPopper,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { supabase } from '@/lib/supabase';
import type { GalleryAlbum } from '@/lib/supabase';
import { Reveal } from '@/components/reveal';
import { SectionHeader } from '@/components/section-header';

const HERO_IMAGE =
  'https://images.pexels.com/photos/8617768/pexels-photo-8617768.jpeg?auto=compress&cs=tinysrgb&w=1600';

type Category =
  | 'All'
  | 'Annual Day'
  | 'Sports Day'
  | 'Science Fair'
  | 'Cultural Fest'
  | 'Campus';

const CATEGORIES: Category[] = [
  'All',
  'Annual Day',
  'Sports Day',
  'Science Fair',
  'Cultural Fest',
  'Campus',
];

const categoryPlaceholder: Record<string, string> = {
  'Annual Day':
    'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Sports Day':
    'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Science Fair':
    'https://images.pexels.com/photos/8471831/pexels-photo-8471831.jpeg?auto=compress&cs=tinysrgb&w=800',
  'Cultural Fest':
    'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
  Campus:
    'https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&w=800',
  Events:
    'https://images.pexels.com/photos/1516440/pexels-photo-1516440.jpeg?auto=compress&cs=tinysrgb&w=800',
};

const defaultPlaceholder =
  'https://images.pexels.com/photos/1516440/pexels-photo-1516440.jpeg?auto=compress&cs=tinysrgb&w=800';

const categoryIcon: Record<string, typeof Images> = {
  'Annual Day': PartyPopper,
  'Sports Day': Trophy,
  'Science Fair': Microscope,
  'Cultural Fest': Palette,
  Campus: Building2,
  Events: Calendar,
};

function getCoverImage(album: GalleryAlbum): string {
  if (album.cover_url) return album.cover_url;
  return categoryPlaceholder[album.category] || defaultPlaceholder;
}

// Static placeholder photos for the lightbox (Pexels images per category)
const albumPhotos: Record<string, string[]> = {
  'Annual Day': [
    'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1677606/pexels-photo-1677606.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1677607/pexels-photo-1677607.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1677608/pexels-photo-1677608.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  'Sports Day': [
    'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1681011/pexels-photo-1681011.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1681012/pexels-photo-1681012.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1681013/pexels-photo-1681013.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  'Science Fair': [
    'https://images.pexels.com/photos/8471831/pexels-photo-8471831.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/8471832/pexels-photo-8471832.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/8471833/pexels-photo-8471833.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/8471834/pexels-photo-8471834.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  'Cultural Fest': [
    'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1190299/pexels-photo-1190299.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1190300/pexels-photo-1190300.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1190301/pexels-photo-1190301.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  Campus: [
    'https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2982450/pexels-photo-2982450.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2982451/pexels-photo-2982451.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/2982452/pexels-photo-2982452.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
  Events: [
    'https://images.pexels.com/photos/1516440/pexels-photo-1516440.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1516441/pexels-photo-1516441.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1516442/pexels-photo-1516442.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1516443/pexels-photo-1516443.jpeg?auto=compress&cs=tinysrgb&w=800',
  ],
};

function getAlbumPhotos(album: GalleryAlbum): string[] {
  return albumPhotos[album.category] || albumPhotos['Events'];
}

export default function GalleryPage() {
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<Category>('All');
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('gallery_albums')
        .select('*')
        .order('sort_order', { ascending: true });
      setAlbums((data as GalleryAlbum[]) || []);
      setLoading(false);
    })();
  }, []);

  const filteredAlbums = useMemo(() => {
    if (categoryFilter === 'All') return albums;
    return albums.filter((a) => a.category === categoryFilter);
  }, [albums, categoryFilter]);

  const handleOpenAlbum = (album: GalleryAlbum) => {
    setSelectedAlbum(album);
    setLightboxIndex(0);
    setDialogOpen(true);
  };

  const handlePrevPhoto = () => {
    if (!selectedAlbum) return;
    const photos = getAlbumPhotos(selectedAlbum);
    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = () => {
    if (!selectedAlbum) return;
    const photos = getAlbumPhotos(selectedAlbum);
    setLightboxIndex((prev) => (prev + 1) % photos.length);
  };

  const selectedPhotos = selectedAlbum ? getAlbumPhotos(selectedAlbum) : [];

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/75 to-amber-700/60" />
        <div className="container mx-auto px-4 lg:px-8 h-full flex items-center relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-white text-sm font-medium">
                Memories &amp; Moments
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Photo Gallery
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-6 max-w-2xl">
              Explore memorable moments from our school events, celebrations,
              and campus life through the years.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters + Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader title="Browse Albums" subtitle="Gallery" />

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={categoryFilter === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCategoryFilter(cat)}
                className={
                  categoryFilter === cat
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : ''
                }
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full rounded-none" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredAlbums.length === 0 ? (
            /* Empty State */
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 flex items-center justify-center mb-6">
                <Images className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                No albums found
              </h3>
              <p className="text-slate-500 mb-6 max-w-md mx-auto">
                No albums match your current category filter. Try selecting a
                different category.
              </p>
              <Button
                variant="outline"
                onClick={() => setCategoryFilter('All')}
              >
                View all albums
              </Button>
            </div>
          ) : (
            /* Albums Grid */
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAlbums.map((album, i) => {
                const cover = getCoverImage(album);
                const Icon = categoryIcon[album.category] || Images;
                return (
                  <Reveal key={album.id} delay={i * 80}>
                    <Card
                      className="overflow-hidden h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                      onClick={() => handleOpenAlbum(album)}
                    >
                      {/* Cover image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={cover}
                          alt={album.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-white/90 text-slate-800 border-0">
                            <Icon className="w-3 h-3 mr-1" />
                            {album.category}
                          </Badge>
                        </div>
                        <div className="absolute bottom-3 right-3">
                          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Images className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="font-serif text-lg font-bold mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
                          {album.name}
                        </h3>
                        {album.description && (
                          <p className="text-sm text-slate-600 line-clamp-2">
                            {album.description}
                          </p>
                        )}
                      </div>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          {selectedAlbum && (
            <>
              <DialogHeader className="p-6 pb-2">
                <DialogTitle className="font-serif text-2xl">
                  {selectedAlbum.name}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-2">
                  <Badge variant="secondary">{selectedAlbum.category}</Badge>
                  <span>{selectedAlbum.description}</span>
                </DialogDescription>
              </DialogHeader>

              {/* Main lightbox image */}
              <div className="relative bg-black/5">
                <div className="relative h-[400px] flex items-center justify-center bg-slate-900">
                  <img
                    src={selectedPhotos[lightboxIndex]}
                    alt={`${selectedAlbum.name} - Photo ${lightboxIndex + 1}`}
                    className="max-h-full max-w-full object-contain"
                  />
                  {/* Prev / Next */}
                  {selectedPhotos.length > 1 && (
                    <>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="absolute left-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border-0"
                        onClick={handlePrevPhoto}
                      >
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="absolute right-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border-0"
                        onClick={handleNextPhoto}
                      >
                        <ChevronRight className="w-5 h-5 text-white" />
                      </Button>
                    </>
                  )}
                  {/* Close hint */}
                  <div className="absolute top-3 right-3 text-xs text-white/70 bg-black/30 px-2 py-1 rounded">
                    {lightboxIndex + 1} / {selectedPhotos.length}
                  </div>
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="p-4 bg-slate-50">
                <div className="flex gap-2 overflow-x-auto">
                  {selectedPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className={`relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        idx === lightboxIndex
                          ? 'border-amber-500'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
