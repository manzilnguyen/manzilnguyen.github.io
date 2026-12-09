## Vấn đề hay gặp nhất khi làm Camera AI

Lúc mới làm **Guardian Security AI (`SMART_GUARDIAN`)**, mô hình **YOLOv8** chạy trên video mẫu khá ổn. Nhưng khi cắm vào camera thật, đủ thứ chuyện bắt đầu xảy ra: ánh sáng thay đổi, góc quay bị khuất, hoặc người cúi xuống nhặt đồ bị nhận nhầm là té ngã.

Chỉ cần hệ thống báo nhầm liên tục vài lần là người dùng sẽ tắt luôn vì phiền.

## Cách tôi xử lý: kiểm tra 2 bước

Thay vì tin ngay kết quả từ một mô hình duy nhất, tôi tách luồng xử lý thành 2 bước:

1. **Bước 1 — Chạy nhanh tại máy (YOLOv8 + OpenVINO):**
   - Dùng `YOLOv8` và `YOLOv8-Pose` để phát hiện người, xe, vũ khí, té ngã và va chạm.
   - Xuất sang **OpenVINO** để máy cấu hình phổ thông (chạy CPU) vẫn giữ được tốc độ khung hình ổn định.
2. **Bước 2 — Gửi ảnh cho Cloud AI kiểm tra lại:**
   - Khi bước 1 nghi có sự cố, hệ thống chụp một khung hình (snapshot) gửi lên Cloud AI để xem toàn cảnh có đúng là tình huống nguy hiểm thật hay chỉ là nhận nhầm.
   - Đúng sự cố thật thì mới lưu video bằng chứng vào thư mục `evidence/`, phát cảnh báo âm thanh và gửi ảnh/video qua **Telegram**.

```python
# Luồng kiểm tra 2 bước gọn nhẹ
def handle_detection(frame, event_type, confidence):
    if confidence < EDGE_THRESHOLD:
        return False

    verified, reason = verify_snapshot_with_cloud_ai(frame, event_type)
    if verified:
        save_evidence_clip(frame, event_type)
        send_telegram_alert(frame, event_type, reason)
        return True
    return False
```

## Vài chi tiết nhỏ nhưng rất cần

- **Tách luồng giao diện và luồng xử lý video:** Giao diện viết bằng **PySide6** chạy tách biệt với luồng đọc Webcam/RTSP và gọi API, nhờ vậy cửa sổ không bị đơ khi mạng chậm.
- **Lưu log bằng SQLite:** Lưu lại toàn bộ sự kiện giúp xem lại lịch sử và chỉnh ngưỡng nhận diện dễ hơn nhiều.

---

Mã nguồn dự án hiện ở [SMART_GUARDIAN trên GitHub](https://github.com/manzilnguyen/SMART_GUARDIAN).
