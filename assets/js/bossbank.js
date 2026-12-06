/* Extra questions for the boss challenge (thuthach.html), on top of the ones it takes from the lessons.
   A challenge needs 20 questions (20 points). Topics whose lessons have fewer get the rest here.
   Key = 'grade-topic'. Each item: { q, options, answer } (answer = index), or { t, ok } for a Đúng / Sai sentence.
   A question must make sense on its own: no "hình trên", "bảng dưới đây"... tools/boss.html counts them. ES5. */
window.BOSS_EXTRA = {
  /* Lớp 4, chủ đề 2 (Bài 3. Thông tin trên trang web) */
  '4-2': [
    { q: 'Truyện cổ tích để đọc trên trang web là thông tin dạng nào?', options: ['Văn bản', 'Hình ảnh', 'Âm thanh', 'Video'], answer: 0 },
    { q: 'Bài hát thiếu nhi chỉ để nghe (không có hình) là thông tin dạng nào?', options: ['Văn bản', 'Hình ảnh', 'Âm thanh', 'Video'], answer: 2 },
    { q: 'Phim hoạt hình là thông tin dạng nào?', options: ['Văn bản', 'Hình ảnh', 'Âm thanh', 'Video'], answer: 3 },
    { q: 'Ảnh chú mèo con là thông tin dạng nào?', options: ['Văn bản', 'Hình ảnh', 'Âm thanh', 'Video'], answer: 1 },
    { q: 'Tin dự báo thời tiết viết bằng chữ là thông tin dạng nào?', options: ['Văn bản', 'Hình ảnh', 'Âm thanh', 'Video'], answer: 0 },
    { q: 'Khi em đưa chuột vào siêu liên kết, con trỏ chuột thường đổi thành hình gì?', options: ['Hình mũi tên', 'Hình bàn tay', 'Hình kính lúp'], answer: 1 },
    { q: 'Em nháy chuột vào siêu liên kết thì điều gì xảy ra?', options: ['Không có gì thay đổi.', 'Máy tính tự tắt.', 'Mở ra trang web hoặc nội dung mà nó liên kết tới.'], answer: 2 },
    { q: 'Điều nào là tác hại em có thể gặp khi xem trang web không phù hợp lứa tuổi?', options: ['Bị dụ dỗ làm những việc không đúng.', 'Biết thêm nhiều điều bổ ích.', 'Gõ bàn phím nhanh hơn.'], answer: 0 },
    { t: 'Nháy chuột vào siêu liên kết thì không có gì thay đổi.', ok: false },
    { t: 'Xem những trang web không phù hợp lứa tuổi có thể làm em lãng phí thời gian.', ok: true },
    { t: 'Khi vào những trang web không phù hợp, em có thể bị bắt nạt, đe doạ trên mạng.', ok: true },
    { t: 'Trang web nào trên Internet cũng bổ ích và phù hợp với em.', ok: false }
  ],
  /* Lớp 4, chủ đề 4 (Bài 6. Sử dụng phần mềm khi được phép) */
  '4-4': [
    { q: 'Trong kho ứng dụng, phần mềm có ghi giá tiền là phần mềm gì?', options: ['Phần mềm miễn phí', 'Phần mềm không miễn phí', 'Phần mềm bị hư'], answer: 1 },
    { q: 'Phần mềm không miễn phí là phần mềm ra sao?', options: ['Ai cũng được dùng mà không cần trả tiền.', 'Phải trả tiền mới được dùng.', 'Chỉ người lớn mới dùng được.'], answer: 1 },
    { q: 'Phần mềm nào là phần mềm miễn phí?', options: ['Word', 'PowerPoint', 'Scratch 3'], answer: 2 },
    { q: 'Unikey (bộ gõ tiếng Việt) là phần mềm miễn phí hay không miễn phí?', options: ['Miễn phí', 'Không miễn phí'], answer: 0 },
    { q: 'Dùng phần mềm không có bản quyền, máy tính có thể gặp chuyện gì?', options: ['Chạy nhanh hơn.', 'Bị nhiễm virus.', 'Bị mất điện.'], answer: 1 },
    { q: 'Phần mềm bị "bẻ khoá" là phần mềm ra sao?', options: ['Phần mềm được tác giả tặng miễn phí.', 'Phần mềm mới mua ở cửa hàng.', 'Phần mềm bị làm cho không phải trả tiền, vi phạm bản quyền.'], answer: 2 },
    { q: 'Muốn có phần mềm học tiếng Anh, cách nào <b>không nên</b> làm?', options: ['Mua phần mềm từ nhà cung cấp rồi cài đặt.', 'Dùng phần mềm đã bị "bẻ khoá".', 'Tìm một phần mềm miễn phí để cài đặt.'], answer: 1 },
    { q: 'Lợi ích nào có được khi dùng phần mềm có bản quyền?', options: ['Được hỗ trợ nếu phần mềm bị trục trặc.', 'Được xem nhiều đoạn video quảng cáo.', 'Máy tính không bao giờ bị mất điện.'], answer: 0 },
    { q: 'Em chỉ nên dùng một phần mềm khi nào?', options: ['Khi bạn bè cũng đang dùng.', 'Khi tìm được bản "bẻ khoá".', 'Khi được phép: đã mua hoặc được tác giả cho dùng miễn phí.'], answer: 2 },
    { t: 'Dùng phần mềm không có bản quyền là vi phạm pháp luật.', ok: true },
    { t: 'Dùng phần mềm không có bản quyền có thể làm em bị đánh cắp thông tin.', ok: true },
    { t: 'Dùng phần mềm có bản quyền giúp giữ an toàn thông tin trong máy tính.', ok: true },
    { t: 'Dùng phần mềm có bản quyền là góp phần bảo vệ người làm ra phần mềm.', ok: true },
    { t: 'Mọi phần mềm cài vào máy tính đều miễn phí.', ok: false },
    { t: 'Chép phần mềm phải trả tiền của người khác về dùng mà không trả tiền là việc làm đúng.', ok: false }
  ],
  /* Lớp 4, chủ đề 6 (Bài 13 – 16. Làm quen với Scratch) */
  '4-6': [
    { q: 'Scratch là gì?', options: ['Phần mềm soạn thảo văn bản', 'Môi trường lập trình trực quan', 'Trình duyệt web'], answer: 1 },
    { q: 'Trong Scratch, em bấm vào đâu để chạy chương trình?', options: ['Lá cờ xanh', 'Nút đỏ', 'Thùng rác'], answer: 0 },
    { q: 'Trong Scratch, em bấm vào đâu để dừng chương trình?', options: ['Lá cờ xanh', 'Nút đỏ', 'Quả địa cầu'], answer: 1 },
    { q: 'Trong Scratch, nhóm lệnh Chuyển động có màu gì?', options: ['Màu vàng', 'Màu đỏ', 'Màu xanh dương'], answer: 2 },
    { q: 'Trong Scratch, nhóm lệnh Sự kiện có màu gì?', options: ['Màu vàng', 'Màu xanh dương', 'Màu tím'], answer: 0 },
    { q: 'Lệnh "di chuyển 10 bước" thuộc nhóm lệnh nào?', options: ['Sự kiện', 'Chuyển động', 'Điều khiển', 'Bút vẽ'], answer: 1 },
    { q: 'Lệnh "đợi 1 giây" thuộc nhóm lệnh nào?', options: ['Sự kiện', 'Chuyển động', 'Điều khiển', 'Bút vẽ'], answer: 2 },
    { q: 'Chương trình máy tính là gì?', options: ['Dãy các lệnh mà máy tính thực hiện theo thứ tự.', 'Một bức tranh vẽ bằng máy tính.', 'Một bài hát lưu trong máy tính.'], answer: 0 },
    { q: 'Muốn xoá một nhân vật trong Scratch, em chọn nhân vật đó rồi bấm biểu tượng nào?', options: ['Lá cờ xanh', 'Quả địa cầu', 'Thùng rác'], answer: 2 },
    { q: 'Muốn Scratch hiển thị các lệnh bằng tiếng Việt, em bấm biểu tượng nào?', options: ['Quả địa cầu', 'Thùng rác', 'Nút đỏ'], answer: 0 },
    { t: 'Trong Scratch, các lệnh của cùng một nhóm lệnh có cùng màu.', ok: true }
  ],
  /* Lớp 5, chủ đề 1 (Bài 1. Em có thể làm gì với máy tính?) */
  '5-1': [
    { q: 'Xem phim hoạt hình, nghe nhạc bằng máy tính là máy tính giúp em việc gì?', options: ['Học tập', 'Giải trí', 'Tạo sản phẩm số'], answer: 1 },
    { q: 'Gọi video cho ông bà ở xa là máy tính giúp em việc gì?', options: ['Giải trí', 'Tạo sản phẩm số', 'Trao đổi thông tin'], answer: 2 },
    { q: 'Cả nhóm thảo luận qua Google Meet để làm bài chung là máy tính giúp em việc gì?', options: ['Hợp tác với bạn bè', 'Giải trí', 'Tìm kiếm thông tin'], answer: 0 },
    { q: 'Viết trò chơi bằng Scratch là máy tính giúp em việc gì?', options: ['Trao đổi thông tin', 'Tạo sản phẩm số', 'Hợp tác với bạn bè'], answer: 1 },
    { q: 'Dùng phần mềm để tìm hiểu thế giới tự nhiên là máy tính giúp em việc gì?', options: ['Giải trí', 'Trao đổi thông tin', 'Học tập'], answer: 2 },
    { q: 'Dịch một từ tiếng Anh em chưa biết bằng phần mềm là máy tính giúp em việc gì?', options: ['Học tập', 'Giải trí', 'Hợp tác với bạn bè'], answer: 0 },
    { q: 'Phần mềm nào giúp em tự làm trò chơi có nhân vật biết chạy, biết nói?', options: ['Word', 'Google Meet', 'Scratch'], answer: 2 },
    { q: 'Muốn viết một câu chuyện có chữ đẹp, đúng chính tả rồi in ra, em dùng loại phần mềm nào?', options: ['Phần mềm trình chiếu', 'Phần mềm soạn thảo văn bản', 'Trò chơi mê cung'], answer: 1 },
    { q: 'Tấm thiệp chúc mừng sinh nhật em tự làm trên máy tính là gì?', options: ['Một sản phẩm số', 'Một bộ phận của máy tính', 'Một trang web'], answer: 0 },
    { q: 'Cùng người lớn gửi thư cho người thân ở xa qua Internet, em dùng gì?', options: ['Phần mềm vẽ', 'Thư điện tử', 'Phần mềm luyện gõ bàn phím'], answer: 1 },
    { q: 'Muốn dùng máy tính làm được nhiều việc hơn, em cần làm gì?', options: ['Chỉ chơi trò chơi trên máy tính', 'Tắt máy tính thật lâu', 'Tập dùng máy tính cho thành thạo'], answer: 2 },
    { q: 'Trong trò chơi Mê cung, em bấm những phím nào để đưa chú chuột đi?', options: ['Các phím mũi tên', 'Phím cách', 'Phím Enter'], answer: 0 },
    { t: 'Máy tính có thể giúp em học tập, giải trí và hợp tác với bạn bè.', ok: true },
    { t: 'Máy tính có thể nấu cơm thay em.', ok: false },
    { t: 'Em có thể dùng máy tính để tự tạo ra sản phẩm số theo ý mình.', ok: true },
    { t: 'Máy tính chỉ dùng để chơi trò chơi.', ok: false },
    { t: 'Sử dụng máy tính thành thạo, em sẽ làm được nhiều việc hơn.', ok: true },
    { t: 'Với máy tính có kết nối Internet, em có thể học trực tuyến cùng thầy cô, bạn bè.', ok: true }
  ],
  /* Lớp 5, chủ đề 2 (Bài 2. Tìm kiếm thông tin trên website) */
  '5-2': [
    { q: 'Khi mở một website, trang nào hiện ra đầu tiên?', options: ['Trang chủ', 'Trang cuối cùng', 'Trang thư điện tử'], answer: 0 },
    { q: 'Trên website, nút về trang chủ thường có hình gì?', options: ['Kính lúp', 'Ngôi nhà', 'Bàn tay'], answer: 1 },
    { q: 'Trên website, nút tìm kiếm thường có hình gì?', options: ['Ngôi nhà', 'Ngôi sao', 'Kính lúp'], answer: 2 },
    { q: 'Trên website, các chủ đề thường nằm ở đâu?', options: ['Ở phần đầu trang', 'Ở giữa một bức ảnh', 'Trong ô tìm kiếm'], answer: 0 },
    { q: 'Để tìm thông tin trên một website, em có thể làm cách nào?', options: ['Tắt máy rồi mở lại', 'Duyệt theo chủ đề hoặc dùng công cụ tìm kiếm của website', 'Gõ thật nhiều phím cùng lúc'], answer: 1 },
    { q: 'Muốn xem dự báo thời tiết trên website nchmf.gov.vn, em chọn chủ đề nào?', options: ['Giới thiệu', 'Khoa học & Công nghệ', 'Thời tiết'], answer: 2 },
    { q: 'Cắm USB vào máy tính, máy tính coi USB như cái gì?', options: ['Một con chuột', 'Một ổ đĩa', 'Một bàn phím'], answer: 1 },
    { q: 'Sao chép tệp vào USB xong, em cần làm gì trước khi rút USB ra?', options: ['Ngắt kết nối USB đúng cách (Eject)', 'Tắt màn hình', 'Không cần làm gì, rút ra ngay'], answer: 0 },
    { q: 'Cách nào <b>không</b> chia sẻ được tệp lưu trên máy tính?', options: ['Gửi tệp qua thư điện tử', 'Sao chép tệp vào USB', 'Gọi điện thoại, nói lại thông tin'], answer: 2 },
    { q: 'Muốn tìm bài hát thiếu nhi bằng công cụ tìm kiếm của website, em gõ từ khoá vào đâu?', options: ['Thanh tiêu đề của cửa sổ', 'Ô tìm kiếm của website', 'Thanh công việc của Windows'], answer: 1 },
    { t: 'Khi làm việc nhóm, các bạn cần hợp tác và chia sẻ thông tin để hoàn thành công việc chung.', ok: true },
    { t: 'Muốn chia sẻ tệp cho bạn, cách duy nhất là in ra giấy.', ok: false },
    { t: 'Cắm USB vào máy tính cần nhẹ tay, đúng chiều.', ok: true }
  ],
  /* Lớp 5, chủ đề 4 (Bài 5. Bản quyền nội dung thông tin) */
  '5-4': [
    { q: 'Bản quyền nội dung thông tin là quyền của ai?', options: ['Của người đọc', 'Của tác giả', 'Của bất kì ai tìm thấy trên mạng'], answer: 1 },
    { q: 'Em dùng một bài thơ không rõ tác giả. Em ghi nguồn thế nào?', options: ['Ghi tên mình là tác giả', 'Không cần ghi gì', 'Ghi "Sưu tầm"'], answer: 2 },
    { q: 'Em kể lại một câu chuyện bằng lời của mình. Em ghi thế nào?', options: ['Ghi "Phỏng theo" và tên câu chuyện', 'Ghi tên mình là tác giả', 'Không ghi gì'], answer: 0 },
    { q: 'Thông tin nào là thông tin riêng tư?', options: ['Tên một con sông ở Việt Nam', 'Bài thơ in trong sách giáo khoa', 'Địa chỉ nhà và số điện thoại'], answer: 2 },
    { q: 'Thấy bạn xem thư riêng của người khác khi chưa được phép, em nên làm gì?', options: ['Không đồng tình, góp ý và nhắc nhở bạn', 'Cùng xem với bạn', 'Kể cho cả lớp nghe'], answer: 0 },
    { q: 'Nội dung thông tin có thể ở những dạng nào?', options: ['Chỉ ở dạng văn bản', 'Văn bản, hình ảnh, âm thanh hay đa phương tiện', 'Chỉ ở dạng hình ảnh'], answer: 1 },
    { q: 'Dòng "Bản quyền © (2024) thuộc nhóm tác giả lớp 5A" ghi trên sản phẩm để làm gì?', options: ['Để trang trí cho đẹp', 'Để mọi người tự do chép mà không cần hỏi', 'Để ghi tác giả và giữ bản quyền cho sản phẩm'], answer: 2 },
    { t: 'Chép bài của bạn trong giờ kiểm tra là truy cập nội dung của người khác khi chưa được phép.', ok: true },
    { t: 'Lấy hình ảnh trên mạng để dùng thì không cần ghi nguồn.', ok: false },
    { t: 'Khi đang làm sản phẩm, tác giả cần giữ bí mật sản phẩm của mình.', ok: true },
    { t: 'Truy cập nội dung của người khác khi chưa được phép, dù vô tình hay cố ý, đều là sai.', ok: true }
  ]
};
