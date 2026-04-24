const themeContent = {
    blush: {
        moodCopy: "やわらかく、まっすぐに想いを伝えるためのローズピンク。",
        caption: "あなたの隣にいられるなら、その時間を丁寧に大切にしたいです。",
        lines: [
            "あなたに会えたら、それだけで一日が特別なものになる気がしています。",
            "惹かれている気持ちを、曖昧にせずちゃんと伝えたいです。",
            "あなたの笑顔を、もっと近くで見ていたいと思っています。",
            "このページのあとに、少しでも僕のことを考えてもらえたらうれしいです。"
        ]
    },
    dream: {
        moodCopy: "静かな夜の中でも、想いがまっすぐ届くミッドナイトブルー。",
        caption: "どんな景色よりも、あなたの隣にいられる時間を大切にしたいです。",
        lines: [
            "落ち着いた時間の中で、あなたのことを少しずつ知っていきたいです。",
            "見つめるたびに、もっと惹かれてしまう気がしています。",
            "言葉が少ない時間でも、気持ちはきちんと伝わってほしいです。",
            "安心できて、そのうえ心が動くような存在になれたらうれしいです。"
        ]
    },
    peach: {
        moodCopy: "あたたかさの中に本気の想いを込めたウォームピーチ。",
        caption: "あなたとなら、やわらかい光の中で自然に笑い合えそうな気がします。",
        lines: [
            "会った瞬間に、空気までやさしくなるような時間にしたいです。",
            "大切にしたいという気持ちを、ちゃんとした形で渡したいです。",
            "あなたといる時間は、きっとそれだけでやわらかいものになる気がします。",
            "また会いたいと思ってもらえるように、心に残る人でいたいです。"
        ]
    }
};

const secretMessages = [
    "きれいだなと思った瞬間に、一番に思い浮かぶ人でいてほしいです。",
    "会えた日は、帰り道までずっと余韻が残るような時間にしたいです。",
    "この気持ちは一時のものではなく、ちゃんと心に残っている想いです。",
    "照れはあるけれど、それ以上にあなたへまっすぐ向き合いたいです。"
];

const quoteMessages = [
    "惹かれているだけじゃなくて、ちゃんと大切にしたいという気持ちがあります。",
    "うまく言えない日でも、誠実さだけはきちんと伝えたいです。",
    "隣にいるだけで心がほどけるような人を、もう好きになりはじめています。",
    "ちゃんと向き合って、ちゃんと知って、ちゃんと好きでいたいです。"
];

const meterSteps = [
    { value: 18, label: "まだ少し照れてるけど、もう心はかなりあなたに向いています。" },
    { value: 37, label: "会えたらたぶん、目が合うだけでうれしくなります。" },
    { value: 61, label: "気づいたら、あなたのことを考える時間が少しずつ増えています。" },
    { value: 82, label: "ここまで来たら、もう気持ちははっきりしています。" },
    { value: 100, label: "100%。これは好意ではなく、きちんとした告白です。" }
];

const body = document.body;
const dynamicMessage = document.querySelector("#dynamic-message");
const revealButton = document.querySelector("#reveal-note");
const sparkleButton = document.querySelector("#spark-love");
const nextMessageButton = document.querySelector("#next-message");
const shuffleQuoteButton = document.querySelector("#shuffle-quote");
const growLoveButton = document.querySelector("#grow-love");
const secretNote = document.querySelector("#secret-note");
const secretNoteText = document.querySelector("#secret-note-text");
const petalStage = document.querySelector("#petal-stage");
const panels = document.querySelectorAll(".panel, .hero-photo");
const moodButtons = document.querySelectorAll(".mood-chip");
const moodCopy = document.querySelector("#mood-copy");
const photoCaption = document.querySelector("#photo-caption");
const quoteBubble = document.querySelector("#quote-bubble");
const quoteText = document.querySelector("#quote-text");
const meterFill = document.querySelector("#meter-fill");
const meterValue = document.querySelector("#meter-value");
const meterStatus = document.querySelector("#meter-status");

let currentMood = body.dataset.mood || "blush";
let rotatingIndex = 0;
let secretIndex = 0;
let quoteIndex = 0;
let meterIndex = 0;

function getCurrentLines() {
    return themeContent[currentMood].lines;
}

function renderDynamicMessage(index) {
    if (!dynamicMessage) {
        return;
    }

    dynamicMessage.classList.remove("message-in");
    window.setTimeout(() => {
        dynamicMessage.textContent = getCurrentLines()[index];
        dynamicMessage.classList.add("message-in");
    }, 120);
}

function rotateMessage() {
    const lines = getCurrentLines();
    rotatingIndex = (rotatingIndex + 1) % lines.length;
    renderDynamicMessage(rotatingIndex);
}

function showSecretMessage() {
    if (!secretNote || !secretNoteText) {
        return;
    }

    const wasHidden = secretNote.hidden;

    secretNote.hidden = false;
    secretNote.classList.remove("is-open");
    void secretNote.offsetWidth;
    secretNote.classList.add("is-open");
    secretNoteText.textContent = secretMessages[secretIndex];
    secretIndex = (secretIndex + 1) % secretMessages.length;

    if (wasHidden) {
        secretNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function renderQuote() {
    if (!quoteBubble || !quoteText) {
        return;
    }

    quoteBubble.classList.remove("quote-in");
    window.setTimeout(() => {
        quoteText.textContent = quoteMessages[quoteIndex];
        quoteBubble.classList.add("quote-in");
    }, 120);
}

function nextQuote() {
    quoteIndex = (quoteIndex + 1) % quoteMessages.length;
    renderQuote();
}

function renderMeter() {
    if (!meterFill || !meterValue || !meterStatus) {
        return;
    }

    const step = meterSteps[meterIndex];
    meterFill.style.width = `${step.value}%`;
    meterValue.textContent = `${step.value}%`;
    meterStatus.textContent = step.label;

    if (growLoveButton) {
        growLoveButton.disabled = step.value === 100;
    }
}

function growLove() {
    if (meterIndex < meterSteps.length - 1) {
        meterIndex += 1;
    }

    renderMeter();
    createPetalBurst(meterIndex === meterSteps.length - 1 ? 28 : 16);
}

function setMood(mood) {
    if (!themeContent[mood]) {
        return;
    }

    currentMood = mood;
    body.dataset.mood = mood;
    rotatingIndex = 0;

    if (moodCopy) {
        moodCopy.textContent = themeContent[mood].moodCopy;
    }

    if (photoCaption) {
        photoCaption.textContent = themeContent[mood].caption;
    }

    moodButtons.forEach((button) => {
        const isActive = button.dataset.mood === mood;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    renderDynamicMessage(rotatingIndex);
    createPetalBurst(14);
}

function createPetalBurst(total = 18) {
    if (!petalStage) {
        return;
    }

    const symbols = ["\u2665", "\u2726", "\u273f", "\u2661"];

    for (let index = 0; index < total; index += 1) {
        const petal = document.createElement("span");
        const size = 16 + Math.random() * 20;
        const left = 8 + Math.random() * 84;
        const delay = Math.random() * 220;
        const duration = 2200 + Math.random() * 1500;
        const rotate = -28 + Math.random() * 56;

        petal.className = "petal";
        petal.textContent = symbols[index % symbols.length];
        petal.style.left = `${left}vw`;
        petal.style.bottom = "-2rem";
        petal.style.fontSize = `${size}px`;
        petal.style.setProperty("--drift-x", `${-90 + Math.random() * 180}px`);
        petal.style.setProperty("--rotate", `${rotate}deg`);
        petal.style.animationDelay = `${delay}ms`;
        petal.style.animationDuration = `${duration}ms`;

        petalStage.appendChild(petal);

        window.setTimeout(() => {
            petal.remove();
        }, duration + delay + 160);
    }
}

function setupRevealOnScroll() {
    if (!("IntersectionObserver" in window)) {
        panels.forEach((panel) => panel.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    panels.forEach((panel) => observer.observe(panel));
}

renderQuote();
renderMeter();
setMood(currentMood);
setupRevealOnScroll();
window.setInterval(rotateMessage, 3800);

if (revealButton) {
    revealButton.addEventListener("click", () => {
        showSecretMessage();
        createPetalBurst(20);
    });
}

if (sparkleButton) {
    sparkleButton.addEventListener("click", () => {
        createPetalBurst(26);
        nextQuote();
    });
}

if (nextMessageButton) {
    nextMessageButton.addEventListener("click", () => {
        rotateMessage();
        showSecretMessage();
    });
}

if (shuffleQuoteButton) {
    shuffleQuoteButton.addEventListener("click", () => {
        nextQuote();
        createPetalBurst(12);
    });
}

if (growLoveButton) {
    growLoveButton.addEventListener("click", growLove);
}

moodButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    button.addEventListener("click", () => {
        setMood(button.dataset.mood || "blush");
    });
});
