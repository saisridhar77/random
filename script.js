const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const msg = document.getElementById("msg");

const sorryTexts = [
  "wait.........please don’t say no 🥺",
  "okay okay… i deserved that, but please hear me out 😔",
  "i didn’t mean to mess things up, i promise 💭",
  "you matter to me a lot you know.... 💙",
  "i hate knowing i made you feel bad, it genuinely hurts 😞",
  "i’ve been thinking about this a lot, and i really regret it",
  "i wish i could undo that moment and choose better 😣",
  "i’m not perfect, but i’m trying to be better",
  "you’re someone i never want to lose 🫂🫂🫂🫂🫂",
  "this apology isn’t just words, it’s coming from my heart",
  "i know forgiveness takes time, and i’ll wait if i have to",
  "you’re too important to me to give up like this",
  "i’m genuinely sorry, more than i know how to explain 🥹",
  "please don’t let one mistake erase everything we are 💔",
  "i promise i’ll learn, grow, and do better from here",
  "if i could prove this with actions instead of words, i would",
  "i value you, your feelings, truly 💙",
  "losing you would hurt more than admitting i was wrong",
  "i’m here, still choosing you, still apologizing, still hoping"
];

let sorryIndex = 0;

function lockNoButton() {
  const rect = noBtn.getBoundingClientRect();

  // create a placeholder to preserve flex layout
  const placeholder = document.createElement("div");
  placeholder.style.width = rect.width + "px";
  placeholder.style.height = rect.height + "px";
  placeholder.style.display = "inline-block";

  // insert placeholder where NO was
  noBtn.parentNode.insertBefore(placeholder, noBtn);

  // take NO out of layout
  noBtn.style.position = "fixed";
  noBtn.style.left = rect.left + "px";
  noBtn.style.top = rect.top + "px";

  // move NO after placeholder
  noBtn.parentNode.appendChild(noBtn);
}


window.addEventListener("load", lockNoButton);

function teleportNoButton() {
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 20;

  const maxX = window.innerWidth - btnRect.width - padding;
  const maxY = window.innerHeight - btnRect.height - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.opacity = "0";

  setTimeout(() => {
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.opacity = "1";
  }, 120);
}

noBtn.addEventListener("mouseover", teleportNoButton);

noBtn.addEventListener("mouseenter", () => {
  teleportNoButton();
  msg.classList.remove("hidden");
  msg.textContent =
    sorryTexts[Math.min(sorryIndex, sorryTexts.length - 1)];
  sorryIndex++;
});

yesBtn.addEventListener("click", () => {
  msg.classList.remove("hidden");
  msg.textContent =
    "yayyy 🥹💙 thank you for being you. i promise i’ll do better.";
});
