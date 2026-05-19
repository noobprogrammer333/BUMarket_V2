import { Heart } from 'lucide-react';
import { ProductCard } from './ProductCard';

export function Favorites() {
  const favoriteProducts = [
    {
      id: '1',
      title: 'Homemade Strawberry Cake',
      description: 'Fresh baked strawberry cake with cream frosting. Perfect for celebrations or treating yourself!',
      price: 250,
      category: 'Food & Snacks',
      seller: 'Maria Santos',
      image: 'https://images.unsplash.com/photo-1599629974232-2365495b9ef2?w=800',
      verified: true,
      location: 'Main Campus Building A'
    },
    {
      id: '4',
      title: 'Engineering Textbook Bundle',
      description: 'Complete set of engineering textbooks for first year. Lightly used, great condition.',
      price: 1200,
      category: 'Academic',
      seller: 'Carlos Reyes',
      image: 'https://images.unsplash.com/photo-1752920299180-e8fd9276c202?w=800',
      verified: true,
      location: 'Engineering Building'
    },
    {
      id: '7',
      title: 'University Varsity Jacket',
      description: 'Official university varsity jacket. Size M. Worn twice, like new condition.',
      price: 1500,
      category: 'Apparel',
      seller: 'Sofia Garcia',
      image: 'https://images.unsplash.com/photo-1704775983658-2773a9c0cce2?w=800',
      verified: true,
      location: 'Student Housing'
    }
  ];

  return (
    <div className="flex-1 p-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Heart className="w-6 h-6 text-red-500" />
          <h2 className="text-gray-800">My Favorites</h2>
        </div>
        <p className="text-gray-600">Products you&apos;ve saved for later</p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-gray-800 mb-2">No favorites yet</h3>
          <p className="text-gray-600">
            Start adding products to your favorites by clicking the heart icon
          </p>
        </div>
      )}
    </div>
  );
}
