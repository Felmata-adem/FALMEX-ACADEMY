(() => {
  if (typeof notesData === "undefined" || !notesData.microbiology) {
    console.error("FALMEX ACADEMY: Microbiology course data was not found.");
    return;
  }

  const chapters = notesData.microbiology.chapters;

  while (chapters.length < 7) {
    const n = chapters.length + 1;
    chapters.push({
      title: `Chapter ${n}`,
      content: ""
    });
  }

  chapters[1] = {
    title: "Chapter 2: Microbial Cell Structure and Function",
    content: `
<h2>CHAPTER 2: MICROBIAL CELL STRUCTURE AND FUNCTION</h2>

<h3>Learning Objectives</h3>
<p>At the end of this chapter, students should be able to:</p>
<ul>
<li>Explain the basic organization of microbial cells.</li>
<li>Differentiate prokaryotic and eukaryotic cell structures.</li>
<li>Describe the structures and functions of bacterial cell components.</li>
<li>Compare Gram-positive and Gram-negative bacterial cell walls.</li>
<li>Explain the structure and functions of archaeal and fungal cell envelopes.</li>
<li>Describe microbial motility, attachment and survival structures.</li>
<li>Explain the importance of microbial cell structures in medicine and biotechnology.</li>
</ul>

<h3>2.1 Introduction to Microbial Cell Structure</h3>
<p>A <strong>cell</strong> is the basic structural and functional unit of life. Microorganisms exhibit different cellular organizations. Bacteria and Archaea are prokaryotic organisms, whereas fungi, protozoa and microscopic algae are eukaryotic organisms. Viruses are acellular and therefore do not possess cellular structures.</p>

<p>Although microbial cells differ in complexity, most cellular organisms share several basic components:</p>
<ul>
<li><strong>Plasma membrane:</strong> Controls movement of substances into and out of the cell.</li>
<li><strong>Cytoplasm:</strong> The internal aqueous environment where many metabolic reactions occur.</li>
<li><strong>Genetic material:</strong> Stores hereditary information.</li>
<li><strong>Ribosomes:</strong> Carry out protein synthesis.</li>
<li><strong>Cell envelope:</strong> Protective structures surrounding the cytoplasm in many microorganisms.</li>
</ul>

<h3>2.2 Cell Organization: Prokaryotic and Eukaryotic Cells</h3>

<h4>A. Prokaryotic Cells</h4>
<p>Prokaryotic cells are cells that lack a membrane-bound nucleus and membrane-bound organelles. Their genetic material is located in a region called the <strong>nucleoid</strong>.</p>

<p>Major characteristics include:</p>
<ul>
<li>Usually smaller and structurally simpler than eukaryotic cells.</li>
<li>No membrane-bound nucleus.</li>
<li>Usually possess 70S ribosomes.</li>
<li>DNA is commonly organized as a circular chromosome, although exceptions exist.</li>
<li>Membrane-bound organelles such as mitochondria and Golgi apparatus are absent.</li>
<li>Many reproduce through binary fission.</li>
</ul>

<p><strong>Examples:</strong> Bacteria and Archaea.</p>

<h4>B. Eukaryotic Cells</h4>
<p>Eukaryotic cells possess a membrane-bound nucleus and membrane-bound organelles. Their DNA is organized into linear chromosomes within the nucleus.</p>

<p>Major characteristics include:</p>
<ul>
<li>Possess a membrane-bound nucleus.</li>
<li>Contain organelles such as mitochondria, endoplasmic reticulum and Golgi apparatus.</li>
<li>Have 80S ribosomes in the cytoplasm.</li>
<li>Can be unicellular or multicellular.</li>
<li>Cell division commonly involves mitosis or meiosis.</li>
</ul>

<p><strong>Examples:</strong> Fungi, protozoa and algae.</p>

<h4>Comparison of Prokaryotic and Eukaryotic Cells</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Prokaryotic</th><th>Eukaryotic</th></tr>
<tr><td>Nucleus</td><td>Absent</td><td>Present</td></tr>
<tr><td>DNA location</td><td>Nucleoid region</td><td>Nucleus</td></tr>
<tr><td>Chromosomes</td><td>Usually one main circular chromosome in bacteria</td><td>Usually multiple linear chromosomes</td></tr>
<tr><td>Ribosomes</td><td>Usually 70S</td><td>Usually 80S in cytoplasm</td></tr>
<tr><td>Membrane-bound organelles</td><td>Absent</td><td>Present</td></tr>
<tr><td>Cell division</td><td>Usually binary fission</td><td>Mitosis or meiosis</td></tr>
<tr><td>Examples</td><td>Bacteria and Archaea</td><td>Fungi, protozoa and algae</td></tr>
</table>

<h3>2.3 Size and Shape of Bacterial Cells</h3>
<p>Bacteria show considerable variation in size and morphology. Their shape is an important characteristic used in preliminary identification.</p>

<h4>Major Bacterial Shapes</h4>

<p><strong>1. Cocci (spherical bacteria)</strong></p>
<p>Cocci are approximately spherical or oval-shaped bacteria.</p>
<ul>
<li><strong>Diplococci:</strong> Cocci arranged in pairs.</li>
<li><strong>Streptococci:</strong> Cocci arranged in chains.</li>
<li><strong>Staphylococci:</strong> Cocci arranged in irregular grape-like clusters.</li>
<li><strong>Tetrads:</strong> Groups of four cocci.</li>
<li><strong>Sarcinae:</strong> Cubical packets of cocci, commonly groups of eight.</li>
</ul>
<p>Examples include <em>Staphylococcus aureus</em> and <em>Streptococcus pyogenes</em>.</p>

<p><strong>2. Bacilli (rod-shaped bacteria)</strong></p>
<p>Bacilli are cylindrical or rod-shaped bacteria. They may occur singly, in pairs or in chains.</p>
<p>Examples include <em>Escherichia coli</em> and <em>Bacillus subtilis</em>.</p>

<p><strong>3. Spiral-shaped bacteria</strong></p>
<ul>
<li><strong>Vibrios:</strong> Curved or comma-shaped bacteria.</li>
<li><strong>Spirilla:</strong> Rigid spiral-shaped bacteria.</li>
<li><strong>Spirochetes:</strong> Flexible, spiral-shaped bacteria with distinctive internal axial filaments.</li>
</ul>
<p>Examples include <em>Vibrio cholerae</em> and <em>Treponema pallidum</em>.</p>

<p><strong>Important note:</strong> Bacterial shape alone cannot reliably identify a species. Laboratory staining, biochemical testing and molecular methods may also be required.</p>

<h3>2.4 The Bacterial Cell Envelope</h3>
<p>The <strong>cell envelope</strong> refers to the layers surrounding the cytoplasm. In bacteria, it commonly includes the plasma membrane and cell wall. Some bacteria also possess an outer membrane, capsule or other external layers.</p>

<h4>A. Plasma Membrane</h4>
<p>The plasma membrane is a thin, selectively permeable boundary separating the cytoplasm from the external environment.</p>

<p><strong>Structure:</strong></p>
<ul>
<li>Primarily consists of a phospholipid bilayer and proteins.</li>
<li>Hydrophilic phosphate heads face the aqueous environments.</li>
<li>Hydrophobic fatty acid tails face inward, away from water.</li>
<li>Membrane proteins perform transport, signaling and enzymatic functions.</li>
</ul>

<p><strong>Functions:</strong></p>
<ol>
<li>Regulates movement of nutrients and waste products.</li>
<li>Maintains internal cellular conditions.</li>
<li>Supports energy generation and ATP synthesis in bacteria.</li>
<li>Contains transport proteins and enzymes.</li>
<li>Participates in environmental sensing and cellular responses.</li>
</ol>

<p><strong>Selective permeability</strong> means that the membrane permits some substances to cross more easily than others.</p>

<h4>B. Cell Wall</h4>
<p>The bacterial cell wall is a rigid structure outside the plasma membrane. It helps maintain cell shape and protects cells against osmotic pressure.</p>

<p>The major structural component of most bacterial cell walls is <strong>peptidoglycan</strong>, also called murein.</p>

<p>Peptidoglycan consists of alternating sugar derivatives:</p>
<ul>
<li>N-acetylglucosamine (NAG).</li>
<li>N-acetylmuramic acid (NAM).</li>
</ul>

<p>These sugar chains are connected by short peptide chains, producing a strong mesh-like structure.</p>

<p><strong>Major functions of the cell wall:</strong></p>
<ul>
<li>Maintains characteristic cell shape.</li>
<li>Provides mechanical strength.</li>
<li>Protects against osmotic lysis.</li>
<li>Contributes to bacterial classification and staining reactions.</li>
<li>Contains targets for certain antibiotics.</li>
</ul>

<h3>2.5 Gram-Positive and Gram-Negative Bacteria</h3>
<p>The Gram stain is a differential staining method developed from the work of Hans Christian Gram. It separates many bacteria into Gram-positive and Gram-negative groups based on differences in cell envelope structure and their staining behavior.</p>

<h4>A. Gram-Positive Bacteria</h4>
<ul>
<li>Possess a thick peptidoglycan layer.</li>
<li>Contain teichoic acids and, in many species, lipoteichoic acids.</li>
<li>Lack the typical Gram-negative outer membrane.</li>
<li>Usually retain crystal violet during Gram staining and appear purple.</li>
</ul>
<p>Examples: <em>Staphylococcus aureus</em>, <em>Streptococcus pyogenes</em> and <em>Bacillus subtilis</em>.</p>

<h4>B. Gram-Negative Bacteria</h4>
<ul>
<li>Have a relatively thin peptidoglycan layer.</li>
<li>Possess an outer membrane outside the peptidoglycan.</li>
<li>The outer membrane contains lipopolysaccharide (LPS), phospholipids and proteins.</li>
<li>Have a periplasmic space between the inner and outer membranes.</li>
<li>Usually appear pink or red after Gram staining.</li>
</ul>
<p>Examples: <em>Escherichia coli</em>, <em>Salmonella enterica</em> and <em>Pseudomonas aeruginosa</em>.</p>

<h4>Comparison Table</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Gram-positive</th><th>Gram-negative</th></tr>
<tr><td>Peptidoglycan</td><td>Thick</td><td>Thin</td></tr>
<tr><td>Outer membrane</td><td>Absent</td><td>Present</td></tr>
<tr><td>Teichoic acids</td><td>Usually present</td><td>Absent</td></tr>
<tr><td>LPS</td><td>Absent</td><td>Present in outer membrane</td></tr>
<tr><td>Periplasmic space</td><td>Less prominent</td><td>Well-defined</td></tr>
<tr><td>Gram stain result</td><td>Purple</td><td>Pink or red</td></tr>
</table>

<h4>Why Is Lipopolysaccharide Important?</h4>
<p>Lipopolysaccharide (LPS) is a major component of the outer membrane of many Gram-negative bacteria.</p>
<p>It consists of three major regions:</p>
<ul>
<li><strong>Lipid A:</strong> The membrane-anchoring portion and the component responsible for much of the endotoxin activity.</li>
<li><strong>Core polysaccharide:</strong> Connects Lipid A to the O antigen.</li>
<li><strong>O antigen:</strong> A variable polysaccharide region useful in bacterial identification and serotyping.</li>
</ul>

<h3>2.6 Bacterial Cytoplasm</h3>
<p>The cytoplasm is the internal material enclosed by the plasma membrane. It contains water, dissolved ions, proteins, enzymes, nutrients, ribosomes and genetic material.</p>

<p><strong>Functions:</strong></p>
<ul>
<li>Provides an environment for metabolic reactions.</li>
<li>Contains enzymes needed for cellular activities.</li>
<li>Supports protein synthesis through ribosomes.</li>
<li>Contains storage inclusions in some bacteria.</li>
<li>Supports the organization of cellular components.</li>
</ul>

<h3>2.7 Nucleoid and Bacterial Genetic Material</h3>
<p>The <strong>nucleoid</strong> is the region of a prokaryotic cell where its main chromosome is located. It is not surrounded by a nuclear membrane.</p>

<p>In many bacteria, the chromosome is a circular double-stranded DNA molecule. However, bacterial chromosomes can differ in structure and number.</p>

<p><strong>Functions of DNA:</strong></p>
<ul>
<li>Stores hereditary information.</li>
<li>Directs the synthesis of RNA and proteins.</li>
<li>Controls many cellular activities.</li>
<li>Provides the basis for inheritance and genetic variation.</li>
</ul>

<h4>Plasmids</h4>
<p>Plasmids are usually small, independently replicating DNA molecules separate from the main bacterial chromosome.</p>

<p>They may carry genes that provide additional characteristics, such as:</p>
<ul>
<li>Antibiotic resistance.</li>
<li>Production of certain toxins or virulence factors.</li>
<li>Special metabolic abilities.</li>
<li>Resistance to particular environmental stresses.</li>
</ul>

<p>Plasmids can sometimes move between bacterial cells through horizontal gene transfer, including conjugation.</p>

<h3>2.8 Ribosomes</h3>
<p>Ribosomes are cellular structures responsible for protein synthesis. They translate the information carried by messenger RNA (mRNA) into amino acid sequences.</p>

<p>Bacterial ribosomes are generally described as <strong>70S</strong> ribosomes consisting of:</p>
<ul>
<li><strong>50S large subunit:</strong> Contains ribosomal RNA and proteins involved in peptide bond formation.</li>
<li><strong>30S small subunit:</strong> Helps read and decode mRNA.</li>
</ul>

<p>The S in 70S represents the Svedberg unit, a measure of sedimentation behavior during centrifugation. It is not an ordinary arithmetic unit, so 50S + 30S does not equal 80S.</p>

<p><strong>Medical importance:</strong> Some antibiotics selectively interfere with bacterial ribosomes, inhibiting protein synthesis. Examples include tetracyclines and aminoglycosides. Their selectivity is not absolute, and adverse effects can occur.</p>

<h3>2.9 Bacterial Inclusion Bodies and Storage Granules</h3>
<p>Some bacteria store nutrients and other materials in intracellular inclusions.</p>

<ul>
<li><strong>Polyhydroxybutyrate (PHB) granules:</strong> Store carbon and energy.</li>
<li><strong>Glycogen granules:</strong> Store carbohydrate reserves.</li>
<li><strong>Polyphosphate granules:</strong> Store phosphate.</li>
<li><strong>Sulfur granules:</strong> Store sulfur in certain sulfur-metabolizing bacteria.</li>
</ul>

<p>These storage materials help microorganisms survive when nutrients become limited.</p>

<h3>2.10 Capsule and Slime Layer</h3>
<p>Some bacteria produce an external layer called a <strong>glycocalyx</strong>. Depending on its organization, it may be described as a capsule or slime layer.</p>

<h4>Capsule</h4>
<p>A capsule is a well-organized, firmly attached external layer. It is commonly composed of polysaccharides, although some bacterial capsules contain polypeptides.</p>

<h4>Slime Layer</h4>
<p>A slime layer is a less organized, loosely attached external layer that can help bacteria adhere to surfaces.</p>

<p><strong>Functions of glycocalyx:</strong></p>
<ul>
<li>Protects against drying or desiccation.</li>
<li>Helps bacteria attach to surfaces.</li>
<li>Contributes to biofilm formation.</li>
<li>May protect some pathogens from host immune defenses.</li>
<li>Can help bacteria resist certain environmental stresses.</li>
</ul>

<h3>2.11 Flagella and Bacterial Motility</h3>
<p>Flagella are long, thin appendages used by many bacteria for movement.</p>

<p>A typical bacterial flagellum has three main parts:</p>
<ol>
<li><strong>Filament:</strong> The long external structure, mainly composed of flagellin in many bacteria.</li>
<li><strong>Hook:</strong> Connects the filament to the basal body.</li>
<li><strong>Basal body:</strong> Anchors the flagellum and helps generate rotation.</li>
</ol>

<h4>Flagellar Arrangements</h4>
<ul>
<li><strong>Monotrichous:</strong> One flagellum at one pole.</li>
<li><strong>Lophotrichous:</strong> A tuft of flagella at one pole.</li>
<li><strong>Amphitrichous:</strong> Flagella at both poles.</li>
<li><strong>Peritrichous:</strong> Flagella distributed over the cell surface.</li>
</ul>

<p>Many bacterial flagella rotate using energy derived from ion gradients across the membrane. The exact mechanism differs among organisms.</p>

<h4>Chemotaxis</h4>
<p>Chemotaxis is directed movement in response to chemical substances.</p>
<ul>
<li><strong>Positive chemotaxis:</strong> Movement toward an attractant.</li>
<li><strong>Negative chemotaxis:</strong> Movement away from a repellent.</li>
</ul>

<h3>2.12 Pili and Fimbriae</h3>
<p>Pili and fimbriae are protein-based surface structures found in many bacteria. They are involved in attachment and other interactions.</p>

<h4>Fimbriae</h4>
<p>Fimbriae are usually short, numerous structures that help bacteria attach to host tissues and other surfaces.</p>

<h4>Sex Pili</h4>
<p>Some bacteria possess specialized pili involved in conjugation, a process through which genetic material can be transferred between bacterial cells.</p>

<p><strong>Functions:</strong></p>
<ul>
<li>Attachment to surfaces.</li>
<li>Colonization of host tissues.</li>
<li>Biofilm development.</li>
<li>Genetic exchange during conjugation in certain bacteria.</li>
</ul>

<h3>2.13 Bacterial Endospores</h3>
<p>Endospores are highly resistant, dormant structures produced by certain bacteria, especially species of <em>Bacillus</em> and <em>Clostridium</em>.</p>

<p>They develop when environmental conditions become unfavorable. Endospores help bacteria survive harsh conditions, but they are not reproductive structures.</p>

<h4>Important Characteristics</h4>
<ul>
<li>Highly resistant to heat compared with ordinary vegetative bacterial cells.</li>
<li>Can tolerate drying and several harmful environmental conditions.</li>
<li>Have a dehydrated core.</li>
<li>Contain calcium-dipicolinate and specialized small acid-soluble spore proteins.</li>
<li>Can return to active growth through germination when conditions become favorable.</li>
</ul>

<h4>Major Stages of Sporulation</h4>
<ol>
<li><strong>DNA replication:</strong> The cell prepares its genetic material.</li>
<li><strong>Asymmetric septum formation:</strong> An unequal division separates the forespore compartment.</li>
<li><strong>Engulfment:</strong> The mother cell surrounds the forespore.</li>
<li><strong>Cortex formation:</strong> A specialized peptidoglycan layer develops.</li>
<li><strong>Coat formation:</strong> Protective layers form around the developing spore.</li>
<li><strong>Maturation:</strong> The spore develops resistance and becomes dormant.</li>
<li><strong>Release:</strong> The mother cell breaks down and releases the mature endospore.</li>
</ol>

<h4>Germination</h4>
<p>Germination is the process through which a dormant endospore returns toward an active vegetative state under favorable conditions.</p>

<p><strong>Important distinction:</strong> Sporulation is a survival process, not reproduction. One vegetative cell generally produces one endospore, which can germinate into one vegetative cell.</p>

<h3>2.14 Cell Wall Differences in Archaea</h3>
<p>Archaea are prokaryotic organisms, but their cell envelopes differ from those of bacteria.</p>
<ul>
<li>Many archaea do not possess bacterial-type peptidoglycan.</li>
<li>Some possess a surface layer called an S-layer.</li>
<li>Some have other wall materials, including pseudopeptidoglycan in certain groups.</li>
<li>Archaeal membrane lipids have distinctive ether linkages and branched isoprenoid chains.</li>
</ul>

<p>These differences are important in microbial classification, evolution and adaptation.</p>

<h3>2.15 Eukaryotic Microbial Cell Structures</h3>
<p>Fungi, protozoa and algae are eukaryotic microorganisms. Their cells contain a nucleus and specialized organelles.</p>

<h4>Major Organelles</h4>
<ul>
<li><strong>Nucleus:</strong> Stores most of the cell's genetic material.</li>
<li><strong>Mitochondria:</strong> Carry out major stages of aerobic cellular respiration and ATP production.</li>
<li><strong>Endoplasmic reticulum:</strong> Involved in protein and lipid synthesis.</li>
<li><strong>Golgi apparatus:</strong> Modifies, sorts and packages proteins and lipids.</li>
<li><strong>Lysosomes:</strong> Contain enzymes involved in intracellular digestion in many eukaryotic cells.</li>
<li><strong>Chloroplasts:</strong> Carry out photosynthesis in photosynthetic eukaryotes.</li>
<li><strong>Cytoskeleton:</strong> Helps maintain cell shape, movement and internal organization.</li>
</ul>

<h4>Fungal Cell Wall</h4>
<p>Fungal cell walls commonly contain chitin, glucans and other polysaccharides. This differs from the peptidoglycan cell wall of most bacteria.</p>

<h4>Protozoan Structures</h4>
<p>Protozoa may possess specialized structures for movement, feeding and survival, including cilia, flagella, pseudopodia and contractile vacuoles.</p>

<h3>2.16 Bacterial Cell Structures and Their Medical Importance</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Structure</th><th>Biological importance</th><th>Medical or practical importance</th></tr>
<tr><td>Cell wall</td><td>Shape and osmotic protection</td><td>Target of beta-lactam antibiotics</td></tr>
<tr><td>Plasma membrane</td><td>Transport and energy generation</td><td>Target of selected antimicrobial agents</td></tr>
<tr><td>Ribosome</td><td>Protein synthesis</td><td>Target of several antibiotics</td></tr>
<tr><td>Capsule</td><td>Protection and attachment</td><td>May contribute to virulence</td></tr>
<tr><td>Flagellum</td><td>Movement</td><td>May assist colonization and spread</td></tr>
<tr><td>Pili</td><td>Attachment and genetic exchange</td><td>Can contribute to infection and resistance spread</td></tr>
<tr><td>Endospore</td><td>Long-term survival</td><td>Important in sterilization and infection control</td></tr>
</table>

<h3>2.17 Biofilms</h3>
<p>A <strong>biofilm</strong> is a community of microorganisms attached to a surface and embedded in a self-produced extracellular matrix.</p>

<p>Biofilms can develop on natural surfaces, medical devices, pipes, rocks and many other materials.</p>

<h4>Stages of Biofilm Formation</h4>
<ol>
<li><strong>Initial attachment:</strong> Microorganisms make temporary contact with a surface.</li>
<li><strong>Irreversible attachment:</strong> Cells become firmly attached.</li>
<li><strong>Microcolony formation:</strong> Attached cells multiply and form clusters.</li>
<li><strong>Maturation:</strong> The biofilm develops a complex three-dimensional structure.</li>
<li><strong>Dispersion:</strong> Some cells leave and colonize new locations.</li>
</ol>

<h4>Importance of Biofilms</h4>
<ul>
<li>Support microbial survival in changing environments.</li>
<li>Allow microorganisms to cooperate and exchange substances.</li>
<li>Can increase tolerance to antimicrobial treatments.</li>
<li>May contribute to persistent infections on medical devices.</li>
<li>Are useful in some wastewater treatment and biotechnological systems.</li>
</ul>

<p><strong>Note:</strong> Increased tolerance in biofilms does not necessarily mean that every biofilm cell has genetically inherited antibiotic resistance.</p>

<h3>2.18 Differences Between Cell Wall and Cell Membrane</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Cell wall</th><th>Cell membrane</th></tr>
<tr><td>Location</td><td>Outside membrane in bacteria</td><td>Surrounds cytoplasm</td></tr>
<tr><td>Composition</td><td>Peptidoglycan in most bacteria</td><td>Lipids and proteins</td></tr>
<tr><td>Main role</td><td>Shape and mechanical protection</td><td>Selective transport and energy-related functions</td></tr>
<tr><td>Permeability</td><td>Generally porous</td><td>Selectively permeable</td></tr>
<tr><td>Presence</td><td>Absent in some cells</td><td>Present in all cellular organisms</td></tr>
</table>

<h3>2.19 Important Scientific Terms</h3>
<ul>
<li><strong>Cell envelope:</strong> Layers surrounding a cell.</li>
<li><strong>Peptidoglycan:</strong> Mesh-like polymer forming the major bacterial cell wall material.</li>
<li><strong>Nucleoid:</strong> Region containing the main chromosome of a prokaryotic cell.</li>
<li><strong>Plasmid:</strong> Usually independently replicating DNA molecule.</li>
<li><strong>Capsule:</strong> Organized external protective layer.</li>
<li><strong>Fimbriae:</strong> Short surface structures used mainly for attachment.</li>
<li><strong>Flagellum:</strong> Structure involved in motility.</li>
<li><strong>Endospore:</strong> Dormant, resistant survival structure in certain bacteria.</li>
<li><strong>Biofilm:</strong> Surface-associated microbial community embedded in an extracellular matrix.</li>
<li><strong>Osmotic pressure:</strong> Pressure associated with water movement across a selectively permeable membrane.</li>
<li><strong>Chemotaxis:</strong> Directed movement in response to chemicals.</li>
<li><strong>Glycocalyx:</strong> External covering that may occur as a capsule or slime layer.</li>
</ul>

<h3>2.20 Chapter Summary</h3>
<p>Microbial cells have different structural organizations. Prokaryotic cells lack a membrane-bound nucleus, while eukaryotic cells contain a nucleus and membrane-bound organelles. Bacterial cells commonly possess a plasma membrane, peptidoglycan cell wall, cytoplasm, nucleoid and ribosomes. Some also have capsules, flagella, pili, plasmids, inclusion bodies and endospores.</p>

<p>Gram-positive bacteria have thick peptidoglycan and generally lack an outer membrane. Gram-negative bacteria have thin peptidoglycan and an outer membrane containing LPS. Archaeal cell envelopes differ chemically from bacterial envelopes. Eukaryotic microorganisms contain specialized organelles. Cell structures are essential for survival, reproduction, movement, attachment, disease processes and antimicrobial treatment.</p>

<h3>2.21 Review Questions</h3>
<ol>
<li>Define a microbial cell and explain its basic organization.</li>
<li>Differentiate prokaryotic and eukaryotic cells using at least six features.</li>
<li>Describe the major shapes and arrangements of bacteria.</li>
<li>Explain the structure and functions of the bacterial plasma membrane.</li>
<li>What is peptidoglycan? Describe its basic composition.</li>
<li>Compare Gram-positive and Gram-negative bacterial cell walls.</li>
<li>Explain the structure and biological importance of LPS.</li>
<li>What is the nucleoid? How does it differ from a eukaryotic nucleus?</li>
<li>Define plasmids and explain their importance in antibiotic resistance.</li>
<li>Describe the structure and functions of bacterial ribosomes.</li>
<li>Explain the difference between capsule and slime layer.</li>
<li>Describe the structure of a typical bacterial flagellum.</li>
<li>Differentiate fimbriae from sex pili.</li>
<li>Explain bacterial endospore formation and germination.</li>
<li>Why are endospores important in sterilization?</li>
<li>Describe the major differences between bacterial and archaeal cell envelopes.</li>
<li>List the major organelles of eukaryotic microbial cells and their functions.</li>
<li>Explain the stages of biofilm formation.</li>
<li>Differentiate cell wall from plasma membrane.</li>
<li>Explain how bacterial cell structures are used as targets for antimicrobial agents.</li>
</ol>

<h3>2.22 Multiple Choice Questions</h3>
<ol>
<li><p>Which structure contains the main chromosome of a prokaryotic cell?</p><p>A. Nucleus<br>B. Nucleoid<br>C. Mitochondrion<br>D. Golgi apparatus</p><p><strong>Answer: B.</strong> The nucleoid is the chromosome-containing region of a prokaryotic cell.</p></li>

<li><p>The major structural component of most bacterial cell walls is:</p><p>A. Cellulose<br>B. Chitin<br>C. Peptidoglycan<br>D. Starch</p><p><strong>Answer: C.</strong> Peptidoglycan provides strength and shape to most bacterial cell walls.</p></li>

<li><p>Gram-positive bacteria usually have:</p><p>A. A thick peptidoglycan layer<br>B. An outer membrane containing LPS<br>C. No cell wall<br>D. A cellulose wall</p><p><strong>Answer: A.</strong> Their thick peptidoglycan layer retains the primary Gram stain.</p></li>

<li><p>Which structure is characteristic of Gram-negative bacteria?</p><p>A. Chloroplast<br>B. Outer membrane<br>C. Nuclear envelope<br>D. Mitochondrion</p><p><strong>Answer: B.</strong> Gram-negative bacteria possess an outer membrane containing LPS.</p></li>

<li><p>Which component of LPS is mainly responsible for endotoxin activity?</p><p>A. O antigen<br>B. Lipid A<br>C. Core sugar only<br>D. Peptidoglycan</p><p><strong>Answer: B.</strong> Lipid A is the endotoxin-associated portion of LPS.</p></li>

<li><p>The primary function of bacterial ribosomes is:</p><p>A. DNA storage<br>B. Protein synthesis<br>C. Cell movement<br>D. Cell wall formation only</p><p><strong>Answer: B.</strong> Ribosomes translate mRNA into proteins.</p></li>

<li><p>Bacterial ribosomes are generally:</p><p>A. 40S<br>B. 60S<br>C. 70S<br>D. 80S</p><p><strong>Answer: C.</strong> Most bacterial ribosomes consist of 50S and 30S subunits.</p></li>

<li><p>Which structure mainly helps bacteria move?</p><p>A. Capsule<br>B. Flagellum<br>C. Ribosome<br>D. Nucleoid</p><p><strong>Answer: B.</strong> Flagella provide motility in many bacterial species.</p></li>

<li><p>Peritrichous bacteria have flagella:</p><p>A. At one pole only<br>B. At both poles only<br>C. Distributed over the cell surface<br>D. Completely absent</p><p><strong>Answer: C.</strong> Peritrichous describes flagella distributed around the cell.</p></li>

<li><p>Which structure is mainly associated with bacterial attachment?</p><p>A. Fimbriae<br>B. Nucleoid<br>C. Ribosome<br>D. Endospore</p><p><strong>Answer: A.</strong> Fimbriae help bacteria attach to surfaces and host tissues.</p></li>

<li><p>Which structure is involved in bacterial conjugation in many species?</p><p>A. Sex pilus<br>B. Capsule<br>C. Cell wall<br>D. Ribosome</p><p><strong>Answer: A.</strong> Specialized pili can help connect cells during DNA transfer.</p></li>

<li><p>Endospores are primarily structures for:</p><p>A. Reproduction<br>B. Survival under unfavorable conditions<br>C. Photosynthesis<br>D. Protein synthesis</p><p><strong>Answer: B.</strong> Endospores are dormant, resistant survival structures.</p></li>

<li><p>Which substance contributes to endospore heat resistance?</p><p>A. Chlorophyll<br>B. Calcium-dipicolinate<br>C. Cellulose<br>D. Hemoglobin</p><p><strong>Answer: B.</strong> Calcium-dipicolinate is associated with the resistant spore core.</p></li>

<li><p>Which is a typical feature of archaeal membrane lipids?</p><p>A. Ether-linked lipids<br>B. Peptidoglycan molecules in every species<br>C. Cellulose bilayers<br>D. No membrane lipids</p><p><strong>Answer: A.</strong> Archaeal membranes characteristically contain ether-linked lipids.</p></li>

<li><p>Which organelle is the major site of aerobic respiration in many eukaryotic cells?</p><p>A. Nucleus<br>B. Mitochondrion<br>C. Golgi apparatus<br>D. Lysosome</p><p><strong>Answer: B.</strong> Mitochondria carry out major stages of aerobic respiration.</p></li>

<li><p>Which component is common in fungal cell walls?</p><p>A. Peptidoglycan<br>B. Chitin<br>C. Lipid A<br>D. Mycolic acid in all fungi</p><p><strong>Answer: B.</strong> Chitin is a major structural component of many fungal cell walls.</p></li>

<li><p>A biofilm is best described as:</p><p>A. A single free-floating cell<br>B. A surface-associated microbial community in an extracellular matrix<br>C. A viral chromosome<br>D. A bacterial nucleus</p><p><strong>Answer: B.</strong> Biofilms are organized communities attached to surfaces.</p></li>

<li><p>Positive chemotaxis means movement:</p><p>A. Away from an attractant<br>B. Toward an attractant<br>C. Without any response to chemicals<br>D. Only in response to light</p><p><strong>Answer: B.</strong> Positive chemotaxis directs cells toward favorable chemical signals.</p></li>

<li><p>Which structure helps protect some bacteria against drying and immune defenses?</p><p>A. Capsule<br>B. Ribosome<br>C. Nucleoid<br>D. Cytoplasmic enzyme</p><p><strong>Answer: A.</strong> Capsules can protect cells and contribute to pathogenicity.</p></li>

<li><p>Which statement about endospores is correct?</p><p>A. They are produced by every bacterium.<br>B. They are reproductive structures.<br>C. They help certain bacteria survive harsh conditions.<br>D. They are membrane-bound nuclei.</p><p><strong>Answer: C.</strong> Endospores are specialized survival structures produced by certain bacteria.</p></li>
</ol>

<h3>2.23 Examination Tips</h3>
<ul>
<li>Memorize the differences between Gram-positive and Gram-negative bacteria.</li>
<li>Understand the roles of cell wall, plasma membrane, ribosomes and nucleoid.</li>
<li>Do not confuse bacterial endospores with reproductive spores of fungi.</li>
<li>Remember that 70S and 80S are sedimentation values, not ordinary addition values.</li>
<li>For diagram questions, label the cell envelope, cytoplasm, nucleoid, ribosomes, capsule, pili and flagellum.</li>
<li>For comparison questions, use a table and explain the biological significance of each difference.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 2 loaded successfully.");
})();
