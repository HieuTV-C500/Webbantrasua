import { Leaf, Truck, Award, Clock } from 'lucide-react'

const features = [
  {
    icon: Leaf,
    title: 'Nguyên Liệu Tươi Ngon',
    description: '100% nguyên liệu tự nhiên, được tuyển chọn kỹ lưỡng từ những nguồn cung cấp uy tín'
  },
  {
    icon: Truck,
    title: 'Giao Hàng Nhanh Chóng',
    description: 'Giao hàng trong vòng 30 phút tại nội thành, luôn đảm bảo độ nóng và tươi ngon'
  },
  {
    icon: Award,
    title: 'Chất Lượng Đảm Bảo',
    description: 'Cam kết chất lượng sản phẩm, hoàn tiền nếu không hài lòng'
  },
  {
    icon: Clock,
    title: 'Phục Vụ 24/7',
    description: 'Mở cửa cả ngày, sẵn sàng phục vụ bạn bất cứ lúc nào bạn cần'
  }
]

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Tại Sao Chọn
            <span className="text-primary-600"> Trà Sữa Cao Cấp</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Chúng tôi cam kết mang đến trải nghiệm trà sữa tốt nhất cho khách hàng
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              {/* Icon */}
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Đặt Hàng Ngay Hôm Nay
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Nhận ngay ưu đãi giảm giá 20% cho đơn hàng đầu tiên của bạn
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Đặt hàng ngay
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200">
              Xem menu
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}