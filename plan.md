# Việc còn lại của web Tin học vui

Cập nhật: 2026-11-14. Thứ tự ưu tiên: **xong hẳn Lớp 4 rồi mới tới Lớp 5**. 2026-12-06: nút Lớp 5 ở trang chủ đã mở; Solo BOSS lớp 5 đủ câu; chữ lớp 5 đã đổi giọng Sài Gòn. Lớp 4 chỉ còn 1 việc ở mục 1: master xem thử Big Bug đổi dáng; phần em làm được đã xong hết.

Bản live (GitHub Pages, repo `wilvlc2222/webhoctinhoc`) đi theo `main`; lịch sử đưa lên mạng ở `DEPLOY_LOG.md`.

Đổi tên 2026-11-14 (master dặn): thử thách "Diệt Bọ Lỗi" giờ là **Solo BOSS**, con quái là **BOSS** (tên gọi chung; tên riêng là **Bọ Lỗi**, tiếng Anh **Big Bug**); "máu" và "trái tim" giờ đều là **HP** (BOSS 20 HP, em 3 HP). Các mục cũ bên dưới còn ghi "Bọ Lỗi" là nói về Solo BOSS.

---

## 1. Cần master làm hoặc xác nhận (em không tự làm được)

- [ ] **Thử popup không cuộn nền trên máy thật** (2026-11-16): khi popup (`.bip-modal`: Solo BOSS, kết quả, huy hiệu, tủ đồ) đang mở, `core.js` gắn `has-modal` lên `<html>`, `main.css` tắt cuộn trang phía sau; iPad đời cũ thì huỷ luôn cú vuốt ngoài thẻ popup. Lời chào trang chủ đổi thành câu chung, không còn ghi "Tin học lớp 4 và lớp 5". Tên "Tin học vui" (tiêu đề, thanh trên, `manifest.json`) chưa đổi, chờ master chọn tên.
- [ ] **Thử cài ứng dụng trên máy thật** (2026-11-16): `manifest.json`, biểu tượng Bíp trong `assets/icons/` (vẽ bằng `tools/make-icons.ps1`), thẻ manifest / icon ở mọi trang, nút "Cài ứng dụng" ở trang chủ (`core.js`, chỉ hiện khi trình duyệt cho cài; iPad thì hiện lời chỉ cách "Thêm vào Màn hình chính"). Chưa có service worker nên chưa chạy được khi mất mạng. Em chỉ mới kiểm trên máy tính: manifest và icon tải được, nút ẩn đúng lúc; chưa bấm cài thật trên Tab A8 / iPad. PPW5 không cài được, chỉ đánh dấu trang.
- [ ] **Thử màn hình dọc trên máy thật** (2026-11-16, `assets/css/main.css`): Galaxy Tab A8, iPad, PPW5 cầm dọc. Tiêu đề bài giờ có hàng riêng, sao + tên + nút xuống hàng hai (trước đây 13 sao ép tiêu đề thành mỗi dòng một chữ, đầu trang cao tới 258px, giờ 110px). Trên máy tính bảng (không phải màn hình mực), thanh chuyển bước nằm sát đáy màn hình dù bước ngắn. Em đã quét mọi bước Lớp 4 ở 744×1133 và 1024×1366: không chỗ nào tràn ngang; màn ngang 1280×720 không đổi. Lớp 5 quét 2026-12-06 ở 744×1133, 1024×1366, 758×1024 (`tools/uiscan.js`): không tràn ngang, không lòi khung, không lỗi script; chỉ còn nút nhỏ và chữ 12px (phần lớn trong cửa sổ giả Windows, website giả), giống Lớp 4. Chưa thử máy thật.
- [x] **Thử trên Kindle PPW5 thật** — master thử xong, ổn (2026-11-14). sau bản sửa lỗi trang chủ (`5ccb732`, đã có trên bản live): trang chủ có hiện đủ bài không, ô tên và mã số có bấm được không, vào bài học có chạm được không. Xem luôn cỡ chữ và khoảng cách ở bố cục dọc (PPW5 cuộn tự nhiên, không có khung 1280×720). Em mới thử bằng giả lập 758×1024 ở chế độ màn hình mực.
- [x] **Đọc duyệt câu chữ trang hướng dẫn** (`huongdan.html`, 4 mục) — master giao em tự soát 2026-11-14: chữ đã đúng phương ngữ Sài Gòn theo `docs/phuong-ngu.md`, số liệu (huy chương 4/10, 7/10; mốc lên cấp 3…120; Áo choàng 25 sao) khớp code; không cần sửa.
- [x] **Nghe thử nhạc mới** — master duyệt 2026-11-14. (2026-11-14, `assets/js/sound.js`): giờ có 8 bài: bài học `study1–4`, trang chủ `home1–2`, Bọ Lỗi `boss1–2`. Mỗi lần vào trang chọn một bài khác bài vừa nghe. Âm thanh stereo (mỗi nốt hai giọng trái/phải, có tiếng vang qua lại) và nhạc phát liền khi vào trang nếu trình duyệt cho (vào bằng cách chạm từ trang chủ thì Chrome cho; iPad có thể vẫn phải chạm một lần). Nhịp chỉnh theo lời master ("hơi chậm", rồi "nhanh vừa thôi, không quá nhanh làm trẻ em hồi hộp"): `TEMPO` trong `sound.js` = bài học 0.88, trang chủ 0.9 (nhanh hơn bản gốc chút xíu), BOSS 1.1 (êm hơn bản gốc). Số nhỏ hơn là nhanh hơn. Bài nào chưa hay thì sửa nốt nhạc trong `SONGS`.
- [ ] **Xem thử Big Bug đổi dáng** (`thuthach.html`): tím đắc ý → cam lo → đỏ choáng theo HP; đúng thì bọ mếu 1,5 giây kèm "-1 HP" rồi về dáng theo HP (thêm 2026-11-14), sai thì bọ nhào tới cười "Ha ha!". Nghe thử tiếng đúng ("bụp" + "ting ting ting") và sai (còi "è è" + "oaa") mới đổi 2026-11-14. Dáng hay màu nào chưa ưng thì nói em sửa.
- [x] **Duyệt 38 câu hỏi em viết thêm** — master giao em tự soát 2026-11-14, đối chiếu bài 3, 6, 13–16: nội dung đúng, sửa 4 câu cho rõ và đúng chữ SGK (xem `DEPLOY_LOG.md`). cho Bọ Lỗi lớp 4 (chủ đề 2, 4, 6) trong `assets/js/bossbank.js`: đúng nội dung sách chưa, câu chữ có hợp với học sinh không.

## 2. Lớp 4 – việc còn phải làm

- [x] **Trang hướng dẫn (`huongdan.html`)** — xong 2026-11-13, chưa commit: đã thêm 3 mục (`#sao`, `#bip`, `#bo-loi`), cả 4 mục vừa khung 1300×700. Cần master đọc duyệt câu chữ. Yêu cầu gốc:
  - Sao, kim cương và huy chương.
  - Bíp và tủ đồ.
  - Thử thách diệt Bọ Lỗi (ghi đúng luật mới: 20 máu = 20 điểm, 3 trái tim, câu sai được hỏi lại).
  - Yêu cầu: mỗi mục vừa khung 1280×720 (`main.scrollHeight` bằng `main.clientHeight`), không dùng class `step`. Cách thêm mục ghi trong chú thích đầu tệp.
- [x] **Chơi thử trọn trận Bọ Lỗi ở cả 6 chủ đề** — xong 2026-11-13 bằng `tools/bossplay.js` (tự chơi: thua, thắng lần đầu +3 kim cương, thắng lần hai không cộng). Cả 6 chủ đề đạt, không câu nào tràn khung 1300×700.
- [x] **Câu hỏi có đáp án là khối lệnh Scratch trên trang đấu** — xong 2026-11-13. Khối lệnh hiện đúng hình và màu (kiểu dáng nằm trong `main.css`), giữ cả 3 câu. Một câu tràn 44px sau khi trả lời; đã sửa bằng cách xếp các đáp án Scratch thành một hàng (`.boss-opts-row`). Luật một hàng chỉ áp cho bố cục ngang; ở bố cục dọc 758×1024 (màn hình mực) các đáp án xếp chồng, đã đo không đè nhau, không tràn ngang.
- [x] **Điểm Bọ Lỗi không lưu** — master quyết định 2026-11-14: không cần. Thầy cô chỉ biết thắng hay chưa (qua kim cương), "x/20" chỉ hiện cuối trận.
- [x] **Trả lời sai không còn hiện đáp án** — xong 2026-11-14 theo lời master: `thuthach.html` chỉ tô xanh khi chọn đúng; sai thì báo "Câu này sẽ quay lại sau, em suy nghĩ kĩ nha." `tools/bossplay.js` thử lần lượt các đáp án và báo lỗi nếu đáp án đúng lộ ra. 6 chủ đề lớp 4 đều thắng 2 lần, không lỗi.
- [x] **Bọ Lỗi (Big Bug) đổi màu, đổi dáng theo HP và phản ứng khi trả lời** — xong 2026-11-14 (chi tiết trong `DEPLOY_LOG.md`), master cần xem thử. Yêu cầu gốc: Hình con bọ là SVG trong `thuthach.html` (`#boss-bug`), CSS `.boss-bug` trong `main.css`; `bars()` biết `hp/hpMax`. Ý định: 3 chặng theo HP còn lại (trên 2/3: tím, vui; 1/3–2/3: cam, lo; dưới 1/3: đỏ, choáng, có vết nứt) bằng class `hp-hi/hp-mid/hp-lo` đổi màu thân, mắt, miệng. Trả lời đúng: bọ nháy trắng, rung, số "-1 HP" bay lên. Trả lời sai: bọ nhào tới cười, thanh HP của em rung. Màn hình mực và giảm chuyển động: chỉ đổi dáng, không chuyển động. Kiểm: `bossplay.js?g=4` (chạy từ trang ở gốc, ví dụ `huongdan.html`), `fit.html?pages=all&solve=1`. Ước lượng 15–25 lượt gọi.

## 3. Lớp 4 – điểm nhỏ, chưa gấp

- [x] Tiêu đề bài trên thanh trên cùng luôn nằm một dòng; tên dài bị cắt bằng "…" — master chấp nhận 2026-11-14.
- [x] "Bóng đá", "Đá bóng vào khung thành" ở mẫu trình chiếu bài 8, 9 — master chọn giữ 2026-11-14.
- [x] Danh sách bài lặp ở hai chỗ — xong 2026-11-13: `tools/fit.html` lấy số bài từ `lessons.js`; số sao trên trang bài lấy từ `lessons.js` (`Core.renderStars`), `data-stars-total` trong từng trang chỉ còn là số dự phòng lúc danh sách chưa nạp xong.
- Ghi chú (không phải lỗi): Kindle không có Web Audio nên im lặng, không có nút nhạc, nút âm thanh.

## 3b. Lớp 3 – đủ 16 bài (master giao 2026-12-06; Bài 8–16 lên mạng 2026-12-08)

Nguồn: `SGK Tin học 3-mau.pdf` (bản mẫu 40 trang, tới trang sách 39: đủ Bài 1–7, Bài 8 chỉ có 2 trang đầu; trang PDF = trang sách + 1;
nằm cạnh hai PDF kia, không đưa lên git). Mục lục: `docs/sgk/lop3-muc-luc.md`. Đọc trang PDF: Windows.Data.Pdf qua
PowerShell (script mẫu: render ra PNG rồi Read), mỗi bài đọc ảnh một lần, ghi ra `docs/sgk/lop3-baiNN.md`.

- [x] **Khung Lớp 3** (2026-12-06): nút "Lớp 3" ở trang chủ và trang thầy cô; đủ 16 bài trong `lessons.js`, bài chưa
  làm không có `id` → hiện "Sắp có" (danh sách, bản đồ, Solo BOSS); `game.js` bỏ qua bài chưa có `id`;
  `tools/fit.html?pages=l3`. Đổi `?v=1206a` cho core.js / main.css / lessons.js ở mọi trang.
- [x] **Bài 1. Thông tin và quyết định** (`lop3/bai01.html`, 8 phần, 6 sao): nối thông tin – quyết định, xếp câu
  thông tin / quyết định, câu hỏi vai trò của thông tin, xếp ba dạng thông tin (hình cổng trường), luyện tập, trò
  chơi bỏ rác đúng thùng. `fit.html?pages=all&solve=1`: 36 trang ALL OK. Master cần đọc duyệt câu chữ.
- [x] **Bài 2–7** (2026-12-06, một phiên): bai02 (5 sao), bai03 (6), bai04 (8), bai05 Sử dụng bàn phím (9: khu vực,
  tìm hàng phím, ngón tay, Kiran, kết quả, 3 khoá tutor, luyện tập), bai06 Khám phá thông tin trên Internet (7: mô
  phỏng tìm trong máy và trên Internet), bai07 Sắp xếp để dễ tìm (8: tìm cục gôm trong đống lộn xộn và trong khay,
  sáu bài xếp nhóm). Ghi chép sách: `docs/sgk/lop3-bai02..07.md`. Bỏ hết emoji / kí hiệu dingbat ở lop3 (Kindle có
  thể không hiện). `fit.html?pages=all&solve=1`: 42 trang ALL OK. Master cần đọc duyệt câu chữ.
- [x] **Bài 8–16 (master chọn VietJack, 2026-12-07)**, mỗi bài một phiên, theo thứ tự. Nguồn mỗi bài: trang giải
  `https://vietjack.com/tin-hoc-3-kn/bai-N-<ten>.jsp` (đủ hoạt động, câu hỏi, đáp án, số trang sách) + trang lý thuyết
  `.../ly-thuyet-bai-N-...jsp` (phần giải thích, ghi nhớ); link từng bài lấy ở `https://vietjack.com/tin-hoc-3-kn/index.jsp`.
  Đọc bằng `get_page_text` / JS lấy chữ của `.middle-col`, ghi tóm tắt bằng lời của mình ra `docs/sgk/lop3-baiNN.md`
  (không chép nguyên văn), rồi dựng bài như Bài 1–7. Hình trong sách chỉ có mô tả: tự vẽ bằng CSS/SVG. Bài 8 trang
  sách 38–41 (PDF mẫu có 2 trang đầu, xem `docs/sgk/lop3-muc-luc.md`). Sau này có sách thật thì soát lại câu chữ.
  Tên bài: 8 Sơ đồ hình cây. Tổ chức thông tin trong máy tính; 9 Thực hành với tệp và thư mục trong máy tính; 10 Bảo vệ
  thông tin khi dùng máy tính; 11 Bài trình chiếu của em; 12 Tìm hiểu về thế giới tự nhiên; 13 Luyện tập sử dụng chuột;
  14 Em thực hiện công việc như thế nào; 15 Công việc được thực hiện theo điều kiện; 16 Công việc của em và sự trợ giúp
  của máy tính. Làm trên nhánh mới từ `main` (Bài 1–7 đã lên mạng 2026-12-07).
  - [x] **Bài 8** (2026-12-07, nhánh `claude/lop3-bai08`): `lop3/bai08.html`, 10 bước, 7 sao. Có widget riêng
    `treeFill` (chạm lá rồi chạm cành, vẽ sơ đồ hình cây bằng ul/li lồng nhau, lớp CSS `.tc-*`) dùng 3 lần: cây sở
    thích, giá sách, thư mục ảnh du lịch; cây thư mục dùng `Explorer.treeHTML`. Ghi chép `docs/sgk/lop3-bai08.md`.
    `lessons.js?v=1207b`. fit ALL OK 7/7; BOSS lớp 3 chủ đề 3 có 30 câu (không cần thêm câu). Bài 9 dùng được
    `explorer.js` (trình quản lí tệp giả, đã có ở lớp 4) cho phần thực hành tạo, đổi tên, xoá thư mục.
  - [x] Bài 9–14 xong trên nhánh `claude/lop3-bai08` (2026-12-07), fit ALL OK từng bài; ghi chú sách trong `docs/sgk/lop3-bai09..16.md`
    (đã có cả ghi chú Bài 15, 16). widgets.js: Core.order nhận `howto`; blocklab.js: nhận `blocks` (lớp 3 bỏ "lặp lại"),
    trang lớp 3 dùng ?v=1207a; index.html dùng lessons.js?v=1207c.
  - [x] Bài 15 (2026-12-08, 7 sao: điều kiện, số khẩn cấp 111–115, "Nếu… thì…", chuyển câu, BlockLab lấy sách / lấy
    quả cầu, phân loại rác) và Bài 16 (2026-12-08, 9 phần, 7 sao: sản phẩm của nhóm Minh, thứ tự 4 việc nhỏ, chọn việc
    làm trên máy tính, Slides "Trong hoa", ghép việc nhỏ, Slides "Que huong em", BlockLab "Em làm rô-bốt" 5×5 không cờ).
    `lessons.js?v=1208a`.
  - [x] BOSS lớp 3 (2026-12-08): thêm `BOSS_EXTRA['3-4']` 13 câu, `['3-5']` 4 câu, `['3-6']` 13 câu → 22 / 23 / 22 câu;
    `thuthach.html` nạp `bossbank.js?v=1208a`. `boss.html` (mọi lớp) ALL OK 12 chủ đề; `fit.html?pages=all&solve=1`
    ALL OK 51 trang.
  - [x] Lên mạng 2026-12-08 (`640a706`, master push).
  - [ ] **Master:** đọc duyệt câu chữ Bài 8–16 và 30 câu BOSS mới; có sách thật thì soát lại.
- [x] Solo BOSS lớp 3 (`tools/boss.html?g=3`): chủ đề 1 có 34 câu; chủ đề 2 và 3 mỗi chủ đề 5 câu từ bài + 15 câu
  thêm `BOSS_EXTRA['3-2']`, `['3-3']` = 20. Chủ đề 4–6 chờ bài. `thuthach.html` nạp `bossbank.js?v=1206b`.
- [x] Trang hướng dẫn nhắc chọn Lớp 3, 4, 5 (2026-12-08, một dòng trong mục Đăng nhập).
- [x] BOSS lớp 3 bỏ 18 câu chỉ hiểu được khi nhìn hình trong bài (cây thư mục Bài 8–9, dự báo thời tiết Bài 6, câu
  chuyện Bài 16...) bằng cờ `boss: false`; thêm 5 câu `BOSS_EXTRA` (3-2: 3, 3-6: 2). **Master:** đọc 5 câu mới.
- Ghi chú: `sync.js` không còn đếm lượt vào khi xem thử trên localhost (trước đây mỗi lần xem thử cộng 1 lượt vào Sheet thật).

## 4. Lớp 5 – đã mở trên trang chủ (2026-12-06)

- [x] **Solo BOSS lớp 5 đủ 20 câu mọi chủ đề** — xong 2026-12-06: thêm vào `assets/js/bossbank.js` 18 câu `'5-1'`, 13 câu `'5-2'`, 11 câu `'5-4'` (bám bài 1, 2, 5). Đếm lại: 5-1 22, 5-2 23, 5-3 20, 5-4 23, 5-5 27, 5-6 54 câu. `bossplay.js?g=5`: 6 chủ đề đều thắng 2 lần, không lỗi, không tràn 720px. Master cần đọc duyệt 42 câu mới.
- [x] Soát câu lớp 5 bộ lọc giữ nhầm (2026-12-08): 31 câu chỉ hiểu được khi nhìn trang bài (tình huống, hình, "a) b) c)"
  theo một chương trình, 5 ý đúng/sai trơn của Paint) gắn `boss: false`; thêm 10 câu `BOSS_EXTRA` (5-3: 5, 5-4: 5).
  Câu bộ lọc bỏ thì đều đúng là cần trang, giữ nguyên. **Master:** đọc 10 câu mới.
- Cờ `boss: false`: đặt trên một câu (`{ boss: false, q: ... }`) hoặc cả khối (`Core.quiz/truefalse(el, { boss: false, ... })`)
  thì Solo BOSS bỏ qua. Xem câu BOSS giữ lại: `tools/boss.html?g=5&kept=1`.

## 5. Cách kiểm tra khi làm tiếp

- Chạy máy chủ thử: cấu hình `webhoctinhoc` trong `.claude/launch.json` (cổng 8765).
- Khung bài học từ 2026-11-13 là **1280×720 (16:9)**, co giãn lên xuống theo màn hình (`Core.STAGE_W`, `Core.STAGE_H` trong `core.js`; kích thước trong `main.css`). Các mục cũ ghi 1300×700 là số của khung trước.
- Vừa khung: mở `tools/fit.html?pages=all&solve=1`, đọc `window.fitShort`. Đạt là `ALL OK (35 pages)`. Chỉ lớp 4: `pages=l4`.
- Chơi trọn Bọ Lỗi: mở một trang bất kì ở 1280×720 rồi nạp `tools/bossplay.js?g=4` (cách dùng ghi ở đầu tệp), chờ `window.__done`, đọc `window.__boss`. Đừng chuyển trang trước khi `__done` là true, nếu không tên thử `__thu` còn lại trong localStorage.
- Đếm câu Bọ Lỗi: mở `tools/boss.html?g=4`, đọc `window.bossShort`. Đạt là `ALL OK (6 topics, 20+ questions each)`.
- Tên học sinh để thử phải bắt đầu bằng `__` (không gửi lên bảng tính Google thật). Thử xong xoá tên đó khỏi localStorage.
- Chữ cho học sinh: phương ngữ Sài Gòn theo `docs/phuong-ngu.md` (vẫn viết "không", không "hông"; Bíp xưng "anh"); dòng hướng dẫn chỉ nói cách thao tác, không gợi ý đáp án.
- Mỗi bước làm xong ghi vào `DEPLOY_LOG.md`. Chỉ commit hoặc push khi master bảo.

## 6. Đổi chữ bài học sang phương ngữ Sài Gòn (master đồng ý 2026-11-13)

Phạm vi master đã duyệt: **chỉ đổi lời dẫn, ví dụ, tên người và địa danh**. **Giữ nguyên thuật ngữ sách giáo khoa** (thư mục, tệp, phần mềm, phần cứng…) vì bài kiểm tra ở trường dùng đúng các từ đó. Quy tắc cũ "chữ cho học sinh dùng tiếng Việt chuẩn" được thay bằng mục này.

- [x] Bước 1: đã quét, bảng "từ cũ → từ mới" nằm ở `docs/phuong-ngu.md` (2026-11-13). Master duyệt "đổi theo bảng" ngày 2026-11-14.
- [x] Bước 2: sửa lớp 4, mỗi phiên 3–4 bài. **Xong bài 1–16 (2026-11-14).** Thay chữ bằng `powershell -ExecutionPolicy Bypass -File tools/replace.ps1 -Rules <tệp quy tắc>` (máy chặn chạy script nên phải có `-ExecutionPolicy Bypass`) (mỗi dòng: tệp, chữ cũ, chữ mới, số lần phải gặp, cách nhau bằng Tab; sai số lần thì bỏ qua tệp đó). Sau mỗi bài chạy `tools/fit.html?pages=l4&solve=1` vì đổi chữ làm đổi độ dài dòng. Đáp án và câu hỏi phải khớp nhau sau khi đổi.
- [x] Bước 3: câu hỏi Bọ Lỗi, trang hướng dẫn, lời của Bíp — xong 2026-11-14 (chi tiết trong `docs/phuong-ngu.md`). Lớp 4 đã đổi giọng xong hết.
- [x] Bước 4: lớp 5 — xong 2026-12-06 (13 tệp `lop5/`, chi tiết trong `docs/phuong-ngu.md` và `DEPLOY_LOG.md`).
- Ước lượng: lớp 4 khoảng 80 lượt gọi, 60–80% một khung 5 tiếng nếu chia 4–5 phiên ngắn; lớp 5 gấp đôi.
- Mỗi lần đổi tệp nhớ đổi số `?v=` ở mọi trang (xem `DEPLOY_LOG.md` 2026-11-13).

## 7. Cửa hàng VIP để tiêu kim cương (master giao 2026-11-16; để sau, hoàn thiện chương trình trước)

- [ ] **Xây cửa hàng VIP**: nơi em học sinh tiêu kim cương đã kiếm được.
- [ ] **Hai cấp độ donate, trả bằng tiền thật** (master chốt 2026-11-16):
  - **4 đô la**: mở khoá ngay mọi BOSS của **một môn học**, không cần đủ sao của chủ đề. Mỗi môn trả riêng.
  - **20 đô la**: chủ yếu để ủng hộ; có thêm món gì đó cho vui cũng được, không bắt buộc phải có.
- Cần chốt trước khi làm:
  - Nhận tiền qua đâu (chuyển khoản / mã QR, MoMo, PayPal, Stripe…) và ai là người trả: phụ huynh hay thầy cô, không phải em học sinh.
  - Trang đang là web tĩnh trên GitHub Pages, không tự biết ai đã trả tiền. Cách đơn giản nhất: master nhận tiền rồi phát mã mở khoá, hoặc bật cờ VIP cho học sinh trong Google Sheet.
  - Mở khoá có hạn dùng không (theo năm học, hay mãi mãi).

## 8. Cải thiện UI/UX (master giao 2026-11-16)

Ba việc đầu đã làm và đưa lên mạng 2026-11-16 (ghi trong `DEPLOY_LOG.md`):

- [x] Trang chủ màn dọc: bài học lên ngay sau ô "Ai đang học" (800×1280: bài 1 ở y≈468, trước y≈979). Bỏ tổng sao cả lớp, nút Solo BOSS vừa chữ (master dặn thêm).
- [x] Bản đồ bài học 4 cột cho máy tính bảng cầm dọc (`mapCols()` trong `index.html`); màn hình mực và điện thoại giữ danh sách.
- [x] Nút bánh răng "Cài đặt" gom nhạc, âm thanh, bản đồ/danh sách, cài ứng dụng, màn hình mực (`core.js` `settingsMenu()`).
- [x] **Rà màn bài học và Solo BOSS** — xong 2026-11-16 (chi tiết trong `DEPLOY_LOG.md`):
  - Bài 13 bước 4 (và mọi khung Scratch ở màn dọc 600–899px): bảng khối + vùng code chung một hàng cao 404px, sân khấu + ô nhân vật một hàng bên dưới. Trang 800×1280 từ 2350px còn 1280px; bài 13–16 không bước nào cao quá một màn hình.
  - Solo BOSS màn dọc (≥600px): Bọ Lỗi nhỏ bên trái, tên, HP, điểm, đồng hồ bên phải; khối cao 193px (trước 386px), câu hỏi bắt đầu ở y≈313 (trước y≈460).
  - Bản đồ bài học: đoạn đường Bíp đã đi (từ bài 1 tới chỗ Bíp đứng) tô màu cam đậm (`.map-walked`); học xong hết thì tô cả đường (master dặn thêm).
- [x] **Rà UI/UX toàn bộ bằng máy quét** — xong 2026-11-16 (chi tiết trong `DEPLOY_LOG.md`): sửa 5 trang tràn ngang trên điện thoại, nới vùng chạm của các nút tí hon trên máy cảm ứng, phím Esc đóng popup. Lần sau rà lại: `tools/uiscan.js` (cách dùng ở đầu tệp).
- [ ] **Master xem thử trên máy thật** 3 chỗ trên. Còn chưa làm (nếu master muốn): khung ngang, trang chủ ở chế độ bản đồ, 17 bài thành 3 hàng × 204px nên phải cuộn trong khung; hướng sửa là hạ `rowH` hoặc thu nhỏ nút bản đồ.

## 9. Trang chọn lớp (master giao 2026-12-06, xong 2026-12-08)

- [x] `index.html` là trang chọn lớp (3 thẻ Lớp 3, 4, 5); danh sách bài ở `lop.html?g=N`. Lớp 1, 2 bỏ theo lời master (không có SGK). Lớp nào mở do `GRADE_INFO` cuối `assets/js/lessons.js` quyết định; thêm lớp hay đóng lớp thì sửa ở đó và đổi `?v=` của `core.js`.
