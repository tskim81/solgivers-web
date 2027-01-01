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
    hero_eyebrow: "IT SOLUTION & AI INFRASTRUCTURE · SOLGIVERS",
    hero_title_1: "솔루션을 주는 사람들,",
    hero_title_2: "주식회사 솔기버즈",
    hero_desc:
      "국세청·국가정보자원관리원 등 대규모 공공 SI·통계·빅데이터 운영부터 가명정보 결합키 솔루션, AI 자동화 및 엔터프라이즈 SW까지 고객의 눈높이에 맞춘 최적의 IT 솔루션을 제공합니다.",
    hero_cta_1: "프로젝트 문의하기",
    hero_cta_2: "사업 영역 살펴보기",
    trust_1_k: "B2G · B2B 전문",
    trust_1_v: "국세청·공공 핵심시스템 운영",
    trust_2_k: "결합키 · 보안 SW",
    trust_2_v: "가명정보 안전 결합 인프라",
    trust_3_k: "AI · 자동화 SW",
    trust_3_v: "맞춤형 에이전트·웹 개발",
    hud_label: "SOLGIVERS 3D CORE · INTERACTIVE",
    hud_status: "LIVE WEBGL",
    hud_1_v: "2023.09",
    hud_1_k: "㈜솔기버즈 설립",
    hud_2_v: "B2G · B2B",
    hud_2_k: "공공·기업 맞춤 수행",
    hud_3_v: "AI + Security",
    hud_3_k: "결합키·AI 솔루션",
    biz_kicker: "CORE BUSINESS",
    biz_title: "현장에서 검증된 4대 핵심 사업 영역",
    biz_desc: "안정성이 최우선인 공공·금융급 인프라 운영 역량 위에 가명정보 결합키 보안과 AI 엔지니어링을 결합합니다.",
    b1_title: "공공·엔터프라이즈 SI 및 시스템 운영",
    b1_desc: "국세청 국세통계·빅데이터, 국가정보자원관리원 등 대규모 공공기관 및 기업 핵심 업무 시스템의 안정적 운영과 유지관리를 수행합니다.",
    b2_title: "DB 아키텍처 설계 및 통계·빅데이터",
    b2_desc: "대용량 데이터베이스 성능 진단, SQL 튜닝, 통계·빅데이터 처리 플랫폼 구축 및 무중단 마이그레이션을 지원합니다.",
    b3_title: "AI 에이전트 · 웹 & 업무 자동화 SW",
    b3_desc: "AI 모델 통합, 문서 OCR, 이커머스 자동화, React/Next.js 기반 모던 웹 애플리케이션 및 반복 업무 자동화 솔루션을 개발합니다.",
    b4_title: "가명정보 결합키 솔루션 및 공공 보안 SW",
    b4_desc: "개인정보보호법 기준에 맞춘 안전한 결합키 생성·암호화, 일련번호 매핑 및 데이터전문기관·결합키관리기관 연계 결합 인프라를 구축합니다.",
    sol_kicker: "FEATURED SOLUTIONS & SERVICES",
    sol_title: "솔기버즈 핵심 솔루션 및 제공 서비스",
    sol_desc: "웹 개발, 자동화, 보안 SW부터 클라우드·제조 계측 제어까지 폭넓은 기술 스택으로 해결합니다.",
    sol1_title: "Solgivers 결합키 솔루션",
    sol1_desc: "이종 기관 간 안전한 가명정보 결합을 위해 표준 알고리즘 기반 결합키 생성·암호화, Salt 관리, 결합키관리기관 전송까지 원스톱으로 지원하는 보안 솔루션입니다.",
    sol2_title: "DB Performance & 빅데이터 운영",
    sol2_desc: "대용량 트랜잭션 환경의 슬로우 쿼리 탐지, 실행계획 분석, 정부 통계·빅데이터 시스템 구축 및 상시 운영 기술지원을 제공합니다.",
    sol3_title: "Enterprise AI & 자동화 SW",
    sol3_desc: "AI 투자·이커머스 자동화, 문서 판독, 메신저·브라우저 연동형 AI 비서 및 기업 맞춤형 웹/백엔드 시스템을 개발합니다.",
    hist_kicker: "HISTORY & TRACK RECORD",
    hist_title: "회사 연혁 및 주요 프로젝트 실적",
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
    hero_eyebrow: "IT SOLUTION & AI INFRASTRUCTURE · SOLGIVERS",
    hero_title_1: "People Who Deliver Solutions,",
    hero_title_2: "SOLGIVERS Co., Ltd.",
    hero_desc:
      "From mission-critical public SI, tax statistics & big data operations to pseudonymized data linkage key solutions, AI automation, and enterprise software.",
    hero_cta_1: "Contact Us",
    hero_cta_2: "Explore Business",
    trust_1_k: "B2G · B2B Specialist",
    trust_1_v: "National Tax & Public Core Ops",
    trust_2_k: "Linkage Key · Security",
    trust_2_v: "Pseudonymized Data Linkage",
    trust_3_k: "AI · Automation SW",
    trust_3_v: "Custom Agents & Web Apps",
    hud_label: "SOLGIVERS 3D CORE · INTERACTIVE",
    hud_status: "LIVE WEBGL",
    hud_1_v: "Est. 2023.09",
    hud_1_k: "SOLGIVERS Co., Ltd.",
    hud_2_v: "B2G · B2B",
    hud_2_k: "Public & Enterprise Track",
    hud_3_v: "AI + Security",
    hud_3_k: "Linkage Key & AI Suite",
    biz_kicker: "CORE BUSINESS",
    biz_title: "Four Field-Proven Engineering Pillars",
    biz_desc: "Combining public-grade infrastructure stability with data linkage key security and modern AI engineering.",
    b1_title: "Public & Enterprise SI / Operations",
    b1_desc: "Reliable operation and maintenance of large-scale national tax statistics, big data, and core public/enterprise systems.",
    b2_title: "DB Architecture & Big Data Engineering",
    b2_desc: "Large-scale database bottleneck diagnostics, SQL tuning, statistical big data platforms, and zero-downtime migration.",
    b3_title: "AI Agents, Web & Automation Software",
    b3_desc: "Custom AI integration, document OCR, e-commerce automation, modern React/Next.js web apps, and enterprise workflow tools.",
    b4_title: "Data Linkage Key & Public Security SW",
    b4_desc: "Privacy-compliant linkage key generation, encryption, serial mapping, and secure integration with data linkage agencies.",
    sol_kicker: "FEATURED SOLUTIONS & SERVICES",
    sol_title: "In-House Solutions & Service Lineup",
    sol_desc: "Comprehensive engineering spanning web, automation, security SW, cloud infrastructure, and industrial control.",
    sol1_title: "Solgivers Linkage Key Solution",
    sol1_desc: "End-to-end security solution supporting standard-compliant linkage key generation, salt management, and cross-organization data linkage.",
    sol2_title: "DB Performance & Big Data Ops",
    sol2_desc: "Slow query detection, execution plan optimization, and continuous operations for national statistics and big data platforms.",
    sol3_title: "Enterprise AI & Automation SW",
    sol3_desc: "AI investment/e-commerce automation, document intelligence, and custom full-stack web & backend engineering.",
    hist_kicker: "HISTORY & TRACK RECORD",
    hist_title: "Company History & Major Projects",
    hist_desc: "Growing steadily since September 2023 through national tax system operations and proprietary software R&D.",
    team_kicker: "LEADERSHIP",
    team_title: "Leadership Team",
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

  // Original Google Apps Script Contact Form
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

  // Scroll reveal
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
