"use strict";

/* FALMEX ACADEMY - MICROBIOLOGY EXAM ENGINE */

const questionBank = [

/* CHAPTER 1: INTRODUCTION TO MICROBIOLOGY */

{
 chapter: 1, difficulty: "easy",
 question: "What is microbiology?",
 options: [
  "Study of rocks and minerals",
  "Study of microorganisms",
  "Study of human organs",
  "Study of weather"
 ],
 answer: 1,
 explanation: "Microbiology is the scientific study of microorganisms, including bacteria, archaea, fungi, protozoa, microscopic algae and viruses."
},
{
 chapter: 1, difficulty: "easy",
 question: "Which scientist is widely known as the father of microbiology?",
 options: [
  "Robert Hooke",
  "Louis Pasteur",
  "Antonie van Leeuwenhoek",
  "Alexander Fleming"
 ],
 answer: 2,
 explanation: "Antonie van Leeuwenhoek observed and described living microorganisms using microscopes he constructed."
},
{
 chapter: 1, difficulty: "medium",
 question: "Who developed the germ theory of disease through important experimental work?",
 options: [
  "Louis Pasteur and Robert Koch",
  "Charles Darwin and Gregor Mendel",
  "Isaac Newton and Galileo",
  "Watson and Crick"
 ],
 answer: 0,
 explanation: "Louis Pasteur and Robert Koch made major contributions to establishing the relationship between microorganisms and disease."
},
{
 chapter: 1, difficulty: "easy",
 question: "Which scientist developed the first widely used smallpox vaccine?",
 options: [
  "Edward Jenner",
  "Joseph Lister",
  "Robert Koch",
  "Paul Ehrlich"
 ],
 answer: 0,
 explanation: "Edward Jenner introduced vaccination against smallpox using material from cowpox lesions."
},
{
 chapter: 1, difficulty: "medium",
 question: "What is the main purpose of Koch's postulates?",
 options: [
  "To classify plants",
  "To establish a relationship between a microorganism and a disease",
  "To measure temperature",
  "To identify minerals"
 ],
 answer: 1,
 explanation: "Koch's postulates provide classical criteria for linking a particular microorganism to a particular infectious disease."
},
{
 chapter: 1, difficulty: "medium",
 question: "Which experiment challenged the theory of spontaneous generation?",
 options: [
  "Mendel's pea experiment",
  "Pasteur's swan-neck flask experiment",
  "Newton's prism experiment",
  "Darwin's finch observations"
 ],
 answer: 1,
 explanation: "Pasteur's swan-neck flask experiment demonstrated that microbial growth came from existing microorganisms in the environment, not spontaneous generation."
},
{
 chapter: 1, difficulty: "easy",
 question: "Which of the following is acellular?",
 options: ["Bacteria", "Fungi", "Viruses", "Protozoa"],
 answer: 2,
 explanation: "Viruses are acellular infectious agents. They require host cells for replication."
},
{
 chapter: 1, difficulty: "medium",
 question: "Which microorganism is generally classified as a prokaryote?",
 options: ["Amoeba", "Bacterium", "Yeast", "Paramecium"],
 answer: 1,
 explanation: "Bacteria are prokaryotic organisms that lack a membrane-bound nucleus."
},
{
 chapter: 1, difficulty: "easy",
 question: "Which branch of microbiology studies fungi?",
 options: ["Virology", "Mycology", "Bacteriology", "Parasitology"],
 answer: 1,
 explanation: "Mycology is the branch of biology concerned with fungi, including yeasts and molds."
},
{
 chapter: 1, difficulty: "hard",
 question: "Why are Koch's postulates not universally applicable to all infectious diseases?",
 options: [
  "All microorganisms are visible to the naked eye",
  "Some pathogens cannot be grown in artificial culture and some diseases have complex causes",
  "Microorganisms never cause disease",
  "All pathogens infect only plants"
 ],
 answer: 1,
 explanation: "Viruses require living host cells, some pathogens are difficult to culture, and some diseases involve multiple organisms or host factors."
},

/* CHAPTER 2: MICROBIAL CELL STRUCTURE AND FUNCTION */

{
 chapter: 2, difficulty: "easy",
 question: "Which structure contains the genetic material in a typical bacterial cell?",
 options: ["Nucleus", "Nucleoid", "Mitochondrion", "Golgi apparatus"],
 answer: 1,
 explanation: "The bacterial chromosome is located in the nucleoid region, which is not surrounded by a nuclear membrane."
},
{
 chapter: 2, difficulty: "medium",
 question: "What is the major component of most bacterial cell walls?",
 options: ["Cellulose", "Chitin", "Peptidoglycan", "Cholesterol"],
 answer: 2,
 explanation: "Peptidoglycan is a mesh-like polymer that provides strength and shape to most bacterial cell walls."
},
{
 chapter: 2, difficulty: "medium",
 question: "Which bacterial structure is primarily responsible for motility?",
 options: ["Capsule", "Flagellum", "Ribosome", "Cell wall"],
 answer: 1,
 explanation: "Flagella are rotating appendages that enable many bacteria to move."
},
{
 chapter: 2, difficulty: "easy",
 question: "What is the main function of bacterial ribosomes?",
 options: [
  "DNA storage",
  "Protein synthesis",
  "Energy storage",
  "Cell movement"
 ],
 answer: 1,
 explanation: "Bacterial 70S ribosomes translate messenger RNA into proteins."
},
{
 chapter: 2, difficulty: "medium",
 question: "Which structure can help bacteria resist phagocytosis?",
 options: ["Capsule", "Ribosome", "Nucleoid", "Cytoplasm"],
 answer: 0,
 explanation: "A capsule can protect bacteria from host immune defenses, including phagocytosis."
},
{
 chapter: 2, difficulty: "medium",
 question: "What is the major difference between Gram-positive and Gram-negative bacteria?",
 options: [
  "Gram-positive bacteria have no cell wall",
  "Gram-negative bacteria have a thick peptidoglycan layer",
  "Gram-positive bacteria have a thick peptidoglycan layer",
  "Both have identical cell envelopes"
 ],
 answer: 2,
 explanation: "Gram-positive bacteria have thick peptidoglycan, while Gram-negative bacteria have thin peptidoglycan and an outer membrane."
},
{
 chapter: 2, difficulty: "easy",
 question: "Which stain is used as the primary stain in Gram staining?",
 options: ["Safranin", "Crystal violet", "Methylene blue", "Acid fuchsin"],
 answer: 1,
 explanation: "Crystal violet is the primary stain. Iodine acts as the mordant, alcohol or acetone is the decolorizer, and safranin is the counterstain."
},
{
 chapter: 2, difficulty: "hard",
 question: "What is the main role of bacterial endospores?",
 options: [
  "Reproduction",
  "Photosynthesis",
  "Survival under unfavorable conditions",
  "Protein synthesis"
 ],
 answer: 2,
 explanation: "Endospores are highly resistant dormant survival structures produced by certain bacteria, especially species of Bacillus and Clostridium."
},
{
 chapter: 2, difficulty: "medium",
 question: "Which bacterial shape is described as spherical?",
 options: ["Bacillus", "Coccus", "Spirillum", "Vibrio"],
 answer: 1,
 explanation: "Cocci are spherical or approximately round bacterial cells."
},
{
 chapter: 2, difficulty: "medium",
 question: "What is the function of plasmids in many bacteria?",
 options: [
  "They are always essential chromosomes",
  "They carry additional genetic information",
  "They form the bacterial cell wall",
  "They produce flagella directly"
 ],
 answer: 1,
 explanation: "Plasmids are usually small, independently replicating DNA molecules that may carry genes such as antibiotic-resistance genes."
},

/* CHAPTER 3: MICROBIAL NUTRITION AND GROWTH */

{
 chapter: 3, difficulty: "easy",
 question: "What is a nutrient?",
 options: [
  "A substance required for growth and metabolism",
  "A type of microscope",
  "A bacterial disease",
  "A sterilization method"
 ],
 answer: 0,
 explanation: "Nutrients provide the materials and energy needed for microbial growth and cellular activities."
},
{
 chapter: 3, difficulty: "medium",
 question: "Which nutrient is commonly required in the greatest quantity by microorganisms?",
 options: ["Carbon", "Cobalt", "Zinc", "Copper"],
 answer: 0,
 explanation: "Carbon is a major structural element in cellular organic molecules and is required in relatively large amounts."
},
{
 chapter: 3, difficulty: "easy",
 question: "Which phase of the bacterial growth curve involves rapid cell division?",
 options: ["Lag phase", "Log phase", "Stationary phase", "Death phase"],
 answer: 1,
 explanation: "During the log or exponential phase, cells divide at a relatively constant and maximal rate under the given conditions."
},
{
 chapter: 3, difficulty: "medium",
 question: "Why do bacteria experience a lag phase after transfer to a new medium?",
 options: [
  "They immediately die",
  "They adapt to the new environment and synthesize necessary components",
  "They stop all metabolism permanently",
  "They form viruses"
 ],
 answer: 1,
 explanation: "During lag phase, cells adjust physiologically to the new environment before rapid population growth begins."
},
{
 chapter: 3, difficulty: "medium",
 question: "What happens during the stationary phase?",
 options: [
  "Cell division always stops completely",
  "The number of new cells is approximately balanced by the number of dying cells",
  "All cells immediately become spores",
  "Nutrients increase continuously"
 ],
 answer: 1,
 explanation: "In stationary phase, nutrient limitation and waste accumulation cause the rate of cell formation to approximately equal the rate of cell death."
},

/* CHAPTER 4: MICROBIAL METABOLISM */

{
 chapter: 4, difficulty: "easy",
 question: "What is metabolism?",
 options: [
  "All chemical reactions occurring in a cell",
  "Only cell division",
  "Only movement",
  "Only DNA replication"
 ],
 answer: 0,
 explanation: "Metabolism includes all cellular chemical reactions and is divided into catabolism and anabolism."
},
{
 chapter: 4, difficulty: "medium",
 question: "Which process breaks down complex molecules and releases energy?",
 options: ["Anabolism", "Catabolism", "Replication", "Translation"],
 answer: 1,
 explanation: "Catabolism breaks complex substances into simpler products and often releases energy."
},
{
 chapter: 4, difficulty: "easy",
 question: "What is the main energy currency of the cell?",
 options: ["DNA", "ATP", "RNA", "Cellulose"],
 answer: 1,
 explanation: "ATP stores and transfers usable energy for many cellular processes."
},
{
 chapter: 4, difficulty: "medium",
 question: "Which process produces ATP without using an electron transport chain?",
 options: ["Oxidative phosphorylation", "Substrate-level phosphorylation", "Photosynthesis only", "DNA replication"],
 answer: 1,
 explanation: "Substrate-level phosphorylation directly transfers a phosphate group from a metabolic intermediate to ADP."
},
{
 chapter: 4, difficulty: "hard",
 question: "What is the final electron acceptor in aerobic respiration?",
 options: ["Carbon dioxide", "Oxygen", "Glucose", "Nitrate in every case"],
 answer: 1,
 explanation: "In aerobic respiration, oxygen accepts electrons at the end of the electron transport chain and is reduced to water."
},

/* CHAPTER 5: MICROBIAL GENETICS AND MOLECULAR BIOLOGY */

{
 chapter: 5, difficulty: "easy",
 question: "What is the hereditary material in most cellular organisms?",
 options: ["Protein", "DNA", "Lipid", "Carbohydrate"],
 answer: 1,
 explanation: "DNA stores hereditary information in most cellular organisms."
},
{
 chapter: 5, difficulty: "medium",
 question: "What is transformation in bacteria?",
 options: [
  "Uptake of free DNA from the environment",
  "Transfer of DNA through a bacteriophage",
  "Transfer of DNA through direct cell contact",
  "Formation of an endospore"
 ],
 answer: 0,
 explanation: "Transformation occurs when a competent bacterial cell takes up free extracellular DNA."
},
{
 chapter: 5, difficulty: "medium",
 question: "Which process transfers bacterial DNA through bacteriophages?",
 options: ["Transformation", "Conjugation", "Transduction", "Translation"],
 answer: 2,
 explanation: "Transduction is bacteriophage-mediated transfer of bacterial genetic material."
},
{
 chapter: 5, difficulty: "medium",
 question: "What is bacterial conjugation?",
 options: [
  "DNA transfer through direct cell-to-cell contact",
  "DNA uptake from water",
  "Protein synthesis",
  "Cell wall breakdown"
 ],
 answer: 0,
 explanation: "Conjugation involves direct contact between bacterial cells and often uses a conjugative plasmid and transfer machinery."
},
{
 chapter: 5, difficulty: "easy",
 question: "Which enzyme synthesizes RNA from a DNA template?",
 options: ["DNA ligase", "RNA polymerase", "Amylase", "Protease"],
 answer: 1,
 explanation: "RNA polymerase carries out transcription by synthesizing RNA using DNA as a template."
},

/* CHAPTER 6: CONTROL OF MICROORGANISMS */

{
 chapter: 6, difficulty: "easy",
 question: "What is sterilization?",
 options: [
  "Removal of visible dirt only",
  "Destruction or removal of all forms of microbial life, including bacterial endospores",
  "Reduction of microbial numbers only",
  "Removal of unpleasant odors"
 ],
 answer: 1,
 explanation: "Sterilization eliminates or removes all forms of microbial life, including highly resistant bacterial endospores."
},
{
 chapter: 6, difficulty: "medium",
 question: "Which method commonly uses pressurized steam for sterilization?",
 options: ["Filtration", "Autoclaving", "Refrigeration", "Pasteurization"],
 answer: 1,
 explanation: "An autoclave uses saturated steam under pressure. A common cycle is 121°C at approximately 15 psi gauge pressure for a validated holding time, often 15 minutes, depending on the load."
},
{
 chapter: 6, difficulty: "easy",
 question: "What is disinfection?",
 options: [
  "Complete destruction of every endospore in all cases",
  "Elimination of many or most pathogenic microorganisms on inanimate objects",
  "Growth of bacteria",
  "Production of antibiotics"
 ],
 answer: 1,
 explanation: "Disinfection reduces or eliminates many pathogenic microorganisms on inanimate objects, but it does not necessarily destroy bacterial endospores."
},
{
 chapter: 6, difficulty: "medium",
 question: "Which factor can influence the effectiveness of antimicrobial treatment?",
 options: [
  "Microbial population size",
  "Exposure time",
  "Temperature",
  "All of the above"
 ],
 answer: 3,
 explanation: "Population size, exposure time, temperature, microbial resistance and the presence of organic matter can all influence antimicrobial effectiveness."
},
{
 chapter: 6, difficulty: "hard",
 question: "Why are bacterial endospores difficult to destroy?",
 options: [
  "They have no genetic material",
  "They possess protective structures and a highly dehydrated core",
  "They are actively dividing",
  "They contain chlorophyll"
 ],
 answer: 1,
 explanation: "Endospore resistance is associated with their dehydrated core, protective layers, DNA-protective proteins and other specialized features."
},

/* CHAPTER 7: APPLIED AND ENVIRONMENTAL MICROBIOLOGY */

{
 chapter: 7, difficulty: "easy",
 question: "What is applied microbiology?",
 options: [
  "Use of microorganisms and microbial knowledge for practical purposes",
  "Study of stars",
  "Study of rocks",
  "Study of weather patterns"
 ],
 answer: 0,
 explanation: "Applied microbiology uses microorganisms or their products in medicine, agriculture, industry, food production and environmental management."
},
{
 chapter: 7, difficulty: "medium",
 question: "Which microorganisms are especially important in biological nitrogen fixation?",
 options: [
  "Rhizobium species",
  "Human viruses",
  "Yeasts only",
  "All protozoa"
 ],
 answer: 0,
 explanation: "Rhizobium bacteria form symbiotic associations with legume roots and convert atmospheric nitrogen into biologically usable forms."
},
{
 chapter: 7, difficulty: "medium",
 question: "What is bioremediation?",
 options: [
  "Use of organisms to remove or detoxify environmental pollutants",
  "Production of artificial light",
  "Mechanical separation of rocks",
  "Destruction of all soil organisms"
 ],
 answer: 0,
 explanation: "Bioremediation uses microorganisms, plants or biological processes to reduce, remove or transform environmental contaminants."
},
{
 chapter: 7, difficulty: "easy",
 question: "Which microorganism is commonly used in bread fermentation?",
 options: ["Saccharomyces cerevisiae", "Plasmodium falciparum", "Mycobacterium tuberculosis", "Amoeba proteus"],
 answer: 0,
 explanation: "Saccharomyces cerevisiae, a yeast, ferments sugars and releases carbon dioxide that helps dough rise."
},
{
 chapter: 7, difficulty: "hard",
 question: "Why are decomposer microorganisms important in ecosystems?",
 options: [
  "They prevent all nutrient cycling",
  "They break down organic matter and recycle nutrients",
  "They eliminate photosynthesis",
  "They convert all oxygen into nitrogen"
 ],
 answer: 1,
 explanation: "Decomposer microorganisms break down dead organisms and organic waste, releasing nutrients that can be reused by other organisms."
}

];

questionBank.push(...(window.microbiologyExtraQuestions || []));
questionBank.push(...(window.microbiologyExtraQuestions2 || []));
questionBank.push(...(window.microbiologyExtraQuestions3 || []));
questionBank.push(...(window.microbiologyExtraQuestions4 || []));

/* EXAM ENGINE */

const $ = id => document.getElementById(id);

let examQuestions = [];
let answers = {};
let currentQuestion = 0;
let startTime = 0;
let timerInterval = null;
let submitted = false;

function shuffle(array) {
 const copy = [...array];
 for (let i = copy.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [copy[i], copy[j]] = [copy[j], copy[i]];
 }
 return copy;
}

function startExam() {
 const chapter = $("chapterSelect").value;
 const difficulty = $("difficultySelect").value;
 const count = $("questionCount").value;

 let selected = questionBank.filter(q => {
  const chapterMatch = chapter === "all" || q.chapter === Number(chapter);
  const difficultyMatch = difficulty === "all" || q.difficulty === difficulty;
  return chapterMatch && difficultyMatch;
 });

 if (!selected.length) {
  alert("No questions are available for this selection yet.");
  return;
 }

 examQuestions = shuffle(selected);

 if (count !== "all") {
  examQuestions = examQuestions.slice(0, Number(count));
 }

 answers = {};
 currentQuestion = 0;
 submitted = false;
 startTime = Date.now();

 $("welcomeScreen").classList.add("hidden");
 $("resultScreen").classList.add("hidden");
 $("examScreen").classList.remove("hidden");

 renderQuestion();
 startTimer();
}

function renderQuestion() {
 const q = examQuestions[currentQuestion];

 $("questionCounter").textContent =
  `Question ${currentQuestion + 1} of ${examQuestions.length}`;

 $("progressBar").style.width =
  `${((currentQuestion + 1) / examQuestions.length) * 100}%`;

 const letters = ["A", "B", "C", "D"];

 $("questionArea").innerHTML = `
  <div class="question-meta">
   CHAPTER ${q.chapter} · ${q.difficulty.toUpperCase()}
  </div>
  <h2>${currentQuestion + 1}. ${q.question}</h2>
  <div class="options-list">
   ${q.options.map((option, index) => `
    <label class="option ${answers[currentQuestion] === index ? "selected" : ""}">
     <input type="radio" name="answer"
      value="${index}"
      ${answers[currentQuestion] === index ? "checked" : ""}>
     <span><strong>${letters[index]}.</strong> ${option}</span>
    </label>
   `).join("")}
  </div>
 `;

 document.querySelectorAll('input[name="answer"]').forEach(input => {
  input.addEventListener("change", event => {
   answers[currentQuestion] = Number(event.target.value);
   renderQuestion();
  });
 });

 $("previousBtn").disabled = currentQuestion === 0;

 const last = currentQuestion === examQuestions.length - 1;
 $("nextBtn").classList.toggle("hidden", last);
 $("submitBtn").classList.toggle("hidden", !last);
}

function startTimer() {
 clearInterval(timerInterval);

 timerInterval = setInterval(() => {
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  $("timer").textContent =
   `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
 }, 1000);
}

function showResult() {
 if (submitted) return;

 submitted = true;
 clearInterval(timerInterval);

 let correct = 0;
 let unanswered = 0;

 examQuestions.forEach((q, index) => {
  if (answers[index] === undefined) unanswered++;
  else if (answers[index] === q.answer) correct++;
 });

 const total = examQuestions.length;
 const wrong = total - correct - unanswered;
 const percentage = Math.round((correct / total) * 100);
 const elapsed = Math.floor((Date.now() - startTime) / 1000);
 const duration = `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`;

 $("examScreen").classList.add("hidden");
 $("resultScreen").classList.remove("hidden");

 $("scoreDisplay").textContent = `${percentage}%`;

 $("resultDetails").innerHTML = `
  <p><strong>${correct}</strong> Correct ·
  <strong>${wrong}</strong> Incorrect ·
  <strong>${unanswered}</strong> Unanswered</p>
  <p>${correct} out of ${total} questions · Time: ${duration}</p>
  <p>${percentage >= 80 ? "Excellent performance!" :
       percentage >= 60 ? "Good work. Keep improving!" :
       "Review the explanations and strengthen your understanding."}</p>
 `;

 const letters = ["A", "B", "C", "D"];

 $("answerReview").innerHTML = `
  <h2 style="margin:25px 0 15px">Detailed Answer Review</h2>
  ${examQuestions.map((q, index) => {
   const userAnswer = answers[index];
   const isCorrect = userAnswer === q.answer;

   return `
    <article class="review-item ${isCorrect ? "correct" : ""}">
     <p><strong>Q${index + 1}. ${q.question}</strong></p>
     <p class="${isCorrect ? "correct-text" : "wrong-text"}">
      Your answer: ${userAnswer === undefined ?
       "Not answered" : letters[userAnswer] + ". " + q.options[userAnswer]}
     </p>
     <p class="correct-text">
      Correct answer: ${letters[q.answer]}. ${q.options[q.answer]}
     </p>
     <p class="explanation"><strong>Explanation:</strong> ${q.explanation}</p>
    </article>
   `;
  }).join("")}
 `;

 window.scrollTo({ top: 0, behavior: "smooth" });
}

$("startExam").addEventListener("click", startExam);

$("previousBtn").addEventListener("click", () => {
 if (currentQuestion > 0) {
  currentQuestion--;
  renderQuestion();
 }
});

$("nextBtn").addEventListener("click", () => {
 if (currentQuestion < examQuestions.length - 1) {
  currentQuestion++;
  renderQuestion();
 }
});

$("submitBtn").addEventListener("click", () => {
 const unanswered = examQuestions.length - Object.keys(answers).length;

 if (unanswered > 0) {
  const confirmSubmit = confirm(
   `You have ${unanswered} unanswered question(s). Submit anyway?`
  );
  if (!confirmSubmit) return;
 }

 showResult();
});

$("retryBtn").addEventListener("click", () => {
 clearInterval(timerInterval);
 $("resultScreen").classList.add("hidden");
 $("welcomeScreen").classList.remove("hidden");
 window.scrollTo({ top: 0, behavior: "smooth" });
});

console.log(
 `FALMEX Microbiology Exam Engine loaded: ${questionBank.length} questions.`
);
