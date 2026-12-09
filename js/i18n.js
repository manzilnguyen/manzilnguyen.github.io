/* ==========================================================================
   Bilingual Portfolio Data — Natural Vietnamese & Crisp English
   Author: Nguyễn Đức Mạnh (@manzilnguyen)
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Nguyễn Đức Mạnh",
    nameEn: "Nguyen Duc Manh",
    handle: "@manzilnguyen",
    avatar: "https://avatars.githubusercontent.com/u/106687197?v=4",
    email: "nguyenducmanh061811@gmail.com",
    github: "https://github.com/manzilnguyen",
    linkedin: "https://www.linkedin.com/in/%C4%91%E1%BB%A9c-m%E1%BA%A1nh-39bb3b20a/",
    siteUrl: "https://manzilnguyen.github.io"
  },

  i18n: {
    vi: {
      meta: {
        title: "Nguyễn Đức Mạnh (@manzilnguyen) — AI, Phần mềm, An toàn thông tin & Game",
        description: "Trang cá nhân và blog kỹ thuật của Nguyễn Đức Mạnh — làm về AI / Computer Vision, phần mềm & web, an toàn thông tin và phát triển game."
      },
      nav: {
        about: "Giới thiệu",
        domains: "Lĩnh vực",
        projects: "Dự án",
        blog: "Blog",
        contact: "Liên hệ"
      },
      hero: {
        status: "Sẵn sàng hợp tác & trao đổi dự án",
        location: "Việt Nam · GMT+7",
        kicker: "Nguyễn Đức Mạnh · @manzilnguyen",
        name: "Nguyễn Đức Mạnh",
        benchRole: "AI / CV · Phần mềm · Bảo mật · Game",
        headlineMain: "Làm AI, phần mềm, bảo mật và game —",
        headlineSub: "từ ý tưởng đến sản phẩm chạy thật.",
        bio: "Tôi là Nguyễn Đức Mạnh (manzilnguyen). Tôi tập trung vào 4 mảng: AI / Computer Vision, phát triển phần mềm & web, an toàn thông tin và phát triển game. Các dự án chính gồm AI MaxEdu, AI cho tâm lý học, AI Camera giám sát, phần mềm đa lĩnh vực và Tool SEO Traffic Google.",
        ctaProjects: "Xem dự án",
        ctaBlog: "Đọc bài viết",
        ctaContact: "Liên hệ",
        metrics: [
          { value: "04", label: "Lĩnh vực chính" },
          { value: "06+", label: "Dự án đã làm" },
          { value: "VI/EN", label: "Song ngữ" }
        ],
        benchTabs: [
          {
            key: "vision",
            short: "AI / CV",
            title: "AI & Thị giác máy tính",
            desc: "Nhận diện vật thể thời gian thực, ước lượng tư thế (Pose Estimation), tối ưu tốc độ bằng OpenVINO và dùng Cloud AI kiểm tra lại để giảm báo động giả trên camera.",
            tags: ["YOLOv8", "OpenVINO", "Pose Estimation", "Cloud AI"]
          },
          {
            key: "software",
            short: "Phần mềm",
            title: "Phần mềm & Web đa lĩnh vực",
            desc: "Phát triển trọn gói ứng dụng Web, Desktop (PySide6, C# / .NET) và các công cụ tự động hóa như Tool SEO Traffic Google hay hệ thống quản lý lịch học.",
            tags: ["Python", "C# / .NET", "Web", "Automation"]
          },
          {
            key: "security",
            short: "Bảo mật",
            title: "An toàn thông tin",
            desc: "Tìm hiểu cơ chế hoạt động của hệ thống, rà soát lỗ hổng, tăng độ an toàn cho ứng dụng và xây dựng công cụ giám sát phát hiện bất thường.",
            tags: ["AppSec", "System Internals", "Privacy", "Monitoring"]
          },
          {
            key: "game",
            short: "Game",
            title: "Phát triển Game",
            desc: "Thiết kế gameplay, lập trình hành vi nhân vật (AI NPC), tối ưu khung hình mượt mà và thử nghiệm các cách điều khiển tương tác mới.",
            tags: ["Game Loop", "AI NPC", "2D / 3D", "60 FPS"]
          }
        ]
      },
      about: {
        kicker: "Giới thiệu",
        title: "Không chỉ nghiên cứu, mà làm ra sản phẩm dùng được",
        subtitle: "Kết hợp AI với kỹ thuật phần mềm và bảo mật để hệ thống chạy ổn định khi đưa vào sử dụng thật.",
        lead: "Tôi là Nguyễn Đức Mạnh — làm kỹ thuật theo hướng đa mảng, trực tiếp xử lý từ phần lõi thuật toán đến hoàn thiện giao diện.",
        p1: "Một mô hình AI chạy đẹp lúc thử nghiệm vẫn chưa đủ để thành sản phẩm. Khi dùng thật, hệ thống cần chạy đủ nhanh trên máy phổ thông, giao diện dễ thao tác, ít lỗi vặt và giữ kín dữ liệu cho người dùng.",
        p2: "Vì vậy tôi rèn luyện song song 4 mảng: AI / Computer Vision, phần mềm & web, an toàn thông tin và phát triển game. Nhờ đó tôi có thể tự triển khai trọn vẹn nhiều bài toán khác nhau — từ AI MaxEdu, AI cho tâm lý học, AI Camera (SMART_GUARDIAN) đến phần mềm quản lý và Tool SEO Traffic Google.",
        pillars: [
          {
            idx: "01",
            title: "Ưu tiên chạy ổn định ngoài thực tế",
            desc: "Chú trọng tốc độ xử lý (như tối ưu OpenVINO cho camera AI) và kiểm tra kỹ các tình huống dễ gây nhầm lẫn thay vì chỉ chạy đẹp trên bộ dữ liệu mẫu."
          },
          {
            idx: "02",
            title: "Chú trọng bảo mật ngay từ lúc viết code",
            desc: "Tách riêng khóa API và file cấu hình nhạy cảm, kiểm soát chặt dữ liệu đầu vào và tôn trọng quyền riêng tư của người dùng."
          },
          {
            idx: "03",
            title: "Gọn gàng, dễ sử dụng",
            desc: "Giao diện rõ ràng, phản hồi nhanh, tập trung giải quyết đúng việc người dùng cần thay vì nhồi nhét tính năng thừa."
          }
        ]
      },
      domains: {
        kicker: "Lĩnh vực",
        title: "Các mảng công nghệ tôi đang làm",
        subtitle: "Bốn lĩnh vực chính tôi tập trung nghiên cứu và xây dựng dự án.",
        items: [
          {
            num: "01",
            wide: true,
            icon: "vision",
            title: "AI & Computer Vision",
            desc: "Xây dựng hệ thống nhận diện hình ảnh theo thời gian thực với YOLOv8, Pose Estimation và OpenVINO; kết hợp AI tạo sinh và xử lý ngôn ngữ cho AI Camera giám sát, giáo dục (AI MaxEdu) và hỗ trợ tâm lý.",
            pipelineLeft: "Camera / Văn bản → YOLOv8 + OpenVINO",
            pipelineRight: "Cloud AI kiểm tra lại",
            tags: ["YOLOv8", "OpenVINO", "OpenCV", "Pose Estimation", "GenAI", "NLP"]
          },
          {
            num: "02",
            wide: false,
            icon: "shield",
            title: "An toàn thông tin",
            desc: "Nghiên cứu cách vận hành hệ thống, phân tích nguy cơ bảo mật, gia cố ứng dụng (AppSec) và làm công cụ giám sát phát hiện dấu hiệu bất thường.",
            pipelineLeft: "Phân tích rủi ro → Gia cố hệ thống",
            pipelineRight: "Giám sát",
            tags: ["AppSec", "System Internals", "Security", "Privacy"]
          },
          {
            num: "03",
            wide: false,
            icon: "code",
            title: "Phát triển Phần mềm & Web",
            desc: "Lập trình trọn gói website, phần mềm máy tính (PySide6, C# / .NET) và các công cụ tự động hóa cho quản lý giáo dục, công việc đa ngành và Tool SEO Traffic Google.",
            pipelineLeft: "Web / Desktop / Tool",
            pipelineRight: "Gọn & dễ mở rộng",
            tags: ["Python", "C# / .NET", "HTML/CSS/JS", "PySide6", "SQL", "Automation"]
          },
          {
            num: "04",
            wide: true,
            icon: "gamepad",
            title: "Phát triển Game",
            desc: "Xây dựng cơ chế gameplay, đồ họa 2D/3D, lập trình hành vi nhân vật (AI NPC) và tối ưu tốc độ khung hình để trải nghiệm chơi mượt mà, phản hồi tốt.",
            pipelineLeft: "Điều khiển → Vật lý & AI NPC → Hiển thị",
            pipelineRight: "60 FPS mượt mà",
            tags: ["Game Loop", "AI NPC", "2D / 3D", "UI/UX Game", "Tối ưu hiệu năng"]
          }
        ]
      },
      projects: {
        kicker: "Dự án",
        title: "Một số dự án tôi đã làm",
        subtitle: "Bấm vào từng dự án để xem rõ bài toán, cách xử lý và công nghệ sử dụng.",
        viewDetail: "Xem chi tiết",
        viewGithub: "Xem trên GitHub",
        githubMoreText: "Xem thêm mã nguồn và các dự án khác trên GitHub",
        githubMoreBtn: "Mở GitHub @manzilnguyen",
        modalStack: "Công nghệ sử dụng",
        modalHighlights: "Điểm chính",
        modalClose: "Đóng",
        filters: [
          { key: "all", label: "Tất cả" },
          { key: "ai", label: "AI & Vision" },
          { key: "software", label: "Phần mềm & Web" },
          { key: "security", label: "Bảo mật" },
          { key: "game", label: "Game" }
        ],
        items: [
          {
            id: "ai-maxedu",
            index: "01",
            categories: ["ai", "software"],
            flagship: true,
            blueprint: "maxedu",
            tag: "Giáo dục · AI",
            title: "AI MaxEdu",
            subtitle: "Nền tảng học tập & hỗ trợ giáo dục bằng AI",
            summary: "Hệ thống hỗ trợ học tập tích hợp trợ lý AI gợi ý lộ trình ôn luyện theo năng lực từng người, giải thích bài từng bước thay vì chỉ đưa sẵn đáp án.",
            details: "AI MaxEdu giúp người học tự ôn tập hiệu quả hơn và hỗ trợ theo dõi tiến độ học tập rõ ràng. Trợ lý AI tập trung phân tích chỗ người học đang vướng, giải thích từng bước dễ hiểu và đề xuất bài tập phù hợp với trình độ hiện tại.",
            highlights: [
              "Trợ lý AI hướng dẫn giải bài từng bước, giúp người học hiểu bản chất thay vì chép đáp án.",
              "Gợi ý nội dung ôn tập dựa trên tiến độ và phần kiến thức hay làm sai.",
              "Giao diện web gọn gàng, dễ dùng trên cả máy tính lẫn điện thoại."
            ],
            stack: ["Generative AI", "Python", "Web", "EdTech"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "ai-camera",
            index: "02",
            categories: ["ai", "security"],
            flagship: true,
            blueprint: "camera",
            tag: "Computer Vision · An ninh",
            title: "AI Camera — Guardian Security AI",
            subtitle: "Hệ thống camera AI giám sát theo thời gian thực",
            summary: "Dùng YOLOv8 + OpenVINO phát hiện người, xe, vũ khí, té ngã và va chạm; gửi ảnh qua Cloud AI kiểm tra lại để giảm báo động giả và nhắn cảnh báo ngay qua Telegram.",
            details: "Guardian Security AI (SMART_GUARDIAN) xử lý nhược điểm hay gặp nhất ở camera AI là báo nhầm quá nhiều. Hệ thống chạy nhận diện nhanh tại máy bằng YOLOv8 + Pose Estimation tối ưu OpenVINO, sau đó gửi ảnh chụp lên Cloud AI kiểm tra lại ngữ cảnh trước khi lưu video bằng chứng và gửi cảnh báo qua Telegram.",
            highlights: [
              "Phát hiện thời gian thực người, phương tiện, vũ khí, té ngã (Pose Estimation) và tai nạn.",
              "Kiểm tra hai lớp bằng Cloud AI giúp hạn chế tối đa báo động giả.",
              "Tối ưu OpenVINO, giao diện PySide6, hỗ trợ Webcam / RTSP IP Camera, lưu log SQLite và báo Telegram."
            ],
            stack: ["Python", "YOLOv8", "OpenVINO", "Pose Estimation", "Cloud AI", "PySide6", "SQLite"],
            github: "https://github.com/manzilnguyen/SMART_GUARDIAN"
          },
          {
            id: "ai-psychology",
            index: "03",
            categories: ["ai"],
            flagship: false,
            tag: "AI · Tâm lý học",
            title: "AI cho Tâm lý học",
            subtitle: "Phân tích cảm xúc & hỗ trợ theo dõi sức khỏe tinh thần",
            summary: "Ứng dụng xử lý ngôn ngữ tự nhiên để nhận diện sắc thái cảm xúc và dấu hiệu căng thẳng qua hội thoại, gợi ý cách cân bằng tâm lý theo hướng kín đáo, bảo mật.",
            details: "Dự án kết hợp xử lý ngôn ngữ tự nhiên (NLP) để theo dõi thay đổi cảm xúc xuyên suốt cuộc trò chuyện thay vì đánh giá vội qua một câu đơn lẻ. Hệ thống đặt quyền riêng tư lên hàng đầu và luôn nêu rõ giới hạn hỗ trợ, khuyến khích gặp chuyên gia khi cần thiết.",
            highlights: [
              "Phân tích cảm xúc và dấu hiệu căng thẳng theo mạch hội thoại.",
              "Phản hồi tự nhiên, giữ giới hạn hỗ trợ rõ ràng và an toàn.",
              "Ưu tiên bảo mật, hạn chế lưu trữ thông tin định danh cá nhân."
            ],
            stack: ["NLP", "Sentiment Analysis", "Generative AI", "Python", "Privacy"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "multi-domain-software",
            index: "04",
            categories: ["software"],
            flagship: false,
            tag: "Phần mềm · Web & Desktop",
            title: "Phần mềm Đa lĩnh vực",
            subtitle: "Quản lý đào tạo, lịch học & ứng dụng nghiệp vụ",
            summary: "Nhiều phần mềm Web và Desktop phục vụ công việc thực tế như quản lý đào tạo, sắp xếp lịch học (Eudumanage, QuanLyLichHoc) và các tiện ích quản lý nội bộ.",
            details: "Qua nhiều dự án ở các lĩnh vực khác nhau, tôi quen với việc phân tích nhanh yêu cầu và chọn đúng công nghệ — từ phần mềm C#/.NET quản lý lịch học, app máy tính PySide6 đến giao diện web quản trị.",
            highlights: [
              "Xây dựng phần mềm quản lý giáo dục và lịch học (Eudumanage, QuanLyLichHoc).",
              "Code chia mô-đun rõ ràng, dễ bảo trì và mở rộng thêm chức năng.",
              "Làm được cả Web Application lẫn phần mềm Desktop có cơ sở dữ liệu."
            ],
            stack: ["C# / .NET", "Python", "HTML/CSS/JS", "PySide6", "SQL"],
            github: "https://github.com/manzilnguyen/Eudumanage"
          },
          {
            id: "seo-traffic-google",
            index: "05",
            categories: ["software", "security"],
            flagship: false,
            tag: "SEO · Tự động hóa",
            title: "Tool SEO Traffic Google",
            subtitle: "Công cụ phân tích tìm kiếm & tự động hóa traffic Google",
            summary: "Công cụ hỗ trợ theo dõi thứ hạng từ khóa Google, tự động hóa kiểm thử phiên truy cập, đo hiệu quả hiển thị và hỗ trợ tối ưu SEO kỹ thuật.",
            details: "Tool SEO Traffic Google kết hợp tự động hóa trình duyệt đa luồng với hệ thống ghi log chi tiết, giúp theo dõi hiệu suất từ khóa, kiểm tra luồng truy cập và giảm bớt thao tác thủ công lặp đi lặp lại.",
            highlights: [
              "Theo dõi thứ hạng từ khóa và tín hiệu tìm kiếm trên Google.",
              "Chạy đa luồng ổn định, dễ tùy chỉnh phiên truy cập và xem log chi tiết.",
              "Hỗ trợ kiểm tra tốc độ tải và các yếu tố Technical SEO của trang đích."
            ],
            stack: ["Python", "Browser Automation", "SEO Analytics", "Networking", "Multithreading"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "game-dev-lab",
            index: "06",
            categories: ["game", "ai"],
            flagship: false,
            tag: "Game · Tương tác",
            title: "Phát triển Game & Thử nghiệm",
            subtitle: "Gameplay, AI nhân vật (NPC) & điều khiển tương tác",
            summary: "Xây dựng các dự án game chú trọng cảm giác điều khiển mượt, lập trình hành vi cho nhân vật (NPC) và thử nghiệm kết hợp camera AI vào cách chơi.",
            details: "Làm game giúp tôi rèn tư duy tối ưu hiệu năng từng khung hình, tổ chức vòng lặp trạng thái gọn gàng và thử nghiệm nhiều ý tưởng tương tác mới giữa người chơi với AI.",
            highlights: [
              "Tổ chức vòng lặp game rõ ràng, xử lý va chạm và phản hồi điều khiển nhạy.",
              "Dùng FSM / Behavior Trees để nhân vật NPC phản ứng tự nhiên hơn.",
              "Thử nghiệm dùng thị giác máy tính (camera) làm cách điều khiển mới."
            ],
            stack: ["Game Loop", "AI NPC", "2D / 3D", "UI/UX Game", "Tối ưu hiệu năng"],
            github: "https://github.com/manzilnguyen"
          }
        ]
      },
      blog: {
        kicker: "Blog",
        title: "Bài viết & Chia sẻ",
        subtitle: "Nơi tôi ghi lại kinh nghiệm làm AI, phần mềm, an toàn thông tin, làm game và những lỗi thực tế gặp phải khi code.",
        searchPlaceholder: "Tìm bài viết theo tiêu đề, chủ đề, thẻ...",
        allTags: "Tất cả",
        readMore: "Đọc bài",
        minuteRead: "phút đọc",
        noResults: "Không tìm thấy bài viết nào khớp với từ khóa.",
        draftBadge: "Bản nháp",
        backToList: "Đóng bài viết",
        copyLink: "Sao chép link",
        linkCopied: "Đã sao chép đường dẫn bài viết!",
        loadError: "Không tải được nội dung bài viết."
      },
      contact: {
        kicker: "Liên hệ",
        title: "Kết nối & trao đổi công việc",
        subtitle: "Nếu bạn muốn hợp tác dự án AI, phần mềm, bảo mật, làm game hoặc đơn giản là giao lưu kỹ thuật, cứ nhắn trực tiếp cho tôi.",
        emailLabel: "Email",
        copyEmail: "Sao chép",
        copied: "Đã sao chép email!",
        sendEmail: "Gửi email",
        linkedinLabel: "LinkedIn",
        linkedinAction: "Xem trang LinkedIn",
        githubLabel: "GitHub",
        githubAction: "Xem mã nguồn & dự án",
        formTitle: "Nhắn nhanh qua Email",
        formSubtitle: "Điền nhanh thông tin bên dưới để mở sẵn ứng dụng email gửi tới hộp thư của tôi.",
        fieldName: "Tên của bạn",
        fieldNamePh: "Ví dụ: Minh Anh",
        fieldSubject: "Chủ đề",
        fieldSubjectPh: "Hợp tác dự án AI / Phần mềm / Trao đổi kỹ thuật...",
        fieldMessage: "Nội dung",
        fieldMessagePh: "Viết ngắn gọn nội dung hoặc dự án bạn muốn trao đổi...",
        submitBtn: "Mở Email để gửi"
      },
      footer: {
        rights: "© 2026 Nguyễn Đức Mạnh (@manzilnguyen) · AI, Phần mềm, Bảo mật & Game.",
        backToTop: "Lên đầu trang"
      }
    },

    en: {
      meta: {
        title: "Nguyen Duc Manh (@manzilnguyen) — AI, Software, Infosec & Game Dev",
        description: "Personal site and technical blog of Nguyen Duc Manh — AI / Computer Vision, Software & Web Engineering, Information Security, and Game Development."
      },
      nav: {
        about: "About",
        domains: "Expertise",
        projects: "Projects",
        blog: "Blog",
        contact: "Contact"
      },
      hero: {
        status: "Open to collaborations & technical projects",
        location: "Vietnam · GMT+7",
        kicker: "Nguyen Duc Manh · @manzilnguyen",
        name: "Nguyen Duc Manh",
        benchRole: "AI / CV · Software · Infosec · Game Dev",
        headlineMain: "Building AI, software, security tools, and games —",
        headlineSub: "from prototype to working product.",
        bio: "I'm Nguyen Duc Manh (manzilnguyen). I focus on four areas: AI / Computer Vision, software & web development, information security, and game development. Key projects include AI MaxEdu, AI for Psychology, real-time AI surveillance cameras, multi-domain software, and Google SEO Traffic tools.",
        ctaProjects: "View Projects",
        ctaBlog: "Read Blog",
        ctaContact: "Contact",
        metrics: [
          { value: "04", label: "Focus Areas" },
          { value: "06+", label: "Built Projects" },
          { value: "VI/EN", label: "Bilingual" }
        ],
        benchTabs: [
          {
            key: "vision",
            short: "AI / CV",
            title: "AI & Computer Vision",
            desc: "Real-time object detection, Pose Estimation, OpenVINO inference speedup, and Cloud AI second-stage checks to cut down camera false alarms.",
            tags: ["YOLOv8", "OpenVINO", "Pose Estimation", "Cloud AI"]
          },
          {
            key: "software",
            short: "Software",
            title: "Multi-Domain Software & Web",
            desc: "End-to-end web apps, desktop tools (PySide6, C# / .NET), and automation suites such as Google SEO Traffic tools and academic scheduling software.",
            tags: ["Python", "C# / .NET", "Web", "Automation"]
          },
          {
            key: "security",
            short: "Security",
            title: "Information Security",
            desc: "Understanding system internals, reviewing attack surfaces, hardening applications, and building monitoring tools to catch anomalies early.",
            tags: ["AppSec", "System Internals", "Privacy", "Monitoring"]
          },
          {
            key: "game",
            short: "Game",
            title: "Game Development",
            desc: "Gameplay mechanics, NPC AI behavior, smooth frame-rate optimization, and experimental interactive controls.",
            tags: ["Game Loop", "AI NPC", "2D / 3D", "60 FPS"]
          }
        ]
      },
      about: {
        kicker: "About",
        title: "Turning ideas and models into practical software",
        subtitle: "Combining AI with solid software engineering and security habits so systems hold up in daily use.",
        lead: "I'm Nguyen Duc Manh — a hands-on multi-disciplinary developer comfortable working from core algorithms all the way to the user interface.",
        p1: "A model that looks good in a quick test isn't a finished product yet. Real deployments need fast inference on everyday hardware, clean interfaces, predictable behavior, and proper care for user data.",
        p2: "Working across AI / Computer Vision, software & web, information security, and game development lets me build complete products end-to-end — from AI MaxEdu, AI for Psychology, and AI Camera (SMART_GUARDIAN) to management tools and Google SEO Traffic automation.",
        pillars: [
          {
            idx: "01",
            title: "Built for real conditions",
            desc: "Optimizing runtime speed (like OpenVINO for AI cameras) and handling noisy edge cases instead of stopping at clean demo clips."
          },
          {
            idx: "02",
            title: "Security-minded from the start",
            desc: "Keeping API keys and configs separated, validating untrusted inputs, and respecting user privacy by default."
          },
          {
            idx: "03",
            title: "Clear and straightforward UX",
            desc: "Clean layouts and fast feedback focused on solving the user's actual job without bloated features."
          }
        ]
      },
      domains: {
        kicker: "Expertise",
        title: "What I work on",
        subtitle: "Four core areas I study and build projects in.",
        items: [
          {
            num: "01",
            wide: true,
            icon: "vision",
            title: "AI & Computer Vision",
            desc: "Real-time vision systems using YOLOv8, Pose Estimation, and OpenVINO alongside generative AI and NLP for smart surveillance cameras, education (AI MaxEdu), and psychology support.",
            pipelineLeft: "Camera / Text → YOLOv8 + OpenVINO",
            pipelineRight: "Cloud AI Verify",
            tags: ["YOLOv8", "OpenVINO", "OpenCV", "Pose Estimation", "GenAI", "NLP"]
          },
          {
            num: "02",
            wide: false,
            icon: "shield",
            title: "Information Security",
            desc: "Studying system internals, assessing security risks, hardening apps (AppSec), and building monitoring tools to flag unusual activity.",
            pipelineLeft: "Risk Review → Hardening",
            pipelineRight: "Monitoring",
            tags: ["AppSec", "System Internals", "Security", "Privacy"]
          },
          {
            num: "03",
            wide: false,
            icon: "code",
            title: "Software & Web Development",
            desc: "Building full web apps, desktop software (PySide6, C# / .NET), and automation tools for education management, daily operations, and Google SEO Traffic.",
            pipelineLeft: "Web / Desktop / Tools",
            pipelineRight: "Clean & Maintainable",
            tags: ["Python", "C# / .NET", "HTML/CSS/JS", "PySide6", "SQL", "Automation"]
          },
          {
            num: "04",
            wide: true,
            icon: "gamepad",
            title: "Game Development",
            desc: "Crafting gameplay loops, 2D/3D graphics, NPC AI behavior, and steady frame rates for responsive interactive play.",
            pipelineLeft: "Input → Physics & AI NPC → Render",
            pipelineRight: "Smooth 60 FPS",
            tags: ["Game Loop", "AI NPC", "2D / 3D", "Game UX", "Optimization"]
          }
        ]
      },
      projects: {
        kicker: "Projects",
        title: "Selected work",
        subtitle: "Click any project to see the problem, approach, and tech stack.",
        viewDetail: "View Details",
        viewGithub: "View on GitHub",
        githubMoreText: "See more code and experiments on GitHub",
        githubMoreBtn: "Open GitHub @manzilnguyen",
        modalStack: "Tech Stack",
        modalHighlights: "Highlights",
        modalClose: "Close",
        filters: [
          { key: "all", label: "All" },
          { key: "ai", label: "AI & Vision" },
          { key: "software", label: "Software & Web" },
          { key: "security", label: "Security" },
          { key: "game", label: "Game" }
        ],
        items: [
          {
            id: "ai-maxedu",
            index: "01",
            categories: ["ai", "software"],
            flagship: true,
            blueprint: "maxedu",
            tag: "EdTech · AI",
            title: "AI MaxEdu",
            subtitle: "AI-assisted learning & education platform",
            summary: "Learning platform with an AI tutor that adapts study paths to each student and explains solutions step by step instead of dumping bare answers.",
            details: "AI MaxEdu helps learners study more effectively while keeping progress easy to track. Its AI assistant spots where a learner is stuck, walks through reasoning clearly, and recommends targeted practice.",
            highlights: [
              "Step-by-step AI explanations focused on real understanding rather than copy-pasting answers.",
              "Adaptive practice suggestions based on progress and frequent mistakes.",
              "Clean web layout that works smoothly on desktop and mobile."
            ],
            stack: ["Generative AI", "Python", "Web", "EdTech"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "ai-camera",
            index: "02",
            categories: ["ai", "security"],
            flagship: true,
            blueprint: "camera",
            tag: "Computer Vision · Security",
            title: "AI Camera — Guardian Security AI",
            subtitle: "Real-time AI surveillance camera system",
            summary: "Uses YOLOv8 + OpenVINO to detect people, vehicles, weapons, falls, and crashes in real time, with Cloud AI re-checking to cut false alarms and send instant Telegram alerts.",
            details: "Guardian Security AI (SMART_GUARDIAN) tackles the most common flaw of smart cameras: false alarms. Fast local inference with YOLOv8 + Pose Estimation + OpenVINO catches events first, then Cloud AI double-checks a snapshot before saving video clips and alerting via Telegram.",
            highlights: [
              "Real-time detection of people, vehicles, weapons, falls (Pose Estimation), and collisions.",
              "Two-stage Cloud AI check significantly reduces false alerts.",
              "OpenVINO optimization, PySide6 UI, Webcam / RTSP IP Camera support, SQLite logs, and Telegram alerts."
            ],
            stack: ["Python", "YOLOv8", "OpenVINO", "Pose Estimation", "Cloud AI", "PySide6", "SQLite"],
            github: "https://github.com/manzilnguyen/SMART_GUARDIAN"
          },
          {
            id: "ai-psychology",
            index: "03",
            categories: ["ai"],
            flagship: false,
            tag: "AI · Psychology",
            title: "AI for Psychology",
            subtitle: "Emotion analysis & mental wellness support",
            summary: "Uses NLP to pick up emotional cues and early signs of stress across conversations, offering private, practical prompts to help users unwind.",
            details: "Built around natural language understanding across full conversations rather than rigid single-sentence labels, with privacy first and clear boundaries encouraging professional care when needed.",
            highlights: [
              "Tracks emotional trends and stress signals across conversation context.",
              "Natural responses with clear, safe support boundaries.",
              "Privacy-first approach minimizing stored personal identifiers."
            ],
            stack: ["NLP", "Sentiment Analysis", "Generative AI", "Python", "Privacy"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "multi-domain-software",
            index: "04",
            categories: ["software"],
            flagship: false,
            tag: "Software · Web & Desktop",
            title: "Multi-Domain Software",
            subtitle: "Academic management, scheduling & business tools",
            summary: "Web and desktop applications built for practical workflows including academic scheduling (Eudumanage, QuanLyLichHoc) and internal utilities.",
            details: "Shipping software across different fields keeps architecture pragmatic — choosing the right stack for the job, from C#/.NET scheduling suites and PySide6 desktop apps to web dashboards.",
            highlights: [
              "Built academic and schedule management tools including Eudumanage and QuanLyLichHoc.",
              "Clean modular structure that's straightforward to maintain and extend.",
              "Experience delivering both Web and Desktop apps backed by SQL databases."
            ],
            stack: ["C# / .NET", "Python", "HTML/CSS/JS", "PySide6", "SQL"],
            github: "https://github.com/manzilnguyen/Eudumanage"
          },
          {
            id: "seo-traffic-google",
            index: "05",
            categories: ["software", "security"],
            flagship: false,
            tag: "SEO · Automation",
            title: "Google SEO Traffic Tool",
            subtitle: "Search tracking & automated Google traffic diagnostics",
            summary: "Utility for monitoring Google keyword rankings, automating browser session diagnostics, and supporting Technical SEO improvements.",
            details: "Combines multithreaded browser automation with structured logging to monitor rankings, test navigation flows, and cut down repetitive manual SEO checks.",
            highlights: [
              "Tracks Google keyword rankings and search visibility signals.",
              "Stable multithreaded execution with flexible session config and clear logs.",
              "Helps inspect page speed and Technical SEO fundamentals."
            ],
            stack: ["Python", "Browser Automation", "SEO Analytics", "Networking", "Multithreading"],
            github: "https://github.com/manzilnguyen"
          },
          {
            id: "game-dev-lab",
            index: "06",
            categories: ["game", "ai"],
            flagship: false,
            tag: "Game · Interactive",
            title: "Game Development & Experiments",
            subtitle: "Gameplay systems, NPC AI & interactive controls",
            summary: "Game prototypes focused on responsive controls, believable NPC behavior, and experimenting with camera-based vision inputs.",
            details: "Game programming reinforces steady frame-time discipline, clean state management, and creative ways to connect AI with player interaction.",
            highlights: [
              "Clean game loop with crisp controls and collision handling.",
              "FSM and Behavior Tree patterns for reactive NPC behavior.",
              "Experiments combining computer vision cameras with gameplay."
            ],
            stack: ["Game Loop", "AI NPC", "2D / 3D", "Game UX", "Optimization"],
            github: "https://github.com/manzilnguyen"
          }
        ]
      },
      blog: {
        kicker: "Blog",
        title: "Notes & Articles",
        subtitle: "Notes on AI, software development, security, game dev, and real bugs or lessons from my projects.",
        searchPlaceholder: "Search articles by title, topic, or tag...",
        allTags: "All",
        readMore: "Read",
        minuteRead: "min read",
        noResults: "No matching articles found.",
        draftBadge: "Draft",
        backToList: "Close Article",
        copyLink: "Copy Link",
        linkCopied: "Article link copied!",
        loadError: "Could not load article content."
      },
      contact: {
        kicker: "Contact",
        title: "Get in touch",
        subtitle: "Want to collaborate on AI, software, security, or game projects — or just talk tech? Reach out directly below.",
        emailLabel: "Email",
        copyEmail: "Copy",
        copied: "Email copied!",
        sendEmail: "Send Email",
        linkedinLabel: "LinkedIn",
        linkedinAction: "View LinkedIn Profile",
        githubLabel: "GitHub",
        githubAction: "View Code & Projects",
        formTitle: "Quick Email",
        formSubtitle: "Fill out the fields below to open a pre-filled email straight to my inbox.",
        fieldName: "Your Name",
        fieldNamePh: "e.g., Alex Nguyen",
        fieldSubject: "Subject",
        fieldSubjectPh: "AI Project / Software Collaboration / Tech Chat...",
        fieldMessage: "Message",
        fieldMessagePh: "Write a short note about what you'd like to discuss...",
        submitBtn: "Open Email App"
      },
      footer: {
        rights: "© 2026 Nguyen Duc Manh (@manzilnguyen) · AI, Software, Security & Game Dev.",
        backToTop: "Back to top"
      }
    }
  }
};
