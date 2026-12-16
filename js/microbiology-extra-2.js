"use strict";

window.microbiologyExtraQuestions2 = [

/* CHAPTER 1 */

{
 chapter: 1, difficulty: "easy",
 question: "Which field of microbiology focuses on the study of bacteria?",
 options: ["Virology", "Bacteriology", "Mycology", "Phycology"],
 answer: 1,
 explanation: "Bacteriology is the branch of microbiology concerned with bacteria, including their structure, classification, physiology and importance."
},
{
 chapter: 1, difficulty: "medium",
 question: "What is aseptic technique?",
 options: [
  "A method of encouraging contamination",
  "Practices used to prevent unwanted microbial contamination",
  "A method of staining bacterial cells",
  "A process of increasing microbial growth"
 ],
 answer: 1,
 explanation: "Aseptic technique includes procedures that prevent contamination of cultures, equipment, laboratory workers and the environment."
},
{
 chapter: 1, difficulty: "hard",
 question: "Which statement best explains the importance of pure culture techniques?",
 options: [
  "They allow the study of a single microbial species without other contaminating organisms",
  "They always produce genetically identical organisms",
  "They eliminate the need for microscopy",
  "They make every microorganism pathogenic"
 ],
 answer: 0,
 explanation: "A pure culture contains one microbial species or strain and allows reliable investigation of its characteristics."
},

/* CHAPTER 2 */

{
 chapter: 2, difficulty: "easy",
 question: "Which structure is absent in typical bacterial cells?",
 options: ["Plasma membrane", "Cytoplasm", "Membrane-bound nucleus", "Ribosomes"],
 answer: 2,
 explanation: "Bacteria are prokaryotes and do not possess a membrane-bound nucleus."
},
{
 chapter: 2, difficulty: "medium",
 question: "Which bacterial structure is mainly responsible for maintaining cell shape and preventing osmotic lysis?",
 options: ["Cell wall", "Ribosome", "Plasmid", "Flagellum"],
 answer: 0,
 explanation: "The bacterial cell wall provides structural support, maintains cell shape and protects against osmotic pressure."
},
{
 chapter: 2, difficulty: "hard",
 question: "Which statement about bacterial endospores is correct?",
 options: [
  "They are reproductive structures that increase cell number",
  "They are dormant survival structures formed by certain bacteria",
  "They are found in all bacterial species",
  "They are identical to viral capsids"
 ],
 answer: 1,
 explanation: "Endospores are specialized dormant structures that help certain bacteria survive harsh conditions. One vegetative cell generally forms one endospore."
},

/* CHAPTER 3 */

{
 chapter: 3, difficulty: "easy",
 question: "Which term describes microorganisms that require oxygen for growth?",
 options: ["Obligate aerobes", "Obligate anaerobes", "Fermenters only", "Psychrophiles"],
 answer: 0,
 explanation: "Obligate aerobes require oxygen for growth and use aerobic respiration."
},
{
 chapter: 3, difficulty: "medium",
 question: "Which organism can grow in the presence or absence of oxygen?",
 options: [
  "Obligate aerobe",
  "Obligate anaerobe",
  "Facultative anaerobe",
  "Microaerophile"
 ],
 answer: 2,
 explanation: "Facultative anaerobes can grow with or without oxygen, usually growing more efficiently when oxygen is available."
},
{
 chapter: 3, difficulty: "hard",
 question: "A bacterial population increases from 500 cells to 4,000 cells. How many generations have occurred under ideal binary fission?",
 options: ["2", "3", "4", "5"],
 answer: 1,
 explanation: "N = N0 × 2^n. Therefore 4000 = 500 × 2^n; 8 = 2^3, so three generations occurred."
},

/* CHAPTER 4 */

{
 chapter: 4, difficulty: "easy",
 question: "Which metabolic process builds complex molecules from simpler substances?",
 options: ["Catabolism", "Anabolism", "Fermentation", "Glycolysis"],
 answer: 1,
 explanation: "Anabolism uses energy and simple precursors to synthesize complex cellular molecules."
},
{
 chapter: 4, difficulty: "medium",
 question: "What is the primary role of NAD+ in cellular metabolism?",
 options: [
  "It acts as an electron carrier",
  "It forms the bacterial capsule",
  "It digests cell walls",
  "It stores hereditary information"
 ],
 answer: 0,
 explanation: "NAD+ accepts electrons during oxidation reactions and becomes NADH, which can transfer reducing power to other reactions."
},
{
 chapter: 4, difficulty: "hard",
 question: "What is chemiosmosis?",
 options: [
  "Movement of DNA through a membrane",
  "ATP synthesis driven by movement of protons down an electrochemical gradient",
  "Breakdown of proteins into amino acids",
  "Movement of bacteria using flagella"
 ],
 answer: 1,
 explanation: "Chemiosmosis uses the energy stored in a proton motive force to drive ATP synthesis through ATP synthase."
},

/* CHAPTER 5 */

{
 chapter: 5, difficulty: "easy",
 question: "What is a gene?",
 options: [
  "A segment of genetic material that contributes to a functional product",
  "A type of bacterial cell wall",
  "A microbial nutrient",
  "A type of microscope"
 ],
 answer: 0,
 explanation: "A gene is a DNA sequence that contains information for producing a functional RNA or, commonly, a protein through expression."
},
{
 chapter: 5, difficulty: "medium",
 question: "Which process converts information in mRNA into a polypeptide?",
 options: ["Replication", "Transcription", "Translation", "Transformation"],
 answer: 2,
 explanation: "Translation occurs at ribosomes, where the nucleotide sequence of mRNA is used to determine the amino acid sequence of a polypeptide."
},
{
 chapter: 5, difficulty: "hard",
 question: "What is the likely effect of a frameshift mutation caused by insertion of one nucleotide into a coding sequence?",
 options: [
  "It shifts the reading frame downstream of the insertion",
  "It always has no effect",
  "It changes only the DNA's physical shape without affecting coding",
  "It prevents DNA replication in every case"
 ],
 answer: 0,
 explanation: "An insertion or deletion not in a multiple of three can shift the reading frame, changing many downstream codons."
},

/* CHAPTER 6 */

{
 chapter: 6, difficulty: "easy",
 question: "Which process reduces the number of microorganisms in milk using controlled heat treatment?",
 options: ["Pasteurization", "Conjugation", "Transduction", "Incubation"],
 answer: 0,
 explanation: "Pasteurization uses controlled heating to reduce pathogens and spoilage microorganisms in foods such as milk. It is not sterilization."
},
{
 chapter: 6, difficulty: "medium",
 question: "Which term describes the use of chemical agents on living tissue to reduce microbial populations?",
 options: ["Antisepsis", "Sterilization", "Incineration", "Filtration"],
 answer: 0,
 explanation: "Antisepsis uses antimicrobial chemicals on living tissues to reduce or inhibit microorganisms."
},
{
 chapter: 6, difficulty: "hard",
 question: "Which statement best distinguishes bacteriostatic from bactericidal agents?",
 options: [
  "Bacteriostatic agents inhibit bacterial growth, while bactericidal agents kill bacteria",
  "Both always destroy endospores",
  "Bactericidal agents only slow growth",
  "Bacteriostatic agents always kill every bacterial cell"
 ],
 answer: 0,
 explanation: "Bacteriostatic agents inhibit bacterial multiplication, whereas bactericidal agents kill bacteria under specified conditions."
},

/* CHAPTER 7 */

{
 chapter: 7, difficulty: "easy",
 question: "Which microorganism is commonly used in yogurt production?",
 options: [
  "Lactobacillus delbrueckii subsp. bulgaricus",
  "Plasmodium falciparum",
  "Mycobacterium tuberculosis",
  "Bacillus anthracis"
 ],
 answer: 0,
 explanation: "Lactobacillus delbrueckii subsp. bulgaricus is a lactic acid bacterium used with Streptococcus thermophilus in traditional yogurt fermentation."
},
{
 chapter: 7, difficulty: "medium",
 question: "What is the main ecological role of nitrogen-fixing microorganisms?",
 options: [
  "Converting atmospheric nitrogen into biologically usable nitrogen compounds",
  "Converting all soil nitrogen into oxygen",
  "Preventing plant growth",
  "Destroying all organic matter"
 ],
 answer: 0,
 explanation: "Nitrogen-fixing microorganisms convert atmospheric nitrogen gas into ammonia or related biologically available forms."
},
{
 chapter: 7, difficulty: "hard",
 question: "Which microbial process converts nitrate into gaseous nitrogen compounds under suitable conditions?",
 options: ["Nitrification", "Denitrification", "Ammonification", "Nitrogen fixation"],
 answer: 1,
 explanation: "Denitrification is a microbial process that reduces nitrate or nitrite to gaseous nitrogen compounds, often under low-oxygen conditions."
}

];
