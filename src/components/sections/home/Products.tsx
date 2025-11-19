'use client';

import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Heart, ShoppingCart, Star, Search, Filter, Grid, List } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299,
    originalPrice: 399,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 124,
    description: 'High-quality wireless headphones with noise cancellation',
    inStock: true,
    isSale: true,
  },
  {
    id: 2,
    name: 'Minimalist Watch',
    price: 199,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 4.6,
    reviews: 89,
    description: 'Elegant minimalist design with premium materials',
    inStock: true,
    isNew: true,
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    price: 49,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    rating: 4.4,
    reviews: 67,
    description: 'Comfortable organic cotton t-shirt in various colors',
    inStock: true,
  },
  {
    id: 4,
    name: 'Smart Fitness Tracker',
    price: 149,
    originalPrice: 199,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    rating: 4.5,
    reviews: 156,
    description: 'Track your fitness goals with advanced health monitoring',
    inStock: true,
    isSale: true,
  },
  {
    id: 5,
    name: 'Leather Backpack',
    price: 179,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 93,
    description: 'Handcrafted leather backpack perfect for daily use',
    inStock: false,
  },
  {
    id: 6,
    name: 'Ceramic Coffee Mug',
    price: 24,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop',
    rating: 4.3,
    reviews: 45,
    description: 'Handmade ceramic mug with unique glaze finish',
    inStock: true,
    isNew: true,
  },
  {
    id: 7,
    name: 'Wireless Charging Pad',
    price: 39,
    originalPrice: 59,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
    rating: 4.2,
    reviews: 78,
    description: 'Fast wireless charging for all compatible devices',
    inStock: true,
    isSale: true,
  },
  {
    id: 8,
    name: 'Yoga Mat Premium',
    price: 89,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
    rating: 4.9,
    reviews: 112,
    description: 'Non-slip premium yoga mat with alignment guides',
    inStock: true,
  },
];

const categories = ['All', 'Electronics', 'Accessories', 'Clothing', 'Home', 'Sports'];

export default function Products() {
  const navigate = useSmartNavigation();
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [cart, setCart] = useState<Set<number>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = mockProducts.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [searchTerm, selectedCategory, sortBy]);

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

  const toggleCart = (productId: number) => {
    setCart(prev => {
      const newCart = new Set(prev);
      if (newCart.has(productId)) {
        newCart.delete(productId);
      } else {
        newCart.add(productId);
      }
      return newCart;
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : i < rating
              ? 'fill-yellow-200 text-yellow-400'
              : 'text-muted-foreground'
        }`}
      />
    ));
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge variant="default" className="bg-primary text-primary-foreground">
              <span data-editable="newLabel">New</span>
            </Badge>
          )}
          {product.isSale && (
            <Badge variant="destructive">
              <span data-editable="saleLabel">Sale</span>
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary">
              <span data-editable="outOfStockLabel">Out of Stock</span>
            </Badge>
          )}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="w-10 h-10 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => toggleFavorite(product.id)}
          >
            <Heart
              className={`w-4 h-4 ${favorites.has(product.id) ? 'fill-red-500 text-red-500' : ''}`}
            />
          </Button>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>
          <div className="flex items-center gap-1">
            {renderStars(product.rating)}
            <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
          </div>
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">
          <span data-editable={`product-${product.id}-name`}>{product.name}</span>
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          <span data-editable={`product-${product.id}-description`}>{product.description}</span>
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <Button
            size="sm"
            onClick={() => toggleCart(product.id)}
            disabled={!product.inStock}
            className={cart.has(product.id) ? 'bg-primary text-primary-foreground' : ''}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {cart.has(product.id) ? (
              <span data-editable="removeFromCartLabel">Remove</span>
            ) : (
              <span data-editable="addToCartLabel">Add to Cart</span>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const ProductListItem = ({ product }: { product: Product }) => (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-cover rounded-lg"
            />
            <div className="absolute -top-2 -left-2 flex flex-col gap-1">
              {product.isNew && (
                <Badge variant="default" className="bg-primary text-primary-foreground text-xs">
                  <span data-editable="newLabel">New</span>
                </Badge>
              )}
              {product.isSale && (
                <Badge variant="destructive" className="text-xs">
                  <span data-editable="saleLabel">Sale</span>
                </Badge>
              )}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-lg mb-1">
                  <span data-editable={`product-${product.id}-name`}>{product.name}</span>
                </h3>
                <Badge variant="outline" className="text-xs mb-2">
                  {product.category}
                </Badge>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="w-8 h-8 rounded-full p-0"
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.has(product.id) ? 'fill-red-500 text-red-500' : ''
                  }`}
                />
              </Button>
            </div>
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              <span data-editable={`product-${product.id}-description`}>{product.description}</span>
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-foreground">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                  <span className="text-sm text-muted-foreground ml-1">({product.reviews})</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!product.inStock && (
                  <Badge variant="secondary" className="text-xs">
                    <span data-editable="outOfStockLabel">Out of Stock</span>
                  </Badge>
                )}
                <Button
                  size="sm"
                  onClick={() => toggleCart(product.id)}
                  disabled={!product.inStock}
                  className={cart.has(product.id) ? 'bg-primary text-primary-foreground' : ''}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {cart.has(product.id) ? (
                    <span data-editable="removeFromCartLabel">Remove</span>
                  ) : (
                    <span data-editable="addToCartLabel">Add to Cart</span>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            <span data-editable="title">Our Products</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">
              Discover our carefully curated collection of premium products designed to enhance your
              lifestyle
            </span>
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="w-4 h-4 mr-2" />
                <span data-editable="filtersLabel">Filters</span>
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div
            className={`${showFilters ? 'block' : 'hidden lg:block'} transition-all duration-300`}
          >
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between p-4 bg-card rounded-lg border">
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-foreground mr-2">
                  <span data-editable="categoryLabel">Category:</span>
                </span>
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">
                  <span data-editable="sortLabel">Sort by:</span>
                </span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="px-3 py-1 text-sm border border-input rounded-md bg-background text-foreground"
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            <span data-editable="resultsText">
              Showing {filteredAndSortedProducts.length} of {mockProducts.length} products
            </span>
          </p>
        </div>

        {/* Products Grid/List */}
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              <span data-editable="noResultsTitle">No products found</span>
            </h3>
            <p className="text-muted-foreground">
              <span data-editable="noResultsText">
                Try adjusting your search or filter criteria
              </span>
            </p>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'flex flex-col gap-4'
            }
          >
            {filteredAndSortedProducts.map(product =>
              viewMode === 'grid' ? (
                <ProductCard key={product.id} product={product} />
              ) : (
                <ProductListItem key={product.id} product={product} />
              )
            )}
          </div>
        )}

        {/* Load More Button */}
        {filteredAndSortedProducts.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              <span data-editable="loadMoreLabel">Load More Products</span>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
