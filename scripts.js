// ================= LANGUAGES =================
const langs = {
  en:{birthdayText:"Happy Birthday!", subText:"2/2 2:00am is such a speical time for such a special person happy birthday", nameText:"SALMA MY ASTRA", openLetterBtn:"Open Letter", playMusicBtn:"Play Music", modalTitle:"Happy Birthday My Astra!", modalMessage:"CONGRATULATION YOU ARE FINALLY MATURED GURL , its a joke xd , even tho we met we only met a week ago you were a really good friend my astra ,thats why i had to get you a gift and because its hard to get you a gift irl i made you this site and typed you this poem i hope that you like them"},
  ar:{birthdayText:"عيد ميلاد سعيد", subText:"2,2 التاريخ هذا حلو بس مش لانه نفس الرقم مرتين لانه يوم ميلاد احد اذكى و اطيب الناس", nameText:"نجمتي سلمى  🎉", openLetterBtn:"افتح الرسالة", playMusicBtn:"تشغيل الموسيقى", modalTitle:"كل عام وانت بخير", modalMessage:"  حطي اللغة انجليزي بتبين الرسالة :)  "},
};
let currentLang = langs.en;

// ================= STARS =================
const starContainer = document.getElementById("star-container");

function createStar() {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.left = Math.random() * 100 + "vw"; // random horizontal position
  star.style.width = star.style.height = (1 + Math.random() * 2) + "px"; // random size
  star.style.animationDuration = 3 + Math.random() * 3 + "s"; // random speed
  starContainer.appendChild(star);
  setTimeout(() => star.remove(), 6000); // remove after animation
}

setInterval(createStar, 100); // generate stars continuously
// ================= LETTER MODAL =================
const letterModal = document.getElementById("letterModal");
document.getElementById("openBtn").addEventListener("click", ()=>{letterModal.style.display="flex";});
document.getElementById("closeLetter").addEventListener("click", ()=>{letterModal.style.display="none";});

// ================= LANGUAGE POPUP =================
const langPopup = document.getElementById("langPopup");
document.getElementById("langBtn").addEventListener("click", ()=>{langPopup.style.display="flex";});
document.getElementById("closeLang").addEventListener("click", ()=>{langPopup.style.display="none";});
document.querySelectorAll(".lang-choice").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const code = btn.dataset.lang;
    langPopup.style.display = "none";
    switchLanguage(code);
  });
});

// ================= SWITCH LANGUAGE =================
function switchLanguage(code){
  currentLang = langs[code];
  document.getElementById("birthdayText").textContent = currentLang.birthdayText;
  document.getElementById("subText").textContent = currentLang.subText;
  document.getElementById("nameText").textContent = currentLang.nameText;
  document.getElementById("openBtn").textContent = currentLang.openLetterBtn;
  document.getElementById("musicBtn").textContent = currentLang.playMusicBtn;
  document.getElementById("modalTitle").textContent = currentLang.modalTitle;
  document.getElementById("modalMessage").textContent = currentLang.modalMessage;
}
// =============== TIMERS ===============

// SET YOUR DATES HERE
const birthDate = new Date("2009-02-02");   // birthday
const metDate   = new Date("2026-01-=27");   // day you met

function calcAge(from, to) {
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return { years, months, days };
}

function daysBetween(from, to) {
  return Math.floor((to - from) / (1000 * 60 * 60 * 24));
}

function updateTimers() {
  const now = new Date();

  // AGE
  const age = calcAge(birthDate, now);
  document.getElementById("ageTimer").textContent =
    `Age: ${age.years} years, ${age.months} months, ${age.days} days`;

  // DAYS SINCE MET
  const days = daysBetween(metDate, now);
  document.getElementById("metTimer").textContent =
    `We met: ${days} days ago`;
}

setInterval(updateTimers, 1000);
updateTimers();

