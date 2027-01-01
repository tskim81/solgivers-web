const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby5hasrPccVVuaGdoHwAJ5Z4lkDaE3JtwkrW821evd9KPhCMey0IBXy7ikm3d8EijwruA/exec";

const I18N = {
  ko: {
    brand_sub: "솔루션을 주는 사람들",
    nav_business: "사업 영역",
    nav_solutions: "솔루션",
    nav_history: "연혁·실적",
    nav_location: "오시는 길",
    nav_contact: "문의하기",
    hero_eyebrow: "00 / AI & AUTOMATION STUDIO · SOLGIVERS",
    hero_title_1: "솔루션을 주는 사람들,",
    hero_title_2: "주식회사 솔기버즈",
    hero_desc:
      "주식회사 솔기버즈는 AI 프로그램과 SNS·업무·이커머스 자동화 솔루션을 중심으로 비즈니스의 생산성을 혁신합니다. 국세청 등 공공 SI·빅데이터 운영과 보안 SW 역량을 바탕으로 신뢰할 수 있는 소프트웨어를 만듭니다.",
    hero_cta_1: "프로젝트 문의하기",
    hero_cta_2: "핵심 솔루션 보기",
    hm_1_v: "AI & Automation",
    hm_1_k: "AI 프로그램 · SNS/업무 자동화",
    hm_2_v: "SI · Big Data",
    hm_2_k: "국세청 국세통계·빅데이터 운영",
    hm_3_v: "Privacy SW",
    hm_3_k: "가명정보 결합키·공공 보안",
    biz_kicker: "01 / CORE CAPABILITIES",
    biz_title: "AI 자동화부터 엔터프라이즈까지, 4대 핵심 사업 영역",
    biz_desc: "실제 비즈니스 성과를 만드는 AI 프로그램과 SNS·업무 자동화를 최우선으로, 검증된 공공 SI·빅데이터·보안 기술력을 함께 제공합니다.",
    b1_title: "AI 프로그램 및 SNS·비즈니스 자동화",
    b1_desc: "생성형 AI 에이전트, 유튜브·인스타그램·쓰레드 등 SNS 콘텐츠 및 채널 운영 자동화, 이커머스·세무·문서 OCR 자동화 파이프라인을 개발합니다.",
    b2_title: "공공·엔터프라이즈 SI 및 시스템 운영",
    b2_desc: "국세청 국세통계·빅데이터, 국가정보자원관리원 등 대규모 공공기관 및 기업 핵심 업무 시스템의 안정적 운영과 유지관리를 수행합니다.",
    b3_title: "DB 아키텍처 설계 및 통계·빅데이터",
    b3_desc: "대용량 데이터베이스 성능 진단, SQL 튜닝, 통계·빅데이터 처리 플랫폼 구축 및 클라우드 마이그레이션을 지원합니다.",
    b4_title: "가명정보 결합키 솔루션 및 공공 보안 SW",
    b4_desc: "개인정보보호법 기준에 맞춘 안전한 결합키 생성·암호화, 일련번호 매핑 및 데이터전문기관·결합키관리기관 연계 결합 인프라를 구축합니다.",
    sol_kicker: "02 / SOLUTIONS & ARCHITECTURE",
    sol_title: "AI 자동화부터 데이터 보안까지, 솔기버즈 핵심 솔루션",
    sol_desc: "반복 업무와 콘텐츠 운영을 혁신하는 AI 자동화 프로그램, 대용량 DB·빅데이터 운영, 안전한 가명정보 결합키 솔루션을 직접 설계합니다.",
    sol1_title: "AI 프로그램 & SNS·업무 자동화",
    sol1_desc: "멀티 에이전트 기반 SNS(유튜브·인스타·쓰레드) 콘텐츠 제작·배포 자동화, 이커머스·문서 OCR·메신저 연동 원격 비서 등 실전 AI 자동화 SW를 구축합니다.",
    sol2_title: "DB Performance & 공공 빅데이터",
    sol2_desc: "대용량 트랜잭션 환경의 슬로우 쿼리 탐지, 실행계획 분석, 정부 통계·빅데이터 시스템 구축 및 상시 운영 기술지원을 제공합니다.",
    sol3_title: "SolGivers 결합키 솔루션",
    sol3_desc: "이종 기관 간 안전한 가명정보 결합을 위해 표준 알고리즘 기반 결합키 생성·암호화, Salt 관리, 결합키관리기관 전송까지 원스톱으로 지원합니다.",
    hist_kicker: "HISTORY & TRACK RECORD",
    hist_title: "회사 연혁 및 주요 실적",
    hist_desc: "2023년 설립 이래 국세청 핵심 시스템 운영과 자체 솔루션 개발로 지속적인 성장을 이어가고 있습니다.",
    team_kicker: "LEADERSHIP",
    team_title: "경영진",
    loc_kicker: "LOCATION & CONTACT",
    loc_title: "오시는 길 및 프로젝트 문의",
    loc_desc: "새로운 프로젝트나 협업 기회에 대해 언제든지 편하게 연락해 주세요. 24시간 이내 빠르게 회신드립니다.",
    copy_btn: "이메일 복사",
    submit_btn: "함께 일해요 (문의 전송)",
    copied_toast: "이메일 주소(tskim81@sgivers.com)가 복사되었습니다.",
    sent_toast: "문의가 정상적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다!",
    err_toast: "모든 항목을 입력해 주세요."
  },
  en: {
    brand_sub: "People Who Deliver Solutions",
    nav_business: "Business",
    nav_solutions: "Solutions",
    nav_history: "History",
    nav_location: "Location",
    nav_contact: "Contact",
    hero_eyebrow: "00 / AI & AUTOMATION STUDIO · SOLGIVERS",
    hero_title_1: "People Who Deliver Solutions,",
    hero_title_2: "SOLGIVERS Co., Ltd.",
    hero_desc:
      "SOLGIVERS builds practical AI programs and end-to-end SNS, workflow, and e-commerce automation—backed by our proven track record in national public SI, big data, and privacy security software.",
    hero_cta_1: "Contact Us",
    hero_cta_2: "Explore Solutions",
    hm_1_v: "AI & Automation",
    hm_1_k: "AI Programs & SNS Automation",
    hm_2_v: "SI · Big Data",
    hm_2_k: "National Tax & Public Core Ops",
    hm_3_v: "Privacy SW",
    hm_3_k: "Linkage Key & Public Security",
    biz_kicker: "01 / CORE CAPABILITIES",
    biz_title: "From AI Automation to Enterprise Systems",
    biz_desc: "Leading with high-impact AI programs and SNS/business automation, grounded in enterprise-grade SI, database, and data privacy engineering.",
    b1_title: "AI Programs & SNS / Business Automation",
    b1_desc: "Generative AI agents, automated YouTube/Instagram/Threads content pipelines, e-commerce operations, and document OCR workflows.",
    b2_title: "Public & Enterprise SI / Operations",
    b2_desc: "Reliable operation and maintenance of large-scale national tax statistics, big data, and core public/enterprise systems.",
    b3_title: "DB Architecture & Big Data Engineering",
    b3_desc: "Large-scale database bottleneck diagnostics, SQL tuning, statistical big data platforms, and cloud migration.",
    b4_title: "Data Linkage Key & Public Security SW",
    b4_desc: "Privacy-compliant linkage key generation, encryption, serial mapping, and secure integration with data linkage agencies.",
    sol_kicker: "02 / SOLUTIONS & ARCHITECTURE",
    sol_title: "From AI Automation to Data Security",
    sol_desc: "In-house software spanning AI & SNS automation, high-volume DB/big data operations, and privacy-preserving data linkage.",
    sol1_title: "AI Programs & SNS / Ops Automation",
    sol1_desc: "Multi-agent SNS publishing automation, e-commerce pipelines, document OCR, and messenger-linked AI assistants.",
    sol2_title: "DB Performance & Public Big Data",
    sol2_desc: "Slow query detection, execution plan optimization, and continuous operations for national statistics and big data platforms.",
    sol3_title: "SolGivers Linkage Key Solution",
    sol3_desc: "End-to-end security solution supporting standard-compliant linkage key generation, salt management, and cross-organization data linkage.",
    hist_kicker: "HISTORY & TRACK RECORD",
    hist_title: "Company History & Track Record",
    hist_desc: "Growing steadily since September 2023 through national tax system operations and proprietary software R&D.",
    team_kicker: "LEADERSHIP",
    team_title: "Leadership",
    loc_kicker: "LOCATION & CONTACT",
    loc_title: "Location & Project Inquiries",
    loc_desc: "Reach out anytime for new projects or technical partnerships. We respond promptly within 24 hours.",
    copy_btn: "Copy Email",
    submit_btn: "Send Inquiry",
    copied_toast: "Copied tskim81@sgivers.com to clipboard.",
    sent_toast: "Your inquiry has been sent. We will reply shortly!",
    err_toast: "Please fill in all required fields."
  }
};

let currentLang = "ko";

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "ko" ? "EN" : "KR";
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  // Finalized Theme: Anthropic x Apple Warm Ivory + Deep Indigo Accent
  document.documentElement.setAttribute("data-theme", "anthropic-apple");
  document.documentElement.setAttribute("data-accent", "indigo");

  // Mouse spotlight tracking on bento cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang === "ko" ? "en" : "ko");
    });
  }

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "tskim81@sgivers.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(I18N[currentLang].copied_toast);
    });
  }

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("cfName").value.trim();
      const email = document.getElementById("cfEmail").value.trim();
      const message = document.getElementById("cfMessage").value.trim();
      if (!name || !email || !message) {
        showToast(I18N[currentLang].err_toast);
        return;
      }
      const btn = document.getElementById("cfSubmit");
      btn.disabled = true;
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 이름: name, 이메일: email, 문의내용: message }),
        });
        showToast(I18N[currentLang].sent_toast);
        form.reset();
      } catch {
        showToast("전송 중 오류가 발생했습니다. 이메일(tskim81@sgivers.com)로 직접 연락해 주세요.");
      } finally {
        btn.disabled = false;
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
