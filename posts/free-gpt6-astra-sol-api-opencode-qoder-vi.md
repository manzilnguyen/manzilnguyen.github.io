## Coding Agent ngày càng "xịn", nhưng tiền API mới là thứ khiến anh em dev đau ví

Nếu bạn đang dùng các trợ lý lập trình thế hệ mới như **OpenCode**, **Qoder**, **Cline** hay **Roo Code**, chắc chắn bạn hiểu cảm giác này: AI đọc cả kho mã nguồn, tự sửa nhiều file cùng lúc thì sướng thật đấy, nhưng nhìn bảng đếm token nhảy số mỗi buổi tối lại thấy ví tiền "thở oxy".

Tin vui là hiện đang có một cổng cấp API trải nghiệm cho phép bạn bắt đầu với **gói credit khởi đầu lên tới 200$ miễn phí** — hỗ trợ các model mạnh cho lập trình và tác vụ agent như **`gpt-6-astra`** và **`gpt-6.1-sol`**, rất phù hợp để cắm thẳng vào **OpenCode**, **Qoder** hoặc script cá nhân để học tập và thử nghiệm.

---

## 1. Có gì đáng thử ở `gpt-6-astra` và `gpt-6.1-sol`?

Hai mã model này hiện đang được cộng đồng lập trình săn đón nhiều khi chạy Coding Agent nhờ tốc độ và độ ổn định khi xử lý dự án nhiều file:

| Model ID | Thế mạnh nổi bật | Nên dùng cho việc gì? |
| :--- | :--- | :--- |
| **`gpt-6-astra`** | Suy luận sâu, đọc ngữ cảnh lớn, xử lý luồng agent phức tạp | Thiết kế kiến trúc, săn bug khó, refactor liên nhiều module |
| **`gpt-6.1-sol`** | Tối ưu mạnh tốc độ và chi phí token, bám sát chất lượng code | Code hằng ngày trong OpenCode / Qoder, viết test, giải thích code |

---

## 2. Hướng dẫn nhận credit 200$ miễn phí và lấy API Key (chỉ cần tài khoản GitHub)

Điều kiện cực kỳ đơn giản: **bạn chỉ cần một tài khoản GitHub** là có thể đăng nhập và kích hoạt hạn mức trải nghiệm (không cần thẻ thanh toán).

1. **Bước 1 — Truy cập cổng cấp API:**
   Mở đường dẫn tại đây: **[Truy cập trang nhận API miễn phí (Link rút gọn ủng hộ blog)](https://link4m.net/NWI6RaR)**
   *(Cảm ơn bạn đã vượt qua link rút gọn — đây là nguồn nhỏ giúp mình duy trì tên miền và chia sẻ thêm nhiều tài nguyên AI miễn phí trên web!)*
2. **Bước 2 — Đăng nhập bằng tài khoản GitHub:**
   Bấm **Sign in with GitHub** để tạo tài khoản và nhận gói credit khởi đầu (200$ theo chương trình hiện hành của nền tảng).
3. **Bước 3 — Tạo API Key & lưu lại `Base URL`:**
   Vào mục **API Keys / Tokens** trong bảng điều khiển, tạo một khóa mới (`sk-...`) và ghi lại địa chỉ **Base URL** chuẩn OpenAI-compatible của nền tảng.
4. **Bước 4 — Chọn model & kiểm thử:**
   Copy đúng tên model `gpt-6-astra` hoặc `gpt-6.1-sol` để dán vào công cụ lập trình bạn đang dùng bên dưới.

---

## 3. Cách gắn nhanh vào OpenCode, Qoder và các Coding Agent

Vì nền tảng cung cấp chuẩn **OpenAI-Compatible API**, bạn có thể cắm trực tiếp vào gần như mọi công cụ code hiện đại chỉ bằng 3 thông số: `Base URL`, `API Key`, và `Model ID`.

### A. Cấu hình cho OpenCode (`opencode.json`)

Trong file cấu hình của **OpenCode**, thêm một custom provider trỏ về `Base URL` vừa lấy:

```json
{
  "provider": {
    "custom-gpt6": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Free GPT-6 Gateway",
      "options": {
        "baseURL": "https://<BASE_URL_CUA_TRANG>/v1",
        "apiKey": "{env:FREE_GPT6_API_KEY}"
      },
      "models": {
        "gpt-6-astra": { "name": "GPT-6 Astra" },
        "gpt-6.1-sol": { "name": "GPT-6.1 Sol" }
      }
    }
  }
}
```

Sau đó đặt biến môi trường `FREE_GPT6_API_KEY` trong terminal rồi khởi chạy `opencode` là chọn dùng được ngay.

### B. Cấu hình cho Qoder / Cline / Roo Code

1. Mở phần **Settings → API Provider** trong **Qoder** (hoặc extension Cline / Roo Code trên VS Code).
2. Chọn loại nhà cung cấp là **OpenAI Compatible**.
3. Điền **Base URL** (kèm đuôi `/v1` nếu công cụ yêu cầu), dán **API Key** và nhập Model ID là `gpt-6.1-sol` (cho tốc độ nhanh hằng ngày) hoặc `gpt-6-astra` (cho tác vụ nặng).

### C. Gọi nhanh bằng Python OpenAI SDK

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://<BASE_URL_CUA_TRANG>/v1",
    api_key=os.getenv("FREE_GPT6_API_KEY")
)

response = client.chat.completions.create(
    model="gpt-6.1-sol",
    messages=[
        {"role": "system", "content": "You are a senior software engineer. Respond in Vietnamese."},
        {"role": "user", "content": "Viết giúp mình hàm kiểm tra mật khẩu mạnh bằng Python."}
    ]
)

print(response.choices[0].message.content)
```

---

## 4. Vài lưu ý an toàn của dân kỹ thuật khi dùng cổng API miễn phí

Để trải nghiệm trọn vẹn mà vẫn bảo vệ tài khoản và mã nguồn của mình, bạn nên giữ 4 thói quen nhỏ sau:

- **Kiểm tra màn hình cấp quyền GitHub OAuth:** Trước khi bấm *Authorize*, hãy nhìn qua danh sách quyền — các cổng API uy tín chỉ cần quyền đọc hồ sơ/email cơ bản (`read:user`, `user:email`), không cần quyền ghi vào kho mã nguồn riêng tư (`repo`).
- **Không gửi dữ liệu mật lên cổng trung gian miễn phí:** Hãy dùng gói credit này cho việc học tập, làm đồ án, dự án cá nhân hoặc code công khai; tuyệt đối không dán file `.env`, mật khẩu, API key sản xuất hay mã nguồn nội bộ của công ty.
- **Lưu API Key trong `.env`:** Không viết cứng key trong code để tránh lỡ tay push lên GitHub công khai.
- **Luôn có phương án dự phòng:** Các chương trình tặng credit miễn phí có thể thay đổi hạn mức hoặc lưu lượng theo thời điểm. Nếu lúc nào cổng bị quá tải, bạn có thể ghé ngay **[MaxLLM Hub](maxllm.html)** trên trang mình để lấy hơn **160 model Cloud miễn phí** (Google AI Studio, Groq, OpenRouter `:free`, GitHub Models) hoặc chạy **AI Offline bằng Ollama** ngay trên máy cá nhân!
