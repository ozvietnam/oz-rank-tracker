// Pure helpers shared across the UI. No React, no side effects.
// ADR-0006 (07/12/2026): Doc quyen 100% nguon luc SEO/GEO cho thutucxuatnhapkhau.com (90 tu khoa / 8 cum).

export const TARGET_DOMAIN = 'thutucxuatnhapkhau.com';

export const CLUSTERS = {
  "all": "Tất Cả (90 từ khóa / 8 cụm)",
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
