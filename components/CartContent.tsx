'use client'

import { useState } from 'react'
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  size: string
  toppings: string[]
}

export default function CartContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: 'Trà Sữa Truyền Thống',
      price: 45000,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=100&h=100&fit=crop',
      size: 'L',
      toppings: ['Trân châu', 'Thạch']
    },
    {
      id: 2,
      name: 'Trà Sữa Thái Xanh',
      price: 48000,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cda9?w=100&h=100&fit=crop',
      size: 'M',
      toppings: ['Pudding']
    }
  ])

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = 15000
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Giỏ hàng trống</h1>
            <p className="text-gray-600 mb-8">Bạn chưa có sản phẩm nào trong giỏ hàng</p>
            <Link href="/menu" className="btn-primary inline-flex items-center">
              Tiếp tục mua sắm
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Giỏ Hàng Của Bạn</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 pb-6 mb-6 border-b last:border-0 last:pb-0 last:mb-0">
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Size: {item.size} | Topping: {item.toppings.join(', ')}
                    </p>
                    <div className="flex items-center space-x-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="font-semibold text-primary-600">
                        {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Tóm Tắt Đơn Hàng</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tạm tính</span>
                  <span className="font-semibold">{subtotal.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí giao hàng</span>
                  <span className="font-semibold">{shipping.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Tổng cộng</span>
                    <span className="text-lg font-bold text-primary-600">{total.toLocaleString('vi-VN')}đ</span>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Mã giảm giá"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="btn-primary w-full inline-flex items-center justify-center">
                Tiến hành thanh toán
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>

              {/* Continue Shopping */}
              <Link href="/menu" className="block text-center mt-4 text-primary-600 hover:text-primary-700 transition-colors">
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}