/* ================================
   M&M Studio — interactions
   - bilingual toggle (ZH / EN)
   - mobile menu
   - scroll reveal
   - footer year
   ================================ */

(function () {
  "use strict";

  /* ---------- Translations ---------- */
  const i18n = {
    zh: {
      "nav.about": "关于我们",
      "nav.team": "核心团队",
      "nav.services": "服务内容",
      "nav.process": "申请流程",
      "nav.why": "我们的优势",
      "nav.results": "录取战绩",
      "nav.contact": "联系我们",

      "hero.eyebrow": "美 本 申 请 规 划",
      "hero.title_line1": "陪你走对的路，",
      "hero.title_line2": "找到属于自己的方向。",
      "hero.sub": "M&M Studio · 一对一深度陪伴的美本申请规划工作室。由 Melissa 与 Miranda 联合创办，从规划到 offer，全程亲自带。",
      "hero.cta_primary": "了解服务",
      "hero.cta_secondary": "预约咨询",
      "hero.stat1": "一对一规划",
      "hero.stat2": "年申请经验",
      "hero.stat3": "藤校与名校录取",

      "about.eyebrow": "关 于 我 们",
      "about.title": "我们是谁",
      "about.p1": "M&M Studio 是一家专注美国本科申请的精品规划工作室。我们相信每个孩子的成长节奏不同，不能用同一套模板去套；好的申请规划，是把孩子的特质放在中心，再围绕它去构建学术、活动与文书的故事线。",
      "about.p2": "我们不追求接很多学生，也不靠流水线作业。每一届只服务有限的家庭，让 Melissa 和 Miranda 能真正深入了解每个孩子，从高一到递交申请，全程陪着走。",
      "about.p3": "我们更愿意被看作是孩子在申请路上的“长期导师”，而不仅仅是一个中介。坦诚、专业、不焦虑——这是我们做事的底色。",

      "founders.eyebrow": "核 心 团 队",
      "founders.title": "Melissa & Miranda",
      "founders.lede": "Melissa 与 Miranda 是 M&M Studio 的联合创始人，也是每一位学生的主导师。",
      "founders.m.role": "联合创始人 · 首席规划师",
      "founders.m.edu": "教育背景：顶尖院校硕士 · 理工科背景",
      "founders.m.exp": "深耕美本申请规划多年，主导多届 Top 30 录取案例",
      "founders.m.focus": "擅长方向：STEM 申请、学术规划、长期成长路径设计",
      "founders.m.bio": "Melissa 把“理性的规划”和“温度的陪伴”放在同等重要的位置。她相信申请不是一场短跑，而是一场需要节奏感的长跑——她负责帮孩子找节奏。",
      "founders.mi.role": "联合创始人 · 文书与活动导师",
      "founders.mi.edu": "教育背景：海外顶尖工程院校硕士",
      "founders.mi.exp": "长期负责文书打磨与个性化活动设计，熟悉招生官视角",
      "founders.mi.focus": "擅长方向：人文与跨学科申请、文书叙事、面试辅导",
      "founders.mi.bio": "Miranda 喜欢和学生聊天——聊家、聊困惑、聊那些“看起来不重要的事”。她相信最打动招生官的文书，往往不在那些“显眼”的成就里，而在孩子真实的样子里。",

      "services.eyebrow": "服 务 内 容",
      "services.title": "我们做什么",
      "services.lede": "从高一规划到 offer 拿到手，每一步我们都在你身边。",
      "services.s1.title": "长期规划",
      "services.s1.desc": "从 9-10 年级起步，根据孩子的兴趣与学术能力定制三到四年规划，覆盖选课、标化、活动、竞赛与学术项目。",
      "services.s2.title": "选校策略",
      "services.s2.desc": "不只看排名，更看“匹配”。从地理位置、学术氛围、文化、毕业去向多维度帮你列出真正适合的学校名单。",
      "services.s3.title": "活动与项目",
      "services.s3.desc": "不堆砌活动，而是围绕孩子的“主线”，设计能讲出故事的课外活动、科研项目和社区实践。",
      "services.s4.title": "文书指导",
      "services.s4.desc": "主文书 + 各校补充文书的全流程打磨，反复对话、反复修改，让文字真正像孩子本人。",
      "services.s5.title": "面试辅导",
      "services.s5.desc": "从模拟问答到表达节奏，让孩子在面试前建立自信，知道怎么表达自己最真实的一面。",
      "services.s6.title": "递交与后续",
      "services.s6.desc": "从 ED/EA/RD 时间线到 portal 跟踪、waitlist 处理、签证和入学准备，陪你走完最后一公里。",

      "process.eyebrow": "申 请 流 程",
      "process.title": "我们的工作方式",
      "process.lede": "我们把一个看似复杂的申请，拆成清晰的几步——你会一直知道下一步要做什么。",
      "process.p1.title": "深入了解",
      "process.p1.desc": "第一次见面不谈“申请技巧”，先认识孩子本人——兴趣、性格、家庭背景、长短期目标。",
      "process.p2.title": "规划诊断",
      "process.p2.desc": "基于学术、活动、标化的现状，给出未来一到三年的清晰路径与时间线。",
      "process.p3.title": "能力建设",
      "process.p3.desc": "同步推进 GPA、标化、活动与项目；每月一次复盘会议，灵活调整。",
      "process.p4.title": "选校与文书",
      "process.p4.desc": "高二暑假开始定位选校与文书主题。一篇文书改十几稿是常态，我们陪着改。",
      "process.p5.title": "递交与跟进",
      "process.p5.desc": "ED/EA/RD 节奏管理，面试辅导，portal 跟踪，waitlist 与转学策略一并兜底。",
      "process.p6.title": "入学过渡",
      "process.p6.desc": "拿到 offer 不是终点。我们会陪你完成签证、选课、宿舍、心理过渡这些“最后一公里”的事。",

      "why.eyebrow": "我 们 的 优 势",
      "why.title": "为什么选择 M&M Studio",
      "why.w1.title": "不流水线",
      "why.w1.desc": "每届只接有限名额，Melissa 与 Miranda 亲自带每一位学生，不层层转包。",
      "why.w2.title": "真诚不忽悠",
      "why.w2.desc": "我们不卖焦虑，也不给虚假承诺。该说实话的时候说实话，包括那些家长不想听的话。",
      "why.w3.title": "长期陪伴",
      "why.w3.desc": "不是签合同那一刻才开始，也不是递交申请那一刻就结束——我们想做孩子真正的成长伙伴。",
      "why.w4.title": "招生官视角",
      "why.w4.desc": "熟悉 Top 30 综合大学与顶尖文理学院的录取逻辑，知道招生官真正在意什么。",
      "why.w5.title": "学术深度",
      "why.w5.desc": "理工与人文双线团队，能帮孩子做真正“有内容”的科研、写作或跨学科项目。",
      "why.w6.title": "透明可追踪",
      "why.w6.desc": "每一阶段的进度、问题、调整都看得到，家长也能安心了解整个过程。",

      "results.eyebrow": "录 取 战 绩",
      "results.title": "学生录取学校",
      "results.lede": "过去几届，我们陪伴的学生走进了这些校园。",
      "results.cat1": "综合大学",
      "results.cat2": "文理学院",
      "results.note": "* 以上为部分录取学校列表，不代表全部案例。每个孩子的故事都不一样——欢迎一对一聊。",

      "contact.eyebrow": "联 系 我 们",
      "contact.title": "开始你的申请规划",
      "contact.lede": "欢迎联系我们，我们会安排一次免费的初次咨询。",
      "contact.wechat": "微信",
      "contact.location": "地点",
      "contact.location_value": "北京 · 波士顿",

      "footer.tag": "陪你走对的路，找到属于自己的方向。"
    },

    en: {
      "nav.about": "About",
      "nav.team": "Team",
      "nav.services": "Services",
      "nav.process": "Process",
      "nav.why": "Why Us",
      "nav.results": "Results",
      "nav.contact": "Contact",

      "hero.eyebrow": "U.S. UNDERGRADUATE ADMISSIONS",
      "hero.title_line1": "On the right path,",
      "hero.title_line2": "with the right guidance.",
      "hero.sub": "M&M Studio — a boutique mentorship for U.S. undergraduate admissions. Founded by Melissa and Miranda, with hands-on guidance from first conversation to enrollment.",
      "hero.cta_primary": "Our Services",
      "hero.cta_secondary": "Get in Touch",
      "hero.stat1": "1-on-1 mentorship",
      "hero.stat2": "Years of experience",
      "hero.stat3": "Top-30 admissions",

      "about.eyebrow": "ABOUT M&M STUDIO",
      "about.title": "Who We Are",
      "about.p1": "M&M Studio is a boutique consultancy focused on U.S. undergraduate admissions. We believe every student grows at their own pace — no single template fits all. Strong applications begin with the student at the center, then weave academics, activities, and essays into a story that's truly theirs.",
      "about.p2": "We don't take on many students, and we don't run an assembly line. Each cycle, we work with a limited number of families so Melissa and Miranda can know every student deeply — from freshman year through the day applications go in.",
      "about.p3": "We'd rather be a long-term mentor than just another agent. Honest, professional, and calm — that's how we work.",

      "founders.eyebrow": "OUR FOUNDERS",
      "founders.title": "Melissa & Miranda",
      "founders.lede": "Melissa and Miranda are the co-founders of M&M Studio and the lead mentors for every student we work with.",
      "founders.m.role": "Co-Founder · Lead Strategist",
      "founders.m.edu": "Education: Master's from a top university · STEM background",
      "founders.m.exp": "Years of admissions experience with multiple Top-30 placements",
      "founders.m.focus": "Focus: STEM admissions, academic planning, multi-year growth design",
      "founders.m.bio": "Melissa balances structured strategy with warm mentorship. She believes admissions is a marathon, not a sprint — and her job is to help students find their rhythm.",
      "founders.mi.role": "Co-Founder · Essay & Activity Mentor",
      "founders.mi.edu": "Education: Master's from a top overseas engineering program",
      "founders.mi.exp": "Years of essay editing and bespoke activity design, with deep familiarity with admissions readers",
      "founders.mi.focus": "Focus: humanities and interdisciplinary applications, essay narrative, interview coaching",
      "founders.mi.bio": "Miranda loves talking with students — about home, doubts, the little things that seem unimportant. She believes the most compelling essays don't live in the obvious achievements, but in who the student actually is.",

      "services.eyebrow": "WHAT WE DO",
      "services.title": "Services",
      "services.lede": "From freshman-year planning to acceptance day, we're with you every step.",
      "services.s1.title": "Long-term Planning",
      "services.s1.desc": "Starting in grade 9–10, we build a 3- to 4-year roadmap tailored to the student's interests and academic strengths — covering coursework, testing, activities, competitions and academic projects.",
      "services.s2.title": "School Selection",
      "services.s2.desc": "Beyond rankings, we focus on fit — location, academic culture, community, outcomes — to build a list of schools that actually match who the student is.",
      "services.s3.title": "Activities & Projects",
      "services.s3.desc": "Rather than stacking activities, we shape a coherent thread — extracurriculars, research, and community work that tell one story.",
      "services.s4.title": "Essay Coaching",
      "services.s4.desc": "End-to-end coaching for the main essay and every supplement, with deep conversations and many rounds of revision so the writing sounds like the student.",
      "services.s5.title": "Interview Prep",
      "services.s5.desc": "From mock questions to delivery and pacing — we help students feel confident showing up as themselves.",
      "services.s6.title": "Submission & Follow-up",
      "services.s6.desc": "ED/EA/RD timeline management, portal tracking, waitlist strategy, visa and enrollment prep — we see it through to the last mile.",

      "process.eyebrow": "OUR APPROACH",
      "process.title": "How We Work",
      "process.lede": "We turn a complex process into clear steps — so you always know what's next.",
      "process.p1.title": "Get to Know",
      "process.p1.desc": "Our first meeting isn't about admissions tactics — it's about meeting the student: interests, personality, family context, near and long-term goals.",
      "process.p2.title": "Diagnose & Plan",
      "process.p2.desc": "Based on current academics, activities, and testing, we map a clear path and timeline for the next 1–3 years.",
      "process.p3.title": "Build Capacity",
      "process.p3.desc": "GPA, testing, activities, and projects move in parallel — with monthly check-ins to recalibrate as needed.",
      "process.p4.title": "Schools & Essays",
      "process.p4.desc": "From summer before junior year, we narrow school lists and develop essay themes. A dozen drafts per essay is normal — we revise alongside you.",
      "process.p5.title": "Submit & Track",
      "process.p5.desc": "ED/EA/RD pacing, interview coaching, portal follow-up, waitlist and transfer contingencies — all handled.",
      "process.p6.title": "Transition",
      "process.p6.desc": "An offer isn't the finish line. We support visa, course selection, housing, and the emotional transition into college.",

      "why.eyebrow": "WHY M&M",
      "why.title": "Why Choose Us",
      "why.w1.title": "No Assembly Line",
      "why.w1.desc": "Limited cohort each year. Melissa and Miranda personally mentor every student — no layered hand-offs.",
      "why.w2.title": "Honest, Not Hype",
      "why.w2.desc": "We don't sell anxiety or make hollow promises. We tell the truth — including the parts parents may not want to hear.",
      "why.w3.title": "Long-term Mentorship",
      "why.w3.desc": "We don't start the day you sign or stop the day you submit — we want to be real partners in the student's growth.",
      "why.w4.title": "Admissions-Reader Lens",
      "why.w4.desc": "We know how Top 30 universities and leading liberal arts colleges actually read applications.",
      "why.w5.title": "Academic Depth",
      "why.w5.desc": "A team spanning STEM and humanities — we help students build research, writing or interdisciplinary work with real substance.",
      "why.w6.title": "Transparent Process",
      "why.w6.desc": "Every milestone, issue, and adjustment is visible — parents stay informed without micro-managing.",

      "results.eyebrow": "ADMISSIONS RESULTS",
      "results.title": "Where Our Students Go",
      "results.lede": "A selection of schools our students have joined in recent cycles.",
      "results.cat1": "National Universities",
      "results.cat2": "Liberal Arts Colleges",
      "results.note": "* A partial list, not exhaustive. Every student's story is different — we'd love to share more in a one-on-one conversation.",

      "contact.eyebrow": "GET IN TOUCH",
      "contact.title": "Start Your Journey",
      "contact.lede": "Reach out anytime — we'd be glad to set up a free first conversation.",
      "contact.wechat": "WeChat",
      "contact.location": "Location",
      "contact.location_value": "Beijing · Boston",

      "footer.tag": "On the right path, with the right guidance."
    }
  };

  /* ---------- Language toggle ---------- */
  const STORAGE_KEY = "mm-studio-lang";
  const supportedLangs = ["zh", "en"];

  function applyLang(lang) {
    if (!supportedLangs.includes(lang)) lang = "zh";
    document.body.setAttribute("data-lang", lang);
    document.body.classList.toggle("lang-zh", lang === "zh");
    document.body.classList.toggle("lang-en", lang === "en");
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
  }

  function initLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    const initial = stored && supportedLangs.includes(stored)
      ? stored
      : (navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
    applyLang(initial);

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.body.getAttribute("data-lang") || "zh";
        const next = current === "zh" ? "en" : "zh";
        applyLang(next);
        localStorage.setItem(STORAGE_KEY, next);
      });
    }
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const btn = document.getElementById("menuToggle");
    const nav = document.querySelector(".primary-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => nav.classList.remove("open"))
    );
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const targets = document.querySelectorAll(
      ".section-head, .founder-card, .service-card, .process-list li, .why-card, .results-block, .two-col .col-left, .two-col .col-right, .contact-inner"
    );
    targets.forEach((el) => el.classList.add("reveal"));

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLang();
    initMenu();
    initReveal();
    initYear();
  });
})();
