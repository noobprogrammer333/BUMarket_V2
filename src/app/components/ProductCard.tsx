import { useState } from 'react';
import { Heart, User, MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  seller: string;
  image: string;
  verified: boolean;
  location: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showReserveModal, setShowReserveModal] = useState(false);

  const handleReserve = () => {
    setShowReserveModal(true);
  };

  const confirmReservation = () => {
    setShowReserveModal(false);
    alert(`Reservation confirmed for ${product.title}! The seller will contact you soon.`);
  };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full uppercase tracking-wide">
              {product.category}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h4 className="text-gray-800 mb-2">{product.title}</h4>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

          <div className="flex items-center gap-2 mb-3 text-sm text-gray-600">
            <User className="w-4 h-4" />
            <span>{product.seller}</span>
            {product.verified && (
              <span className="ml-1 text-blue-600" title="Verified Student Seller">
                ✓
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{product.location}</span>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-blue-600">₱{product.price.toFixed(2)}</p>
            <button
              onClick={handleReserve}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              Reserve
            </button>
          </div>
        </div>
      </div>

      {/* Reservation Modal */}
      {showReserveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-gray-800 mb-4">Confirm Reservation</h3>
            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                You are about to reserve:
              </p>
              <p className="text-gray-800">{product.title}</p>
              <p className="text-blue-600 mt-2">₱{product.price.toFixed(2)}</p>
              <p className="text-sm text-gray-600 mt-4">
                Seller: {product.seller}
              </p>
              <p className="text-sm text-gray-600">
                Location: {product.location}
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                The seller will be notified of your reservation. 
                You&apos;ll receive contact information to arrange pickup or delivery.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReserveModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReservation}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
