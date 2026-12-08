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
  /* Lớp 5, chủ đề 3 (Bài 3. Thông tin trong giải quyết vấn đề; Bài 4. Cây thư mục và tìm kiếm tệp) */
  '5-3': [
    { q: 'Bạn Minh cần chọn đồ mặc cho chuyến đi Đà Lạt. Thông tin nào giúp Minh nhiều nhất?', options: ['Giá vé xem phim', 'Tên các bạn cùng lớp', 'Thời tiết ở Đà Lạt những ngày đi'], answer: 2 },
    { q: 'Muốn giải quyết tốt một vấn đề, việc đầu tiên em nên làm là gì?', options: ['Tìm hiểu, thu thập thông tin về vấn đề', 'Đoán đại một cách làm', 'Bỏ qua vấn đề'], answer: 0 },
    { q: 'Đặt tên tệp ảnh chụp buổi cắm trại, tên nào dễ tìm lại nhất?', options: ['anh1.jpg', 'Cam-trai-lop-5A.jpg', 'abcxyz.jpg'], answer: 1 },
    { q: 'Em chỉ nhớ một phần tên tệp mà quên chỗ lưu. Em làm gì để tìm nhanh?', options: ['Mở lần lượt từng tệp trong máy', 'Gõ phần tên nhớ được vào ô tìm kiếm', 'Tạo lại một tệp mới'], answer: 1 },
    { t: 'Nên lưu mọi tệp chung một chỗ, không cần chia ra các thư mục.', ok: false }
  ],
  /* Lớp 5, chủ đề 4 (Bài 5. Bản quyền nội dung thông tin) */
  '5-4': [
    { q: 'Bản quyền nội dung thông tin là quyền của ai?', options: ['Của người đọc', 'Của tác giả', 'Của bất kì ai tìm thấy trên mạng'], answer: 1 },
    { q: 'Em dùng một bài thơ không rõ tác giả. Em ghi nguồn ra sao?', options: ['Ghi tên mình là tác giả', 'Không cần ghi gì', 'Ghi "Sưu tầm"'], answer: 2 },
    { q: 'Em kể lại một câu chuyện bằng lời của mình. Em ghi ra sao?', options: ['Ghi "Phỏng theo" và tên câu chuyện', 'Ghi tên mình là tác giả', 'Không ghi gì'], answer: 0 },
    { q: 'Thông tin nào là thông tin riêng tư?', options: ['Tên một con sông ở Việt Nam', 'Bài thơ in trong sách giáo khoa', 'Địa chỉ nhà và số điện thoại'], answer: 2 },
    { q: 'Thấy bạn xem thư riêng của người khác khi chưa được phép, em nên làm gì?', options: ['Không đồng tình, góp ý và nhắc nhở bạn', 'Cùng xem với bạn', 'Kể cho cả lớp nghe'], answer: 0 },
    { q: 'Nội dung thông tin có thể ở những dạng nào?', options: ['Chỉ ở dạng văn bản', 'Văn bản, hình ảnh, âm thanh hay đa phương tiện', 'Chỉ ở dạng hình ảnh'], answer: 1 },
    { q: 'Dòng "Bản quyền © (2024) thuộc nhóm tác giả lớp 5A" ghi trên sản phẩm để làm gì?', options: ['Để trang trí cho đẹp', 'Để mọi người tự do chép mà không cần hỏi', 'Để ghi tác giả và giữ bản quyền cho sản phẩm'], answer: 2 },
    { t: 'Chép bài của bạn trong giờ kiểm tra là truy cập nội dung của người khác khi chưa được phép.', ok: true },
    { t: 'Lấy hình ảnh trên mạng để dùng thì không cần ghi nguồn.', ok: false },
    { t: 'Khi đang làm sản phẩm, tác giả cần giữ bí mật sản phẩm của mình.', ok: true },
    { t: 'Truy cập nội dung của người khác khi chưa được phép, dù vô tình hay cố ý, đều là sai.', ok: true },
    { q: 'Em muốn dùng một bức ảnh của bạn Lan trong bài trình chiếu. Em nên làm gì?', options: ['Xin phép Lan và ghi rõ tên Lan dưới ảnh', 'Cứ dùng, không cần hỏi', 'Ghi tên mình dưới ảnh'], answer: 0 },
    { q: 'Bạn Nam đọc lén nhật kí của em gái. Việc làm đó ra sao?', options: ['Sai, vì nhật kí là thông tin riêng tư', 'Đúng, vì là người trong nhà', 'Không sao, vì chỉ đọc chứ không kể'], answer: 0 },
    { q: 'Ghi rõ nguồn khi dùng bài viết, hình ảnh của người khác là để làm gì?', options: ['Để bài dài hơn', 'Để tôn trọng tác giả và bản quyền', 'Để khoe với bạn bè'], answer: 1 },
    { t: 'Bài viết do em tự viết ra thì em là tác giả của bài viết đó.', ok: true },
    { t: 'Chép nguyên bài văn trên mạng rồi ghi tên mình là tác giả là việc làm đúng.', ok: false }
  ],
  /* Lớp 3, chủ đề 2 (Bài 6. Khám phá thông tin trên Internet) */
  '3-2': [
    { q: 'Khi truy cập Internet, em có thể xem những gì?', options: ['Tin tức và chương trình giải trí như phim hoạt hình, ca nhạc.', 'Chỉ xem được giờ.', 'Không xem được gì.'], answer: 0 },
    { q: 'Ba của Khoa đọc tin tức trong nước và thế giới trên Internet bằng thiết bị nào?', options: ['Điện thoại thông minh', 'Nồi cơm điện', 'Quạt máy'], answer: 0 },
    { q: 'Muốn xem chương trình giải trí trên Internet bằng ti vi, ti vi cần có gì?', options: ['Kết nối Internet', 'Cái loa thật to', 'Ăng-ten hình con bướm'], answer: 0 },
    { q: 'Internet được ví như cái gì?', options: ['Kho thông tin khổng lồ', 'Cái tủ đựng quần áo', 'Hộp bút'], answer: 0 },
    { q: 'Thông tin trên Internet có đặc điểm nào?', options: ['Đa dạng, phong phú và được cập nhật thường xuyên.', 'Lúc nào cũng đúng.', 'Không bao giờ thay đổi.'], answer: 0 },
    { q: 'Em muốn xem dự báo thời tiết tuần tới. Em có thể tìm ở đâu?', options: ['Trên Internet', 'Trong hộp bút', 'Trong tủ lạnh'], answer: 0 },
    { q: 'Trang thông tin nào không phù hợp với em?', options: ['Trang có nội dung bạo lực.', 'Trang về trò chơi dân gian.', 'Trang về lịch sử, địa lí.'], answer: 0 },
    { q: 'Vào Internet, em gặp hình ảnh làm em sợ. Em nên làm gì?', options: ['Tắt đi và kể với ba má hoặc thầy cô.', 'Xem tiếp cho biết.', 'Gửi cho bạn cùng xem.'], answer: 0 },
    { q: 'Internet có thể giúp em việc nào dưới đây?', options: ['Gọi video hỏi thăm ông bà ở xa.', 'Quét nhà giùm má.', 'Tưới cây ngoài vườn.'], answer: 0 },
    { t: 'Không phải thông tin nào trên Internet cũng phù hợp với các em.', ok: true },
    { t: 'Thông tin trên Internet luôn đáng tin cậy và luôn chính xác.', ok: false },
    { t: 'Khi dùng Internet, em cần được thầy cô hoặc ba má cho phép và hướng dẫn.', ok: true },
    { t: 'Có những thông tin không có sẵn trong máy tính nhưng tìm thấy được trên Internet.', ok: true },
    { t: 'Trên Internet chỉ có tin tức, không có phim hoạt hình hay ca nhạc.', ok: false },
    { t: 'Gặp trang có nội dung khó hiểu, em có thể nhờ người lớn giúp tìm trang phù hợp.', ok: true },
    { q: 'Em muốn nghe một bài hát thiếu nhi trên Internet. Em nên làm gì trước?', options: ['Tự bấm vào mọi trang lạ', 'Xin phép ba má hoặc thầy cô', 'Tải ngay mọi thứ về máy'], answer: 1 },
    { q: 'Thông tin trên Internet được cập nhật ra sao?', options: ['Không bao giờ thay đổi', 'Chỉ đổi mỗi năm một lần', 'Thường xuyên được cập nhật'], answer: 2 },
    { t: 'Trên Internet, em có thể xem dự báo thời tiết của nhiều ngày tới.', ok: true }
  ],
  /* Lớp 3, chủ đề 3 (Bài 7. Sắp xếp để dễ tìm) */
  '3-3': [
    { q: 'Vì sao nên sắp xếp đồ vật hợp lí?', options: ['Để quản lí dễ hơn và tìm nhanh hơn.', 'Để người khác khó tìm thấy.', 'Để đồ vật đẹp hơn.'], answer: 0 },
    { q: 'Sắp xếp là gì?', options: ['Phân loại đồ vật, dữ liệu vào các nhóm có đặc điểm chung.', 'Bỏ hết đồ vật vào một hộp.', 'Vứt bỏ đồ vật cũ.'], answer: 0 },
    { q: 'Đồ vật nào thuộc nhóm bộ phận của máy tính?', options: ['Bàn phím', 'Nồi cơm điện', 'Máy sấy tóc'], answer: 0 },
    { q: 'Đồ vật nào thuộc nhóm đồ điện trong nhà?', options: ['Tủ lạnh', 'Chuột máy tính', 'Màn hình máy tính'], answer: 0 },
    { q: 'Con vật nào sống dưới nước?', options: ['Cá mập', 'Sư tử', 'Ngựa'], answer: 0 },
    { q: 'Con vật nào sống trong rừng?', options: ['Voi', 'Mèo', 'Chó'], answer: 0 },
    { q: 'Quyển Toán 3 nên xếp vào ngăn nào của giá sách?', options: ['Sách giáo khoa', 'Truyện, thơ', 'Vở viết'], answer: 0 },
    { q: 'Quyển Truyện cổ tích nên xếp vào ngăn nào của giá sách?', options: ['Truyện, thơ', 'Sách giáo khoa', 'Vở viết'], answer: 0 },
    { q: 'Nhóm xe buýt, xe hơi, vợt cầu lông, xe jeep: đồ chơi nào bị xếp nhầm?', options: ['Vợt cầu lông', 'Xe buýt', 'Xe jeep'], answer: 0 },
    { q: 'Cà rốt thuộc nhóm nào?', options: ['Củ', 'Trái', 'Rau'], answer: 0 },
    { q: 'Mồng tơi thuộc nhóm nào?', options: ['Rau', 'Củ', 'Trái'], answer: 0 },
    { t: 'Tìm cục gôm trong khay đã chia ngăn nhanh hơn tìm trong đống đồ lộn xộn.', ok: true },
    { t: 'Khi đồ vật đã được sắp xếp, muốn tìm một đồ vật em chỉ cần tìm trong nhóm tương ứng.', ok: true },
    { t: 'Nhóm càng nhiều đồ vật thì tìm càng nhanh.', ok: false },
    { t: 'Các số từ 1 đến 20 có thể xếp thành nhóm số chẵn và nhóm số lẻ.', ok: true }
  ],
  /* Lớp 3, chủ đề 4 (Bài 10. Bảo vệ thông tin khi dùng máy tính) */
  '3-4': [
    { q: 'Thông tin nào là thông tin cá nhân của em?', options: ['Họ tên và địa chỉ nhà em', 'Tên một bài hát thiếu nhi', 'Tên một con sông'], answer: 0 },
    { q: 'Ngoài Internet, em còn có thể chép thông tin sang máy tính khác bằng gì?', options: ['Bằng USB hoặc thẻ nhớ', 'Bằng bút chì', 'Bằng cục tẩy'], answer: 0 },
    { q: 'Người lạ trên mạng hỏi địa chỉ nhà em. Em làm gì?', options: ['Trả lời ngay cho vui.', 'Không trả lời và kể cho ba má biết.', 'Gửi luôn cả số điện thoại của ba.'], answer: 1 },
    { q: 'Vì sao nên đặt mật khẩu cho máy tính?', options: ['Để máy chạy nhanh hơn.', 'Để người khác không tự ý xem thông tin trong máy.', 'Để màn hình sáng hơn.'], answer: 1 },
    { q: 'Mật khẩu của em nên cho ai biết?', options: ['Cho tất cả các bạn trong lớp.', 'Cho người lạ hỏi trên mạng.', 'Giữ kín, chỉ ba má biết khi cần.'], answer: 2 },
    { q: 'Người lạ gửi cho em một tệp trên mạng. Em nên làm gì?', options: ['Mở tệp ra xem ngay.', 'Không mở, báo cho người lớn biết.', 'Gửi tệp đó cho các bạn.'], answer: 1 },
    { q: 'Kẻ xấu có thông tin cá nhân của em thì có thể làm gì?', options: ['Mạo danh em để lừa bạn bè, người thân.', 'Giúp em học giỏi hơn.', 'Không làm được gì cả.'], answer: 0 },
    { q: 'Thông tin nào em có thể chia sẻ với các bạn?', options: ['Số điện thoại của ba', 'Nơi làm việc của má', 'Bài thơ em thích nhất'], answer: 2 },
    { q: 'Máy tính lưu được những dạng thông tin nào?', options: ['Chỉ có chữ', 'Chữ, hình ảnh và âm thanh', 'Chỉ có hình ảnh'], answer: 1 },
    { t: 'Máy tính chỉ trao đổi thông tin được khi có Internet.', ok: false },
    { t: 'USB là thiết bị dùng để lưu trữ và trao đổi thông tin.', ok: true },
    { t: 'Em không nên trò chuyện hay gửi thông tin cá nhân cho người lạ trên mạng.', ok: true },
    { t: 'Ảnh gia đình em có thể được lưu trong máy tính.', ok: true }
  ],
  /* Lớp 3, chủ đề 5 (Bài 11–13. Trình chiếu, thế giới tự nhiên, chuột) */
  '3-5': [
    { q: 'Muốn thêm một trang chiếu mới, em chọn lệnh nào?', options: ['New Slide', 'Save', 'Delete'], answer: 0 },
    { q: 'Muốn chèn ảnh vào trang chiếu, em chọn thẻ nào trên dải lệnh?', options: ['Thẻ Home', 'Thẻ Insert', 'Thẻ File'], answer: 1 },
    { q: 'Muốn lưu bài trình chiếu, em chọn lệnh nào?', options: ['File › Save', 'Insert › Picture', 'Home › New Slide'], answer: 0 },
    { t: 'Nháy nút phải chuột thường mở ra một bảng chọn các lệnh.', ok: true }
  ],
  /* Lớp 3, chủ đề 6 (Bài 14–16. Giải quyết vấn đề với sự trợ giúp của máy tính) */
  '3-6': [
    { q: 'Buổi sáng, việc nào em làm trước tiên?', options: ['Thức dậy', 'Ăn sáng', 'Mang giày dép đi học'], answer: 0 },
    { q: 'Vì sao nên chia một việc lớn thành các việc nhỏ?', options: ['Để dễ làm hơn, biết việc nào làm trước, việc nào làm sau.', 'Để khỏi phải làm.', 'Để làm lâu hơn.'], answer: 0 },
    { q: 'Trong câu "Nếu trời mưa thì em mang áo mưa", điều kiện là gì?', options: ['Em mang áo mưa', 'Trời mưa', 'Đi học'], answer: 1 },
    { q: 'Nếu đèn giao thông màu đỏ thì em làm gì?', options: ['Dừng lại', 'Chạy thật nhanh qua đường', 'Đi tiếp như thường'], answer: 0 },
    { q: 'Thấy nhà bị cháy, em gọi số nào?', options: ['113', '114', '115'], answer: 1 },
    { q: 'Có người bị bệnh nặng cần xe cứu thương, em gọi số nào?', options: ['111', '114', '115'], answer: 2 },
    { q: 'Khi làm bài trình chiếu, việc nào làm trên máy tính?', options: ['Cả nhóm bàn ý tưởng', 'Gõ chữ và chèn ảnh vào trang chiếu', 'Đo chỗ trồng hoa'], answer: 1 },
    { q: 'Làm bài trình chiếu, việc nhỏ nào làm đầu tiên?', options: ['Lên ý tưởng', 'Lưu tệp', 'Trình chiếu cho cả lớp xem'], answer: 0 },
    { q: 'Vẽ ngôi nhà, em vẽ gì trước?', options: ['Cánh cửa ra vào', 'Khung nhà và mái nhà', 'Hai cửa sổ'], answer: 1 },
    { t: 'Có việc phải làm đúng thứ tự thì mới cho kết quả đúng.', ok: true },
    { t: 'Sau chữ "Nếu" là việc sẽ làm, sau chữ "thì" là điều kiện.', ok: false },
    { t: 'Máy tính có thể giúp em gõ chữ, chèn ảnh và trình chiếu bài cho cả lớp xem.', ok: true },
    { t: 'Chỉ nên gọi số khẩn cấp khi có chuyện thật, không gọi để đùa giỡn.', ok: true },
    { q: 'Trong câu "Nếu làm bài xong sớm thì em đọc thêm truyện", việc sẽ làm là gì?', options: ['Làm bài xong sớm', 'Em đọc thêm truyện', 'Em đi ngủ'], answer: 1 },
    { t: 'Máy tính có thể giúp em tìm thông tin trên Internet để làm bài.', ok: true }
  ]
};
