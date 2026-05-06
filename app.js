const steps = [
  {
    section: "先會玩",
    title: "兩人版三國殺",
    main: "一個人當主公，一個人當反賊。",
    support: "不用猜身分，直接開始打。阿公只要知道：自己的目標是打倒對方。",
    visual: "roles",
  },
  {
    section: "先會玩",
    title: "誰贏很簡單",
    main: "把對方打倒，就贏了。",
    support: "主公打倒反賊，主公贏。反賊打倒主公，反賊贏。",
    visual: "win",
  },
  {
    section: "先會玩",
    title: "開始前準備",
    main: "每人先拿 4 張手牌。",
    support: "身分牌明著放。主公照一般規則，體力上限多 1 點。",
    visual: "start",
  },
  {
    section: "先會玩",
    title: "看體力",
    main: "體力就是你的命。",
    support: "受到傷害就少 1 點。體力掉到 0，就要趕快用桃救。",
    visual: "health",
  },
  {
    section: "玩得順",
    title: "輪到你做兩件事",
    main: "先摸 2 張，再出牌。",
    support: "你的簡化規則：手牌再多也不用丟掉，可以留著下回合用。",
    visual: "turn",
  },
  {
    section: "玩得順",
    title: "殺和閃",
    main: "殺是攻擊，閃是防守。",
    support: "你出殺打對方。對方如果有閃，可以出閃擋掉這次攻擊。",
    visual: "shaShan",
  },
  {
    section: "玩得順",
    title: "桃是救命牌",
    main: "受傷時，可以用桃補 1 點體力。",
    support: "如果體力變 0，這時最重要：有桃就趕快用桃，不然就輸了。",
    visual: "tao",
  },
  {
    section: "玩得順",
    title: "裝備牌放面前",
    main: "武器、防具、馬，放著會一直有效。",
    support: "裝備不是用完就丟。放在自己面前，之後照裝備效果幫你。",
    visual: "equip",
  },
  {
    section: "玩得順",
    title: "錦囊牌照字做",
    main: "錦囊通常是打出去，照牌上的文字做。",
    support: "阿公不用先背。看到錦囊，就慢慢讀牌上的效果。",
    visual: "trick",
  },
  {
    section: "基本細節",
    title: "出殺通常一次",
    main: "一回合通常只能出 1 張殺。",
    support: "有些武將或裝備會改變這件事。第一次玩，先用這條簡單規則。",
    visual: "oneSha",
  },
  {
    section: "基本細節",
    title: "距離和判定",
    main: "兩人玩時，通常距離就是 1。",
    support: "有些牌會要判定：翻牌堆最上面一張，看花色或點數，再照牌說明做。",
    visual: "distanceJudge",
  },
  {
    section: "基本細節",
    title: "牌堆和棄牌堆",
    main: "抽牌從牌堆拿，用完放棄牌堆。",
    support: "牌堆抽完時，把棄牌堆洗一洗，重新當牌堆。武將技能遇到再看就好。",
    visual: "piles",
  },
];

const lookup = {
  basic: [
    ["殺", "輪到你時，可以用來打對方。對方沒有閃，就受到 1 點傷害。"],
    ["閃", "別人用殺打你時，可以出閃擋掉。平常不能隨便出。"],
    ["桃", "自己受傷時補 1 點體力。體力變 0 時，桃是救命牌。"],
  ],
  equip: [
    ["武器", "放在自己面前，常常會影響距離或讓攻擊更強。"],
    ["防具", "放在自己面前，常常能幫你防守。"],
    ["馬", "放在自己面前，會影響距離。兩人第一次玩可以先照牌上文字處理。"],
  ],
  trick: [
    ["錦囊牌", "打出去後照牌上的文字做，做完通常放進棄牌堆。"],
    ["不用先背", "阿公看到錦囊，只要慢慢讀牌面，或問你這張怎麼做。"],
  ],
};

const sectionLabel = document.querySelector("#sectionLabel");
const stepTitle = document.querySelector("#stepTitle");
const mainLine = document.querySelector("#mainLine");
const supportText = document.querySelector("#supportText");
const visualArea = document.querySelector("#visualArea");
const stepCounter = document.querySelector("#stepCounter");
const progressFill = document.querySelector("#progressFill");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const speakButton = document.querySelector("#speakButton");
const lookupContent = document.querySelector("#lookupContent");
const tabButtons = document.querySelectorAll(".tab");

let currentStep = 0;
let currentTab = "basic";

function card(label, note = "", tone = "") {
  return `<div class="mini-card ${tone}">${label}${note ? `<small>${note}</small>` : ""}</div>`;
}

function renderVisual(type) {
  const visuals = {
    roles: `<div class="mini-cards">${card("主公", "保住自己，打倒反賊", "red-card")}${card("反賊", "目標是打倒主公", "green-card")}</div>`,
    win: `<div class="turn-steps"><div class="turn-step"><strong>主公贏</strong><span>反賊被打倒</span></div><div class="turn-step"><strong>反賊贏</strong><span>主公被打倒</span></div></div>`,
    start: `<div class="mini-cards">${card("4 張", "每人起手牌", "blue-card")}${card("身分", "直接明牌", "red-card")}${card("+1", "主公體力上限", "green-card")}</div>`,
    health: `<div class="heart-row"><div class="heart">1</div><div class="heart">2</div><div class="heart">3</div><div class="heart">4</div><div class="turn-step"><strong>體力 0</strong><span>進入瀕死，趕快用桃</span></div></div>`,
    turn: `<div class="turn-steps"><div class="turn-step"><strong>1. 摸牌</strong><span>從牌堆摸 2 張</span></div><div class="turn-step"><strong>2. 出牌</strong><span>想打、想補、想裝備都在這裡</span></div><div class="turn-step"><strong>不用棄牌</strong><span>手牌多也可以留下</span></div></div>`,
    shaShan: `<div class="mini-cards">${card("殺", "打對方", "red-card")}${card("閃", "擋一次殺", "blue-card")}</div>`,
    tao: `<div class="mini-cards">${card("桃", "補 1 點體力", "green-card")}${card("救命", "體力 0 時最重要", "red-card")}</div>`,
    equip: `<div class="mini-cards">${card("武器", "放面前", "red-card")}${card("防具", "放面前", "blue-card")}${card("馬", "放面前", "green-card")}</div>`,
    trick: `<div class="mini-cards">${card("錦囊", "照字做", "blue-card")}${card("讀牌", "不用背", "green-card")}</div>`,
    oneSha: `<div class="mini-cards">${card("殺", "一回合通常 1 張", "red-card")}${card("例外", "看技能或裝備", "blue-card")}</div>`,
    distanceJudge: `<div class="distance-demo"><div class="distance-person">你</div><div class="judge-card">距離 1<span>兩人版通常可以直接打到對方。</span></div><div class="distance-person">對方</div><div class="judge-card">判定<span>翻牌堆最上面一張，看結果。</span></div></div>`,
    piles: `<div class="pile-row"><div class="pile">牌堆<span>摸牌從這裡拿</span></div><div class="pile">棄牌堆<span>用完的牌放這裡</span></div><div class="pile">洗回去<span>牌堆沒了就重洗</span></div></div>`,
  };

  visualArea.innerHTML = visuals[type] || "";
}

function renderStep() {
  const step = steps[currentStep];
  sectionLabel.textContent = step.section;
  stepTitle.textContent = step.title;
  mainLine.textContent = step.main;
  supportText.textContent = step.support;
  stepCounter.textContent = `${currentStep + 1} / ${steps.length}`;
  progressFill.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  prevButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === steps.length - 1 ? "回到第一頁" : "下一頁";
  renderVisual(step.visual);
}

function renderLookup() {
  lookupContent.innerHTML = lookup[currentTab]
    .map(
      ([name, text]) => `
        <div class="lookup-item">
          <strong>${name}</strong>
          <p>${text}</p>
        </div>
      `,
    )
    .join("");
}

function speakCurrentStep() {
  if (!("speechSynthesis" in window)) {
    alert("這個瀏覽器沒有朗讀功能。");
    return;
  }

  window.speechSynthesis.cancel();
  const step = steps[currentStep];
  const utterance = new SpeechSynthesisUtterance(`${step.title}。${step.main}。${step.support}`);
  utterance.lang = "zh-TW";
  utterance.rate = 0.82;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

prevButton.addEventListener("click", () => {
  currentStep = Math.max(0, currentStep - 1);
  window.speechSynthesis?.cancel();
  renderStep();
});

nextButton.addEventListener("click", () => {
  currentStep = currentStep === steps.length - 1 ? 0 : currentStep + 1;
  window.speechSynthesis?.cancel();
  renderStep();
});

speakButton.addEventListener("click", speakCurrentStep);

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentTab = button.dataset.tab;
    tabButtons.forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderLookup();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") nextButton.click();
  if (event.key === "ArrowLeft") prevButton.click();
});

renderStep();
renderLookup();
