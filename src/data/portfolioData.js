export const PROFILE = {
  name: 'Võ Lê Gia Huy',
  citationName: 'Gia Huy Vo Le',
  handle: 'GiaHuy-2546',
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
  phone: '+84 896 516 147',
  emails: {
    personal: 'volegiahuy25042006@gmail.com',
    university: '24122004@student.hcmus.edu.vn',
  },
  links: {
    github: 'https://github.com/GiaHuy-2546',
    linkedin: 'https://www.linkedin.com/in/gia-huy-v%C3%B5-l%C3%AA-850250455',
    portfolioRepo: 'https://github.com/GiaHuy-2546/GiaHuy-2546.github.io',
    orcid: 'https://orcid.org/0009-0009-0541-5209',
    resume: '/resume.pdf',
  },
  education: {
    institution: {
      en: 'University of Science – VNU HCM (HCMUS)',
      vi: 'Trường Đại học Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS)',
    },
    faculty: {
      en: 'Faculty of Information Technology',
      vi: 'Khoa Công nghệ Thông tin',
    },
    degree: {
      en: 'Bachelor of Science in Artificial Intelligence',
      vi: 'Cử nhân Khoa học – Ngành Trí tuệ Nhân tạo',
    },
    period: {
      en: '2024 – Expected 2028',
      vi: '2024 – Dự kiến 2028',
    },
    gpa: '9.31 / 10.00',
  },
  awards: [
    {
      title: {
        en: 'HCMUS Academic Encouragement Scholarship',
        vi: 'Học bổng Khuyến khích Học tập HCMUS',
      },
      period: {
        en: 'Semester 1 – 2024',
        vi: 'Học kỳ 1 – 2024',
      },
    },
  ],
  languages: [
    {
      name: { en: 'Vietnamese', vi: 'Tiếng Việt' },
      level: { en: 'Native', vi: 'Bản ngữ' },
    },
    {
      name: { en: 'English', vi: 'Tiếng Anh' },
      level: { en: 'B2 Certificate (VSTEP 7/10)', vi: 'Chứng chỉ B2 (VSTEP 7/10)' },
    },
  ],
};

export const UI_COPY = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
      resume: 'Resume',
    },
    hero: {
      badge: 'Open to AI / ML Internships & Research Collaborations',
      role: 'AI Engineering • Machine Learning • LLM Systems',
      summary:
        'AI undergraduate at the Faculty of Information Technology, University of Science, VNU-HCM (HCMUS), interested in turning machine learning research and modern AI techniques into useful, reliable software.',
      ctaProjects: 'Explore Projects',
      ctaResume: 'Download CV',
      ctaContact: 'Get in Touch',
      specTitle: 'Candidate Snapshot',
      specRows: [
        { label: 'University', value: 'HCMUS — B.S. Artificial Intelligence' },
        { label: 'GPA', value: '9.31 / 10.00 (Exp. 2028)' },
        { label: 'Publications', value: 'SOICT 2026 (MOSAIC) & SOICT 2025 (ATLAS)' },
        { label: 'Research Interests', value: 'Machine Learning, LLMs, Multimodal AI, Computer Vision' },
        { label: 'Location', value: 'Ho Chi Minh City, Vietnam' },
      ],
    },
    about: {
      index: '01',
      title: 'About & Research Interests',
      subtitle: 'Building practical AI systems — from retrieval pipelines to LLM-powered applications.',
      bio: "I'm an AI student at the Faculty of Information Technology, University of Science, VNU-HCM (HCMUS). My academic and engineering focus lies in Machine Learning, Large Language Models, Multimodal AI, and Computer Vision.",
      pillars: [
        {
          title: 'LLM Engineering',
          description:
            'Inference optimization, fine-tuning, retrieval-augmented generation (RAG), and agentic workflows.',
          tags: ['LLMs', 'Multi-Agent', 'RAG', 'Prompt Engineering'],
        },
        {
          title: 'Multimodal AI',
          description:
            'Text-to-video retrieval, image-text embeddings, OCR, and speech processing.',
          tags: ['Multimodal AI', 'Embeddings', 'CLIP', 'Whisper'],
        },
        {
          title: 'Applied Machine Learning',
          description:
            'Building end-to-end systems, evaluating models, and improving real-world usability.',
          tags: ['PyTorch', 'Computer Vision', 'NLP', 'Model Evaluation'],
        },
      ],
    },
    gallery: {
      index: '02',
      title: 'Journey & Highlights',
      pause: 'Pause',
      play: 'Play',
      prev: 'Previous photo',
      next: 'Next photo',
      zoom: 'View full size',
      close: 'Close',
    },
    experience: {
      index: '03',
      title: 'Experience & Learning Journey',
      subtitle: 'Publications and key takeaways gained across research, hackathons, and engineering teams.',
      publicationsLabel: 'Peer-Reviewed Publications',
      items: [
        {
          period: '2026',
          role: 'MLAI Hackathon 2026 — Top 12 Track TMA',
          org: 'Team BachKiQua • Through Project: UniAdvisor',
          type: 'Hackathon',
          bullets: [
            'Collaborated with Team BachKiQua to build UniAdvisor, a web app helping Vietnamese grade-12 students choose majors and plan 15 university wishes across 159 universities in Hà Nội and TP.HCM.',
            'Practiced combining deterministic admission rules with lightweight CPU ML models (major suggestion and intent classification) in a FastAPI + React web application.',
          ],
          stack: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Teamwork'],
        },
        {
          period: '2025 – 2026',
          role: 'AI Challenge & Multimodal Retrieval Research',
          org: 'Through Projects: MOSAIC (AIC26) & ATLAS (AIC25)',
          type: 'Research & Competition',
          bullets: [
            'Learned the full research lifecycle — from problem formulation and ablation experiments to co-authoring peer-reviewed SOICT 2025 and SOICT 2026 papers.',
            'Built intuition for trade-offs between dense semantic search, lexical matching, and temporal sequence alignment on noisy Vietnamese queries.',
            'Practiced working across multi-person research teams to iterate on retrieval accuracy and latency under competition constraints.',
          ],
          stack: ['Academic Writing', 'Multimodal Retrieval', 'Error Analysis', 'Experimentation'],
        },
        {
          period: '2026',
          role: 'LLM Application & Software Architecture Practice',
          org: 'Through Project: AI Story Adventure',
          type: 'AI Engineering',
          bullets: [
            'Learned how to structure AI-powered applications cleanly using modular design patterns instead of mixing prompts with business logic.',
            'Understood practical challenges in LLM reliability — managing memory retrieval, context windows, and strict structured JSON outputs across providers.',
          ],
          stack: ['Clean Architecture', 'Agent Orchestration', 'Context Memory', 'Async APIs'],
        },
        {
          period: '2024 – 2026',
          role: 'Algorithms, Logic, Vision, Audio & Systems Foundations',
          org: 'Through Projects: BloxorzSolver, GriductiveSolver, PJSocket, Project1, Project2 & Scrum Team',
          type: 'Coursework & Teamwork',
          bullets: [
            'Strengthened algorithmic and logical reasoning by implementing classical search solvers (BFS, DFS, UCS, A*) in BloxorzSolver and SAT/CNF deduction (DPLL, Vương Hạo) in GriductiveSolver.',
            'Learned low-level networking fundamentals (TCP sockets and WebSockets), classical ML/DL evaluation workflows, and Agile sprint coordination as Scrum Master.',
          ],
          stack: ['Search & SAT Logic', 'Networking', 'ML Evaluation', 'Agile / Scrum'],
        },
      ],
    },
    publications: [
      {
        venue: 'SOICT 2026 – Symposium on Information and Communication Technology, 2026',
        title:
          'MOSAIC: A Multimodal Query-Decomposition and Adaptive Fusion System for Interactive Vietnamese Video Retrieval',
        authors: ['Minh Duc Tran Le', 'Gia Huy Vo Le', 'Xuan Bach Tran', 'Van Khoi Tu', 'Bao Phuc Le'],
        highlightAuthor: 'Gia Huy Vo Le',
      },
      {
        venue: 'SOICT 2025 – Symposium on Information and Communication Technology, 2025',
        title: 'ATLAS: Adaptive Temporal Low-rank Alignment System for AI Challenge 2025',
        authors: ['Dong Quan Ngo Nguyen', 'Nhat Bao Vo', 'Phuc Nguyen Pham', 'Gia Huy Vo Le', 'Thien Bao Ha Van'],
        highlightAuthor: 'Gia Huy Vo Le',
      },
    ],
    projects: {
      index: '04',
      title: 'Projects',
      subtitle: 'Academic, competition, and collaborative software projects with public source links.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'ai-multimodal', label: 'AI & Multimodal' },
        { id: 'cv-audio', label: 'CV & Speech ML' },
        { id: 'systems', label: 'Algorithms & Systems' },
      ],
      detailsBtn: 'Details',
      sourceBtn: 'Repository',
      demoBtn: 'Live Demo',
      resumeBadge: 'In Resume',
      modalClose: 'Close',
      modalHighlights: 'Project Overview & Contributions',
      modalArchitecture: 'Tools & Technologies Used',
    },
    skills: {
      index: '05',
      title: 'Technical Skills',
      subtitle: 'Core languages, AI concepts, and tools I work with regularly (project-specific tools are listed per project).',
      groups: [
        {
          title: 'Programming',
          items: ['Python', 'C++', 'SQL'],
        },
        {
          title: 'AI / Machine Learning',
          items: [
            'PyTorch',
            'Scikit-learn',
            'Transformers',
            'Computer Vision',
            'NLP',
            'LLMs',
            'Multimodal AI',
            'Embeddings',
          ],
        },
        {
          title: 'AI Frameworks / Models',
          items: ['CLIP', 'YOLO', 'Hugging Face Transformers', 'Whisper'],
        },
        {
          title: 'Tools',
          items: ['Git', 'GitHub', 'Docker'],
        },
      ],
    },
    education: {
      index: '06',
      title: 'Education, Awards & Languages',
      subtitle: 'Academic foundation, honors, and verified research credentials.',
      gpaLabel: 'Cumulative GPA',
      awardsLabel: 'Awards',
      languagesLabel: 'Languages',
      researchIdLabel: 'ORCID',
    },
    contact: {
      index: '07',
      title: 'Get in Touch',
      subtitle:
        'Interested in AI Engineering, LLM Systems, or Multimodal Retrieval internships and research collaborations? Feel free to reach out directly.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      personalEmailLabel: 'Personal Email',
      schoolEmailLabel: 'Academic Email',
      phoneLabel: 'Phone',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      orcidLabel: 'ORCID',
      downloadCv: 'View / Download Resume (PDF)',
    },
    footer: {
      builtWith: 'Built with React, Vite & Tailwind CSS',
      backToTop: 'Back to top',
    },
  },
  vi: {
    nav: {
      about: 'Giới thiệu',
      experience: 'Kinh nghiệm',
      projects: 'Dự án',
      skills: 'Kỹ năng',
      education: 'Học vấn',
      contact: 'Liên hệ',
      resume: 'CV / Resume',
    },
    hero: {
      badge: 'Sẵn sàng cho cơ hội Thực tập AI / ML & Nghiên cứu',
      role: 'AI Engineering • Machine Learning • LLM Systems',
      summary:
        'Sinh viên ngành Trí tuệ Nhân tạo tại Khoa Công nghệ Thông tin, Trường ĐH Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS), quan tâm đến việc ứng dụng nghiên cứu học máy và các kỹ thuật AI hiện đại vào phần mềm hữu ích, đáng tin cậy.',
      ctaProjects: 'Xem các dự án',
      ctaResume: 'Tải Resume (PDF)',
      ctaContact: 'Liên hệ ngay',
      specTitle: 'Tóm tắt hồ sơ',
      specRows: [
        { label: 'Trường', value: 'HCMUS — Cử nhân Trí tuệ Nhân tạo' },
        { label: 'GPA', value: '9.31 / 10.00 (Dự kiến 2028)' },
        { label: 'Công bố', value: 'SOICT 2026 (MOSAIC) & SOICT 2025 (ATLAS)' },
        { label: 'Hướng quan tâm', value: 'Machine Learning, LLMs, Multimodal AI, Computer Vision' },
        { label: 'Địa điểm', value: 'TP. Hồ Chí Minh, Việt Nam' },
      ],
    },
    about: {
      index: '01',
      title: 'Giới thiệu & Hướng quan tâm',
      subtitle: 'Xây dựng hệ thống AI thực tế — từ pipeline truy vấn đến ứng dụng LLM.',
      bio: 'Mình là sinh viên ngành Trí tuệ Nhân tạo tại Khoa Công nghệ Thông tin, Trường ĐH Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS). Các hướng nghiên cứu và kỹ thuật mình theo đuổi gồm Machine Learning, Large Language Models, Multimodal AI và Computer Vision.',
      pillars: [
        {
          title: 'Kỹ thuật LLM',
          description:
            'Tối ưu suy luận, tinh chỉnh mô hình (fine-tuning), RAG và luồng xử lý tác tử (agentic workflows).',
          tags: ['LLMs', 'Multi-Agent', 'RAG', 'Prompt Engineering'],
        },
        {
          title: 'Multimodal AI',
          description:
            'Truy vấn video theo văn bản, biểu diễn đa phương thức ảnh-chữ, OCR và xử lý giọng nói.',
          tags: ['Multimodal AI', 'Embeddings', 'CLIP', 'Whisper'],
        },
        {
          title: 'Học máy Ứng dụng',
          description:
            'Xây dựng hệ thống đầu-cuối, đánh giá mô hình bài bản và cải thiện tính ứng dụng thực tế.',
          tags: ['PyTorch', 'Computer Vision', 'NLP', 'Model Evaluation'],
        },
      ],
    },
    gallery: {
      index: '02',
      title: 'Hành trình & Khoảnh khắc',
      pause: 'Tạm dừng',
      play: 'Tự động phát',
      prev: 'Ảnh trước',
      next: 'Ảnh tiếp theo',
      zoom: 'Xem toàn màn hình',
      close: 'Đóng',
    },
    experience: {
      index: '03',
      title: 'Kinh nghiệm & Quá trình Học hỏi',
      subtitle: 'Công bố khoa học và những bài học rút ra qua từng dự án, cuộc thi và làm việc nhóm.',
      publicationsLabel: 'Công bố Khoa học',
      items: [
        {
          period: '2026',
          role: 'MLAI Hackathon 2026 — Top 12 Bảng TMA',
          org: 'Đội BachKiQua • Qua dự án: UniAdvisor',
          type: 'Hackathon',
          bullets: [
            'Phối hợp cùng đội BachKiQua xây dựng UniAdvisor — ứng dụng web hỗ trợ học sinh lớp 12 chọn ngành và xếp 15 nguyện vọng đại học tại 159 trường ở Hà Nội và TP.HCM.',
            'Rèn luyện cách kết hợp bộ quy tắc xét tuyển cố định với mô hình học máy nhẹ chạy trên CPU (gợi ý nhóm ngành và phân loại yêu cầu) trên nền tảng FastAPI + React.',
          ],
          stack: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Làm việc nhóm'],
        },
        {
          period: '2025 – 2026',
          role: 'Nghiên cứu & Thi đấu AI Challenge',
          org: 'Qua dự án: MOSAIC (AIC26) & ATLAS (AIC25)',
          type: 'Nghiên cứu & Cuộc thi',
          bullets: [
            'Trải nghiệm trọn vẹn quy trình nghiên cứu khoa học: từ đặt vấn đề, thiết kế thực nghiệm đối chứng đến đồng tác giả hai bài báo SOICT 2025 và SOICT 2026.',
            'Hiểu rõ đánh đổi giữa tìm kiếm ngữ nghĩa vector, khớp từ khóa và căn chỉnh chuỗi thời gian khi xử lý truy vấn tiếng Việt thực tế.',
            'Học cách phối hợp nghiên cứu theo nhóm và tối ưu độ chính xác lẫn tốc độ phản hồi dưới điều kiện thi đấu trực tiếp.',
          ],
          stack: ['Viết bài báo khoa học', 'Multimodal Retrieval', 'Phân tích lỗi', 'Thực nghiệm'],
        },
        {
          period: '2026',
          role: 'Thiết kế Kiến trúc Phần mềm Ứng dụng LLM',
          org: 'Qua dự án: AI Story Adventure',
          type: 'Kỹ thuật AI',
          bullets: [
            'Học cách tổ chức ứng dụng AI theo kiến trúc module rõ ràng, tách biệt lớp điều phối prompt khỏi quản lý trạng thái và giao diện.',
            'Nắm được các thách thức thực tế khi vận hành LLM: quản lý bộ nhớ ngữ cảnh dài hạn và kiểm soát định dạng JSON đầu ra ổn định.',
          ],
          stack: ['Clean Architecture', 'Điều phối Agent', 'Bộ nhớ ngữ cảnh', 'Async APIs'],
        },
        {
          period: '2024 – 2026',
          role: 'Nền tảng Thuật toán, Logic, Thị giác, Âm thanh & Hệ thống',
          org: 'Qua dự án: BloxorzSolver, GriductiveSolver, PJSocket, Project1, Project2 & Scrum Team',
          type: 'Đồ án & Nhóm',
          bullets: [
            'Củng cố tư duy thuật toán và suy diễn logic qua việc cài đặt, kiểm thử các giải thuật tìm kiếm (BFS, DFS, UCS, A*) trong BloxorzSolver và giải SAT/CNF (DPLL, Vương Hạo) trong GriductiveSolver.',
            'Tiếp cận lập trình mạng tầng thấp (TCP Socket, WebSocket), quy trình đánh giá mô hình ML/DL và kỹ năng điều phối sprint với vai trò Scrum Master.',
          ],
          stack: ['Tìm kiếm & Logic SAT', 'Lập trình mạng', 'Đánh giá ML', 'Agile / Scrum'],
        },
      ],
    },
    publications: [
      {
        venue: 'SOICT 2026 – Symposium on Information and Communication Technology, 2026',
        title:
          'MOSAIC: A Multimodal Query-Decomposition and Adaptive Fusion System for Interactive Vietnamese Video Retrieval',
        authors: ['Minh Duc Tran Le', 'Gia Huy Vo Le', 'Xuan Bach Tran', 'Van Khoi Tu', 'Bao Phuc Le'],
        highlightAuthor: 'Gia Huy Vo Le',
      },
      {
        venue: 'SOICT 2025 – Symposium on Information and Communication Technology, 2025',
        title: 'ATLAS: Adaptive Temporal Low-rank Alignment System for AI Challenge 2025',
        authors: ['Dong Quan Ngo Nguyen', 'Nhat Bao Vo', 'Phuc Nguyen Pham', 'Gia Huy Vo Le', 'Thien Bao Ha Van'],
        highlightAuthor: 'Gia Huy Vo Le',
      },
    ],
    projects: {
      index: '04',
      title: 'Dự án',
      subtitle: 'Các dự án học thuật, cuộc thi và sản phẩm làm việc nhóm kèm liên kết mã nguồn.',
      filters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'ai-multimodal', label: 'AI & Multimodal' },
        { id: 'cv-audio', label: 'Thị giác & Âm thanh' },
        { id: 'systems', label: 'Thuật toán & Hệ thống' },
      ],
      detailsBtn: 'Chi tiết',
      sourceBtn: 'Mã nguồn',
      demoBtn: 'Live Demo',
      resumeBadge: 'Trong CV',
      modalClose: 'Đóng',
      modalHighlights: 'Mô tả & Đóng góp chính',
      modalArchitecture: 'Công cụ & Công nghệ đã dùng',
    },
    skills: {
      index: '05',
      title: 'Kỹ năng Kỹ thuật',
      subtitle: 'Ngôn ngữ, nền tảng AI và công cụ sử dụng chính (các công nghệ từng dùng riêng lẻ được liệt kê theo từng dự án).',
      groups: [
        {
          title: 'Ngôn ngữ Lập trình',
          items: ['Python', 'C++', 'SQL'],
        },
        {
          title: 'AI / Machine Learning',
          items: [
            'PyTorch',
            'Scikit-learn',
            'Transformers',
            'Computer Vision',
            'NLP',
            'LLMs',
            'Multimodal AI',
            'Embeddings',
          ],
        },
        {
          title: 'AI Frameworks / Models',
          items: ['CLIP', 'YOLO', 'Hugging Face Transformers', 'Whisper'],
        },
        {
          title: 'Công cụ',
          items: ['Git', 'GitHub', 'Docker'],
        },
      ],
    },
    education: {
      index: '06',
      title: 'Học vấn, Giải thưởng & Ngoại ngữ',
      subtitle: 'Nền tảng học thuật, thành tích và định danh nghiên cứu khoa học.',
      gpaLabel: 'Điểm trung bình (GPA)',
      awardsLabel: 'Giải thưởng & Học bổng',
      languagesLabel: 'Ngoại ngữ',
      researchIdLabel: 'ORCID',
    },
    contact: {
      index: '07',
      title: 'Kết nối & Tuyển dụng',
      subtitle:
        'Mình luôn cởi mở trao đổi về các vị trí Thực tập sinh AI Engineer, LLM/RAG hoặc cơ hội nghiên cứu. Liên hệ trực tiếp qua các kênh bên dưới.',
      copyEmail: 'Sao chép email',
      copied: 'Đã sao chép!',
      personalEmailLabel: 'Email cá nhân',
      schoolEmailLabel: 'Email trường (HCMUS)',
      phoneLabel: 'Điện thoại',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      orcidLabel: 'ORCID',
      downloadCv: 'Xem / Tải Resume (PDF)',
    },
    footer: {
      builtWith: 'Xây dựng với React, Vite & Tailwind CSS',
      backToTop: 'Lên đầu trang',
    },
  },
};

export const GALLERY_ITEMS = [
  {
    id: 'portrait',
    src: '/pictures/01-portrait.jpg',
    tag: { en: 'Personal', vi: 'Cá nhân' },
    title: {
      en: 'From Phú Yên to Ho Chi Minh City',
      vi: 'Từ Phú Yên đến TP. Hồ Chí Minh',
    },
    caption: {
      en: 'Born in a rural hometown in Phú Yên province, moving to Ho Chi Minh City to study and grow.',
      vi: 'Sinh ra tại vùng quê thuộc tỉnh Phú Yên, mong muốn vào TP.HCM học tập và phát triển bản thân.',
    },
  },
  {
    id: 'aic-2025',
    src: '/pictures/02-aic-2025.jpg',
    tag: { en: 'AIC 2025', vi: 'AIC 2025' },
    title: {
      en: 'AIC HCMC 2025 Finalist & ATLAS Paper',
      vi: 'Chung kết AIC HCMC 2025 & Paper ATLAS',
    },
    caption: {
      en: 'Reached the Final Round of AI Challenge HCMC 2025. Although the final result fell short of expectations, we successfully developed the ATLAS paper.',
      vi: 'Lọt vào vòng chung kết cuộc thi AIC HCMC 2025. Tuy không đạt được kết quả mong đợi nhưng đã phát triển thành công paper ATLAS.',
    },
  },
  {
    id: 'honors-2024-2025',
    src: '/pictures/03-honors-2024-2025.jpg',
    tag: { en: '2024 – 2025', vi: '2024 – 2025' },
    title: {
      en: 'FIT – HCMUS Academic Honor Roll',
      vi: 'Bảng Vàng Khoa CNTT (2024 – 2025)',
    },
    caption: {
      en: 'Recognized among top-performing students and commended by the Faculty of Information Technology, HCMUS.',
      vi: 'Lọt top sinh viên có thành tích cao trong học tập, được Khoa CNTT của trường khen thưởng.',
    },
  },
  {
    id: 'aic-2026',
    src: '/pictures/04-aic-2026.jpg',
    tag: { en: 'AIC 2026', vi: 'AIC 2026' },
    title: {
      en: 'AIC HCMC 2026 Finalist — Promising Award',
      vi: 'Chung kết AIC HCMC 2026 & Giải Tiềm năng',
    },
    caption: {
      en: 'Returned to the Final Round of AIC HCMC 2026, earned the Promising Award, and advanced the system into the MOSAIC paper.',
      vi: 'Tiếp tục lọt vào vòng chung kết và đạt giải Tiềm năng. Phát triển lên paper MOSAIC.',
    },
  },
  {
    id: 'mlai-2026',
    src: '/pictures/05-mlai-2026.jpg',
    tag: { en: 'MLAI 2026', vi: 'MLAI 2026' },
    title: {
      en: 'MLAI Hackathon 2026 Finals at HUTECH',
      vi: 'Chung kết MLAI Hackathon 2026 tại HUTECH',
    },
    caption: {
      en: 'Competed in the MLAI Hackathon 2026 Finals at HUTECH. Even without a prize, it was an invaluable experience.',
      vi: 'Tham dự chung kết Hackathon MLAI tại HUTECH. Tuy không được giải nhưng là khoảng thời gian cực kỳ quý báu.',
    },
  },
  {
    id: 'poster-mosaic-soict-2026',
    src: '/pictures/06-mosaic-soict-2026.jpg',
    tag: { en: 'SOICT 2026', vi: 'SOICT 2026' },
    title: {
      en: 'SOICT 2026 Conference in Vũng Tàu',
      vi: 'Hội nghị SOICT 2026 tại Vũng Tàu',
    },
    caption: {
      en: 'Attended the SOICT 2026 conference in Vũng Tàu and presented the MOSAIC paper poster.',
      vi: 'Dự hội nghị SOICT 2026 tại Vũng Tàu và trình bày poster paper MOSAIC.',
    },
  },
];

export const PROJECTS = [
  {
    id: 'uniadvisor',
    category: 'ai-multimodal',
    year: '2026',
    inResume: false,
    eventLabel: {
      en: 'Top 12 TMA • MLAI Hackathon 2026',
      vi: 'Top 12 TMA • MLAI Hackathon 2026',
    },
    title: {
      en: 'UniAdvisor — University Major & Admission Planner',
      vi: 'UniAdvisor — Trợ lý Lập kế hoạch Nguyện vọng Đại học',
    },
    tagline: {
      en: 'Decision-support web app built by Team BachKiQua (Top 12 Track TMA, MLAI Hackathon 2026) helping Vietnamese grade-12 students choose majors and plan 15 university wishes.',
      vi: 'Ứng dụng hỗ trợ học sinh lớp 12 chọn ngành và xếp 15 nguyện vọng đại học tại Hà Nội & TP.HCM (Top 12 Track TMA, MLAI Hackathon 2026).',
    },
    metrics: ['Top 12 Track TMA', '159 Universities', '20K-Run Monte Carlo'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQLite', 'Scikit-learn', 'TF-IDF', 'Vercel'],
    repoUrl: 'https://github.com/minhquan-le-06/UniAdvisor',
    demoUrl: 'https://uniadvisor-bkq.vercel.app/',
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Achieved Top 12 Track TMA at MLAI Hackathon 2026 (Decision Intelligence Challenge), covering 159 universities and 3,800+ academic programs across Hà Nội and TP.HCM.',
        'Combines deterministic admission rules (Thông tư 06/2026/TT-BGDĐT) and 20,000-trial Monte Carlo simulations across five pentagon criteria to compare three balanced 15-wish strategies.',
        'Trained compact CPU models on synthetic LLM data (Qwen 2.5, Aya Expanse, Gemma 2) and evaluated on unseen Mistral data: 64.2% Hit@5 major suggestion and 0.881 macro-F1 across 28 chat intents.',
        'Deployed with a React + TypeScript frontend and stateless FastAPI backend (uniadvisor-bkq.vercel.app) with zero server-side user data retention.',
      ],
      vi: [
        'Đạt Top 12 Track TMA tại MLAI Hackathon 2026 (Decision Intelligence Challenge), bao phủ 159 trường đại học tại Hà Nội và TP.HCM.',
        'Kết hợp quy tắc xét tuyển theo Thông tư 06/2026/TT-BGDĐT và mô phỏng Monte Carlo 20.000 lần trên biểu đồ ngũ giác 5 tiêu chí để đề xuất 3 phương án 15 nguyện vọng.',
        'Huấn luyện mô hình CPU gọn nhẹ trên dữ liệu tổng hợp (Qwen 2.5, Aya Expanse, Gemma 2) và kiểm thử trên dòng Mistral chưa thấy: 64,2% Hit@5 gợi ý ngành và 0,881 macro-F1 phân loại 28 ý định chat.',
        'Triển khai web React + TypeScript kết nối FastAPI không lưu trạng thái (uniadvisor-bkq.vercel.app), bảo vệ dữ liệu cá nhân học sinh.',
      ],
    },
  },
  {
    id: 'aic-retrieval',
    category: 'ai-multimodal',
    year: '2026',
    inResume: true,
    title: {
      en: 'AIC Multimodal Video Retrieval System',
      vi: 'Hệ thống Truy vấn Video Đa phương thức (AIC)',
    },
    tagline: {
      en: 'Multimodal video retrieval pipeline supporting Vietnamese natural-language queries over large-scale video datasets (MOSAIC / ATLAS).',
      vi: 'Pipeline truy vấn video đa phương thức hỗ trợ câu hỏi tiếng Việt tự nhiên trên tập dữ liệu video quy mô lớn (MOSAIC / ATLAS).',
    },
    metrics: ['SOICT 2026 & 2025', 'CLIP + SigLIP2', 'BM25 + RRF'],
    stack: ['Python', 'CLIP', 'SigLIP2', 'Whisper', 'OCR', 'FAISS', 'Milvus', 'BM25', 'RapidFuzz'],
    repoUrl: null,
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Developed a multimodal video retrieval pipeline for Vietnamese natural-language queries over large-scale video datasets.',
        'Implemented visual and textual retrieval using CLIP, SigLIP2, Whisper, OCR, dense embeddings, and semantic search.',
        'Combined BM25, RapidFuzz, vector similarity, and Reciprocal Rank Fusion (RRF) to improve retrieval quality.',
      ],
      vi: [
        'Phát triển pipeline truy vấn video đa phương thức cho câu hỏi tiếng Việt tự nhiên trên tập dữ liệu video quy mô lớn.',
        'Kết hợp đặc trưng hình ảnh và văn bản từ CLIP, SigLIP2, Whisper, OCR và tìm kiếm ngữ nghĩa vector.',
        'Hợp nhất BM25, RapidFuzz, độ tương đồng vector và Reciprocal Rank Fusion (RRF) để nâng cao chất lượng xếp hạng.',
      ],
    },
  },
  {
    id: 'ai-story-adventure',
    category: 'ai-multimodal',
    year: '2026',
    inResume: true,
    title: {
      en: 'AI Story Adventure',
      vi: 'AI Story Adventure',
    },
    tagline: {
      en: 'Asynchronous Python/FastAPI backend integrated with a Unity frontend to orchestrate a real-time, LLM-driven text-based RPG.',
      vi: 'Backend bất đồng bộ Python/FastAPI tích hợp Unity điều phối trò chơi nhập vai dựa trên văn bản theo thời gian thực bằng LLM.',
    },
    metrics: ['Multi-Agent LLM', 'SQLite + FAISS', 'FastAPI + Unity'],
    stack: ['Python', 'FastAPI', 'SQLite', 'FAISS', 'Unity', 'Stable Diffusion', 'Groq', 'Gemini', 'Llama'],
    repoUrl: 'https://github.com/tshuu2006-AI/AI-Adventure-Game',
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Engineered an asynchronous Python/FastAPI backend integrated with a Unity frontend to orchestrate a real-time, LLM-driven text-based RPG, utilizing Stable Diffusion for image generation.',
        'Developed a Hybrid Memory System combining SQLite (WAL mode) for structured game state management and FAISS (Vector DB) for RAG-based semantic context retrieval.',
        'Orchestrated a multi-agent LLM architecture (Groq, Gemini, Llama) to handle NLP intent classification and strict JSON data extraction.',
      ],
      vi: [
        'Xây dựng backend bất đồng bộ Python/FastAPI tích hợp frontend Unity để điều phối game RPG thời gian thực kết hợp sinh ảnh bằng Stable Diffusion.',
        'Phát triển Hybrid Memory System kết hợp SQLite (WAL mode) lưu trạng thái có cấu trúc và FAISS truy xuất ngữ cảnh dài hạn theo RAG.',
        'Điều phối kiến trúc Multi-Agent LLM (Groq, Gemini, Llama) xử lý phân loại ý định NLP và trích xuất dữ liệu JSON chặt chẽ.',
      ],
    },
  },
  {
    id: 'griductive-solver',
    category: 'systems',
    year: '2026',
    inResume: false,
    title: {
      en: 'GriductiveSolver — Logic Deduction & SAT Puzzle Game',
      vi: 'GriductiveSolver — Trò chơi Suy diễn Logic & Bộ giải SAT',
    },
    tagline: {
      en: 'No-guess N×N logic deduction game built for CSC14003 (HCMUS), powered by Propositional Logic, CNF encoding, and DPLL / Vương Hạo SAT solvers.',
      vi: 'Trò chơi suy diễn logic trên lưới N×N (Đồ án 2 CSC14003 – HCMUS) sử dụng Logic mệnh đề, mã hóa CNF và thuật toán giải SAT DPLL / Vương Hạo, không đoán mò.',
    },
    metrics: ['DPLL + Vương Hạo', '30 Stages (3×3–5×5)', 'No-Guess CNF'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'CNF / DPLL', 'Pytest', 'Vercel'],
    repoUrl: 'https://github.com/GiaHuy-2546/GriductiveSolver',
    demoUrl: 'https://griductive-solver.vercel.app',
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Architected a strict separation between GameEngine (hidden state) and LogicAgent (public Knowledge Base only) so every move is verified via logical entailment (KB ∧ ¬C_i or KB ∧ C_i UNSAT).',
        'Implemented CNFEncoder, DPLL (with MOMs heuristic and witness model caching), and Vương Hạo solvers across 30 levels (9 classic + 21 campaign stages).',
        'Built an interactive React + TypeScript + FastAPI web app deployed on Vercel with step-by-step minimal-clue hints, auto-solve trace, pytest suite, and 6-group benchmark experiments.',
      ],
      vi: [
        'Tách bạch GameEngine (trạng thái ẩn) và LogicAgent (chỉ nhận tri thức công khai), đảm bảo mọi nước đi chỉ được chấp nhận khi chứng minh được bằng hệ quả logic.',
        'Cài đặt CNFEncoder, bộ giải DPLL (kèm heuristic MOMs và witness model caching) và thuật toán Vương Hạo trên 30 màn chơi (3×3 đến 5×5).',
        'Xây dựng web app React + TypeScript + FastAPI triển khai trên Vercel với gợi ý manh mối tối thiểu, trace tự giải, bộ test pytest và thực nghiệm benchmark 6 nhóm chỉ số.',
      ],
    },
  },
  {
    id: 'bloxorz-solver',
    category: 'systems',
    year: '2026',
    inResume: false,
    title: {
      en: 'BloxorzSolver — Search Algorithms & Isometric GUI',
      vi: 'BloxorzSolver — Giải thuật Tìm kiếm & Giao diện Isometric',
    },
    tagline: {
      en: 'Interactive Pygame Bloxorz puzzle environment and multi-algorithm solver suite (BFS, DFS, UCS, A*) with live benchmarking and side-by-side race replay.',
      vi: 'Môi trường game giải đố Bloxorz trên Pygame kèm bộ giải thuật tìm kiếm (BFS, DFS, UCS, A*), đo hiệu năng và phát lại đối đầu song song.',
    },
    metrics: ['BFS / DFS / UCS / A*', '53 Stages', '128 Unit Tests'],
    stack: ['Python', 'Pygame', 'BFS / DFS / UCS / A*', 'Heuristics', 'Unittest'],
    repoUrl: 'https://github.com/tshuu2006-AI/BloxorzSolver',
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Implemented a complete Bloxorz rules engine (fragile tiles, soft/heavy/split switches, bridges, teleporters) supporting both human play and automated search solvers.',
        'Built and compared BFS, DFS, UCS, and A* (with selectable heuristics) in isolated solver processes measuring moves, cost, expanded nodes, runtime, and peak memory.',
        'Included 33 classic levels, 20 custom stages across 5 difficulty groups, 128 unit tests, CSV benchmark exports, and side-by-side algorithm race replays.',
      ],
      vi: [
        'Cài đặt đầy đủ bộ luật Bloxorz (ô dễ vỡ, công tắc mềm/nặng/tách khối, cầu nối, cổng dịch chuyển) dùng chung cho cả chế độ chơi và bộ giải tự động.',
        'Triển khai và đối chiếu BFS, DFS, UCS, A* (tùy chọn heuristic) trên tiến trình tách biệt, thống kê số bước, chi phí, số nút mở rộng, thời gian và bộ nhớ đỉnh.',
        'Bao gồm 33 màn cổ điển, 20 màn tự thiết kế, 128 unit tests, xuất báo cáo CSV và chế độ Race so sánh hai thuật toán trực tiếp trên màn hình.',
      ],
    },
  },
  {
    id: 'lan-remote-control',
    category: 'systems',
    year: '2025',
    inResume: false,
    title: {
      en: 'LAN Remote Computer Control System',
      vi: 'Hệ thống Điều khiển Máy tính từ xa qua Mạng LAN',
    },
    tagline: {
      en: 'Hybrid C++ Winsock backend, Node.js WebSocket gateway, and browser SPA for screen streaming, webcam capture, and system management.',
      vi: 'Kiến trúc lai C++ Winsock, Node.js WebSocket Gateway và Web SPA cho phép truyền màn hình, điều khiển chuột/phím, webcam và quản trị tiến trình.',
    },
    metrics: ['C++ + Node.js', 'WebSocket ↔ TCP', '~3.7 MB Footprint'],
    stack: ['C++', 'Winsock TCP', 'GDI+', 'ESCAPI', 'Node.js', 'WebSocket', 'HTML/CSS/JS'],
    repoUrl: 'https://github.com/GiaHuy-2546/PJSocket_Computer_Remote_Control',
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Built a Windows C++ server using Winsock TCP sockets, GDI+ screen capture, ESCAPI webcam streaming, and Win32 process/power APIs.',
        'Created a Node.js Gateway bridging browser WebSockets to raw C++ TCP sockets with multi-client monitoring and an Admin log panel.',
        'Delivered live screen control, task manager process management, keylogger toggle, and webcam recording in a compact footprint.',
      ],
      vi: [
        'Xây dựng Server C++ trên Windows dùng Winsock TCP, GDI+ xử lý ảnh màn hình, ESCAPI cho webcam và Windows API quản lý tiến trình/nguồn.',
        'Phát triển Node.js Gateway chuyển đổi giao thức WebSocket sang TCP Socket, hỗ trợ nhiều client và Admin Panel theo dõi log.',
        'Hỗ trợ stream màn hình kèm điều khiển chuột/bàn phím, quản lý tiến trình, quay webcam và chạy lệnh CMD với dung lượng gọn nhẹ.',
      ],
    },
  },
  {
    id: 'license-plate-detection',
    category: 'cv-audio',
    year: '2024',
    inResume: false,
    title: {
      en: 'Automatic License Plate Detection (YOLO vs. Inception-ResNet-v2)',
      vi: 'Nhận diện Biển số xe Thời gian thực (YOLO & Inception-ResNet-v2)',
    },
    tagline: {
      en: 'Comparative computer vision pipeline benchmarking YOLO against Inception-ResNet-v2 for bounding-box detection with Flask web inference.',
      vi: 'So sánh thực nghiệm mô hình YOLO và Inception-ResNet-v2 trong phát hiện biển số xe qua ảnh, video và webcam trên ứng dụng web Flask.',
    },
    metrics: ['YOLO + InceptionResNetV2', 'ONNX / TorchScript', 'Real-time Video'],
    stack: ['Python', 'YOLO', 'TensorFlow / Keras', 'OpenCV', 'Flask', 'ONNX', 'TorchScript'],
    repoUrl: 'https://github.com/BaoPhucxD14022006/Project1',
    demoUrl: null,
    secondaryRepoUrl: 'https://github.com/GiaHuy-2546/Online_license_detection',
    highlights: {
      en: [
        'Trained and compared object-detection models (YOLO vs. Inception-ResNet-v2) across custom annotated test datasets.',
        'Exported model weights (best.pt, best.onnx, best.torchscript) and analyzed PR/F1 curves and confusion matrices.',
        'Built Flask web interfaces and real-time OpenCV webcam/video inference scripts.',
      ],
      vi: [
        'Huấn luyện và đối chiếu hai hướng tiếp cận YOLO và Inception-ResNet-v2 trên tập dữ liệu ảnh kiểm thử.',
        'Xuất trọng số tối ưu (ONNX, TorchScript, PyTorch) kèm phân tích đường cong F1, PR và ma trận nhầm lẫn.',
        'Triển khai web app Flask cho từng mô hình và script suy luận thời gian thực qua video/webcam với OpenCV.',
      ],
    },
  },
  {
    id: 'speech-emotion-recognition',
    category: 'cv-audio',
    year: '2024',
    inResume: true,
    title: {
      en: 'Speech Emotion Recognition (ML & DL)',
      vi: 'Nhận diện Cảm xúc từ Giọng nói (ML & DL)',
    },
    tagline: {
      en: 'Multi-class speech emotion classifier trained on 23,750 audio samples (RAVDESS, TESS, CREMA-D) with overlapping temporal chunking and majority voting.',
      vi: 'Hệ thống phân loại cảm xúc giọng nói huấn luyện trên 23.750 mẫu âm thanh (RAVDESS, TESS, CREMA-D) kèm chia đoạn thời gian và bỏ phiếu đa số.',
    },
    metrics: ['23,750 Samples', '4 ML/DL Models', 'Chunking + Voting'],
    stack: ['Python', 'Scikit-learn', 'TensorFlow', 'Librosa', 'NumPy', 'Pandas', 'Tkinter'],
    repoUrl: 'https://github.com/dnhuphatpy06/Project2',
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Trained and benchmarked traditional ML classifiers (Decision Tree, Extra Trees, KNN) against a Deep Neural Network to classify multi-class speech emotions.',
        'Evaluated model performance using Cross-Validation and Confusion Matrices across 23,750 preprocessed audio samples.',
        'Implemented overlapping temporal chunking and majority voting for stable long-audio inference inside a Tkinter desktop app.',
      ],
      vi: [
        'Huấn luyện và đối chiếu các mô hình học máy truyền thống (Decision Tree, Extra Trees, KNN) với Deep Neural Network.',
        'Đánh giá mô hình bằng Cross-Validation và Confusion Matrix trên 23.750 mẫu âm thanh từ RAVDESS, TESS và CREMA-D.',
        'Áp dụng chia đoạn thời gian chồng lấp và bỏ phiếu đa số cho suy luận file âm thanh dài trên ứng dụng desktop Tkinter.',
      ],
    },
  },
  {
    id: 'project-pikachu',
    category: 'systems',
    year: '2025',
    inResume: false,
    title: {
      en: 'Project Pikachu — Desktop Puzzle Game',
      vi: 'Project Pikachu — Trò chơi Nối thú Desktop',
    },
    tagline: {
      en: 'Collaborative Python desktop game featuring PyQt5 authentication, Pygame 2D gameplay, sound effects, and saved player progression.',
      vi: 'Ứng dụng game desktop Python kết hợp PyQt5 (đăng nhập/đăng ký, lưu tiến trình) và Pygame cho lối chơi 2D nhiều cấp độ.',
    },
    metrics: ['PyQt5 + Pygame', 'Auth & Save State', 'Team Project'],
    stack: ['Python', 'PyQt5', 'Pygame', 'Pillow', 'Pandas'],
    repoUrl: 'https://github.com/BaoPhucxD14022006/Project-Pikachu',
    demoUrl: null,
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Built an authentication flow (LOGIN.py, REGISTER.py) using PyQt5 and Pandas for tracking player accounts and saved progress.',
        'Implemented classic tile-matching gameplay in Pygame with timed challenges, escalating level difficulty, and Pillow-processed assets.',
      ],
      vi: [
        'Xây dựng giao diện đăng nhập/đăng ký bằng PyQt5 và quản lý dữ liệu người chơi qua Pandas.',
        'Phát triển gameplay nối cặp hình theo thời gian thực bằng Pygame cùng âm thanh, hình ảnh xử lý bằng Pillow và độ khó tăng dần.',
      ],
    },
  },
];
