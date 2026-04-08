export interface Destination {
  id: string;
  name: string;
  type: 'biển' | 'núi' | 'thành phố';
  rating: number;
  image: string; // URL hình ảnh thực tế
  desc: string;
  costFood: number;
  costLodging: number;
  costTravel: number;
  visitTime: number; // Thời gian tham quan (giờ)
  travelTime: number; // Thời gian di chuyển (giờ)
}

export const getPrice = (d: Destination) => d.costFood + d.costLodging + d.costTravel;

// Danh sách dữ liệu với hình ảnh đã được cập nhật chính xác
export const initialDestinations: Destination[] = [
  { 
    id: '1', name: 'Vịnh Hạ Long', type: 'biển', rating: 5, desc: 'Di sản thiên nhiên thế giới với hàng ngàn đảo đá vôi.',
    image: 'https://hnm.1cdn.vn/2024/01/12/images1283642_2.jpg', // image_0.png
    costFood: 1000000, costLodging: 1500000, costTravel: 500000, visitTime: 6, travelTime: 3 
  },
  { 
    id: '2', name: 'Sapa', type: 'núi', rating: 4.5, desc: 'Thành phố trong sương với những thửa ruộng bậc thang kỳ vĩ.',
    image: 'https://res.klook.com/image/upload/fl_lossy.progressive,q_60/Mobile/City/nab4excv9bkndhqnsyvl.jpg', // image_2.png
    costFood: 800000, costLodging: 1200000, costTravel: 800000, visitTime: 8, travelTime: 5 
  },
  { 
    id: '3', name: 'Đà Nẵng', type: 'thành phố', rating: 4.8, desc: 'Thành phố Cầu Vàng lung linh và đáng sống.',
    image: 'https://vcdn1-dulich.vnecdn.net/2022/06/03/cauvang-1654247842-9403-1654247849.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=Swd6JjpStebEzT6WARcoOA', // image_5.png
    costFood: 1500000, costLodging: 2000000, costTravel: 1000000, visitTime: 12, travelTime: 2 
  },
  { 
    id: '4', name: 'Phú Quốc', type: 'biển', rating: 4.9, desc: 'Đảo Ngọc với bãi cát trắng mịn và nước biển trong xanh.',
    image: 'https://rootytrip.com/wp-content/uploads/2024/07/phu-quoc.jpg', // image_6.png
    costFood: 2000000, costLodging: 3000000, costTravel: 1500000, visitTime: 24, travelTime: 1 
  },
  { 
    id: '5', name: 'Hà Giang', type: 'núi', rating: 4.7, desc: 'Công viên địa chất toàn cầu với đèo Mã Pí Lèng hùng vĩ.',
    image: 'https://storage.googleapis.com/blogvxr-uploads/2024/02/f4011273-ha-noi-di-ha-giang-bao-nhieu-tieng-1486609-1250x715.jpg', // image_8.png
    costFood: 600000, costLodging: 800000, costTravel: 1200000, visitTime: 10, travelTime: 7 
  },
  { 
    id: '6', name: 'Đà Lạt', type: 'núi', rating: 4.6, desc: 'Thành phố ngàn hoa với khí hậu ôn hòa quanh năm.',
    image: 'https://cdtour.vn/wp-content/uploads/2025/05/Da-lat.webp', // image_10.png
    costFood: 900000, costLodging: 1500000, costTravel: 700000, visitTime: 15, travelTime: 1 
  },
  { 
    id: '7', name: 'Hội An', type: 'thành phố', rating: 4.8, desc: 'Phố cổ yên bình rực rỡ sắc màu đèn lồng.',
    image: 'https://cdn.vietnamtourfun.com/2442/hoi-an-surpasses-chiang-mai-to-become-the-4th-most-beautiful-city-in-the-world-G8wPt1xi.jpg', // image_12.png
    costFood: 700000, costLodging: 1100000, costTravel: 400000, visitTime: 5, travelTime: 1 
  },
  { 
    id: '8', name: 'Ninh Bình', type: 'núi', rating: 4.7, desc: 'Danh thắng Tràng An - Tam Cốc "Hạ Long trên cạn".',
    image: 'https://vietnamtour247.com/wp-content/uploads/2024/05/32.jpg', // image_14.png
    costFood: 850000, costLodging: 1300000, costTravel: 300000, visitTime: 7, travelTime: 2 
  },
  { 
    id: '9', name: 'Nha Trang', type: 'biển', rating: 4.5, desc: 'Vịnh biển đẹp với những bãi tắm dài và hòn đảo thơ mộng.',
    image: 'https://vcdn1-dulich.vnecdn.net/2022/05/09/shutterstock-280926449-6744-15-3483-9174-1652070682.jpg?w=0&h=0&q=100&dpr=2&fit=crop&s=NSSoqK15XdlPH-RaUQ1FhQ', // image_16.png
    costFood: 1200000, costLodging: 1800000, costTravel: 900000, visitTime: 12, travelTime: 1 
  },
  { 
    id: '10', name: 'Cần Thơ', type: 'thành phố', rating: 4.4, desc: 'Vùng đất Tây Đô với vẻ đẹp sông nước chợ nổi Cái Răng.',
    image: 'https://booking.muongthanh.com/upload_images/images/Nhung/du-lich-can-tho-1-ngay.jpg', // image_18.png
    costFood: 500000, costLodging: 700000, costTravel: 600000, visitTime: 4, travelTime: 4 
  },
  { 
    id: '11', name: 'Huế', type: 'thành phố', rating: 4.7, desc: 'Cố đô cổ kính với Đại Nội Huế uy nghiêm.',
    image: 'https://media.vietravel.com/images/Content/dia-diem-du-lich-hue-01.jpg', // image_20.png
    costFood: 600000, costLodging: 1000000, costTravel: 500000, visitTime: 8, travelTime: 1 
  },
  { 
    id: '12', name: 'Quy Nhơn', type: 'biển', rating: 4.6, desc: 'Bãi biển Eo Gió - Kỳ Co hoang sơ và thơ mộng.',
    image: 'https://www.vietnamairlines.com/content/dam/legacy-site-assets/SEO-images/2025%20SEO/Thay%20Anh%20Traffic%20Tieng%20Viet/du%20lich%20quy%20nhon/bien-quy-nhon-dep-nen-tho-thu-hut-dong-dao-du-khach-va-nguoi-dia-phuong.png', // image_22.png
    costFood: 1000000, costLodging: 1400000, costTravel: 800000, visitTime: 9, travelTime: 1 
  },
  { 
    id: '13', name: 'Mộc Châu', type: 'núi', rating: 4.3, desc: 'Cao nguyên xanh mướt với những đồi chè hình trái tim.',
    image: 'https://motogo.vn/wp-content/uploads/2020/02/doi-che-moc-chau.jpg', // image_24.png
    costFood: 550000, costLodging: 650000, costTravel: 600000, visitTime: 6, travelTime: 4 
  },
];