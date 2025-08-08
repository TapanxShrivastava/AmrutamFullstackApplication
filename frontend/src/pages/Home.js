import React from 'react';
import { Link } from 'react-router-dom';
import { 
  StarIcon, 
  TruckIcon, 
  ShieldCheckIcon, 
  HeartIcon 
} from '@heroicons/react/24/solid';
import { useQuery } from 'react-query';
import api from '../utils/api';
import ProductCard from '../components/Products/ProductCard';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Home = () => {
  // Fetch featured products
  const { data: featuredProducts, isLoading: featuredLoading } = useQuery(
    'featured-products',
    () => api.get('/products/featured').then(res => res.data.data),
    { staleTime: 5 * 60 * 1000 } // 5 minutes
  );

  // Fetch best sellers
  const { data: bestSellers, isLoading: bestSellersLoading } = useQuery(
    'best-sellers',
    () => api.get('/products/bestsellers').then(res => res.data.data),
    { staleTime: 5 * 60 * 1000 }
  );

  const categories = [
    {
      name: 'Churna',
      description: 'Herbal powders for daily wellness',
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
      href: '/products?category=churna',
      color: 'bg-green-100'
    },
    {
      name: 'Leha',
      description: 'Traditional herbal jams and pastes',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
      href: '/products?category=leha',
      color: 'bg-orange-100'
    },
    {
      name: 'Taila',
      description: 'Medicated oils for external use',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
      href: '/products?category=taila',
      color: 'bg-yellow-100'
    },
    {
      name: 'Ghrita',
      description: 'Clarified butter with herbs',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
      href: '/products?category=ghrita',
      color: 'bg-red-100'
    },
  ];

  const features = [
    {
      icon: TruckIcon,
      title: 'Free Shipping',
      description: 'Free delivery on orders above ₹500'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Authentic Products',
      description: '100% genuine Ayurvedic products'
    },
    {
      icon: HeartIcon,
      title: 'Health First',
      description: 'Made with natural ingredients'
    },
    {
      icon: StarIcon,
      title: 'Quality Assured',
      description: 'Certified by Ayurvedic experts'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
                Discover the Power of{' '}
                <span className="text-primary-600">Ancient Wisdom</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                Experience authentic Ayurvedic products crafted with traditional 
                knowledge and modern quality standards for your holistic wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/products"
                  className="btn-primary text-lg px-8 py-3"
                >
                  Shop Now
                </Link>
                <Link
                  to="/about"
                  className="btn-outline text-lg px-8 py-3"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="animate-float">
                <img
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=400&fit=crop"
                  alt="Ayurvedic Products"
                  className="rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              Explore Our Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our wide range of authentic Ayurvedic products 
              categorized for your convenience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.href}
                className="group block"
              >
                <div className={`${category.color} rounded-lg p-6 text-center transition-transform duration-300 group-hover:scale-105`}>
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600">
              Handpicked products for your wellness journey
            </p>
          </div>
          
          {featuredLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts?.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="btn-outline text-lg px-8 py-3"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              Best Sellers
            </h2>
            <p className="text-xl text-gray-600">
              Our most popular products loved by customers
            </p>
          </div>
          
          {bestSellersLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {bestSellers?.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Start Your Wellness Journey Today
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of customers who have transformed their health 
            with our authentic Ayurvedic products
          </p>
          <Link
            to="/products"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home; 