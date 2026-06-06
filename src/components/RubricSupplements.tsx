import type { ReactNode } from 'react';
import { GroupDeliverablesMedia } from './GroupDeliverablesMedia';

/** Nội dung bổ sung đối chiếu checklist VNU1001 — gắn với từng nhiệm vụ */

function SupplementShell({
  title,
  rubricRef,
  children,
  titleClassName,
  rubricRefClassName,
}: {
  title: string;
  rubricRef: string;
  children: ReactNode;
  titleClassName?: string;
  rubricRefClassName?: string;
}) {
  return (
    <div className="mt-4 pt-4 border-t border-dashed border-indigo-200/60 dark:border-indigo-800/40 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h6 className={titleClassName || "text-[10px] font-black text-teal-800 dark:text-teal-400 uppercase tracking-widest font-sans"}>{title}</h6>
        <span className={rubricRefClassName || "text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide"}>{rubricRef}</span>
      </div>
      {children}
    </div>
  );
}

function Task1Supplements() {
  return (
  <>
    <SupplementShell title="Lý do cấu trúc thư mục cho ngành Dược" rubricRef="§2 · Minh chứng sâu">
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-semibold">
        Với hàng trăm slide Dược lý, phác đồ PDF và báo cáo thực hành mỗi học kỳ, phân cấp{' '}
        <code className="text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 px-1 rounded text-[10px]">Chuong[Số]_Chủ đề</code> giúp tránh
        nhầm lẫn liều lượng khi mở nhầm file, rút ngắn thời gian tra cứu trước thi và thực tập lâm sàng, đồng thời
        đồng bộ với quy ước nộp bài <code className="text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/50 px-1 rounded text-[10px]">BT*_Chuong*_NguyenTungDuong</code>{' '}
        của học phần VNU1001.
      </p>
    </SupplementShell>
    <SupplementShell title="Quy tắc đặt tên mở rộng (phiên bản & ngày)" rubricRef="§2 · Quy tắc đặt tên">
      <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 font-semibold list-disc pl-4">
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Báo cáo nộp VNU:</strong>{' '}
          <code className="font-mono text-[10px] text-indigo-600 dark:text-indigo-300">BT[Số]_Chuong[Số]_NguyenTungDuong</code>
        </li>
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Tài liệu lâm sàng / nghiên cứu:</strong>{' '}
          <code className="font-mono text-[10px] text-indigo-600 dark:text-indigo-300">
            YYYY-MM-DD_VNU1001_[Loai]_[NoiDung]_v[So]
          </code>
          <span className="text-slate-500 dark:text-slate-400"> — ví dụ: </span>
          <code className="font-mono text-[10px] dark:text-slate-300">2026-03-15_VNU1001_PhacDo_AS_v2.pdf</code>
        </li>
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Nhóm đám mây:</strong>{' '}
          <code className="font-mono text-[10px] dark:text-slate-300">KichBan_Video_V1.pdf</code>,{' '}
          <code className="font-mono text-[10px] dark:text-slate-300">Slide_Lipid_AI_v3.pptx</code>
        </li>
      </ul>
    </SupplementShell>
  </>
  );
}

function Task2Supplements() {
  return (
  <>
    <SupplementShell title="Nguồn học thuật: PubMed & VNU-LIC" rubricRef="§3 · Nguồn uy tín">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
          <span className="font-black text-indigo-900 dark:text-indigo-300 block mb-1">PubMed / PMC</span>
          Truy vấn MeSH: <em>Artificial Intelligence</em> + <em>Diagnosis</em> — lọc bài Q1, full-text PDF.
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
          <span className="font-black text-indigo-900 dark:text-indigo-300 block mb-1">VNU-LIC</span>
          Tra cứu qua thư viện ĐHQG: tạp chí Nature Medicine, The Lancet có license tổ chức — tránh paywall trái phép.
        </div>
      </div>
    </SupplementShell>
    <SupplementShell title="Toán tử tìm kiếm (≥4)" rubricRef="§3 · Toán tử nâng cao">
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60">
        <table className="w-full text-left text-[11px] font-sans">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
              <th className="p-2.5">Toán tử</th>
              <th className="p-2.5">Ví dụ áp dụng</th>
              <th className="p-2.5">Mục đích</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-slate-600 dark:text-slate-300 font-semibold">
            <tr>
              <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-400">&quot;…&quot;</td>
              <td className="p-2.5">&quot;medical imaging&quot;</td>
              <td className="p-2.5">Cụm từ chính xác</td>
            </tr>
            <tr>
              <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-400">AND / OR</td>
              <td className="p-2.5">(AI OR &quot;machine learning&quot;) AND diagnosis</td>
              <td className="p-2.5">Boolean logic</td>
            </tr>
            <tr>
              <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-400">site:</td>
              <td className="p-2.5">site:who.int digital health</td>
              <td className="p-2.5">Giới hạn tổ chức y tế</td>
            </tr>
            <tr>
              <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-400">filetype:pdf</td>
              <td className="p-2.5">filetype:pdf EULAR ankylosing spondylitis</td>
              <td className="p-2.5">Chỉ tài liệu PDF</td>
            </tr>
            <tr>
              <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-400">- (trừ)</td>
              <td className="p-2.5">AI diagnosis -veterinary</td>
              <td className="p-2.5">Loại nhiễu / tin giả</td>
            </tr>
          </tbody>
        </table>
      </div>
    </SupplementShell>
    <SupplementShell title="Phân tích CRAAP — 1 bài Dược khoa" rubricRef="§3 · CRAAP">
      <div className="overflow-x-auto rounded-xl border border-emerald-100 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-950/20">
        <table className="w-full text-left text-[11px] font-sans">
          <thead>
            <tr className="bg-emerald-100/50 dark:bg-emerald-900/30 text-emerald-950 dark:text-emerald-300 font-bold">
              <th className="p-2.5">Tiêu chí</th>
              <th className="p-2.5">Nature Medicine — Esteva et al. (2017)</th>
            </tr>
          </thead>
          <tbody className="text-slate-700 dark:text-slate-300 font-semibold divide-y divide-emerald-100/50 dark:divide-emerald-900/30">
            <tr><td className="p-2.5 font-bold">Currency</td><td className="p-2.5">Còn giá trị tham chiếu; bổ sung guideline 2022–2024 khi áp dụng lâm sàng.</td></tr>
            <tr><td className="p-2.5 font-bold">Relevance</td><td className="p-2.5">Trực tiếp: AI chẩn đoán hình ảnh da — liên quan dược lâm sàng số.</td></tr>
            <tr><td className="p-2.5 font-bold">Authority</td><td className="p-2.5">Springer Nature, peer-review, &gt;10.000 trích dẫn.</td></tr>
            <tr><td className="p-2.5 font-bold">Accuracy</td><td className="p-2.5">Phương pháp CNN có số liệu; đối chiếu với WHO Digital Health.</td></tr>
            <tr><td className="p-2.5 font-bold">Purpose</td><td className="p-2.5">Mục đích khoa học, không quảng cáo thương mại.</td></tr>
          </tbody>
        </table>
      </div>
    </SupplementShell>
  </>
  );
}

function Task3Supplements() {
  return (
  <>
    <SupplementShell title="Chain-of-Thought — Ca lâm sàng Dược" rubricRef="§4 · CoT lâm sàng">
      <div className="bg-white dark:bg-slate-800/60 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50 space-y-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <p className="italic text-indigo-900/90 dark:text-indigo-300 border-l-2 border-indigo-400 pl-3">
          Prompt: &quot;Bệnh nhân nữ 38 tuổi, AS, đang dùng NSAID. Hãy suy luận từng bước (CoT): (1) đánh giá hoạt
          động bệnh, (2) chỉ định sinh học theo EULAR 2022, (3) an toàn mang thai — trích dẫn nguồn.&quot;
        </p>
        <p className="text-justify leading-relaxed">
          AI liệt kê theo bước; sinh viên Dược <strong className="text-slate-800 dark:text-slate-100">bắt buộc đối chiếu</strong> QĐ
          361/BYT và Dược thư trước khi ghi nhận kết luận — minh chứng Human-in-the-loop (Bài 6).
        </p>
      </div>
    </SupplementShell>
    <SupplementShell title="So sánh ChatGPT vs Perplexity (y khoa)" rubricRef="§4 · So sánh cơ chế">
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60">
        <table className="w-full text-left text-[11px] font-sans">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/60 font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
              <th className="p-2.5">Tiêu chí</th>
              <th className="p-2.5">ChatGPT</th>
              <th className="p-2.5">Perplexity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-slate-600 dark:text-slate-300 font-semibold">
            <tr><td className="p-2.5">Trích dẫn</td><td className="p-2.5">Không ổn định; dễ thiếu PMID</td><td className="p-2.5">Gắn link nguồn, hỗ trợ CoT tra cứu</td></tr>
            <tr><td className="p-2.5">Ảo giác</td><td className="p-2.5">Cao nếu prompt mơ hồ</td><td className="p-2.5">Thấp hơn khi có bước đối soát</td></tr>
            <tr><td className="p-2.5">Tác vụ phù hợp</td><td className="p-2.5">Soạn giáo trình, CLEAR/CRAC (Bài 3)</td><td className="p-2.5">Phác đồ, guideline (Bài 6)</td></tr>
          </tbody>
        </table>
      </div>
    </SupplementShell>
  </>
  );
}

function Task4Supplements() {
  return (
  <>
    <SupplementShell title="Netiquette & xử lý xung đột nhóm" rubricRef="§5 · Văn hóa số">
      <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 font-semibold list-disc pl-4 leading-relaxed">
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Netiquette:</strong> Trả lời comment trong 24h; ghi rõ @tên thành viên;
          họp Zoom bật camera khi thảo luận phác đồ; không chỉnh sửa trực tiếp khi đang dùng Suggesting Mode.
        </li>
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Xung đột nội dung:</strong> Khi hai ý kiến lâm sàng khác nhau trên Google
          Docs — trưởng nhóm tổ chức vote ngắn trên Trello, lưu Version History và chốt theo guideline Bộ Y tế /
          tài liệu Q1.
        </li>
        <li>
          <strong className="text-slate-800 dark:text-slate-100">Minh chứng:</strong> Ảnh bước 7–8 (Suggesting, Version History) trong quy
          trình chi tiết Bài 4.
        </li>
      </ul>
    </SupplementShell>
    <SupplementShell
      title="VIDEO – SẢN PHẨM HOÀN THIỆN"
      rubricRef="§1 - ĐA PHƯƠNG TIỆN"
      titleClassName="text-[11px] font-black text-[#a24316] dark:text-amber-500 uppercase tracking-wider font-sans"
      rubricRefClassName="text-[10px] font-bold text-[#0284c7] dark:text-sky-400 uppercase tracking-wide"
    >
      <GroupDeliverablesMedia variant="compact" />
    </SupplementShell>
  </>
  );
}

function Task5Supplements() {
  const steps = [
    { n: 1, label: 'Ý tưởng & khán giả', kpi: 'Chủ đề Sống xanh + SV Dược' },
    { n: 2, label: 'Nghiên cứu số liệu', kpi: '≥3 nguồn (Gemini blog, WHO, VN e-waste)' },
    { n: 3, label: 'Soạn thảo AI + hiệu đính', kpi: 'Blog ~1000 từ, 0 lỗi fact-check' },
    { n: 4, label: 'Thiết kế hình ảnh', kpi: 'Nano Banana + Canva palette xanh-trắng' },
    { n: 5, label: 'Infographic & CTA', kpi: '≥2 địa chỉ thu gom e-waste' },
    { n: 6, label: 'Đo lường', kpi: 'Lượt xem/chia sẻ lớp; phản hồi checklist rubric' },
  ];
  return (
    <SupplementShell title="Quy trình sáng tạo 6 bước & KPI" rubricRef="§6 · Quy trình 6 bước">
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60">
        <table className="w-full text-left text-[11px] font-sans">
          <thead>
            <tr className="bg-indigo-50 dark:bg-indigo-950/50 text-indigo-950 dark:text-indigo-300 font-bold border-b border-indigo-100 dark:border-indigo-900/40">
              <th className="p-2.5 w-8">#</th>
              <th className="p-2.5">Bước</th>
              <th className="p-2.5">KPI / Minh chứng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50 text-slate-600 dark:text-slate-300 font-semibold">
            {steps.map((s) => (
              <tr key={s.n}>
                <td className="p-2.5 font-black text-indigo-600 dark:text-indigo-400">{s.n}</td>
                <td className="p-2.5">{s.label}</td>
                <td className="p-2.5">{s.kpi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-slate-500 dark:text-slate-400 italic font-semibold">
        AI hỗ trợ dàn ý/ảnh; sinh viên biên tập sâu nội dung Dược–môi trường và kiểm chứng số liệu carbon (bước 2–3
        trong quy trình chi tiết).
      </p>
    </SupplementShell>
  );
}

function Task6Supplements() {
  return (
  <>
    <SupplementShell title="Nghị định 13/2023/NĐ-CP & dữ liệu bệnh nhân" rubricRef="§7 · Giải pháp đạo đức">
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-semibold">
        Khi tra cứu ca AS bằng AI, <strong className="text-slate-800 dark:text-slate-100">không nhập</strong> họ tên, CCCD, ảnh lesion
        hay mã bệnh án lên mô hình công cộng. Tuân thủ{' '}
        <strong className="text-slate-800 dark:text-slate-100">Nghị định 13/2023/NĐ-CP</strong> về bảo vệ dữ liệu cá nhân: chỉ dùng
        dữ liệu đã ẩn danh hóa; lưu trữ tài liệu nhóm trên Drive có 2FA; xóa log chat sau khi hoàn thành bài tập.
      </p>
    </SupplementShell>
    <SupplementShell title="Hỗ trợ vs Gian lận (đào tạo Dược)" rubricRef="§7 · Tư duy phản biện">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 text-emerald-950 dark:text-emerald-300">
          <span className="font-black block mb-1 uppercase text-[10px] tracking-wide">Hỗ trợ ✓</span>
          Gợi ý cấu trúc báo cáo; tóm tắt guideline kèm trích dẫn; kiểm tra chính tả; tạo infographic sau khi đã có
          số liệu do sinh viên xác minh.
        </div>
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 text-rose-950 dark:text-rose-300">
          <span className="font-black block mb-1 uppercase text-[10px] tracking-wide">Gian lận ✗</span>
          Nộp nguyên văn phác đồ AI không đối chiếu Dược thư; che giấu việc dùng AI; copy bài bạn; đưa thông tin
          bệnh nhân thật lên chatbot.
        </div>
      </div>
    </SupplementShell>
  </>
  );
}

export function LessonRubricSupplements({ tabIndex }: { tabIndex: number }) {
  switch (tabIndex) {
    case 0:
      return <Task1Supplements />;
    case 1:
      return <Task2Supplements />;
    case 2:
      return <Task3Supplements />;
    case 3:
      return <Task4Supplements />;
    case 4:
      return <Task5Supplements />;
    case 5:
      return <Task6Supplements />;
    default:
      return null;
  }
}

export function SummaryRubricSupplement() {
  return (
    <div className="mt-8 space-y-4 relative z-10">
      <div className="glass-panel rounded-2xl p-6 border border-indigo-100/40 dark:border-indigo-900/30 space-y-3">
        <h4 className="text-xs font-black text-indigo-900 dark:text-indigo-300 uppercase tracking-widest font-sans">
          Đối chiếu Rubric §8 — Chiều sâu &amp; thực tập bệnh viện
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-medium">
          Tôi chuyển từ <strong className="text-slate-800 dark:text-slate-100">người dùng AI thụ động</strong> (copy-paste câu trả lời)
          sang <strong className="text-slate-800 dark:text-slate-100">người giám sát chiến lược</strong>: thiết kế prompt CLEAR/CoT, chọn
          Perplexity cho phác đồ và Gemini cho sư phạm, luôn kiểm chứng bằng Dược thư và QĐ 361/BYT trước khi ghi nhận
          kết luận lâm sàng.
        </p>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify font-medium">
          <strong className="text-slate-800 dark:text-slate-100">Kế hoạch thực tập bệnh viện (2026–2027):</strong> (1) Chuẩn hóa thư mục
          ca bệnh theo <code className="text-[10px] text-indigo-600 dark:text-indigo-400">YYYY-MM-DD_Khoa_CaBenh_v1</code>; (2) Tra cứu
          tương tác thuốc trên PubMed/VNU-LIC, không tin một nguồn AI; (3) Soạn phiếu tư vấn thuốc bằng template có
          trích dẫn Zotero; (4) Báo cáo sự cố ảo giác AI cho preceptor nếu phát hiện liều/lời khuyên sai.
        </p>
      </div>
    </div>
  );
}
