const interestData = {
  curiosity: ["Curiosity", "The thread that seems to connect everything: asking better questions, following strange ideas, and finding why an ordinary thing is not so ordinary."],
  technology: ["Technology", "I enjoy seeing how code, machines and human choices fit together to create something useful, surprising or beautifully simple."],
  business: ["Business", "Not just markets and models: I am interested in how ideas become decisions, systems and opportunities for people."],
  science: ["Science", "The world becomes more interesting when you can explain a little more of it—and more mysterious when you discover how much remains."],
  racing: ["Racing", "I am drawn to the blend of speed, precision, engineering and strategy. Every split-second decision leaves a trace."],
  defence: ["Defence", "I follow defence technology and military history with an interest in strategy, aircraft, discipline and the human cost behind systems."],
  books: ["Books", "Between covers, I find arguments to reconsider, worlds to inhabit and questions that follow me back into the real world."],
  art: ["Art & Poetry", "A quiet form of observation: making sense of feeling through images, language, paper and the details other people pass by."],
  mysteries: ["Mysteries", "The cases with no clean ending are often the most useful. They teach you how to hold evidence, possibility and uncertainty together."]
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const interestNote = document.querySelector("#interestNote");
const interestTitle = interestNote.querySelector("h3");
const interestCopy = document.querySelector("#interestCopy");
document.querySelectorAll(".constellation-node").forEach((node) => {
  node.addEventListener("click", () => {
    document.querySelectorAll(".constellation-node").forEach((n) => n.classList.remove("active"));
    node.classList.add("active");
    const [title, copy] = interestData[node.dataset.interest];
    interestTitle.textContent = title;
    interestCopy.textContent = copy;
  });
});

const filterButtons = document.querySelectorAll(".filter-row button");
const caseCards = document.querySelectorAll(".case-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    caseCards.forEach((card) => {
      card.style.display = filter === "All" || card.dataset.category === filter ? "flex" : "none";
    });
  });
});

const modal = document.querySelector("#modal");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalKicker = document.querySelector("#modalKicker");
const caseDescriptions = {
  "The Voynich Manuscript": "A small manuscript sits in Yale's archive, full of invented-looking plants, strange stars and writing that has resisted interpretation for centuries. The case is less about a secret code than the question of whether it means anything at all.",
  "Why We Dream": "We spend roughly a third of our lives asleep and a portion of that dreaming. Researchers offer models involving memory, emotion and threat rehearsal, yet a definitive account remains elusive.",
  "The Lost Roman Dodecahedrons": "Dozens of hollow, twelve-sided Roman objects have appeared across Europe. Archaeologists have proposed measuring tools, calendar devices and knitting aids, but none fully explains every detail.",
  "The Internet's Quiet Corners": "Every network has hidden rooms: abandoned forums, isolated databases, deliberate communities and links that lead somewhere unexpected. The archive asks what we can learn from places without an audience.",
  "Your suggestion": "Riya will add details to this field note and begin asking the first questions."
};

function openModal(title, text, kicker = "OPEN CASE FILE") {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modalKicker.textContent = kicker;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-case").forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.case, caseDescriptions[button.dataset.case]));
});
document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

document.querySelectorAll(".question-card").forEach((card) => {
  card.addEventListener("click", () => openModal(card.dataset.question, "An open question worth investigating. Ask Riya to turn this into a full field note.", "CURIOSITY CARD"));
});

function scrollToForm(type) {
  const select = document.querySelector("#submissionType");
  if ([...select.options].some((option) => option.text === type)) select.value = type;
  document.querySelector("#leave-note").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.querySelector("#message").focus(), 700);
}

document.querySelector("#recommendBook").addEventListener("click", () => scrollToForm("Recommend a book"));
document.querySelector("#submitMystery").addEventListener("click", () => scrollToForm("Submit a mystery"));
document.querySelector("#suggestExplore").addEventListener("click", () => scrollToForm("Suggest something to explore"));
document.querySelector("#suggestTravel").addEventListener("click", () => scrollToForm("Suggest somewhere to travel"));

const form = document.querySelector("#visitorForm");
const formStatus = document.querySelector("#formStatus");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const submission = {
    type: data.get("type"),
    message: data.get("message"),
    name: data.get("name"),
    createdAt: new Date().toISOString()
  };
  const saved = JSON.parse(localStorage.getItem("riyaPortfolioSubmissions") || "[]");
  saved.push(submission);
  localStorage.setItem("riyaPortfolioSubmissions", JSON.stringify(saved));
  formStatus.textContent = "Filed safely. Thank you for leaving Riya a little spark.";
  form.reset();
});
