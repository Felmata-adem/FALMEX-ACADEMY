(() => {
  if (typeof notesData === "undefined" || !notesData.microbiology) {
    console.error("FALMEX ACADEMY: Microbiology course data was not found.");
    return;
  }

  const course = notesData.microbiology;

  course.chapters[0] = {
    title: "Chapter 1: Introduction to Microbiology",
    content: `
<h2>CHAPTER 1: INTRODUCTION TO MICROBIOLOGY</h2>

<h3>1.1 Definition of Microbiology</h3>
<p><strong>Microbiology</strong> is the scientific study of microorganisms, which are organisms or biological agents that are generally too small to be observed clearly with the unaided human eye.</p>

<p>The term microbiology comes from three Greek words:</p>
<ul>
<li><strong>Micro:</strong> Small.</li>
<li><strong>Bios:</strong> Life.</li>
<li><strong>Logos:</strong> Study or science.</li>
</ul>

<p>Therefore, microbiology literally means the science or study of microscopic life.</p>

<h4>Importance of Microbiology</h4>
<ul>
<li>Explains the causes and transmission of infectious diseases.</li>
<li>Helps develop vaccines, antibiotics and diagnostic methods.</li>
<li>Improves food production through fermentation.</li>
<li>Explains decomposition and nutrient cycling.</li>
<li>Supports agriculture through nitrogen fixation and soil fertility.</li>
<li>Helps treat wastewater and manage environmental pollution.</li>
<li>Supports biotechnology and genetic engineering.</li>
</ul>

<h3>1.2 Scope and Branches of Microbiology</h3>
<p>Microbiology is a broad scientific discipline that studies microorganisms, their structures, physiology, genetics, ecology and applications.</p>

<h4>Major Branches</h4>
<ol>
<li><strong>Bacteriology:</strong> Study of bacteria.</li>
<li><strong>Virology:</strong> Study of viruses.</li>
<li><strong>Mycology:</strong> Study of fungi.</li>
<li><strong>Protozoology:</strong> Study of protozoa.</li>
<li><strong>Phycology:</strong> Study of algae.</li>
<li><strong>Microbial physiology:</strong> Study of microbial functions and activities.</li>
<li><strong>Microbial genetics:</strong> Study of heredity and genetic variation in microorganisms.</li>
<li><strong>Microbial ecology:</strong> Study of microorganisms and their interactions with the environment.</li>
<li><strong>Medical microbiology:</strong> Study of microorganisms associated with human diseases.</li>
<li><strong>Industrial microbiology:</strong> Application of microorganisms in industrial production.</li>
<li><strong>Food microbiology:</strong> Study of microorganisms in food production, preservation and spoilage.</li>
<li><strong>Environmental microbiology:</strong> Study of microorganisms in soil, water, air and other environments.</li>
</ol>

<h3>1.3 General Characteristics of Microorganisms</h3>
<p>Microorganisms are extremely diverse. They differ in size, structure, nutrition, reproduction and ecological functions.</p>
<ul>
<li>Most are microscopic, although some microbial organisms can be seen without a microscope.</li>
<li>They occur in soil, water, air, food and living organisms.</li>
<li>Some are unicellular, while others are multicellular or acellular.</li>
<li>They show different nutritional strategies, including autotrophic and heterotrophic nutrition.</li>
<li>Many reproduce rapidly under favorable conditions.</li>
<li>Some survive extreme environmental conditions.</li>
<li>They play essential roles in ecosystems.</li>
<li>Some cause diseases, while many are harmless or beneficial.</li>
</ul>

<h3>1.4 Historical Development of Microbiology</h3>
<p>The development of microbiology depended on improvements in microscopy, experimental methods and scientific understanding of disease.</p>

<h4>Important Scientists and Their Contributions</h4>
<ul>
<li><strong>Robert Hooke (1665):</strong> Published observations of microscopic structures in cork and used the term cell.</li>
<li><strong>Antonie van Leeuwenhoek:</strong> Observed bacteria and protozoa using powerful simple microscopes. He described these organisms as animalcules.</li>
<li><strong>Francesco Redi:</strong> Conducted experiments that challenged spontaneous generation using meat and covered containers.</li>
<li><strong>John Needham:</strong> Performed broth experiments and interpreted microbial growth as support for spontaneous generation.</li>
<li><strong>Lazzaro Spallanzani:</strong> Demonstrated that properly boiled and sealed broth could remain free of microbial growth.</li>
<li><strong>Louis Pasteur:</strong> Used the swan-neck flask experiment to provide strong evidence against spontaneous generation. He also contributed to germ theory and pasteurization.</li>
<li><strong>Robert Koch:</strong> Established important methods linking specific microorganisms with specific diseases and developed Koch's postulates.</li>
<li><strong>Joseph Lister:</strong> Introduced antiseptic surgical practices based on germ theory.</li>
<li><strong>Edward Jenner:</strong> Developed an early successful vaccination method against smallpox.</li>
<li><strong>Alexander Fleming:</strong> Discovered penicillin in 1928.</li>
<li><strong>Martinus Beijerinck:</strong> Contributed to the development of virology and enrichment culture techniques.</li>
<li><strong>Sergei Winogradsky:</strong> Advanced the study of microbial ecology and chemolithotrophy.</li>
</ul>

<h3>1.5 Spontaneous Generation and Biogenesis</h3>

<h4>Spontaneous Generation</h4>
<p>Spontaneous generation was the historical belief that living organisms could arise directly from non-living matter under ordinary conditions.</p>
<p>For example, some people believed that maggots developed spontaneously from decaying meat.</p>

<h4>Biogenesis</h4>
<p><strong>Biogenesis</strong> is the principle that living organisms arise from pre-existing living organisms through biological reproduction.</p>

<h4>Pasteur's Swan-Neck Flask Experiment</h4>
<p>Louis Pasteur designed an experiment using flasks with long curved necks.</p>
<ol>
<li>He placed nutrient broth inside the flasks.</li>
<li>He boiled the broth to kill existing microorganisms.</li>
<li>Air could enter through the curved neck.</li>
<li>Dust and airborne microorganisms became trapped in the curved portion.</li>
<li>The broth remained free of microbial growth while contamination was prevented.</li>
<li>When the flask was tilted so broth contacted trapped dust, microbial growth appeared.</li>
</ol>

<p><strong>Conclusion:</strong> Microbial growth came from microorganisms present in the environment rather than spontaneous generation from the broth.</p>

<h3>1.6 Germ Theory of Disease</h3>
<p>The germ theory of disease states that many infectious diseases are caused by microorganisms that enter a susceptible host, multiply and interfere with normal body functions.</p>

<p>Microorganisms associated with disease are called <strong>pathogens</strong>.</p>

<h4>Important Concepts</h4>
<ul>
<li><strong>Pathogenicity:</strong> Ability of an organism to cause disease.</li>
<li><strong>Virulence:</strong> Degree of pathogenicity or severity of disease-causing ability.</li>
<li><strong>Infection:</strong> Entry and multiplication of an infectious agent in a host.</li>
<li><strong>Host:</strong> An organism that provides conditions for another organism to live or multiply.</li>
<li><strong>Transmission:</strong> Spread of an infectious agent from one source or host to another.</li>
</ul>

<h3>1.7 Koch's Postulates</h3>
<p>Robert Koch proposed a set of criteria to help establish a causal relationship between a microorganism and a particular disease.</p>

<ol>
<li>The suspected microorganism should be present in organisms suffering from the disease and generally absent from healthy organisms.</li>
<li>The microorganism should be isolated from the diseased host and grown in pure culture.</li>
<li>The cultured microorganism should cause the same disease when introduced into a susceptible healthy experimental host.</li>
<li>The same microorganism should be re-isolated from the experimentally infected host and identified.</li>
</ol>

<h4>Limitations of Koch's Postulates</h4>
<ul>
<li>Some pathogens cannot be grown in artificial laboratory culture.</li>
<li>Some diseases are caused by multiple microorganisms.</li>
<li>Some healthy people can carry pathogens without showing symptoms.</li>
<li>Some pathogens infect only humans, making experimental testing difficult or unethical.</li>
<li>Viruses require living cells for replication.</li>
</ul>

<h3>1.8 Major Groups of Microorganisms</h3>

<h4>1. Bacteria</h4>
<p>Bacteria are unicellular prokaryotic organisms. They lack a membrane-bound nucleus and membrane-bound organelles. Most reproduce through binary fission.</p>
<p>Examples include <em>Escherichia coli</em>, <em>Bacillus subtilis</em> and <em>Streptococcus</em> species.</p>

<h4>2. Archaea</h4>
<p>Archaea are unicellular prokaryotes that form a distinct domain of life. Their cell membranes and molecular machinery differ from those of bacteria. Some live in extreme environments, while others occur in ordinary habitats.</p>

<h4>3. Fungi</h4>
<p>Fungi are eukaryotic organisms. They include unicellular yeasts and multicellular molds. Their cell walls commonly contain chitin.</p>

<h4>4. Protozoa</h4>
<p>Protozoa are diverse, mostly unicellular eukaryotic organisms. Many obtain nutrients by ingesting or absorbing organic materials. Some are parasites.</p>

<h4>5. Algae</h4>
<p>Microscopic algae are photosynthetic eukaryotic organisms that commonly occur in aquatic environments. They contribute to oxygen production and primary productivity.</p>

<h4>6. Viruses</h4>
<p>Viruses are acellular infectious agents containing DNA or RNA surrounded by a protein coat. Some also have a lipid envelope. They replicate only inside suitable host cells.</p>

<h4>7. Viroids</h4>
<p>Viroids are small infectious agents consisting of short circular RNA molecules without a protein coat. They are known mainly as plant pathogens.</p>

<h4>8. Prions</h4>
<p>Prions are infectious misfolded proteins that can cause abnormal folding of normal proteins and lead to certain neurological diseases.</p>

<h3>1.9 Prokaryotic and Eukaryotic Cells</h3>

<table border="1" cellpadding="8" cellspacing="0">
<tr><th>Feature</th><th>Prokaryotic cells</th><th>Eukaryotic cells</th></tr>
<tr><td>Nucleus</td><td>No membrane-bound nucleus</td><td>Membrane-bound nucleus</td></tr>
<tr><td>DNA</td><td>Usually circular chromosome</td><td>Linear chromosomes</td></tr>
<tr><td>Organelles</td><td>No membrane-bound organelles</td><td>Membrane-bound organelles present</td></tr>
<tr><td>Ribosomes</td><td>Usually 70S</td><td>Cytoplasmic ribosomes usually 80S</td></tr>
<tr><td>Cell division</td><td>Usually binary fission</td><td>Mitosis or meiosis</td></tr>
<tr><td>Examples</td><td>Bacteria and Archaea</td><td>Fungi, protozoa and algae</td></tr>
</table>

<h3>1.10 Beneficial Roles of Microorganisms</h3>
<ul>
<li><strong>Decomposition:</strong> Break down dead organic matter.</li>
<li><strong>Nitrogen fixation:</strong> Convert atmospheric nitrogen into biologically usable forms.</li>
<li><strong>Food production:</strong> Produce bread, yogurt, cheese and fermented foods.</li>
<li><strong>Medicine:</strong> Produce antibiotics, vaccines and other biological products.</li>
<li><strong>Biotechnology:</strong> Produce enzymes, proteins and useful metabolites.</li>
<li><strong>Environmental protection:</strong> Help remove pollutants through biodegradation and bioremediation.</li>
<li><strong>Human health:</strong> Normal microbiota help protect the body and support digestion.</li>
</ul>

<h3>1.11 Harmful Effects of Microorganisms</h3>
<ul>
<li>Some cause infectious diseases in humans and animals.</li>
<li>Some cause plant diseases and reduce agricultural productivity.</li>
<li>Some spoil food and damage stored products.</li>
<li>Some produce toxins that cause food poisoning.</li>
<li>Some contaminate water and create public health risks.</li>
</ul>

<h3>1.12 Microorganisms in the Environment</h3>
<p>Microorganisms are found in nearly every environment where suitable conditions exist.</p>
<ul>
<li><strong>Soil:</strong> Decomposition, nutrient cycling and nitrogen fixation.</li>
<li><strong>Water:</strong> Aquatic food webs and nutrient transformations.</li>
<li><strong>Air:</strong> Transport of microbial cells and spores.</li>
<li><strong>Plants:</strong> Root-associated microbes and plant-microbe interactions.</li>
<li><strong>Animals:</strong> Normal microbiota and disease-causing organisms.</li>
<li><strong>Extreme environments:</strong> Some microorganisms tolerate high temperature, acidity, salinity or pressure.</li>
</ul>

<h3>1.13 Basic Methods Used in Microbiology</h3>
<ul>
<li><strong>Microscopy:</strong> Observation of microorganisms using microscopes.</li>
<li><strong>Staining:</strong> Application of dyes to improve contrast and distinguish cell structures.</li>
<li><strong>Culture techniques:</strong> Growth of microorganisms in suitable nutrient media.</li>
<li><strong>Aseptic techniques:</strong> Procedures used to prevent unwanted contamination.</li>
<li><strong>Sterilization:</strong> Complete elimination or destruction of all forms of microbial life, including bacterial spores.</li>
<li><strong>Disinfection:</strong> Reduction or destruction of many harmful microorganisms on inanimate objects; it does not necessarily destroy bacterial spores.</li>
<li><strong>Molecular methods:</strong> DNA-based techniques used to identify and study microorganisms.</li>
</ul>

<h3>1.14 Key Terms</h3>
<ul>
<li>Microorganism: A microscopic organism or biological agent.</li>
<li>Pathogen: A disease-causing biological agent.</li>
<li>Culture: Microorganisms grown under controlled conditions.</li>
<li>Pure culture: A culture containing one microbial species or strain.</li>
<li>Contamination: Introduction of unwanted microorganisms or materials.</li>
<li>Inoculation: Introduction of microorganisms into a culture medium or host.</li>
<li>Incubation: Maintaining cultures under suitable conditions for growth.</li>
<li>Fermentation: Microbial or cellular conversion of organic compounds, often producing energy and metabolic products.</li>
<li>Microbiota: The community of microorganisms in a particular environment.</li>
<li>Microbiome: The microorganisms and, depending on context, their collective genetic material and ecological setting.</li>
</ul>

<h3>1.15 Chapter Summary</h3>
<p>Microbiology is the scientific study of microorganisms and their activities. It developed through advances in microscopy and experimental science. Important contributors include Leeuwenhoek, Pasteur and Koch. The principles of biogenesis and germ theory transformed biological and medical science. Microorganisms include bacteria, archaea, fungi, protozoa, algae and acellular agents such as viruses, viroids and prions. They have both beneficial and harmful effects and are essential to ecosystems, medicine, agriculture, food production and biotechnology.</p>

<h3>1.16 Review Questions</h3>
<ol>
<li>Define microbiology and explain its scope.</li>
<li>Differentiate bacteriology, virology and mycology.</li>
<li>Explain the contributions of Leeuwenhoek and Pasteur.</li>
<li>Differentiate spontaneous generation from biogenesis.</li>
<li>Describe Pasteur's swan-neck flask experiment.</li>
<li>Define germ theory of disease.</li>
<li>List and explain Koch's four postulates.</li>
<li>Discuss the limitations of Koch's postulates.</li>
<li>Compare prokaryotic and eukaryotic cells.</li>
<li>Explain the ecological importance of microorganisms.</li>
<li>Differentiate bacteria from archaea.</li>
<li>Explain why viruses are considered acellular.</li>
<li>Describe the roles of microorganisms in agriculture.</li>
<li>Differentiate sterilization from disinfection.</li>
<li>Explain the importance of aseptic techniques.</li>
</ol>

<h3>1.17 Multiple Choice Questions</h3>
<ol>
<li>
<p>Microbiology is primarily the study of:</p>
<p>A. Rocks and minerals<br>B. Microorganisms<br>C. Weather systems<br>D. Large animals</p>
<p><strong>Answer: B.</strong> Microbiology investigates microorganisms and their activities.</p>
</li>
<li>
<p>Who first described bacteria using simple microscopes?</p>
<p>A. Robert Koch<br>B. Louis Pasteur<br>C. Antonie van Leeuwenhoek<br>D. Joseph Lister</p>
<p><strong>Answer: C.</strong> Leeuwenhoek observed bacteria and other microscopic organisms.</p>
</li>
<li>
<p>Pasteur's swan-neck flask experiment challenged:</p>
<p>A. Cell theory<br>B. Spontaneous generation<br>C. Evolution<br>D. Photosynthesis</p>
<p><strong>Answer: B.</strong> It demonstrated that microbial growth resulted from contamination by existing microorganisms.</p>
</li>
<li>
<p>Which scientist is strongly associated with Koch's postulates?</p>
<p>A. Robert Koch<br>B. Edward Jenner<br>C. Robert Hooke<br>D. Alexander Fleming</p>
<p><strong>Answer: A.</strong> Koch developed criteria for linking pathogens with specific diseases.</p>
</li>
<li>
<p>Which group consists of prokaryotic organisms?</p>
<p>A. Fungi<br>B. Protozoa<br>C. Bacteria<br>D. Animals</p>
<p><strong>Answer: C.</strong> Bacteria are prokaryotic cells.</p>
</li>
<li>
<p>Which microbial group is acellular?</p>
<p>A. Fungi<br>B. Bacteria<br>C. Protozoa<br>D. Viruses</p>
<p><strong>Answer: D.</strong> Viruses are not made of cells.</p>
</li>
<li>
<p>The study of fungi is called:</p>
<p>A. Virology<br>B. Mycology<br>C. Bacteriology<br>D. Phycology</p>
<p><strong>Answer: B.</strong> Mycology is the scientific study of fungi.</p>
</li>
<li>
<p>Which scientist discovered penicillin?</p>
<p>A. Alexander Fleming<br>B. Louis Pasteur<br>C. Robert Koch<br>D. Francesco Redi</p>
<p><strong>Answer: A.</strong> Fleming discovered penicillin in 1928.</p>
</li>
<li>
<p>Which structure is absent in prokaryotic cells?</p>
<p>A. Plasma membrane<br>B. Cytoplasm<br>C. Membrane-bound nucleus<br>D. Ribosomes</p>
<p><strong>Answer: C.</strong> Prokaryotes lack a membrane-bound nucleus.</p>
</li>
<li>
<p>The study of viruses is called:</p>
<p>A. Mycology<br>B. Virology<br>C. Ecology<br>D. Zoology</p>
<p><strong>Answer: B.</strong> Virology focuses on viruses.</p>
</li>
<li>
<p>Which process converts atmospheric nitrogen into biologically usable forms?</p>
<p>A. Photosynthesis<br>B. Nitrogen fixation<br>C. Transpiration<br>D. Evaporation</p>
<p><strong>Answer: B.</strong> Nitrogen fixation makes atmospheric nitrogen available to biological systems.</p>
</li>
<li>
<p>A pure culture contains:</p>
<p>A. Many unrelated microbial species<br>B. One microbial species or strain<br>C. Only viruses and fungi<br>D. No living organisms</p>
<p><strong>Answer: B.</strong> A pure culture is derived from one microbial species or strain.</p>
</li>
<li>
<p>Which scientist developed an early smallpox vaccination method?</p>
<p>A. Edward Jenner<br>B. Joseph Lister<br>C. Robert Hooke<br>D. Winogradsky</p>
<p><strong>Answer: A.</strong> Jenner pioneered vaccination against smallpox.</p>
</li>
<li>
<p>Which of the following is a major function of decomposer microorganisms?</p>
<p>A. Preventing all plant growth<br>B. Breaking down organic matter<br>C. Producing rocks<br>D. Stopping nutrient cycles</p>
<p><strong>Answer: B.</strong> Decomposers recycle nutrients by breaking down dead organic materials.</p>
</li>
<li>
<p>Which term describes the complete elimination of all forms of microbial life?</p>
<p>A. Cleaning<br>B. Sterilization<br>C. Fermentation<br>D. Inoculation</p>
<p><strong>Answer: B.</strong> Sterilization eliminates all microbial life, including bacterial spores.</p>
</li>
<li>
<p>Which scientist is associated with antiseptic surgery?</p>
<p>A. Joseph Lister<br>B. Antonie van Leeuwenhoek<br>C. Needham<br>D. Redi</p>
<p><strong>Answer: A.</strong> Lister introduced antiseptic practices in surgery.</p>
</li>
<li>
<p>Which structure is characteristic of fungal cell walls?</p>
<p>A. Chitin<br>B. Peptidoglycan<br>C. Silica only<br>D. Cellulose only</p>
<p><strong>Answer: A.</strong> Fungal cell walls commonly contain chitin.</p>
</li>
<li>
<p>Which microbial agents consist of infectious RNA without a protein coat?</p>
<p>A. Prions<br>B. Viroids<br>C. Bacteria<br>D. Fungi</p>
<p><strong>Answer: B.</strong> Viroids are small infectious RNA molecules without a protein coat.</p>
</li>
<li>
<p>The ability of a microorganism to cause disease is called:</p>
<p>A. Fermentation<br>B. Pathogenicity<br>C. Sterilization<br>D. Inoculation</p>
<p><strong>Answer: B.</strong> Pathogenicity is the capacity to cause disease.</p>
</li>
<li>
<p>Which scientist contributed greatly to microbial ecology and chemolithotrophy?</p>
<p>A. Sergei Winogradsky<br>B. Edward Jenner<br>C. Robert Hooke<br>D. Joseph Lister</p>
<p><strong>Answer: A.</strong> Winogradsky advanced understanding of microbial roles in nutrient transformations.</p>
</li>
</ol>

<h3>1.18 Answering Strategy</h3>
<ul>
<li>For definitions, give the scientific meaning first, then an example.</li>
<li>For comparisons, organize the answer by features.</li>
<li>For experiments, explain aim, procedure, observation and conclusion.</li>
<li>For Koch's postulates, remember the sequence: association, isolation, reproduction of disease and re-isolation.</li>
<li>For application questions, connect microorganisms to medicine, agriculture, industry and ecosystems.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 1 loaded successfully.");
})();
