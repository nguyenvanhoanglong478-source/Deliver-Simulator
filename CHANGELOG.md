# Nhật ký thay đổi / Changelog

---

## Tiếng Việt

### Các thay đổi gần nhất
- **Nâng cấp Độ mượt 60 FPS, Bố cục gọn cân đối, Tính năng mới & Bộ Icon Full-Color (Fluent Emoji Flat MIT)**:
  - **Bộ icon đầy đủ màu sắc (MIT)**: Thay mới toàn bộ 44 icon giao diện (`src/icons.js`), 4 chất bài Blackjack (`src/blackjack.js`) và icon ứng dụng PWA (`src/icon-192.png`, `src/icon-512.png`) bằng bộ **Microsoft Fluent Emoji Flat (MIT)** đa sắc rực rỡ, nổi bật rõ nét trên cả nền tối lẫn nút màu.
  - **Độ mượt & Hiệu ứng**: Chuyển cảnh phố cuộn parallax & mưa sang GPU `transform:translate3d`, thanh giao hàng 60 FPS (`requestAnimationFrame`), giữ nguyên DOM `#hscene` chống nháy khi thao tác, thay transition `steps()` thô sang `cubic-bezier`, thêm số chạy count-up bảng tổng kết, rung nhẹ khi va chạm, khói đen khi xe hỏng `< 30%`, vệt gió tốc độ theo mức lái *Chậm / Thường / Nhanh* và chữ nổi (`+tiền`, `-xăng`) bay lên trực tiếp.
  - **Bố cục gọn gàng, ít diện tích trống**: Màn hình chính desktop (`max-width: 1160px`) gom 5 chỉ số vào 1 thẻ `.vitals-card` gọn gàng, cân chiều cao thẻ Tiền mặt / Tiết kiệm, xếp ngang `Đời sống | Kết thúc ngày`, thu gọn `Tiết kiệm` thành 1 hàng 6 nút; chuyển Màn hình bắt đầu, Cửa hàng và Hồ sơ sang bố cục 2 cột cân đối trên desktop; đồng bộ 7 màu mũ bảo hiểm từ Hồ sơ lên thẳng mũ nhân vật lái xe ngoài phố.
  - **Tinh gọn & Tính năng mới**: Lược bỏ code chết Claude AI review, phần Sở thích rườm rà trong Hồ sơ, Vé số và Đầu tư Vàng/Chứng khoán (vẫn mở an toàn save cũ); bổ sung **Chuỗi giao chuẩn (Delivery Streak +5%/+10%/+15%)**, **Vùng nhịp vàng Lách chuẩn (`-2.5s`, miễn phí thể lực & `+10%` tip)**, **Nhắc hóa đơn cuối tháng (ngày 27–30)** và **Chấm báo thông minh** trên các nút tiện ích.
- **Thay toàn bộ hệ thống Icon sang bộ Pixel Mã nguồn mở (Streamline Pixel chủ đạo)**:
  - Thay mới toàn bộ 45 icon giao diện trong `src/icons.js` bằng bộ **Streamline Pixel** (CC BY 4.0, lưới 32x32) làm chủ đạo (hamburger, hộp hàng, lợn đất, ngân hàng, máy arcade, xúc xắc, vé số, viên thuốc, điện thoại gửi tiền, kho báu vàng, cờ lê, ghim GPS...), bổ trợ bằng **HackerNoon Pixel Icon Library** (CC BY 4.0 — sao đặc/rỗng, mây mưa, cờ đích ca-rô, tạm dừng, tắt tiếng, mũi tên/chevron), **Pictogrammers Memory Icons** (Apache 2.0 — cốc bia pixel) và cây xăng pixel lượng tử hóa từ **Bootstrap Icons** (`fuel-pump-fill`, MIT), loại bỏ hoàn toàn icon tự vẽ.
  - Thay các ký tự Unicode mũi tên/sao/tạm dừng (`▲`, `▼`, `◀`, `▶`, `★`, `⏸`) trong `src/render.js` sang icon pixel SVG, tách icon riêng `gps` cho GPS thông minh trong `src/logic.js`, nâng cấp 4 chất bài Blackjack (`src/blackjack.js`) sang lưới pixel 16x16 từ **Game Icons** (CC BY 3.0).
  - Tạo mới hoàn toàn icon ứng dụng PWA & favicon (`src/icon-192.png`, `src/icon-512.png`) từ icon shipper xe máy **Streamline Pixel** trên nền khung arcade pixel sắc nét thay cho hình xe cũ, đồng thời cập nhật ghi công giấy phép trong `README.md`.
- **Chuyển đổi Asset Pixel Mã nguồn mở (CC0 / MIT)**:
  - Thay mô hình xe máy (`src/bike.png`) và mô hình nhân vật lái xe ngồi trên yên (`src/rider.png` + lớp `build.py` nhúng `__RIDER__`) bằng bộ sprite **CC0 1.0** đồng bộ tỷ lệ trên OpenGameArt (*Motocross Trial Motorcycle Dirtbike* & *Simple 2D Human Paperdoll Ragdoll Rider Character*), phối đồng phục áo xanh shipper và túi hàng gắn đuôi xe.
  - Thay avatar chân dung tài xế trên HUD và trang Hồ sơ (`avatarHTML` trong `src/icons.js`) bằng chân dung **DiceBear Pixel Art (CC0 1.0)** 16x16 đổi màu mũ theo cài đặt tài xế.
  - Thay toàn bộ bộ icon giao diện (`ICONS` trong `src/icons.js`) sang bộ **Pixelarticons (MIT License)** lưới 24x24 kèm icon cây xăng 2px đồng bộ, cập nhật CSS tương phản sáng/tối cho nút và bảng điểm, bổ sung ghi công giấy phép vào `README.md`.
- **Thiết kế lại Giao diện Pixel Arcade & Vẽ lại Mô hình Xe máy**:
  - Vẽ lại hoàn toàn mẫu xe máy pixel art 16-bit (`src/bike.png`, 284×194, tối ưu còn ~4.4 KB) theo dáng xe số Việt Nam, kết hợp cụm nhân vật modular: tài xế đội mũ bảo hiểm theo màu đã chọn, túi giữ nhiệt/thùng hàng hiện trực tiếp trên baga sau theo nâng cấp, đèn pha ban đêm và khói bô khi chạy.
  - Nâng cấp ảnh đại diện tài xế lên lưới 16×16 chi tiết hơn cùng bộ icon pixel mới cho bảo hiểm, tốc độ, nghỉ dưỡng và các tab.
  - Làm mới khung cảnh phố Việt Nam với nhà ống, bồn nước inox, mái hiên sọc, cây xanh và đèn đường ấm; loại bỏ lớp sọc scanline phủ toàn chữ để bảng số liệu sắc nét hơn.
  - Chuyển sang bảng màu midnight-slate với độ tương phản chữ và nút đạt chuẩn WCAG AA (≥ 5.75:1), sửa thứ tự CSS responsive và vị trí nút Tạm dừng/Âm thanh trên màn hình cỡ trung bình (860–1150px), giữ nhãn rút gọn cho các thanh chỉ số trên điện thoại.
- **Tối ưu Trải nghiệm (UX) & Bổ sung Tương tác**:
  - Tách mục **ĐỜI SỐNG** thành 3 tab rõ ràng (**Gia đình**, **Tài chính**, **Giải trí**), hỗ trợ phím `Esc` và chạm nền tối để đóng hộp thoại.
  - Thẻ đơn đang giao có mô hình xe máy chạy tới cờ đích cùng nút **LÁCH -1.5s** (tốn 2 thể lực khi chạy 15%–85% chặng).
  - Thêm thẻ **Nghỉ dưỡng qua ngày** khi đang bị ốm, hiển thị tiến độ mốc thưởng tháng (`đơn/240`), hiển thị tiền mặt hiện có trong Cửa hàng, và mặc định kéo sẵn mức xăng tối đa kèm nút chọn nhanh (`+25%`, `+50%`, `ĐẦY BÌNH`) khi đổ xăng.
- **Sửa lỗi Logic & Cân bằng Kinh tế**:
  - Khắc phục lỗ hổng tắt đánh giá giữ vĩnh viễn 5.0 sao (điểm sao vẫn được cập nhật từ lịch sử giao hàng), đơn bị khách hủy không còn cộng vào số đơn thưởng tháng, và tách riêng từng khoản vay theo mức lãi suất (ưu tiên trả khoản lãi cao trước).
  - Bổ sung dòng thu từ lãi, thưởng và thắng cược/đầu tư vào tổng kết tài chính cuối game; giới hạn số lượng hạt hiệu ứng (`burst()`) tránh nghẽn khung hình.
  - Điều chỉnh lãi tiết kiệm xuống **0,06%/ngày**, giá xăng **220K/bình**, cân bằng lại Động cơ tiết kiệm (-45% xăng, giảm nửa hao mòn xe, chậm hơn 10%) với Động cơ mạnh (-20% thể lực, nhanh hơn 25%, +35% xăng), kênh đầu tư, hao mòn xe tự nhiên trên đơn xa/ghép và ảnh hưởng sức khỏe khi chạy mưa.
- **Tối ưu hóa Service Worker & Cập nhật trang**: Trang chính hiện ưu tiên tải từ mạng (kèm kiểm tra phiên bản mới) và chỉ dùng bản lưu ngoại tuyến khi mất mạng hoặc kết nối mạng quá chậm (sau 3 giây). Quá trình cài đặt Service Worker bỏ qua cache HTTP để đảm bảo người dùng luôn nhận bản phát hành mới nhất thay vì bị kẹt bản cũ. Bổ sung thông tin phiên bản ("Phiên bản ...") trong cửa sổ cài đặt Âm thanh.
- **Sửa lỗi & Nâng cấp Sòng bài Blackjack**:
  - Cho phép điều chỉnh mức cược giữa các ván (50K - 2TR) linh hoạt bằng chip cược thay vì chỉ đặt được ở ván đầu tiên.
  - Tự động hạ mức cược xuống chip hợp lệ cao nhất khi hạn mức cược (tối đa 20% tiền mặt) sụt giảm sau ván thua, khắc phục tình trạng nút "VÁN MỚI" bị khóa vô cớ.
  - Cập nhật nhãn nút rõ ràng: "TÁCH ĐÔI BÀI", "RÚT THÊM", chỉ hiển thị nút Gấp đôi và Tách đôi khi đủ điều kiện thực hiện.
- **Bổ sung Sòng bài Blackjack vào mục ĐỜI SỐNG**:
  - Có thể tham gia ngay từ đầu trò chơi.
  - Áp dụng luật Blackjack tiêu chuẩn: xáo bộ bài 52 lá mới mỗi ván, nhà cái dừng ở 17, trả thưởng Blackjack 3:2, hỗ trợ rút, dằn, gấp đôi và tách bài.
  - Giới hạn tối đa 5 ván/ngày, mỗi ván tiêu tốn 10 giây thời gian trong ngày và tăng nhẹ chỉ số cờ bạc (+2). Kết quả hoàn toàn ngẫu nhiên và công bằng.
  - Tích hợp lựa chọn tâm lý sau chuỗi 3 ván thua liên tiếp ("đứng dậy hay gỡ lại"). Nếu cố gỡ và tiếp tục thua sẽ làm giảm chỉ số Gia đình (-3/lần); khi cạn tiền sẽ mở lựa chọn vay nóng. Tiền cược trừ trực tiếp khi chia bài.
- **Nâng cấp Đồ họa & Cảnh quan**:
  - Bổ sung cảnh quan đường phố sống động tại màn hình chính: chu kỳ mặt trời và mặt trăng di chuyển theo giờ trong ngày, hiển thị các thời điểm bình minh, ban ngày, hoàng hôn, ban đêm; hiệu ứng mưa rơi trực quan; cảnh quan phố chỉ cuộn khi đang trên đường giao hàng.
  - Thẻ đơn hàng đang giao tích hợp đường chạy mô phỏng xe máy di chuyển về đích kèm vạch tiến độ và thời gian đếm ngược.
  - Nhấp nháy viền nổi bật đối với các đơn giao gấp và đánh giá mới nhận được (trong ~3 giây). Hồ sơ tài xế hiển thị 10 đánh giá gần nhất.
- **Cải tiến luồng giao diện khi giao hàng**:
  - Người chơi vẫn có thể mở mục Nâng cấp, Đời sống hoặc Hồ sơ trong lúc xe đang chạy giao hàng. Nâng cấp mua giữa chừng sẽ kích hoạt từ đơn kế tiếp.
  - Khi hoàn thành đơn trong lúc popup đang mở, kết quả sẽ đợi người chơi đóng popup rồi mới tính toán để tránh xung đột giao diện.
- **Đơn giản hóa cơ chế giao hàng (Bỏ minigame thủ công)**:
  - Loại bỏ hoàn toàn 3 minigame (bắt hàng, né chướng ngại vật, tìm đường). Nhận đơn sẽ kích hoạt trực tiếp thanh tiến độ và thời gian đếm ngược (gần ~6s, vừa ~10s, xa ~15s; tốc độ lái chậm/nhanh tác động đến thời gian và rủi ro).
  - Mỗi thời điểm chỉ giao 1 đơn hàng để giữ nhịp độ thực tế; bổ sung loại "ĐƠN GHÉP" (trả x1,75 thù lao, thời gian giao x1,6, tiêu tốn thể lực và xăng x1,5).
  - Cân bằng lại toàn diện kinh tế trong game: tiền công cơ bản điều chỉnh hệ số x0,55; mốc thưởng cuối tháng nâng lên 240 / 360 / 480 đơn.
- **Đời sống & Mô phỏng xã hội (Life-Sim)**:
  - Bổ sung mua vé số trong mục ĐỜI SỐNG (tối đa 40 tờ/ngày), kết quả mở thưởng vào cuối ngày.
  - Thị trường đầu tư vàng và cổ phiếu biến động giá hàng ngày, bảng tổng kết cuối ngày thể hiện rõ lợi nhuận/thua lỗ trong ngày cũng như so với giá vốn ban đầu.
  - Cốt truyện 4 chương theo các mốc tháng (tháng 1, 7, 13, 19) cùng sự kiện gia đình định kỳ các tháng 3, 9, 15, 21 (sửa mái nhà dột, học phí cho em, mẹ ốm nhập viện, góp vốn kinh doanh).
  - Hệ thống vay nợ: vay bạn bè không lãi, vay nóng lãi 15%/tháng, vay ứng dụng lãi 25%/tháng; nợ vượt quá 30 triệu VND sẽ bị siết nợ (thua cuộc). Điều kiện thắng bắt buộc phải thanh toán sạch toàn bộ nợ.
  - Cơ chế thói quen (rượu bia, cờ bạc) với các tác động phụ khi sa đà và lựa chọn "tự nhủ bớt lại" mỗi tháng một lần.
  - Nhiều kịch bản kết thúc (Endings) dựa trên sức khỏe, gắn kết gia đình và thói quen tích lũy qua 24 tháng.
- **Tối ưu hiển thị & Trải nghiệm người dùng (UX)**:
  - Màn hình khởi đầu thiết kế responsive tự co giãn vừa khít trên mọi kích thước màn hình (PC màn hình thấp, điện thoại xoay ngang, màn hình thu phóng lớn) mà không bị che khuất nút thao tác.
  - Menu tạm dừng bổ sung nút "VỀ MÀN HÌNH BẮT ĐẦU" có hộp thoại xác nhận.
  - Nút "KẾT THÚC NGÀY" luôn yêu cầu xác nhận trước khi chốt ngày để tránh bấm nhầm.
  - Hỗ trợ đa ngôn ngữ Tiếng Việt và Tiếng Anh với nút chuyển đổi nhanh (VI/EN).
  - Chuyển toàn bộ font chữ sang Nunito (hỗ trợ hiển thị tiếng Việt hoàn chỉnh, sắc nét và hiện đại).
  - Tách biệt công tắc bật/tắt và thanh trượt âm lượng riêng cho Nhạc nền và Hiệu ứng âm thanh (sử dụng WebAudio tổng hợp, không phát sinh dung lượng tải).

### Lối chơi cốt lõi (Core Gameplay)
- **Mục tiêu**: Tích lũy tối thiểu 100 triệu VND tiền tiết kiệm trong vòng 24 tháng trong game và thanh toán đầy đủ sinh hoạt phí cố định 6,5 triệu VND mỗi tháng.
- **Vòng lặp ngày**: Mỗi ngày kéo dài 300 giây thực (từ 06:00 đến 22:00 trong game) với các khung giờ cao điểm trưa (11:00-13:00) và chiều tối (17:00-19:00).
- **Hệ thống Nâng cấp & Cột mốc**: Mở khóa nâng cấp độc quyền (động cơ tiết kiệm/tăng tốc, túi giữ nhiệt/thùng hàng lớn), các cột mốc tiền thưởng khi chạm 25 / 50 / 75 triệu VND tiết kiệm. Bảng tổng kết tài chính minh bạch "Tiền đi đâu?" hiển thị cuối ván chơi.

### Nền tảng kỹ thuật
- Chạy trực tiếp trên trình duyệt bằng HTML5, CSS3 và Vanilla JavaScript đóng gói thành một file duy nhất qua `build.py`.
- Tích hợp Service Worker cho phép cài đặt Web App (PWA) và chơi ngoại tuyến không cần mạng.
- Sử dụng đồng hồ game thống nhất (`src/loop.js`), tạm dừng game đóng băng toàn bộ tác vụ.
- Bộ kiểm thử tự động toàn diện bằng Playwright trong thư mục `tests/`.

---

## English

### Recent Changes
- **60 FPS Smoothness, Compact Balanced Layout, New Mechanics & Full-Color Icons (Fluent Emoji Flat MIT)**:
  - **Full-color icons (MIT)**: Replaced all 44 UI icons (`src/icons.js`), 4 Blackjack card suits (`src/blackjack.js`), and PWA/favicon icons (`src/icon-192.png`, `src/icon-512.png`) with **Microsoft Fluent Emoji Flat (MIT)** multi-color SVGs.
  - **60 FPS fluidity & juice**: Switched street parallax and rain to GPU-composited `transform:translate3d`, upgraded delivery progress to 60 FPS `requestAnimationFrame`, preserved `#hscene` across state updates to eliminate animation restarts, switched choppy UI transitions to `cubic-bezier`, added day/month summary count-ups, dynamic street speed tiers + speed lines, crash shake, worn-bike dark smoke, and GPU floating delta badges.
  - **Compact balanced layout**: Consolidated the 5 vitals into a single `.vitals-card`, balanced Cash/Savings card heights, paired Life & End Day side-by-side, compacted Savings into a single desktop row, added 2-column desktop layouts for Start, Shop, and Profile, and synced all 7 profile helmet colors live onto the seated rider sprite.
  - **Streamlined & new features**: Removed dead Claude AI review hooks, profile hobby bloat, Lottery, and Gold/Stock investments (preserving legacy save compatibility); added **Delivery Streak bonuses (+5%/+10%/+15%)**, **Sweet-Spot Perfect Weave (`-2.5s`, free stamina & `+10%` tip)**, **end-of-month bill reminders (days 27–30)**, and **smart alert indicators** on utility buttons.
- **Full Open-Source Pixel Icon System Overhaul (Streamline Pixel Primary)**:
  - Replaced all 45 UI icons in `src/icons.js` using **Streamline Pixel** (CC BY 4.0, 32x32 retro pixel grid) as the primary set (food, cargo box, piggy bank, bank, arcade cabinet, dice, lottery ticket, medicine pill, mobile transfer, treasure chest, wrench, GPS pin, etc.), complemented by **HackerNoon Pixel Icon Library** (CC BY 4.0 — solid/outline stars, rain cloud, checkered flag, pause, mute, chevrons), **Pictogrammers Memory Icons** (Apache 2.0 — pixel beer mug), and a 24x24 pixel-quantized gas pump from **Bootstrap Icons** (`fuel-pump-fill`, MIT), eliminating the remaining custom-drawn icon.
  - Replaced raw Unicode UI symbols (`▲`, `▼`, `◀`, `▶`, `★`, `⏸`) in `src/render.js` with crisp SVG pixel icons, gave Smart GPS its own `gps` pin in `src/logic.js`, and upgraded the 4 Blackjack card suits (`src/blackjack.js`) to 16x16 pixel-quantized **Game Icons** (CC BY 3.0).
  - Regenerated PWA and browser favicon icons (`src/icon-192.png`, `src/icon-512.png`) from Streamline Pixel's delivery motorcycle glyph inside a crisp pixel arcade frame to replace the outdated bike icon, and updated license credits in `README.md`.
- **Open-Source Pixel Art & Icon Asset Migration (CC0 / MIT)**:
  - Replaced the motorbike (`src/bike.png`) and seated rider character (`src/rider.png`, embedded via `__RIDER__` in `build.py`) with scale-matched **CC0 1.0** OpenGameArt assets (*Motocross Trial Motorcycle Dirtbike* and *Simple 2D Human Paperdoll Ragdoll Rider Character*), fitted with the green delivery jacket and rear cargo bag.
  - Replaced the HUD and profile portrait (`avatarHTML` in `src/icons.js`) with a **DiceBear Pixel Art (CC0 1.0)** 16x16 character avatar whose helmet color follows the driver's selection.
  - Migrated all UI icons (`ICONS` in `src/icons.js`) to **Pixelarticons (MIT License)** 24x24 pixel SVGs with a matching 2px-stroke fuel icon, refined button/icon contrast CSS, and documented third-party licenses in `README.md`.
- **Pixel Arcade UI Redesign & Redrawn Motorbike Models**:
  - Redrew the 16-bit side-profile motorbike (`src/bike.png`, 284×194, ~4.4 KB) as a Vietnamese commuter bike paired with modular pixel sprites: rider wearing your chosen helmet color, rear-rack thermal bag or cargo crate matching active upgrades, night headlight beam, and exhaust puffs while riding.
  - Upgraded the driver portrait to a sharper 16×16 pixel grid, added new 16×16 icons, and refreshed the tiling Vietnamese skyline with rooftop water tanks, shop awnings, street trees, and warm streetlamps.
  - Switched to a midnight-slate palette with WCAG-AA button/text contrast (≥ 5.75:1), removed full-page scanlines over body text, fixed CSS responsive cascade ordering and medium-width (860–1150px) floating button placement, and kept compact meter labels on mobile.
- **UX Refinements & Active Delivery Polish**:
  - Split the **LIFE** hub into 3 tabs (**Family**, **Finance**, **Fun**), with `Esc` and backdrop click dismissal.
  - Added a pixel mini-bike riding toward a checkered flag inside active delivery cards plus a **WEAVE -1.5s** mid-trip boost button (2 stamina).
  - Added a 1-click **Rest Until Tomorrow** card while sick, monthly bonus target progress on the main strip, live cash badge in the Upgrades shop, and smart default + quick presets (`+25%`, `+50%`, `FULL`) in Refuel.
- **Bugfixes & Economy Rebalance**:
  - Fixed the 5.0-star rating freeze exploit when turning reviews off, prevented cancelled orders from counting toward monthly order bonuses, separated loans by interest rate (repaying highest-interest debt first), tracked non-delivery inflows separately in the end-game breakdown, and capped particle burst arrays.
  - Rebalanced daily savings interest to **0.06%/day**, fuel cost to **220K/tank**, Eco vs. Power engine trade-offs, investment expected returns, heavy-order bike wear, and rainy-day health drain.
- **Service Worker & Update Delivery Optimization**: The main page now uses a network-first strategy (revalidating for new versions) and only falls back to cached content when offline or on a slow network connection (after 3 seconds). Service worker installation bypasses the HTTP cache to guarantee users receive updates immediately. Added the version identifier string in the Sound settings modal.
- **Blackjack Bug Fixes & Refinements**:
  - Allowed changing chip denominations (50K - 2M) flexibly between hands instead of locking the bet after the initial round.
  - Fixed an issue where the "NEW HAND" button became locked after a loss because the bet exceeded the 20% cash limit while retaining the old stake; the bet now automatically steps down to the largest valid chip.
  - Clarified button action labels ("SPLIT PAIR", "HIT"), dynamically hiding Double and Split buttons when conditions are not met.
- **Blackjack Casino in LIFE Hub**:
  - Available right from the start of the run inside the LIFE hub.
  - Standard Blackjack rules: freshly shuffled 52-card deck each hand, dealer stands on soft/hard 17, Blackjack pays 3:2, supports Hit, Stand, Double Down, and Split.
  - Capped at 5 hands per game day; each hand takes 10 seconds of day time and increases the gambling habit meter (+2). Outcomes are entirely fair and random.
  - Interactive choice after 3 consecutive losses ("walk away or chase losses"). Chasing and losing further damages Family rating (-3 per loss); running out of cash reveals a quick emergency loan option. Bets are committed immediately upon dealing (reloading the page will not refund bets). Tested via `tests/test_blackjack.py`.
- **Visual & Atmospheric Details**:
  - Dynamic street scene on the main dashboard: sun and moon track real game time across dawn, daytime, dusk, and night; animated rain effects during rainy weather; street scenery scrolls exclusively while actively delivering an order.
  - Active delivery cards feature an animated bike progress road tracking distance towards the destination flag alongside a progress bar and countdown timer.
  - Pulsing highlight borders for rush orders and newly received customer reviews (~3 seconds). The driver profile displays the 10 most recent reviews.
- **Non-blocking Delivery Navigation**:
  - Drivers can browse Upgrades, the Life Hub, and Driver Profile while an order is in transit. Upgrades purchased mid-delivery apply starting from the next order.
  - Deliveries completing while a modal is open wait until the modal is closed before finalizing payout and events to avoid UI conflicts.
- **Delivery Flow Streamlining (Minigames Removed)**:
  - Fully removed the 3 manual mini-games (catch, dodge, route rush). Selecting an offer now directly runs an integrated delivery countdown and progress track (near ~6s, mid ~10s, far ~15s; riding style adjusts speed and hazard rates).
  - Limited to one active delivery at a time; introduced COMBO ORDERS (pays 1.75x, takes 1.6x longer, costs 1.5x stamina and fuel).
  - Rebalanced game economy: base delivery payouts adjusted by a 0.55x multiplier; monthly bonus tiers raised to 240 / 360 / 480 deliveries.
- **Expanded Life Simulation (Life-Sim)**:
  - Added daily lottery ticket purchases in the LIFE hub (up to 40 tickets/day), drawn every evening.
  - Daily price fluctuations for gold and stock investments; end-of-day summary breaks down daily returns as well as total profit/loss against cost basis.
  - 4-chapter narrative progression (months 1, 7, 13, 19) with monthly family story dilemmas at months 3, 9, 15, 21 (leaking roof, sibling tuition, mother's hospital bills, friend's business partnership).
  - Loan and debt mechanics: interest-free friend loan, hot loan at 15%/month, app loan at 25%/month; exceeding 30 million VND in debt results in bankruptcy and seizure (game over). Debt must be completely cleared to win.
  - Habit tracking for drinking and gambling with craving/fatigue penalties, alongside a monthly "cut back" self-restraint action.
  - Diverse run endings depending on final health, family trust, and habits after 24 months.
- **UX & Responsive Layout Enhancements**:
  - Start screen adapted to fit within viewports of any aspect ratio (compact desktop heights, landscape phones, high-DPI scaling) without overflowing action buttons.
  - Added "BACK TO TITLE" button inside the pause menu with double confirmation.
  - "END DAY" button consistently requires a confirmation dialog before finalizing the day.
  - Full bilingual localization (Vietnamese and English) with an instant language toggle (VI/EN).
  - Typography migrated to Nunito font for comprehensive Vietnamese character support and clean legibility.
  - Independent toggles and volume sliders for background music and synthesized WebAudio sound effects.

### Core Gameplay
- **Objective**: Save at least 100 million VND within 24 in-game months while meeting recurring monthly living expenses of 6.5 million VND.
- **Daily Loop**: Each in-game day represents 300 real seconds (06:00 to 22:00 in-game) with peak rush hours at lunch (11:00-13:00) and evening (17:00-19:00).
- **Upgrades & Milestones**: Trade-off upgrades (eco vs. turbo engine, insulated bag vs. cargo box), savings milestones at 25M, 50M, and 75M VND, and transparent "Where Did It Go?" financial post-mortem breakdown upon game completion.

### Technical Architecture
- Pure client-side application built with HTML5, CSS3, and Vanilla JavaScript, bundled into a single distributable via `build.py`.
- Service Worker integration for offline caching and Progressive Web App (PWA) installation.
- Central game loop (`src/loop.js`) synchronizing clocks, deliveries, and pause states.
- Automated end-to-end regression test suite powered by Playwright in `tests/`.
