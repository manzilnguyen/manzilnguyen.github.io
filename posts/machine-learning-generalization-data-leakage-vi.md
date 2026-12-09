## Nghịch lý quen thuộc trong Học máy (Machine Learning)

Rất nhiều dự án Học máy đạt độ chính xác **97–99%** trên tập kiểm thử (validation/test set) lúc huấn luyện, nhưng khi mang ra chạy với dữ liệu thực tế lại tụt thê thảm. Phần lớn trường hợp không phải do thuật toán quá yếu, mà do những cái bẫy nền tảng trong **đánh đổi Bias–Variance, rò rỉ dữ liệu (Data Leakage)** và **dịch chuyển phân phối (Data Drift)**.

## 1. Hiểu đúng đánh đổi Bias – Variance

Mục tiêu thực sự của Học máy không phải là học thuộc tập huấn luyện, mà là **khái quát hóa (generalization)** tốt trên dữ liệu chưa từng thấy:

- **High Bias (Underfitting):** Mô hình quá đơn giản hoặc thiếu đặc trưng quan trọng — sai ngay cả trên tập train lẫn tập test.
- **High Variance (Overfitting):** Mô hình quá phức tạp so với lượng dữ liệu, học thuộc cả nhiễu — điểm train gần 100% nhưng sang dữ liệu mới lại sai hàng loạt.

Cách chẩn đoán nhanh nhất luôn là so sánh song song **đường cong loss trên tập train và tập validation**: nếu train giảm sâu còn validation bắt đầu ngóc lên, hãy ưu tiên **tăng chất lượng dữ liệu, regularization (dropout, weight decay), giảm độ phức tạp hoặc dừng sớm (early stopping)** trước khi đổi sang kiến trúc nặng hơn.

## 2. Data Leakage — Kẻ phá hoại thầm lặng

**Data Leakage (rò rỉ dữ liệu)** xảy ra khi thông tin từ tập kiểm thử vô tình lọt sang tập huấn luyện, tạo ra ảo giác mô hình cực giỏi nhưng thực chất chỉ đang "nhìn trước đáp án".

### Ba dạng rò rỉ hay gặp nhất ngoài thực tế
1. **Tiền xử lý trước khi chia tập:** Tính giá trị trung bình, độ lệch chuẩn (`StandardScaler`), điền giá trị thiếu hoặc cân bằng lớp (`SMOTE`) trên **toàn bộ dataset** rồi mới chia train/test. Luôn phải fit scaler **chỉ trên tập train**, sau đó mới transform tập test.
2. **Rò rỉ khung hình video & chuỗi thời gian (Temporal / Group Leakage):** Trong bài toán Computer Vision (như nhận diện từ camera), nếu cắt ngẫu nhiên 1.000 khung hình từ cùng một đoạn video rồi chia ngẫu nhiên vào train và test, hai khung hình cách nhau 0,1 giây gần như giống hệt nhau. Cách chia đúng là **chia theo từng video / từng địa điểm / từng người (Group Split)** hoặc **chia theo mốc thời gian (Time-based Split)**.
3. **Target Leakage:** Đưa vào tập đặc trưng một cột chỉ xuất hiện *sau khi* sự kiện cần dự đoán đã xảy ra.

```python
# ĐÚNG: Gói toàn bộ bước tiền xử lý trong Pipeline để tránh Data Leakage
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

pipe = Pipeline([
    ("scaler", StandardScaler()),   # Chỉ fit trên X_train
    ("model", RandomForestClassifier(random_state=42))
])
pipe.fit(X_train, y_train)
score = pipe.score(X_test, y_test)
```

## 3. Chọn sai thước đo (Metric) là đi sai hướng

**Accuracy (tỷ lệ đoán đúng chung)** rất dễ gây đánh lừa khi dữ liệu mất cân bằng. Ví dụ trong phát hiện gian lận hoặc phát hiện mối nguy trên camera an ninh, 99% mẫu là bình thường; một mô hình lười biếng luôn đoán *"bình thường"* vẫn đạt 99% Accuracy nhưng hoàn toàn vô dụng.

Hãy chọn chỉ số theo **chi phí sai sót thực tế**:

- **Ưu tiên Recall** khi việc **bỏ sót** rất nguy hiểm (phát hiện bệnh, phát hiện tai nạn/vũ khí, phát hiện xâm nhập mạng).
- **Ưu tiên Precision** khi **báo động giả** gây hậu quả lớn (chặn nhầm giao dịch hợp lệ, khóa nhầm tài khoản người dùng).
- Dùng **PR-AUC, F1-Score, Confusion Matrix** hoặc **mAP@50:95** (cho Object Detection) để nhìn trọn vẹn cả hai phía.

## 4. Data Drift: Mô hình không đứng yên sau khi deploy

Thế giới thật thay đổi liên tục: camera đổi góc quay hoặc mùa mưa ánh sáng khác mùa nắng, hành vi người dùng thay đổi, từ khóa xu hướng mới xuất hiện. Hiện tượng này gọi là **Covariate Shift** (phân phối đầu vào đổi) và **Concept Drift** (mối quan hệ giữa đầu vào và nhãn đổi).

Vì vậy một hệ thống Học máy tốt luôn cần **theo dõi phân phối dự đoán theo thời gian, lưu lại các mẫu có độ tin cậy thấp để gán nhãn bổ sung và định kỳ đánh giá lại** trên dữ liệu mới thu thập.

> Thuật toán quyết định trần tiềm năng, nhưng cách chia dữ liệu sạch, chọn đúng metric và quy trình kiểm thử ngoài thực tế mới quyết định mô hình có thực sự dùng được hay không.
