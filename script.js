/* ========================================
   PYTHON LESSON - VARIABLE SCOPE (8-GRADE)
   Interactive Tasks & Grading System
   ======================================== */

// ===== CONFIGURATION =====
const LESSON_CONFIG = {
  title: "Айнымалылар ауқымы",
  subject: "Python бағдарламалау",
  grade: "8-сынып",
  teacher: "Раухат Ағай",
  totalPoints: 10,

  tasks: {
    task1: {
      points: 2,
      correctAnswer: "2", // 20 (local), сосын 100 (global)
    },
    task2: {
      points: 2,
      correctAnswers: ["global"],
    },
    task3: {
      points: 2,
      answers: {
        1: "true", // Локалды өшеді
        2: "false", // Глобалды оқуға болады
        3: "true", // Аттас жасауға болады (shadowing)
        4: "false", // global керісінше жұмыс істейді
      },
    },
    task4: {
      points: 2,
      // Тексеру кілт сөздері: локал, local, ішінде, function scope
      requiredKeywords: [
        "локал",
        "local",
        "жергілікті",
        "функция ішінде",
        "сыртта жоқ",
      ],
    },
    task5: {
      points: 2,
      requiredKeywords: ["global", "money", "print"],
      specialCheck: (code) => {
        // global money және азайту амалы болуы керек
        return (
          code.includes("global money") &&
          (code.includes("-=") || code.includes("money -"))
        );
      },
    },
  },

  messages: {
    excellent:
      "Тамаша! Локалды және Глобалды айнымалыларды жетік түсіндің! 🌍🏠",
    good: "Жақсы нәтиже! Бірақ Global сөзін қолдануда мұқият бол. 👍",
    average: "Орташа. Функция ішіндегі айнымалы сыртқа шықпайтынын ұмытпа! 📚",
    needsWork: "Қайталау керек. Мысалдарды мұқият қарап шық! 💪",
  },
};

// ===== GLOBAL STATE =====
let scores = {
  task1: null,
  task2: null,
  task3: null,
  task4: null,
  task5: null,
};

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initDemoTabs();
  initTrueFalseButtons();
  initSmoothScroll();
  updateTotalScore();
});

// ... (Mobile Menu, Demo Tabs, Smooth Scroll - өзгеріссіз қалады) ...
// ===== MOBILE MENU =====
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("show");
      menuBtn.textContent = nav.classList.contains("show") ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        menuBtn.textContent = "☰";
      });
    });
  }
}

// ===== DEMO TABS =====
function initDemoTabs() {
  const tabs = document.querySelectorAll(".demo-tab");
  const panels = document.querySelectorAll(".demo-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetTab = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      panels.forEach((panel) => {
        panel.classList.remove("active");
        if (panel.id === `panel-${targetTab}`) {
          panel.classList.add("active");
        }
      });
    });
  });
}

// ===== TRUE/FALSE BUTTONS =====
function initTrueFalseButtons() {
  const tfButtons = document.querySelectorAll(".tf-btn");
  tfButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.parentElement;
      container
        .querySelectorAll(".tf-btn")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 80,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===== TASK 1: Predict Output (Radio) =====
function checkTask1() {
  const config = LESSON_CONFIG.tasks.task1;
  const selectedOption = document.querySelector('input[name="task1"]:checked');

  if (!selectedOption) {
    showTaskFeedback(1, 0, config.points, "Жауапты таңдаңыз!");
    return;
  }

  const userAnswer = selectedOption.value;
  let score = 0,
    message = "";

  if (userAnswer === config.correctAnswer) {
    score = 2;
    message = "Дұрыс! Ішіндегі a=20 (локалды), сыртындағы a=100 (глобалды).";
  } else if (userAnswer === "3") {
    score = 0;
    message = "Қате. Бірінші func() шақырылып тұр ғой.";
  } else {
    score = 0;
    message =
      "Қате. Функция ішіндегі өзгеріс сыртқы айнымалыға әсер етпейді (global жоқ).";
  }

  scores.task1 = score;
  showTaskFeedback(1, score, config.points, message);
  updateTaskStatus(1, score, config.points);
  updateTotalScore();
}

// ===== TASK 2: Code Completion (Input) =====
function checkTask2() {
  const config = LESSON_CONFIG.tasks.task2;
  const input = document.getElementById("answer2");
  const userAnswer = input.value.trim().toLowerCase();

  let score = 0,
    message = "";

  if (config.correctAnswers.includes(userAnswer)) {
    score = 2;
    message = "Дұрыс! Глобалды айнымалыны өзгерту үшін global керек.";
    input.style.borderColor = "var(--color-success)";
  } else {
    score = 0;
    message = "Қате. Көмек: g әрпінен басталатын сөз.";
    input.style.borderColor = "var(--color-error)";
  }

  scores.task2 = score;
  showTaskFeedback(2, score, config.points, message);
  updateTaskStatus(2, score, config.points);
  updateTotalScore();
}

// ===== TASK 3: True/False =====
function checkTask3() {
  const config = LESSON_CONFIG.tasks.task3;
  const tfGroups = document.querySelectorAll(".tf-buttons");
  let correct = 0;

  tfGroups.forEach((group) => {
    const questionNum = group.dataset.question;
    const correctAnswer = config.answers[questionNum];
    const selectedBtn = group.querySelector(".tf-btn.selected");

    group
      .querySelectorAll(".tf-btn")
      .forEach((btn) => btn.classList.remove("correct", "incorrect"));

    if (selectedBtn) {
      if (selectedBtn.dataset.value === correctAnswer) {
        correct++;
        selectedBtn.classList.add("correct");
      } else {
        selectedBtn.classList.add("incorrect");
        group
          .querySelector(`[data-value="${correctAnswer}"]`)
          .classList.add("correct");
      }
    }
  });

  let score =
    correct === 4
      ? 2
      : correct === 3
        ? 1.5
        : correct === 2
          ? 1
          : correct === 1
            ? 0.5
            : 0;
  scores.task3 = score;
  showTaskFeedback(3, score, config.points, `${correct}/4 дұрыс жауап`);
  updateTaskStatus(3, score, config.points);
  updateTotalScore();
}

// ===== TASK 4: Logical Question (Textarea) =====
function checkTask4() {
  const config = LESSON_CONFIG.tasks.task4;
  const textarea = document.getElementById("code4");
  const answer = textarea.value.toLowerCase();

  let score = 0,
    message = "";
  // Check if any required keyword exists
  const isCorrect = config.requiredKeywords.some((keyword) =>
    answer.includes(keyword),
  );

  if (isCorrect) {
    score = 2;
    message = "Дұрыс! 'san' - локалды айнымалы, ол сыртта көрінбейді.";
    textarea.style.borderColor = "var(--color-success)";
  } else {
    score = 0;
    message = "Нақтырақ жазыңыз: айнымалы қай жерде жасалған?";
    textarea.style.borderColor = "var(--color-error)";
  }

  scores.task4 = score;
  showTaskFeedback(4, score, config.points, message);
  updateTaskStatus(4, score, config.points);
  updateTotalScore();
}

// ===== TASK 5: Creative Code =====
function checkTask5() {
  const config = LESSON_CONFIG.tasks.task5;
  const textarea = document.getElementById("code5");
  const code = textarea.value.toLowerCase();

  let score = 0,
    message = "";

  if (config.specialCheck(code)) {
    score = 2;
    message = "Өте жақсы! Global және арифметика дұрыс қолданылды.";
    textarea.style.borderColor = "var(--color-success)";
  } else if (code.includes("global")) {
    score = 1;
    message = "Global бар, бірақ есептеу немесе print қате.";
    textarea.style.borderColor = "var(--color-warning)";
  } else {
    score = 0;
    message = "Global кілт сөзін қолдануды ұмытпаңыз!";
    textarea.style.borderColor = "var(--color-error)";
  }

  scores.task5 = score;
  showTaskFeedback(5, score, config.points, message);
  updateTaskStatus(5, score, config.points);
  updateTotalScore();
}

// ===== HELPER FUNCTIONS =====
function showTaskFeedback(taskNum, score, maxPoints, message) {
  const feedback = document.getElementById(`feedback${taskNum}`);
  feedback.textContent = `${message} (${score}/${maxPoints} балл)`;
  feedback.className =
    "task-feedback show " +
    (score === maxPoints ? "success" : score > 0 ? "partial" : "error");
}

function updateTaskStatus(taskNum, score, maxPoints) {
  const status = document.getElementById(`status${taskNum}`);
  const card = document.getElementById(`task${taskNum}`);
  card.className =
    "task-card " + (score === maxPoints ? "correct" : "incorrect");
  status.textContent = score === maxPoints ? "✅" : score > 0 ? "⚠️" : "❌";
}

function updateTotalScore() {
  let total = 0;
  for (const [key, val] of Object.entries(scores)) {
    if (val !== null) {
      total += val;
      const id = key.replace("task", "score");
      document.getElementById(id).textContent = `${val} балл`;
    }
  }
  document.getElementById("totalScore").textContent = total;
  document.getElementById("finalScore").textContent = total;

  // Update Ring
  const circle = document.getElementById("progressCircle");
  const pct = total / LESSON_CONFIG.totalPoints;
  circle.style.strokeDashoffset = 2 * Math.PI * 85 * (1 - pct);
  circle.style.stroke =
    pct >= 0.8
      ? "var(--color-success)"
      : pct >= 0.5
        ? "var(--color-warning)"
        : "var(--color-error)";

  // Update Message
  const msgEl = document.getElementById("resultMessage");
  if (total >= 8) msgEl.textContent = LESSON_CONFIG.messages.excellent;
  else if (total >= 6) msgEl.textContent = LESSON_CONFIG.messages.good;
  else if (total >= 4) msgEl.textContent = LESSON_CONFIG.messages.average;
  else if (total > 0) msgEl.textContent = LESSON_CONFIG.messages.needsWork;
}

// Reset Functionality
document.getElementById("resetBtn")?.addEventListener("click", () => {
  scores = { task1: null, task2: null, task3: null, task4: null, task5: null };
  document.querySelectorAll("input, textarea").forEach((el) => {
    if (el.type === "radio") el.checked = false;
    else el.value = "";
    el.style.borderColor = "";
  });
  document
    .querySelectorAll(".tf-btn")
    .forEach((b) => b.classList.remove("selected", "correct", "incorrect"));
  document
    .querySelectorAll(".task-card")
    .forEach((c) => c.classList.remove("correct", "incorrect"));
  document
    .querySelectorAll(".task-feedback")
    .forEach((f) => f.classList.remove("show"));
  document
    .querySelectorAll('[id^="status"]')
    .forEach((s) => (s.textContent = ""));
  document
    .querySelectorAll('[id^="score"]')
    .forEach((s) => (s.textContent = "-"));
  updateTotalScore();
});
