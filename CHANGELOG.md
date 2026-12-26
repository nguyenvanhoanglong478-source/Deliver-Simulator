# Changelog

## 2.0.0 — Tái thiết kế toàn diện: Bản đồ Thành phố 2D (Shipper Phố 2D)

### Lối chơi mới hoàn toàn
- Thay thế hoàn toàn cơ chế bấm thẻ cũ bằng **bản đồ thành phố 2D thời gian thực 60 FPS** (`src/maps.js`, `src/game.js`, `src/canvas.js`, `src/ui.js`).
- **Điều khiển kép Mobile & PC:** chạm/click bất kỳ điểm nào để dẫn đường A*, kết hợp `WASD`/mũi tên hoặc vuốt màn hình để rẽ trực tiếp vào hẻm tắt, phím `Space` để Lách vượt tắc, phím `1–4` nhận nhanh đơn.
- **Hệ thống gom nhiều đơn (2 → 5 đơn):** mã màu đồng bộ giữa khay điều phối và pin đếm ngược trên bản đồ (`L1..L5` lấy hàng, `G1..G5` giao hàng), thưởng Giao nóng/Tươi (`+20%`), phụ phí Mưa (`+30%`) và Combo giao liên tiếp (`+15% / +30% / +50%`).
- **Thành phố sống:** đèn giao thông 2 chiều, chốt CSGT, kẹt xe động giờ cao điểm, dòng kênh với 2–3 cây cầu, xe cộ NPC, chu kỳ sáng/tối bật đèn pha, Cây xăng (`GAS`) và Quán trà đá (`TEA`) trực tiếp trên đường.
- **Tiến trình mới:** 4 Quận mở khóa (11×9 → 17×12) chấm 1–3 sao theo ca 3 phút, 3 đời xe (Xe Số Cũ, Xe Tay Ga, Xe Máy Điện), 6 nâng cấp chiến thuật (Thùng hàng, Túi giữ nhiệt, Radar Kẹt xe & CSGT, Lốp bám đường, Bình xăng/Pin, Động cơ) và 7 màu mũ đồng bộ lên xe 2D.

### Giao diện, Âm thanh & Kiểm thử
- Thiết kế lại giao diện tông Đô thị ấm (Asphalt & Amber, 100% biến CSS `:root`, không gradient tím-xanh, `overflow-x: clip`, chuẩn WCAG AA).
- Tách `#screen-slot` và `#modal-slot` giúp mở Tạm dừng / Cài đặt mượt không chớp Canvas và đảm bảo modal luôn hiển thị rõ (`opacity: 1`).
- Mở rộng bộ icon Microsoft Fluent Emoji Flat (MIT) và 12 hiệu ứng âm thanh Web Audio mới; giữ nguyên 5 bản nhạc nền, song ngữ VI/EN và PWA offline (`149 KB`).
- Thay mới 4 bộ kiểm thử Playwright toàn diện (`test_map_routing`, `test_city_gameplay`, `test_controls_pause_save`, `test_ui_lang_offline`).
