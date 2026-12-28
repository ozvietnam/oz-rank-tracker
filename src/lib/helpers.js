// Pure helpers shared across the UI. No React, no side effects.
// ADR-0006 + ADR-0007 + OZSource #60 + Legal 2027 Wave 1-3 + 46/2026/QH16 (2026-12-28, v3.9): Doc quyen 100% SEO/GEO cho thutucxuatnhapkhau.com (517 tu khoa / 8 cum).

export const TARGET_DOMAIN = 'thutucxuatnhapkhau.com';

export const CLUSTERS = {
  "all": "Tất Cả (517 từ khóa / 8 cụm)",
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
    "slug": "thu-tuc-nhap-khau-thang-may-moi-nhat-2024",
    "name": "thủ tục nhập khẩu thang máy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thang-may-moi-nhat-2024/",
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
    "slug": "thu-tuc-nhap-khau-my-pham",
    "name": "công bố mỹ phẩm nhập khẩu Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-my-pham/",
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
    "slug": "thu-tuc-nhap-khau-gach-op-lat-ve-viet-nam",
    "name": "thủ tục nhập khẩu gạch ốp lát ceramic",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gach-op-lat-ve-viet-nam/",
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
    "slug": "thu-tuc-nhap-khau-thiet-bi-ve-sinh-2024",
    "name": "thủ tục nhập khẩu thiết bị vệ sinh sứ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-ve-sinh-2024/",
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
    "slug": "thu-tuc-nhap-khau-bot-mi-moi-nhat-2026",
    "name": "thủ tục nhập khẩu bột mì",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bot-mi-moi-nhat-2026/",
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
    "slug": "thu-tuc-nhap-khau-may-phat-dien-trung-quoc",
    "name": "thủ tục nhập khẩu máy phát điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-phat-dien-trung-quoc/",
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
    "slug": "thu-tuc-nhap-khau-giay-dep-trung-quoc-2026",
    "name": "thủ tục nhập khẩu giày dép từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-giay-dep-trung-quoc-2026/",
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
    "slug": "thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc",
    "name": "thủ tục nhập khẩu pin lithium Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc/",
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
    "slug": "thu-tuc-nhap-khau-noi-com-dien-trung-quoc",
    "name": "thủ tục nhập khẩu nồi cơm điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-com-dien-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-lo-vi-song-trung-quoc",
    "name": "thủ tục nhập khẩu lò vi sóng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-lo-vi-song-trung-quoc/",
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
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-y-te-2026",
    "name": "thủ tục nhập khẩu thiết bị y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-y-te-2026/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "nhap-khau-may-in-uv-phang-tm-f2513",
    "name": "nhập khẩu máy in UV phẳng",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-may-in-uv-phang-tm-f2513/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-moc-da-qua-su-dung-2026",
    "name": "thủ tục nhập khẩu máy móc đã qua sử dụng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-moc-da-qua-su-dung-2026/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "nhap-khau-mat-na-chong-doc-quan-su",
    "name": "mặt nạ chống độc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-mat-na-chong-doc-quan-su/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "nhap-khau-do-thu-cong-my-nghe-an-do-2026",
    "name": "nhập khẩu đồ thủ công mỹ nghệ từ Ấn Độ",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-do-thu-cong-my-nghe-an-do-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-hoa",
    "name": "thủ tục nhập khẩu hàng hóa",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-hoa/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-khau-gay-cao-su-dac",
    "name": "gậy cao su đặc",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-gay-cao-su-dac/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-vo-thong",
    "name": "thủ tục nhập khẩu vỏ thông",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-vo-thong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc",
    "name": "thủ tục nhập khẩu pin lithium",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-pin-lithium-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phe-lieu",
    "name": "Nhập khẩu phế liệu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phe-lieu/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-to-may-phat-dien",
    "name": "Thủ tục nhập khẩu tổ máy phát điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-to-may-phat-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-micro-khong-day",
    "name": "Thủ tục nhập khẩu micro không dây",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-micro-khong-day/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-hoa-tu-my",
    "name": "Thủ tục nhập khẩu hàng hóa từ Mỹ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-hoa-tu-my/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-bom-nuoc-2024",
    "name": "thủ tục nhập khẩu máy bơm nước",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-bom-nuoc-2024/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quat-dien",
    "name": "thủ tục nhập khẩu quạt điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quat-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-lam-mat-khong-khi",
    "name": "Thủ tục nhập khẩu máy làm mát không khí",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-lam-mat-khong-khi/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-muc-in-chi-tiet-nhat",
    "name": "thủ tục nhập khẩu mực in",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-muc-in-chi-tiet-nhat/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thep-ve-viet-nam",
    "name": "nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thep-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-am-thanh",
    "name": "Thủ tục nhập khẩu thiết bị âm thanh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-am-thanh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thanh-dinh-hinh",
    "name": "thanh định hình",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thanh-dinh-hinh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-dieu-hoa-di-dong",
    "name": "máy điều hòa di động",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-dieu-hoa-di-dong/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quat-cong-nghiep",
    "name": "thủ tục nhập khẩu quạt công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quat-cong-nghiep/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-camera-thiet-bi-giam-sat",
    "name": "thủ tục nhập khẩu camera",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-camera-thiet-bi-giam-sat/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-xay-sinh-to-nam-2024",
    "name": "thủ tục nhập khẩu máy xay sinh tố",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-xay-sinh-to-nam-2024/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-thuy-san-dong-lanh",
    "name": "nhập khẩu hàng thủy sản đông lạnh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-thuy-san-dong-lanh/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bia",
    "name": "thủ tục nhập khẩu bia",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bia/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-trai-cay-tuoi-ve-viet-nam",
    "name": "trái cây",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-trai-cay-tuoi-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-gach-op-lat-ve-viet-nam",
    "name": "nhập khẩu gạch ốp lát",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gach-op-lat-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuoc-y-te",
    "name": "thủ tục nhập khẩu thuốc y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuoc-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-linh-kien-may-tinh",
    "name": "Thủ tục nhập khẩu linh kiện máy tính",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-linh-kien-may-tinh/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-loc-nuoc-trung-quoc",
    "name": "thủ tục nhập khẩu máy lọc nước",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-loc-nuoc-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hang-hoa-tu-trung-quoc-ve-viet-nam",
    "name": "thủ tục nhập khẩu hàng hóa từ Trung Quốc về Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hang-hoa-tu-trung-quoc-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-moc-moi",
    "name": "Thủ tục nhập khẩu máy móc mới",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-moc-moi/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tu-lanh",
    "name": "thủ tục nhập khẩu tủ lạnh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tu-lanh/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-kinh-xay-dung-ve-viet-nam",
    "name": "Thủ tục nhập khẩu kính xây dựng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-kinh-xay-dung-ve-viet-nam/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-tao-oxy-2023",
    "name": "máy tạo oxy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-tao-oxy-2023/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-nen-khi",
    "name": "thủ tục nhập khẩu máy nén khí",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-nen-khi/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-bien-ap-trung-quoc-2026",
    "name": "thủ tục nhập khẩu máy biến áp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-bien-ap-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-ruou",
    "name": "Thủ tục nhập khẩu rượu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ruou/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-man-hinh-may-tinh",
    "name": "thủ tục nhập khẩu màn hình máy tính",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-man-hinh-may-tinh/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-hut-bui-cam-tay",
    "name": "thủ tục nhập khẩu máy hút bụi cầm tay",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-hut-bui-cam-tay/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-giay-ve-sinh",
    "name": "giấy vệ sinh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-giay-ve-sinh/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-day-cap-thep-moi-nhat",
    "name": "nhập khẩu dây cáp thép",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-day-cap-thep-moi-nhat/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-noi-soi-tai-mui-hong",
    "name": "máy nội soi tai mũi họng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-noi-soi-tai-mui-hong/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-mieng-dan-cuong-luc-chi-t",
    "name": "miếng dán cường lực",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-mieng-dan-cuong-luc-chi-t/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-den-nang-luong-mat-troi",
    "name": "Thủ tục nhập khẩu đèn năng lượng mặt trời",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-den-nang-luong-mat-troi/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-moc-nhi-kho-nhu-the-nao",
    "name": "mộc nhĩ khô",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-moc-nhi-kho-nhu-the-nao/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-ban-la-dien",
    "name": "nhập khẩu bàn là điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ban-la-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-rua-bat-moi-nhat",
    "name": "máy rửa bát",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-rua-bat-moi-nhat/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-gia-dung-ve-viet-nam-n",
    "name": "thủ tục nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-gia-dung-ve-viet-nam-n/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-chien-khong-dau",
    "name": "nhập khẩu nồi chiên không dầu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-chien-khong-dau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nhuy-hoa-nghe-tay",
    "name": "Thủ tục nhập khẩu nhụy hoa nghệ tây",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nhuy-hoa-nghe-tay/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-uon-toc-moi-nhat-2024",
    "name": "thủ tục nhập khẩu máy uốn tóc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-uon-toc-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-gang-tay-y-te",
    "name": "găng tay y tế",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-gang-tay-y-te/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thuc-an-chan-nuoi",
    "name": "thủ tục nhập khẩu thức ăn chăn nuôi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuc-an-chan-nuoi/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-lam-lanh-nuoc-chiller",
    "name": "máy làm lạnh nước",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-lam-lanh-nuoc-chiller/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-may-chi-tiet-nhat",
    "name": "thủ tục nhập khẩu xe máy",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-may-chi-tiet-nhat/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hu-dung-tro-cot-2024",
    "name": "hũ đựng tro cốt",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hu-dung-tro-cot-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nguyen-lieu-thuc-an",
    "name": "nguyên liệu thức ăn",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nguyen-lieu-thuc-an/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dong-day-dong",
    "name": "thủ tục nhập khẩu đồng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dong-day-dong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-la-tre-kho-2024",
    "name": "lá tre khô",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-la-tre-kho-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-quat-tich-dien-nang-luong-mat-troi",
    "name": "thủ tục nhập khẩu quạt tích điện năng lượng mặt trời",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-quat-tich-dien-nang-luong-mat-troi/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-my-pham",
    "name": "thủ tục xuất khẩu mỹ phẩm",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-my-pham/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-dap-dien-trung-quoc",
    "name": "xe đạp điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-dap-dien-trung-quoc/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-ban-bida",
    "name": "bàn bida",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ban-bida/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nuoc-rua-tay",
    "name": "nhập khẩu nước rửa tay",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nuoc-rua-tay/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-chan-ga-dong-lanh",
    "name": "thủ tục nhập khẩu chân gà",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-chan-ga-dong-lanh/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-day-cap-dien",
    "name": "thủ tục nhập khẩu dây cáp điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-day-cap-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-chai-thuy-tinh",
    "name": "thủ tục nhập khẩu chai thủy tinh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-chai-thuy-tinh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-tinh-phoi-giong-vat-nuoi",
    "name": "nhập khẩu tinh phôi giống vật nuôi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-tinh-phoi-giong-vat-nuoi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-lo-nuong-dien-2024",
    "name": "nhập khẩu lò nướng điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-lo-nuong-dien-2024/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bang-tai-chi-tiet",
    "name": "thủ tục nhập khẩu băng tải",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bang-tai-chi-tiet/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-huong-lieu-thuc-pham",
    "name": "hương liệu thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-huong-lieu-thuc-pham/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-uong-moi-nhat-nam-2024",
    "name": "nhập khẩu đồ uống",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-uong-moi-nhat-nam-2024/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-da-thach-anh",
    "name": "Thủ tục xuất khẩu đá thạch anh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-da-thach-anh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-camera-hanh-trinh-dashcam",
    "name": "Thủ tục nhập khẩu camera hành trình Dashcam JC400P sử dụng cho ô tô",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-camera-hanh-trinh-dashcam/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-do-duong-huyet",
    "name": "máy đo đường huyết",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-do-duong-huyet/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bong-den-uv-2024",
    "name": "thủ tục nhập khẩu bóng đèn UV",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bong-den-uv-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dau-goi-dau",
    "name": "nhập khẩu dầu gội đầu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dau-goi-dau/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-cau-truot-tre-em",
    "name": "nhập khẩu cầu trượt trẻ em",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-cau-truot-tre-em/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xop-dan-tuong",
    "name": "nhập khẩu xốp dán tường",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xop-dan-tuong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-kem-chong-nang-moi-nhat",
    "name": "Kem chống nắng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-kem-chong-nang-moi-nhat/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-lop-xe-o-to-2024",
    "name": "nhập khẩu lốp xe ô tô",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-lop-xe-o-to-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-am-sieu-toc-moi-nhat",
    "name": "ấm siêu tốc",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-am-sieu-toc-moi-nhat/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-cay-canh-moi-nhat",
    "name": "thủ tục nhập khẩu cây cảnh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-cay-canh-moi-nhat/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dong-co-xe-dap-dien",
    "name": "Thủ tục nhập khẩu động cơ xe đạp",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dong-co-xe-dap-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-lam-banh-dong-xu",
    "name": "máy làm bánh đồng xu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-lam-banh-dong-xu/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-robot-hut-bui",
    "name": "thủ tục nhập khẩu robot hút bụi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-robot-hut-bui/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-nuoc-rua-bat-2024",
    "name": "nhập khẩu nước rửa bát",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-nuoc-rua-bat-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-phu-tung-o-to-tu-trung-quoc",
    "name": "phụ tùng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-phu-tung-o-to-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-noi-lau-dien",
    "name": "nhập khẩu nồi lẩu điện",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-noi-lau-dien/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bong-bay-tu-trung-quoc",
    "name": "thủ tục nhập khẩu bóng bay",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bong-bay-tu-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-rua-xe",
    "name": "thủ tục nhập khẩu máy rửa xe",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-rua-xe/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dong-ho-thong-minh",
    "name": "nhập khẩu đồng hồ thông minh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dong-ho-thong-minh/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-dap-tre-em",
    "name": "thủ tục nhập khẩu xe đạp trẻ em",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-dap-tre-em/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-hoa-chat",
    "name": "thủ tục nhập khẩu hóa chất",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-hoa-chat/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-dap-dua-moi-nhat",
    "name": "nhập khẩu xe đạp đua",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-dap-dua-moi-nhat/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-man-hinh-tuong-tac-cam-ung-ban-hang",
    "name": "Thủ tục nhập khẩu màn hình tương tác",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-man-hinh-tuong-tac-cam-ung-ban-hang/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-mu-bao-hiem-xe-dap-tre-em",
    "name": "nhập khẩu mũ bảo hiểm xe đạp trẻ em",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-mu-bao-hiem-xe-dap-tre-em/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dien-thoai-moi-nhat-2024",
    "name": "thủ tục nhập khẩu điện thoại",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dien-thoai-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-can-dien-tu",
    "name": "nhập khẩu cân điện tử",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-can-dien-tu/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-ban-vit-cam-tay",
    "name": "thủ tục nhập khẩu máy bắn vít",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-ban-vit-cam-tay/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-do-choi-tre-em-trung-quoc-2026",
    "name": "nhập khẩu đồ chơi trẻ em",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-do-choi-tre-em-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-son-tuong-dang-nhu-tuong",
    "name": "thủ tục nhập khẩu sơn tường",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-son-tuong-dang-nhu-tuong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-phun-khu-khuan",
    "name": "thủ tục nhập khẩu máy phun khử khuẩn",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-phun-khu-khuan/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-day-cap-noi-dai-obd2",
    "name": "thủ tục nhập khẩu dây cáp nối dài OBD2",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-day-cap-noi-dai-obd2/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-hang-hoa",
    "name": "thủ tục xuất khẩu hàng hóa ra nước ngoài",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-hang-hoa/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-xe-nang-tay-2024",
    "name": "xe nâng tay",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-xe-nang-tay-2024/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-ke-sat-de-do",
    "name": "Thủ tục nhập khẩu kệ sắt để đồ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ke-sat-de-do/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-rung-lac-mat-ong",
    "name": "thủ tục nhập khẩu máy rung lắc mật ong",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-rung-lac-mat-ong/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-gao-tai-viet-nam",
    "name": "Thủ tục xuất khẩu gạo",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-gao-tai-viet-nam/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-da-trang-marble",
    "name": "xuất khẩu đá trắng marble",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-da-trang-marble/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-chuoi-2024",
    "name": "xuất khẩu chuối",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-chuoi-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-ghe-massage-nam-2024",
    "name": "thủ tục nhập khẩu ghế massage",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-ghe-massage-nam-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-khau-nguyen-vat-lieu-de-san-xuat-hang-xuat-khau",
    "name": "Nhập khẩu nguyên vật liệu để sản xuất hàng xuất khẩu",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-nguyen-vat-lieu-de-san-xuat-hang-xuat-khau/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-than-cui",
    "name": "thủ tục xuất khẩu than củi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-than-cui/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-banh-keo",
    "name": "thủ tục xuất khẩu bánh kẹo",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-banh-keo/",
    "targetRank": 5,
    "cluster": "hoa-chat-son-keo",
    "isNew": false
  },
  {
    "slug": "nhap-khau-hang-ca-nhan-phi-mau-dich",
    "name": "nhập khẩu hàng cá nhân",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-hang-ca-nhan-phi-mau-dich/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-hat-dieu",
    "name": "Thủ tục xuất khẩu hạt điều",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-hat-dieu/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-khau-son-mong-tay-mong-chan",
    "name": "nhập khẩu sơn móng tay",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-son-mong-tay-mong-chan/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-nong-san-2024",
    "name": "xuất khẩu Nông sản",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-nong-san-2024/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-binh-thuy-tinh-2024",
    "name": "bình thủy tinh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-binh-thuy-tinh-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-da-voi",
    "name": "Thủ tục xuất khẩu đá vôi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-da-voi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-mat-na-duong-da-moi-nhat-2024",
    "name": "mặt nạ dưỡng da",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-mat-na-duong-da-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-thiet-bi-ve-sinh-2024",
    "name": "thiết bị vệ sinh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thiet-bi-ve-sinh-2024/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-phe-lieu-dong",
    "name": "xuất khẩu phế liệu đồng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-phe-lieu-dong/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-may-in-moi-nhat",
    "name": "thủ tục nhập khẩu máy in",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-may-in-moi-nhat/",
    "targetRank": 5,
    "cluster": "may-moc-day-chuyen",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-dung-cu-the-thao",
    "name": "dụng cụ thể thao",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-dung-cu-the-thao/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-khau-hang-hoa-la-gi",
    "name": "nhập khẩu hàng hóa",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-hang-hoa-la-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-son-moi-moi-nhat-2024",
    "name": "nhập khẩu son môi",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-son-moi-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-khau-vai-thieu",
    "name": "xuất khẩu vải thiều",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-khau-vai-thieu/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bat-dia-su-nhua-moi-nhat-2024",
    "name": "bát đĩa sứ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bat-dia-su-nhua-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-nhap-khau-bep-tu-2024",
    "name": "nhập khẩu bếp từ",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-bep-tu-2024/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "dich-vu-xuat-nhap-khau-tron-goi-oz-viet-nam-2026",
    "name": "dịch vụ xuất nhập khẩu trọn gói",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-xuat-nhap-khau-tron-goi-oz-viet-nam-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thue-tieu-thu-dac-biet-hang-nhap-khau",
    "name": "thuế tiêu thụ đặc biệt hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thue-tieu-thu-dac-biet-hang-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "kiem-tra-sau-thong-quan-la-gi",
    "name": "kiểm tra sau thông quan là gì",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-sau-thong-quan-la-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-uy-thac-nhap-khau-oz",
    "name": "dịch vụ ủy thác nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-uy-thac-nhap-khau-oz/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thue-agent-mua-hang-taobao",
    "name": "thuê agent mua hàng taobao",
    "url": "https://thutucxuatnhapkhau.com/thue-agent-mua-hang-taobao/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "van-chuyen-fcl-trung-quoc-viet-nam",
    "name": "vận chuyển fcl Trung Quốc Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-fcl-trung-quoc-viet-nam/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-hang-tu-quang-chau-ve-ha-noi",
    "name": "vận chuyển hàng từ quảng châu về hà nội",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-hang-tu-quang-chau-ve-ha-noi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-hang-trung-quoc-ve-viet-nam-2026",
    "name": "vận chuyển hàng Trung Quốc về Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-hang-trung-quoc-ve-viet-nam-2026/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-lcl-tu-trung-quoc",
    "name": "vận chuyển lcl từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-lcl-tu-trung-quoc/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thue-forwarder-van-chuyen-trung-quoc",
    "name": "thuê forwarder vận chuyển Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/thue-forwarder-van-chuyen-trung-quoc/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-fulfillment-shopee-lazada",
    "name": "dịch vụ fulfillment shopee lazada",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-fulfillment-shopee-lazada/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-pick-and-pack-ha-noi",
    "name": "dịch vụ pick and pack hà nội",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-pick-and-pack-ha-noi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-kho-3pl-tai-tphcm",
    "name": "dịch vụ kho 3pl tại tphcm",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-kho-3pl-tai-tphcm/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tron-goi",
    "name": "dịch vụ hải quan trọn gói",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tron-goi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-thong-quan-tron-goi-tai-ha-noi",
    "name": "dịch vụ thông quan trọn gói tại Hà Nội",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-thong-quan-tron-goi-tai-ha-noi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi",
    "name": "ủy thác nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "khai-bao-hai-quan-la-gi",
    "name": "khai báo hải quan là gì",
    "url": "https://thutucxuatnhapkhau.com/khai-bao-hai-quan-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-la-gi",
    "name": "vận chuyển là gì",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-khai-thue-hai-quan",
    "name": "dịch vụ khai thuê hải quan",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-khai-thue-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-cong-bo-thuc-pham-chuc-nang",
    "name": "Dịch vụ công bố thực phẩm chức năng",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-bo-thuc-pham-chuc-nang/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "dich-vu-cong-bo-thuc-pham-tron-goi",
    "name": "Dịch vụ công bố thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-bo-thuc-pham-tron-goi/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "van-chuyen-hang-hoa-tu-nuoc-ngoai-ve-viet-nam",
    "name": "Vận chuyển hàng hóa từ nước ngoài về Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-hang-hoa-tu-nuoc-ngoai-ve-viet-nam/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-gom-hang-le-lcl-chuyen-hang-nguyen-container",
    "name": "dịch vụ gom hàng lẻ",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-gom-hang-le-lcl-chuyen-hang-nguyen-container/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tai-cat-lai",
    "name": "Dịch vụ Hải quan tại Cát Lái",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tai-cat-lai/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-uy-thac-xuat-nhap-khau",
    "name": "dịch vụ ủy thác xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-uy-thac-xuat-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-duong-bien-tu-trung-quoc-ve-viet-nam",
    "name": "vận chuyển đường biển từ Trung Quốc về Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-duong-bien-tu-trung-quoc-ve-viet-nam/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-xin-giay-phep-xuat-nhap-khau",
    "name": "Dịch vụ xin giấy phép Xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-xin-giay-phep-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tai-noi-bai",
    "name": "dịch vụ hải quan tại nội bài",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tai-noi-bai/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tp-hcm",
    "name": "Dịch vụ hải quan TP HCM",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tp-hcm/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi",
    "name": "ủy thác nhập khẩu Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-uy-thac-nhap-khau-trung-quoc-tron-goi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chat-luong-hang-nhap-khau",
    "name": "kiểm tra chất lượng",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chat-luong-hang-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-chuyen-phat-nhanh-hang-hoa-di-trung-quoc",
    "name": "Dịch vụ chuyển phát nhanh hàng hóa đi Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-chuyen-phat-nhanh-hang-hoa-di-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-hai-phong",
    "name": "dịch vụ hải quan hải phòng",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-hai-phong/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tai-binh-duong",
    "name": "Dịch vụ hải quan tại Bình Dương",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tai-binh-duong/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-khai-bao-hai-quan-hang-hoa-chat",
    "name": "dịch vụ khai báo hải quan hàng hóa chất",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-khai-bao-hai-quan-hang-hoa-chat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-cong-bo-san-pham",
    "name": "Dịch vụ công bố sản phẩm",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-bo-san-pham/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "van-chuyen-container-bang-duong-bien",
    "name": "Vận chuyển container bằng đường biển",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-container-bang-duong-bien/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "khai-bao-hai-quan-dien-tu",
    "name": "khai báo hải quan điện tử",
    "url": "https://thutucxuatnhapkhau.com/khai-bao-hai-quan-dien-tu/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "kiem-tra-chat-luong-do-choi-lego-nhap-khau",
    "name": "đồ chơi lego",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-chat-luong-do-choi-lego-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thue-nhap-khau-uu-dai-la-gicac-van-de-lien-quan-den-thue-nk",
    "name": "thuế nhập khẩu ưu đãi",
    "url": "https://thutucxuatnhapkhau.com/thue-nhap-khau-uu-dai-la-gicac-van-de-lien-quan-den-thue-nk/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "uy-thac-xuat-nhap-khau",
    "name": "Ủy thác xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/uy-thac-xuat-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-cong-bo-thuc-pham-bao-ve-suc-khoe-san-xuat-trong-nuoc",
    "name": "Dịch vụ công bố thực phẩm bảo vệ sức khỏe sản xuất trong nước",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-bo-thuc-pham-bao-ve-suc-khoe-san-xuat-trong-nuoc/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "dich-vu-van-tai-duong-bien",
    "name": "dịch vụ vận tải đường biển",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-van-tai-duong-bien/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-dang-ky-luu-hanh-thuc-pham-chuc-nang",
    "name": "Dịch vụ đăng ký lưu hành thực phẩm chức năng",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-dang-ky-luu-hanh-thuc-pham-chuc-nang/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-tai-san-bay-cat-bi",
    "name": "Dịch vụ Hải quan tại sân bay Cát Bi",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-tai-san-bay-cat-bi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-tai-da-phuong-thuc",
    "name": "vận tải đa phương thức",
    "url": "https://thutucxuatnhapkhau.com/van-tai-da-phuong-thuc/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-chuyen-hang-di-dai-loan",
    "name": "vận chuyển hàng đi đài loan",
    "url": "https://thutucxuatnhapkhau.com/van-chuyen-hang-di-dai-loan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-hai-quan-danh-cho-nguoi-moi-bat-dau-kinh-doanh",
    "name": "dịch vụ hải quan dành cho người mới bắt đầu kinh doanh",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-hai-quan-danh-cho-nguoi-moi-bat-dau-kinh-doanh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-gom-container-uy-thac-uu-va-nhuoc-cua-loai-hinh-nay",
    "name": "dịch vụ gom container ủy thác",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-gom-container-uy-thac-uu-va-nhuoc-cua-loai-hinh-nay/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dich-vu-cong-truc-tuyen-la-gi",
    "name": "Dịch vụ công trực tuyến là gì",
    "url": "https://thutucxuatnhapkhau.com/dich-vu-cong-truc-tuyen-la-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thue-chong-ban-pha-gia-moi-nhat-2024",
    "name": "Quy định thuế chống bán phá giá",
    "url": "https://thutucxuatnhapkhau.com/thue-chong-ban-pha-gia-moi-nhat-2024/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "van-tai-duong-bien",
    "name": "Vận tải đường biển",
    "url": "https://thutucxuatnhapkhau.com/van-tai-duong-bien/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thue-nhap-khau",
    "name": "thuế nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thue-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "co-form-e-3-ben-nhung-luu-y-quan-trong",
    "name": "CO Form E 3 bên",
    "url": "https://thutucxuatnhapkhau.com/co-form-e-3-ben-nhung-luu-y-quan-trong/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "di-thue-nop-thua-hai-quan",
    "name": "di thuế nộp thừa",
    "url": "https://thutucxuatnhapkhau.com/di-thue-nop-thua-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "danh-muc-hang-hoa-xuat-nhap-khau-phai-kiem-tra-chat-luong-thuoc-bo-khoa-hoc-cong-nghe",
    "name": "Phải kiểm tra chất lượng",
    "url": "https://thutucxuatnhapkhau.com/danh-muc-hang-hoa-xuat-nhap-khau-phai-kiem-tra-chat-luong-thuoc-bo-khoa-hoc-cong-nghe/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "ma-chi-cuc-hai-quan",
    "name": "chi cục hải quan",
    "url": "https://thutucxuatnhapkhau.com/ma-chi-cuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "to-khai-hai-quan-dien-tu-vnaccs-huong-dan",
    "name": "tờ khai hải quan điện tử VNACCS hướng dẫn",
    "url": "https://thutucxuatnhapkhau.com/to-khai-hai-quan-dien-tu-vnaccs-huong-dan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "an-dinh-thue-hai-quan-xu-ly-the-nao",
    "name": "ấn định thuế hải quan xử lý thế nào",
    "url": "https://thutucxuatnhapkhau.com/an-dinh-thue-hai-quan-xu-ly-the-nao/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "ma-loai-hinh-xuat-nhap-khau",
    "name": "mã loại hình xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/ma-loai-hinh-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "huong-dan-cho-nguoi-moi-lam-dich-vu-hai-quan",
    "name": "Hướng dẫn cho người mới làm dịch vụ hải quan",
    "url": "https://thutucxuatnhapkhau.com/huong-dan-cho-nguoi-moi-lam-dich-vu-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "mau-to-khai-hai-quan-moi-nhat",
    "name": "Mẫu Tờ khai hải quan mới nhất",
    "url": "https://thutucxuatnhapkhau.com/mau-to-khai-hai-quan-moi-nhat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nghi-dinh-128-2020-nd-cp-vi-pham-hanh-chinh-hai-quan",
    "name": "Nghị định 128/2020/NĐ-CP vi phạm hành chính hải quan",
    "url": "https://thutucxuatnhapkhau.com/nghi-dinh-128-2020-nd-cp-vi-pham-hanh-chinh-hai-quan/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "so-do-quy-trinh-thu-tuc-hai-quan",
    "name": "sơ đồ quy trình thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/so-do-quy-trinh-thu-tuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-voi-hang-hoa-dua-vao-dua-ra-kho-ngoai-quan",
    "name": "Thủ tục hải quan với hàng hoá đưa vào đưa ra kho ngoại quan",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-voi-hang-hoa-dua-vao-dua-ra-kho-ngoai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "vai-tro-cua-van-tai-trong-logistics",
    "name": "Vai trò của vận tải trong Logistics",
    "url": "https://thutucxuatnhapkhau.com/vai-tro-cua-van-tai-trong-logistics/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "khai-hai-quan-trong-doanh-nghiep-tu-nhan",
    "name": "khai hải quan trong doanh nghiệp tư nhân",
    "url": "https://thutucxuatnhapkhau.com/khai-hai-quan-trong-doanh-nghiep-tu-nhan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "bao-hiem-hang-hoa-xuat-nhap-khau",
    "name": "bảo hiểm hàng hóa xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/bao-hiem-hang-hoa-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "sourcing-nguon-hang-trung-quoc-2026",
    "name": "sourcing Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/sourcing-nguon-hang-trung-quoc-2026/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan",
    "name": "Thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "logistics-3pl-viet-nam-2026",
    "name": "3pl Việt Nam",
    "url": "https://thutucxuatnhapkhau.com/logistics-3pl-viet-nam-2026/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thoi-han-nop-to-khai-hai-quan",
    "name": "tờ khai hải quan",
    "url": "https://thutucxuatnhapkhau.com/thoi-han-nop-to-khai-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "top-10-cong-ty-xuat-nhap-khau-lon-tai-viet-nam",
    "name": "công ty xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/top-10-cong-ty-xuat-nhap-khau-lon-tai-viet-nam/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "quan-ly-thue-doi-voi-hang-xuat-nhap-khau",
    "name": "quản lý thuế đối với hàng xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/quan-ly-thue-doi-voi-hang-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-qua-canh",
    "name": "Thủ tục hải quan quá cảnh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-qua-canh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-huy-to-khai-hai-quan-moi-nhat",
    "name": "hủy tờ khai hải quan",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-huy-to-khai-hai-quan-moi-nhat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "xac-dinh-truoc-ma-so-xuat-xu-va-tri-gia-hai-quan",
    "name": "xác định trước mã số",
    "url": "https://thutucxuatnhapkhau.com/xac-dinh-truoc-ma-so-xuat-xu-va-tri-gia-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-dang-ky-doanh-nghiep-xuat-nhap-khau-gom-nhung-gi",
    "name": "Thủ tục đăng ký doanh nghiệp xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-dang-ky-doanh-nghiep-xuat-nhap-khau-gom-nhung-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "so-sanh-nhap-chinh-ngach-va-tieu-ngach",
    "name": "nhập chính ngạch và tiểu ngạch",
    "url": "https://thutucxuatnhapkhau.com/so-sanh-nhap-chinh-ngach-va-tieu-ngach/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cac-chi-tieu-tren-to-khai-nhap-khau",
    "name": "Các chỉ tiêu trên tờ khai nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/cac-chi-tieu-tren-to-khai-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "top-10-truong-dai-hoc-dao-xuat-nhap-khau",
    "name": "trường đại học đào tạo xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/top-10-truong-dai-hoc-dao-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nganh-xuat-nhap-khau-la-gi-chi-tiet-trong-1-bai-viet",
    "name": "ngành xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/nganh-xuat-nhap-khau-la-gi-chi-tiet-trong-1-bai-viet/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "phan-loai-container-quy-trinh-gui-hang-lcl",
    "name": "loại container",
    "url": "https://thutucxuatnhapkhau.com/phan-loai-container-quy-trinh-gui-hang-lcl/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "van-ban-luat-hai-quan-viet-nam",
    "name": "văn bản Luật hải quan",
    "url": "https://thutucxuatnhapkhau.com/van-ban-luat-hai-quan-viet-nam/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "thanh-ly-to-khai-hai-quan",
    "name": "thanh lý tờ khai hải quan",
    "url": "https://thutucxuatnhapkhau.com/thanh-ly-to-khai-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "mau-giay-uy-quyen-lam-thu-tuc-hai-quan",
    "name": "mẫu giấy ủy quyền làm thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/mau-giay-uy-quyen-lam-thu-tuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "ho-so-hai-quan-doi-voi-hang-nhap-khau",
    "name": "hồ sơ hải quan đối với hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/ho-so-hai-quan-doi-voi-hang-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-dien-tu-la-gi",
    "name": "thủ tục hải quan điện tử",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-dien-tu-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "huong-dan-dang-ky-khai-hai-quan-dien-tu",
    "name": "đăng ký khai hải quan điện tử",
    "url": "https://thutucxuatnhapkhau.com/huong-dan-dang-ky-khai-hai-quan-dien-tu/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dai-ly-hai-quan",
    "name": "đại lý hải quan",
    "url": "https://thutucxuatnhapkhau.com/dai-ly-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cac-chi-tieu-tren-to-khai-xuat-khau",
    "name": "Các chỉ tiêu trên tờ khai xuất khẩu",
    "url": "https://thutucxuatnhapkhau.com/cac-chi-tieu-tren-to-khai-xuat-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dia-diem-lam-thu-tuc-hai-quan-moi-cap-nhat",
    "name": "địa điểm làm thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/dia-diem-lam-thu-tuc-hai-quan-moi-cap-nhat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nguyen-tac-thu-tuc-hai-quan-trong-nam-2024",
    "name": "nguyên tắc thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/nguyen-tac-thu-tuc-hai-quan-trong-nam-2024/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-mien-thue-xuat-nhap-khau",
    "name": "thủ tục miễn thuế xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-mien-thue-xuat-nhap-khau/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "chinh-ngach-la-gi",
    "name": "chính ngạch",
    "url": "https://thutucxuatnhapkhau.com/chinh-ngach-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "bang-bao-gia-dich-vu-khai-thue-hai-quan",
    "name": "Bảng báo giá dịch vụ khai thuê hải quan",
    "url": "https://thutucxuatnhapkhau.com/bang-bao-gia-dich-vu-khai-thue-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cach-lua-chon-dich-vu-hai-quan",
    "name": "Cách lựa chọn dịch vụ hải quan",
    "url": "https://thutucxuatnhapkhau.com/cach-lua-chon-dich-vu-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dai-ly-lam-thu-tuc-hai-quan",
    "name": "làm thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/dai-ly-lam-thu-tuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "top-15-dich-vu-dai-ly-hai-quan",
    "name": "Top 15 dịch vụ đại lý Hải quan",
    "url": "https://thutucxuatnhapkhau.com/top-15-dich-vu-dai-ly-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-voi-hang-chuyen-phat-nhanh",
    "name": "thủ tục hải quan với hàng chuyển phát nhanh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-voi-hang-chuyen-phat-nhanh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "chi-phi-nhap-khau-1-container-40-feet",
    "name": "chi phí nhập khẩu 1 container 40 feet",
    "url": "https://thutucxuatnhapkhau.com/chi-phi-nhap-khau-1-container-40-feet/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-tieng-anh-la-gi",
    "name": "thủ tục hải quan tiếng anh",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-tieng-anh-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-nhap-khau-hang-phi-mau-dich",
    "name": "Thủ tục xuất nhập khẩu hàng phi mậu dịch",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-nhap-khau-hang-phi-mau-dich/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhung-dieu-can-biet-ve-tri-gia-hai-quan-trong-xuat-nhap-khau",
    "name": "trị giá hải quan",
    "url": "https://thutucxuatnhapkhau.com/nhung-dieu-can-biet-ve-tri-gia-hai-quan-trong-xuat-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "hai-quan-la-gi",
    "name": "Hải quan là gì",
    "url": "https://thutucxuatnhapkhau.com/hai-quan-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "ho-so-hai-quan-nhap-khau-hang-hoa-trong-cong-ty-co-phan",
    "name": "Hồ sơ hải quan nhập khẩu hàng hóa trong công ty cổ phần",
    "url": "https://thutucxuatnhapkhau.com/ho-so-hai-quan-nhap-khau-hang-hoa-trong-cong-ty-co-phan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhung-dieu-can-biet-ve-van-tai-container",
    "name": "vận tải container",
    "url": "https://thutucxuatnhapkhau.com/nhung-dieu-can-biet-ve-van-tai-container/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cac-truong-hop-khong-phai-mo-to-khai-hai-quan",
    "name": "Các trường hợp không phải mở tờ khai Hải quan",
    "url": "https://thutucxuatnhapkhau.com/cac-truong-hop-khong-phai-mo-to-khai-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhan-vien-xuat-nhap-khau",
    "name": "Nhân viên xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/nhan-vien-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "can-can-xuat-nhap-khau-la-gi-vai-tro",
    "name": "cán cân xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/can-can-xuat-nhap-khau-la-gi-vai-tro/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-xuat-khau-hang-gia-cong-la-gi-quy-trinh",
    "name": "thủ tục hải quan xuất khẩu hàng gia công",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-xuat-khau-hang-gia-cong-la-gi-quy-trinh/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "be-luong-to-khai-la-gi-nhung-dieu-can-biet",
    "name": "bẻ luồng tờ khai",
    "url": "https://thutucxuatnhapkhau.com/be-luong-to-khai-la-gi-nhung-dieu-can-biet/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "le-phi-thu-tuc-hai-quan",
    "name": "lệ phí thủ tục hải quan",
    "url": "https://thutucxuatnhapkhau.com/le-phi-thu-tuc-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "chinh-ngach-va-tieu-ngach-dieu-can-biet",
    "name": "chính ngạch và tiểu ngạch",
    "url": "https://thutucxuatnhapkhau.com/chinh-ngach-va-tieu-ngach-dieu-can-biet/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "bo-chung-tu-xuat-nhap-khau",
    "name": "Bộ chứng từ xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/bo-chung-tu-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "qua-han-mo-to-khai-nhap-khau",
    "name": "Quá hạn mở tờ khai nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/qua-han-mo-to-khai-nhap-khau/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhap-hang-trung-quoc-chinh-ngach",
    "name": "nhập hàng Trung Quốc chính ngạch",
    "url": "https://thutucxuatnhapkhau.com/nhap-hang-trung-quoc-chinh-ngach/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "loai-thue-trong-hoat-dong-xuat-nhap-khau",
    "name": "hoạt động xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/loai-thue-trong-hoat-dong-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "cong-ty-dich-vu-hai-quan",
    "name": "công ty dịch vụ hải quan",
    "url": "https://thutucxuatnhapkhau.com/cong-ty-dich-vu-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "nhan-vien-chung-tu-xuat-nhap-khau",
    "name": "nhân viên chứng từ xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/nhan-vien-chung-tu-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xuat-nhap-khau-tai-cho-3-ben",
    "name": "thủ tục xuất nhập khẩu tại chỗ 3 bên",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xuat-nhap-khau-tai-cho-3-ben/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "to-khai-hai-quan-la-gi",
    "name": "tờ khai hải quan là gì",
    "url": "https://thutucxuatnhapkhau.com/to-khai-hai-quan-la-gi/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hai-quan-ban-hang-vao-khu-che-xuat",
    "name": "bán hàng vào khu chế xuất",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hai-quan-ban-hang-vao-khu-che-xuat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "xuat-nhap-khau-la-gi",
    "name": "xuất nhập khẩu là gì",
    "url": "https://thutucxuatnhapkhau.com/xuat-nhap-khau-la-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "cach-tim-vi-tri-container-trong-bai",
    "name": "Cách tìm vị trí container trong bãi",
    "url": "https://thutucxuatnhapkhau.com/cach-tim-vi-tri-container-trong-bai/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "huong-dan-cach-ke-khai-c-o-dien-tu-moi-nhat",
    "name": "Kê khai C/O điện tử",
    "url": "https://thutucxuatnhapkhau.com/huong-dan-cach-ke-khai-c-o-dien-tu-moi-nhat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "tong-cuc-hai-quan-la-to-chuc-truc-thuoc-bo-nao",
    "name": "Tổng cục Hải quan là tổ chức trực thuộc Bộ nào",
    "url": "https://thutucxuatnhapkhau.com/tong-cuc-hai-quan-la-to-chuc-truc-thuoc-bo-nao/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "huong-dan-kiem-tra-c-o-form-e",
    "name": "kiểm tra c/o Form E",
    "url": "https://thutucxuatnhapkhau.com/huong-dan-kiem-tra-c-o-form-e/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-bo-sung-ma-nganh-nghe-kinh-doanh-xuat-nhap-khau",
    "name": "Thủ tục bổ sung mã ngành nghề kinh doanh xuất nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-bo-sung-ma-nganh-nghe-kinh-doanh-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "trong-bao-hiem-hang-hoa-xuat-nhap-khau",
    "name": "bảo hiểm hàng hóa",
    "url": "https://thutucxuatnhapkhau.com/trong-bao-hiem-hang-hoa-xuat-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "tra-cuu-va-nop-thue-to-khai-hai-quan",
    "name": "tra cứu tờ khai hải quan",
    "url": "https://thutucxuatnhapkhau.com/tra-cuu-va-nop-thue-to-khai-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "cac-tinh-so-kiem-tra-container-chi-tiet",
    "name": "kiểm tra container",
    "url": "https://thutucxuatnhapkhau.com/cac-tinh-so-kiem-tra-container-chi-tiet/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "quy-trinh-in-ma-vach-danh-sach-container",
    "name": "mã vạch danh sách container",
    "url": "https://thutucxuatnhapkhau.com/quy-trinh-in-ma-vach-danh-sach-container/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "hai-quan-hai-phong-xu-ly-lo-hang-nghi-van",
    "name": "lô hàng nghi vấn",
    "url": "https://thutucxuatnhapkhau.com/hai-quan-hai-phong-xu-ly-lo-hang-nghi-van/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thu-tuc-xac-nhan-khong-no-thue-hai-quan",
    "name": "thủ tục xác nhận không nợ thuế hải quan",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-xac-nhan-khong-no-thue-hai-quan/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "si-trong-xuat-nhap-khau-la-gi",
    "name": "SI trong xuất nhập khẩu là gì",
    "url": "https://thutucxuatnhapkhau.com/si-trong-xuat-nhap-khau-la-gi/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nghi-dinh-113-2017-nd-cp-nghi-dinh-113-2017-nd-cp-moi-nhat",
    "name": "Nghị định 113/2017/NĐ-CP - Luật hóa chất mới nhất",
    "url": "https://thutucxuatnhapkhau.com/nghi-dinh-113-2017-nd-cp-nghi-dinh-113-2017-nd-cp-moi-nhat/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "quyet-dinh-so-1325a-qd-bct-ve-viec-ban-hanh-danh-muc-cac-mat-hang-thuc-hien-kiem-tra-chuyen-nganh-thuoc-trach-nhiem-quan-ly-cua-bo-cong-thuong",
    "name": "Quyết định số",
    "url": "https://thutucxuatnhapkhau.com/quyet-dinh-so-1325a-qd-bct-ve-viec-ban-hanh-danh-muc-cac-mat-hang-thuc-hien-kiem-tra-chuyen-nganh-thuoc-trach-nhiem-quan-ly-cua-bo-cong-thuong/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "chung-nhan-chat-luong-may-loc-nuoc-may-lam-da-cong-nghiep",
    "name": "chứng nhận chất lượng máy lọc nước công nghiệp",
    "url": "https://thutucxuatnhapkhau.com/chung-nhan-chat-luong-may-loc-nuoc-may-lam-da-cong-nghiep/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "danh-sach-cang-bien",
    "name": "danh sách cảng biển",
    "url": "https://thutucxuatnhapkhau.com/danh-sach-cang-bien/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "quyet-dinh-4755-qd-bct-2017-danh-muc-hang-hoa-nhap-khau-phai-kiem-tra-truoc-khi-thong-quan",
    "name": "Quyết định 4755/QĐ-BCT 2017 Danh mục hàng hóa nhập khẩu phải kiểm tra trước khi thông quan",
    "url": "https://thutucxuatnhapkhau.com/quyet-dinh-4755-qd-bct-2017-danh-muc-hang-hoa-nhap-khau-phai-kiem-tra-truoc-khi-thong-quan/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nhap-gi-tu-trung-quoc-2026",
    "name": "nhập gì từ Trung Quốc",
    "url": "https://thutucxuatnhapkhau.com/nhap-gi-tu-trung-quoc-2026/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thong-tu-43-2018-tt-bnnptnt-xuat-khau-nhap-khau-giong-cay-trong-giong-vat-nuoi-moi-nhat",
    "name": "Thông tư 43/2018/TT-BNNPTNT xuất khẩu nhập khẩu giống cây trồng giống vật nuôi mới nhất",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-43-2018-tt-bnnptnt-xuat-khau-nhap-khau-giong-cay-trong-giong-vat-nuoi-moi-nhat/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "thong-tu-so-06-2011-tt-byt",
    "name": "Thông tư số 06/2011/TT-BYT",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-so-06-2011-tt-byt/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "mo-xuong-in-op-dien-thoai-may-in-uv",
    "name": "Mở xưởng in ốp điện thoại và quà tặng",
    "url": "https://thutucxuatnhapkhau.com/mo-xuong-in-op-dien-thoai-may-in-uv/",
    "targetRank": 5,
    "cluster": "dien-pin-nang-luong",
    "isNew": false
  },
  {
    "slug": "van-ban-hop-nhat-09-vbhn-bct-2018-dieu-kien-dau-tu-kinh-doanh-trong-kinh-doanh-thuc-pham",
    "name": "Văn bản hợp nhất 09/VBHN-BCT 2018 điều kiện đầu tư kinh doanh trong kinh doanh thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/van-ban-hop-nhat-09-vbhn-bct-2018-dieu-kien-dau-tu-kinh-doanh-trong-kinh-doanh-thuc-pham/",
    "targetRank": 5,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": false
  },
  {
    "slug": "thu-tuc-hoan-thue-nhap-khau-nop-thua",
    "name": "thủ tục hoàn thuế nhập khẩu nộp thừa",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-hoan-thue-nhap-khau-nop-thua/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "hoan-thue-nhap-khau-dieu-kien-thu-tuc",
    "name": "hoàn thuế nhập khẩu điều kiện thủ tục",
    "url": "https://thutucxuatnhapkhau.com/hoan-thue-nhap-khau-dieu-kien-thu-tuc/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "thong-tu-10-2017-tt-bxd-quy-chuan-ky-thuat-quoc-gia-ve-san-pham-hang-hoa-vat-lieu-xay-dung-va-huong-dan-chung-nhan-hop-quy-va-cong-bo-hop-quy",
    "name": "vật liệu xây dựng",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-10-2017-tt-bxd-quy-chuan-ky-thuat-quoc-gia-ve-san-pham-hang-hoa-vat-lieu-xay-dung-va-huong-dan-chung-nhan-hop-quy-va-cong-bo-hop-quy/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "ma-hieu-san-bay-quoc-gia-trung-quoc",
    "name": "Mã hiệu Sân bay",
    "url": "https://thutucxuatnhapkhau.com/ma-hieu-san-bay-quoc-gia-trung-quoc/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "nghi-dinh-80-2013-nd-cp-xu-phat-vi-pham-hanh-chinh-tieu-chuan-do-luong-chat-luong-san-pham",
    "name": "Nghị định 80/2013/NĐ-CP xử phạt vi phạm hành chính tiêu chuẩn đo lường chất lượng sản phẩm",
    "url": "https://thutucxuatnhapkhau.com/nghi-dinh-80-2013-nd-cp-xu-phat-vi-pham-hanh-chinh-tieu-chuan-do-luong-chat-luong-san-pham/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "quyet-dinh-818-qd-byt-danh-muc-hang-hoa-nhap-khau-phai-kiem-tra-ve-sinh-attp",
    "name": "Danh mục hàng hóa phải kiểm tra vệ sinh ATTP",
    "url": "https://thutucxuatnhapkhau.com/quyet-dinh-818-qd-byt-danh-muc-hang-hoa-nhap-khau-phai-kiem-tra-ve-sinh-attp/",
    "targetRank": 5,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": false
  },
  {
    "slug": "thong-tu-52-2015-tt-byt-quy-dinh-viec-kiem-tra-nha-nuoc-ve-an-toan-thuc-pham-doi-voi-thuc-pham-nhap-khau",
    "name": "an toàn thực phẩm",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-52-2015-tt-byt-quy-dinh-viec-kiem-tra-nha-nuoc-ve-an-toan-thuc-pham-doi-voi-thuc-pham-nhap-khau/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "cach-tra-cuu-ma-hs-code",
    "name": "mã HS code là gì? Cách tra cứu mã HS code",
    "url": "https://thutucxuatnhapkhau.com/cach-tra-cuu-ma-hs-code/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "quyet-dinh-3810-qd-bkhcn",
    "name": "Quyết định 3810/QĐ-BKHCN",
    "url": "https://thutucxuatnhapkhau.com/quyet-dinh-3810-qd-bkhcn/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "quyet-dinh-2261-qd-btttt-cong-bo-ma-hs-doi-voi-danh-muc-san-pham-hang-hoa-nhom-2-cua-bo-thong-tin-va-truyen-thong",
    "name": "danh mục sản phẩm hàng hóa",
    "url": "https://thutucxuatnhapkhau.com/quyet-dinh-2261-qd-btttt-cong-bo-ma-hs-doi-voi-danh-muc-san-pham-hang-hoa-nhom-2-cua-bo-thong-tin-va-truyen-thong/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "hoi-phieu-bill-of-exchange-trong-xnk",
    "name": "hối phiếu bill of exchange",
    "url": "https://thutucxuatnhapkhau.com/hoi-phieu-bill-of-exchange-trong-xnk/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thong-tu-08-2016-tt-bnnptnt-quy-dinh-giam-sat-an-toan-thuc-pham-nong-lam-thuy-san",
    "name": "an toàn thực phẩm nông lâm thủy sản",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-08-2016-tt-bnnptnt-quy-dinh-giam-sat-an-toan-thuc-pham-nong-lam-thuy-san/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "tra-cuu-thue-chong-ban-pha-gia",
    "name": "tra cứu thuế chống bán phá giá",
    "url": "https://thutucxuatnhapkhau.com/tra-cuu-thue-chong-ban-pha-gia/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thong-tu-so-25-2016-tt-bnnptnt",
    "name": "Thông tư số",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-so-25-2016-tt-bnnptnt/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": false
  },
  {
    "slug": "thong-tu-11-2020-tt-btttt",
    "name": "Thông tư 11/",
    "url": "https://thutucxuatnhapkhau.com/thong-tu-11-2020-tt-btttt/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "thu-tin-dung-lc-quy-trinh-mo",
    "name": "thư tín dụng LC quy trình mở",
    "url": "https://thutucxuatnhapkhau.com/thu-tin-dung-lc-quy-trinh-mo/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "hop-dong-ngoai-thuong-mau-dieu-khoan",
    "name": "hợp đồng ngoại thương mẫu điều khoản",
    "url": "https://thutucxuatnhapkhau.com/hop-dong-ngoai-thuong-mau-dieu-khoan/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "kiem-dich-thuc-vat-hang-nhap-khau",
    "name": "kiểm dịch thực vật hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/kiem-dich-thuc-vat-hang-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "cach-tinh-thue-nhap-khau-chi-tiet",
    "name": "cách tính thuế nhập khẩu chi tiết",
    "url": "https://thutucxuatnhapkhau.com/cach-tinh-thue-nhap-khau-chi-tiet/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": false
  },
  {
    "slug": "dang-ky-kiem-tra-chat-luong-hang-nhap-khau",
    "name": "đăng ký kiểm tra chất lượng hàng nhập khẩu",
    "url": "https://thutucxuatnhapkhau.com/dang-ky-kiem-tra-chat-luong-hang-nhap-khau/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "van-ban-hop-nhat-13-vbhn-bct-quy-dinh-danh-muc-san-pham-hang-hoa",
    "name": "sản phẩm hàng hóa gây mất an toàn",
    "url": "https://thutucxuatnhapkhau.com/van-ban-hop-nhat-13-vbhn-bct-quy-dinh-danh-muc-san-pham-hang-hoa/",
    "targetRank": 5,
    "cluster": "xu-huong-moi-tq",
    "isNew": false
  },
  {
    "slug": "tra-ma-hs-hang-1688-taobao-tmall",
    "name": "tra mã HS hàng 1688 Taobao",
    "url": "https://thutucxuatnhapkhau.com/tra-ma-hs-hang-1688-taobao-tmall/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "uoc-tinh-thue-nhap-khau-hang-1688-alibaba",
    "name": "ước tính thuế nhập khẩu hàng 1688",
    "url": "https://thutucxuatnhapkhau.com/uoc-tinh-thue-nhap-khau-hang-1688-alibaba/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "kiem-tra-nhan-hieu-shtt-hang-1688-taobao",
    "name": "kiểm tra nhãn hiệu SHTT hàng 1688",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-nhan-hieu-shtt-hang-1688-taobao/",
    "targetRank": 3,
    "cluster": "xu-huong-moi-tq",
    "isNew": true
  },
  {
    "slug": "chuyen-tieu-ngach-sang-chinh-ngach-co-vat",
    "name": "chuyển tiểu ngạch sang chính ngạch",
    "url": "https://thutucxuatnhapkhau.com/chuyen-tieu-ngach-sang-chinh-ngach-co-vat/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "kiem-tra-xuat-xu-co-sau-thong-quan-1828-qd-chq",
    "name": "kiểm tra xuất xứ hàng hóa sau thông quan",
    "url": "https://thutucxuatnhapkhau.com/kiem-tra-xuat-xu-co-sau-thong-quan-1828-qd-chq/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "giay-phep-xuat-nhap-khau-bo-cong-thuong-2027",
    "name": "giấy phép xuất nhập khẩu Bộ Công Thương",
    "url": "https://thutucxuatnhapkhau.com/giay-phep-xuat-nhap-khau-bo-cong-thuong-2027/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "an-toan-thuc-pham-va-tien-chat-y-te-bo-y-te-2027",
    "name": "an toàn thực phẩm và tiền chất y tế",
    "url": "https://thutucxuatnhapkhau.com/an-toan-thuc-pham-va-tien-chat-y-te-bo-y-te-2027/",
    "targetRank": 3,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-giong-cay-trong-thuy-san-2027",
    "name": "thủ tục nhập khẩu giống cây trồng",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-giong-cay-trong-thuy-san-2027/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "kho-bai-hai-quan-va-qua-canh-acts-2027",
    "name": "kho bãi hải quan và quá cảnh",
    "url": "https://thutucxuatnhapkhau.com/kho-bai-hai-quan-va-qua-canh-acts-2027/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "hang-hoa-luong-dung-bo-xay-dung-qcvn-2027",
    "name": "hàng hóa lưỡng dụng Bộ Xây dựng",
    "url": "https://thutucxuatnhapkhau.com/hang-hoa-luong-dung-bo-xay-dung-qcvn-2027/",
    "targetRank": 3,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "ho-so-lam-san-nhap-khau-go-vntlas-2027",
    "name": "hồ sơ lâm sản nhập khẩu gỗ",
    "url": "https://thutucxuatnhapkhau.com/ho-so-lam-san-nhap-khau-go-vntlas-2027/",
    "targetRank": 3,
    "cluster": "vlxd-pccc-noi-that",
    "isNew": true
  },
  {
    "slug": "thu-tuc-nhap-khau-thuoc-thu-y-duoc-pham-2027",
    "name": "thủ tục nhập khẩu thuốc thú y",
    "url": "https://thutucxuatnhapkhau.com/thu-tuc-nhap-khau-thuoc-thu-y-duoc-pham-2027/",
    "targetRank": 3,
    "cluster": "y-te-my-pham-tpcn",
    "isNew": true
  },
  {
    "slug": "uu-dai-thue-linh-kien-xe-dien-nhom-9853-2027",
    "name": "ưu đãi thuế linh kiện xe điện",
    "url": "https://thutucxuatnhapkhau.com/uu-dai-thue-linh-kien-xe-dien-nhom-9853-2027/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "xu-phat-hang-nhap-lau-hang-gia-444-2026-nd-cp",
    "name": "xử phạt hàng nhập lậu hàng giả",
    "url": "https://thutucxuatnhapkhau.com/xu-phat-hang-nhap-lau-hang-gia-444-2026-nd-cp/",
    "targetRank": 3,
    "cluster": "cap-cuu-hai-quan",
    "isNew": true
  },
  {
    "slug": "nhap-khau-san-pham-cong-nghe-so-cu-71-2026",
    "name": "nhập khẩu sản phẩm công nghệ số cũ",
    "url": "https://thutucxuatnhapkhau.com/nhap-khau-san-pham-cong-nghe-so-cu-71-2026/",
    "targetRank": 3,
    "cluster": "chinh-sach-moi-2027",
    "isNew": true
  },
  {
    "slug": "khai-bao-hoa-chat-1377-ma-cas-va-vlxd-2027",
    "name": "khai báo hóa chất nhập khẩu 2027",
    "url": "https://thutucxuatnhapkhau.com/khai-bao-hoa-chat-1377-ma-cas-va-vlxd-2027/",
    "targetRank": 3,
    "cluster": "hoa-chat-son-keo",
    "isNew": true
  },
  {
    "slug": "cap-nhat-46-2026-qh16-xuat-nhap-khau",
    "name": "46/2026/QH16",
    "url": "https://thutucxuatnhapkhau.com/cap-nhat-46-2026-qh16-xuat-nhap-khau/",
    "targetRank": 3,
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

export function normKey(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractSlugFromUrl(url) {
  const m = String(url || '').trim().match(/thutucxuatnhapkhau\.com\/([^/?#]+)/i);
  return m ? m[1].toLowerCase().replace(/\/+$/, '') : '';
}

function parseCsvLine(line) {
  const out = [];
  let cur = '', inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === ',' && !inQ) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function parseNum(raw) {
  const s = String(raw || '').replace(/%/g, '').replace(/\s+/g, '').trim();
  if (!s) return 0;
  let cleaned = s;
  if (s.includes('.') && s.includes(',')) {
    // VI format (1.234,5) vs EN format (1,234.5)
    cleaned = s.lastIndexOf(',') > s.lastIndexOf('.')
      ? s.replace(/\./g, '').replace(',', '.')
      : s.replace(/,/g, '');
  } else if (s.includes('.')) {
    // VI thousand separator (1.234, 12.345, 2.500) vs EN decimal (8.2)
    cleaned = /^-?\d{1,3}(\.\d{3})+$/.test(s) ? s.replace(/\./g, '') : s;
  } else if (s.includes(',')) {
    // EN thousand separator (1,234, 12,345) vs VI decimal (6,4)
    cleaned = /^-?\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  }
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

// Parse Google Search Console Queries.csv or Pages.csv (EN or VI headers).
export function parseGscCsv(csvText) {
  const lines = String(csvText || '').replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const header = parseCsvLine(lines[0]).map((h) => normKey(h));
  const idxKey = header.findIndex((h) => /(top queries|query|truy van|top pages|page|trang)/.test(h));
  const idxClicks = header.findIndex((h) => /(clicks|luot nhap)/.test(h));
  const idxImpr = header.findIndex((h) => /(impressions|luot hien thi)/.test(h));
  const idxPos = header.findIndex((h) => /(position|vi tri)/.test(h));
  if (idxKey < 0 || idxClicks < 0 || idxImpr < 0) return [];
  const isPage = /(page|trang)/.test(header[idxKey]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const key = (cols[idxKey] || '').trim();
    if (!key) continue;
    rows.push({
      mode: isPage ? 'page' : 'query',
      key,
      slug: isPage ? extractSlugFromUrl(key) : '',
      norm: normKey(key),
      clicks: Math.round(parseNum(cols[idxClicks])),
      impressions: Math.round(parseNum(cols[idxImpr])),
      position: idxPos >= 0 ? parseNum(cols[idxPos]) : 0,
    });
  }
  return rows;
}
