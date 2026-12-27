import type { BlogPost, Hotel, ImageKey, Restaurant, Tour, TravelStoryItem } from '../types';

export const IMAGE_MAP: Record<ImageKey, { src: string; alt: string; label: string }> = {
  halong: {
    src: '/src/assets/images/hero_halong_bay_1797751475126.jpg',
    alt: 'Du thuyền gỗ trên Vịnh Hạ Long lúc bình minh',
    label: 'Vịnh Hạ Long',
  },
  sapa: {
    src: '/src/assets/images/tour_sapa_terraces_1797751473139.jpg',
    alt: 'Ruộng bậc thang Sapa và Mù Cang Chải mờ sương sớm',
    label: 'Sapa · Tây Bắc',
  },
  hoian: {
    src: '/src/assets/images/tour_hoi_an_lanterns_1797751475405.jpg',
    alt: 'Phố cổ Hội An rực sáng đèn lồng bên sông Hoài buổi tối',
    label: 'Phố cổ Hội An',
  },
  phuquoc: {
    src: '/src/assets/images/hotel_phu_quoc_resort_1797751475848.jpg',
    alt: 'Hồ bơi vô cực hướng biển hoàng hôn tại khu nghỉ dưỡng Phú Quốc',
    label: 'Phú Quốc',
  },
  dalat: {
    src: '/src/assets/images/hotel_dalat_retreat_1797751472974.jpg',
    alt: 'Căn biệt thự gỗ kính ẩn mình giữa rừng thông mờ sương Đà Lạt',
    label: 'Đà Lạt',
  },
  danang: {
    src: '/src/assets/images/story_danang_coast_1797751475860.jpg',
    alt: 'Cung đường đèo Hải Vân uốn lượn bên vịnh biển xanh Đà Nẵng',
    label: 'Đà Nẵng · Hải Vân',
  },
  biz_hcmc: {
    src: '/src/assets/images/biz_hcmc_skyline_1798407669690.jpg',
    alt: 'Landmark 81 và du thuyền sông Sài Gòn rực sáng lúc hoàng hôn tại TP. Hồ Chí Minh',
    label: 'TP. Hồ Chí Minh · Sông Sài Gòn',
  },
  biz_vsip: {
    src: '/src/assets/images/biz_binhduong_vsip_1798407671474.jpg',
    alt: 'Khu công nghiệp VSIP và Thành phố mới Bình Dương hiện đại',
    label: 'VSIP · Bình Dương',
  },
};

export interface BusinessDayDetail {
  day: number;
  theme: string;
  location: string;
  headline: string;
  summary: string;
  stops: {
    name: string;
    detail: string;
  }[];
  visualKey: 'biz_hcmc' | 'biz_vsip' | 'phuquoc';
}

export const BUSINESS_TOUR_SCHEDULE: BusinessDayDetail[] = [
  {
    day: 1,
    theme: 'Tài chính – Thị trường',
    location: 'TP. Hồ Chí Minh',
    headline: 'Nhịp đập thương mại, tài chính và kết nối doanh nhân trên sông Sài Gòn',
    summary:
      'Mở đầu hành trình tại trung tâm kinh tế lớn nhất cả nước: quan sát mạch giao thương truyền thống, toàn cảnh đô thị tài chính mới và tiệc tối giao lưu đối tác trên sông Sài Gòn.',
    stops: [
      {
        name: 'Chợ Bến Thành',
        detail:
          'Khảo sát biểu tượng giao thương hơn một thế kỷ giữa Quận 1, cảm nhận sức mua bán lẻ, hàng thủ công và nhịp kinh tế đô thị năng động.',
      },
      {
        name: 'Landmark 81',
        detail:
          'Tham quan biểu tượng kiến trúc – tài chính hiện đại bên sông, lắng nghe phiên trao đổi tổng quan về thị trường tiêu dùng và dòng vốn phía Nam.',
      },
      {
        name: 'Du Thuyền Sông Sài Gòn',
        detail:
          'Dùng tiệc tối cao cấp và kết nối doanh nhân giữa khung cảnh đường chân trời TP. Hồ Chí Minh lên đèn phản chiếu trên mặt sông.',
      },
    ],
    visualKey: 'biz_hcmc',
  },
  {
    day: 2,
    theme: 'Sản xuất & Công nghiệp',
    location: 'Bình Dương',
    headline: 'Chuỗi cung ứng công nghiệp kiểu mẫu và tinh hoa làng nghề trăm năm',
    summary:
      'Di chuyển về thủ phủ công nghiệp Bình Dương để tận mắt nhìn quy hoạch hạ tầng FDI chuẩn quốc tế song hành cùng giá trị thủ công mỹ nghệ xuất khẩu lâu đời.',
    stops: [
      {
        name: 'Khu Công Nghiệp VSIP',
        detail:
          'Khảo sát mô hình khu công nghiệp – đô thị – dịch vụ Việt Nam – Singapore, tìm hiểu quy hoạch hạ tầng, tiêu chuẩn nhà xưởng xanh và hệ sinh thái sản xuất.',
      },
      {
        name: 'Thành Phố Mới Bình Dương',
        detail:
          'Tham quan trung tâm hành chính, Trung tâm Thương mại Thế giới (WTC) và mô hình phát triển đô thị thông minh kết nối vùng kinh tế trọng điểm phía Nam.',
      },
      {
        name: 'Làng Nghề Truyền Thống (Gốm sứ Minh Long & Làng Sơn Mài Tương Bình Hiệp)',
        detail:
          'Thăm bảo tàng – không gian chế tác gốm sứ cao cấp Minh Long và gặp gỡ nghệ nhân làng sơn mài Tương Bình Hiệp để tìm hiểu câu chuyện thương hiệu bản địa vươn ra quốc tế.',
      },
    ],
    visualKey: 'biz_vsip',
  },
  {
    day: 3,
    theme: 'Logistics & Kết nối',
    location: 'Bà Rịa – Vũng Tàu · Hồ Tràm',
    headline: 'Cửa ngõ hàng hải nước sâu và không gian hội thảo – golf bên biển Hồ Tràm',
    summary:
      'Khép lại tuyến khảo sát kinh tế trọng điểm tại cụm cảng nước sâu tầm cỡ quốc tế trước khi chuyển sang không gian hội thảo chiến lược và chơi golf thư giãn tại Hồ Tràm.',
    stops: [
      {
        name: 'Cụm Cảng Nước Sâu Cái Mép – Thị Vải',
        detail:
          'Tìm hiểu năng lực tiếp nhận tàu mẹ siêu trọng đi thẳng châu Âu – Bắc Mỹ, vai trò mắt xích xuất nhập khẩu chiến lược của toàn vùng Đông Nam Bộ.',
      },
      {
        name: 'Khu Công Nghiệp Phú Mỹ',
        detail:
          'Khảo sát tổ hợp công nghiệp nặng, kho bãi và trung tâm logistics liên kết trực tiếp hệ thống cảng biển và cao tốc liên vùng.',
      },
      {
        name: 'Không Gian Nghỉ Dưỡng Hồ Tràm – Vũng Tàu (Hội thảo & Chơi Golf)',
        detail:
          'Tổ chức phiên hội thảo tổng kết, kết nối đối tác trong phòng họp riêng và trải nghiệm vòng golf 18 hố bên bờ biển Hồ Tràm khoáng đạt.',
      },
    ],
    visualKey: 'phuquoc',
  },
];

export const BUSINESS_TOUR_DAY4_EXTENSION = {
  day: 4,
  theme: 'Mở rộng 4 ngày 3 đêm (Tùy chọn)',
  location: 'Hồ Tràm – TP. Hồ Chí Minh',
  headline: 'Phiên kết nối B2B riêng tư, vòng golf sáng và tổng kết cơ hội hợp tác',
  summary:
    'Dành cho đoàn doanh nghiệp và nhà đầu tư cần thêm thời gian làm việc 1-1 cùng đối tác, tham vấn pháp lý – đầu tư hoặc chơi thêm vòng golf buổi sáng trước khi trở về sân bay Tân Sơn Nhất.',
};

export const BUSINESS_TOUR_3D: Tour = {
  id: 'tour-kinh-doanh-hcm-3n2d',
  title: 'Tour Kinh Doanh Hồ Chí Minh: Tài chính · Công nghiệp · Logistics (3N2Đ)',
  destination: 'TP.HCM · Bình Dương · Vũng Tàu',
  region: 'Miền Nam',
  tourLine: 'Tour Kinh Doanh',
  durationLabel: '3 ngày 2 đêm',
  days: 3,
  nights: 2,
  pricePerGuest: 11_900_000,
  rating: 5.0,
  reviewCount: 68,
  category: 'Tour Kinh Doanh Đặc Biệt',
  imageKey: 'biz_hcmc',
  summary:
    'Hành trình kinh doanh đặc biệt nhất của Moonro Travel kết nối tam giác kinh tế TP. Hồ Chí Minh – Bình Dương – Cái Mép, kết hợp khảo sát thực địa, du thuyền sông Sài Gòn, hội thảo và golf tại Hồ Tràm.',
  highlights: [
    'Ngày 1 TP. Hồ Chí Minh: Chợ Bến Thành, Landmark 81 & tiệc kết nối trên Du thuyền Sông Sài Gòn',
    'Ngày 2 Bình Dương: Khu Công Nghiệp VSIP, Thành Phố Mới Bình Dương, Gốm sứ Minh Long & Làng Sơn Mài Tương Bình Hiệp',
    'Ngày 3 Bà Rịa – Vũng Tàu: Cụm Cảng Cái Mép – Thị Vải, KCN Phú Mỹ & Hội thảo – Golf tại Hồ Tràm',
  ],
  includes: [
    'Xe VIP limousine / DCar đưa đón trọn tuyến TP.HCM – Bình Dương – Phú Mỹ – Hồ Tràm',
    '2 đêm khách sạn 5 sao tại Quận 1 TP.HCM và resort biển Hồ Tràm',
    'Tiệc tối doanh nhân trên Du thuyền Sông Sài Gòn & các bữa ăn tiêu chuẩn cao cấp',
    'Điều phối lịch làm việc khảo sát KCN, cảng biển, phòng hội thảo & đặt giờ tee-time sân golf Hồ Tràm',
  ],
  itinerary: [
    {
      day: 1,
      title: 'TP. Hồ Chí Minh (Tài chính – Thị trường)',
      description:
        'Khảo sát Chợ Bến Thành, tham quan Landmark 81 và trao đổi tổng quan thị trường phía Nam; buổi tối dự tiệc kết nối đối tác trên Du thuyền Sông Sài Gòn.',
    },
    {
      day: 2,
      title: 'Bình Dương (Sản xuất & Công nghiệp)',
      description:
        'Tham quan Khu Công Nghiệp VSIP và Thành Phố Mới Bình Dương; buổi chiều trải nghiệm Làng Nghề Truyền Thống gồm Gốm sứ Minh Long và Làng Sơn Mài Tương Bình Hiệp.',
    },
    {
      day: 3,
      title: 'Cái Mép – Phú Mỹ – Hồ Tràm (Logistics & Kết nối)',
      description:
        'Khảo sát Cụm Cảng Nước Sâu Cái Mép – Thị Vải và Khu Công Nghiệp Phú Mỹ; buổi chiều hội thảo kết nối doanh nghiệp và chơi golf tại Không gian nghỉ dưỡng Hồ Tràm – Vũng Tàu.',
    },
  ],
  nextDeparture: 'Khởi hành theo đoàn riêng & Thứ Tư hàng tuần',
};

export const BUSINESS_TOUR_4D: Tour = {
  ...BUSINESS_TOUR_3D,
  id: 'tour-kinh-doanh-hcm-4n3d',
  title: 'Tour Kinh Doanh Hồ Chí Minh Mở Rộng: Khảo sát & Hội thảo Golf (4N3Đ)',
  durationLabel: '4 ngày 3 đêm',
  days: 4,
  nights: 3,
  pricePerGuest: 14_800_000,
  includes: [
    'Xe VIP limousine / DCar đưa đón trọn tuyến 4 ngày kèm đưa tiễn sân bay Tân Sơn Nhất',
    '3 đêm lưu trú 5 sao (1 đêm trung tâm TP.HCM + 2 đêm resort biển Hồ Tràm)',
    'Tiệc tối Du thuyền Sông Sài Gòn, phòng hội thảo riêng & 1 vòng golf 18 hố tại Hồ Tràm',
    'Điều phối lịch khảo sát VSIP, Cái Mép – Thị Vải, KCN Phú Mỹ và phiên gặp gỡ B2B ngày thứ 4',
  ],
  itinerary: [
    ...BUSINESS_TOUR_3D.itinerary,
    {
      day: 4,
      title: 'Hồ Tràm – TP. Hồ Chí Minh (Kết nối B2B & Golf sáng)',
      description:
        'Chơi golf buổi sáng hoặc tổ chức phiên họp kết nối 1-1 với đối tác tại Hồ Tràm, dùng bữa trưa tổng kết và xe VIP đưa đoàn trở về TP. Hồ Chí Minh / sân bay Tân Sơn Nhất.',
    },
  ],
};

export const SEED_TOURS: Tour[] = [
  BUSINESS_TOUR_3D,
  {
    id: 'tour-sapa-terraces',
    title: 'Sapa – Mù Cang Chải: Săn mây mùa lúa chín',
    destination: 'Sapa, Lào Cai',
    region: 'Miền Bắc',
    tourLine: 'Tour Trải Nghiệm',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    pricePerGuest: 3_490_000,
    rating: 4.9,
    reviewCount: 184,
    category: 'Khám phá vùng cao',
    imageKey: 'sapa',
    summary:
      'Hành trình chậm rãi băng qua thung lũng Mường Hoa, nghỉ đêm tại bungalow nhìn thẳng ra ruộng bậc thang và thưởng thức ẩm thực bản địa bên bếp lửa.',
    highlights: [
      'Đón bình minh trên đồi chè và sườn đèo Ô Quy Hồ',
      'Đi bộ xuyên bản Tả Van cùng hướng dẫn viên người H’Mông',
      'Thưởng thức lẩu cá tầm và rượu táo mèo truyền thống',
    ],
    includes: [
      'Xe giường nằm limousine khứ hồi từ Hà Nội',
      '2 đêm lưu trú bungalow hướng thung lũng',
      '5 bữa ăn chính theo thực đơn đặc sản vùng cao',
      'Bảo hiểm du lịch và vé tham quan các bản',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hà Nội – Sapa – Bản Cát Cát',
        description:
          'Khởi hành sáng sớm theo cao tốc Nội Bài – Lào Cai, nhận phòng nghỉ trưa và dạo bộ khám phá kiến trúc gỗ cùng thác nước bản Cát Cát.',
      },
      {
        day: 2,
        title: 'Thung lũng Mường Hoa – Tả Van – Đèo Ô Quy Hồ',
        description:
          'Trekking nhẹ 5 km qua những thửa ruộng bậc thang tầng tầng lớp lớp, ăn trưa nhà dân bản và đón hoàng hôn từ cổng trời Ô Quy Hồ.',
      },
      {
        day: 3,
        title: 'Chợ phiên sáng – Trở về Hà Nội',
        description:
          'Tự do thưởng thức cà phê giữa sương sớm, mua thảo mộc vùng cao và khởi hành về Hà Nội lúc 13:30.',
      },
    ],
    nextDeparture: 'Thứ Sáu hàng tuần',
  },
  {
    id: 'tour-hoian-lanterns',
    title: 'Hội An – Cù Lao Chàm: Đêm đèn lồng phố cổ',
    destination: 'Hội An, Quảng Nam',
    region: 'Miền Trung',
    tourLine: 'Tour Trải Nghiệm',
    durationLabel: '2 ngày 1 đêm',
    days: 2,
    nights: 1,
    pricePerGuest: 2_650_000,
    rating: 4.8,
    reviewCount: 219,
    category: 'Văn hóa & Di sản',
    imageKey: 'hoian',
    summary:
      'Trải nghiệm trọn vẹn nét trầm mặc của thương cảng cổ Hội An với thuyền hoa đăng trên sông Hoài, lớp học làm đèn lồng và một buổi sáng ra đảo Cù Lao Chàm.',
    highlights: [
      'Tản bộ phố cổ không tiếng xe và tự tay thả hoa đăng',
      'Tham gia lớp làm đèn lồng lụa cùng nghệ nhân địa phương',
      'Bữa tối nếm trọn cao lầu, mì Quảng và bánh bao bánh vạc',
    ],
    includes: [
      '1 đêm boutique hotel gần phố cổ kèm bữa sáng',
      'Cano cao tốc khứ hồi đảo Cù Lao Chàm & vé lặn ngắm san hô',
      'Trải nghiệm thuyền gỗ sông Hoài và học làm đèn lồng',
      'Đưa đón sân bay Đà Nẵng theo nhóm nhỏ',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đón sân bay – Phố cổ Hội An – Đêm sông Hoài',
        description:
          'Check-in khách sạn cổ điển, thăm Chùa Cầu, nhà cổ Tấn Ký và tự tay hoàn thiện một chiếc đèn lồng nhỏ trước khi du ngoạn sông Hoài buổi tối.',
      },
      {
        day: 2,
        title: 'Đảo Cù Lao Chàm – Chiều chia tay phố Hội',
        description:
          'Đi cano ra bãi Ông, lặn ngắm rạn san hô tự nhiên, thưởng thức hải sản tươi đánh bắt trong ngày và về lại đất liền lúc 15:00.',
      },
    ],
    nextDeparture: 'Hàng ngày',
  },
  {
    id: 'tour-danang-haivan',
    title: 'Đà Nẵng – Đèo Hải Vân – Vịnh Lăng Cô',
    destination: 'Đà Nẵng & Thừa Thiên Huế',
    region: 'Miền Trung',
    tourLine: 'Tour Trải Nghiệm',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    pricePerGuest: 3_190_000,
    rating: 4.9,
    reviewCount: 152,
    category: 'Biển & Cung đường',
    imageKey: 'danang',
    summary:
      'Kết hợp nhịp sống ven biển Đà Nẵng với cung đường đèo Hải Vân huyền thoại và buổi chiều yên ả tại đầm Lập An bên vịnh Lăng Cô nước xanh trong.',
    highlights: [
      'Dừng chân chụp ảnh tại đỉnh Hải Vân Quan và khúc cua tay áo',
      'Thưởng thức hàu tươi đầm Lập An lúc nắng chiều buông',
      'Chèo SUP bình minh trên bãi biển Mỹ Khê',
    ],
    includes: [
      '2 đêm khách sạn 4 sao gần biển kèm bữa sáng buffet',
      'Xe du lịch đời mới đưa đón trọn tuyến Đà Nẵng – Lăng Cô',
      'Hướng dẫn viên bản địa suốt hành trình',
      'Toàn bộ vé tham quan và dụng cụ chèo SUP',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Biển Mỹ Khê – Bán đảo Sơn Trà',
        description:
          'Nhận phòng sát biển, viếng chùa Linh Ứng lúc chiều dịu nắng và dạo cầu Rồng, chợ đêm Sơn Trà thưởng thức hải sản.',
      },
      {
        day: 2,
        title: 'Đèo Hải Vân – Đầm Lập An – Vịnh Lăng Cô',
        description:
          'Xuất phát 7:30 sáng khi trời quang, dừng chân nhiều điểm ngắm vịnh toàn cảnh, ăn trưa hải sản Lăng Cô và thư giãn bên đầm Lập An.',
      },
      {
        day: 3,
        title: 'Chèo SUP bình minh – Cà phê ven biển',
        description:
          'Chào ngày mới trên mặt nước phẳng lặng Mỹ Khê, mua đặc sản Đà Nẵng trước giờ tiễn sân bay.',
      },
    ],
    nextDeparture: 'Thứ Năm & Thứ Bảy',
  },
  {
    id: 'tour-halong-cruise',
    title: 'Vịnh Hạ Long – Lan Hạ: Du thuyền gỗ qua đêm',
    destination: 'Hạ Long, Quảng Ninh',
    region: 'Miền Bắc',
    tourLine: 'Tour Trải Nghiệm',
    durationLabel: '2 ngày 1 đêm',
    days: 2,
    nights: 1,
    pricePerGuest: 4_850_000,
    rating: 4.9,
    reviewCount: 263,
    category: 'Du thuyền nghỉ dưỡng',
    imageKey: 'halong',
    summary:
      'Một đêm lênh đênh giữa hàng nghìn đảo đá vôi kỳ vĩ trên du thuyền gỗ sang trọng, chèo kayak xuyên hang Sáng Tối và dùng bữa tối hải sản dưới ánh nến.',
    highlights: [
      'Cabin riêng có ban công toàn cảnh hướng vịnh di sản',
      'Chèo kayak len lỏi qua đầm nước ngọc bích không sóng',
      'Tập dưỡng sinh Thái Cực Quyền trên boong tàu lúc bình minh',
    ],
    includes: [
      '1 đêm cabin Deluxe ban công riêng trên du thuyền 5 sao',
      '4 bữa ăn cao cấp với hải sản tươi Hạ Long',
      'Vé tham quan vịnh, kayak và lớp cuốn chả mực cùng bếp trưởng',
      'Xe limousine đưa đón tận nơi từ Phố Cổ Hà Nội',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bến Tuần Châu – Vịnh Lan Hạ – Đêm trên vịnh',
        description:
          'Làm thủ tục lên tàu lúc 12:00, ăn trưa khi tàu rời bến, chiều chèo kayak hang Sáng Tối và dự tiệc hoàng hôn trên boong thượng.',
      },
      {
        day: 2,
        title: 'Bình minh trên vịnh – Làng chài – Trở về Hà Nội',
        description:
          'Đón mặt trời mọc, ăn sáng nhẹ, tham quan hang động đá vôi trước khi dùng bữa brunch và cập bến lúc 11:30.',
      },
    ],
    nextDeparture: 'Khởi hành mỗi ngày',
  },
  {
    id: 'tour-dalat-wellness',
    title: 'Đà Lạt Retreat: Tắm rừng thông, Yoga & Trị liệu thảo mộc',
    destination: 'Hồ Tuyền Lâm, Đà Lạt',
    region: 'Miền Nam',
    tourLine: 'Tour Sức Khỏe',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    pricePerGuest: 5_290_000,
    rating: 4.9,
    reviewCount: 114,
    category: 'Chữa lành & Dưỡng sinh',
    imageKey: 'dalat',
    summary:
      'Hành trình tái tạo năng lượng giữa rừng thông Hồ Tuyền Lâm: thiền thở bình minh, tắm lá thảo dược người K’Ho, thực đơn thực dưỡng hữu cơ và trị liệu giấc ngủ sâu.',
    highlights: [
      'Thực hành tắm rừng (Shinrin-yoku) và yoga phục hồi dưới tán thông sớm',
      'Trải nghiệm xông hơi thảo mộc cao nguyên và massage bấm huyệt chuyên sâu',
      'Thực đơn thanh lọc 5 bữa từ nông sản hữu cơ Đà Lạt do bếp trưởng dinh dưỡng thiết kế',
    ],
    includes: [
      '2 đêm lưu trú biệt thự gỗ kính hướng rừng thông Hồ Tuyền Lâm',
      '2 buổi yoga – thiền thở, 2 liệu trình spa thảo mộc & ngâm chân dược liệu',
      'Toàn bộ bữa ăn thực dưỡng theo chế độ cân bằng năng lượng',
      'Xe đưa đón sân bay Liên Khương và hướng dẫn viên trị liệu đồng hành',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chạm nhịp rừng thông – Thả lỏng thân tâm',
        description:
          'Nhận phòng biệt thự yên tĩnh bên hồ, thưởng thức trà atiso tươi, chiều thiền chuông xoay thư giãn và ngâm thảo dược ấm trước giờ ngủ.',
      },
      {
        day: 2,
        title: 'Tắm rừng bình minh – Yoga – Trị liệu chuyên sâu',
        description:
          'Dạo bộ chậm 3 km trong rừng thông sớm, tập thở phục hồi, dùng bữa trưa thực dưỡng và tận hưởng 90 phút massage bấm huyệt phục hồi cơ thể.',
      },
      {
        day: 3,
        title: 'Trà đạo buổi sáng – Khép lại hành trình nhẹ nhàng',
        description:
          'Thực hành giãn cơ nhẹ ngoài hiên gỗ, dùng bữa sáng hữu cơ và nhận cẩm nang duy trì giấc ngủ khỏe trước khi ra sân bay.',
      },
    ],
    nextDeparture: 'Thứ Sáu hàng tuần & theo nhóm riêng',
  },
  {
    id: 'tour-phuquoc-wellness',
    title: 'Phú Quốc Wellness: Biển ấm, Detox & Phục hồi năng lượng',
    destination: 'Bãi Trường, Phú Quốc',
    region: 'Miền Nam',
    tourLine: 'Tour Sức Khỏe',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    pricePerGuest: 6_450_000,
    rating: 4.9,
    reviewCount: 92,
    category: 'Nghỉ dưỡng trị liệu biển',
    imageKey: 'phuquoc',
    summary:
      'Kết hợp khí hậu biển ấm Phú Quốc với liệu trình detox nhẹ nhàng, bơi thư giãn hồ bơi nước mặn, trị liệu đá nóng và ngắm hoàng hôn yên bình trên Bãi Trường.',
    highlights: [
      'Đánh giá thể trạng ban đầu và thiết kế lịch trình trị liệu cá nhân hóa',
      'Thủy trị liệu, xông đá muối Himalaya và massage tinh dầu tràm biển',
      'Tập hít thở hoàng hôn trên bãi biển riêng không gian yên tĩnh tuyệt đối',
    ],
    includes: [
      '2 đêm phòng Ocean Suite tại resort 5 sao sát biển Bãi Trường',
      '3 liệu trình spa phục hồi & thanh lọc cơ thể tiêu chuẩn quốc tế',
      'Thực đơn cân bằng giàu hải sản sạch, rau củ hữu cơ và nước ép lạnh',
      'Đưa đón riêng từ sân bay Phú Quốc',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đón biển Phú Quốc – Tư vấn sức khỏe & Thủy trị liệu',
        description:
          'Nhận phòng hướng biển, trao đổi mục tiêu nghỉ dưỡng với chuyên viên trị liệu và thư giãn trong không gian spa mở đón gió biển.',
      },
      {
        day: 2,
        title: 'Yoga sáng bên biển – Detox – Hoàng hôn Bãi Trường',
        description:
          'Khởi đầu ngày mới bằng bài tập giãn cơ nhẹ, chiều trị liệu đá nóng giảm căng thẳng vai gáy và thưởng thức bữa tối thanh đạm bên sóng biển.',
      },
      {
        day: 3,
        title: 'Bơi sớm – Bữa sáng cân bằng – Trở về',
        description:
          'Tự do bơi lội, đọc sách bên hồ bơi vô cực và làm thủ tục trả phòng muộn linh hoạt.',
      },
    ],
    nextDeparture: 'Thứ Năm & Chủ Nhật hàng tuần',
  },
];

export const SEED_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-saigon-river-dining',
    name: 'Moonro Saigon River Dining',
    destination: 'Quận 1, TP. Hồ Chí Minh',
    region: 'Miền Nam',
    cuisine: 'Ẩm thực Việt đương đại & Tiệc đối tác',
    rating: 4.9,
    reviewCount: 214,
    address: 'Bến Bạch Đằng, Đường Tôn Đức Thắng, Quận 1, TP.HCM',
    openHours: '11:00 – 22:30',
    pricePerGuest: 950_000,
    imageKey: 'biz_hcmc',
    summary:
      'Không gian ẩm thực tinh tế bên bờ sông Sài Gòn với phòng riêng tiếp khách doanh nghiệp và thực đơn Việt Nam đương đại theo mùa.',
    signatureDishes: [
      'Cá chẽm áp chảo sốt me gừng Phú Quốc',
      'Gỏi bưởi tôm càng xanh nướng than hoa',
      'Chả giò cua bể kèm rượu vang trắng chọn lọc',
    ],
    diningSpaces: ['Sảnh hướng sông', 'Phòng VIP tiếp đối tác (8–20 khách)', 'Bàn ngoài trời'],
  },
  {
    id: 'rest-hoian-lantern-kitchen',
    name: 'Bếp Cổ Sông Hoài Hội An',
    destination: 'Hội An, Quảng Nam',
    region: 'Miền Trung',
    cuisine: 'Đặc sản xứ Quảng & Ẩm thực truyền thống',
    rating: 4.8,
    reviewCount: 189,
    address: '128 Nguyễn Thái Học, Phố cổ Hội An',
    openHours: '10:30 – 21:30',
    pricePerGuest: 420_000,
    imageKey: 'hoian',
    summary:
      'Ngôi nhà gỗ hai tầng hơn trăm năm tuổi giữ trọn hương vị cao lầu, hoành thánh giòn và hải sản Cù Lao Chàm chế biến cầu kỳ.',
    signatureDishes: [
      'Cao lầu thịt xíu ngũ vị nấu bằng nước giếng Bá Lễ',
      'Cá bóp kho tộ nồi đất ăn kèm rau Trà Quế',
      'Bánh hoa hồng trắng nhân tôm đất hấp',
    ],
    diningSpaces: ['Sân vườn đèn lồng', 'Ban công tầng 2 ngắm phố cổ', 'Bàn gia đình'],
  },
  {
    id: 'rest-phuquoc-sunset-grill',
    name: 'Làng Chài Sunset Seafood Grill',
    destination: 'Bãi Trường, Phú Quốc',
    region: 'Miền Nam',
    cuisine: 'Hải sản tươi sống & Nướng than củi',
    rating: 4.9,
    reviewCount: 246,
    address: 'Ven biển Bãi Trường, Dương Tơ, TP. Phú Quốc',
    openHours: '11:30 – 22:00',
    pricePerGuest: 780_000,
    imageKey: 'phuquoc',
    summary:
      'Nhà hàng sát bãi cát nổi tiếng với hải sản đánh bắt trong ngày tại đảo Ngọc, phục vụ giữa khung cảnh hoàng hôn tuyệt đẹp của vịnh Thái Lan.',
    signatureDishes: [
      'Gỏi cá trích Phú Quốc cuốn rau rừng & dừa nạo',
      'Ghẹ Hàm Ninh hấp bia sả chấm muối tiêu xanh',
      'Nhum biển nướng mỡ hành đậu phộng rang',
    ],
    diningSpaces: ['Bàn sát bãi biển', 'Nhà gỗ mái lá thoáng gió', 'Bàn tiệc nhóm'],
  },
  {
    id: 'rest-dalat-pine-table',
    name: 'Bàn Ăn Rừng Thông Farm-to-Table',
    destination: 'Hồ Tuyền Lâm, Đà Lạt',
    region: 'Miền Nam',
    cuisine: 'Thực dưỡng cao nguyên & Nông sản hữu cơ',
    rating: 4.8,
    reviewCount: 132,
    address: 'Đường Hoa Phượng Tím, Hồ Tuyền Lâm, Đà Lạt',
    openHours: '08:00 – 21:00',
    pricePerGuest: 520_000,
    imageKey: 'dalat',
    summary:
      'Thực đơn thay đổi theo mùa thu hoạch từ các nông trại hữu cơ lân cận, kết hợp cà phê rang mộc và lẩu gà lá é ấm áp giữa sương đêm.',
    signatureDishes: [
      'Salad dâu tây, bơ sáp và phô mai tươi Đà Lạt',
      'Lẩu gà ta lá é nấm rừng nấu bếp củi',
      'Súp bí đỏ nướng hạt macca Tây Nguyên',
    ],
    diningSpaces: ['Hiên kính nhìn rừng thông', 'Khu lò sưởi ấm', 'Phòng ăn nhỏ riêng tư'],
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-hcm-business-corridor',
    slug: 'truc-kinh-te-tphcm-binh-duong-cai-mep',
    title: 'Vì sao doanh nhân chọn khảo sát trục TP.HCM – Bình Dương – Cái Mép trong một hành trình 3 ngày?',
    category: 'Kinh doanh & Kết nối',
    authorName: 'Ban Biên Tập Moonro',
    authorRole: 'Chuyên mục Du lịch Kinh doanh',
    publishedAtIso: '2026-12-22T09:00:00.000Z',
    readTimeMinutes: 5,
    imageKey: 'biz_hcmc',
    excerpt:
      'Góc nhìn toàn diện về chuỗi liên kết tài chính – sản xuất – cảng nước sâu đang định hình sức hút đầu tư của vùng kinh tế trọng điểm phía Nam.',
    body: [
      'Trong nhiều năm gần đây, các đoàn doanh nghiệp và nhà đầu tư quốc tế đến TP. Hồ Chí Minh không còn dừng lại ở những buổi họp trong phòng hội nghị trung tâm. Nhu cầu quan sát trực tiếp dòng chảy thị trường, năng lực sản xuất và cửa ngõ xuất khẩu trong cùng một chuyến công tác ngày càng rõ nét.',
      'Tại Ngày 1 ở TP. Hồ Chí Minh, sự giao thoa giữa Chợ Bến Thành truyền thống và Landmark 81 hiện đại phản ánh rất sống động tốc độ chuyển mình của thị trường tiêu dùng. Một buổi tối trao đổi cởi mở trên Du thuyền Sông Sài Gòn thường mang lại hiệu quả kết nối tốt hơn nhiều giờ ngồi phòng họp khép kín.',
      'Sang Ngày 2 tại Bình Dương, mô hình Khu Công Nghiệp VSIP và Thành Phố Mới Bình Dương cho thấy cách hạ tầng công nghiệp xanh song hành cùng đô thị dịch vụ. Đặc biệt, điểm dừng tại Gốm sứ Minh Long và Làng Sơn Mài Tương Bình Hiệp mang lại chiều sâu văn hóa sản xuất bản địa — điều mà các đối tác quốc tế luôn trân trọng.',
      'Khép lại ở Ngày 3 tại Bà Rịa – Vũng Tàu, Cụm Cảng Nước Sâu Cái Mép – Thị Vải và Khu Công Nghiệp Phú Mỹ giúp doanh nghiệp hình dung trọn vẹn bài toán logistics. Và ngay sau đó, không gian hội thảo – sân golf Hồ Tràm mở ra quãng nghỉ lý tưởng để chốt lại các biên bản ghi nhớ hợp tác.',
    ],
    keyTakeaways: [
      'Kết hợp đủ 3 mảnh ghép: Thị trường (TP.HCM) – Sản xuất (Bình Dương) – Logistics (Cái Mép · Phú Mỹ).',
      'Tiết kiệm thời gian di chuyển bằng tuyến cao tốc liên vùng với xe VIP riêng.',
      'Cân bằng giữa khảo sát chuyên môn ban ngày và kết nối tự nhiên trên du thuyền, sân golf Hồ Tràm.',
    ],
    source: 'editorial',
  },
  {
    id: 'blog-wellness-travel-vietnam',
    slug: 'du-lich-suc-khoe-chua-lanh-2027',
    title: 'Du lịch sức khỏe lên ngôi: cách chọn lịch trình nghỉ dưỡng phục hồi thay vì đi cho đủ điểm',
    category: 'Sức khỏe & Nghỉ dưỡng',
    authorName: 'Minh Khôi Trần',
    authorRole: 'Biên tập viên Phong cách sống',
    publishedAtIso: '2026-12-18T08:15:00.000Z',
    readTimeMinutes: 4,
    imageKey: 'dalat',
    excerpt:
      'Từ tắm rừng thông ở Đà Lạt đến thủy trị liệu bên biển Phú Quốc, xu hướng nghỉ dưỡng chậm đang giúp nhiều người quay lại công việc với năng lượng bền vững hơn.',
    body: [
      'Nhiều chuyến du lịch ngắn ngày khiến du khách trở về trong trạng thái mệt mỏi hơn trước khi đi vì lịch trình dày đặc và di chuyển liên tục. Đó là lý do các hành trình Tour Sức Khỏe thiết kế tối đa 2–3 hoạt động nhẹ nhàng mỗi ngày đang được yêu thích.',
      'Một kỳ nghỉ phục hồi thực thụ bắt đầu từ việc chọn đúng môi trường: cao nguyên se lạnh quanh Hồ Tuyền Lâm phù hợp với người cần giấc ngủ sâu và không khí trong lành, trong khi biển ấm Phú Quốc lý tưởng cho liệu trình giãn cơ và thả lỏng tinh thần.',
      'Đừng quên yếu tố dinh dưỡng: thay vì ăn quá nhiều bữa tiệc nặng, thực đơn cân bằng với rau củ theo mùa, cá biển tươi và trà thảo mộc giúp cơ thể nhẹ nhõm rõ rệt chỉ sau 48 giờ.',
    ],
    keyTakeaways: [
      'Giữ nhịp lịch trình thoáng: tối đa 2 trải nghiệm trọng tâm mỗi ngày.',
      'Ưu tiên nơi lưu trú gần rừng hoặc biển có không gian yên tĩnh tự nhiên.',
      'Kết hợp vận động nhẹ (đi bộ, yoga, bơi) với chế độ ăn thanh đạm.',
    ],
    source: 'editorial',
  },
  {
    id: 'blog-binh-duong-industrial-craft',
    slug: 'kham-pha-binh-duong-vsip-va-lang-nghe',
    title: 'Hai sắc thái của Bình Dương: từ khu công nghiệp chuẩn quốc tế đến làng sơn mài trăm năm',
    category: 'Kinh doanh & Kết nối',
    authorName: 'Thu Hà Nguyễn',
    authorRole: 'Cộng tác viên Kinh tế – Văn hóa',
    publishedAtIso: '2026-12-14T10:30:00.000Z',
    readTimeMinutes: 4,
    imageKey: 'biz_vsip',
    excerpt:
      'Ít địa phương nào đặt cạnh nhau một cách hài hòa hai câu chuyện tưởng chừng đối lập: nhà xưởng công nghệ cao ở VSIP và bàn tay thủ công tỉ mỉ của nghệ nhân đất Thủ.',
    body: [
      'Nhắc đến Bình Dương, giới đầu tư thường nghĩ ngay đến những tuyến đại lộ rộng rãi ở Thành Phố Mới và hệ thống Khu Công Nghiệp VSIP xanh sạch. Nhưng chỉ cách đó không xa là những không gian lưu giữ di sản nghề thủ công nổi tiếng bậc nhất Nam Bộ.',
      'Tại không gian gốm sứ Minh Long, du khách thấy rõ cách một thương hiệu Việt nâng tầm nghề gốm truyền thống bằng công nghệ nung hiện đại để bước vào các bàn tiệc ngoại giao. Trong khi đó, làng sơn mài Tương Bình Hiệp vẫn kiên nhẫn giữ hàng chục công đoạn mài son, cẩn trứng thủ công kéo dài nhiều tháng.',
      'Sự kết hợp cả hai điểm đến này trong cùng một ngày khảo sát mang lại câu chuyện rất giàu cảm hứng cho cả doanh nhân lẫn du khách yêu văn hóa.',
    ],
    keyTakeaways: [
      'VSIP và Thành Phố Mới thể hiện chuẩn mực quy hoạch công nghiệp – đô thị hiện đại.',
      'Gốm sứ Minh Long và Làng Sơn Mài Tương Bình Hiệp đại diện cho bản sắc thủ công xuất khẩu.',
    ],
    source: 'editorial',
  },
  {
    id: 'blog-slow-culinary-vietnam',
    slug: 'am-thuc-ban-dia-tu-nha-hang-den-cho-truyen-thong',
    title: 'Đặt bàn thông minh khi du lịch: cách kết hợp nhà hàng tinh tế và ẩm thực bản địa',
    category: 'Ẩm thực & Văn hóa',
    authorName: 'Quỳnh Anh Lê',
    authorRole: 'Chuyên mục Ẩm thực Moonro',
    publishedAtIso: '2026-12-09T11:00:00.000Z',
    readTimeMinutes: 3,
    imageKey: 'hoian',
    excerpt:
      'Một chuyến đi trọn vị là khi bạn vừa thưởng thức những bữa tối chỉn chu bên sông hay ven biển, vừa không bỏ lỡ hương vị địa phương chân thật nhất.',
    body: [
      'Khi đi công tác hay du lịch gia đình, việc chọn sẵn 1–2 nhà hàng có không gian đẹp, nguyên liệu theo mùa và đặt bàn trước khung giờ hoàng hôn giúp chuyến đi nhẹ nhàng hơn hẳn.',
      'Ở TP. Hồ Chí Minh, một bữa tối bên sông Sài Gòn rất phù hợp cho buổi gặp gỡ đối tác; tại Hội An hay Phú Quốc, hãy đặt bàn trước 1 ngày để giữ vị trí ban công hoặc sát bãi cát vào cuối tuần.',
    ],
    keyTakeaways: [
      'Đặt bàn sớm vào khung giờ 17:30 – 18:30 nếu muốn giữ chỗ ngắm hoàng hôn.',
      'Thông báo trước yêu cầu phòng riêng hoặc thực đơn ăn chay/không dị ứng.',
    ],
    source: 'editorial',
  },
];

export const SEED_HOTELS: Hotel[] = [
  {
    id: 'hotel-phuquoc-pearl',
    name: 'Moonro Pearl Beachfront Resort',
    destination: 'Phú Quốc, Kiên Giang',
    region: 'Miền Nam',
    stars: 5,
    rating: 4.9,
    reviewCount: 312,
    address: 'Bãi Trường, Dương Tơ, TP. Phú Quốc',
    imageKey: 'phuquoc',
    summary:
      'Khu nghỉ dưỡng thấp tầng nằm nép mình bên bãi cát vàng nguyên sơ, nổi bật với hồ bơi vô cực hướng hoàng hôn và lối kiến trúc gỗ tếch – đá vôi thanh lịch.',
    amenities: ['Hồ bơi vô cực', 'Bãi biển riêng', 'Spa trị liệu', 'Bữa sáng buffet', 'Đưa đón sân bay'],
    rooms: [
      {
        id: 'room-pq-garden',
        name: 'Deluxe Hướng Vườn Nhiệt Đới',
        bedConfig: '1 giường King hoặc 2 giường đơn',
        areaSqm: 42,
        maxGuests: 2,
        pricePerNight: 2_890_000,
        breakfastIncluded: true,
      },
      {
        id: 'room-pq-ocean',
        name: 'Ocean Front Suite Ban Công Biển',
        bedConfig: '1 giường King lớn',
        areaSqm: 62,
        maxGuests: 3,
        pricePerNight: 4_450_000,
        breakfastIncluded: true,
      },
      {
        id: 'room-pq-villa',
        name: 'Biệt thự Hồ bơi Riêng Sát Biển',
        bedConfig: '2 phòng ngủ · Hồ bơi riêng',
        areaSqm: 120,
        maxGuests: 4,
        pricePerNight: 7_900_000,
        breakfastIncluded: true,
      },
    ],
  },
  {
    id: 'hotel-dalat-pine',
    name: 'Nhà Thông Sanctuary Đà Lạt',
    destination: 'Đà Lạt, Lâm Đồng',
    region: 'Miền Nam',
    stars: 4,
    rating: 4.8,
    reviewCount: 198,
    address: 'Hồ Tuyền Lâm, Phường 4, TP. Đà Lạt',
    imageKey: 'dalat',
    summary:
      'Tổ hợp nhà gỗ kính biệt lập giữa rừng thông già yên tĩnh, nơi bạn thức dậy cùng tiếng gió rì rào và tách cà phê nóng pha tay trên ban công đầy sương.',
    amenities: ['Tầm nhìn rừng thông', 'Cà phê rang mộc', 'Lò sưởi ấm', 'Cho thuê xe máy', 'Yên tĩnh tuyệt đối'],
    rooms: [
      {
        id: 'room-dl-pine',
        name: 'Pine Glass Cabin',
        bedConfig: '1 giường Queen',
        areaSqm: 34,
        maxGuests: 2,
        pricePerNight: 1_650_000,
        breakfastIncluded: true,
      },
      {
        id: 'room-dl-loft',
        name: 'Valley View Timber Loft',
        bedConfig: '1 giường King & sofa giường',
        areaSqm: 54,
        maxGuests: 4,
        pricePerNight: 2_690_000,
        breakfastIncluded: true,
      },
    ],
  },
  {
    id: 'hotel-hoian-lantern',
    name: 'Hội An Riverside Heritage Villa',
    destination: 'Hội An, Quảng Nam',
    region: 'Miền Trung',
    stars: 4,
    rating: 4.9,
    reviewCount: 164,
    address: 'Đường Nguyễn Tri Phương, Cẩm Nam, Hội An',
    imageKey: 'hoian',
    summary:
      'Biệt thự cổ điển sơn vàng trầm bên nhánh sông Hoài tĩnh lặng, chỉ mất 5 phút đạp xe qua cầu để bước vào không gian đèn lồng lung linh của phố cổ.',
    amenities: ['Xe đạp miễn phí', 'Hồ bơi sân vườn', 'Bữa sáng địa phương', 'Gần phố cổ', 'Ban công sông'],
    rooms: [
      {
        id: 'room-ha-courtyard',
        name: 'Heritage Courtyard Room',
        bedConfig: '1 giường King',
        areaSqm: 36,
        maxGuests: 2,
        pricePerNight: 1_480_000,
        breakfastIncluded: true,
      },
      {
        id: 'room-ha-river',
        name: 'River Balcony Suite',
        bedConfig: '1 giường King & bồn tắm đứng',
        areaSqm: 52,
        maxGuests: 3,
        pricePerNight: 2_350_000,
        breakfastIncluded: true,
      },
    ],
  },
  {
    id: 'hotel-danang-cliff',
    name: 'Emerald Cliff Boutique Hotel',
    destination: 'Lăng Cô & Đà Nẵng',
    region: 'Miền Trung',
    stars: 5,
    rating: 4.8,
    reviewCount: 141,
    address: 'Ven vịnh Lăng Cô, dưới chân đèo Hải Vân',
    imageKey: 'danang',
    summary:
      'Khách sạn boutique tọa lạc trên sườn đồi thoai thoải nhìn trọn vịnh biển ngọc bích, lý tưởng cho kỳ nghỉ ngắn ngày thoát khỏi sự ồn ào đô thị.',
    amenities: ['Tầm nhìn toàn vịnh', 'Nhà hàng hải sản', 'Hồ bơi nước mặn', 'Yoga sáng sớm', 'Wifi tốc độ cao'],
    rooms: [
      {
        id: 'room-dn-bay',
        name: 'Bay Panorama Room',
        bedConfig: '1 giường King hoặc 2 giường đơn',
        areaSqm: 40,
        maxGuests: 2,
        pricePerNight: 1_990_000,
        breakfastIncluded: true,
      },
      {
        id: 'room-dn-terrace',
        name: 'Cliffside Terrace Suite',
        bedConfig: '1 giường King & sân hiên riêng',
        areaSqm: 68,
        maxGuests: 3,
        pricePerNight: 3_450_000,
        breakfastIncluded: true,
      },
    ],
  },
];

export const INITIAL_STORIES: TravelStoryItem[] = [
  {
    id: 'story-haivan-morning',
    authorId: 'seed-author-1',
    authorName: 'Minh Thư Nguyễn',
    title: 'Kinh nghiệm vượt đèo Hải Vân sáng sớm để ngắm trọn vịnh Lăng Cô trong xanh',
    destination: 'Đà Nẵng · Lăng Cô',
    category: 'Lịch trình',
    summary:
      'Khung giờ vàng từ 6:30 đến 8:30 giúp bạn tránh xe tải, bắt trọn làn sương mỏng trên đỉnh đèo và có những bức ảnh không bị ngược sáng.',
    content:
      'Nếu bạn có kế hoạch đi từ Đà Nẵng sang Huế hoặc đơn giản là dành trọn một ngày đổi gió, hãy khởi hành qua đèo Hải Vân sớm hơn thường lệ khoảng một tiếng. Từ 6:30 sáng, ánh nắng còn nghiêng thấp nên mặt nước vịnh Lăng Cô giữ được màu xanh ngọc rất sâu.\n\nĐiểm dừng đầu tiên đáng giá là khúc cua cách chân đèo phía Đà Nẵng khoảng 4 km, nơi bạn nhìn lại toàn bộ dải bờ biển cong mềm mại. Tiếp đó, khi lên đến Hải Vân Quan, đừng vội rời đi mà hãy ghé một quán cà phê nhỏ ven sườn núi hướng Bắc để nghỉ chân.\n\nTừ đỉnh đèo đổ xuống Lăng Cô, hãy rẽ vào đầm Lập An trước bữa trưa. Quán nhỏ ven đầm thường có hàu nướng mỡ hành, cháo hàu và mực hấp gừng rất tươi với mức giá chỉ khoảng 250.000 – 350.000 đồng mỗi người.',
    tripCostVnd: 1_450_000,
    readTimeMinutes: 4,
    imageKey: 'danang',
    likesCount: 42,
    commentsCount: 2,
    createdAtIso: '2026-12-10T08:30:00.000Z',
    source: 'seed',
    comments: [
      {
        id: 'cmt-1',
        authorId: 'seed-cmt-1',
        authorName: 'Quốc Khánh',
        body: 'Mình vừa đi theo đúng lịch này tuần trước, 7 giờ sáng lên tới đỉnh trời quang và cực kỳ mát.',
        createdAtIso: '2026-12-11T10:15:00.000Z',
      },
      {
        id: 'cmt-2',
        authorId: 'seed-cmt-2',
        authorName: 'Bảo Ngọc',
        body: 'Cảm ơn bạn đã gợi ý đầm Lập An, chiều ngồi ngắm hoàng hôn ở đó rất bình yên.',
        createdAtIso: '2026-12-12T15:40:00.000Z',
      },
    ],
  },
  {
    id: 'story-sapa-autumn',
    authorId: 'seed-author-2',
    authorName: 'Hoàng Long Phạm',
    title: '3 ngày tự túc Sapa mùa lúa chín: chọn bản nào vắng khách và đẹp nhất?',
    destination: 'Sapa, Lào Cai',
    category: 'Tiết kiệm',
    summary:
      'Thay vì chỉ loanh quanh khu trung tâm đông đúc, việc ở lại bản Tả Van hai đêm giúp mình tiết kiệm gần 30% chi phí mà trải nghiệm trọn vẹn hơn.',
    content:
      'Tháng 9 và đầu tháng 10 là thời điểm ruộng bậc thang Sapa ngả màu vàng óng đẹp nhất năm. Kinh nghiệm lớn nhất của mình là đặt phòng ở sâu trong thung lũng Tả Van hoặc Lao Chải thay vì thị trấn.\n\nBuổi sáng ở bản, chỉ cần kéo rèm cửa là đã thấy sương luồn ngang sườn núi và nghe tiếng suối chảy ngay dưới hiên nhà. Bạn nên mang theo một đôi giày thể thao có độ bám tốt, áo gió mỏng và ít tiền mặt lẻ vì các quầy nước ven đường mòn thường không có sóng mạnh.\n\nVề ăn uống, các quán gia đình trong bản phục vụ bữa tối rau rừng xào tỏi, gà bản nướng và thịt lợn cắp nách rất ngon, tổng chi phí cả chuyến 3 ngày 2 đêm từ Hà Nội chỉ rơi vào khoảng 3,2 triệu đồng mỗi người.',
    tripCostVnd: 3_200_000,
    readTimeMinutes: 5,
    imageKey: 'sapa',
    likesCount: 58,
    commentsCount: 1,
    createdAtIso: '2026-12-06T09:00:00.000Z',
    source: 'seed',
    comments: [
      {
        id: 'cmt-3',
        authorId: 'seed-cmt-3',
        authorName: 'Lan Hương',
        body: 'Bản Tả Van đúng là yên tĩnh hơn trung tâm rất nhiều, sáng dậy đi bộ cực thích.',
        createdAtIso: '2026-12-07T07:20:00.000Z',
      },
    ],
  },
  {
    id: 'story-phuquoc-season',
    authorId: 'seed-author-3',
    authorName: 'Thuỳ Dương Lê',
    title: 'Mẹo chọn khu nghỉ dưỡng Phú Quốc mùa khô vừa gần biển vừa đỡ tốn chi phí',
    destination: 'Phú Quốc, Kiên Giang',
    category: 'Lưu trú',
    summary:
      'Phân tích ưu nhược điểm giữa Bãi Trường, Ông Lang và Nam Đảo để bạn chọn đúng nơi ở hợp gu nghỉ dưỡng và ngân sách chuyến đi.',
    content:
      'Nhiều bạn lần đầu đi Phú Quốc thường phân vân giữa việc ở khu trung tâm Dương Đông cho tiện ăn uống hay chọn resort tách biệt bên ngoài. Theo trải nghiệm của mình trong mùa khô từ tháng 11 đến tháng 4, Bãi Trường là điểm cân bằng tốt nhất.\n\nBạn vẫn được ngắm hoàng hôn thẳng xuống mặt biển mỗi chiều, di chuyển về sân bay chỉ mất 10–15 phút, và dễ dàng gọi xe vào chợ đêm ăn hải sản. Nếu đi cặp đôi thích yên tĩnh tuyệt đối, khu Ông Lang có nhiều bungalow xinh xắn rợp bóng cây.\n\nĐặt phòng sớm trước 3 tuần và chọn gói đã gồm bữa sáng buffet cùng xe đưa đón sân bay thường giúp giảm từ 500.000 đến 900.000 đồng so với đặt sát ngày.',
    tripCostVnd: 5_800_000,
    readTimeMinutes: 4,
    imageKey: 'phuquoc',
    likesCount: 37,
    commentsCount: 0,
    createdAtIso: '2026-12-02T14:20:00.000Z',
    source: 'seed',
    comments: [],
  },
  {
    id: 'story-hoian-48h',
    authorId: 'seed-author-4',
    authorName: 'Gia Huy Trần',
    title: '48 giờ ăn ngon và dạo phố chậm rãi ở Hội An không vội vã',
    destination: 'Hội An, Quảng Nam',
    category: 'Ẩm thực',
    summary:
      'Danh sách quán cao lầu, bánh mì, cà phê mái ngói cũ và khung giờ vắng người nhất để cảm nhận đúng chất phố Hội.',
    content:
      'Hội An đẹp nhất vào hai thời điểm: 6 giờ sáng khi các cô hàng nước vừa mở cửa dưới tán hoa giấy, và 8 giờ tối khi ánh đèn lồng phủ xuống mặt sông Hoài.\n\nBữa sáng đầu tiên hãy thử bánh mì nóng giòn hoặc một tô bún mắm nêm đậm vị. Buổi trưa nắng, nép vào một quán cà phê cổ hai tầng trên đường Trần Phú để đọc sách và ngắm mái ngói rêu phong là cách tránh nóng dễ chịu nhất.\n\nTối đến, thay vì chen chân ở đoạn cầu đi bộ chính, bạn chỉ cần rẽ sang bờ Cẩm Nam bên kia sông sẽ thấy không gian thoáng đãng hơn hẳn mà vẫn nhìn trọn khung cảnh đèn lồng phản chiếu xuống mặt nước.',
    tripCostVnd: 2_300_000,
    readTimeMinutes: 3,
    imageKey: 'hoian',
    likesCount: 64,
    commentsCount: 1,
    createdAtIso: '2026-11-28T17:45:00.000Z',
    source: 'seed',
    comments: [
      {
        id: 'cmt-4',
        authorId: 'seed-cmt-4',
        authorName: 'Minh Quân',
        body: 'Bờ Cẩm Nam buổi tối ngồi hóng gió mát và chụp ảnh phố cổ đẹp xuất sắc.',
        createdAtIso: '2026-11-29T19:10:00.000Z',
      },
    ],
  },
  {
    id: 'story-dalat-retreat',
    authorId: 'seed-author-5',
    authorName: 'Phương Thảo Vũ',
    title: 'Nghỉ dưỡng 3 ngày giữa rừng thông Hồ Tuyền Lâm: cẩm nang mang đồ và di chuyển',
    destination: 'Đà Lạt, Lâm Đồng',
    category: 'Cẩm nang',
    summary:
      'Thời tiết Đà Lạt cuối năm chênh lệch nhiệt độ ngày và đêm khá lớn — những lưu ý nhỏ giúp kỳ nghỉ giữa rừng thông thật trọn vẹn.',
    content:
      'Đi Đà Lạt để nghỉ dưỡng khác hoàn toàn với đi check-in dày đặc. Mình chọn khu Hồ Tuyền Lâm vì cách trung tâm chỉ 20 phút nhưng không khí hoàn toàn tách biệt, chỉ có mùi nhựa thông và tiếng chim hót buổi sáng.\n\nHãy chuẩn bị áo len mỏng, khăn choàng và một đôi vớ ấm cho buổi tối khi nhiệt độ hạ xuống khoảng 14–16 độ C. Nếu dự định tự chạy xe máy quanh hồ, đừng quên kiểm tra phanh xe trước khi đổ dốc và quay về trước khi trời tối hẳn vì một số đoạn rừng ít đèn đường.',
    tripCostVnd: 2_900_000,
    readTimeMinutes: 3,
    imageKey: 'dalat',
    likesCount: 29,
    commentsCount: 0,
    createdAtIso: '2026-11-22T11:10:00.000Z',
    source: 'seed',
    comments: [],
  },
  {
    id: 'story-halong-cruise-guide',
    authorId: 'seed-author-6',
    authorName: 'Đức Anh Bùi',
    title: 'Kinh nghiệm chọn du thuyền Vịnh Hạ Long – Lan Hạ lần đầu cho gia đình',
    destination: 'Hạ Long, Quảng Ninh',
    category: 'Cẩm nang',
    summary:
      'Nên chọn tuyến vịnh nào, lưu ý gì khi đi cùng người lớn tuổi và trẻ nhỏ để chuyến ngủ đêm trên biển thật an toàn và đáng nhớ.',
    content:
      'Nếu gia đình bạn lần đầu ngủ đêm trên vịnh, tuyến Lan Hạ thường yên ả và ít tàu thuyền qua lại hơn so với tuyến trung tâm Hạ Long. Khi chọn du thuyền, hãy ưu tiên phòng ở tầng 2 có ban công riêng thay vì tầng 1 để tầm nhìn thoáng và hạn chế mùi động cơ.\n\nVới người lớn tuổi, chương trình chèo kayak có thể thay bằng thuyền nan do người dân địa phương chèo xuyên hang Sáng Tối — vừa nhẹ nhàng vừa giữ an toàn tuyệt đối. Đừng quên đặt lịch xe limousine đón tại cửa khách sạn Hà Nội để tiết kiệm sức trước khi lên tàu.',
    tripCostVnd: 4_850_000,
    readTimeMinutes: 4,
    imageKey: 'halong',
    likesCount: 47,
    commentsCount: 0,
    createdAtIso: '2026-11-18T16:00:00.000Z',
    source: 'seed',
    comments: [],
  },
];
