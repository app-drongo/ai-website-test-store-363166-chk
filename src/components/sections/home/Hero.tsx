'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  category: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 1247,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    badge: 'Best Seller',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Minimalist Watch Collection',
    price: 199,
    rating: 4.6,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    badge: 'New',
    category: 'Accessories',
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    price: 49,
    originalPrice: 69,
    rating: 4.7,
    reviews: 2156,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    category: 'Clothing',
  },
  {
    id: 4,
    name: 'Artisan Coffee Beans',
    price: 24,
    rating: 4.9,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    badge: 'Limited',
    category: 'Food & Beverage',
  },
  {
    id: 5,
    name: 'Leather Crossbody Bag',
    price: 159,
    rating: 4.5,
    reviews: 743,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    category: 'Accessories',
  },
  {
    id: 6,
    name: 'Smart Fitness Tracker',
    price: 129,
    originalPrice: 179,
    rating: 4.4,
    reviews: 1834,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    badge: 'Sale',
    category: 'Electronics',
  },
];

export default function Hero() {
  const navigate = useSmartNavigation();
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
              <span data-editable="badge">New Collection Available</span>
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              <span data-editable="title">Discover Premium</span>
              <br />
              <span data-editable="subtitle" className="text-primary">
                Quality Products
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="description">
                Curated collection of exceptional products designed for modern living. Quality
                craftsmanship meets contemporary style.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                onClick={() => navigate('#products')}
                data-editable-href="shopNowHref"
                data-href="#products"
              >
                <span data-editable="shopNowText">Shop Now</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-foreground px-8 py-3 text-lg font-semibold transition-all duration-300"
                onClick={() => navigate('#about')}
                data-editable-href="learnMoreHref"
                data-href="#about"
              >
                <span data-editable="learnMoreText">Learn More</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              <span data-editable="productsTitle">Featured Products</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="productsDescription">
                Handpicked selection of our most popular items, loved by customers worldwide
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockProducts.map((product, index) => (
              <Card
                key={product.id}
                className={`group cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2 bg-card border-border ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {product.badge && (
                      <Badge
                        variant={product.badge === 'Sale' ? 'destructive' : 'default'}
                        className="absolute top-4 left-4 z-10"
                      >
                        {product.badge}
                      </Badge>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background transition-all duration-300"
                      onClick={e => {
                        e.stopPropagation();
                        toggleFavorite(product.id);
                      }}
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors duration-300 ${
                          favorites.has(product.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-muted-foreground hover:text-red-500'
                        }`}
                      />
                    </Button>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {renderStars(product.rating)}
                        <span className="text-sm text-muted-foreground ml-1">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-foreground">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>

                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 transform hover:scale-105"
                        onClick={e => {
                          e.stopPropagation();
                          // Add to cart logic would go here
                        }}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-3 text-lg font-semibold transition-all duration-300 hover:bg-accent hover:text-accent-foreground"
              onClick={() => navigate('/products')}
              data-editable-href="viewAllHref"
              data-href="/products"
            >
              <span data-editable="viewAllText">View All Products</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
