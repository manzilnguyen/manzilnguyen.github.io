## Sự thật phũ phàng khi vừa mua VPS: Bạn chưa kịp cài web, bot đã gõ cửa tới tấp

Có một "đặc sản" mà bất kỳ ai mới thuê máy chủ Linux (VPS) cũng sẽ chứng kiến nếu lỡ tay mở file `/var/log/auth.log`: máy vừa bật lên được 15 phút, chưa kịp trỏ tên miền, chưa có nổi một người dùng thật, nhưng đã có hàng trăm địa chỉ IP từ khắp địa cầu thay phiên nhau gõ cửa **cổng 22 (SSH)** thử đăng nhập bằng `root / 123456`, `admin / password`, `ubuntu / ubuntu` nhiệt tình như hàng xóm sang hỏi mật khẩu Wi-Fi.

Thay vì chỉ chặn thẳng tay trong im lặng, dân an toàn thông tin có một thú vui vừa mang tính nghiên cứu vừa cực kỳ giải trí: **đặt bẫy Honeypot (hũ mật)**. Và **SSHWATCH** là một dự án mã nguồn mở giúp bạn dựng bẫy SSH kèm **Dashboard bản đồ tấn công thời gian thực** đẹp như phim điện ảnh ngay trên VPS Ubuntu/Debian.

---

## 1. Hiểu nhanh Honeypot SSH kiểu "đời thường"

Hãy tưởng tượng ngôi nhà của bạn có cửa chính ở mặt tiền (cổng `22`).
- Bình thường, trộm cứ đứng trước cửa chính thử cả chùm chìa khóa vạn năng.
- Với **SSHWATCH**, bạn âm thầm **dời cửa chính thật sang một lối bí mật** (ví dụ cổng `52022`, khóa bằng SSH Key xịn).
- Còn cánh cửa cũ ở cổng `22`? Bạn biến nó thành **phim trường giả (Honeypot `sshpot`)**. Khi bot dò mật khẩu ghé thăm, cửa giả "mở toang" cho nó bước vào một cái **shell giả bị cách ly hoàn toàn**.

Bot tưởng mình vừa hack được máy chủ xịn, hí hửng gõ đủ thứ lệnh tải mã độc đào coin hay thêm khóa SSH. Thực tế, **chẳng có lệnh nào chạm được vào hệ điều hành thật** — toàn bộ tên đăng nhập, mật khẩu, IP, mã ASN và dòng lệnh bot gõ đều bị ghi lại và bắn trực tiếp lên **Dashboard web realtime** để bạn vừa nhâm nhi cà phê vừa quan sát.

---

## 2. SSHWATCH hiển thị cho bạn xem những gì?

Khi chạy lên, giao diện theo dõi thời gian thực của **SSHWATCH** (`github.com/anonyvietofficial/sshwatch`) cho thấy rất nhiều dữ liệu thú vị về "hệ sinh thái bot" trên Internet:

- **Bản đồ thế giới trực tiếp:** Thấy ngay các làn sóng quét cổng đang đổ về từ quốc gia và nhà mạng (ASN) nào.
- **Bảng xếp hạng tài khoản & mật khẩu bị thử nhiều nhất:** Nhìn một lần là hiểu ngay vì sao đặt mật khẩu kiểu `admin123` hay `P@ssw0rd` trên server chẳng khác nào để chìa khóa dưới tấm thảm chùi chân.
- **Nhật ký lệnh hậu xâm nhập (Post-exploitation log):** Xem các chiến dịch botnet tự động thường chạy script gì sau khi vào được shell (tải binary từ URL nào, kiểm tra CPU ra sao, tìm cách cài persistence thế nào).

---

## 3. Khoan bấm Enter! 4 nguyên tắc an toàn BẮT BUỘC trước khi dựng Honeypot

Honeypot sinh ra để **học hỏi và thu thập tình báo phòng thủ (Threat Intelligence)**, nhưng đừng bao giờ nghịch bẫy trên nhầm chỗ. Trước khi thử nghiệm, hãy ghi nhớ 4 quy tắc sống còn:

1. **Dùng VPS lab riêng biệt, tuyệt đối không cài trên server Production:** Đừng đặt "hũ mật" hút bot ngay cạnh máy chủ đang chạy website kinh doanh hoặc cơ sở dữ liệu khách hàng. Một con VPS test giá rẻ, trống trơn là lựa chọn an toàn nhất.
2. **Đọc mã nguồn trước khi chạy lệnh cài tự động:** Thói quen chuẩn của dân bảo mật là kiểm tra repo chính thức trên GitHub trước khi chạy bất kỳ đoạn script `curl ... | sudo bash` nào — hiểu rõ script sẽ sửa file cấu hình SSH nào và mở những cổng nào.
3. **Luôn giữ sẵn một phiên SSH đang kết nối và kiểm tra cổng mới trước khi thoát:** Khi đổi SSH thật sang cổng khác (như `52022`), nhớ mở cổng đó trên tường lửa (`ufw` hoặc Firewall của nhà cung cấp Cloud), mở một cửa sổ terminal **thứ hai** đăng nhập thử thành công rồi mới đóng cửa sổ đầu. Nhờ vậy bạn sẽ không bao giờ rơi vào cảnh "tự khóa mình ngoài cửa".
4. **Cổng SSH thật phải khóa chặt bằng SSH Key:** Tắt đăng nhập bằng mật khẩu (`PasswordAuthentication no`) và dùng khóa `ed25519` trên cổng SSH thật để bot có dò tới năm sau cũng bó tay.

```bash
# Kiểm tra nhanh cấu hình sshd trước khi reload (tránh lỗi cú pháp gây rớt SSH)
sudo sshd -t

# Mở cổng SSH thật mới trên UFW (ví dụ 52022) trước khi đóng phiên cũ
sudo ufw allow 52022/tcp
```

---

## 4. Nếu muốn vọc sâu hơn: So sánh SSHWATCH với các Honeypot mã nguồn mở khác

| Công cụ | Điểm mạnh nổi bật | Hợp với ai? |
| :--- | :--- | :--- |
| **SSHWATCH** | Cài gọn trên Ubuntu/Debian, có sẵn Dashboard bản đồ realtime đẹp mắt | Người mới muốn trải nghiệm nhanh và trực quan trên 1 VPS nhỏ |
| **Cowrie** (`cowrie/cowrie`) | Honeypot SSH/Telnet viết bằng Python rất nổi tiếng, giả lập hệ thống file sâu | Dân học SOC / Blue Team muốn ghép log vào ELK hoặc Grafana |
| **T-Pot** (`dtag-dev-sec/tpotce`) | "Siêu thị" hàng chục loại honeypot + Elastic Dashboard cực khủng | Lab chuyên sâu có VPS/máy chủ RAM từ 8–16GB trở lên |
| **Sshesame** (`jaksi/sshesame`) | Siêu nhẹ viết bằng Go, ít tốn tài nguyên | VPS cấu hình cực thấp chỉ cần ghi log gọn nhẹ |

---

## 5. Bài học rút ra sau 24 giờ ngồi xem Dashboard

Chỉ cần để Honeypot chạy đúng một ngày, bạn sẽ tự rút ra bài học bảo mật đắt giá hơn cả trăm trang slide lý thuyết: **Internet không bao giờ yên bình, và tấn công tự động không chừa một địa chỉ IP nào dù website của bạn còn chưa ra mắt.**

Vì vậy, với mọi máy chủ thật bạn đang vận hành, hãy làm ngay 4 việc cơ bản này: **dùng SSH Key thay mật khẩu, tắt đăng nhập `root` trực tiếp, bật tường lửa chỉ mở đúng cổng cần thiết và cập nhật hệ điều hành đều đặn**. Còn việc cho bot "diễn hài" trên cổng 22, cứ để riêng cho con VPS lab lo!
