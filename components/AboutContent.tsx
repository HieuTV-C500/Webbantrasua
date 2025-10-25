import { Heart, Award, Users, Coffee, Target, Leaf } from 'lucide-react'

export default function AboutContent() {
  const values = [
    {
      icon: Heart,
      title: 'Đam Mê',
      description: 'Chúng tôi đam mê mang đến những ly trà sữa chất lượng cao nhất cho khách hàng.'
    },
    {
      icon: Award,
      title: 'Chất Lượng',
      description: 'Cam kết sử dụng nguyên liệu tươi ngon và quy trình chế biến tiêu chuẩn.'
    },
    {
      icon: Users,
      title: 'Khách Hàng',
      description: 'Luôn đặt sự hài lòng của khách hàng lên hàng đầu.'
    },
    {
      icon: Coffee,
      title: 'Sáng Tạo',
      description: 'Không ngừng nghiên cứu và phát triển những hương vị mới mẻ.'
    }
  ]

  const milestones = [
    { year: '2019', title: 'Khởi Đầu', description: 'Mở cửa hàng đầu tiên tại TP.HCM' },
    { year: '2020', title: 'Mở Rộng', description: 'Mở thêm 5 chi nhánh mới' },
    { year: '2021', title: 'Online', description: 'Ra mắt nền tảng đặt hàng online' },
    { year: '2022', title: 'Chất Lượng', description: 'Đạt chứng nhận ISO 9001' },
    { year: '2023', title: 'Vươn Xa', description: 'Mở rộng ra 20 chi nhánh toàn quốc' },
    { year: '2024', title: 'Đỉnh Cao', description: 'Trở thành thương hiệu trà sữa cao cấp hàng đầu' }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Về
              <span className="text-primary-600"> Trà Sữa Cao Cấp</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Hành trình của chúng tôi bắt đầu từ một giấc mơ mang đến những ly trà sữa đích thực,
              với hương vị thượng đỉnh và chất lượng vượt trội. Trải qua nhiều năm phát triển,
              chúng tôi đã trở thành thương hiệu được yêu thích hàng đầu.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Câu Chuyện
                <span className="text-primary-600"> Của Chúng Tôi</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Trà Sữa Cao Cấp được thành lập vào năm 2019 với sứ mệnh mang đến những ly trà sữa
                  chất lượng cao cho người tiêu dùng Việt. Chúng tôi bắt đầu từ một cửa hàng nhỏ tại TP.HCM
                  với niềm đam mê trà sữa và mong muốn tạo ra sự khác biệt.
                </p>
                <p>
                  Với sự kết hợp giữa công thức truyền thống và công nghệ hiện đại, chúng tôi đã tạo ra
                  những hương vị độc đáo, cân bằng hoàn hảo giữa vị trà đậm đà và sữa ngọt thanh.
                  Mỗi ly trà sữa là một tác phẩm nghệ thuật, được chế biến tỉ mỉ từ những nguyên liệu
                  tuyển chọn kỹ lưỡng.
                </p>
                <p>
                  Ngày nay, Trà Sữa Cao Cấp đã trở thành thương hiệu uy tín với hàng chục chi nhánh
                  trên toàn quốc, phục vụ hàng ngàn khách hàng mỗi ngày. Chúng tôi không ngừng cải tiến
                  để mang đến trải nghiệm tốt nhất cho khách hàng.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558629160-3b1a2c5c2c0c?w=600&h=600&fit=crop"
                alt="Our Story"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-semibold">5+ Năm Kinh Nghiệm</div>
                    <div className="text-sm text-gray-600">Phục vụ hàng ngàn khách hàng</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Giá Trị
              <span className="text-primary-600"> Cốt Lõi</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những giá trị định hình nên thương hiệu Trà Sữa Cao Cấp
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Cột Mốc
              <span className="text-primary-600"> Phát Triển</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hành trình phát triển của Trà Sữa Cao Cấp
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative group">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 font-bold">{milestone.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {milestone.title}
                    </h3>
                  </div>
                  <p className="text-gray-600">
                    {milestone.description}
                  </p>
                </div>
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Đội Ngũ
              <span className="text-primary-600"> Của Chúng Tôi</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những người đam mê trà sữa, luôn nỗ lực mang đến sản phẩm tốt nhất
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Nguyễn Văn A', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
              { name: 'Trần Thị B', role: 'Head Chef', image: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=300&h=300&fit=crop' },
              { name: 'Lê Văn C', role: 'Marketing Director', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop' },
              { name: 'Phạm Thị D', role: 'Operations Manager', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' }
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Gia Nhập Đội Ngũ Của Chúng Tôi
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Chúng tôi luôn tìm kiếm những tài năng đam mê trà sữa và muốn cùng nhau tạo ra những sản phẩm tuyệt vời.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Xem Vị Trí Tuyển Dụng
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200">
              Liên Hệ Với Chúng Tôi
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}