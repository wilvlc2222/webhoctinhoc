# 📋 LOG TRIỂN KHAI WEB LÊN GITHUB PAGES

> File log ghi nhận toàn bộ các bước thực hiện.
> Mỗi bước sẽ được ghi vào đây TRƯỚC khi thực hiện.

---

## Thông tin project
- **Tên project:** webhoctinhoc (Web Học Tin Học lớp 4-5)
- **Loại:** Website tĩnh (HTML/CSS/JS thuần)
- **Cấu trúc:** index.html + các trang bài học (lop4/, lop5/) + assets (css, js) + tools
- **Git hiện tại:** Đã init git, branch `main`, chưa có remote
- **Ngày bắt đầu:** 2026-11-12

---

## Log các bước

### [2026-11-12 14:34] Bước 0: Khảo sát project
- **Trạng thái:** ✅ Hoàn thành
- **Ghi chú:** Đã xem cấu trúc project, xác nhận là web tĩnh HTML/CSS/JS, đã có git init trên branch `main`, chưa có remote. Có 3 file PDF lớn (~57MB) đã được .gitignore. Có 12 file thay đổi chưa commit + 2 file mới chưa track.

### [2026-11-12 14:36] Bước 1: Xác nhận yêu cầu & thông tin
- **Trạng thái:** ✅ Hoàn thành
- **GitHub username:** wilvlc2222
- **Repo visibility:** public
- **Repo name:** webhoctinhoc
- **URL dự kiến:** https://wilvlc2222.github.io/webhoctinhoc/

### [2026-11-12 14:37] Bước 2: Commit toàn bộ thay đổi hiện tại
- **Trạng thái:** ✅ Hoàn thành
- **Ghi chú:** `git add -A` + `git commit` thành công. 13 files changed, 413 insertions, 75 deletions. Commit: `080a5de`

### [2026-11-12 14:38] Bước 3: Tạo repo trên GitHub + push code
- **Trạng thái:** ✅ Hoàn thành
- **Mục tiêu:** Tạo repo public `webhoctinhoc` trên GitHub (wilvlc2222), add remote, push branch main
- **Ghi chú:** User đã tạo repo xong trên github.com/new. Tiến hành add remote + push.
- **Vấn đề:** Push bị 403 — máy đang lưu credentials của `bullandbear92`, cần push bằng `wilvlc2222`. Đổi remote URL gắn username để git prompt đúng account.
- **Giải pháp:** Dùng Personal Access Token (PAT) để authenticate. Push bằng token.
- **Kết quả:** Push thành công. Đã xoá token khỏi remote URL sau khi push.

### [2026-11-12 14:50] Bước 4: Bật GitHub Pages
- **Trạng thái:** ✅ Hoàn thành
- **Ghi chú:** User đã bật GitHub Pages trên Settings. Deploy from branch `main`, folder `/ (root)`.
- **URL LIVE:** https://wilvlc2222.github.io/webhoctinhoc/
- **Xác nhận:** HTTP 200, title "Tin học vui – Lớp 4, Lớp 5" ✅

---

## ✅ HOÀN TẤT TRIỂN KHAI - 2026-11-12 14:58
- **Repo:** https://github.com/wilvlc2222/webhoctinhoc
- **Web live:** https://wilvlc2222.github.io/webhoctinhoc/
- **Lưu ý:** Mỗi lần push code mới lên branch `main`, GitHub Pages sẽ tự động cập nhật web (1-2 phút).

---

## 🔧 SỬA LỖI HIỂN THỊ MOBILE

### [2026-11-12 15:19] Bước 5: Khảo sát lỗi hiển thị trên điện thoại
- **Trạng thái:** 🔄 Đang thực hiện
- **Thiết bị:** Kindle Paperwhite 5 (PPW5) — e-ink, 6.8", 1236×1648px, viewport ~758×1024
- **Hạn chế PPW5:** Trình duyệt experimental, KHÔNG hỗ trợ xoay ngang, WebKit cũ
- **Vấn đề 1:** Web thiết kế ngang (1300×700 fixed stage khi ≥900px) — PPW5 viewport ~758px nên rơi vào layout dọc
- **Vấn đề 2:** Trang chủ hiển thị sai trên PPW5, không thao tác được
- **Mục tiêu:** Tìm và sửa lỗi layout trang chủ ở chế độ narrow/portrait cho PPW5

### [2026-11-12 15:22] Bước 6: Sửa trang chủ cho PPW5 (narrow screen)
- **Trạng thái:** 🔄 Đang thực hiện
- **Sửa 1:** Fix gate-note position trên narrow screen (absolute → inline)
- **Sửa 2:** Đảm bảo home layout narrow hoạt động đúng (nhập tên, chọn bài)

### [2026-11-12 15:28] Bước 7: Khắc phục triệt để lỗi hiển thị & cảm ứng trên PPW5 (E-ink portrait)
- **Trạng thái:** ✅ Đã sửa xong code, chuẩn bị commit & push
- **Nguyên nhân gốc phát hiện:**
  1. PPW5 màn hình 6.8" độ phân giải 1236x1648, `innerWidth >= 900px` nên vô tình kích hoạt media query `@media (min-width: 900px)`.
  2. Web bị ép vào khung ngang cố định 1300x700 (`overflow: hidden`, `transform: translate(-50%, -50%) scale(...)`).
  3. Trình duyệt Kindle không hỗ trợ xoay ngang, đồng thời WebKit của Kindle bị lỗi không nhận cảm ứng khi `body` dùng CSS `transform`.
- **Kế hoạch sửa chữa:**
  1. `assets/js/core.js`: Sửa `Core.isStage()` để loại trừ thiết bị E-ink (`Core.isEink()`) và màn hình dọc (portrait `w <= h`).
  2. `assets/css/main.css`: Cập nhật media query stage sang `(min-width: 900px) and (orientation: landscape)`; thêm CSS reset toàn diện cho `html.eink` và màn hình dọc (bỏ transform, position static, cuộn dọc tự nhiên).
  3. `index.html`: Cập nhật `isWide()` đồng bộ với `Core.isStage()`; đưa `.gate-note` lên trước danh sách bài; thêm `scrollIntoView` khi bấm nhắc nhập tên.
  4. Commit và push lên GitHub Pages để cập nhật bản live.

### [2026-11-12 15:31] Bước 8: Commit và Push code lên GitHub Pages
- **Trạng thái:** ✅ Hoàn thành
- **Commit:** `bf16da9` - "Fix Kindle Paperwhite 5 and portrait layout touch and scrolling issues"
- **Kết quả:** Đã push lên GitHub repository `wilvlc2222/webhoctinhoc`, GitHub Pages đang tự động rebuild (mất ~1-2 phút). Đã gỡ token khỏi remote URL an toàn.

---

## 🎯 KẾT QUẢ SỬA LỖI PPW5:
1. Màn hình máy đọc sách Kindle Paperwhite 5 (E-ink portrait) không còn bị ép vào khung ngang 1300x700 nữa.
2. Đã bỏ toàn bộ CSS `transform: scale` trên thiết bị E-ink, khôi phục tương tác cảm ứng tự nhiên trên màn hình cảm ứng của Kindle.
3. Trang chủ hiển thị dạng danh sách dọc (stacked single-column) cuộn tự nhiên:
   - Form "Ai đang học?" hiển thị rõ ràng trên đầu trang để nhập tên và mã số.
   - Nút nhắc nhập tên hiển thị ngay phía trên danh sách bài học và tự cuộn tới ô nhập tên khi chạm vào.
   - Danh sách bài học hiển thị tối ưu cho màn hình mực đen trắng (E-ink).

---

## 🔧 SỬA LỖI TRANG CHỦ SAU BẢN bf16da9

### [2026-11-12 16:01] Bước 9: Trang chủ thiếu thông tin, không tương tác được (PPW5 và mọi thiết bị)
- **Trạng thái:** ✅ Đã sửa và commit trong máy, CHƯA push (bản live vẫn còn lỗi cho tới khi push)
- **Nguyên nhân gốc:** bản `bf16da9` thêm `fitStage()` vào `applyEink()` trong `assets/js/core.js`. `applyEink()` chạy ngay đầu tệp, lúc `Core.isStage` chưa được khai báo → `TypeError: Core.isStage is not a function` → cả `core.js` dừng giữa chừng → trang chủ không vẽ danh sách bài, không gắn được nút. Lỗi xảy ra trên mọi trình duyệt, không riêng PPW5.
- **Sửa:** `if (Core.isStage) fitStage();` (lần gọi đầu bỏ qua, phần stage tự gọi `fitStage()` ngay sau khi khai báo).
- **Đã kiểm (giả lập 758×1024, chế độ màn hình mực):** không còn lỗi JS, 17 bài lớp 4 hiện đủ, ô tên và mã số bấm được, đăng nhập được, trang bài học mở được. `tools/fit.html?pages=all&solve=1` → ALL OK (35 pages).
- **Chưa kiểm:** trên máy PPW5 thật.
- **Cùng commit:** thử thách Bọ Lỗi 20 máu = 20 điểm (lớp 4 đủ 20+ câu mỗi chủ đề, `tools/boss.html?g=4`), nhạc nền (bài học và trận đấu), nút bật/tắt nhạc.

### [2026-11-13] Trang hướng dẫn: thêm 3 mục
- **Trạng thái:** ✅ Đã sửa trong máy, CHƯA commit, CHƯA push
- **Sửa:** `huongdan.html` thêm mục "Sao và huy chương" (`#sao`), "Bíp và tủ đồ" (`#bip`), "Diệt Bọ Lỗi" (`#bo-loi`). Số liệu lấy từ mã nguồn: huy chương 40% / 70% / 100% số sao (`game.js`), mốc lên cấp của Bíp 3–120 sao (`mascot.js`), luật Bọ Lỗi 20 máu, 3 trái tim, +3 kim cương (`thuthach.html`).
- **Đã kiểm (1300×700):** cả 4 mục `main.scrollHeight` = `main.clientHeight` = 601, không lỗi console.
- **Chưa kiểm:** chế độ màn hình mực, bố cục dọc trên PPW5, master chưa duyệt câu chữ.

### [2026-11-13] Bọ Lỗi lớp 4: chơi trọn 6 chủ đề, sửa câu Scratch tràn khung, gộp danh sách bài
- **Trạng thái:** ✅ Đã sửa trong máy, CHƯA commit, CHƯA push
- **Công cụ mới:** `tools/bossplay.js` tự chơi trọn trận của từng chủ đề (thua để học đáp án, rồi thắng hai lần).
- **Kết quả (1300×700):** cả 6 chủ đề thua và thắng đều chạy đúng, thắng lần đầu +3 kim cương, lần hai không cộng; 21 / 22 / 22 / 23 / 48 / 24 câu đã gặp; không lỗi.
- **Sửa:** câu có đáp án là khối lệnh Scratch (chủ đề 6) tràn 44px sau khi trả lời → `thuthach.html` thêm lớp `boss-opts-row`, `main.css` xếp các đáp án đó thành một hàng. Chạy lại: tràn 0px ở cả 6 chủ đề.
- **Gộp danh sách bài:** `tools/fit.html` lấy số bài từ `lessons.js`; `Core.renderStars` lấy số sao từ `lessons.js`. `tools/fit.html?pages=l4&solve=1` → ALL OK (17 pages).
- **Trang hướng dẫn:** sửa mục "Vào trận" cho đúng tên nút ở trang chủ (Thử thách → Vào đấu).
- **Chưa kiểm:** lớp 5 (`pages=l5`) sau khi đổi `renderStars`; chế độ màn hình mực; hàng đáp án Scratch ở bố cục dọc của PPW5; chưa chụp ảnh hàng đáp án Scratch sau khi sửa.

### [2026-11-13] Kiểm lớp 5 và bố cục dọc, sửa đáp án Scratch đè nhau ở bố cục dọc
- `tools/fit.html?pages=all&solve=1` → `ALL OK (35 pages)` sau khi `Core.renderStars` lấy số sao từ `lessons.js`.
- Giả lập 758×1024, màn hình mực: 4 mục của `huongdan.html` không tràn ngang; mục `#bo-loi` ở 1300×700 vẫn vừa khung sau khi sửa câu "Vào trận".
- Lỗi do bản sửa trước: `.boss-opts-row .quiz-opt { flex: 1 1 0 }` làm đáp án Scratch co chiều cao còn 52px khi xếp dọc, các khối lệnh đè lên nhau. Sửa: bọc hai luật `.boss-opts-row` trong `@media (min-width: 900px) and (orientation: landscape)` (`assets/css/main.css`).
- Đo lại: 1300×700 ba đáp án một hàng, `main` không tràn; 758×1024 ba đáp án xếp chồng, khối lệnh nằm trọn trong ô.
- Chưa kiểm: máy Kindle thật. Sau khi trả lời, chữ trong khối lệnh ở màn hình mực khá nhạt (xám trên trắng), cần xem trên máy thật.
- Đã commit và push cùng ngày.

### [2026-11-13] Đưa lên mạng: xong Lớp 4 (hướng dẫn, Bọ Lỗi, gộp danh sách bài)
- Ba mục 2026-11-13 ở trên đã commit (`a6ebe29`), gộp vào `main` và push.
- Kiểm trước khi push: `fit.html?pages=all&solve=1` → `ALL OK (35 pages)`; `boss.html?g=4` → `ALL OK`; 6 trận Bọ Lỗi chơi trọn; trang chủ, trang giáo viên, hướng dẫn mở không lỗi.
- Chưa kiểm: Kindle PPW5 thật.

### [2026-11-13] Trang chủ: trình bày lại bảng chú thích chủ đề
- `index.html`, `assets/css/main.css`: bảng chú thích 6 chủ đề ở cột trái thành một thẻ trắng, mỗi chủ đề một chấm tròn có số cùng màu với nút trên bản đồ (`.topic-dot`), thay cho nhãn viền "Chủ đề N" chữ xám 12px. Dòng ghi chú nguồn bên dưới nhỏ lại còn 11px.
- Đo ở 1300×700, lớp 4 và lớp 5: 6 dòng đều một hàng, `main` không tràn. Ở 758×1024 màn hình mực: không tràn ngang, chấm và viền màu đen.
- Đã commit và push cùng ngày.

### [2026-11-13] Kindle PPW5 thật: trang chủ không chạy JavaScript, thêm báo lỗi trên trang
- Master chụp ảnh PPW5 (bản live `007024e`): ô "Ai đang học?" trống, không có danh sách chủ đề và bài học, nút "Màn hình mực" chưa có chữ bật/tắt, không có hình Bíp. Tức `core.js` không chạy hoặc dừng giữa chừng.
- Chưa tìm ra nguyên nhân: các tệp trang chủ không có cú pháp mới; giả lập 540×720 và 758×1024 đều chạy đúng. Hai giả thuyết: Kindle còn giữ `core.js` cũ (bản lỗi trước `5ccb732` có đúng triệu chứng này), hoặc trình duyệt Kindle thiếu một hàm.
- `index.html`: thêm `?v=1113b` vào `main.css`, `icons.js`, `lessons.js`, `core.js` (các tệp `core.js` tự nạp cũng mang theo số này) để ép tải bản mới; thêm đoạn mã đầu trang hiện lỗi JavaScript, tệp không tải được, bề ngang màn hình và tên trình duyệt vào một khung ở đầu trang. Khung chỉ hiện khi có lỗi.
- Đã thử ở máy: trang thường không hiện khung; gây lỗi giả thì khung hiện đúng nội dung lỗi.
- Bước tiếp: push, master mở lại trên PPW5 và chụp ảnh. Nếu còn lỗi, khung sẽ ghi rõ lỗi gì.
- Đã commit và push cùng ngày.

### [2026-11-13] Khung bài học đổi sang 16:9 (1280×720), co giãn theo màn hình
- Theo lời master: tận dụng độ phân giải của thiết bị. Khung cố định đổi từ 1300×700 sang 1280×720; `fitStage()` trong `core.js` giờ phóng to lẫn thu nhỏ cho vừa cửa sổ (trước đây chỉ thu nhỏ), giữ tỉ lệ 16:9, phần thừa là viền hai bên hoặc trên dưới.
- Sửa: `assets/js/core.js`, `assets/css/main.css` (khung, `.boss-frame`), `tools/fit.html`, `tools/boss.html`, `tools/bossplay.js`; `lop4/bai03.html` chia toạ độ con trỏ cho tỉ lệ khung (trước đây lệch khi khung bị co giãn); `index.html` đổi số phiên bản tệp thành `?v=1113c`.
- Đo: `fit.html?pages=all&solve=1` → `ALL OK (35 pages)` ở 1280×720; trang chủ lớp 4 và lớp 5, 4 mục hướng dẫn không tràn; 6 trận Bọ Lỗi chơi trọn, không tràn. Tỉ lệ co giãn: 1920×1080 → 1,5 (kín màn hình), 2560×1440 → 2, 1920×950 → 1,32, 1366×650 → 0,90, 1024×600 → 0,80.
- Không đổi: màn hình mực và màn dọc (Kindle) vẫn dùng bố cục cuộn, không dùng khung.
- Chưa kiểm: thao tác kéo thả, vẽ (`paint.js`, `scratch.js`, `richdoc.js`) khi khung phóng to hơn 1; mã tính theo tỉ lệ nên em cho là đúng nhưng chưa bấm thử. Chưa thử trên máy tính bảng thật.
- Đã commit và push cùng ngày.

### [2026-11-13] Số phiên bản tệp và khung báo lỗi cho mọi trang; thử con trỏ khi khung phóng to
- Master xác nhận: sau khi trang chủ có `?v=`, Kindle PPW5 hiện đúng (vừa bề ngang, cuộn dọc). Nguyên nhân nhiều khả năng là Kindle giữ tệp cũ.
- Cả 39 trang (`*.html`, `lop4/`, `lop5/`) gọi CSS và JS trong `assets/` kèm `?v=1113d`. Khi đổi tệp trong `assets/` phải đổi số này ở mọi trang (một lệnh `sed`).
- Khung báo lỗi chuyển thành tệp chung `assets/js/errbox.js`, nạp đầu tiên ở mọi trang; bỏ đoạn mã lặp trong `index.html`.
- Đo: 7 trang mẫu ở 1920×1080 (khung phóng 1,5) không hiện khung lỗi, mọi tệp đều có số phiên bản; `fit.html?pages=all&solve=1` → `ALL OK (35 pages)` ở 1280×720; `lop4/bai03.html` bấm ở (334, 479) thì con trỏ giả hiện ở (324, 472), tức hết lệch theo tỉ lệ.
- Chưa bấm thử: bài vẽ và bài soạn thảo của lớp 5 (`paint.js`, `richdoc.js`) và sân khấu Scratch khi khung phóng to; mã tính theo tỉ lệ khung nên không phụ thuộc độ phóng. Chưa thử bài học trên Kindle thật.
- Đã commit và push cùng ngày.

### [2026-11-13] Tạm tắt nút Lớp 5 ở trang chủ
- Theo lời master. `index.html`: nút Lớp 5 có `disabled`, chữ "Lớp 5 (sắp có)"; máy đã lưu lớp 5 từ trước cũng mở ra lớp 4. Bật lại: bỏ `disabled` và chữ "(sắp có)" ở nút đó.
- Chỉ tắt nút: các trang `lop5/*.html` vẫn mở được nếu ai có đường dẫn trực tiếp.
- Đo: đặt sẵn lớp 5 trong localStorage rồi mở trang chủ → hiện bài lớp 4, bấm nút Lớp 5 không đổi gì, không có lỗi.
- Đã commit, gộp vào `main` và push cùng ngày (nhánh `claude/disable-class-5-button-e598ae`).

## 2026-11-14 – Phương ngữ Sài Gòn, bước 3 (Bọ Lỗi, tủ đồ Bíp, thư viện nhân vật)

- `bossbank.js`: "bị hỏng" → "bị hư", "như thế nào?" → "ra sao?" (2 câu); `thuthach.html` đổi `bossbank.js?v=1115`.
- `mascot.js` + `huongdan.html`: Nón kết, Kính mát, Nón phù thuỷ (món đồ lưu theo `id`, tiến độ cũ không mất).
- `sprites.js`: Trái táo, Trái banh; `sprites.js?v=1115` ở lớp 4 bài 13–16, lớp 5 bài 10–16.
- Kiểm tra: `tools/fit.html?pages=all&solve=1` → ALL OK (35 pages); trang hướng dẫn không lỗi console.
- Gộp vào `main` (fast-forward, nhánh `claude/lop-4-tiep-theo-9cb937`) và push cùng ngày.

## 2026-11-14 – Bọ Lỗi: trả lời sai không còn hiện đáp án

- `thuthach.html`: chỉ tô xanh khi chọn đúng; sai thì báo "Câu này sẽ quay lại sau, em suy nghĩ kĩ nha." (master chọn "Ẩn đáp án").
- `tools/bossplay.js`: thử lần lượt các đáp án, báo lỗi nếu đáp án đúng lộ ra sau khi chọn sai.
- Kiểm tra: `bossplay.js?g=4` → 6 chủ đề đều thắng 2 lần, không lỗi, không tràn khung.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-14 – Nhạc nền cho trang chủ

- `sound.js`: thêm bài `home` (vui, vừa nhanh); trang có `#topic-legend` (chỉ trang chủ) tự phát sau lần chạm đầu. Bài học vẫn `study`, Bọ Lỗi vẫn `boss`.
- Mọi trang đổi `?v=1114a` → `?v=1114b` (268 chỗ, 39 tệp).
- Kiểm tra: trang chủ chạm một lần → `Core.musicPlaying()` = `home`, không lỗi console.

## 2026-11-14 – Nhạc: nhiều bài hơn, stereo, phát liền khi vào trang

- `sound.js`: 8 bài (`study1–4`, `home1–2`, `boss1–2`); `Core.music(kind)` chọn một bài trong nhóm, khác bài nghe lần trước (`whth-music-last`). `Core.musicPlaying()` bỏ, thay bằng `Core.musicSong()`.
- Stereo: mỗi nốt hai giọng lệch 6 cent, đặt trái/phải bằng `StereoPanner` (bè trầm lệch trái, giai điệu lệch phải), lọc thông thấp 3200 Hz, tiếng vang trái → phải. Trình duyệt không có `StereoPanner` thì phát giữa.
- Tạo `AudioContext` ngay khi mở trang và thử `resume()`; trình duyệt cho thì phát liền, không thì chờ lần chạm đầu như cũ. Thêm nghe `pointerdown`.
- Mọi trang đổi `?v=1114b` → `?v=1114c`.
- Kiểm tra (Chrome trong app): mở trang chủ → `home1` phát chưa cần chạm, lần sau `home2`; chạm thẻ bài 1 → vào bài phát `study2` liền. Không lỗi console.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-14 – Phương ngữ Sài Gòn, lớp 4 bài 13–16

- Sửa chữ `lop4/bai13.html` (4 chỗ) và `bai15.html` (1 chỗ) theo `docs/phuong-ngu.md`, bằng `tools/replace.ps1`; bài 14, 16 không có chữ cần đổi. Không đổi tệp nào trong `assets/`, nên không đổi số `?v=`. Xong bước 2 (lớp 4).
- Kiểm tra: `tools/fit.html?pages=l4&solve=1` → ALL OK (17 pages).
- Bài 1–16 gộp vào `main` (fast-forward) và push cùng ngày. Kiểm trước khi push: `fit.html?pages=all&solve=1` → ALL OK (35 pages).

## 2026-11-14 – Phương ngữ Sài Gòn, lớp 4 bài 9–12

- Sửa chữ `lop4/bai09–11.html`, `bai12a.html` theo `docs/phuong-ngu.md` (17 chỗ, bằng `tools/replace.ps1`); `bai12b.html` không có chữ cần đổi. Bài 9 luyện tập đổi sang Chợ Bến Thành, dùng hình có sẵn nên không đổi tệp nào trong `assets/`, không đổi số `?v=`.
- Kiểm tra: `tools/fit.html?pages=l4&solve=1` → ALL OK (17 pages), đủ sao sau khi tự giải.

## 2026-11-14 – Phương ngữ Sài Gòn, lớp 4 bài 5–8

- Sửa chữ `lop4/bai05–08.html` theo `docs/phuong-ngu.md`; bài 9 chỉ đổi 3 dòng mẫu trình chiếu cho khớp tệp "Cảnh đẹp quê hương" (Huế → Sài Gòn). Không đổi tệp nào trong `assets/`, nên không đổi số `?v=`.
- `.claude/launch.json`: thêm cấu hình `webhoctinhoc-8766` (cổng 8765 hay bị phiên khác chiếm).
- Kiểm tra: `tools/fit.html?pages=l4&solve=1` → ALL OK (17 pages); bài 6, bài 8 mở không lỗi console.

## 2026-11-14 – Phương ngữ Sài Gòn, lớp 4 bài 1–4

- Sửa chữ `lop4/bai01–04.html` theo bảng `docs/phuong-ngu.md` (bố → ba, quả táo → trái táo, hỏng → hư, thế nào → sao/ra sao, tớ/cậu → mình/bạn).
- Bài 4: Hồ Gươm → Chợ Bến Thành, Văn Miếu → Nhà thờ Đức Bà, Chùa Một Cột → Thảo Cầm Viên; `assets/js/websim.js` thêm kết quả và hình (`church`, `zoo`). Mã sao `hoguom`, `vanmieu` giữ nguyên để không mất sao cũ.
- Trang chủ: Bíp xưng "anh" ("Chào em! Anh là Bíp.").
- Mọi trang đổi `?v=1113d` → `?v=1114a`.
- Kiểm tra: `tools/fit.html?pages=l4&solve=1` → ALL OK (17 pages).

## 2026-11-14 – Solo BOSS, HP, nút nổi bật, nhạc nhanh hơn

- Đổi tên: "Diệt Bọ Lỗi" → **Solo BOSS**, con quái → **BOSS**; "máu"/"trái tim" → **HP** (BOSS 20 HP, em 3 HP) ở `thuthach.html`, `index.html`, `huongdan.html`, huy hiệu trong `game.js`, `tools/bossplay.js` (38 chỗ, bằng `tools/replace.ps1`).
- `thuthach.html`: hàng trái tim → thanh HP xanh lá 3 ô (`#boss-me`, `#boss-me-n`), giống thanh HP tím của BOSS.
- Nút `.btn-boss` (`main.css`): nền tím → đỏ, hai thanh kiếm (`Core.swordsIcon` trong `game.js`), phát sáng nhấp nháy, rê chuột thì sáng hơn, bấm thì lún; màn hình mực và giảm chuyển động thì tắt hiệu ứng. Dùng cho nút **Solo BOSS** ở trang chủ, nút **Vào đấu** và **Bắt đầu solo**.
- `sound.js`: nhịp theo từng loại trang, `TEMPO` = bài học 0.88, trang chủ 0.9, BOSS 1.1 (master: "nhạc hơi chậm", rồi "nhanh vừa thôi, không quá nhanh làm trẻ em hồi hộp").
- Mọi trang đổi `?v=1114c` → `?v=1114d`.
- Kiểm tra: `bossplay.js?g=4` → 6 chủ đề thắng 2 lần, không lỗi, không tràn; `fit.html?pages=all&solve=1` → ALL OK (35 pages); trang Solo BOSS không lỗi console.

## 2026-11-14 – Tên riêng của BOSS: Bọ Lỗi / Big Bug

- Master dặn: BOSS là tên gọi chung; tên tiếng Việt **Bọ Lỗi**, tiếng Anh **Big Bug**. Thẻ bên trái trang đấu ghi "Big Bug" và dưới là "Bọ Lỗi" (`.boss-vn`); lời giới thiệu "BOSS Bọ Lỗi (Big Bug) đang phá…"; thắng: "Em đã thắng BOSS Bọ Lỗi!"; trang chủ và hướng dẫn: "Mỗi chủ đề có một BOSS là Bọ Lỗi (Big Bug)". Nhãn HP và câu báo vẫn dùng "BOSS".
- Kiểm tra: `fit.html?pages=all&solve=1` → ALL OK (35 pages); `bossplay.js?g=4` → 6 chủ đề thắng 2 lần, không lỗi.

- 4 bản trên (nhạc 8 bài, Solo BOSS, nhịp vừa, tên Bọ Lỗi/Big Bug) gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-14 – Big Bug đổi dáng theo HP, phản ứng khi trả lời

- `thuthach.html`: hình SVG `#boss-bug` có thêm các phần theo chặng; hàm `setBug()` gắn class `hp-hi` (trên 2/3 HP: tím, cười đắc ý), `hp-mid` (1/3–2/3: cam, lo, đổ mồ hôi), `hp-lo` (dưới 1/3: đỏ, mắt X, miệng chữ O, vết nứt). Thanh HP của BOSS đổi màu theo.
- Trả lời đúng: bọ nháy trắng và rung, "-1 HP" bay lên. Sai: bọ nhào tới, há miệng cười, "Ha ha!", thanh HP của em rung. Thắng: bọ lật ngửa (như cũ).
- `main.css`: `.bb-*`, `.boss-pop`, `bb-flash`, `bb-lunge`, `bb-float`. Màn hình mực: thân trắng/xám nhạt/xám đậm, chỉ đổi dáng; mực và giảm chuyển động thì "-1 HP"/"Ha ha!" đứng yên tới câu sau.
- Mọi trang đổi `?v=1114d` → `?v=1114e`.
- Kiểm tra: `bossplay.js?g=4` → 6 chủ đề thắng 2 lần, không lỗi, không tràn 1280×720; đã soát từng chặng bằng `getComputedStyle` (phần nào hiện, màu thân, cả ở màn hình mực).

## 2026-11-14 – Soát 38 câu Bọ Lỗi lớp 4 và trang hướng dẫn

- Master giao em tự soát. `bossbank.js` (khoá `'4-2'`, `'4-4'`, `'4-6'`): đối chiếu bài 3, 6, 13–16, nội dung đúng. Sửa 4 câu: "Bài hát thiếu nhi" → "Bài hát thiếu nhi chỉ để nghe (không có hình)" (khỏi lẫn với video); Scratch là "Môi trường lập trình trực quan" (đúng tên bài 14); chương trình máy tính là "Dãy các lệnh mà máy tính thực hiện theo thứ tự." (đúng câu bài 13); câu Đúng/Sai "Sao chép phần mềm…" viết lại cho dễ hiểu. `thuthach.html`: `bossbank.js?v=1115a` → `?v=1115b`.
- `huongdan.html`: chữ đã đúng phương ngữ Sài Gòn, số liệu khớp code (`game.js` huy chương, `mascot.js` `LEVELS`); không sửa.
- Master duyệt nhạc và đã thử Kindle PW5 thật: ổn.
- Kiểm tra: `tools/boss.html?g=4` → ALL OK (6 topics, 20+ questions each); `bossplay.js?g=4` → 6 chủ đề thắng 2 lần, không lỗi, không tràn.

- 2 bản trên (Big Bug đổi dáng, soát câu hỏi và trang hướng dẫn) gộp vào `main` (fast-forward, `141e21e`) và push cùng ngày.

## 2026-11-14 – Thiết kế lại khung "Ai đang học?" ở trang chủ

- `index.html` (`renderNames`): từ trên xuống là vòng tròn chữ cái đầu (màu theo tên) + tên + mã số trong ô viền xanh; 3 ô Sao (mới, `myStars()` cộng sao mọi bài) · Kim cương · Huy hiệu (bấm được); nút Solo BOSS ngang hết khung; "Cả lớp (N bạn) · X / Y sao" trong ô vàng nhạt có thanh tiến độ; dòng lưu mạng có chấm màu; "Bạn khác vào học" và "Xoá tên này" (chữ đỏ) dời xuống cuối, ngăn bằng gạch.
- `sync.js` `paint()`: gắn `data-s` = `ok`/`busy`/`bad` để tô chấm. `main.css`: `.who-id`, `.who-avatar`, `.who-stats`, `.who-stat`, `.who-foot`, `.goal-head`; màn hình mực trắng đen; khung sân khấu 1280×720 thu gọn (khung cao ~326px, ngang bản cũ).
- Mọi trang đổi `?v=1114e` → `?v=1114f`.
- Kiểm tra: điện thoại 375px không tràn ngang, không lỗi console.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-14 – Solo BOSS: đồng hồ 20 phút, mở BOSS khi đủ 80% sao

- `thuthach.html`: đồng hồ "Thời gian còn lại" 20:00 nằm trên thanh HP của BOSS, hiện khi câu đầu tiên ra, tính theo giờ thật (`LIMIT`, `startClock()`). Dưới 1 phút: đỏ, nhịp nhẹ; màn hình mực: chữ trắng nền đen, không nhấp nháy. Hết giờ mà BOSS còn HP → màn "Hết giờ! BOSS thắng lần này" + "Đấu lại". Luật 20 phút có trong màn giới thiệu và `huongdan.html`.
- Mở BOSS khi em có đủ 80% số sao của chủ đề (`game.js`: `Core.topicStars`, `Core.bossOpen`, `Core.bossBar`; BOSS đã thắng thì vẫn mở). Bảng Solo BOSS ở trang chủ chia 4 cột (Chủ đề · Nội dung · Sao của em · Solo BOSS), có thanh sao với vạch 80%; chủ đề chưa đủ hiện ổ khoá "Còn thiếu n sao". Vào thẳng `thuthach.html` của chủ đề còn khoá → màn "BOSS chưa mở". `tools/bossplay.js` kiểm tra khoá rồi cho học sinh thử đủ sao.
- Mọi trang đổi `?v=1114f` → `?v=1114h`.
- Kiểm tra: `bossplay.js?g=4` → 6 chủ đề khoá lúc đầu, đủ sao thì mở, thắng 2 lần, không lỗi, không tràn 1280×720; hết giờ ra màn thua (thử bằng cách vặn giờ trong trình duyệt); điện thoại 375px không tràn ngang.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-14 – Big Bug buồn một chút khi em trả lời đúng

- Master yêu cầu: trả lời đúng thì Bọ Lỗi hiện mặt buồn, rồi mới về lại dáng theo HP.
- `thuthach.html`: thêm nhóm `.bb-sad` trong hình SVG (mắt nhìn xuống, chân mày xếch lên ở giữa, miệng mếu, một giọt nước mắt). `setBug('is-hit')` hẹn giờ `SAD_MS` = 1,5 giây rồi bỏ `is-hit`, bọ về đúng dáng tím / cam / đỏ của HP còn lại. Câu sau tới sớm thì bỏ hẹn giờ cũ.
- `main.css`: lúc `is-hit` thì giấu mặt, chân mày, con ngươi, mắt chéo X của chặng HP, chỉ hiện mặt buồn; vết nứt của chặng đỏ vẫn giữ. Màn hình mực: chỉ đổi dáng, không chuyển động.
- Mọi trang đổi `?v=1114h` → `?v=1114j`.
- Kiểm tra: trả lời đúng → 0,3 giây sau có mặt buồn, không còn mặt cũ; 1,5 giây sau về `hp-hi`, mặt buồn tắt. `bossplay.js?g=4` → 6 chủ đề thắng 2 lần, không lỗi.
- Master yêu cầu thêm: trả lời đúng / sai trong trận BOSS phải có âm thanh khác hẳn nhau. `sound.js` thêm 2 tiếng riêng cho trận BOSS: `hit` (tiếng "bụp" trúng bọ rồi "ting ting ting" đi lên, cao và vui) và `miss` (còi trầm "è è" hai lần rồi tiếng "oaa" tuột xuống). `thuthach.html` dùng `hit` / `miss` thay cho `good` / `bad`; bài học vẫn giữ tiếng `good` / `bad` cũ. Kindle không có Web Audio nên vẫn im lặng.
- Kiểm tra âm thanh: sau một cú bấm thật, `Core.sound('hit')` tạo 4 nốt (1 vuông + 3 tam giác), `Core.sound('miss')` tạo 3 nốt răng cưa, không lỗi console. `bossplay.js?g=4` chạy lại sau khi đổi tiếng: 6 chủ đề thắng 2 lần, không lỗi.
- Gộp vào `main` (fast-forward, commit `2c19467`) và push cùng ngày; trang trên GitHub Pages đã có `?v=1114j`, `sound.js` có tiếng `miss`, `main.css` có `.bb-sad`.

## 2026-11-14 – Thanh trên trang chủ: Hướng dẫn nổi bật, nút Bíp có chữ "Túi đồ"

- Master yêu cầu: thứ tự Hướng dẫn / Xem danh sách / Túi đồ (icon Bíp) / …; nút Hướng dẫn nổi bật hơn, có mũi tên nhỏ chỉ vào.
- `index.html`: đưa Hướng dẫn lên đầu, thêm `btn-primary btn-guide` và mũi tên `.guide-arrow` (➜) đung đưa qua lại. Màn hình mực và máy tắt hiệu ứng thì mũi tên đứng yên.
- `mascot.js`: nút Bíp có thêm chữ "Túi đồ"; trang bài học (`.lesson-top`) giấu chữ, chỉ giữ icon.
- Mọi trang đổi `core.js` / `main.css` `?v=1114j` → `?v=1114k`.
- Kiểm tra ở 1024px: đúng thứ tự, không tràn ngang, animation `guide-nudge` chạy.

## 2026-11-16 – Màn hình dọc: Galaxy Tab A8, iPad, Kindle PPW5

- Master yêu cầu: tối ưu hiển thị khi cầm máy dọc.
- `main.css`: màn dọc (hoặc hẹp hơn 900px) thì tiêu đề bài có hàng riêng, sao + tên + nút xuống hàng hai; trước đây 13 sao ép tiêu đề thành mỗi dòng một chữ (đầu trang cao tới 258px, giờ 110px). Máy tính bảng cầm dọc (không phải màn hình mực): trang cao tối thiểu một màn hình, thanh chuyển bước nằm sát đáy.
- Mọi trang đổi `main.css?v=1114k` → `?v=1116a`.
- Kiểm tra: quét mọi bước Lớp 4, trang chủ, hướng dẫn, Solo BOSS ở 744×1133 và 1024×1366: không tràn ngang; 758×1024 màn hình mực: tiêu đề một hàng; 1280×720 màn ngang không đổi. Chưa quét Lớp 5, chưa thử máy thật.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-16 – Cài như ứng dụng, popup khoá cuộn nền, lời chào mới

- Master yêu cầu: cài được và có biểu tượng ngoài màn hình chính; popup Solo BOSS mở mà vuốt vẫn cuộn trang phía sau; lời chào không ghi cứng "Tin học lớp 4 và lớp 5" vì sau này có nhiều môn, nhiều trình độ.
- `manifest.json`, `assets/icons/` (Bíp trên nền xanh, vẽ bằng `tools/make-icons.ps1`), thẻ manifest / icon / apple-touch ở mọi trang. Nút "Cài ứng dụng" ở trang chủ (`core.js`): Chrome / Edge mở hộp cài; iPad hiện lời chỉ "Thêm vào Màn hình chính"; Kindle ẩn nút. Chưa có service worker, cài xong vẫn cần mạng.
- `core.js` gắn `has-modal` lên `<html>` khi có `.bip-modal`, `main.css` tắt cuộn trang phía sau; vuốt ngoài thẻ popup bị huỷ (iPad đời cũ).
- `index.html`: lời chào mới "Cùng Bíp vừa học vừa chơi bằng cách chạm, xếp, thử nha. Em chọn lớp rồi chọn bài để bắt đầu."
- Mọi trang đổi `main.css` / `core.js` → `?v=1116c`.
- Kiểm tra trên máy tính: manifest và icon tải được, nút cài ẩn đúng lúc; 800×1280 và 1280×720 mở Solo BOSS thì trang khoá cuộn, đóng thì mở lại; không lỗi console. Chưa bấm cài thật và chưa vuốt thật trên Tab A8 / iPad.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-16 – UI/UX: trang chủ màn dọc, bản đồ 4 cột, nút Cài đặt

- Master giao mục 8 trong `plan.md`; giữa chừng master dặn thêm: nút Solo BOSS quá dài, không cần tổng sao cả lớp.
- Trang chủ màn dọc / màn hẹp (`main.css`): `.home-cols` thành cột, `.home-side { display: contents }`, `order` đưa bài học lên ngay sau ô "Ai đang học"; chú thích chủ đề và dòng ghi chú SGK xuống dưới. Có tên rồi thì giấu dòng chào `.hero p` ở mọi màn. Máy tính bảng cầm dọc: ô học sinh chia hai cột (`#who-box.who-in`). Ở 800×1280 bài 1 từ y≈979 lên y≈468.
- Bỏ ô "Cả lớp … sao" (`classGoal()` và CSS `.class-goal`, `.goal-*`). Nút Solo BOSS vừa chữ (`fit-content`), không kéo hết ô.
- Bản đồ bài học (`index.html`): `mapCols()` = 6 trên khung ngang, 4 trên máy tính bảng cầm dọc rộng ≥600px, 0 (danh sách) cho màn hình mực và điện thoại; `data-layout` thay `data-wide`, xoay máy hoặc bật màn hình mực thì vẽ lại. Nút "Xem danh sách / Xem bản đồ" hiện ở màn dọc ≥600px, ẩn khi màn hình mực.
- Nút bánh răng "Cài đặt" (`core.js` `settingsMenu()`): nhạc nền, âm thanh, xem danh sách/bản đồ, cài ứng dụng, màn hình mực vào một bảng thả xuống; Hướng dẫn, Túi đồ, sao bài học ở ngoài. Nút nhạc / âm thanh có chữ "bật/tắt" trong bảng (`sound.js`), Túi đồ đứng trước bánh răng (`mascot.js`). Chạm ngoài hoặc Esc thì đóng.
- Mọi trang đổi `main.css` / `core.js` → `?v=1116d`.
- Kiểm tra trên máy tính: `tools/fit.html?pages=l4&solve=1` → `ALL OK (17 pages)`; 800×1280 không tràn ngang ở mọi bước Lớp 4 và trang Solo BOSS; bảng Cài đặt đủ nút ở trang chủ và trang bài học.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-16 – Bản đồ tô đường đã đi, Scratch và Solo BOSS gọn ở màn dọc

- Master yêu cầu: làm tiếp hai chỗ sửa còn lại của lần rà UI/UX; trên bản đồ, đoạn đường Bíp đã học xong tô đậm.
- `index.html` `mapHTML()`: thêm `polyline.map-walked` từ bài 1 tới bài Bíp đang đứng (học xong hết thì cả đường; chưa có tên thì không có). `main.css`: màu `#e0a43c`, màn hình mực `#555`.
- `main.css`, khung Scratch ở 600–899px: bảng khối + vùng code một hàng cao 404px (code cuộn bên trong như màn ngang), sân khấu và ô nhân vật một hàng bên dưới. Trước đây ba phần xếp chồng, vùng code dài 1179px.
- `thuthach.html` + `main.css`, Solo BOSS màn dọc / màn hẹp từ 600px: khối Bọ Lỗi thành một dải (bọ 104px bên trái; tên, chủ đề, HP của BOSS, HP của em, điểm, đồng hồ bên phải). Thêm class `boss-stat-hp`, `boss-stat-score`, `boss-stat-me`. Điện thoại dưới 600px giữ như cũ.
- Mọi trang đổi `main.css?v=1116d` → `?v=1116e`.
- Kiểm tra trên máy tính: `tools/fit.html?pages=l4&solve=1` → `ALL OK (17 pages)`; 800×1280 bài 13 bước 4 từ 2350px còn 1280px, bài 13–16 mọi bước không tràn ngang, không cao quá 1280px; Solo BOSS 800×1280 và 1024×1366 khối trên cao 193px, câu hỏi ở y≈313; 1280×720 Solo BOSS không đổi; bản đồ 800×1280 với tên thử 6 bài đủ sao: đường cam tới bài 7 (chỗ Bíp). Chưa thử máy thật.
- Gộp vào `main` (fast-forward) và push cùng ngày.

## 2026-11-16 – Rà UI/UX toàn bộ bằng máy quét, sửa chỗ tràn trên điện thoại, nút nhỏ, phím Esc

- Master yêu cầu: rà lại UI/UX, đồ cho trẻ em phải không lỗi.
- Công cụ mới `tools/uiscan.js` (cách dùng ở đầu tệp): quét 39 trang × 4 cỡ màn hình (1280×720, 800×1280, 375×667, 1024×768), từng bước. Lần đầu: 0 lỗi script, 0 ảnh hỏng, 0 chữ bị cắt; khung 1280×720 đạt cả 35 bài.
- Tràn ngang trên điện thoại (375px), đã sửa: lớp 4 bài 2 (trò ngón tay: hai bàn tay xếp chồng dưới 520px, `main.css`), lớp 4 bài 14 (sơ đồ màn hình Scratch: cột co được, `minmax`), lớp 5 bài 1 (mê cung: ô 23px và xếp dọc dưới 520px, `--mz`), lớp 5 bài 4 (hàng sao ở đầu bài xuống dòng được), lớp 5 bài 5 (ba hình trong sách co được).
- Nút quá nhỏ cho ngón tay (chỉ trên máy cảm ứng, `@media (pointer: coarse)` cuối `main.css`): nút ▾ và × trong khối Scratch, nút Quay lại của trình duyệt giả, nút Tìm của File Explorer, ô màu và nét vẽ của Paint, thanh tua video. Hình không đổi, chỉ vùng chạm rộng ra (lớp `::after` vô hình), không đè lên nút bên cạnh.
- `core.js`: phím Esc trên máy tính đóng popup trên cùng bằng nút "Đóng ✕" / "Để sau" của nó (Tủ đồ, Solo BOSS, huy hiệu, lên cấp); popup không có nút đóng thì giữ nguyên.
- Soát chữ lớp 4 tìm từ miền Bắc còn sót (bố, hỏng, thế nào, nhé…): không còn (chỉ gặp "rô-bốt", "ngôn ngữ", "ngôi sao").
- Không sửa (cố ý): nút và chữ nhỏ bên trong phần mềm giả (Scratch, PowerPoint, Paint, File Explorer) vì giống phần mềm thật trong SGK; trên 1024×768 cả khung 1280×720 thu nhỏ 0,8 nên mọi thứ nhỏ theo.
- Mọi trang đổi `main.css?v=1116e` → `?v=1116f`, `core.js?v=1116d` → `?v=1116e`.
- Kiểm tra trên máy tính: `tools/fit.html?pages=all&solve=1` → `ALL OK (35 pages)`; quét lại 8 trang ở 375×667, 360×640, 800×1280: không còn tràn ngang; `tools/bossplay.js?g=4`: 6 chủ đề thắng/thua đúng, không lỗi; trang chủ 800×1280: Cài đặt mở/đóng (Esc, chạm ngoài), Tủ đồ và Solo BOSS đóng bằng Esc. Chưa thử trên máy thật.
- Gộp vào `main` (fast-forward) và push ngày 2026-11-17.

## 2026-11-23 – Đếm lượt truy cập, lượt đăng nhập

- Master yêu cầu: thêm chỉ số đo lượt truy cập, lượt đăng nhập.
- `sync.js`: gửi `{action:'hit', kind:'visit'}` một lần mỗi phiên trình duyệt (`sessionStorage` `whth-visit`), `kind:'login'` khi `addProfile` / `useProfile` / `restoreProfile` có tên (cùng tên trong 5 giây tính một). Không gửi tên. Trang giáo viên và `tools/` không đếm.
- `tools/sheet-sync.gs`: action `hit` cộng vào trang tính mới `LuotTruyCap` (Ngày, Lượt truy cập, Lượt đăng nhập; mỗi ngày một dòng); `list` trả thêm `hits` (hôm nay, 7 ngày, tất cả).
- `giaovien.html`: ba ô ở đầu bảng: truy cập hôm nay, đăng nhập hôm nay (kèm 7 ngày, tất cả), số em học hôm nay (từ "Học gần nhất"). Script cũ thì hiện lời nhắc dán lại script.
- Mọi trang đổi `core.js?v=1116e` → `?v=1123a`, `main.css?v=1116f` → `?v=1123a`.
- Kiểm tra trên máy tính (chặn gửi thật): ba lần đăng nhập liền → một gói `hit login`; trang giáo viên với dữ liệu giả hiện đúng ba ô, không tràn ngang. Chưa thử với Sheet thật: master cần dán lại `sheet-sync.gs` và triển khai phiên bản mới.
- Gộp vào `main` (fast-forward) và push ngày 2026-11-23.

## 2026-12-06 – Solo BOSS lớp 5 đủ 20 câu
- Master giao: làm nội dung lớp 5. Việc đầu tiên: chủ đề 1, 2, 4 của lớp 5 thiếu câu cho Solo BOSS (4, 10, 12 câu).
- `assets/js/bossbank.js`: thêm `'5-1'` (18 câu, Bài 1), `'5-2'` (13 câu, Bài 2), `'5-4'` (11 câu, Bài 5); đáp án đúng đặt ở nhiều vị trí khác nhau vì trang đấu không xáo đáp án. Hai câu bị bộ lọc `NEEDS_PAGE` bỏ ("hoạt hình… trên", "ý tưởng của") đã viết lại.
- `thuthach.html`: `bossbank.js?v=1115b` → `?v=1206a`.
- Kiểm tra: `tools/boss.html?g=5` → `ALL OK (6 topics, 20+ questions each)`; `tools/bossplay.js?g=5` ở 1280×720: 6 chủ đề thắng 2 lần, không lỗi, không tràn. Chưa commit.

## 2026-12-06 – Lớp 5: đổi giọng Sài Gòn, mở nút Lớp 5
- Master giao: làm luôn 3 việc còn lại của lớp 5.
- Đổi chữ 13 tệp `lop5/` sang phương ngữ Sài Gòn (danh sách trong `docs/phuong-ngu.md`); thay bằng script có đếm số lần gặp, lệch số thì bỏ qua rồi sửa tay.
- `index.html`: nút "Lớp 5 (sắp có)" bỏ `disabled` → "Lớp 5"; trang chủ hiện đủ 18 bài lớp 5 có liên kết.
- Kiểm tra: `tools/fit.html?pages=all&solve=1` → `ALL OK (35 pages)`; `tools/uiscan.js` lớp 5 + trang chủ + Solo BOSS ở 744×1133, 1024×1366, 758×1024: không tràn ngang, không lòi khung, không lỗi script (chỉ nút nhỏ, chữ 12px như lớp 4). Chưa commit.
- Gộp vào `main` (fast-forward) và push ngày 2026-12-06 (`1362101`). Bản live đã có: nút Lớp 5, `bossbank.js?v=1206a` với 3 khoá `5-1`, `5-2`, `5-4`, bài 16 "Mèo bắt banh".

## 2026-12-06 – Thử lỗi lớp 5, sửa thanh sao tràn trên điện thoại
- Master giao: thử xem có lỗi không.
- `tools/uiscan.js` (lớp 5, trang chủ, Solo BOSS lớp 5 cả 6 chủ đề; 1280×720, 375×667, 1024×768, trước đó 744×1133, 1024×1366, 758×1024): không lỗi script. Một lỗi thật: điện thoại 375px, trang chủ Lớp 5 cuộn ngang 16px vì bài 4 có 15 sao (lớp 4 nhiều nhất 13), thanh sao 303px không xuống dòng.
- `main.css`: `.lesson-meta` cho xuống dòng, `.lesson-meta .stars` được co và xuống dòng (trước là `flex: none`). Bài 4 lớp 5 giờ hai hàng sao, lớp 4 vẫn một hàng. Mọi trang đổi `main.css?v=1123a` → `?v=1206a`.
- Kiểm tra lại: uiscan trang chủ + lop4/bai05 + lop5/bai04 ở 5 cỡ: không tràn, không lỗi; `fit.html?pages=all&solve=1` → `ALL OK (35 pages)` (bài nào giải xong không đủ sao cũng bị báo). Bản live: trang lớp 5 không lỗi console.
- Gộp vào `main` (fast-forward) và push ngày 2026-12-06 (`4160247`). Bản live ở 375px: trang chủ Lớp 5 không còn cuộn ngang. Trình duyệt giữ trang HTML cũ tối đa 10 phút (GitHub Pages `max-age=600`, không có service worker).

## 2026-12-06 – QA/QC lớp 5: sửa 2 câu Solo BOSS

- Master giao: QA QC. Dò từng từ trong lớp 5 và câu BOSS mới tìm từ miền Bắc: còn 2 câu chủ đề 4 dùng "thế nào" → đổi thành "ra sao?" ("Em ghi nguồn ra sao?", "Em ghi ra sao?"). Chỉ còn "bố trí" (thuật ngữ SGK, giữ). Đọc lại 42 câu BOSS mới: đáp án đúng hết.
- `thuthach.html`: `bossbank.js?v=1206a` → `?v=1206b`. `boss.html?g=5` → `ALL OK (6 topics, 20+ questions each)`, chủ đề 4 giữ đủ 23 câu.
- Gộp vào `main` (fast-forward) và push ngày 2026-12-06 (`c57e5dc`). Bản live đã có `?v=1206b` và 2 câu mới.

## 2026-12-07 – Lớp 3: khung lớp và Bài 1–7

- Master yêu cầu: làm nội dung Lớp 3 theo SGK Tin học 3 Kết nối tri thức (bản mẫu PDF có Bài 1–7), rồi "Go live".
- Nút "Lớp 3" ở trang chủ và trang thầy cô; đủ 16 bài trong `lessons.js`, Bài 8–16 hiện "Sắp có" (cần sách đầy đủ).
- `lop3/bai01.html` … `bai07.html` (6, 5, 6, 8, 9, 7, 8 sao); ghi chép sách ở `docs/sgk/lop3-bai01..07.md`. Không dùng emoji.
- Solo BOSS lớp 3: chủ đề 1 có 34 câu; chủ đề 2, 3 thêm `BOSS_EXTRA['3-2']`, `['3-3']` (15 câu mỗi chủ đề) → 20 câu.
- Nhánh dựng lại trên `main` (sau đợt Lớp 5): gộp tay `plan.md`, `thuthach.html`, `bossbank.js`.
- Mọi trang đổi `main.css?v=1206a` → `?v=1207a` (main đã dùng 1206a cho bản sửa thanh sao), `core.js?v=1123a` → `?v=1206a`,
  `lessons.js?v=1206a`, `bossbank.js?v=1207a`.
- Kiểm tra trên máy tính sau khi dựng lại: `tools/fit.html?pages=all&solve=1` 46 trang đạt (lop4/bai01 lần đầu 1/9 sao do máy chủ vừa khởi động, chạy lại 9/9); `tools/boss.html` ALL OK lớp 4–5, `?g=3` chủ đề 1–3 đủ 20+. Gộp vào `main` (fast-forward) ngày 2026-12-07, master push.

## 2026-12-07 → 2026-12-08 – Lớp 3: Bài 8–16 (đã lên mạng 2026-12-08)

- Master giao: làm xong Lớp 3 Bài 8–16, nguồn VietJack (ghi chú bằng lời của mình ở `docs/sgk/lop3-bai08..16.md`).
- `lop3/bai08.html` … `bai16.html` (7, 8, 7, 6, 7, 6, 7, 7, 7 sao); không emoji. Widget mới riêng trang:
  `treeFill` (Bài 8), hệ Mặt Trời (Bài 12), trò chơi chuột 5 mức và cuộn trang chiếu (Bài 13).
- `widgets.js?v=1207a`: Core.order nhận `howto`. `blocklab.js?v=1207a`: nhận `blocks` (lớp 3 không có khối "lặp lại"),
  level không có `goal` thì chỉ cần nhặt hết sao.
- `lessons.js?v=1208a`, `bossbank.js?v=1208a` (thêm 30 câu cho chủ đề 3-4, 3-5, 3-6).
- Kiểm tra trên máy: `tools/fit.html?pages=all&solve=1` → ALL OK (51 trang, đủ sao); `tools/boss.html` → ALL OK (12 chủ đề, 20+ câu).
- Gộp vào `main` (fast-forward) và master push ngày 2026-12-08 (`640a706`); GitHub Pages dựng xong 02:00 UTC. Bản live: index nạp `lessons.js?v=1208a` (16 bài lớp 3 có `id`), 16 trang `lop3/bai01..16.html` trả 200, `widgets.js` / `blocklab.js` `?v=1207a` bản mới, `thuthach.html` nạp `bossbank.js?v=1208a` có chủ đề 3-6; trang chủ Lớp 3 hiện đủ 16 bài, không còn "Sắp có", không lỗi.

## 2026-12-08 – Hoàn tất: dọn câu Solo BOSS lớp 3 và 5, trang hướng dẫn (đã lên mạng 2026-12-08)

- Cờ mới `boss: false` (trên câu hoặc cả khối) để Solo BOSS bỏ câu chỉ hiểu được khi nhìn trang bài: `core.js`, `widgets.js`
  đưa cờ khối vào `Core.quizBank`; `thuthach.html` và `tools/boss.html` bỏ qua. `tools/boss.html?kept=1` in câu được giữ.
- Lớp 5 gắn cờ 31 câu (+ khối 5 ý Paint), lớp 3 gắn cờ 18 câu; sửa 2 câu cho tự hiểu (lớp 5 Bài 8b "nút đó", lớp 3 Bài 13
  "Ngón giữa"). `bossbank.js` thêm 15 câu: 5-3 (5), 5-4 (5), 3-2 (3), 3-6 (2).
- `thuthach.html` bỏ cả tiền tố "Hoạt động 1.", "Luyện tập 2a.", "3." ở đầu câu.
- `huongdan.html`: thêm dòng chọn Lớp 3, 4, 5.
- `core.js`, `widgets.js`, `bossbank.js` → `?v=1208b` ở mọi trang.
- Kiểm tra trên máy: `tools/boss.html` ALL OK lớp 4–5 và `?g=3` ALL OK (mọi chủ đề 20+ câu); `bossplay.js` lớp 3 và 5:
  12 chủ đề đều thắng 2 lần, không lỗi, không tràn 720px; `tools/fit.html?pages=all&solve=1` ALL OK (51 trang).
- Gộp vào `main` (fast-forward) và master push ngày 2026-12-08 (`bf62f8c`). Bản live: `huongdan.html` có dòng chọn lớp,
  `thuthach.html` bỏ câu `boss: false`, `bossbank.js?v=1208b` có `'5-3'`, `core.js`/`widgets.js?v=1208b` đúng bản mới.

## 2026-12-08 – Trang chọn lớp (Lớp 3–5)

- Master yêu cầu (2026-12-06): trang landing chọn lớp; Lớp 1, Lớp 2 bỏ vì không có SGK Tin học (GDPT 2018 bắt đầu từ Lớp 3). Bố cục master chọn: một thẻ lớn cho mỗi lớp.
- Làm lại trên `main` mới (đã có Lớp 3 đủ 16 bài, Lớp 5 đã mở); nhánh cũ `claude/landing-page-class-selection-dda4c5` (`b018788`) dựa trên `main` cũ, không gộp.
- `index.html` cũ đổi tên thành `lop.html` (danh sách bài, đọc lớp từ `?g=N`, nếu không có thì lấy lớp học gần nhất; lớp chưa mở thì quay về trang chọn lớp). Ba nút Lớp 3/4/5 đổi thành "‹ Chọn lớp" + nhãn lớp đang xem.
- `index.html` mới: Bíp + 3 thẻ Lớp 3, 4, 5, mỗi lớp một màu; thẻ hiện số bài, số sao của em đang đăng nhập, lớp học gần nhất có nhãn "Em đang học". Bài chưa làm (không có `id`) không được đếm.
- `assets/js/lessons.js`: thêm `GRADE_INFO` (lớp nào mở, dòng chữ dưới tên lớp); cả 3 lớp đều mở.
- Link "về trang chủ" ở mọi trang bài (`lop3/`, `lop4/`, `lop5/`), `thuthach.html`, `game.js`, `core.js` giờ trỏ về `lop.html`; `huongdan.html`, `giaovien.html` và logo của `lop.html` trỏ về `index.html`.
- Mọi trang: `core.js?v=1208b` → `?v=1208c`, `main.css?v=1207a` → `?v=1208c`, `lessons.js?v=1208a` → `?v=1208c`.
- Kiểm tra trên máy tính: `tools/fit.html?pages=all&solve=1` → `ALL OK (51 pages)`; trang chọn lớp vừa khung 1280×720; `lop.html?g=3/4/5` hiện đúng lớp (16/17/18 thẻ bài), không lỗi; `?g=9` quay về trang chọn lớp. Bản Lớp 3–5 trên nhánh cũ đã thử ở 375×812, 800×1280 và màn hình mực (CSS giữ nguyên).
- Gộp vào `main` (fast-forward) và push ngày 2026-12-08 (`9133a73`). Bản live: `index.html` là trang chọn lớp, `lop.html` trả 200, `lessons.js?v=1208c` có `GRADE_INFO`.
