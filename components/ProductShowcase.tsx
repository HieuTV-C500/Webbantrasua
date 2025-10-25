import { ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'Trà Sữa Truyền Thống',
    description: 'Hương vị trà sữa đích thực với trà ô long và sữa tươi',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
    rating: 4.8,
    reviews: 234
  },
  {
    id: 2,
    name: 'Trà Sữa Thái Xanh',
    description: 'Sự kết hợp độc đáo giữa trà sữa và sữa đặc Thái',
    price: 48000,
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cda9?w=400&h=400&fit=crop',
    rating: 4.9,
    reviews: 189
  },
  {
    id: 3,
    name: 'Trà Sữa Khoai Môn',
    description: 'Vị ngọt thanh của khoai môn hòa quyện với trà sữa',
    price: 50000,
    image: 'https://images.unsplash.com/photo-1558629160-3b1a2c5c2c0c?w=400&h=400&fit=crop',
    rating: 4.7,
    reviews: 156
  },
  {
    id: 4,
    name: 'Trà Sữa Matcha',
    description: 'Trà xanh matcha Nhật Bản chất lượng cao',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1568905346707-6083a0e5a8a1?w=400&h=400&fit=crop',
    rating: 4.9,
    reviews: 201
  }
]

export default function ProductShowcase() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Sản Phẩm
            <span className="text-primary-600"> Nổi Bật</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Khám phá những ly trà sữa được yêu thích nhất của chúng tôi
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group">
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                  <button className="text-gray-600 hover:text-primary-600 transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews} đánh giá)
                  </span>
                </div>

                {/* Price and Action */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-primary-600">
                      {product.price.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                  <button className="btn-primary text-sm px-4 py-2">
                    Thêm vào giỏ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/menu" className="btn-secondary inline-flex items-center">
            Xem tất cả sản phẩm
          </Link>
        </div>
      </div>
    </section>
  )
}