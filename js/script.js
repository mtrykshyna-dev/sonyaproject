/* =========================================================
   JAVASCRIPT САЙТУ «ОБЕРИ ЖИТТЯ»
   Кожна функція перевіряє, чи є потрібні елементи на сторінці,
   тому один файл підключається до всіх сторінок.
   ========================================================= */

/* ---------- 1. МОБІЛЬНЕ МЕНЮ («бургер») ---------- */
function initMenu() {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");
  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    nav.classList.toggle("open"); // показати / сховати меню
    const isOpen = nav.classList.contains("open");
    burger.setAttribute("aria-expanded", isOpen);
    burger.textContent = isOpen ? "✕" : "☰";
  });
}

/* ---------- 2. КАРТКИ ФАКТІВ, ЩО ПЕРЕВЕРТАЮТЬСЯ ---------- */
function initFlipCards() {
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped"); // CSS повертає картку на 180°
    });
  });
}

/* ---------- 3. АНІМОВАНІ ЛІЧИЛЬНИКИ ----------
   Число плавно «набігає» від 0 до значення з атрибута data-target */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const decimals = (el.dataset.target.split(".")[1] || "").length; // скільки знаків після коми
  const suffix = el.dataset.suffix || "";
  const duration = 1500; // мілісекунди
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const value = target * progress;
    el.textContent = value.toFixed(decimals).replace(".", ",") + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ---------- 4. ПОЯВА БЛОКІВ ПРИ ПРОКРУТЦІ ----------
   IntersectionObserver «стежить», коли елемент з'являється на екрані */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      // якщо всередині є лічильники — запускаємо їх
      entry.target.querySelectorAll(".stat-number").forEach(animateCounter);
      observer.unobserve(entry.target); // анімація лише один раз
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---------- 5. ГАЛЕРЕЯ ЗІ ЗБІЛЬШЕННЯМ (ЛАЙТБОКС) ---------- */
function initLightbox() {
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.querySelector(".lightbox");
  if (!items.length || !lightbox) return;

  const img = lightbox.querySelector("img");
  const caption = lightbox.querySelector("p");
  let current = 0; // номер відкритого фото

  function show(index) {
    // % items.length — щоб після останнього фото йшло перше
    current = (index + items.length) % items.length;
    const item = items[current];
    img.src = item.dataset.full;
    img.alt = item.querySelector("img").alt;
    caption.textContent = item.dataset.caption;
    lightbox.classList.add("open");
  }
  function close() { lightbox.classList.remove("open"); }

  items.forEach((item, i) => item.addEventListener("click", () => show(i)));
  lightbox.querySelector(".lb-close").addEventListener("click", close);
  lightbox.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lb-next").addEventListener("click", () => show(current + 1));

  // клік по темному фону закриває вікно
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });

  // керування з клавіатури: Esc, стрілки
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

/* ---------- 6. FAQ-АКОРДЕОН ---------- */
function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    button.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", isOpen);
      // scrollHeight — справжня висота тексту відповіді
      answer.style.maxHeight = isOpen ? answer.scrollHeight + "px" : "0";
    });
  });
}

/* ---------- 7. ТЕСТ (КВІЗ) ----------
   Питання зберігаються в масиві об'єктів.
   correct — номер правильної відповіді (рахуємо з 0!) */
const questions = [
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

function initQuiz() {
  const box = document.querySelector("#quiz");
  if (!box) return;

  let index = 0; // номер поточного питання
  let score = 0; // кількість правильних відповідей

  function renderQuestion() {
    const item = questions[index];
    const percent = (index / questions.length) * 100;

    // Створюємо HTML питання. map() перетворює кожен варіант на кнопку
    box.innerHTML = `
      <div class="progress"><div class="progress-bar" style="width:${percent}%"></div></div>
      <p class="quiz-counter">Питання ${index + 1} з ${questions.length}</p>
      <h2 class="quiz-question">${item.q}</h2>
      <div class="options">
        ${item.options.map((opt, i) => `<button class="option" data-i="${i}">${opt}</button>`).join("")}
      </div>
      <div class="explain"></div>
      <div class="quiz-actions"></div>
    `;

    box.querySelectorAll(".option").forEach((btn) => {
      btn.addEventListener("click", () => checkAnswer(Number(btn.dataset.i)));
    });
  }

  function checkAnswer(chosen) {
    const item = questions[index];
    const buttons = box.querySelectorAll(".option");

    buttons.forEach((btn) => (btn.disabled = true)); // блокуємо повторний вибір
    buttons[item.correct].classList.add("correct");   // правильна — зелена

    const explain = box.querySelector(".explain");
    if (chosen === item.correct) {
      score++;
      explain.innerHTML = "✅ <b>Правильно!</b> " + item.explain;
    } else {
      buttons[chosen].classList.add("wrong");        // помилкова — червона
      explain.innerHTML = "❌ <b>Не зовсім.</b> " + item.explain;
    }
    explain.classList.add("show");

    // Кнопка «Далі» або «Результат»
    const isLast = index === questions.length - 1;
    const next = document.createElement("button");
    next.className = "btn btn-green";
    next.textContent = isLast ? "Показати результат" : "Далі →";
    next.addEventListener("click", () => {
      index++;
      isLast ? renderResult() : renderQuestion();
    });
    box.querySelector(".quiz-actions").appendChild(next);
  }

  function renderResult() {
    let message;
    if (score === questions.length) message = "Чудово! Ти справжній експерт зі здорового способу життя 🌿";
    else if (score >= questions.length / 2) message = "Добрий результат! Перечитай статті, щоб дізнатися ще більше.";
    else message = "Варто перечитати розділ «Статті» — там є всі відповіді.";

    box.innerHTML = `
      <div class="progress"><div class="progress-bar" style="width:100%"></div></div>
      <div class="result">
        <p>Твій результат</p>
        <p class="big">${score} / ${questions.length}</p>
        <p>${message}</p>
        <div class="quiz-actions" style="text-align:center">
          <button class="btn btn-green" id="restart">Пройти ще раз</button>
          <a class="btn btn-primary" href="statti.html">До статей</a>
        </div>
      </div>
    `;
    box.querySelector("#restart").addEventListener("click", () => {
      index = 0; score = 0; renderQuestion();
    });
  }

  renderQuestion();
}

/* ---------- 8. ЗАПУСК УСІХ ФУНКЦІЙ ----------
   DOMContentLoaded — подія «сторінка завантажилася» */
document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initFlipCards();
  initReveal();
  initLightbox();
  initFaq();
  initQuiz();
});
