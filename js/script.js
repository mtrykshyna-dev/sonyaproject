let burger = document.querySelector(".burger");
let nav = document.querySelector(".nav");

burger.onclick = function () {
  nav.classList.toggle("open");
  if (nav.classList.contains("open")) {
    burger.textContent = "✕";
  } else {
    burger.textContent = "☰";
  }
};


let cards = document.querySelectorAll(".flip-card");

for (let i = 0; i < cards.length; i++) {
  cards[i].onclick = function () {
    cards[i].classList.toggle("flipped");
  };
}


function startCounter(el) {
  let target = parseFloat(el.dataset.target);
  let suffix = el.dataset.suffix;
  let step = 0;
  let steps = 50;

  let timer = setInterval(function () {
    step++;
    let value = target * step / steps;

    if (target % 1 === 0) {
      el.textContent = Math.round(value) + suffix;
    } else {
      el.textContent = value.toFixed(1).replace(".", ",") + suffix;
    }

    if (step === steps) {
      clearInterval(timer);
    }
  }, 30);
}


let blocks = document.querySelectorAll(".reveal");

function showBlocks() {
  for (let i = 0; i < blocks.length; i++) {
    let block = blocks[i];
    let top = block.getBoundingClientRect().top;

    if (top < window.innerHeight - 50 && !block.classList.contains("visible")) {
      block.classList.add("visible");

      let numbers = block.querySelectorAll(".stat-number");
      for (let j = 0; j < numbers.length; j++) {
        startCounter(numbers[j]);
      }
    }
  }
}

window.addEventListener("scroll", showBlocks);
showBlocks();


let photos = document.querySelectorAll(".gallery-item");
let lightbox = document.querySelector(".lightbox");
let current = 0;

function showPhoto(index) {
  if (index < 0) {
    index = photos.length - 1;
  }
  if (index >= photos.length) {
    index = 0;
  }
  current = index;

  lightbox.querySelector("img").src = photos[current].querySelector("img").src;
  lightbox.querySelector("p").textContent = photos[current].dataset.caption;
  lightbox.classList.add("open");
}

function closePhoto() {
  lightbox.classList.remove("open");
}

if (lightbox) {
  for (let i = 0; i < photos.length; i++) {
    photos[i].onclick = function () {
      showPhoto(i);
    };
  }

  lightbox.querySelector(".lb-close").onclick = closePhoto;

  lightbox.querySelector(".lb-prev").onclick = function () {
    showPhoto(current - 1);
  };

  lightbox.querySelector(".lb-next").onclick = function () {
    showPhoto(current + 1);
  };

  lightbox.onclick = function (event) {
    if (event.target === lightbox) {
      closePhoto();
    }
  };

  document.onkeydown = function (event) {
    if (!lightbox.classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      closePhoto();
    }
    if (event.key === "ArrowLeft") {
      showPhoto(current - 1);
    }
    if (event.key === "ArrowRight") {
      showPhoto(current + 1);
    }
  };
}


let faqItems = document.querySelectorAll(".faq-item");

for (let i = 0; i < faqItems.length; i++) {
  let item = faqItems[i];
  let question = item.querySelector(".faq-question");
  let answer = item.querySelector(".faq-answer");

  question.onclick = function () {
    item.classList.toggle("open");
    if (item.classList.contains("open")) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = "0";
    }
  };
}


let questions = [
  {
    q: "Скільки людей щороку помирає у світі через вживання тютюну (за даними ВООЗ)?",
    options: ["Близько 100 тисяч", "Близько 1 мільйона", "Понад 7 мільйонів", "Менше 10 тисяч"],
    correct: 2,
    explain: "За даними ВООЗ, тютюн щороку вбиває понад 7 мільйонів людей, з них близько 1,6 мільйона — некурці, які дихали чужим димом."
  },
  {
    q: "Чи безпечний вейп (електронна сигарета) для підлітка?",
    options: ["Так, це лише пара з ароматом", "Ні, нікотин шкодить розвитку мозку", "Так, якщо курити рідко", "Шкідливий лише для дорослих"],
    correct: 1,
    explain: "ВООЗ зазначає: нікотин у підлітковому віці негативно впливає на розвиток мозку і може призвести до проблем з навчанням і тривожності."
  },
  {
    q: "До якого віку триває розвиток мозку людини?",
    options: ["До 12 років", "До 16 років", "Приблизно до 25 років", "Закінчується при народженні"],
    correct: 2,
    explain: "Мозок розвивається приблизно до середини третього десятка років життя, тому нікотин і алкоголь особливо шкідливі для підлітків."
  },
  {
    q: "Скільки смертей у світі за рік пов'язано з алкоголем (ВООЗ, дані за 2019 рік)?",
    options: ["2,6 мільйона", "260 тисяч", "26 тисяч", "Алкоголь не спричиняє смертей"],
    correct: 0,
    explain: "У 2019 році з алкоголем пов'язали 2,6 мільйона смертей — 4,7% усіх смертей у світі."
  },
  {
    q: "З якою кількістю хвороб і станів ВООЗ пов'язує вживання алкоголю?",
    options: ["Лише з хворобами печінки", "Приблизно з 10", "Понад 200, зокрема з 7 видами раку", "З жодною"],
    correct: 2,
    explain: "Алкоголь — токсична психоактивна речовина, пов'язана з понад 200 хворобами та станами, зокрема з 7 видами раку."
  },
  {
    q: "Яка напруга в контактній мережі залізниці змінного струму?",
    options: ["220 вольт, як у розетці", "Близько 27 500 вольт", "12 вольт, як в автомобілі", "Струму немає, якщо поїзд стоїть"],
    correct: 1,
    explain: "Контактна мережа змінного струму працює під напругою близько 25 000–27 500 В — це у понад 100 разів більше, ніж у домашній розетці."
  },
  {
    q: "Чи може вдарити струмом, якщо НЕ торкатися проводу над поїздом?",
    options: ["Ні, тільки при дотику", "Так, через електричну дугу на відстані", "Лише під час дощу", "Лише вночі"],
    correct: 1,
    explain: "За такої високої напруги між проводом і тілом людини може виникнути електрична дуга навіть без дотику. Тому на дах вагона залазити не можна взагалі."
  },
  {
    q: "Як найкраще відмовитися, коли друзі пропонують закурити чи випити?",
    options: ["Погодитися, щоб не образити", "Спокійно сказати «ні» і запропонувати інше заняття", "Втекти, нічого не кажучи", "Пообіцяти спробувати наступного разу"],
    correct: 1,
    explain: "Тверде спокійне «ні, дякую» — нормальна відповідь. Справжні друзі поважають твій вибір. Можна запропонувати разом зайнятися чимось іншим."
  }
];

let quiz = document.getElementById("quiz");
let number = 0;
let score = 0;

function showQuestion() {
  let item = questions[number];
  let percent = number / questions.length * 100;

  let html = "";
  html += '<div class="progress"><div class="progress-bar" style="width:' + percent + '%"></div></div>';
  html += '<p class="quiz-counter">Питання ' + (number + 1) + " з " + questions.length + "</p>";
  html += '<h2 class="quiz-question">' + item.q + "</h2>";
  html += '<div class="options">';
  for (let i = 0; i < item.options.length; i++) {
    html += '<button class="option" onclick="checkAnswer(' + i + ')">' + item.options[i] + "</button>";
  }
  html += "</div>";
  html += '<div class="explain"></div>';
  html += '<div class="quiz-actions"></div>';

  quiz.innerHTML = html;
}

function checkAnswer(chosen) {
  let item = questions[number];
  let buttons = quiz.querySelectorAll(".option");
  let explain = quiz.querySelector(".explain");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }
  buttons[item.correct].classList.add("correct");

  if (chosen === item.correct) {
    score++;
    explain.innerHTML = "✅ <b>Правильно!</b> " + item.explain;
  } else {
    buttons[chosen].classList.add("wrong");
    explain.innerHTML = "❌ <b>Не зовсім.</b> " + item.explain;
  }
  explain.classList.add("show");

  let actions = quiz.querySelector(".quiz-actions");
  if (number === questions.length - 1) {
    actions.innerHTML = '<button class="btn btn-green" onclick="showResult()">Показати результат</button>';
  } else {
    actions.innerHTML = '<button class="btn btn-green" onclick="nextQuestion()">Далі →</button>';
  }
}

function nextQuestion() {
  number++;
  showQuestion();
}

function showResult() {
  let message = "";
  if (score === questions.length) {
    message = "Чудово! Ти справжній експерт зі здорового способу життя 🌿";
  } else if (score >= questions.length / 2) {
    message = "Добрий результат! Перечитай статті, щоб дізнатися ще більше.";
  } else {
    message = "Варто перечитати розділ «Статті» — там є всі відповіді.";
  }

  quiz.innerHTML =
    '<div class="progress"><div class="progress-bar" style="width:100%"></div></div>' +
    '<div class="result">' +
    "<p>Твій результат</p>" +
    '<p class="big">' + score + " / " + questions.length + "</p>" +
    "<p>" + message + "</p>" +
    '<div class="quiz-actions" style="text-align:center">' +
    '<button class="btn btn-green" onclick="restartQuiz()">Пройти ще раз</button> ' +
    '<a class="btn btn-primary" href="statti.html">До статей</a>' +
    "</div>" +
    "</div>";
}

function restartQuiz() {
  number = 0;
  score = 0;
  showQuestion();
}

if (quiz) {
  showQuestion();
}
