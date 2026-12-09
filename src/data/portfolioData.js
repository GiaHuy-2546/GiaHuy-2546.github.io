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
      level: { en: 'VSTEP 7.0 / 10.0', vi: 'VSTEP 7.0 / 10.0' },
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
        { label: 'Research Interests', value: 'Multimodal AI, Multi-Agent, CV, GenAI, LLMs' },
        { label: 'Location', value: 'Ho Chi Minh City, Vietnam' },
      ],
    },
    about: {
      index: '01',
      title: 'About & Research Interests',
      subtitle: 'Building practical AI systems — from retrieval pipelines to LLM-powered applications.',
      bio: "I'm an AI student at the Faculty of Information Technology, University of Science, VNU-HCM (HCMUS). My academic and engineering focus lies in Multimodal AI, Multi-Agent Systems, Computer Vision, Generative AI, and Large Language Models.",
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
    experience: {
      index: '02',
      title: 'Experience & Learning Journey',
      subtitle: 'Publications and key takeaways gained across research, hackathons, and engineering teams.',
      publicationsLabel: 'Peer-Reviewed Publications',
      items: [
        {
          period: '2026',
          role: 'MLAI Hackathon 2026 — TMA Track (Decision Intelligence)',
          org: 'Team BachKiQua • Through Project: UniAdvisor',
          type: 'Hackathon Finalist',
          bullets: [
            'Learned how to turn feedback from industry mentors (TMA Solutions Seminar) into a scoped decision-intelligence product and pitch live at the Final Round (HUTECH, 4-hour on-site hackathon).',
            'Learned to draw a strict boundary between AI and deterministic rules: using compact CPU models only for intent/major suggestions while keeping admission ranking 100% auditable.',
            'Gained hands-on experience designing synthetic LLM training pipelines tested on an unseen model family (Mistral) alongside manual data auditing and privacy-by-design APIs.',
          ],
          stack: ['Decision Intelligence', 'AI vs. Rules Design', 'Synthetic Data Eval', 'Teamwork'],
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
          role: 'Algorithms, Vision, Audio & Systems Foundations',
          org: 'Through Projects: BloxorzSolver, PJSocket, Project1, Project2 & Scrum Team',
          type: 'Coursework & Teamwork',
          bullets: [
            'Strengthened algorithmic thinking by implementing and benchmarking classical search methods (BFS, DFS, UCS, A*) with unit tests in BloxorzSolver.',
            'Learned low-level networking fundamentals (TCP sockets and WebSockets), classical ML/DL evaluation workflows, and Agile sprint coordination as Scrum Master.',
          ],
          stack: ['Search Algorithms', 'Networking', 'ML Evaluation', 'Agile / Scrum'],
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
      index: '03',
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
      index: '04',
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
          items: ['CLIP', 'FAISS', 'Hugging Face Transformers', 'Whisper'],
        },
        {
          title: 'Tools',
          items: ['Git', 'GitHub', 'Docker', 'Unity'],
        },
      ],
    },
    education: {
      index: '05',
      title: 'Education, Awards & Languages',
      subtitle: 'Academic foundation, honors, and verified research credentials.',
      gpaLabel: 'Cumulative GPA',
      awardsLabel: 'Awards',
      languagesLabel: 'Languages',
      researchIdLabel: 'ORCID',
    },
    contact: {
      index: '06',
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
        { label: 'Hướng quan tâm', value: 'Multimodal AI, Multi-Agent, CV, GenAI, LLMs' },
        { label: 'Địa điểm', value: 'TP. Hồ Chí Minh, Việt Nam' },
      ],
    },
    about: {
      index: '01',
      title: 'Giới thiệu & Hướng quan tâm',
      subtitle: 'Xây dựng hệ thống AI thực tế — từ pipeline truy vấn đến ứng dụng LLM.',
      bio: 'Mình là sinh viên ngành Trí tuệ Nhân tạo tại Khoa Công nghệ Thông tin, Trường ĐH Khoa học Tự nhiên – ĐHQG TP.HCM (HCMUS). Các hướng nghiên cứu và kỹ thuật mình theo đuổi gồm Multimodal AI, Multi-Agent Systems, Computer Vision, Generative AI và Large Language Models.',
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
    experience: {
      index: '02',
      title: 'Kinh nghiệm & Quá trình Học hỏi',
      subtitle: 'Công bố khoa học và những bài học rút ra qua từng dự án, cuộc thi và làm việc nhóm.',
      publicationsLabel: 'Công bố Khoa học',
      items: [
        {
          period: '2026',
          role: 'MLAI Hackathon 2026 — Bảng TMA (Decision Intelligence)',
          org: 'Đội BachKiQua • Qua dự án: UniAdvisor',
          type: 'Vòng Chung kết Hackathon',
          bullets: [
            'Học cách tiếp thu góp ý từ chuyên gia TMA Solutions để hoàn thiện đề xuất kỹ thuật, xây dựng sản phẩm và thi đấu trực tiếp vòng Chung kết tại HUTECH (4 giờ code tại chỗ & thuyết trình).',
            'Rèn luyện tư duy phân định vai trò giữa AI và bộ quy tắc: dùng mô hình CPU gọn nhẹ cho gợi ý ngành/phân loại ý định, còn xếp hạng nguyện vọng đảm bảo minh bạch, tái lập được.',
            'Tích lũy kinh nghiệm thiết kế pipeline dữ liệu tổng hợp từ LLM và kiểm thử chéo trên dòng mô hình chưa từng thấy (Mistral), kết hợp rà soát dữ liệu thật và bảo mật dữ liệu cá nhân.',
          ],
          stack: ['Decision Intelligence', 'Phân định AI & Luật', 'Đánh giá chéo LLM', 'Làm việc nhóm'],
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
          role: 'Nền tảng Thuật toán, Thị giác, Âm thanh & Hệ thống',
          org: 'Qua dự án: BloxorzSolver, PJSocket, Project1, Project2 & Scrum Team',
          type: 'Đồ án & Nhóm',
          bullets: [
            'Củng cố tư duy thuật toán qua việc cài đặt, kiểm thử đơn vị và đo hiệu năng các giải thuật tìm kiếm (BFS, DFS, UCS, A*) trong BloxorzSolver.',
            'Tiếp cận lập trình mạng tầng thấp (TCP Socket, WebSocket), quy trình đánh giá mô hình ML/DL và kỹ năng điều phối sprint với vai trò Scrum Master.',
          ],
          stack: ['Thuật toán tìm kiếm', 'Lập trình mạng', 'Đánh giá ML', 'Agile / Scrum'],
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
      index: '03',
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
      index: '04',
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
          items: ['CLIP', 'FAISS', 'Hugging Face Transformers', 'Whisper'],
        },
        {
          title: 'Công cụ',
          items: ['Git', 'GitHub', 'Docker', 'Unity'],
        },
      ],
    },
    education: {
      index: '05',
      title: 'Học vấn, Giải thưởng & Ngoại ngữ',
      subtitle: 'Nền tảng học thuật, thành tích và định danh nghiên cứu khoa học.',
      gpaLabel: 'Điểm trung bình (GPA)',
      awardsLabel: 'Giải thưởng & Học bổng',
      languagesLabel: 'Ngoại ngữ',
      researchIdLabel: 'ORCID',
    },
    contact: {
      index: '06',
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

export const PROJECTS = [
  {
    id: 'uniadvisor',
    category: 'ai-multimodal',
    year: '2026',
    inResume: false,
    eventLabel: {
      en: 'MLAI Hackathon 2026',
      vi: 'MLAI Hackathon 2026',
    },
    title: {
      en: 'UniAdvisor — University Major & Admission Planner',
      vi: 'UniAdvisor — Trợ lý Lập kế hoạch Nguyện vọng Đại học',
    },
    tagline: {
      en: 'Decision-support web app built by Team BachKiQua for MLAI Hackathon 2026 helping Vietnamese grade-12 students choose majors and plan 15 university wishes across Hà Nội & TP.HCM.',
      vi: 'Ứng dụng hỗ trợ học sinh lớp 12 chọn ngành và lập danh sách 15 nguyện vọng tại Hà Nội & TP.HCM, do đội BachKiQua phát triển cho MLAI Hackathon 2026.',
    },
    metrics: ['159 Universities', '3,874 Programs', '20K-Run Monte Carlo'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Streamlit', 'SQLite', 'Scikit-learn', 'TF-IDF', 'Docker'],
    repoUrl: 'https://github.com/minhquan-le-06/uniadvisor-dev',
    demoUrl: 'https://uniadvisor-demo-v2.streamlit.app/',
    secondaryRepoUrl: null,
    highlights: {
      en: [
        'Built by Team BachKiQua for MLAI Hackathon 2026 (TMA track, Decision Intelligence Challenge) covering 159 universities, 374 majors, and 3,874 academic programs.',
        'Combines deterministic admission rules (Thông tư 06/2026/TT-BGDĐT) and 20,000-trial Monte Carlo simulations across five pentagon criteria to compare three balanced 15-wish strategies.',
        'Trained compact CPU models on synthetic LLM data (Qwen 2.5, Aya Expanse, Gemma 2) and evaluated on unseen Mistral data: 64.2% Hit@5 major suggestion and 0.881 macro-F1 across 28 chat intents.',
        'Delivered a React + TypeScript frontend and stateless FastAPI backend containerized for Hugging Face Spaces with zero server-side user data retention.',
      ],
      vi: [
        'Do đội BachKiQua phát triển cho MLAI Hackathon 2026 (bảng TMA, Decision Intelligence Challenge), bao phủ 159 trường đại học, 374 ngành và 3.874 chương trình.',
        'Kết hợp quy tắc xét tuyển theo Thông tư 06/2026/TT-BGDĐT và mô phỏng Monte Carlo 20.000 lần trên biểu đồ ngũ giác 5 tiêu chí để đề xuất 3 phương án 15 nguyện vọng.',
        'Huấn luyện mô hình CPU gọn nhẹ trên dữ liệu tổng hợp (Qwen 2.5, Aya Expanse, Gemma 2) và kiểm thử trên dòng Mistral chưa thấy: 64,2% Hit@5 gợi ý ngành và 0,881 macro-F1 phân loại 28 ý định chat.',
        'Triển khai giao diện React + TypeScript kết nối FastAPI không lưu trạng thái trên Docker / Hugging Face Spaces, bảo vệ dữ liệu cá nhân học sinh.',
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
        'Designed an event-based query parser that decomposes chronological actions into independent multimodal retrieval events.',
      ],
      vi: [
        'Phát triển pipeline truy vấn video đa phương thức cho câu hỏi tiếng Việt tự nhiên trên tập dữ liệu video quy mô lớn.',
        'Kết hợp đặc trưng hình ảnh và văn bản từ CLIP, SigLIP2, Whisper, OCR và tìm kiếm ngữ nghĩa vector.',
        'Hợp nhất BM25, RapidFuzz, độ tương đồng vector và Reciprocal Rank Fusion (RRF) để nâng cao chất lượng xếp hạng.',
        'Thiết kế bộ phân tích sự kiện tách các hành động nối tiếp theo thời gian thành các truy vấn độc lập.',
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
