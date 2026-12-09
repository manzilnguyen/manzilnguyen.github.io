## Bài toán thực tế của Camera AI giám sát

Khi bắt tay phát triển **Guardian Security AI (`SMART_GUARDIAN`)**, bài học đầu tiên mình rút ra là khoảng cách rất lớn giữa một mô hình chạy đẹp trong notebook và một hệ thống camera an ninh vận hành liên tục 24/7.

Các mô hình phát hiện vật thể thời gian thực như **YOLOv8** rất nhanh và nhạy, nhưng trong môi trường thực tế — ánh sáng thay đổi, góc quay hẹp, vật thể bị che khuất — chỉ cần một vài khung hình nhận diện nhầm (ví dụ nhầm vật dụng cầm tay với vũ khí, hoặc người cúi xuống nhặt đồ bị hiểu nhầm là té ngã) sẽ tạo ra hàng loạt **cảnh báo giả (false positives)**. Khi cảnh báo giả xảy ra liên tục, người dùng sẽ mất niềm tin và tắt hệ thống.

## Kiến trúc xác minh hai lớp (Edge + Cloud GenAI)

Để giải quyết trọn vẹn bài toán giữa **tốc độ thời gian thực** và **độ tin cậy ngữ cảnh**, mình áp dụng kiến trúc lai hai tầng:

1. **Tầng 1 — Suy luận thời gian thực tại biên (Edge Inference):**
   - Sử dụng `YOLOv8` kết hợp `YOLOv8-Pose` để theo dõi đồng thời người, phương tiện, vũ khí và tư thế cơ thể (phát hiện té ngã, va chạm).
   - Chuyển đổi và tối ưu mô hình sang **OpenVINO** để đạt tốc độ khung hình ổn định ngay cả trên CPU/phần cứng phổ thông.
2. **Tầng 2 — Tái kiểm chứng ngữ cảnh bằng Cloud Generative AI:**
   - Khi Tầng 1 kích hoạt cờ nghi ngờ, hệ thống không vội hú còi hay gửi tin nhắn ngay.
   - Thay vào đó, một khung hình đại diện (snapshot) được gửi tới mô hình **Multimodal Generative AI** để đánh giá lại toàn cảnh (ví dụ phân biệt tình huống nguy hiểm thật với vật thể vô hại).
   - Chỉ khi vượt qua lớp kiểm chứng, hệ thống mới đồng thời: lưu video bằng chứng vào `evidence/`, phát cảnh báo giọng nói tại chỗ và gửi thông báo kèm ảnh/video tức thì qua **Telegram Bot**.

```python
# Minh họa luồng quyết định hai lớp (Two-Stage Verification)
def handle_detection(frame, event_type, confidence):
    if confidence < EDGE_THRESHOLD:
        return False

    # Tầng 2: Xác minh ngữ cảnh bằng Cloud GenAI trước khi cảnh báo
    verified, reason = verify_snapshot_with_cloud_ai(frame, event_type)
    if verified:
        save_evidence_clip(frame, event_type)
        send_telegram_alert(frame, event_type, reason)
        return True
    return False
```

## Những điểm tối ưu kỹ thuật đáng giá

- **Tách luồng giao diện và suy luận:** Giao diện điều khiển xây dựng bằng **PySide6** tách biệt với luồng đọc RTSP/Webcam và luồng gọi API xác minh, đảm bảo ứng dụng không bao giờ bị treo khung hình.
- **Lưu vết có cấu trúc:** Toàn bộ lịch sử sự kiện được ghi nhận vào **SQLite** giúp tra cứu, đánh giá lại độ chính xác và liên tục tinh chỉnh ngưỡng nhận diện.

> Một hệ thống AI tốt ngoài đời thực không chỉ đo bằng chỉ số mAP trên tập test, mà bằng sự an tâm của người dùng khi bật hệ thống lên mỗi ngày.

---

Bạn có thể xem thêm mã nguồn dự án tại [SMART_GUARDIAN trên GitHub](https://github.com/manzilnguyen/SMART_GUARDIAN).
