import { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, GraduationCap, CheckSquare, Mail, Layers, FileText, ChevronRight, BookOpen, AlertTriangle, Eye, FileDown, LayoutGrid, Columns, Play, Pause, Printer, ListTree, Moon, Sun } from 'lucide-react';
import stepEvidenceByProject from './data/step-evidence.json';
import { LESSON_STEPS } from './data/lesson-steps';
import { ProcessStepAccordion, getDefaultExpandedSteps } from './components/ProcessStepAccordion';
import { QuickNavDrawer } from './components/QuickNavDrawer';
import { PortfolioIntroMedia } from './components/PortfolioIntroMedia';
import { LessonMiniToc } from './components/LessonMiniToc';
import { CustomCursor } from './components/CustomCursor';
import { ScrollHighlightSection } from './components/ScrollHighlightSection';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Card, CardContent, CardFooter, CardTitle } from './components/ui/card';
import { cn } from './lib/utils';
import { RubricChecklist } from './components/RubricChecklist';
import { RubricProgressMap } from './components/RubricProgressMap';
import { LessonRubricSupplements } from './components/RubricSupplements';
import {
  parsePortfolioUrl,
  applyPortfolioUrl,
  getFullPortfolioUrl,
  PORTFOLIO_LESSON_HASH_RE,
  type PortfolioView,
} from './utils/portfolioUrl';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [currentSection, setCurrentSection] = useState('gioi-thieu');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<PortfolioView>('gallery');
  const [quickNavOpen, setQuickNavOpen] = useState(false);
  const [urlSynced, setUrlSynced] = useState(false);
  const [deepLinkStep, setDeepLinkStep] = useState<number | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());
  const [linkCopied, setLinkCopied] = useState(false);
  /** Chỉ ghi #bai-N lên URL sau khi người dùng chọn bài (tránh nhảy section lúc mở trang) */
  const [urlLessonIndex, setUrlLessonIndex] = useState<number | null>(null);
  const scrollToLessonOnLoadRef = useRef(
    PORTFOLIO_LESSON_HASH_RE.test(window.location.hash),
  );

  // Dark mode — persisted in localStorage, class toggled on <html>
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Keyboard listener for Escape key to close lightbox modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [autoScrollActive, setAutoScrollActive] = useState(false);
  const [autoScrollSpeed, setAutoScrollSpeed] = useState(1); // 1 = 1x, 2 = 1.5x, 3 = 2x

  const resetDetailPaneScroll = () => {
    const pane = document.getElementById('dashboard-detail-pane');
    if (pane) pane.scrollTop = 0;
  };

  const scrollToDashboardSection = () => {
    const el = document.getElementById('dashboard-view-container') || document.getElementById('du-an');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Always stop auto-scroll when switching lessons or view mode (never auto-start on entry)
  useEffect(() => {
    setAutoScrollActive(false);
    resetDetailPaneScroll();
  }, [activeTab, viewMode]);

  // Auto-scroll runs only while autoScrollActive is true (toggled via the Play button)
  useEffect(() => {
    if (!autoScrollActive) return;
    
    const container = document.getElementById('dashboard-detail-pane');
    if (!container) return;
    
    let lastTime = performance.now();
    let scrollAccumulator = container.scrollTop;
    
    // Track the expected scroll position to detect external user scroll interventions
    let expectedScrollTop = container.scrollTop;
    let animationFrameId: number;
    
    const scrollStep = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      
      // Check if user scrolled externally (e.g. dragged scrollbar, mouse wheel, trackpad, arrow keys)
      // If actual scroll position differs from what our script set by more than 2 pixels, user is scrolling!
      if (Math.abs(container.scrollTop - expectedScrollTop) > 2) {
        setAutoScrollActive(false);
        return;
      }
      
      // Speed multiplier (e.g. 1x, 1.25x, 1.5x, 2x, 3x)
      const speedMultiplier = autoScrollSpeed * 0.025;
      scrollAccumulator += delta * speedMultiplier;
      
      const targetScroll = Math.floor(scrollAccumulator);
      container.scrollTop = targetScroll;
      expectedScrollTop = container.scrollTop;
      
      // If we reach the bottom, turn off autoscroll
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 3) {
        setAutoScrollActive(false);
        return;
      }
      
      animationFrameId = requestAnimationFrame(scrollStep);
    };
    
    // Pause when user scrolls manually (ignore clicks on the autoscroll control panel)
    const handleUserInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-autoscroll-controls]')) return;
      setAutoScrollActive(false);
    };
    
    container.addEventListener('wheel', handleUserInteraction, { passive: true });
    container.addEventListener('touchmove', handleUserInteraction, { passive: true });
    container.addEventListener('mousedown', handleUserInteraction, { passive: true });
    
    animationFrameId = requestAnimationFrame(scrollStep);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('wheel', handleUserInteraction);
      container.removeEventListener('touchmove', handleUserInteraction);
      container.removeEventListener('mousedown', handleUserInteraction);
    };
  }, [autoScrollActive, autoScrollSpeed]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Track scrolling to set active menu highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['gioi-thieu', 'du-an', 'tong-ket'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#gioi-thieu', label: 'Lời Mở Đầu', id: 'gioi-thieu' },
    { href: '#du-an', label: 'Bài Tập Thực Hành', id: 'du-an' },
    { href: '#tong-ket', label: 'Tổng Kết & Suy Ngẫm', id: 'tong-ket' },
  ];

  // The 6 structural digital assignments from the rubric guidelines with detailed pharmaceutical context
  const portfolioProjects = [
    {
      id: 'bt1',
      coverImage: '/images/cover_bt1.jpg',
      label: 'Bài 1: Thao tác Tệp tin & Thư mục',
      fullName: 'Bài tập 1 — Thao tác cơ bản với tệp tin và thư mục trên Windows File Explorer',
      objective: 'Thực hành các thao tác quản lý tệp tin và thư mục cơ bản trên Windows File Explorer (tạo mới, đổi tên, sao chép, di chuyển và xóa tệp tin/thư mục). Rèn luyện kỹ năng tổ chức dữ liệu học thuật khoa học với cấu trúc thư mục học tập chuẩn "ThucHanh_NguyenTungDuong" và thư mục con "TaiLieu" để phân cấp dữ liệu chuyên nghiệp.',
      process: 'Mở File Explorer qua tổ hợp phím Windows + E. Truy cập ổ đĩa làm việc không phải hệ thống (D: hoặc E:). Tạo thư mục học thuật "ThucHanh_NguyenTungDuong", tạo tệp văn bản GhiChu.txt và đổi tên thành GhiChuQuanTrong.txt. Tạo thư mục con TaiLieu, thực hiện sao chép GhiChuQuanTrong.txt (Ctrl + C → Ctrl + V) và di chuyển tệp DiChuyen.txt (Ctrl + X → Ctrl + V) vào TaiLieu. Thực hành xóa tệp vào Recycle Bin, xóa vĩnh viễn bằng Shift + Delete và khôi phục tệp GhiChuQuanTrong.txt từ Recycle Bin về vị trí gốc.',
      product: 'Thư mục học thuật "ThucHanh_NguyenTungDuong" có cấu trúc phân cấp chuẩn, chứa các tệp tin được tổ chức khoa học cùng ảnh chụp minh chứng các bước thao tác trên Windows.',
      fileUrl: '/files/BT1_Chuong1_NguyenTungDuong.pdf',
      fileName: 'BT1_Chuong1_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['Windows File Explorer', 'Quản lý tệp tin', 'Copy & Paste', 'Recycle Bin'],
      images: ['/images/bt1_1.png', '/images/bt1_2.png'],
      imageDescriptions: [
        'Ảnh 1: Cấu trúc thư mục "ThucHanh_NguyenTungDuong" được phân cấp khoa học với thư mục con TaiLieu trên Windows File Explorer.',
        'Ảnh 2: Quá trình thao tác tạo mới, sao chép và di chuyển tệp GhiChuQuanTrong.txt vào thư mục TaiLieu.'
      ],
      detailedSummary: 'Bài tập 1 tập trung rèn luyện các thao tác quản lý tệp tin và thư mục trên Windows File Explorer. Em đã thiết lập thư mục học thuật chuẩn "ThucHanh_NguyenTungDuong" và thư mục con "TaiLieu" để phân loại tài liệu. Thực hành các thao tác tạo mới, đổi tên (GhiChu.txt thành GhiChuQuanTrong.txt), sao chép (Copy) và di chuyển (Cut) tệp tin giữa các thư mục. Thực hành xóa tệp vào Recycle Bin, xóa vĩnh viễn (Shift + Delete) và khôi phục tệp đã xóa từ Recycle Bin. Qua bài tập này, em nắm vững vòng đời quản lý tệp tin và cách tổ chức dữ liệu học tập khoa học trên máy tính.'
    },
    {
      id: 'bt2',
      coverImage: '/images/cover_bt2.png',
      label: 'Bài 2: Tìm kiếm học thuật Y khoa',
      fullName: 'Bài tập 2 — Tìm kiếm và thẩm định độ tin cậy của tài liệu học thuật Y sinh học',
      objective: 'Ứng dụng các công cụ tìm kiếm học thuật nâng cao (Google Scholar, Elicit) kết hợp các toán tử Boolean để thu thập và đánh giá độ tin cậy của 11 tài liệu học thuật về chủ đề "Liệu pháp miễn dịch trong điều trị ung thư (cancer immunotherapy)" dựa trên 5 tiêu chí: Tác giả, Cơ quan xuất bản, Phương pháp nghiên cứu, Số lượng trích dẫn và Tính cập nhật.',
      process: 'Xây dựng biểu thức Boolean nâng cao: ("cancer immunotherapy" OR "immune checkpoint inhibitors") AND "efficacy" AND "clinical trials". Thực hiện truy vấn trên Google Scholar và Elicit để chọn lọc 11 tài liệu y sinh học chất lượng từ các tạp chí uy tín (Nature Medicine, The Lancet Oncology, Journal of Clinical Oncology, sách chuyên khảo, WHO). Thẩm định độ tin cậy của 11 nguồn dựa trên 5 tiêu chí chuẩn hóa, lập bảng đối soát Excel phân loại theo điểm số tin cậy giảm dần và xuất báo cáo PDF.',
      product: 'Bảng đánh giá Excel thẩm định 11 nguồn tài liệu học thuật y sinh học về liệu pháp miễn dịch điều trị ung thư và Báo cáo tổng hợp PDF.',
      fileUrl: '/files/BT2_Chuong2_NguyenTungDuong.pdf',
      fileName: 'BT2_Chuong2_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['Google Scholar', 'Boolean Search', 'Elicit AI', 'Thẩm định y khoa'],
      images: ['/images/bt2_1.png', '/images/bt2_2.png'],
      imageDescriptions: [
        'Ảnh 1: Giao diện Google Scholar với biểu thức Boolean tìm kiếm nâng cao.',
        'Ảnh 2: Bảng đánh giá độ tin cậy 11 nguồn tài liệu y khoa theo 5 tiêu chí chuẩn hóa.'
      ],
      detailedSummary: 'Bài tập 2 tập trung vào kỹ năng khai thác và đánh giá thông tin học thuật y sinh học về chủ đề "Liệu pháp miễn dịch trong điều trị ung thư". Áp dụng biểu thức Boolean tìm kiếm nâng cao trên Google Scholar và Elicit, em đã tiếp cận 11 nguồn tài liệu uy tín (tạp chí SCI có phản biện, sách chuyên khảo và báo cáo WHO). Tất cả các nguồn đều được chấm điểm tin cậy nghiêm ngặt qua 5 tiêu chí chuẩn hóa, giúp xây dựng nền tảng kiến thức y sinh học cập nhật và có tính xác thực cao.'
    },
    {
      id: 'bt3',
      coverImage: '/images/cover_bt3.png',
      label: 'Bài 3: Kỹ nghệ Prompt Dược học',
      fullName: 'Bài tập 3 — Tối ưu hóa tương tác với AI qua Kỹ nghệ Prompt trong Y dược',
      objective: 'Xây dựng và so sánh hiệu quả hệ thống prompt 3 mức độ (Cơ bản, Cải tiến, Nâng cao) áp dụng mô hình CLEAR/CRAC, Few-shot Prompting và chuỗi suy luận Chain-of-Thought (CoT) để tối ưu hóa năng lực hỗ trợ của Google Gemini trong 3 tác vụ: (1) Tóm tắt nghiên cứu về Cá thể hóa điều trị, (2) Giải thích cơ chế Kháng kháng sinh (AMR), (3) Tạo tình huống ca lâm sàng (Case study) kê đơn kháng sinh hợp lý dựa trên nguyên lý PK/PD.',
      process: 'Thiết kế câu lệnh (prompt) cho 3 tác vụ y dược trên Google Gemini. Tác vụ 1: Soạn prompt nâng cao đóng vai Bác sĩ chuyên khoa để tóm tắt nghiên cứu Cá thể hóa điều trị. Tác vụ 2: Thiết lập prompt chuỗi suy luận CoT đóng vai Giảng viên Vi sinh học giải thích AMR qua phép ẩn dụ sinh động. Tác vụ 3: Sử dụng Few-shot Prompting đóng vai Dược sĩ lâm sàng tạo 3 ca lâm sàng kê đơn kháng sinh sai nguyên tắc kèm giải thích chi tiết theo nguyên lý PK/PD. Chụp màn hình so sánh chất lượng phản hồi và lập bảng đối chiếu hiệu quả giữa prompt cơ bản và nâng cao.',
      product: 'Hệ thống prompt tối ưu hóa y dược học số và Bảng so sánh hiệu quả phản hồi 3 cấp độ prompt trên Google Gemini.',
      fileUrl: '/files/BT2_Chuong3_NguyenTungDuong.pdf',
      fileName: 'BT2_Chuong3_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['Prompt Engineering', 'Chain-of-Thought', 'Gemini & ChatGPT', 'Mô hình CLEAR'],
      images: ['/images/bt3_1.png', '/images/bt3_2.png'],
      imageDescriptions: [
        'Ảnh 1: Giao diện Gemini với prompt nâng cao Chain-of-Thought giải thích cơ chế kháng kháng sinh.',
        'Ảnh 2: Bảng so sánh 3 cấp độ prompt theo tiêu chí cấu trúc và độ chuyên sâu y khoa.'
      ],
      detailedSummary: 'Bài tập 3 rèn luyện kỹ nghệ Prompt Engineering để tối ưu hóa tương tác với AI trong Dược học. Thực nghiệm với 3 tác vụ y dược (tóm tắt cá thể hóa điều trị, giải thích AMR qua phép ẩn dụ và thiết kế ca lâm sàng kê đơn kháng sinh), em nhận thấy prompt nâng cao (Role, Context, Audience, Format + CoT/Few-shot) mang lại hiệu quả vượt trội. Em đúc kết mô hình CLEAR/CRAC và bộ nguyên tắc phản biện, liêm chính học thuật khi làm việc với AI.'
    },
    {
      id: 'bt4',
      coverImage: '/images/cover_bt4.jpg',
      label: 'Bài 4: Giao tiếp & Hợp tác đám mây',
      fullName: 'Bài tập 4 — Hợp tác trực tuyến trong môi trường số cho dự án nhóm phân tích ca lâm sàng',
      objective: 'Ứng dụng đồng bộ hệ sinh thái công cụ đám mây cộng tác (Trello, Google Docs, Microsoft Teams, Google Drive) để lên kế hoạch, phân công công việc và quản lý tiến độ dự án nhóm VNU1001_E252023 với chủ đề "Phân tích case lâm sàng tăng huyết áp – đánh giá và đề xuất điều trị" (bệnh nhân nam 81 tuổi có tiền sử THA, đái tháo đường type 2, rối loạn lipid máu nặng) đạt các tiêu chuẩn mức 4 của Rubric.',
      process: 'Nhóm VNU1001_E252023 phân công vai trò: em (Nguyễn Tùng Dương) phụ trách nhận xét tính phù hợp/an toàn đơn thuốc và đề xuất điều chỉnh phác đồ điều trị. Thiết lập Board Kanban Trello quản lý tác vụ (checklist, due date, label chuyên môn); họp trực tuyến qua Teams chia sẻ màn hình; đồng soạn thảo kịch bản/slide trên Google Docs ở chế độ Suggesting, Comments và quản lý Version History; tổ chức cây thư mục Drive 3 cấp với quy tắc đặt tên file [STT]_[Tên nội dung] và bảo mật xác thực 2FA. Đưa ra giải pháp giải quyết 4 thách thức thực tế về đồng bộ tiến độ, xung đột định dạng, rò rỉ quyền truy cập và quá tải thông báo.',
      product: 'Không gian Kanban Trello, thư mục tài nguyên Google Drive cấu trúc 3 cấp, biên bản họp Teams, Google Docs Suggesting và Video thuyết trình nhóm hoàn thiện.',
      fileUrl: '/files/BT3_Chuong4_NguyenTungDuong.pdf',
      fileName: 'BT3_Chuong4_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['Trello Kanban', 'Google Docs Suggesting', 'Microsoft Teams', 'Google Drive'],
      images: ['/images/bt4_1.png', '/images/bt4_2.png'],
      imageDescriptions: [
        'Ảnh 1: Board Kanban trên Trello với các Card phân công đầu việc y tế của nhóm.',
        'Ảnh 2: Tài liệu Google Docs với chế độ Suggesting và bình luận chéo giữa các thành viên.'
      ],
      detailedSummary: 'Bài tập 4 là báo cáo thực tế quản lý dự án nhóm phân tích case lâm sàng tăng huyết áp của nhóm VNU1001_E252023. Em phối hợp cùng các thành viên (Duyên, Dũng, Diệp, Đăng) sử dụng Trello Kanban, Google Docs Suggesting, Teams thread và Drive để tổ chức tài liệu và quản lý tác vụ. Dự án giúp giải quyết các thách thức về bất đồng bộ tiến độ, xung đột định dạng tài liệu, phân mảnh tài nguyên và quá tải thông tin trên kênh chat, nâng cao năng lực làm việc nhóm số.'
    },
    {
      id: 'bt5',
      coverImage: '/images/cover_bt5.jpg',
      label: 'Bài 5: Sáng tạo nội dung với AI',
      fullName: 'Bài tập 5 — Sáng tạo và thiết kế nội dung số y học phối hợp bộ ba công cụ AI',
      objective: 'Xây dựng chiến dịch truyền thông giáo dục "Tương lai của Trí tuệ Nhân tạo trong Giáo dục: Cá nhân hóa và Chuyển đổi số" với sản phẩm bài blog 800 từ và thiết kế Infographic. Thực hành quy trình sáng tạo lặp (iterative workflow) phối hợp bộ ba công cụ AI: Google Gemini (soạn văn bản), DALL-E 3 (tạo hình ảnh), và Canva (thiết kế), đồng thời rèn luyện trách nhiệm môi trường của công dân số.',
      process: 'Lên outline bằng Gemini, chỉnh sửa 40% nội dung để bổ sung tư duy phản biện "hiệu ứng teo cơ nhận thức" (Cognitive Atrophy) và số liệu thực tế sử dụng AI học đường tại Việt Nam 2024. Tạo ảnh 3D lớp học VR tương lai bằng DALL-E 3, che đi các chữ vô nghĩa do AI tạo và đè chữ "Giáo dục 4.0" bằng Canva. Thiết kế infographic tối giản trên Canva với bảng màu xanh lá cây - trắng, tăng kích cỡ font chữ tiếng Việt để tăng độ tương phản và phân bổ trọng lượng thị giác cân đối. Đặt prompt ngắn gọn để tiết kiệm tài nguyên máy chủ theo khuyến nghị của UNESCO.',
      product: 'Bài viết Blog giáo dục chuyên sâu, hình ảnh 3D lớp học VR hiệu đính và Infographic Canva hoàn chỉnh.',
      fileUrl: '/files/BT2_Chuong5_NguyenTungDuong.pdf',
      fileName: 'BT2_Chuong5_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['Google Gemini', 'DALL-E 3 Image', 'Canva Design', 'Sáng tạo nội dung số'],
      images: ['/images/bt5_1.png', '/images/bt5_2.png'],
      imageDescriptions: [
        'Ảnh 1: Bản thiết kế Infographic "Sáng tạo nội dung" trên Canva.',
        'Ảnh 2: Hình ảnh lớp học tương lai VR do DALL-E 3 tạo và được hiệu đính chữ trên Canva.'
      ],
      detailedSummary: 'Bài tập 5 là dự án sáng tạo nội dung số về AI trong giáo dục. Em áp dụng quy trình sáng tạo lặp (prompt → AI nháp → con người hiệu chỉnh) với Gemini, DALL-E 3 và Canva. Từ dàn ý vĩ mô của Gemini, em viết câu chuyện kể dẫn dắt và bổ sung phân tích sâu về Cognitive Atrophy. DALL-E 3 tạo ảnh lớp học VR, được xử lý che lỗi chữ trên bảng bằng Canva. Infographic Canva được tinh chỉnh font chữ tiếng Việt để có sản phẩm truyền thông hoàn chỉnh.'
    },
    {
      id: 'bt6',
      coverImage: '/images/cover_bt6.png',
      label: 'Bài 6: AI có trách nhiệm & Đạo đức',
      fullName: 'Bài tập 6 — Sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu y dược',
      objective: 'Nghiên cứu chính sách sử dụng AI của VNU so với VinUni và RMIT, thực hành quy trình sử dụng AI có trách nhiệm trong bài tiểu luận "Thực trạng lạm dụng nhóm thuốc Corticoid trong cộng đồng tại Việt Nam: Nguyên nhân, rủi ro sức khỏe và giải pháp can thiệp". Thiết lập bộ 6 nguyên tắc đạo đức cá nhân và thiết kế Infographic tuyên truyền trên Canva.',
      process: 'Thiết kế chuỗi 3 prompt tinh chỉnh (macro role -> context sâu tại Việt Nam -> phản biện rủi ro y tế) để tạo dàn ý tiểu luận lạm dụng Corticoid. Thực hiện quy trình đối chiếu chéo (Cross-checking) nghiêm ngặt để phát hiện và gạch bỏ 100% số liệu bịa đặt "ảo giác AI" (như 65% nhà thuốc bán corticoid không đơn), tra cứu đối chiếu dược lý lâm sàng với Dược thư Quốc gia Việt Nam 2022 và Thông tư 52/2017/TT-BYT. Khai báo minh bạch việc sử dụng ChatGPT theo chuẩn APA 7th Edition. Thiết lập bộ 6 nguyên tắc vàng và thiết kế Infographic Canva tương ứng.',
      product: 'Tiểu luận phân tích lạm dụng Corticoid, danh mục tài liệu đối chiếu PubMed/BYT, Infographic "6 Nguyên tắc vàng" sử dụng AI có trách nhiệm.',
      fileUrl: '/files/BT4_Chuong6_NguyenTungDuong.pdf',
      fileName: 'BT4_Chuong6_NguyenTungDuong.pdf',
      fileType: 'pdf',
      skills: ['AI Ethics', 'Dược thư Quốc gia', 'Fact-checking y khoa', 'PubMed & Cochrane'],
      images: ['/images/bt6_1.png', '/images/bt6_2.png'],
      imageDescriptions: [
        'Ảnh 1: Tiến trình tra cứu và đối chiếu chéo phác đồ corticoid trên PubMed và Dược thư Quốc gia.',
        'Ảnh 2: Tác phẩm Infographic quy chuẩn "6 Nguyên tắc vàng" sử dụng AI có trách nhiệm.'
      ],
      detailedSummary: 'Bài tập 6 đặt ra nguyên tắc sử dụng AI có trách nhiệm trong y khoa. Em xây dựng tiểu luận lạm dụng Corticoid tại Việt Nam bằng ChatGPT qua chuỗi prompt tinh chỉnh, chủ động phát hiện lỗi ảo giác số liệu AI và đối chiếu chéo với Dược thư Quốc gia cùng văn bản pháp quy Bộ Y tế. Em xây dựng bộ 6 nguyên tắc vàng (Tư duy độc lập, Hoài nghi lâm sàng, Đối chiếu chéo, Bảo mật dữ liệu, Minh bạch liêm chính, Không làm hại) và thiết kế Infographic truyền thông.'
    }
  ];

  const navigateToLesson = useCallback(
    (index: number, stepIndex: number | null = null) => {
      setActiveTab(index);
      setUrlLessonIndex(index);
      setViewMode('dashboard');
      setDeepLinkStep(stepIndex);
      setQuickNavOpen(false);
      setMenuOpen(false);
      setTimeout(() => scrollToDashboardSection(), 80);
    },
    [],
  );

  const handleSidebarProjectClick = (index: number) => {
    navigateToLesson(index);
  };

  useEffect(() => {
    const parsed = parsePortfolioUrl();
    if (parsed.lessonIndex != null) {
      setActiveTab(parsed.lessonIndex);
      setUrlLessonIndex(parsed.lessonIndex);
    }
    setViewMode(parsed.view);
    if (parsed.stepIndex != null) {
      setDeepLinkStep(parsed.stepIndex);
      setViewMode('dashboard');
    }
    setUrlSynced(true);
  }, []);

  useEffect(() => {
    const onPop = () => {
      const parsed = parsePortfolioUrl();
      if (parsed.lessonIndex != null) {
        setActiveTab(parsed.lessonIndex);
        setUrlLessonIndex(parsed.lessonIndex);
      } else {
        setUrlLessonIndex(null);
      }
      setViewMode(parsed.view);
      setDeepLinkStep(parsed.stepIndex);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (!urlSynced) return;
    applyPortfolioUrl({
      lessonIndex: urlLessonIndex,
      view: viewMode,
      stepIndex: deepLinkStep,
    });
  }, [urlLessonIndex, viewMode, deepLinkStep, urlSynced]);

  useEffect(() => {
    if (!urlSynced || !scrollToLessonOnLoadRef.current) return;
    scrollToLessonOnLoadRef.current = false;
    if (urlLessonIndex != null && viewMode === 'dashboard') {
      setTimeout(() => scrollToDashboardSection(), 250);
    }
  }, [urlSynced, urlLessonIndex, viewMode]);

  useEffect(() => {
    const projectId = portfolioProjects[activeTab]?.id as keyof typeof stepEvidenceByProject;
    const stepImages = stepEvidenceByProject[projectId] ?? [];
    setExpandedSteps(getDefaultExpandedSteps(stepImages, deepLinkStep));
  }, [activeTab, deepLinkStep]);

  useEffect(() => {
    if (!urlSynced || deepLinkStep == null || viewMode !== 'dashboard') return;
    const t = window.setTimeout(() => {
      document.getElementById(`step-${deepLinkStep + 1}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 450);
    return () => clearTimeout(t);
  }, [deepLinkStep, activeTab, viewMode, urlSynced]);

  const copyLessonLink = async () => {
    try {
      await navigator.clipboard.writeText(
        getFullPortfolioUrl(activeTab, viewMode, deepLinkStep),
      );
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      /* clipboard blocked */
    }
  };

  const handleMainNavClick = (sectionId: string) => {
    setMenuOpen(false);
    if (sectionId === 'gioi-thieu' || sectionId === 'tong-ket' || sectionId === 'du-an') {
      setUrlLessonIndex(null);
      setDeepLinkStep(null);
    }
  };

  const jumpToStep = (stepIndex: number) => {
    setUrlLessonIndex((prev) => prev ?? activeTab);
    setDeepLinkStep(stepIndex);
    setExpandedSteps((prev) => new Set([...prev, stepIndex]));
    setQuickNavOpen(false);
    window.setTimeout(() => {
      document.getElementById(`step-${stepIndex + 1}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 150);
  };

  const toggleProcessStep = (stepIndex: number) => {
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepIndex)) next.delete(stepIndex);
      else next.add(stepIndex);
      return next;
    });
  };

  const getBadgeStyleClass = (skillIndex: number) => {
    const classes = ['badge-indigo', 'badge-teal', 'badge-violet', 'badge-amber', 'badge-rose', 'badge-emerald'];
    return `skill-badge ${classes[skillIndex % classes.length]}`;
  };

  const renderDetailedProcess = (tabIndex: number) => {
    const projectId = portfolioProjects[tabIndex].id as keyof typeof stepEvidenceByProject;
    const stepImages = stepEvidenceByProject[projectId] ?? [];
    const steps = LESSON_STEPS[tabIndex] ?? [];

    return (
      <div className="space-y-3 bg-sky-50/30 p-5 border border-sky-100/60 rounded-2xl print:bg-white print:border-slate-300">
        <p className="text-[10px] text-sky-600/70 font-semibold italic print:text-slate-700">
          Mở từng bước để xem mô tả chi tiết và minh chứng. Badge đánh dấu Prompt/AI, Human-in-the-loop và ảnh kết quả.
        </p>
        <ProcessStepAccordion
          lessonNumber={tabIndex + 1}
          steps={steps}
          stepImages={stepImages}
          expandedSteps={expandedSteps}
          onToggleStep={toggleProcessStep}
          onExpandStep={(idx) =>
            setExpandedSteps((prev) => new Set([...prev, idx]))
          }
          onImageClick={setSelectedImage}
        />
      </div>
    );
  };

  // ── 3-D Tilt Card effect: gentle perspective rotate on mouse-move ──
  const handleTiltMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;   // max ±8deg
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    card.style.transition = 'transform 0.08s linear, box-shadow 0.3s ease';
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget as HTMLElement;
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease';
  };

  return (
    <div className="flex min-h-screen gradient-bg-elegant text-[#0284c7] relative overflow-hidden">
      {/* Custom interactive cursor — renders on top of everything */}
      <CustomCursor />
      {/* Fixed Background Image - Elegant, Lightweight & High Performance */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <img 
          src="/images/bg_nature.jpg" 
          alt="Positano Amalfi Coast Background" 
          className="w-full h-full object-cover opacity-15 dark:opacity-8 filter saturate-50"
        />
        {/* Clean white overlay — blue-on-white theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/30 via-white/85 to-blue-50/20 dark:from-[#030d1a]/90 dark:via-[#030d1a]/95 dark:to-[#030d1a]/90" />
      </div>

      {/* 1. Desktop Persistent Left Sidebar Navigation */}
      <aside className="hidden xl:flex flex-col w-[280px] bg-white/95 dark:bg-[#071530]/95 border-r-[2.5px] border-[#0284c7]/20 dark:border-[#60a5fa]/20 h-screen sticky top-0 py-8 justify-between shrink-0 z-30 shadow-[6px_0_0_0_rgba(30,64,175,0.06)] backdrop-blur-md">
        <div className="flex flex-col">
          {/* Sidebar Header Brand Logo */}
          <div className="px-6 pb-6 border-b-[2.5px] border-[#0284c7]/15 dark:border-[#60a5fa]/15">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-8 h-8 rounded-xl bg-[#0284c7] flex items-center justify-center text-white font-extrabold shadow-md shadow-sky-300/30">
                DS
              </span>
              <span className="text-[#0284c7] dark:text-sky-200 text-base font-extrabold tracking-tight block font-sans">
                PORTFOLIO SỐ
              </span>
            </div>
            <span className="text-xs font-bold text-[#0284c7] dark:text-sky-400 uppercase tracking-widest block pl-0.5">
              Nguyễn Tùng Dương
            </span>
            <span className="text-[10px] text-[#0284c7]/60 dark:text-sky-300/70 font-semibold block mt-1 pl-0.5">
              Sinh viên lớp VNU1001_E252023 • VNU-UMP
            </span>
          </div>

          {/* Sidebar Navigation Tree */}
          <nav className="mt-6 flex flex-col gap-1 px-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleMainNavClick(link.id)}
                className={`sidebar-link flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all dark:text-sky-200 dark:hover:text-white ${
                  currentSection === link.id ? 'active dark:!text-sky-300 dark:!bg-sky-950/60 dark:!border-sky-400' : ''
                }`}
              >
                {link.id === 'gioi-thieu' && <GraduationCap className="w-4.5 h-4.5 text-[#0284c7] dark:text-sky-400" />}
                {link.id === 'du-an' && <FileText className="w-4.5 h-4.5 text-[#0284c7] dark:text-sky-400" />}
                {link.id === 'tong-ket' && <BookOpen className="w-4.5 h-4.5 text-[#0284c7] dark:text-sky-400" />}
                {link.label}
              </a>
            ))}

            {/* Nested Project Structure inside sidebar */}
            <div className="mt-4 pl-3 border-l-2 border-[#bae6fd] dark:border-sky-800/50 ml-6 flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#0284c7]/40 dark:text-sky-400/60 block py-1 px-2">
                Bài tập thực hành
              </span>
              {portfolioProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  onClick={() => handleSidebarProjectClick(idx)}
                  className={`text-left text-xs font-semibold py-2 px-2.5 rounded-lg transition-all ${
                    activeTab === idx 
                    ? 'text-[#0284c7] dark:text-sky-200 bg-[#bae6fd]/50 dark:bg-sky-950/60 font-extrabold border-r-2 border-[#0284c7] shadow-sm' 
                    : 'text-[#0284c7]/60 dark:text-sky-400 hover:text-[#0284c7] dark:hover:text-sky-200 hover:bg-[#f0f9ff] dark:hover:bg-sky-900/30'
                  }`}
                >
                  Bài {idx + 1}: {proj.label.split(':')[1]?.trim() || proj.label}
                </button>
              ))}
            </div>
          </nav>
        </div>

        {/* Sidebar Footer Details */}
        <div className="px-6 pt-4 border-t-2 border-[#bae6fd]/60 dark:border-sky-900/50 text-[11px] text-[#0284c7]/60 dark:text-sky-400 space-y-2 bg-[#f0f9ff]/30 dark:bg-sky-950/20 rounded-b-2xl mx-3">
          <p className="font-extrabold text-[#0284c7] dark:text-sky-300 tracking-wide uppercase text-[9px]">Liên hệ hỗ trợ:</p>
          <div className="flex items-center gap-1.5 text-[#0284c7] dark:text-sky-300">
            <Mail className="w-3 h-3 text-[#0ea5e9] shrink-0" />
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=22100220@vnu.edu.vn" target="_blank" rel="noopener noreferrer" className="truncate font-semibold text-[#0284c7] dark:text-sky-400 hover:underline">
              22100220@vnu.edu.vn
            </a>
          </div>
        </div>
      </aside>

      {/* Main Right Scrollable Layout */}
      <div className="flex-1 min-w-0 flex flex-col relative z-10">
        {/* 2. Top Navigation Bar */}
        <header className="sticky top-0 z-40 bg-white/92 dark:bg-[#071530]/95 backdrop-blur-md border-b-[2.5px] border-[#0284c7]/15 dark:border-[#60a5fa]/15 px-4 sm:px-6 py-4 flex items-center justify-between xl:justify-end">
          <div className="flex items-center gap-2 xl:hidden">
            <span className="w-7 h-7 rounded-lg bg-[#0284c7] flex items-center justify-center text-white font-extrabold text-xs shadow-md shadow-sky-300/20">
              DS
            </span>
            <span className="text-[#0284c7] dark:text-sky-200 font-extrabold text-sm sm:text-base tracking-tight font-sans">
              PORTFOLIO • Nguyễn Tùng Dương
            </span>
          </div>

          {/* Top menu for screens < 1280px */}
          <div className="hidden lg:flex xl:hidden items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleMainNavClick(link.id)}
                className={`nav-top-link text-xs sm:text-sm font-bold py-1 transition-all ${
                  currentSection === link.id ? 'active' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.open('https://mail.google.com/mail/?view=cm&fs=1&to=22100220@vnu.edu.vn', '_blank')}
              className="hidden sm:flex rounded-xl text-xs active:scale-95"
            >
              <Mail className="w-3.5 h-3.5" /> Gửi VNU Gmail
            </button>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode((v) => !v)}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#f0f9ff] dark:bg-sky-900/60 text-[#0284c7] dark:text-sky-300 hover:bg-[#bae6fd] dark:hover:bg-sky-900 transition-colors cursor-pointer"
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={darkMode ? 'Giao diện sáng' : 'Giao diện tối'}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Mobile Hamburger menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="xl:hidden flex items-center justify-center w-9 h-9 rounded-xl bg-[#f0f9ff] dark:bg-sky-900/60 text-[#0284c7] dark:text-sky-200 hover:bg-[#bae6fd] dark:hover:bg-sky-900 transition-colors cursor-pointer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </header>

        {/* Mobile menu drawer overlay */}
        {menuOpen && (
          <div
            className="xl:hidden fixed inset-0 z-40 bg-[#0284c7]/50 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setMenuOpen(false)}
          />
        )}

        {/* Mobile menu drawer */}
        <div
          className={`xl:hidden fixed top-0 right-0 bottom-0 z-50 w-[80%] max-w-xs bg-white dark:bg-[#071530] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full pt-16 px-6 pb-6">
            <div className="flex items-center justify-between pb-4 border-b-2 border-[#bae6fd] dark:border-sky-900">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#0284c7] flex items-center justify-center text-white font-extrabold text-xs shadow-md">
                  DS
                </span>
                <span className="text-[#0284c7] dark:text-sky-200 font-extrabold text-sm">PORTFOLIO</span>
              </div>
              <button 
                onClick={() => setMenuOpen(false)} 
                className="w-8 h-8 rounded-full bg-[#f0f9ff] dark:bg-sky-900/60 flex items-center justify-center text-[#0284c7] dark:text-sky-300"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            
            <nav className="mt-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleMainNavClick(link.id)}
                  className={`text-sm font-bold text-[#0284c7] dark:text-sky-200 py-3 border-b border-[#bae6fd]/60 dark:border-sky-900/50 flex items-center gap-2 ${
                    currentSection === link.id ? 'text-[#0ea5e9] dark:text-sky-400 border-b-2 border-[#0ea5e9]/40' : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t-2 border-[#bae6fd]/40">
                <span className="text-[9px] font-black uppercase tracking-widest text-[#0284c7]/50 dark:text-sky-500 block mb-2 px-1">
                  6 bài tập
                </span>
                {portfolioProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => navigateToLesson(idx)}
                    className={`w-full text-left text-xs font-bold py-2.5 px-2 rounded-lg mb-1 cursor-pointer ${
                      activeTab === idx ? 'bg-[#f0f9ff] dark:bg-sky-950/60 text-[#0284c7] dark:text-sky-300' : 'text-[#0284c7]/70 dark:text-sky-300 hover:bg-[#f0f9ff] dark:hover:bg-sky-900/40'
                    }`}
                  >
                    #bai-{idx + 1} · {proj.label.split(':')[0]}
                  </button>
                ))}
              </div>
            </nav>

            <div className="mt-auto pt-6 border-t-2 border-[#bae6fd]/40 dark:border-sky-900 text-xs text-[#0284c7]/60 dark:text-sky-400 space-y-2 bg-[#f0f9ff]/20 dark:bg-sky-950/20 p-4 rounded-xl">
              <p className="font-extrabold text-[#0284c7] dark:text-sky-300 text-xs uppercase tracking-wide">Nguyễn Tùng Dương</p>
              <p className="font-semibold text-[#0ea5e9] dark:text-sky-300">Trường Đại học Y Dược, ĐHQGHN</p>
              <p className="text-[#0284c7] dark:text-sky-400 font-bold truncate">Gmail: 22100220@vnu.edu.vn</p>
            </div>
          </div>
        </div>

        {/* 3. Header Banner */}
        <section className="relative h-[260px] sm:h-[320px] md:h-[360px] w-full overflow-hidden flex items-center justify-center dark-gradient-banner">
          {/* Static nature background inside header banner */}
          <img 
            src="/images/banner_bg.jpg" 
            alt="Misty Valley Bridge Banner Background" 
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Deep blue semi-transparent banner overlay */}
          <div className="absolute inset-0 bg-[#0284c7]/70 z-10" />

          {/* Banner Contents */}
          <div className="relative z-20 text-center px-4 sm:px-6 max-w-4xl">
            <p className="text-[#bae6fd] text-[13px] sm:text-[16px] md:text-[18px] font-bold tracking-widest uppercase drop-shadow-md font-sans">
              Hành Trình Trải Nghiệm &amp; Kỹ Năng Số Học Thuật
            </p>
            
            {/* The main title */}
            <h1 className="banner-name text-white mt-3 drop-shadow-lg tracking-tight text-center">
              Nguyễn Tùng Dương
            </h1>

            <p className="text-[#bae6fd] text-xs sm:text-sm md:text-base mt-3 max-w-2xl mx-auto font-semibold drop-shadow-sm">
              Sinh viên lớp VNU1001_E252023 • VNU University of Medicine and Pharmacy
            </p>

            {/* Highlight Accent Line below title */}
            <div className="mt-5 bg-[#bae6fd] h-2 w-32 mx-auto rounded-none shadow-lg shadow-sky-300/30" />
          </div>
        </section>

        {/* 4. Page: Lời mở đầu (Giới thiệu) */}
        <section id="gioi-thieu" className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 max-w-5xl mx-auto w-full relative">
          <div className="text-center mb-12">
            <h3 className="academic-section-title uppercase">
              Lời Mở Đầu
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:items-center items-start relative z-10">
            {/* Left side: Profile Card */}
            <div className="md:col-span-4">
              <PortfolioIntroMedia />
            </div>

            {/* Right side: Welcome & Goals */}
            <div className="md:col-span-8 space-y-6">
              {/* Welcome Card — scroll highlight */}
              <ScrollHighlightSection defaultActive={true} className="glass-panel dark:bg-[#071530]/80 p-6 sm:p-8 rounded-3xl space-y-4">
                <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-justify font-medium">
                  Trong kỷ nguyên số, việc làm chủ công nghệ và trí tuệ nhân tạo (AI) không còn là một trào lưu nhất thời mà đã trở thành <strong className="text-[#0284c7] dark:text-white">kỹ năng sinh tồn</strong>, đặc biệt đối với sinh viên khối ngành Khoa học Sức khỏe. Hệ thống 6 bài tập này đánh dấu một hành trình rèn luyện và phát triển toàn diện, đi từ những thao tác kỹ thuật nền tảng như quản lý không gian làm việc, tệp tin, cho đến việc tìm kiếm, đánh giá tài liệu học thuật chuyên sâu trong y khoa (như liệu pháp miễn dịch ung thư).
                </p>
                <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-justify font-medium">
                  Xuyên suốt quá trình này, các nền tảng cộng tác trực tuyến và <strong className="text-[#0284c7] dark:text-white">trí tuệ nhân tạo tạo sinh (Generative AI)</strong> đã được ứng dụng mạnh mẽ để tối ưu hóa quy trình làm việc nhóm và sáng tạo nội dung. Báo cáo này không chỉ phản ánh năng lực ứng dụng công nghệ, mà quan trọng hơn, nó thể hiện bước chuyển mình trong tư duy: từ một người học truyền thống sang một sinh viên chủ động làm chủ công nghệ, lấy <strong className="text-[#0284c7] dark:text-white">tư duy phản biện và liêm chính học thuật</strong> làm kim chỉ nam trong mọi hoạt động nghiên cứu.
                </p>
              </ScrollHighlightSection>

              {/* Goal Card — scroll highlight */}
              <ScrollHighlightSection className="p-5 bg-[#f0f9ff] dark:bg-sky-950/40 border-2 border-[#bae6fd] dark:border-sky-800/30 rounded-2xl space-y-2">
                <span className="text-xs font-black text-[#0284c7] dark:text-sky-300 uppercase tracking-widest block font-sans">
                  Mục Tiêu Portfolio
                </span>
                <p className="text-xs sm:text-sm text-[#0284c7]/80 dark:text-sky-300 leading-relaxed font-semibold">
                  Minh chứng năng lực số chuẩn y khoa được chuẩn hóa qua 6 bài tập lớn trong học phần Nhập môn Công nghệ số và Ứng dụng AI; xây dựng tư duy "Dược sĩ số" vững vàng, tự chủ công nghệ, liêm chính học thuật phục vụ chuyển đổi số y tế toàn diện.
                </p>
              </ScrollHighlightSection>
            </div>
          </div>

          {/* Academic Focus Cards & Portfolio Checklist centering under row 1 */}
          <div className="relative z-10 mt-8 space-y-6">
            {/* Row/Grid of Academic Focus Cards — tilt interaction */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Profile Card 1 */}
              <div
                className="glass-panel hover-lift rounded-2xl p-5 dark:bg-[#071530]/70 shadow-sm flex flex-col justify-between"
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
              >
                <div className="flex items-center gap-2 text-[#0284c7] dark:text-sky-300 font-extrabold text-xs mb-2 font-sans uppercase tracking-wide">
                  <GraduationCap className="w-4 h-4 text-[#0ea5e9] dark:text-sky-400 shrink-0" />
                  Chuyên ngành
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  <strong className="text-[#0284c7] dark:text-white">Nguyễn Tùng Dương</strong>, sinh viên năm 4 ngành Dược học (Lớp VNU1001_E252023), Trường Đại học Y Dược, Đại học Quốc gia Hà Nội (VNU-UMP).
                </p>
              </div>

              {/* Profile Card 2 */}
              <div
                className="glass-panel hover-lift rounded-2xl p-5 dark:bg-[#071530]/70 shadow-sm flex flex-col justify-between"
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
              >
                <div className="flex items-center gap-2 text-[#0284c7] dark:text-sky-300 font-extrabold text-xs mb-2 font-sans uppercase tracking-wide">
                  <Layers className="w-4 h-4 text-[#0ea5e9] dark:text-sky-400 shrink-0" />
                  Lĩnh vực quan tâm
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  Dược lâm sàng, Dược tễ học, ứng dụng AI/Machine Learning trong y sinh học, điều trị ung thư bằng liệu pháp miễn dịch, và quản trị an toàn dữ liệu y tế.
                </p>
              </div>

              {/* Profile Card 3 */}
              <div
                className="glass-panel hover-lift rounded-2xl p-5 dark:bg-[#071530]/70 shadow-sm flex flex-col justify-between"
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
              >
                <div className="flex items-center gap-2 text-[#0284c7] dark:text-sky-300 font-extrabold text-xs mb-2 font-sans uppercase tracking-wide">
                  <CheckSquare className="w-4 h-4 text-[#0ea5e9] dark:text-sky-400 shrink-0" />
                  Kỹ năng cốt lõi
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  Quản lý dữ liệu học thuật, Tìm kiếm Boolean nâng cao trên PubMed/Google Scholar, Kỹ nghệ Prompt CLEAR/CRAC, Cộng tác đám mây, Sáng tạo nội dung AI, Sử dụng AI có trách nhiệm.
                </p>
              </div>
            </div>

            {/* Portfolio Rubric Checklist */}
            <RubricChecklist variant="portfolio" />
          </div>
        </section>

        {/* 5. Page: Bài tập thực hành (Dự án) */}
        <section id="du-an" className="py-16 sm:py-20 px-4 sm:px-8 md:px-12 bg-transparent relative z-10">
          <div className="max-w-5xl mx-auto w-full">
            <div className="text-center mb-12">
              <h3 className="academic-section-title uppercase">
                Bài Tập Thực Hành
              </h3>
              <p className="text-xs sm:text-sm text-[#0284c7]/70 dark:text-sky-300 max-w-2xl mx-auto mt-3 font-semibold font-sans">
                Hệ thống 6 bài tập lớn rèn luyện năng lực số chuẩn y khoa được thực hiện chi tiết theo quy trình nghiên cứu học thuật.
              </p>
            </div>

            {/* Rubric Progress Map (8 items) */}
            <div className="mb-8">
              <RubricProgressMap onGoToLesson={navigateToLesson} />
            </div>

            {/* View Mode Switcher */}
            <div className="flex justify-center mb-8">
              <div className="bg-white/90 dark:bg-[#071530]/80 backdrop-blur-md p-1.5 rounded-xl border-2 border-[#bae6fd] dark:border-sky-800 inline-flex items-center gap-1.5 shadow-sm">
                <button
                  onClick={() => {
                    setViewMode('gallery');
                    setDeepLinkStep(null);
                  }}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                    viewMode === 'gallery'
                      ? 'bg-[#0284c7] text-white shadow-sm'
                      : 'text-[#0284c7] hover:text-[#0369a1] hover:bg-[#f0f9ff] dark:text-sky-300 dark:hover:bg-sky-900/40',
                  )}
                >
                  <LayoutGrid className="w-4 h-4" />
                  Chế độ Gallery (Notion)
                </button>
                <button
                  onClick={() => {
                    setViewMode('dashboard');
                    setTimeout(() => scrollToDashboardSection(), 100);
                  }}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer',
                    viewMode === 'dashboard'
                      ? 'bg-[#0284c7] text-white shadow-sm'
                      : 'text-[#0284c7] hover:text-[#0369a1] hover:bg-[#f0f9ff] dark:text-sky-300 dark:hover:bg-sky-900/40',
                  )}
                >
                  <Columns className="w-4 h-4" />
                  Chế độ Dashboard (Phân tích)
                </button>
              </div>
            </div>

            {viewMode === 'gallery' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolioProjects.map((proj, idx) => (
                  <Card
                    key={proj.id}
                    className="gallery-tilt-card hover-lift overflow-hidden flex flex-col justify-between h-full rounded-xl border-[#bae6fd] shadow-sm hover:border-[#0284c7]/40 transition-all duration-300"
                    onMouseMove={handleTiltMove}
                    onMouseLeave={handleTiltLeave}
                  >
                    <div>
                      {/* Cover Image */}
                      <div className="h-44 w-full overflow-hidden bg-[#f0f9ff] relative group border-b border-[#bae6fd]/30">
                        <img
                          src={proj.coverImage}
                          alt={proj.label}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center rounded-md border-2 border-[#0284c7] bg-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-[#0284c7] shadow-sm">
                            Bài {idx + 1}
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <CardContent className="pt-5 space-y-3">
                        <CardTitle className="text-[#0284c7] dark:text-slate-100 line-clamp-2">
                          {proj.fullName}
                        </CardTitle>
                        
                        {/* Skills badges */}
                        <div className="flex flex-wrap gap-1">
                          {proj.skills.slice(0, 3).map((skill, sIdx) => (
                            <Badge key={sIdx} variant={sIdx % 2 === 0 ? 'default' : 'teal'} className="text-[9px] px-2 py-0.5">
                              {skill}
                            </Badge>
                          ))}
                          {proj.skills.length > 3 && (
                            <Badge variant="secondary" className="text-[9px] px-2 py-0.5">
                              +{proj.skills.length - 3}
                            </Badge>
                          )}
                        </div>

                        <ScrollHighlightSection threshold={0.15} rootMargin="-5% 0px -5% 0px">
                          <p className="text-slate-600 text-xs leading-relaxed text-justify line-clamp-3 font-semibold">
                            {proj.objective}
                          </p>
                        </ScrollHighlightSection>
                      </CardContent>
                    </div>

                    {/* Card Actions */}
                    <CardFooter className="px-5 pb-5 pt-3 border-t-2 border-[#bae6fd]/50 flex items-center justify-between gap-3 bg-[#f0f9ff]/30">
                      <Button
                        onClick={() => navigateToLesson(idx)}
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="px-2 text-xs text-[#0284c7] hover:text-[#0369a1]"
                        data-cursor-label="Xem"
                      >
                        <Eye className="w-3.5 h-3.5" /> Xem chi tiết
                      </Button>
                      
                      {proj.fileUrl && (
                        <a
                          href={proj.fileUrl}
                          download={proj.fileName}
                          className="text-[10px] uppercase font-bold text-[#0ea5e9] hover:text-[#0284c7] transition-colors flex items-center gap-1 font-sans"
                        >
                          <FileDown className="w-3.5 h-3.5" /> Tải báo cáo
                        </a>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div id="dashboard-view-container" className="scroll-mt-24 glass-panel rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[580px]">
                {/* Left Selector Sidebar */}
                <div className="w-full md:w-[260px] bg-[#f0f9ff]/50 dark:bg-[#071530]/60 border-r-2 border-[#bae6fd] dark:border-sky-900/40 flex flex-col shrink-0">
                  <div className="p-5 border-b-2 border-[#bae6fd] dark:border-sky-900/40 bg-[#f0f9ff]/60 dark:bg-[#071530]/40">
                    <span className="text-xs font-black text-[#0284c7] dark:text-sky-200 uppercase tracking-widest block font-sans">
                      Danh Sách Bài Học
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col p-3 gap-2">
                    {portfolioProjects.map((proj, idx) => (
                      <button
                        key={proj.id}
                        onClick={() => handleSidebarProjectClick(idx)}
                        className={cn('text-left w-full md:shrink flex items-center gap-3 px-3 py-3 rounded-lg text-xs font-bold transition-colors active:scale-[0.98]',
                          activeTab === idx
                            ? 'bg-[#0284c7] text-white shadow-sm'
                            : 'text-[#0284c7] hover:text-[#0369a1] hover:bg-white bg-white/50 dark:bg-transparent dark:text-sky-300 dark:hover:bg-sky-900/30'
                        )}
                      >
                        <span className={`w-5.5 h-5.5 rounded-lg flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                          activeTab === idx ? 'bg-white text-[#0284c7]' : 'bg-[#bae6fd] text-[#0284c7]'
                        }`}>
                          {idx + 1}
                        </span>
                        <span className="truncate font-sans">{proj.label.split(':')[0]}</span>
                        <ChevronRight className={`w-4 h-4 ml-auto hidden md:block ${
                          activeTab === idx ? 'opacity-100' : 'opacity-30'
                        }`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right Detail Pane */}
                <div 
                  id="dashboard-detail-pane"
                  className="flex-1 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-white dark:bg-[#030d1a] relative md:max-h-[720px] overflow-y-auto custom-scrollbar"
                >
                  <div key={activeTab} id="lesson-print-area" className="space-y-6 animate-focus-zoom print:animate-none">
                    {/* Title of exercise & Autoscroll Controller */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 border-b-2 border-[#bae6fd]/50">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[9px] uppercase font-black text-[#0284c7] bg-[#f0f9ff] px-2.5 py-1 rounded-full tracking-widest font-sans border-2 border-[#bae6fd]">
                            Bài Tập Số {activeTab + 1}
                          </span>
                          <span className="text-[9px] uppercase font-black text-[#0ea5e9] bg-sky-50 px-2.5 py-1 rounded-full tracking-widest font-sans border-2 border-[#bae6fd]">
                            Giáo Trình VNU-UMP
                          </span>
                          <span className="no-print text-[9px] font-mono text-slate-500 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200/80">
                            #bai-{activeTab + 1}
                            {deepLinkStep != null ? `-step-${deepLinkStep + 1}` : ''}
                          </span>
                        </div>
                        <p className="text-[#0284c7] dark:text-blue-100 text-xl sm:text-2xl font-black font-sans leading-tight">
                          {portfolioProjects[activeTab].fullName}
                        </p>
                      </div>
                      
                      {/* Autoscroll Toggle & Speed Control Panel */}
                      <div
                        data-autoscroll-controls
                        className="shrink-0 flex flex-col gap-1.5 bg-[#f0f9ff]/50 border-2 border-[#bae6fd] p-2 rounded-2xl self-start sm:self-auto w-full sm:w-[220px]"
                      >
                        {/* Row 1: Play/Pause Button and Current Speed Display */}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            onClick={() => setAutoScrollActive((active) => !active)}
                            className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 flex-1 ${
                              autoScrollActive
                                ? 'bg-red-500 text-white shadow-xs animate-pulse'
                                : 'bg-white hover:bg-[#f0f9ff] text-[#0284c7] border-2 border-[#bae6fd]'
                            }`}
                            title={autoScrollActive ? "Tạm dừng cuộn tự động" : "Bật cuộn tự động bài tập"}
                          >
                            {autoScrollActive ? (
                              <>
                                <Pause className="w-3 h-3 fill-current" />
                                Dừng cuộn
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 fill-current" />
                                Cuộn tự động
                              </>
                            )}
                          </button>
                          <span className="text-[10px] font-extrabold text-[#0284c7] bg-[#f0f9ff] border-2 border-[#bae6fd] px-2.5 py-1.5 rounded-xl tracking-wider select-none shrink-0 min-w-[50px] text-center">
                            {autoScrollSpeed.toFixed(2)}x
                          </span>
                        </div>

                        {/* Row 2: Speed Controls - Slider with +/- */}
                        <div className="flex items-center gap-1.5 pt-1 border-t border-[#bae6fd]/60">
                          <button 
                            onClick={() => setAutoScrollSpeed(prev => Math.max(1, prev - 0.25))}
                            className="w-5 h-5 rounded-lg bg-white border-2 border-[#bae6fd] hover:bg-[#f0f9ff] flex items-center justify-center text-[10px] font-black text-[#0284c7] transition-all cursor-pointer active:scale-90"
                            title="Giảm tốc độ"
                          >
                            -
                          </button>
                          <input 
                            type="range"
                            min="1"
                            max="3"
                            step="0.25"
                            value={autoScrollSpeed}
                            onChange={(e) => setAutoScrollSpeed(parseFloat(e.target.value))}
                            className="flex-1 h-1 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
                            style={{
                              background: `linear-gradient(to right, #0284c7 0%, #0284c7 ${((autoScrollSpeed - 1) / 2) * 100}%, #bae6fd ${((autoScrollSpeed - 1) / 2) * 100}%, #bae6fd 100%)`
                            }}
                          />
                          <button 
                            onClick={() => setAutoScrollSpeed(prev => Math.min(3, prev + 0.25))}
                            className="w-5 h-5 rounded-lg bg-white border-2 border-[#bae6fd] hover:bg-[#f0f9ff] flex items-center justify-center text-[10px] font-black text-[#0284c7] transition-all cursor-pointer active:scale-90"
                            title="Tăng tốc độ"
                          >
                            +
                          </button>
                        </div>

                        {/* Row 3: Quick Speed Pills */}
                        <div className="flex justify-between items-center gap-1">
                          {[1, 1.25, 1.5, 2, 3].map((val) => (
                            <button
                              key={val}
                              onClick={() => setAutoScrollSpeed(val)}
                              className={`px-1 rounded-md py-0.5 text-[8px] font-black transition-all cursor-pointer flex-1 text-center ${
                                autoScrollSpeed === val
                                  ? 'bg-[#0284c7] text-white shadow-xs'
                                  : 'bg-white hover:bg-[#f0f9ff] text-[#0284c7] border-2 border-[#bae6fd]/60'
                              }`}
                            >
                              {val === 1 ? '1.0' : val === 2 ? '2.0' : val === 3 ? '3.0' : val}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <LessonMiniToc
                      lessonNumber={activeTab + 1}
                      steps={LESSON_STEPS[activeTab] ?? []}
                      onJumpToStep={jumpToStep}
                    />

                    {/* Core skills badges */}
                    {portfolioProjects[activeTab].skills && (
                      <div className="flex flex-wrap gap-2 pt-1 border-b-2 border-[#bae6fd]/40 pb-4">
                        {portfolioProjects[activeTab].skills.map((skill, skillIdx) => (
                          <span key={skillIdx} className={getBadgeStyleClass(skillIdx)}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Objective (Mục tiêu) */}
                    <div className="space-y-2">
                      <h5 className="text-[#0284c7] text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 font-sans">
                        <span className="w-1.5 h-3 bg-[#0284c7] rounded-none inline-block" />
                        Mục tiêu bài tập
                      </h5>
                      <ScrollHighlightSection threshold={0.2} rootMargin="-5% 0px -5% 0px">
                        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed text-justify font-medium">
                          {portfolioProjects[activeTab].objective}
                        </p>
                      </ScrollHighlightSection>
                    </div>

                    {/* Detailed Summary */}
                    {portfolioProjects[activeTab].detailedSummary && (
                      <div className="space-y-2 bg-[#f0f9ff]/60 p-5 border-l-4 border-[#0284c7] rounded-r-2xl">
                        <h5 className="text-[#0284c7] text-xs sm:text-sm font-extrabold uppercase tracking-widest font-sans">
                          Tóm tắt quá trình thực hiện
                        </h5>
                        <ScrollHighlightSection threshold={0.2} rootMargin="-5% 0px -5% 0px">
                          <p className="text-slate-700 text-xs sm:text-sm leading-relaxed text-justify italic font-semibold">
                            "{portfolioProjects[activeTab].detailedSummary}"
                          </p>
                        </ScrollHighlightSection>
                      </div>
                    )}

                    {/* Implementation Process */}
                    <div className="space-y-2">
                      <h5 className="text-[#0284c7] text-xs sm:text-sm font-extrabold uppercase tracking-wider flex items-center gap-2 font-sans">
                        <span className="w-1.5 h-3 bg-[#0284c7] rounded-none inline-block" />
                        Quy trình thực hiện chi tiết
                      </h5>
                      {renderDetailedProcess(activeTab)}
                    </div>

                    {/* Rubric Supplements (for video embed in Bài 4 etc) */}
                    <div className="space-y-2 pt-4 border-t border-dashed border-slate-200/80 dark:border-slate-800/80">
                      <LessonRubricSupplements tabIndex={activeTab} />
                    </div>

                    {/* Rubric Checklist for current Lesson */}
                    <div className="space-y-2 pt-4 border-t border-dashed border-slate-200/80 dark:border-slate-800/80">
                      <RubricChecklist
                        variant="lesson"
                        lessonIndex={activeTab}
                        lessonLabel={portfolioProjects[activeTab].label}
                      />
                    </div>
                  </div>

                  {/* Previous & Next navigation */}
                  <div className="mt-8 pt-6 border-t-2 border-[#bae6fd]/40 flex items-center justify-between gap-4 w-full flex-wrap sm:flex-nowrap">
                    {activeTab > 0 ? (
                      <button
                        onClick={() => navigateToLesson(activeTab - 1)}
                        className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-[#f0f9ff] hover:bg-[#bae6fd] text-[#0284c7] font-bold text-xs transition-all border-2 border-[#bae6fd] cursor-pointer active:scale-95 text-left max-w-full sm:max-w-[48%] w-full sm:w-auto"
                      >
                        <ChevronRight className="w-4.5 h-4.5 rotate-180 shrink-0 text-[#0284c7] animate-pulse" />
                        <div className="truncate">
                          <span className="text-[9px] uppercase block tracking-widest text-[#0284c7]/50 font-black">Bài trước đó</span>
                          Bài {activeTab}: {portfolioProjects[activeTab - 1].label.split(':')[1]?.trim() || portfolioProjects[activeTab - 1].label}
                        </div>
                      </button>
                    ) : (
                      <div className="hidden sm:block" />
                    )}

                    {activeTab < 5 && (
                      <button
                        onClick={() => navigateToLesson(activeTab + 1)}
                        className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs transition-all border-2 border-[#0284c7] cursor-pointer active:scale-95 text-left max-w-full sm:max-w-[48%] w-full sm:w-auto ml-auto shadow-md shadow-sky-300/30"
                      >
                        <div className="truncate flex-1">
                          <span className="text-[9px] uppercase block tracking-widest text-[#bae6fd] font-black">Bài tiếp theo</span>
                          Bài {activeTab + 2}: {portfolioProjects[activeTab + 1].label.split(':')[1]?.trim() || portfolioProjects[activeTab + 1].label}
                        </div>
                        <ChevronRight className="w-4.5 h-4.5 shrink-0 text-white/90 animate-pulse" />
                      </button>
                    )}
                  </div>

                  {/* Call-to-action details */}
                  <div className="mt-8 pt-6 border-t-2 border-[#bae6fd]/40 flex items-center justify-between flex-wrap gap-5 w-full">
                    <span className="text-[11px] text-[#0284c7]/40 font-bold md:max-w-[40%] leading-relaxed">
                      * Mọi báo cáo và hình ảnh đều được trích dẫn trực tiếp từ sản phẩm gốc của sinh viên Nguyễn Tùng Dương.
                    </span>
                    
                    <div className="no-print flex items-center gap-3 flex-wrap sm:flex-nowrap">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="outline-button text-[#0284c7] text-xs sm:text-sm font-bold px-5 py-3.5 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Printer className="w-4.5 h-4.5 text-[#0ea5e9] shrink-0" />
                        In / Xuất PDF
                      </button>

                      {portfolioProjects[activeTab].fileUrl && (
                        <a
                          href={portfolioProjects[activeTab].fileUrl}
                          download={portfolioProjects[activeTab].fileName}
                          className="gradient-button text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-xl transition-all inline-flex items-center gap-2 active:scale-95 cursor-pointer shadow-md"
                        >
                          <FileDown className="w-4.5 h-4.5 shrink-0" /> Tải xuống báo cáo (.{portfolioProjects[activeTab].fileType})
                        </a>
                      )}

                      <button
                        onClick={() =>
                          window.open(
                            `https://mail.google.com/mail/?view=cm&fs=1&to=22100220@vnu.edu.vn&su=Trao đổi về: ${portfolioProjects[activeTab].label}`,
                            '_blank'
                          )
                        }
                        className="outline-button text-[#0284c7] text-xs sm:text-sm font-bold px-5 py-3.5 rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Mail className="w-4.5 h-4.5 text-[#0ea5e9] shrink-0" /> Liên hệ VNU Gmail
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. Page: Tổng kết & Suy ngẫm */}
        <section id="tong-ket" className="py-16 sm:py-20 px-6 sm:px-10 md:px-16 max-w-5xl mx-auto w-full relative z-10">
          <div className="text-center mb-12">
            <h3 className="academic-section-title uppercase">
              Tổng Kết & Suy Ngẫm
            </h3>
            <p className="text-xs sm:text-sm text-[#0284c7]/60 max-w-xl mx-auto mt-3 font-semibold font-sans">
              Đúc kết chặng đường rèn luyện và xây dựng tư duy "Dược sĩ số" vững vàng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            {/* Column 1: Lessons per assignment */}
            <ScrollHighlightSection threshold={0.15} rootMargin="-5% 0px -5% 0px" className="glass-panel hover-lift rounded-2xl p-6 space-y-4 flex flex-col">
              <div className="flex items-center gap-3 text-[#0284c7] dark:text-sky-200 font-extrabold text-sm border-b-2 border-[#bae6fd] dark:border-sky-800/40 pb-3 font-sans">
                <span className="w-8 h-8 rounded-xl bg-[#f0f9ff] dark:bg-sky-900/30 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-[#0284c7] dark:text-sky-400" />
                </span>
                Kiến Thức Tích Luỹ
              </div>
              <ul className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2.5 font-medium">
                <li>Nắm vững quy trình <strong className="text-[#0284c7] dark:text-sky-200">quản lý tệp tin hệ thống</strong> và thiết lập không gian làm việc số quy chuẩn, bao gồm các thao tác phân quyền bảo mật và đồng bộ hóa đa nền tảng.</li>
                <li>Thành thạo việc trích xuất <strong className="text-[#0284c7] dark:text-sky-200">từ khóa chuẩn quốc tế (MeSH terms)</strong>, kết hợp từ khóa tìm kiếm và đánh giá độ tin cậy của tài liệu dựa trên các tiêu chí cốt lõi (tác giả, cơ quan xuất bản, phương pháp nghiên cứu, số lượng trích dẫn).</li>
                <li>Hiểu và ứng dụng thuần thục <strong className="text-[#0284c7] dark:text-sky-200">mô hình CLEAR</strong> (Context, Role, Action, Audience, Refine) để định hướng AI, cũng như kỹ thuật Prompt lặp qua nhiều bước nhằm đào sâu bối cảnh và phản biện các rủi ro.</li>
                <li>Thiết lập được <strong className="text-[#0284c7] dark:text-sky-200">bộ 6 nguyên tắc cá nhân</strong> khi sử dụng AI, nắm rõ ranh giới giữa việc ứng dụng công nghệ và gian lận, thực hiện minh bạch nguồn gốc dữ liệu theo chuẩn trích dẫn APA.</li>
              </ul>
            </ScrollHighlightSection>

            {/* Column 2: Self growth */}
            <ScrollHighlightSection threshold={0.15} rootMargin="-5% 0px -5% 0px" className="glass-panel hover-lift rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="flex items-center gap-3 text-[#0284c7] dark:text-sky-200 font-extrabold text-sm border-b-2 border-[#bae6fd] dark:border-sky-800/40 pb-3 font-sans">
                <span className="w-8 h-8 rounded-xl bg-[#f0f9ff] dark:bg-sky-900/30 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-[#0ea5e9] dark:text-sky-400" />
                </span>
                Sự Phát Triển Bản Thân
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-medium">
                Dịch chuyển vai trò từ một "người thợ" thực thi thụ động sang vị trí "người điều phối" (Art Director) hoặc "tổng biên tập lâm sàng", dồn nguồn lực vào việc đánh giá, kiểm duyệt và định hướng chất lượng.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-medium">
                Rèn luyện được bản lĩnh hoài nghi khoa học tuyệt đối (Zero-Trust) trước sự thuyết phục của thuật toán. Hiểu rằng giá trị thực sự nằm ở năng lực thẩm định và khả năng đưa tư duy độc bản của con người vào sản phẩm cuối cùng.
              </p>
            </ScrollHighlightSection>

            {/* Column 3: Challenges & Resolution */}
            <ScrollHighlightSection threshold={0.15} rootMargin="-5% 0px -5% 0px" className="glass-panel hover-lift rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="flex items-center gap-3 text-[#0284c7] dark:text-sky-200 font-extrabold text-sm border-b-2 border-[#bae6fd] dark:border-sky-800/40 pb-3 font-sans">
                <span className="w-8 h-8 rounded-xl bg-[#f0f9ff] dark:bg-sky-900/30 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-[#0284c7] dark:text-sky-400" />
                </span>
                Thách Thức & Giải Pháp
              </div>
              <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                <div>
                  <p className="font-bold text-[#0284c7] dark:text-sky-200 mb-1">Thách thức chính từ AI:</p>
                  <p className="leading-relaxed text-justify">
                    AI thường xuyên bị "ảo giác" (hallucination), tự ngụy tạo các số liệu thống kê không có thật (như tỷ lệ trẻ em dùng kem trộn) hoặc tạo ra các ca lâm sàng sai lệch về sinh lý bệnh. Hơn nữa, máy móc cũng dễ mắc "thiên lệch đổ lỗi" (Blaming Bias) khi phán xét một chiều mà thiếu nhãn quan dịch tễ học. Dàn ý hay văn bản do AI tạo ra ban đầu thường mang tính "văn mẫu", khô cứng, thiếu đi bối cảnh thực tiễn địa phương và thiếu tính nhân văn.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#0284c7] dark:text-sky-200 mb-1">Giải pháp thực chiến:</p>
                  <p className="leading-relaxed text-justify">
                    Áp dụng nguyên tắc "Hoài nghi lâm sàng tuyệt đối" với mọi dữ liệu AI. Bất kỳ số liệu, luật định hay cơ chế dược lý nào do AI xuất ra đều bắt buộc phải đối chiếu chéo (Cross-check) với các nguồn chính thống như Dược thư Quốc gia Việt Nam hoặc văn bản pháp quy của Bộ Y tế. Tránh sao chép nguyên văn bằng cách vận hành quy trình: Lên ý tưởng → AI tạo nháp → Phản biện, yêu cầu AI tinh chỉnh → Tự tay viết lại để lồng ghép cảm xúc, bối cảnh y tế Việt Nam và góc nhìn đa chiều vào văn bản.
                  </p>
                </div>
              </div>
            </ScrollHighlightSection>
          </div>

          {/* Summary Rubric Supplement removed */}

          {/* Summary Rubric Checklist */}
          <div className="mt-6">
            <RubricChecklist variant="summary" />
          </div>

          {/* Action row at bottom of conclusion */}
          <div className="mt-12 bg-[#0284c7] text-white border-[2.5px] border-[#0284c7] p-8 rounded-3xl shadow-xl shadow-sky-300/20 text-center space-y-4 relative overflow-hidden">
            {/* Background absolute glowing blob */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#bae6fd]/15 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse" />

            <span className="text-[#bae6fd] text-xs font-black uppercase tracking-widest block font-sans">
              Dược Sĩ Số VNU-UMP • Lộ Trình Phát Triển 2026
            </span>
            <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-semibold">
              Trang bị tư duy công nghệ bền vững, kỹ năng cộng tác thông minh, sẵn sàng hành trang bước vào giai đoạn chuyển đổi số toàn diện của ngành y tế nước nhà.
            </p>
            <div className="pt-3 flex justify-center gap-4 flex-wrap sm:flex-nowrap relative z-10">
              <a
                href="#du-an"
                className="bg-white text-[#0284c7] text-xs font-black px-6 py-3 rounded-none uppercase tracking-widest transition-all shadow-md hover:-translate-x-[2px] hover:-translate-y-[2px] border-[2.5px] border-white active:scale-95 font-sans"
                style={{boxShadow: '3px 3px 0px rgba(191,219,254,0.6)'}}
              >
                Khám phá 6 Bài học số
              </a>
              <a
                href="#gioi-thieu"
                className="text-white hover:text-[#bae6fd] text-xs font-black py-3 px-6 rounded-none transition-all border-[2.5px] border-white/60 uppercase tracking-widest font-sans"
              >
                Quay lại đầu trang
              </a>
            </div>
          </div>
        </section>

        {/* 7. Academic Footer */}
        <footer className="bg-[#0284c7] border-t-[2.5px] border-[#0369a1] py-12 px-6 text-center text-white/80 relative z-10">
          <div className="max-w-5xl mx-auto space-y-4">
            <p className="text-sm font-black uppercase tracking-widest text-white font-sans">
              Nguyễn Tùng Dương • Dược Sĩ Số Tương Lai
            </p>
            <p className="text-xs text-[#bae6fd] font-semibold max-w-xl mx-auto font-sans">
              Sinh viên lớp VNU1001_E252023 • Trường Đại học Y Dược, Đại học Quốc gia Hà Nội
            </p>
            <p className="text-xs text-white/60 max-w-2xl mx-auto font-medium">
              VNU Gmail: <a href="https://mail.google.com/mail/?view=cm&fs=1&to=22100220@vnu.edu.vn" target="_blank" rel="noopener noreferrer" className="text-[#bae6fd] font-bold hover:underline">22100220@vnu.edu.vn</a> &nbsp;|&nbsp; Địa chỉ học tập: VNU-UMP, Cầu Giấy, Hà Nội
            </p>
            <div className="pt-6 text-[10px] text-white/40 border-t border-white/10 max-w-xs mx-auto font-bold font-sans">
              © 2026 Nguyễn Tùng Dương. Deep Blue Portfolio Edition.
            </div>
          </div>
        </footer>

        {/* 8. Quick Nav FAB */}
        <button
          type="button"
          onClick={() => setQuickNavOpen(true)}
          className="quick-nav-fab no-print fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0284c7] text-white text-xs font-black uppercase tracking-wide shadow-lg shadow-sky-400/40 border-[2.5px] border-[#0369a1] hover:scale-105 hover:-translate-x-[2px] hover:-translate-y-[2px] active:scale-95 transition-all cursor-pointer"
          aria-label="Mở điều hướng nhanh"
          style={{boxShadow: '4px 4px 0px #0369a1'}}
        >
          <ListTree className="w-4 h-4" />
          <span className="hidden sm:inline">Điều hướng</span>
        </button>

        {linkCopied && (
          <div
            className="no-print fixed bottom-24 right-6 z-50 bg-[#0284c7] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg border-[2.5px] border-[#0369a1]"
            role="status"
          >
            Đã sao chép link bài tập
          </div>
        )}

        <QuickNavDrawer
          open={quickNavOpen}
          onClose={() => setQuickNavOpen(false)}
          navLinks={navLinks}
          currentSection={currentSection}
          portfolioProjects={portfolioProjects}
          activeTab={activeTab}
          viewMode={viewMode}
          stepTexts={(LESSON_STEPS[activeTab] ?? []).map((s) => s.text)}
          onSelectSection={(href) => {
            setMenuOpen(false);
            setQuickNavOpen(false);
            const sectionId = href.replace('#', '');
            handleMainNavClick(sectionId);
            window.location.hash = '';
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
          }}
          onSelectLesson={(idx) => navigateToLesson(idx)}
          onSelectView={(view) => {
            setViewMode(view);
            setDeepLinkStep(null);
            if (view === 'dashboard') setTimeout(() => scrollToDashboardSection(), 80);
          }}
          onJumpToStep={jumpToStep}
          onCopyLessonLink={copyLessonLink}
        />

        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 bg-[#0284c7]/95 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh minh chứng phóng to"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/15 hover:bg-white/25 text-white rounded-xl p-2.5 transition-colors focus:outline-none z-55 cursor-pointer border-2 border-white/20"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div 
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center gap-4 animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Evidence Fullscreen View" 
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border-[2.5px] border-white/20"
              />
              {(() => {
                const currentProj = portfolioProjects[activeTab];
                const imgIndex = currentProj.images ? currentProj.images.indexOf(selectedImage) : -1;
                const desc = (imgIndex !== -1 && currentProj.imageDescriptions) ? currentProj.imageDescriptions[imgIndex] : '';
                return desc ? (
                  <div className="bg-white/15 text-white text-xs sm:text-sm py-2.5 px-5 rounded-xl max-w-2xl text-center backdrop-blur-md shadow-md border border-white/20 font-semibold leading-relaxed">
                    {desc}
                  </div>
                ) : null;
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
