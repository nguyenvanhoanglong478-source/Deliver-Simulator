# Shipper Phố 2D — Deliver Simulator

Game mô phỏng tài xế giao hàng **bản đồ thành phố 2D thời gian thực** trên trình duyệt (chơi mượt cả Mobile & PC, hỗ trợ offline PWA, song ngữ Việt / Anh).

## Lối chơi chính

- **Điều khiển kép trên bản đồ 2D:**
  - **Chạm / Click** vào quán ăn, nhà khách, giao lộ, cây xăng hoặc quán trà đá để tự vẽ đường dẫn và chạy tới.
  - **Lái trực tiếp:** Phím `WASD` / mũi tên `← ↑ ↓ →` trên PC hoặc **vuốt theo hướng muốn rẽ** trên điện thoại để luồn qua các **Hẻm tắt** không bao giờ kẹt xe.
  - **Lách / Tăng tốc (`Space` hoặc nút Lách):** Vượt nhanh qua các đoạn đường tắc cam/đỏ.
- **Gom nhiều đơn & Chuỗi Combo:**
  - Nhận cùng lúc 2–5 đơn (phím `1`–`4` hoặc nút **Nhận**). Chạy qua quán tự lấy hàng (`L1`, `L2`...), chạy tới nhà khách tự giao (`G1`, `G2`...).
  - Giao đồ ăn còn nóng / trà sữa tươi thưởng **+20%**, giao liên tiếp trong 17 giây tích **Combo +15% / +30% / +50%**, chạy trời mưa hưởng **phụ phí +30%**.
- **Thành phố sống động:** Chu kỳ Sáng → Cao điểm trưa → Chiều tan tầm → Tối bật đèn pha, đèn giao thông xanh/đỏ (có chốt CSGT), xe cộ di chuyển, mưa rào, **Cây xăng (`GAS`)** và **Quán trà đá (`TEA`)** ngay trên bản đồ.
- **4 Quận mở khóa & Gara nâng cấp:**
  - **4 bản đồ quận** từ Phố Xóm Trọ (11×9) tới Siêu Đô Thị & Chợ Đêm (17×12 với 3 cây cầu qua kênh).
  - **3 đời xe** (Xe Số Cũ, Xe Tay Ga, Xe Máy Điện) đổi kiểu dáng trực tiếp trên bản đồ, **6 hạng mục nâng cấp** (Thùng hàng, Túi giữ nhiệt, Radar Kẹt xe & CSGT, Lốp bám đường, Bình xăng/Pin, Động cơ) và **7 màu mũ bảo hiểm** đồng bộ lên tài xế.

## Build & Kiểm thử

```bash
python build.py
python tests/test_map_routing.py
python tests/test_city_gameplay.py
python tests/test_controls_pause_save.py
python tests/test_ui_lang_offline.py
```

## Nguồn tài nguyên mã nguồn mở

- **Bộ icon đa sắc:** Microsoft Fluent Emoji Flat (`MIT License`).
- **Chân dung tài xế:** DiceBear Pixel Art (`CC0 1.0`).
- **Font chữ:** Nunito (`SIL Open Font License 1.1`, đóng gói cục bộ trong `src/fonts/`).
