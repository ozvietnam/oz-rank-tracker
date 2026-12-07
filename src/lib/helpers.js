// Pure helpers shared across the UI. No React, no side effects.
// ADR-0006 (07/12/2026, v3.2): Doc quyen 100% nguon luc SEO/GEO cho thutucxuatnhapkhau.com (200 tu khoa / 8 cum).

export const TARGET_DOMAIN = 'thutucxuatnhapkhau.com';

export const CLUSTERS = {
  "all": "Tất Cả (200 từ khóa / 8 cụm)",
  "cap-cuu-hai-quan": "Cấp cứu Hải quan & Dịch vụ trọn gói",
  "may-moc-day-chuyen": "Máy móc, Dây chuyền & Máy cũ (QĐ 18)",
  "dien-pin-nang-luong": "Thiết bị Điện, Pin Lithium & Năng lượng",
  "y-te-my-pham-tpcn": "Y tế, Mỹ phẩm & Thực phẩm chức năng",
  "hoa-chat-son-keo": "Hóa chất, Sơn, Keo & Tiền chất",
  "vlxd-pccc-noi-that": "VLXD, PCCC & Nội thất công trình",
  "xu-huong-moi-tq": "Mặt hàng xu hướng mới từ Trung Quốc",
  "chinh-sach-moi-2027": "Tin nóng Chính sách & Văn bản Pháp luật 31/12/2026 – 2027"
};

export const SEED_KEYWORDS = [
  {
    "slug": "dich-vu-khai-bao-hai-quan",
    "name": "dịch vụ khai báo hải quan",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-khai-bao-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi",
    "name": "dịch vụ ủy thác nhập khẩu Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "bao-gia",
    "name": "báo giá ủy thác nhập khẩu 24h",
    "url": "https://thutucxuatnhapkhau.com/bao-gia/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "bang-gia-cac-loai-dich-vu-tai-oz",
    "name": "bảng giá vận chuyển chính ngạch Trung Quốc Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/bang-gia-cac-loai-dich-vu-tai-oz/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-van-chuyen",
    "name": "dịch vụ vận chuyển hàng Trung Quốc chính ngạch",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-van-chuyen/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-tai-duong-bo",
    "name": "vận chuyển đường bộ Trung Quốc Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/van-tai-duong-bo/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-van-tai-hang-khong",
    "name": "dịch vụ vận tải hàng không Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-van-tai-hang-khong/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh",
    "name": "dịch vụ kiểm tra chuyên ngành hải quan",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "hang-bi-giu-o-hai-quan-bac-co-form-e-2026",
    "name": "hàng bị giữ ở hải quan bị bác C/O form E",
    "url": "https://thutucxuatnhapkhau.com/hang-bi-giu-o-hai-quan-bac-co-form-e-2026/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "tham-van-gia-hai-quan-quy-trinh",
    "name": "tham vấn giá hải quan hàng Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/tham-van-gia-hai-quan-quy-trinh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cach-xin-co-form-e",
    "name": "dịch vụ làm C/O form E",
    "url": "https://thutucxuatnhapkhau.com/cach-xin-co-form-e/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhap-hang-trung-quoc-lay-hoa-don-do-vat",
    "name": "nhập hàng Trung Quốc lấy hóa đơn đỏ VAT",
    "url": "https://thutucxuatnhapkhau.com/nhap-hang-trung-quoc-lay-hoa-don-do-vat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "sai-ma-hs-bi-phat-bao-nhieu",
    "name": "sai mã HS bị phạt bao nhiêu",
    "url": "https://thutucxuatnhapkhau.com/sai-ma-hs-bi-phat-bao-nhieu/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "kiem-tra-bao-ho-nhan-hieu-truoc-khi-nhap-khau",
    "name": "kiểm tra bảo hộ nhãn hiệu trước khi nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-bao-ho-nhan-hieu-truoc-khi-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-moc-cu-da-qua-su-dung",
    "name": "thủ tục nhập khẩu máy móc cũ Quyết định 18",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-moc-cu-da-qua-su-dung/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "giam-dinh-tuoi-may-moc-thiet-bi-quyet-dinh-18",
    "name": "giám định tuổi máy móc thiết bị đã qua sử dụng",
    "url": "https://thutucxuatnhapkhau.com/giam-dinh-tuoi-may-moc-thiet-bi-quyet-dinh-18/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-day-chuyen-san-xuat-dong-bo",
    "name": "thủ tục nhập khẩu dây chuyền sản xuất đồng bộ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-day-chuyen-san-xuat-dong-bo/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-cnc-tu-trung-quoc",
    "name": "thủ tục nhập khẩu máy CNC từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-cnc-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-ep-nhua-trung-quoc",
    "name": "thủ tục nhập khẩu máy ép nhựa Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-ep-nhua-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-nen-khi-cong-nghiep-trung-quoc",
    "name": "thủ tục nhập khẩu máy nén khí công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-nen-khi-cong-nghiep-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-dong-goi-tu-dong",
    "name": "thủ tục nhập khẩu máy đóng gói tự động",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-dong-goi-tu-dong/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-xay-dung-cu",
    "name": "thủ tục nhập khẩu máy xây dựng cũ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-xay-dung-cu/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-in-cong-nghiep-trung-quoc",
    "name": "thủ tục nhập khẩu máy in công nghiệp Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-in-cong-nghiep-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-phat-dien-trung-quoc",
    "name": "thủ tục nhập khẩu máy phát điện công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-phat-dien-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-han-laser-cam-tay",
    "name": "thủ tục nhập khẩu máy hàn laser từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-han-laser-cam-tay/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-hoi-cong-nghiep",
    "name": "thủ tục nhập khẩu nồi hơi công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-hoi-cong-nghiep/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc",
    "name": "thủ tục nhập khẩu pin lithium từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "huong-dan-thu-tuc-nhap-khau-tam-pin-nang-luong-mat-troi-2024",
    "name": "thủ tục nhập khẩu tấm pin năng lượng mặt trời",
    "url": "https://thutucxuatnhapkhau.com/huong-dan-thu-tuc-nhap-khau-tam-pin-nang-luong-mat-troi-2024/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bien-tan-inverter",
    "name": "thủ tục nhập khẩu biến tần inverter năng lượng mặt trời",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bien-tan-inverter/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": true
  },
  {
    "slug": "nhap-khau-tram-dien-di-dong-pin-lithium",
    "name": "thủ tục nhập khẩu trạm điện di động",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-tram-dien-di-dong-pin-lithium/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-dieu-hoa-2026",
    "name": "thủ tục nhập khẩu máy điều hòa",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-dieu-hoa-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-loc-khong-khi-2026",
    "name": "thủ tục nhập khẩu máy lọc không khí",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-loc-khong-khi-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thang-may-2026",
    "name": "thủ tục nhập khẩu thang máy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thang-may-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "hop-quy-thiet-bi-dien-qcvn",
    "name": "chứng nhận hợp quy thiết bị điện QCVN",
    "url": "https://thutucxuatnhapkhau.com/hop-quy-thiet-bi-dien-qcvn/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": true
  },
  {
    "slug": "dan-nhan-nang-luong-thiet-bi-nhap-khau",
    "name": "dán nhãn năng lượng thiết bị nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dan-nhan-nang-luong-thiet-bi-nhap-khau/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "nhap-khau-tu-cap-dong-nhanh",
    "name": "thủ tục nhập khẩu tủ cấp đông nhanh",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-tu-cap-dong-nhanh/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-mo-to-dien-cong-nghiep",
    "name": "thủ tục nhập khẩu mô tơ điện công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-mo-to-dien-cong-nghiep/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-den-led-chieu-sang",
    "name": "thủ tục nhập khẩu đèn LED chiếu sáng công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-den-led-chieu-sang/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-trang-thiet-bi-y-te",
    "name": "thủ tục nhập khẩu thiết bị y tế loại A B C D",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-trang-thiet-bi-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-my-pham-trung-quoc",
    "name": "công bố mỹ phẩm nhập khẩu Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-my-pham-trung-quoc/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuc-pham-chuc-nang-trung-quoc",
    "name": "thủ tục nhập khẩu thực phẩm chức năng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuc-pham-chuc-nang-trung-quoc/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-tham-my-spa",
    "name": "thủ tục nhập khẩu máy thẩm mỹ spa",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-tham-my-spa/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-khau-trang-vat-tu-y-te",
    "name": "thủ tục nhập khẩu khẩu trang và vật tư tiêu hao y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-khau-trang-vat-tu-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-do-huyet-ap",
    "name": "thủ tục nhập khẩu máy đo huyết áp điện tử",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-do-huyet-ap/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dai-chuom-nong",
    "name": "thủ tục nhập khẩu đai chườm nóng điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dai-chuom-nong/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "nhap-khau-my-pham-oem-trung-quoc",
    "name": "nhập khẩu mỹ phẩm OEM Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-my-pham-oem-trung-quoc/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-ghe-nha-khoa",
    "name": "thủ tục nhập khẩu ghế nha khoa",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ghe-nha-khoa/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-sieu-am-y-te",
    "name": "thủ tục nhập khẩu máy siêu âm y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-sieu-am-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "kiem-tra-an-toan-thuc-pham-nhap-khau",
    "name": "kiểm tra an toàn thực phẩm nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-an-toan-thuc-pham-nhap-khau/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "dich-vu-cong-bo-vat-lieu-bao-goi-thuc-pham",
    "name": "thủ tục nhập khẩu bao bì tiếp xúc thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-bo-vat-lieu-bao-goi-thuc-pham/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "khai-bao-hoa-chat-nhap-khau-2026",
    "name": "khai báo hóa chất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/khai-bao-hoa-chat-nhap-khau-2026/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "danh-muc-hoa-chat-can-khai-bao-phu-luc-v",
    "name": "danh mục hóa chất cần khai báo Phụ lục V",
    "url": "https://thutucxuatnhapkhau.com/danh-muc-hoa-chat-can-khai-bao-phu-luc-v/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-tien-chat-cong-nghiep",
    "name": "thủ tục nhập khẩu tiền chất công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tien-chat-cong-nghiep/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-son-nuoc-cong-nghiep-trung-quoc",
    "name": "thủ tục nhập khẩu sơn công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-son-nuoc-cong-nghiep-trung-quoc/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-keo-dan-cong-nghiep",
    "name": "thủ tục nhập khẩu keo dán công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-keo-dan-cong-nghiep/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-dung-moi-huu-co",
    "name": "thủ tục nhập khẩu dung môi hữu cơ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dung-moi-huu-co/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-hat-nhua-nguyen-sinh",
    "name": "thủ tục nhập khẩu hạt nhựa nguyên sinh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hat-nhua-nguyen-sinh/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-gia-thuc-pham",
    "name": "thủ tục nhập khẩu phụ gia thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-gia-thuc-pham/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-chat-tay-rua-cong-nghiep",
    "name": "thủ tục nhập khẩu chất tẩy rửa công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-chat-tay-rua-cong-nghiep/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-dau-boi-tron",
    "name": "thủ tục nhập khẩu dầu nhớt bôi trơn công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dau-boi-tron/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vat-lieu-xay-dung-tong-hop",
    "name": "thủ tục nhập khẩu vật liệu xây dựng hợp quy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vat-lieu-xay-dung-tong-hop/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-pccc",
    "name": "thủ tục nhập khẩu thiết bị phòng cháy chữa cháy PCCC",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-pccc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-cua-chong-chay",
    "name": "thủ tục nhập khẩu cửa chống cháy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-cua-chong-chay/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-gach-op-lat-tu-trung-quoc",
    "name": "thủ tục nhập khẩu gạch ốp lát ceramic",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gach-op-lat-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-kinh-cuong-luc-trung-quoc",
    "name": "thủ tục nhập khẩu kính xây dựng cường lực",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-kinh-cuong-luc-trung-quoc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thep-khong-gi-inox",
    "name": "thủ tục nhập khẩu thép không gỉ inox công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thep-khong-gi-inox/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-that-ban-ghe-van-phong",
    "name": "thủ tục nhập khẩu nội thất bàn ghế văn phòng Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-that-ban-ghe-van-phong/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-ve-sinh-trung-quoc",
    "name": "thủ tục nhập khẩu thiết bị vệ sinh sứ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-ve-sinh-trung-quoc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-san-go-cong-nghiep",
    "name": "thủ tục nhập khẩu sàn gỗ công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-san-go-cong-nghiep/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-vat-lieu-cach-am-cach-nhiet",
    "name": "thủ tục nhập khẩu vật liệu cách âm cách nhiệt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vat-lieu-cach-am-cach-nhiet/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-ban-hang-tu-dong",
    "name": "thủ tục nhập khẩu máy bán hàng tự động",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-ban-hang-tu-dong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-robot-ve-sinh-cong-nghiep",
    "name": "thủ tục nhập khẩu robot vệ sinh công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-robot-ve-sinh-cong-nghiep/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-tram-sac-xe-dien",
    "name": "thủ tục nhập khẩu trạm sạc xe điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tram-sac-xe-dien/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-may-dien-tu-trung-quoc",
    "name": "thủ tục nhập khẩu xe đạp điện xe máy điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-may-dien-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-khau-mai-vom-lidar-gia",
    "name": "nhập khẩu mái vòm LiDAR giả gắn nóc ô tô",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-mai-vom-lidar-gia/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-nha-thong-minh",
    "name": "thủ tục nhập khẩu thiết bị nhà thông minh smart home",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-nha-thong-minh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-may-pha-ca-phe-2024",
    "name": "thủ tục nhập khẩu máy pha cà phê công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-pha-ca-phe-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-choi-tre-em-trung-quoc-2026",
    "name": "thủ tục nhập khẩu đồ chơi trẻ em hợp quy CR",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-choi-tre-em-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vot-typti",
    "name": "thủ tục nhập khẩu vợt pickleball và vợt typti",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vot-typti/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-kien-nang-luong-di-dong",
    "name": "thủ tục nhập khẩu phụ kiện năng lượng di động",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-kien-nang-luong-di-dong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "giam-thue-gtgt-8-phan-tram-hang-nhap-khau-31-12-2026",
    "name": "giảm thuế GTGT 8% hàng nhập khẩu hết hiệu lực 31/12/2026",
    "url": "https://thutucxuatnhapkhau.com/giam-thue-gtgt-8-phan-tram-hang-nhap-khau-31-12-2026/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "van-ban-xuat-nhap-khau-het-hieu-luc-31-12-2026",
    "name": "văn bản xuất nhập khẩu hết hiệu lực 31/12/2026",
    "url": "https://thutucxuatnhapkhau.com/van-ban-xuat-nhap-khau-het-hieu-luc-31-12-2026/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "phu-luc-loai-tru-giam-thue-vat-8-nghi-dinh-174-2025",
    "name": "phụ lục loại trừ giảm thuế VAT 8% Nghị định 174/2025",
    "url": "https://thutucxuatnhapkhau.com/phu-luc-loai-tru-giam-thue-vat-8-nghi-dinh-174-2025/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "thoi-diem-mo-to-khai-huong-thue-vat-8-cuoi-nam-2026",
    "name": "thời điểm mở tờ khai hưởng thuế VAT 8% cuối năm 2026",
    "url": "https://thutucxuatnhapkhau.com/thoi-diem-mo-to-khai-huong-thue-vat-8-cuoi-nam-2026/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "danh-muc-hang-cntt-cu-cam-nhap-khau-2027",
    "name": "danh mục hàng công nghệ thông tin đã qua sử dụng cấm nhập khẩu 2027",
    "url": "https://thutucxuatnhapkhau.com/danh-muc-hang-cntt-cu-cam-nhap-khau-2027/",
    "targetRank": 5,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "luat-thue-gtgt-48-2024-hang-nhap-khau",
    "name": "Luật Thuế GTGT 48/2024 áp dụng cho hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/luat-thue-gtgt-48-2024-hang-nhap-khau/",
    "targetRank": 5,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "bieu-thue-xuat-nhap-khau-2027-co-form-e",
    "name": "biểu thuế xuất nhập khẩu 2027 ưu đãi C/O Form E",
    "url": "https://thutucxuatnhapkhau.com/bieu-thue-xuat-nhap-khau-2027-co-form-e/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "ma-vk240-khai-bao-vnaccs-nghi-quyet-43-2026",
    "name": "mã VK240 khai báo VNACCS theo Nghị quyết 43/2026",
    "url": "https://thutucxuatnhapkhau.com/ma-vk240-khai-bao-vnaccs-nghi-quyet-43-2026/",
    "targetRank": 5,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "nghi-dinh-415-2026-xu-phat-vi-pham-khcn-nhap-khau",
    "name": "Nghị định 415/2026 xử phạt vi phạm KHCN hàng nhập khẩu từ 05/01/2027",
    "url": "https://thutucxuatnhapkhau.com/nghi-dinh-415-2026-xu-phat-vi-pham-khcn-nhap-khau/",
    "targetRank": 5,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "danh-muc-hang-hoa-quan-ly-bo-cong-thuong-2027",
    "name": "danh mục hàng hóa quản lý chuyên ngành Bộ Công Thương 2027",
    "url": "https://thutucxuatnhapkhau.com/danh-muc-hang-hoa-quan-ly-bo-cong-thuong-2027/",
    "targetRank": 5,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "trung-tam-thu-tuc-nhap-khau-may-moc-day-chuyen",
    "name": "thủ tục nhập khẩu máy móc nhà xưởng",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-thu-tuc-nhap-khau-may-moc-day-chuyen/",
    "targetRank": 3,
    "cluster": "may-moc-day-chuyen",
    "isNew": true
  },
  {
    "slug": "trung-tam-thu-tuc-nhap-khau-thiet-bi-dien-pin-lithium",
    "name": "thủ tục nhập khẩu thiết bị điện công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-thu-tuc-nhap-khau-thiet-bi-dien-pin-lithium/",
    "targetRank": 3,
    "cluster": "dien-pin-nang-luong",
    "isNew": true
  },
  {
    "slug": "trung-tam-thu-tuc-nhap-khau-thiet-bi-y-te-my-pham",
    "name": "thủ tục nhập khẩu thiết bị y tế mỹ phẩm",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-thu-tuc-nhap-khau-thiet-bi-y-te-my-pham/",
    "targetRank": 3,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "trung-tam-khai-bao-hoa-chat-tien-chat-son-keo",
    "name": "khai báo hóa chất tiền chất",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-khai-bao-hoa-chat-tien-chat-son-keo/",
    "targetRank": 3,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "trung-tam-thu-tuc-nhap-khau-vat-lieu-xay-dung-pccc-noi-that",
    "name": "thủ tục nhập khẩu vật liệu xây dựng",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-thu-tuc-nhap-khau-vat-lieu-xay-dung-pccc-noi-that/",
    "targetRank": 3,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "trung-tam-nhap-khau-hang-cong-nghe-xu-huong-moi-trung-quoc",
    "name": "nhập khẩu hàng công nghệ",
    "url": "https://thutucxuatnhapkhau.com/trung-tam-nhap-khau-hang-cong-nghe-xu-huong-moi-trung-quoc/",
    "targetRank": 3,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-y-te",
    "name": "Kiểm tra chuyên ngành Bộ Y tế",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-y-te/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-cong-thuong",
    "name": "Kiểm tra chuyên ngành Bộ Công Thương",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-cong-thuong/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-nong-nghiep-moi-truong",
    "name": "Kiểm tra chuyên ngành Bộ Nông nghiệp và Môi trường",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-nong-nghiep-moi-truong/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-khoa-hoc-cong-nghe",
    "name": "Kiểm tra chuyên ngành Bộ Khoa học và Công nghệ",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-khoa-hoc-cong-nghe/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-hang-nhap-khau",
    "name": "Kiểm tra chuyên ngành hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-hang-nhap-khau/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-xay-dung",
    "name": "Kiểm tra chuyên ngành Bộ Xây dựng",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-xay-dung/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chuyen-nganh-bo-cong-an-noi-vu-quoc-phong",
    "name": "Kiểm tra chuyên ngành Bộ Công an, Bộ Nội vụ, Bộ Quốc phòng",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chuyen-nganh-bo-cong-an-noi-vu-quoc-phong/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-trung-quoc-2026",
    "name": "thủ tục nhập khẩu hàng Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-trung-quoc-2026/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "khieu-nai-ton-that-hang-hoa-van-chuyen",
    "name": "khiếu nại tổn thất hàng hóa vận chuyển",
    "url": "https://thutucxuatnhapkhau.com/khieu-nai-ton-that-hang-hoa-van-chuyen/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "phan-luong-to-khai-hai-quan-la-gi",
    "name": "phân luồng tờ khai hải quan là gì",
    "url": "https://thutucxuatnhapkhau.com/phan-luong-to-khai-hai-quan-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-bom-be-tong-chay-dau",
    "name": "nhập khẩu máy bơm bê tông chạy dầu",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-bom-be-tong-chay-dau/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "nhap-khau-giap-bao-ve-pin-o-to-dien",
    "name": "nhập khẩu giáp bảo vệ pin ô tô điện",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-giap-bao-ve-pin-o-to-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-trat-tuong-tu-dong",
    "name": "Nhập khẩu máy trát tường tự động từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-trat-tuong-tu-dong/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-do-tuong-nf-th201",
    "name": "Nhập khẩu máy dò tường NF-TH201 từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-do-tuong-nf-th201/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-xoa-nen-cam-tay",
    "name": "Nhập khẩu máy xoa nền cầm tay từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-xoa-nen-cam-tay/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-ngoi-pin-mat-troi-bipv",
    "name": "Nhập khẩu ngói pin mặt trời BIPV từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-ngoi-pin-mat-troi-bipv/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "nhap-khau-bo-tam-tai-giuong",
    "name": "Nhập khẩu bộ tắm tại giường cho người nằm liệt từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-bo-tam-tai-giuong/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "nhap-khau-film-dan-kinh-3d",
    "name": "Nhập khẩu film dán kính 3D chống nhìn trộm từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-film-dan-kinh-3d/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-loc-dau-thai-cong-nghiep",
    "name": "Nhập khẩu máy lọc dầu thải công nghiệp từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-loc-dau-thai-cong-nghiep/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-xe-day-tu-giu-nhiet-inox",
    "name": "Nhập khẩu xe đẩy tủ giữ nhiệt inox từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-xe-day-tu-giu-nhiet-inox/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-lam-sach-laser",
    "name": "Nhập khẩu máy làm sạch bằng laser từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-lam-sach-laser/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bao-bi-nhua-pet",
    "name": "thủ tục nhập khẩu bao bì nhựa PET",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bao-bi-nhua-pet/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-in-nhiet-ma-vach",
    "name": "thủ tục nhập khẩu máy in nhiệt mã vạch",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-in-nhiet-ma-vach/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-bep-nha-hang",
    "name": "thủ tục nhập khẩu thiết bị bếp nhà hàng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-bep-nha-hang/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-giat-cong-nghiep",
    "name": "thủ tục nhập khẩu máy giặt công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-giat-cong-nghiep/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-khoa-cua-thong-minh",
    "name": "thủ tục nhập khẩu khóa cửa thông minh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-khoa-cua-thong-minh/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-pin-luu-tru-nang-luong-mat-troi",
    "name": "thủ tục nhập khẩu pin lưu trữ năng lượng mặt trời",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-pin-luu-tru-nang-luong-mat-troi/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuc-pham-dong-lanh",
    "name": "thủ tục nhập khẩu thực phẩm đông lạnh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuc-pham-dong-lanh/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-den-trang-tri",
    "name": "thủ tục nhập khẩu đèn trang trí",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-den-trang-tri/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-gang-tay-y-te",
    "name": "thủ tục nhập khẩu găng tay y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gang-tay-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bot-mi-moi-nhat-2026-2",
    "name": "thủ tục nhập khẩu bột mì",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bot-mi-moi-nhat-2026-2/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "dich-vu-sourcing-agent-trung-quoc",
    "name": "dịch vụ sourcing agent Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-sourcing-agent-trung-quoc/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-tung-xe-may-trung-quoc",
    "name": "thủ tục nhập khẩu phụ tùng xe máy Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-tung-xe-may-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-mo-cong-nghiep-chiu-nhiet",
    "name": "mỡ công nghiệp chịu nhiệt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-mo-cong-nghiep-chiu-nhiet/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-giat-2026",
    "name": "thủ tục nhập khẩu máy giặt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-giat-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-hut-bui-gia-dinh-trung-quoc",
    "name": "thủ tục nhập khẩu máy hút bụi gia đình Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-hut-bui-gia-dinh-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quan-ao-trung-quoc-2026",
    "name": "thủ tục nhập khẩu quần áo Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quan-ao-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tham-trai-san",
    "name": "thủ tục nhập khẩu thảm trải sàn",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tham-trai-san/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-tinh-xach-tay-2026",
    "name": "thủ tục nhập khẩu máy tính xách tay",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-tinh-xach-tay-2026/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-my-pham",
    "name": "thủ tục nhập khẩu mỹ phẩm",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-my-pham/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-gach-men-trung-quoc",
    "name": "thủ tục nhập khẩu gạch men Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gach-men-trung-quoc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quat-dien-gia-dinh-trung-quoc",
    "name": "thủ tục nhập khẩu quạt điện gia đình Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quat-dien-gia-dinh-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-com-dien-trung-quoc",
    "name": "thủ tục nhập khẩu nồi cơm điện Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-com-dien-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tui-xach-trung-quoc-ban-si",
    "name": "thủ tục nhập khẩu túi xách Trung Quốc bán sỉ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tui-xach-trung-quoc-ban-si/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-lo-vi-song-trung-quoc",
    "name": "thủ tục nhập khẩu lò vi sóng Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-lo-vi-song-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-router-wifi-tu-trung-quoc",
    "name": "thủ tục nhập khẩu router WiFi từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-router-wifi-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-dap-dien-trung-quoc",
    "name": "thủ tục nhập khẩu xe đạp điện Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-dap-dien-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vai-voc-tu-trung-quoc",
    "name": "thủ tục nhập khẩu vải vóc từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vai-voc-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-phat-dien",
    "name": "thủ tục nhập khẩu máy phát điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-phat-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-han-cong-nghiep-trung-quoc",
    "name": "thủ tục nhập khẩu máy hàn công nghiệp Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-han-cong-nghiep-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-dien-tu-trung-quoc-2026",
    "name": "thủ tục nhập khẩu thiết bị điện tử Trung Quốc 2026",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-dien-tu-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quan-ao-trung-quoc-ban-si",
    "name": "thủ tục nhập khẩu quần áo Trung Quốc bán sỉ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quan-ao-trung-quoc-ban-si/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-giay-dep-trung-quoc-2026",
    "name": "thủ tục nhập khẩu giày dép Trung Quốc 2026",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-giay-dep-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-tung-o-to-tu-trung-quoc",
    "name": "thủ tục nhập khẩu phụ tùng ô tô từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-tung-o-to-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phan-mem",
    "name": "thủ tục nhập khẩu phần mềm",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phan-mem/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-tinh",
    "name": "thủ tục nhập khẩu máy tính",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-tinh/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-loa-bluetooth-trung-quoc",
    "name": "thủ tục nhập khẩu loa Bluetooth Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-loa-bluetooth-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-binh-nong-lanh-trung-quoc",
    "name": "thủ tục nhập khẩu bình nóng lạnh Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-binh-nong-lanh-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-giay-dep-tu-trung-quoc",
    "name": "thủ tục nhập khẩu giày dép từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-giay-dep-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-man-hinh-led-trung-quoc",
    "name": "thủ tục nhập khẩu màn hình LED Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-man-hinh-led-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tai-nghe-bluetooth-2026",
    "name": "thủ tục nhập khẩu tai nghe Bluetooth",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tai-nghe-bluetooth-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-pin-lithium-trung-quoc",
    "name": "thủ tục nhập khẩu pin lithium Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-pin-lithium-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-det-may-tu-trung-quoc-2026",
    "name": "thủ tục nhập khẩu hàng dệt may từ Trung Quốc 2026",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-det-may-tu-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vanh-lop-o-to-trung-quoc",
    "name": "thủ tục nhập khẩu vành lốp ô tô Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vanh-lop-o-to-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-cap-sac-xe-dien",
    "name": "thủ tục nhập khẩu cáp sạc xe điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-cap-sac-xe-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-lieu-may-mac-trung-quoc",
    "name": "thủ tục nhập khẩu phụ liệu may mặc Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-lieu-may-mac-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nhom-dinh-hinh",
    "name": "thủ tục nhập khẩu nhôm định hình",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nhom-dinh-hinh/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vai-may-mac",
    "name": "Thủ tục nhập khẩu vải may mặc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vai-may-mac/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-sat-thep",
    "name": "thủ tục nhập khẩu sắt thép",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-sat-thep/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tai-nghe-khong-day-trung-quoc",
    "name": "thủ tục nhập khẩu tai nghe không dây Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tai-nghe-khong-day-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-bien-ap-trung-quoc-2026",
    "name": "thủ tục nhập khẩu máy biến áp Trung Quốc 2026",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-bien-ap-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-loc-nuoc-trung-quoc",
    "name": "thủ tục nhập khẩu máy lọc nước Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-loc-nuoc-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tinh-dau-moi-nhat",
    "name": "thủ tục nhập khẩu tinh dầu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tinh-dau-moi-nhat/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-dap-kim-loai",
    "name": "thủ tục nhập khẩu máy dập kim loại",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-dap-kim-loai/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-camera-an-ninh-trung-quoc",
    "name": "thủ tục nhập khẩu camera an ninh Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-camera-an-ninh-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-noi-that-go",
    "name": "thủ tục nhập khẩu đồ nội thất gỗ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-noi-that-go/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-cat-laser",
    "name": "thủ tục nhập khẩu máy cắt laser",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-cat-laser/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-o-to",
    "name": "nhập khẩu ô tô",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-o-to/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuc-an-cho-thu-cung",
    "name": "thức ăn cho thú cưng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuc-an-cho-thu-cung/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-choi-thong-minh",
    "name": "thủ tục nhập khẩu đồ chơi thông minh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-choi-thong-minh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-xet-nghiem-nam-2023",
    "name": "thủ tục nhập khẩu máy xét nghiệm y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-xet-nghiem-nam-2023/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-cua-nhom-kinh-tu-trung-quoc",
    "name": "thủ tục nhập khẩu cửa nhôm kính từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-cua-nhom-kinh-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nuoc-ngot-dong-chai",
    "name": "thủ tục nhập khẩu nước ngọt đóng chai",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nuoc-ngot-dong-chai/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thep-hop-thep-ong",
    "name": "thủ tục nhập khẩu thép hộp thép ống",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thep-hop-thep-ong/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-tung-xe-dap-dien",
    "name": "phụ tùng xe đạp điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-tung-xe-dap-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "dich-vu-khai-thue-hai-quan-gia",
    "name": "dịch vụ khai thuê hải quan trọn gói",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-khai-thue-hai-quan-gia/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-dap-the-thao",
    "name": "thủ tục nhập khẩu xe đạp thể thao",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-dap-the-thao/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-go",
    "name": "Thủ tục nhập khẩu gỗ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-go/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quat-tran-dan-dung-2024",
    "name": "thủ tục nhập khẩu quạt trần",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quat-tran-dan-dung-2024/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quan-ao-bao-ho-y-te",
    "name": "quần áo bảo hộ y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quan-ao-bao-ho-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-chup-x-quang",
    "name": "Thủ tục nhập khẩu máy chụp X-quang",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-chup-x-quang/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-binh-giu-nhiet-2024",
    "name": "nhập khẩu bình giữ nhiệt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-binh-giu-nhiet-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phan-bon",
    "name": "Thủ tục nhập khẩu phân bón",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phan-bon/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-massage-mat",
    "name": "thủ tục nhập khẩu máy massage mắt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-massage-mat/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuoc-bao-ve-thuc-vat",
    "name": "thủ tục nhập khẩu thuốc bảo vệ thực vật",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuoc-bao-ve-thuc-vat/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bim-tre-em",
    "name": "thủ tục nhập khẩu bỉm trẻ em",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bim-tre-em/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-com-dien",
    "name": "thủ tục nhập khẩu nồi cơm điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-com-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-lo-vi-song",
    "name": "thủ tục nhập khẩu lò vi sóng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-lo-vi-song/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-loa-thung-ve-viet-nam",
    "name": "thủ tục nhập khẩu loa thùng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-loa-thung-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-phat-wifi",
    "name": "thủ tục nhập khẩu thiết bị phát wifi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-phat-wifi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hoa-lan-tu-trung-quoc",
    "name": "Thủ tục nhập khẩu hoa lan",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hoa-lan-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-banh-keo",
    "name": "thủ tục nhập khẩu bánh kẹo",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-banh-keo/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dong-trung-ha-thao",
    "name": "đông trùng hạ thảo",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dong-trung-ha-thao/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-den-led-moi-nhat",
    "name": "nhập khẩu đèn LED",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-den-led-moi-nhat/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  }
];

const todayVN = () => new Date().toLocaleDateString('vi-VN');
const isoDay = () => new Date().toISOString().slice(0, 10);

export function newId() {
  return (crypto?.randomUUID && crypto.randomUUID()) || 'k_' + Date.now() + '_' + Math.random().toString(36).slice(2);
}

export function makeSeedItem(s) {
  return {
    id: newId(), slug: s.slug, name: s.name, url: s.url,
    currentRank: 0, prevRank: null, targetRank: s.targetRank,
    clicks: 0, impressions: 0, leads: 0,
    cluster: s.cluster || 'thu-tuc-xnk', isNew: s.isNew || false,
    lastChecked: null, history: [], addedAt: todayVN(), updatedAt: todayVN(),
  };
}

export function getBadge(r) {
  if (!r || r === 0) return { cls: 'badge-new', label: 'Moi/N/A' };
  if (r > 100) return { cls: 'badge-below', label: '>100' };
  if (r <= 3) return { cls: 'badge-top3', label: 'Top 3 (#' + r + ')' };
  if (r <= 10) return { cls: 'badge-top10', label: 'Top 10 (#' + r + ')' };
  if (r <= 20) return { cls: 'badge-top20', label: 'Top 20 (#' + r + ')' };
  return { cls: 'badge-below', label: '#' + r };
}

export function getTrend(c, p) {
  if (!p || !c || c === 0) return '-';
  if (c < p) return 'up+' + (p - c);
  if (c > p) return 'dn-' + (c - p);
  return '=';
}

export function pct(a, b) {
  if (!b || b === 0) return null;
  return ((a / b) * 100).toFixed(1);
}

// Append today's rank to a keyword's history (one point per day).
export function pushHistory(history, rank) {
  const h = Array.isArray(history) ? [...history] : [];
  const day = isoDay();
  if (h.length && h[h.length - 1].date === day) h[h.length - 1].rank = rank;
  else h.push({ date: day, rank });
  return h.slice(-60); // keep last ~60 points
}

// Migrate older localStorage payloads to the current shape.
export function migrate(raw) {
  return raw.map((item) => ({
    url: '', clicks: 0, impressions: 0, leads: 0, cluster: 'cap-cuu-hai-quan',
    isNew: false, slug: '', prevRank: null, lastChecked: null, history: [],
    addedAt: item.createdAt || todayVN(), updatedAt: todayVN(),
    ...item,
    cluster: (item.cluster && CLUSTERS[item.cluster]) ? item.cluster : 'cap-cuu-hai-quan',
    history: Array.isArray(item.history) ? item.history : [],
  }));
}
