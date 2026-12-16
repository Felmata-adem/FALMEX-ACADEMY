"use strict";

window.microbiologyExtraQuestions = [

/* CHAPTER 1: INTRODUCTION TO MICROBIOLOGY */

{
 chapter: 1, difficulty: "medium",
 question: "Which statement best distinguishes prokaryotic cells from eukaryotic cells?",
 options: [
  "Prokaryotes lack a membrane-bound nucleus",
  "Prokaryotes always lack DNA",
  "Eukaryotes have no ribosomes",
  "Eukaryotes are always unicellular"
 ],
 answer: 0,
 explanation: "Prokaryotic cells lack a membrane-bound nucleus and membrane-bound organelles. Their DNA is located in a nucleoid region."
},
{
 chapter: 1, difficulty: "hard",
 question: "Which statement about viruses is scientifically correct?",
 options: [
  "They reproduce independently by binary fission",
  "They contain both ribosomes and mitochondria",
  "They replicate only inside suitable host cells",
  "All viruses contain DNA and RNA together as their genome"
 ],
 answer: 2,
 explanation: "Viruses are obligate intracellular infectious agents. Their genomes contain either DNA or RNA, not both as the viral genome."
},
{
 chapter: 1, difficulty: "medium",
 question: "What is the central contribution of Robert Koch to medical microbiology?",
 options: [
  "Discovery of penicillin",
  "Development of methods linking specific microbes to specific diseases",
  "Discovery of the DNA double helix",
  "Invention of the electron microscope"
 ],
 answer: 1,
 explanation: "Robert Koch developed important methods for isolating pathogens and established classical postulates linking particular microorganisms to particular diseases."
},

/* CHAPTER 2: MICROBIAL CELL STRUCTURE */

{
 chapter: 2, difficulty: "medium",
 question: "Which component is characteristic of the outer membrane of Gram-negative bacteria?",
 options: [
  "Lipopolysaccharide",
  "Teichoic acid as its major outer-membrane component",
  "Chitin",
  "Cellulose"
 ],
 answer: 0,
 explanation: "The outer membrane of Gram-negative bacteria contains lipopolysaccharide (LPS), which includes lipid A, a core polysaccharide and an O antigen."
},
{
 chapter: 2, difficulty: "hard",
 question: "What is the function of the bacterial plasma membrane?",
 options: [
  "It stores all genetic information",
  "It controls transport and supports important energy-related processes",
  "It forms the bacterial chromosome",
  "It always produces a capsule"
 ],
 answer: 1,
 explanation: "The plasma membrane regulates movement of substances and supports processes such as electron transport and ATP generation in many bacteria."
},
{
 chapter: 2, difficulty: "medium",
 question: "Which structure is primarily involved in bacterial attachment to surfaces?",
 options: [
  "Fimbriae",
  "Nucleoid",
  "Endospore core",
  "Ribosome"
 ],
 answer: 0,
 explanation: "Fimbriae are short, hair-like appendages that commonly help bacteria attach to host tissues and other surfaces."
},

/* CHAPTER 3: MICROBIAL NUTRITION AND GROWTH */

{
 chapter: 3, difficulty: "medium",
 question: "An organism that obtains energy from light and carbon from carbon dioxide is called a:",
 options: [
  "Photoautotroph",
  "Chemoheterotroph",
  "Photoheterotroph",
  "Chemoautotroph"
 ],
 answer: 0,
 explanation: "Photoautotrophs use light as their energy source and carbon dioxide as their principal carbon source."
},
{
 chapter: 3, difficulty: "hard",
 question: "A bacterial culture doubles every 30 minutes. Starting with 100 cells, how many cells are expected after 2 hours under ideal exponential growth?",
 options: ["400", "800", "1,600", "3,200"],
 answer: 2,
 explanation: "Two hours contain four 30-minute generations. N = N0 × 2^n = 100 × 2^4 = 1,600 cells."
},
{
 chapter: 3, difficulty: "medium",
 question: "Which group of microorganisms grows best at very high temperatures?",
 options: [
  "Psychrophiles",
  "Mesophiles",
  "Thermophiles",
  "Psychrotrophs"
 ],
 answer: 2,
 explanation: "Thermophiles are microorganisms adapted to high-temperature environments. Hyperthermophiles grow optimally at even higher temperatures."
},

/* CHAPTER 4: MICROBIAL METABOLISM */

{
 chapter: 4, difficulty: "medium",
 question: "What is the primary purpose of glycolysis?",
 options: [
  "To convert glucose into pyruvate while generating ATP and NADH",
  "To convert proteins directly into DNA",
  "To synthesize peptidoglycan",
  "To produce oxygen from water"
 ],
 answer: 0,
 explanation: "Glycolysis breaks one glucose molecule into two pyruvate molecules, producing a net gain of two ATP and two NADH."
},
{
 chapter: 4, difficulty: "hard",
 question: "Which statement correctly describes fermentation?",
 options: [
  "It always requires oxygen",
  "It uses an organic molecule as the final electron acceptor",
  "It always produces more ATP than aerobic respiration",
  "It requires a mitochondrial electron transport chain"
 ],
 answer: 1,
 explanation: "Fermentation uses an organic molecule, often a derivative of pyruvate, as the final electron acceptor and regenerates NAD+."
},
{
 chapter: 4, difficulty: "medium",
 question: "What is the role of enzymes in microbial metabolism?",
 options: [
  "They increase activation energy",
  "They act as biological catalysts and lower activation energy",
  "They permanently change the equilibrium of reactions",
  "They are consumed in every reaction"
 ],
 answer: 1,
 explanation: "Enzymes accelerate biochemical reactions by lowering activation energy without being consumed. They do not change the reaction's equilibrium position."
},

/* CHAPTER 5: MICROBIAL GENETICS */

{
 chapter: 5, difficulty: "medium",
 question: "During DNA replication, which enzyme separates the two DNA strands?",
 options: ["DNA ligase", "Helicase", "RNA polymerase", "Protease"],
 answer: 1,
 explanation: "DNA helicase unwinds the double helix by separating complementary DNA strands."
},
{
 chapter: 5, difficulty: "hard",
 question: "A mutation that changes a codon into a stop codon is called a:",
 options: [
  "Silent mutation",
  "Missense mutation",
  "Nonsense mutation",
  "Neutral insertion"
 ],
 answer: 2,
 explanation: "A nonsense mutation converts a codon specifying an amino acid into a stop codon, potentially producing a shortened protein."
},
{
 chapter: 5, difficulty: "medium",
 question: "What is the main function of messenger RNA (mRNA)?",
 options: [
  "To carry genetic instructions from DNA to ribosomes",
  "To form the bacterial cell wall",
  "To digest proteins",
  "To store energy as ATP"
 ],
 answer: 0,
 explanation: "Messenger RNA carries coding information transcribed from DNA to ribosomes, where it guides protein synthesis."
},

/* CHAPTER 6: CONTROL OF MICROORGANISMS */

{
 chapter: 6, difficulty: "medium",
 question: "Which method is most appropriate for sterilizing a heat-sensitive liquid that cannot be heated?",
 options: [
  "Membrane filtration",
  "Direct flaming",
  "Dry heat treatment",
  "Boiling for a few seconds"
 ],
 answer: 0,
 explanation: "Membrane filtration physically removes microorganisms from heat-sensitive liquids. The filter pore size must be appropriate for the organisms being removed."
},
{
 chapter: 6, difficulty: "hard",
 question: "What is the decimal reduction time (D-value) at a specified temperature?",
 options: [
  "Time required to double a microbial population",
  "Time required to reduce a microbial population by 90%",
  "Temperature at which all organisms begin to grow",
  "Time required for a culture to enter lag phase"
 ],
 answer: 1,
 explanation: "The D-value is the time required at a specified temperature and under specified conditions to reduce a microbial population by one logarithmic unit, or 90%."
},
{
 chapter: 6, difficulty: "medium",
 question: "Why is alcohol generally not considered a reliable sterilizing agent for bacterial endospores?",
 options: [
  "It cannot evaporate",
  "It does not reliably destroy bacterial endospores",
  "It always stimulates spore germination",
  "It only works at freezing temperatures"
 ],
 answer: 1,
 explanation: "Alcohols are useful disinfectants against many vegetative microorganisms but are not reliably sporicidal."
},

/* CHAPTER 7: APPLIED AND ENVIRONMENTAL MICROBIOLOGY */

{
 chapter: 7, difficulty: "medium",
 question: "Which microbial process is essential in conventional biological wastewater treatment?",
 options: [
  "Microbial degradation of organic matter",
  "Conversion of all water into oxygen",
  "Complete removal of all dissolved minerals",
  "Prevention of all microbial activity"
 ],
 answer: 0,
 explanation: "Microbial communities break down biodegradable organic matter in wastewater, helping reduce pollution before discharge or reuse."
},
{
 chapter: 7, difficulty: "hard",
 question: "Which statement best describes nitrification in the nitrogen cycle?",
 options: [
  "Conversion of nitrate into nitrogen gas",
  "Oxidation of ammonia or ammonium to nitrite and then nitrate",
  "Conversion of atmospheric nitrogen directly into proteins by animals",
  "Conversion of proteins into atmospheric oxygen"
 ],
 answer: 1,
 explanation: "Nitrification is an aerobic microbial process in which ammonia/ammonium is oxidized to nitrite and then nitrate by specialized microorganisms."
},
{
 chapter: 7, difficulty: "medium",
 question: "Which microbial product is widely used in the production of many antibiotics?",
 options: [
  "Secondary metabolites",
  "Peptidoglycan only",
  "Chlorophyll",
  "Cellulose fibers"
 ],
 answer: 0,
 explanation: "Many antibiotics are secondary metabolites produced by microorganisms, often during particular growth conditions or stages."
}

];
