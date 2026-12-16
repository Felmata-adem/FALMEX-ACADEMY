(() => {
  if (typeof notesData === "undefined" || !notesData.microbiology) {
    console.error("FALMEX ACADEMY: Microbiology course data was not found.");
    return;
  }

  const chapters = notesData.microbiology.chapters;

  while (chapters.length < 7) {
    const n = chapters.length + 1;
    chapters.push({ title: `Chapter ${n}`, content: "" });
  }

  chapters[4] = {
    title: "Chapter 5: Microbial Genetics and Molecular Biology",
    content: `
<h2>CHAPTER 5: MICROBIAL GENETICS AND MOLECULAR BIOLOGY</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define microbial genetics and molecular biology.</li>
<li>Describe the structure and functions of DNA and RNA.</li>
<li>Explain genes, chromosomes, plasmids and genomes.</li>
<li>Describe DNA replication, transcription and translation.</li>
<li>Explain the genetic code and protein synthesis.</li>
<li>Differentiate mutations and explain their consequences.</li>
<li>Describe gene regulation in bacteria.</li>
<li>Explain horizontal gene transfer mechanisms.</li>
<li>Discuss antibiotic resistance from a genetic perspective.</li>
<li>Describe basic applications of microbial genetic engineering.</li>
</ul>

<h3>5.1 Introduction to Microbial Genetics</h3>
<p><strong>Microbial genetics</strong> is the study of heredity and variation in microorganisms, including bacteria, archaea, fungi, protozoa and viruses.</p>

<p>It investigates how genetic information is stored, expressed, replicated and transmitted from one generation to another.</p>

<p><strong>Molecular biology</strong> studies biological processes at the molecular level, especially the structure and functions of DNA, RNA and proteins.</p>

<h4>Importance of Microbial Genetics</h4>
<ul>
<li>Understanding microbial inheritance and variation.</li>
<li>Explaining how microorganisms adapt to environmental changes.</li>
<li>Understanding the development of antibiotic resistance.</li>
<li>Identifying microorganisms using molecular techniques.</li>
<li>Producing useful proteins, enzymes and vaccines.</li>
<li>Improving industrial and agricultural microorganisms.</li>
<li>Understanding microbial evolution and disease mechanisms.</li>
</ul>

<h3>5.2 Basic Concepts in Genetics</h3>

<p><strong>Heredity:</strong> The transmission of genetic characteristics from parent cells or organisms to their descendants.</p>

<p><strong>Variation:</strong> Differences in genetic or observable characteristics among individuals of a population.</p>

<p><strong>Gene:</strong> A segment of DNA that contributes to a functional product, such as a protein or functional RNA.</p>

<p><strong>Allele:</strong> An alternative form of a particular gene or genetic locus.</p>

<p><strong>Genotype:</strong> The genetic constitution of an organism or cell.</p>

<p><strong>Phenotype:</strong> The observable characteristics produced through the interaction of genotype and environmental conditions.</p>

<p><strong>Genome:</strong> The complete genetic material of an organism or biological entity.</p>

<p><strong>Mutation:</strong> A change in the nucleotide sequence of genetic material.</p>

<h3>5.3 Structure of DNA</h3>
<p><strong>DNA (deoxyribonucleic acid)</strong> is the hereditary material of most cellular organisms. It stores genetic instructions required for cellular activities, development and reproduction.</p>

<h4>5.3.1 Components of DNA</h4>
<p>DNA is composed of repeating units called nucleotides.</p>

<p>Each DNA nucleotide contains:</p>
<ol>
<li>A deoxyribose sugar.</li>
<li>A phosphate group.</li>
<li>A nitrogenous base.</li>
</ol>

<p>There are four major nitrogenous bases in DNA:</p>
<ul>
<li>Adenine (A).</li>
<li>Thymine (T).</li>
<li>Guanine (G).</li>
<li>Cytosine (C).</li>
</ul>

<h4>5.3.2 DNA Double Helix</h4>
<p>DNA commonly exists as two antiparallel polynucleotide strands twisted around each other to form a double helix.</p>

<p>The strands are held together through complementary base pairing:</p>
<ul>
<li>Adenine pairs with thymine (A-T).</li>
<li>Guanine pairs with cytosine (G-C).</li>
</ul>

<p>Adenine and thymine form two hydrogen bonds, while guanine and cytosine form three hydrogen bonds.</p>

<p><strong>Important:</strong> The two DNA strands are complementary, not identical.</p>

<h4>5.3.3 Functions of DNA</h4>
<ul>
<li>Stores hereditary information.</li>
<li>Provides instructions for RNA synthesis.</li>
<li>Directs protein production through gene expression.</li>
<li>Replicates before cell division.</li>
<li>Contributes to inherited variation through mutation and genetic exchange.</li>
</ul>

<h3>5.4 Structure of RNA</h3>
<p><strong>RNA (ribonucleic acid)</strong> is a nucleic acid involved in gene expression, protein synthesis and regulation of cellular activities.</p>

<p>RNA nucleotides contain:</p>
<ul>
<li>Ribose sugar.</li>
<li>Phosphate group.</li>
<li>A nitrogenous base.</li>
</ul>

<p>The four main RNA bases are:</p>
<ul>
<li>Adenine (A).</li>
<li>Uracil (U).</li>
<li>Guanine (G).</li>
<li>Cytosine (C).</li>
</ul>

<p>RNA uses uracil instead of thymine.</p>

<h4>5.4.1 Major Types of RNA</h4>

<p><strong>1. Messenger RNA (mRNA)</strong></p>
<p>mRNA carries genetic information copied from DNA to ribosomes, where it is used to guide protein synthesis.</p>

<p><strong>2. Transfer RNA (tRNA)</strong></p>
<p>tRNA carries specific amino acids to the ribosome. Its anticodon recognizes a complementary codon on mRNA.</p>

<p><strong>3. Ribosomal RNA (rRNA)</strong></p>
<p>rRNA forms an essential structural and catalytic component of ribosomes.</p>

<p><strong>4. Regulatory RNAs</strong></p>
<p>Small regulatory RNAs and other non-coding RNAs influence gene expression, RNA stability and translation in many microorganisms.</p>

<h3>5.5 Differences Between DNA and RNA</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>DNA</th><th>RNA</th></tr>
<tr><td>Sugar</td><td>Deoxyribose</td><td>Ribose</td></tr>
<tr><td>Thymine</td><td>Present</td><td>Usually absent</td></tr>
<tr><td>Uracil</td><td>Absent</td><td>Present</td></tr>
<tr><td>Structure</td><td>Usually double-stranded</td><td>Usually single-stranded</td></tr>
<tr><td>Main role</td><td>Genetic information storage</td><td>Gene expression and regulation</td></tr>
<tr><td>Stability</td><td>Generally more chemically stable</td><td>Generally less chemically stable</td></tr>
</table>

<h3>5.6 Microbial Chromosomes and Genomes</h3>
<p>A <strong>chromosome</strong> is a large DNA molecule containing many genes and other DNA sequences.</p>

<p>Many bacteria possess one main circular double-stranded DNA chromosome located in a region of the cytoplasm called the nucleoid.</p>

<p>However, bacterial chromosome organization is diverse. Some bacteria have linear chromosomes, multiple chromosomes or other arrangements.</p>

<h4>Characteristics of Prokaryotic Genetic Material</h4>
<ul>
<li>DNA is not enclosed in a membrane-bound nucleus.</li>
<li>The chromosome is located in the nucleoid region.</li>
<li>Many bacteria have circular chromosomes.</li>
<li>Additional DNA may occur in plasmids.</li>
<li>Genes may be organized into operons.</li>
</ul>

<p>Archaea also possess prokaryotic cellular organization, but their DNA-associated proteins and gene-expression machinery share important similarities with eukaryotes.</p>

<h3>5.7 Plasmids</h3>
<p><strong>Plasmids</strong> are DNA molecules that exist separately from the main chromosome and can replicate independently when they possess the required replication machinery.</p>

<p>Many plasmids are circular and double-stranded, although other forms also exist.</p>

<h4>Characteristics of Plasmids</h4>
<ul>
<li>Usually contain additional genetic information.</li>
<li>May carry genes that provide advantages under particular conditions.</li>
<li>Can sometimes move between bacterial cells.</li>
<li>May be present in multiple copies per cell.</li>
<li>Are important tools in molecular biology and biotechnology.</li>
</ul>

<h4>Types of Plasmids</h4>

<p><strong>1. Fertility plasmids (F plasmids)</strong></p>
<p>Carry genes involved in conjugation and transfer of DNA between bacterial cells.</p>

<p><strong>2. Resistance plasmids (R plasmids)</strong></p>
<p>Carry genes that can provide resistance to one or more antimicrobial agents.</p>

<p><strong>3. Virulence plasmids</strong></p>
<p>Carry genes that may contribute to microbial pathogenicity.</p>

<p><strong>4. Metabolic or degradative plasmids</strong></p>
<p>Carry genes involved in the utilization or breakdown of particular compounds.</p>

<h3>5.8 DNA Replication</h3>
<p><strong>DNA replication</strong> is the process by which a DNA molecule is copied to produce two DNA molecules before cell division.</p>

<p>Replication is described as <strong>semiconservative</strong> because each new DNA molecule contains one original parental strand and one newly synthesized strand.</p>

<h4>5.8.1 Major Steps of DNA Replication</h4>

<p><strong>Step 1: Initiation</strong></p>
<p>Replication begins at specific DNA sequences called origins of replication. Proteins recognize and open the DNA at these sites.</p>

<p><strong>Step 2: Unwinding</strong></p>
<p>Helicase separates the two DNA strands by disrupting the hydrogen bonds between complementary bases.</p>

<p><strong>Step 3: Primer formation</strong></p>
<p>Primase synthesizes short RNA primers that provide starting points for DNA polymerase.</p>

<p><strong>Step 4: DNA synthesis</strong></p>
<p>DNA polymerase adds nucleotides to the growing DNA strand using the original strand as a template.</p>

<p>DNA synthesis occurs in the 5' to 3' direction.</p>

<p><strong>Step 5: Primer removal and replacement</strong></p>
<p>RNA primers are removed and replaced with DNA nucleotides by suitable enzymes.</p>

<p><strong>Step 6: Joining DNA fragments</strong></p>
<p>DNA ligase joins adjacent DNA fragments by sealing breaks in the sugar-phosphate backbone.</p>

<h4>5.8.2 Leading and Lagging Strands</h4>
<p>Because DNA strands are antiparallel and DNA polymerases synthesize DNA only in the 5' to 3' direction, replication proceeds differently on the two templates.</p>

<p><strong>Leading strand:</strong> Synthesized continuously toward the replication fork.</p>

<p><strong>Lagging strand:</strong> Synthesized discontinuously away from the replication fork in short pieces called Okazaki fragments.</p>

<h4>5.8.3 Important Replication Enzymes</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Enzyme or protein</th><th>Function</th></tr>
<tr><td>Helicase</td><td>Separates DNA strands.</td></tr>
<tr><td>Primase</td><td>Synthesizes RNA primers.</td></tr>
<tr><td>DNA polymerase</td><td>Synthesizes DNA using a template.</td></tr>
<tr><td>DNA ligase</td><td>Joins DNA fragments.</td></tr>
<tr><td>Topoisomerase</td><td>Relieves DNA twisting and supercoiling stress.</td></tr>
<tr><td>Single-strand binding proteins</td><td>Stabilize separated DNA strands.</td></tr>
</table>

<h3>5.9 Transcription</h3>
<p><strong>Transcription</strong> is the process by which genetic information in DNA is copied into RNA.</p>

<p>RNA polymerase uses one DNA strand as a template to synthesize an RNA molecule.</p>

<h4>Major Steps</h4>

<p><strong>1. Initiation</strong></p>
<p>RNA polymerase recognizes and binds to a promoter region of DNA with the help of appropriate transcription factors or bacterial sigma factors.</p>

<p><strong>2. Elongation</strong></p>
<p>RNA polymerase moves along the DNA template and adds complementary RNA nucleotides.</p>

<p><strong>3. Termination</strong></p>
<p>Transcription stops when a termination signal is reached and the RNA transcript is released.</p>

<h4>DNA Template and RNA Pairing</h4>
<ul>
<li>DNA A pairs with RNA U.</li>
<li>DNA T pairs with RNA A.</li>
<li>DNA G pairs with RNA C.</li>
<li>DNA C pairs with RNA G.</li>
</ul>

<h4>Worked Example 1: Transcription</h4>
<p>Suppose the DNA template strand is:</p>
<p><strong>3'-TAC GGA CTT-5'</strong></p>

<p>The complementary mRNA sequence is:</p>
<p><strong>5'-AUG CCU GAA-3'</strong></p>

<p>Remember that RNA contains uracil (U), not thymine (T).</p>

<h3>5.10 Translation and Protein Synthesis</h3>
<p><strong>Translation</strong> is the process in which ribosomes use the information in mRNA to assemble amino acids into a polypeptide.</p>

<p>Translation occurs on ribosomes in the cytoplasm.</p>

<h4>5.10.1 The Genetic Code</h4>
<p>The genetic code is the set of rules by which nucleotide triplets called codons specify amino acids or translation signals.</p>

<p>Important characteristics:</p>
<ul>
<li>A codon consists of three nucleotides.</li>
<li>There are 64 possible codons in the standard genetic code.</li>
<li>61 codons specify amino acids.</li>
<li>Three codons signal termination.</li>
<li>Several codons can specify the same amino acid.</li>
<li>The code is nearly universal, with some exceptions.</li>
</ul>

<h4>5.10.2 Start and Stop Codons</h4>
<p><strong>Start codon:</strong> AUG usually signals the beginning of translation and codes for methionine. In bacteria, the initiating amino acid is a modified form called N-formylmethionine (fMet).</p>

<p><strong>Stop codons:</strong></p>
<ul>
<li>UAA.</li>
<li>UAG.</li>
<li>UGA.</li>
</ul>

<p>Stop codons are recognized by release factors rather than tRNA molecules carrying amino acids.</p>

<h4>5.10.3 Major Steps of Translation</h4>

<p><strong>1. Initiation</strong></p>
<p>The small ribosomal subunit binds to mRNA. Initiator tRNA recognizes the start codon, and the large ribosomal subunit joins.</p>

<p><strong>2. Elongation</strong></p>
<p>tRNAs deliver amino acids to the ribosome. Peptide bonds form, and the ribosome moves along the mRNA.</p>

<p><strong>3. Termination</strong></p>
<p>When a stop codon enters the ribosome, a release factor triggers the release of the completed polypeptide.</p>

<h3>5.11 The Central Dogma of Molecular Biology</h3>
<p>The central dogma describes the main flow of genetic information in cellular organisms:</p>

<p><strong>DNA → RNA → Protein</strong></p>

<ul>
<li>DNA replication copies DNA.</li>
<li>Transcription produces RNA from DNA.</li>
<li>Translation uses mRNA to produce proteins.</li>
</ul>

<p>Some biological systems have additional information-transfer processes. For example, retroviruses use reverse transcriptase to synthesize DNA from an RNA template.</p>

<h3>5.12 Regulation of Gene Expression</h3>
<p><strong>Gene regulation</strong> is the control of when, where and how much a gene product is produced.</p>

<p>Microorganisms regulate genes to respond to environmental changes, conserve energy and coordinate cellular activities.</p>

<h4>5.12.1 Operons</h4>
<p>An <strong>operon</strong> is a group of bacterial genes controlled by a shared regulatory region and commonly transcribed together into one mRNA molecule.</p>

<p>A typical operon includes:</p>
<ul>
<li><strong>Promoter:</strong> DNA region where RNA polymerase binds.</li>
<li><strong>Operator:</strong> Regulatory DNA region where certain regulatory proteins bind.</li>
<li><strong>Structural genes:</strong> Genes encoding functional products.</li>
<li><strong>Regulatory gene:</strong> A gene that produces a regulator; it may be located outside the operon.</li>
</ul>

<h4>5.12.2 The Lac Operon</h4>
<p>The lac operon of <em>Escherichia coli</em> is a classic example of an inducible gene-regulation system involved in lactose utilization.</p>

<p>It includes three major structural genes:</p>
<ul>
<li><strong>lacZ:</strong> Encodes beta-galactosidase, which breaks lactose into glucose and galactose.</li>
<li><strong>lacY:</strong> Encodes lactose permease, which helps lactose enter the cell.</li>
<li><strong>lacA:</strong> Encodes thiogalactoside transacetylase.</li>
</ul>

<p><strong>When lactose is absent:</strong> The lac repressor binds to the operator and reduces transcription.</p>

<p><strong>When lactose is present:</strong> Allolactose, a lactose-derived inducer, binds the repressor and reduces its ability to bind the operator. Transcription can occur.</p>

<p><strong>Role of glucose:</strong> The strongest lac operon expression generally occurs when lactose is present and glucose is low. Low glucose supports increased cAMP, which forms a complex with CAP and promotes transcription.</p>

<h4>5.12.3 The Trp Operon</h4>
<p>The trp operon is a classic repressible operon involved in tryptophan biosynthesis.</p>

<p><strong>When tryptophan is scarce:</strong> The repressor remains inactive, allowing transcription of genes involved in tryptophan synthesis.</p>

<p><strong>When tryptophan is abundant:</strong> Tryptophan acts as a corepressor, activating the repressor so it can bind the operator and reduce transcription.</p>

<h4>Lac versus Trp Operon</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Lac operon</th><th>Trp operon</th></tr>
<tr><td>General type</td><td>Inducible</td><td>Repressible</td></tr>
<tr><td>Main function</td><td>Lactose utilization</td><td>Tryptophan synthesis</td></tr>
<tr><td>When substrate/product is absent</td><td>Usually repressed</td><td>Usually expressed</td></tr>
<tr><td>Regulatory molecule</td><td>Allolactose acts as inducer</td><td>Tryptophan acts as corepressor</td></tr>
</table>

<h3>5.13 Mutations</h3>
<p><strong>Mutation</strong> is a permanent change in the nucleotide sequence of genetic material.</p>

<p>Mutations may occur spontaneously during DNA replication or be induced by environmental mutagens.</p>

<h4>5.13.1 Types of Mutations</h4>

<p><strong>A. Substitution mutation</strong></p>
<p>One nucleotide is replaced by another nucleotide.</p>

<p>Substitution mutations may be:</p>
<ul>
<li><strong>Silent mutation:</strong> Changes a codon without changing the encoded amino acid.</li>
<li><strong>Missense mutation:</strong> Changes a codon so that a different amino acid is incorporated.</li>
<li><strong>Nonsense mutation:</strong> Changes an amino-acid codon into a stop codon.</li>
</ul>

<p><strong>B. Insertion mutation</strong></p>
<p>One or more nucleotides are added to the DNA sequence.</p>

<p><strong>C. Deletion mutation</strong></p>
<p>One or more nucleotides are removed from the DNA sequence.</p>

<p><strong>D. Frameshift mutation</strong></p>
<p>An insertion or deletion that changes the reading frame, usually when the number of inserted or deleted nucleotides is not a multiple of three.</p>

<h4>5.13.2 Effects of Mutations</h4>
<ul>
<li>May have no observable effect.</li>
<li>May alter protein structure or function.</li>
<li>May improve survival under a particular environmental condition.</li>
<li>May reduce cellular fitness.</li>
<li>May cause loss of an important function.</li>
<li>May contribute to antibiotic resistance.</li>
</ul>

<p>Mutations are not automatically beneficial or harmful. Their effects depend on the genetic change and the environment.</p>

<h3>5.14 Mutagens</h3>
<p><strong>Mutagens</strong> are physical, chemical or biological agents that increase the frequency of mutations.</p>

<h4>Physical Mutagens</h4>
<ul>
<li><strong>Ultraviolet radiation:</strong> Can cause DNA lesions such as pyrimidine dimers.</li>
<li><strong>Ionizing radiation:</strong> Can damage DNA directly or through reactive chemical species.</li>
</ul>

<h4>Chemical Mutagens</h4>
<ul>
<li>Base analogues that resemble normal DNA bases.</li>
<li>Alkylating agents that chemically modify DNA bases.</li>
<li>Intercalating agents that insert between DNA base pairs and may cause insertion or deletion mutations.</li>
</ul>

<h4>Biological Sources</h4>
<p>Some mobile genetic elements and biological processes can alter DNA sequences or influence genome structure.</p>

<h3>5.15 DNA Repair Mechanisms</h3>
<p>Microorganisms possess DNA repair systems that detect and correct many types of genetic damage.</p>

<p>Important mechanisms include:</p>

<ul>
<li><strong>Proofreading:</strong> Some DNA polymerases correct incorrectly inserted nucleotides during replication.</li>
<li><strong>Mismatch repair:</strong> Corrects certain mismatched bases that escape proofreading.</li>
<li><strong>Base excision repair:</strong> Removes damaged or chemically altered bases.</li>
<li><strong>Nucleotide excision repair:</strong> Removes sections of DNA containing certain bulky lesions.</li>
<li><strong>Recombination repair:</strong> Helps recover damaged or broken DNA using homologous DNA information.</li>
</ul>

<p>DNA repair is essential for maintaining genome stability, although repair is not always perfect.</p>

<h3>5.16 Genetic Recombination</h3>
<p><strong>Genetic recombination</strong> is the rearrangement or exchange of genetic material, producing new combinations of genetic information.</p>

<p>Recombination can increase genetic diversity and help microorganisms acquire new characteristics.</p>

<h3>5.17 Horizontal Gene Transfer</h3>
<p><strong>Horizontal gene transfer (HGT)</strong> is the movement of genetic material between organisms other than through direct parent-to-descendant inheritance.</p>

<p>It is especially important in bacterial evolution and the spread of antibiotic-resistance genes.</p>

<p>Three major mechanisms are transformation, transduction and conjugation.</p>

<h4>5.17.1 Transformation</h4>
<p><strong>Transformation</strong> is the uptake of free or naked DNA from the environment by a competent bacterial cell.</p>

<p>Important features:</p>
<ul>
<li>DNA is released from other cells, often following cell lysis.</li>
<li>A competent recipient cell takes up environmental DNA.</li>
<li>The DNA may integrate into the chromosome by recombination or persist as a suitable replicating DNA molecule.</li>
<li>Not all bacteria are naturally competent.</li>
</ul>

<h4>5.17.2 Transduction</h4>
<p><strong>Transduction</strong> is the transfer of bacterial DNA from one bacterium to another through a bacteriophage.</p>

<p>A bacteriophage is a virus that infects bacteria.</p>

<p>Two major types are:</p>

<p><strong>Generalized transduction:</strong> During the production of new phage particles, bacterial DNA fragments may accidentally be packaged into phage particles. These particles can transfer bacterial DNA to another cell.</p>

<p><strong>Specialized transduction:</strong> Certain temperate phages transfer specific bacterial genes located near the site where the phage genome was integrated into the bacterial chromosome.</p>

<h4>5.17.3 Conjugation</h4>
<p><strong>Conjugation</strong> is the transfer of genetic material between bacterial cells through direct cell-to-cell contact.</p>

<p>In many examples, conjugation involves an F plasmid or related conjugative elements.</p>

<p>General features:</p>
<ul>
<li>A donor cell carries the necessary transfer genes.</li>
<li>Cell contact is established.</li>
<li>DNA is transferred through a specialized transfer system.</li>
<li>The recipient may acquire new genetic characteristics.</li>
</ul>

<h4>Comparison of Horizontal Gene Transfer</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Mechanism</th><th>How DNA is acquired</th><th>Main requirement</th></tr>
<tr><td>Transformation</td><td>Free environmental DNA</td><td>Competent recipient cell</td></tr>
<tr><td>Transduction</td><td>Bacteriophage-mediated DNA transfer</td><td>Bacteriophage</td></tr>
<tr><td>Conjugation</td><td>Direct cell-to-cell DNA transfer</td><td>Suitable conjugative transfer machinery</td></tr>
</table>

<h3>5.18 Antibiotic Resistance and Microbial Genetics</h3>
<p><strong>Antibiotic resistance</strong> is the ability of bacteria to survive or grow in the presence of an antibiotic concentration that would normally inhibit susceptible bacteria.</p>

<p>Resistance may arise through mutation or acquisition of resistance genes from other bacteria.</p>

<h4>Major Genetic Mechanisms of Resistance</h4>
<ul>
<li><strong>Enzymatic inactivation:</strong> Bacteria produce enzymes that modify or destroy an antibiotic.</li>
<li><strong>Target modification:</strong> Changes occur in the antibiotic's cellular target.</li>
<li><strong>Reduced permeability:</strong> Changes reduce antibiotic entry into the cell.</li>
<li><strong>Efflux pumps:</strong> Transport proteins remove antibiotics from the cell.</li>
<li><strong>Alternative metabolic pathways:</strong> Bacteria use alternative biochemical routes that bypass an inhibited step.</li>
</ul>

<p>Resistance genes may be carried on chromosomes, plasmids or other mobile genetic elements.</p>

<p><strong>Important distinction:</strong> Antibiotics do not intentionally teach bacteria to become resistant. Resistant variants may already exist or arise through genetic change, and antibiotic exposure selects for those that survive and reproduce.</p>

<h3>5.19 Mobile Genetic Elements</h3>
<p>Mobile genetic elements are DNA sequences capable of moving within or between genetic molecules.</p>

<p>Examples include:</p>

<ul>
<li><strong>Insertion sequences:</strong> Simple transposable elements containing genes required for their movement.</li>
<li><strong>Transposons:</strong> DNA segments that can move between different DNA locations.</li>
<li><strong>Integrons:</strong> Genetic systems that capture and express gene cassettes, often contributing to antimicrobial resistance.</li>
<li><strong>Plasmids:</strong> Independently replicating DNA elements that may carry transferable genes.</li>
</ul>

<h3>5.20 Molecular Techniques in Microbiology</h3>

<h4>5.20.1 Polymerase Chain Reaction (PCR)</h4>
<p><strong>PCR</strong> is a laboratory technique used to amplify a selected DNA sequence, producing many copies from a small initial amount of DNA.</p>

<p>Major steps:</p>
<ol>
<li><strong>Denaturation:</strong> Heating separates double-stranded DNA into single strands.</li>
<li><strong>Annealing:</strong> Cooling allows primers to bind to complementary target sequences.</li>
<li><strong>Extension:</strong> A thermostable DNA polymerase extends the primers to synthesize new DNA.</li>
</ol>

<p>These steps are repeated for multiple cycles, leading to amplification of the target DNA region.</p>

<p>Applications:</p>
<ul>
<li>Detection of microbial pathogens.</li>
<li>Identification of microorganisms.</li>
<li>Genetic research.</li>
<li>Detection of selected resistance genes.</li>
<li>DNA analysis and biotechnology.</li>
</ul>

<h4>5.20.2 Gel Electrophoresis</h4>
<p><strong>Gel electrophoresis</strong> separates DNA fragments according to their size as they move through a gel under an electric field.</p>

<p>DNA is negatively charged because of its phosphate backbone and generally moves toward the positive electrode.</p>

<p>Smaller DNA fragments usually move through the gel more rapidly and travel farther than larger fragments under comparable conditions.</p>

<h4>5.20.3 DNA Sequencing</h4>
<p><strong>DNA sequencing</strong> determines the order of nucleotides in a DNA molecule.</p>

<p>Applications include:</p>
<ul>
<li>Microbial identification.</li>
<li>Genome analysis.</li>
<li>Evolutionary studies.</li>
<li>Detection of genetic variation.</li>
<li>Investigation of antimicrobial resistance.</li>
</ul>

<h4>5.20.4 Restriction Enzymes</h4>
<p>Restriction enzymes recognize specific DNA sequences and cut DNA at or near those recognition sites.</p>

<p>They are important tools in molecular cloning and recombinant DNA technology.</p>

<h4>5.20.5 Recombinant DNA Technology</h4>
<p><strong>Recombinant DNA technology</strong> involves combining DNA sequences from different sources to create a new DNA molecule.</p>

<p>Common steps include:</p>
<ol>
<li>Identifying and obtaining the DNA sequence of interest.</li>
<li>Preparing a suitable vector, such as a plasmid.</li>
<li>Joining the DNA insert and vector using appropriate molecular techniques.</li>
<li>Introducing the recombinant DNA into a suitable host.</li>
<li>Selecting and examining cells that contain the desired construct.</li>
<li>Expressing or studying the inserted gene.</li>
</ol>

<h3>5.21 Genetic Engineering in Microbiology</h3>
<p><strong>Genetic engineering</strong> is the deliberate modification of genetic material using molecular techniques.</p>

<p>Applications include:</p>
<ul>
<li>Production of recombinant proteins.</li>
<li>Development of diagnostic tools.</li>
<li>Research on gene function.</li>
<li>Development of microbial strains for industrial production.</li>
<li>Production of certain vaccines and therapeutic substances.</li>
<li>Environmental biotechnology and bioremediation research.</li>
</ul>

<h4>Example: Recombinant Insulin Production</h4>
<p>The human insulin gene or an appropriate DNA sequence encoding insulin is introduced into a suitable production system. Engineered microorganisms can then produce insulin-related products under controlled industrial conditions.</p>

<p>The produced protein must undergo appropriate processing, purification and quality testing before medical use.</p>

<h3>5.22 CRISPR-Cas Systems</h3>
<p><strong>CRISPR-Cas</strong> systems are adaptive defense systems found in many bacteria and archaea. They help protect cells against certain invading genetic elements, including bacteriophages.</p>

<p>In biotechnology, modified CRISPR-Cas systems can be used for targeted genome editing.</p>

<p>Basic concept:</p>
<ul>
<li>CRISPR regions contain repeated DNA sequences separated by spacer sequences.</li>
<li>Some spacer sequences originate from previously encountered genetic elements.</li>
<li>Cas proteins participate in recognizing and targeting matching nucleic acid sequences.</li>
<li>Engineered systems can guide molecular tools to selected DNA regions.</li>
</ul>

<p>CRISPR technology is used in genetic research, biotechnology and the development of potential medical applications.</p>

<h3>5.23 Viruses and Genetic Information</h3>
<p>Viruses are acellular infectious agents that require host cells for replication.</p>

<p>Viral genomes may consist of:</p>
<ul>
<li>DNA or RNA.</li>
<li>Single-stranded or double-stranded nucleic acid.</li>
<li>Linear, circular or segmented genetic material, depending on the virus.</li>
</ul>

<p>Some RNA viruses use RNA-dependent RNA polymerase to copy their genomes. Retroviruses use reverse transcriptase to produce DNA from an RNA template.</p>

<h3>5.24 Importance of Microbial Genetic Variation</h3>
<p>Genetic variation provides the raw material for evolution by natural selection.</p>

<p>Variation may arise through:</p>
<ul>
<li>Spontaneous mutation.</li>
<li>Induced mutation.</li>
<li>Horizontal gene transfer.</li>
<li>Genetic recombination.</li>
<li>Mobile genetic elements.</li>
</ul>

<p>These processes can influence microbial adaptation, pathogenicity, metabolism and resistance to antimicrobial agents.</p>

<h3>5.25 Key Terms</h3>
<ul>
<li><strong>DNA:</strong> Molecule that stores hereditary information in most cellular organisms.</li>
<li><strong>RNA:</strong> Nucleic acid involved in gene expression and regulation.</li>
<li><strong>Gene:</strong> DNA sequence contributing to a functional product.</li>
<li><strong>Genome:</strong> Complete genetic material.</li>
<li><strong>Chromosome:</strong> Large DNA molecule containing genetic information.</li>
<li><strong>Plasmid:</strong> DNA molecule separate from the main chromosome that can replicate independently.</li>
<li><strong>Replication:</strong> Copying of DNA.</li>
<li><strong>Transcription:</strong> Production of RNA using DNA as a template.</li>
<li><strong>Translation:</strong> Production of a polypeptide using mRNA information.</li>
<li><strong>Codon:</strong> Three-nucleotide sequence in mRNA that specifies an amino acid or stop signal.</li>
<li><strong>Mutation:</strong> Change in genetic sequence.</li>
<li><strong>Mutagen:</strong> Agent that increases mutation frequency.</li>
<li><strong>Transformation:</strong> Uptake of environmental DNA.</li>
<li><strong>Transduction:</strong> Bacteriophage-mediated gene transfer.</li>
<li><strong>Conjugation:</strong> Direct cell-to-cell genetic transfer.</li>
<li><strong>Operon:</strong> Group of genes regulated and commonly transcribed together.</li>
<li><strong>Recombinant DNA:</strong> DNA molecule constructed from genetic material of different sources.</li>
<li><strong>PCR:</strong> Technique for amplifying selected DNA sequences.</li>
</ul>

<h3>5.26 Chapter Summary</h3>
<p>Microbial genetics studies hereditary information and variation in microorganisms. DNA stores genetic information, while RNA plays major roles in gene expression and regulation. Genes are functional DNA sequences, chromosomes contain many genes, and plasmids provide additional genetic information.</p>

<p>DNA replication produces copies of genetic material. Transcription produces RNA from DNA, and translation uses mRNA to assemble proteins. Gene expression can be regulated through operons and other regulatory mechanisms.</p>

<p>Mutations change genetic sequences and may affect microbial characteristics. DNA repair systems help maintain genome stability. Microorganisms also exchange genetic material through transformation, transduction and conjugation.</p>

<p>Modern molecular methods such as PCR, gel electrophoresis, DNA sequencing, recombinant DNA technology and CRISPR-Cas systems have important applications in microbiology, medicine and biotechnology.</p>

<h3>5.27 Review Questions</h3>
<ol>
<li>Define microbial genetics and explain its importance.</li>
<li>Describe the chemical components of DNA.</li>
<li>Explain complementary base pairing in DNA.</li>
<li>Differentiate DNA and RNA.</li>
<li>Explain the functions of mRNA, tRNA and rRNA.</li>
<li>Define gene, genome, chromosome and plasmid.</li>
<li>Describe the major characteristics of bacterial chromosomes.</li>
<li>Explain the importance of plasmids in bacteria.</li>
<li>Describe DNA replication step by step.</li>
<li>What is semiconservative replication?</li>
<li>Differentiate leading and lagging strands.</li>
<li>Explain the functions of helicase, primase, DNA polymerase and ligase.</li>
<li>Define transcription and describe its major stages.</li>
<li>Define translation and explain the role of ribosomes.</li>
<li>What are codons and anticodons?</li>
<li>Explain the central dogma of molecular biology.</li>
<li>Compare the lac operon and trp operon.</li>
<li>Define mutation and describe its major types.</li>
<li>Differentiate silent, missense and nonsense mutations.</li>
<li>Explain the importance of DNA repair mechanisms.</li>
<li>Define horizontal gene transfer.</li>
<li>Differentiate transformation, transduction and conjugation.</li>
<li>Explain how genetic changes contribute to antibiotic resistance.</li>
<li>Describe the major steps and applications of PCR.</li>
<li>Explain recombinant DNA technology and its applications.</li>
<li>Discuss the importance of CRISPR-Cas systems.</li>
</ol>

<h3>5.28 Multiple Choice Questions</h3>
<ol>
<li><p>Microbial genetics is primarily the study of:</p><p>A. Heredity and variation in microorganisms<br>B. Weather patterns<br>C. Rock formation<br>D. Soil texture only</p><p><strong>Answer: A.</strong> Microbial genetics investigates how genetic information is inherited and changed in microorganisms.</p></li>

<li><p>Which sugar is found in DNA?</p><p>A. Ribose<br>B. Deoxyribose<br>C. Glucose<br>D. Fructose</p><p><strong>Answer: B.</strong> DNA contains deoxyribose, while RNA contains ribose.</p></li>

<li><p>Which nitrogenous base is found in RNA instead of thymine?</p><p>A. Adenine<br>B. Guanine<br>C. Uracil<br>D. Cytosine</p><p><strong>Answer: C.</strong> RNA contains uracil in place of thymine.</p></li>

<li><p>In DNA, adenine pairs with:</p><p>A. Cytosine<br>B. Guanine<br>C. Thymine<br>D. Uracil</p><p><strong>Answer: C.</strong> Adenine pairs with thymine in ordinary DNA.</p></li>

<li><p>Which type of RNA carries genetic information to ribosomes?</p><p>A. tRNA<br>B. mRNA<br>C. rRNA<br>D. All enzymes</p><p><strong>Answer: B.</strong> Messenger RNA carries the coding information used in translation.</p></li>

<li><p>Which RNA carries amino acids to the ribosome?</p><p>A. mRNA<br>B. tRNA<br>C. rRNA<br>D. DNA</p><p><strong>Answer: B.</strong> Transfer RNA delivers amino acids during protein synthesis.</p></li>

<li><p>The main DNA-containing region in a typical bacterial cell is called the:</p><p>A. Nucleus<br>B. Nucleoid<br>C. Mitochondrion<br>D. Golgi body</p><p><strong>Answer: B.</strong> The nucleoid is the region containing the bacterial chromosome.</p></li>

<li><p>DNA molecules that exist separately from the main chromosome are commonly called:</p><p>A. Ribosomes<br>B. Plasmids<br>C. Lysosomes<br>D. Capsules</p><p><strong>Answer: B.</strong> Plasmids are additional DNA molecules that can replicate independently.</p></li>

<li><p>DNA replication is described as:</p><p>A. Conservative only<br>B. Semiconservative<br>C. Random protein synthesis<br>D. Translation</p><p><strong>Answer: B.</strong> Each daughter DNA molecule contains one parental strand and one newly synthesized strand.</p></li>

<li><p>Which enzyme unwinds DNA during replication?</p><p>A. Ligase<br>B. Helicase<br>C. Amylase<br>D. Protease</p><p><strong>Answer: B.</strong> Helicase separates the DNA strands.</p></li>

<li><p>Which enzyme synthesizes RNA primers during DNA replication?</p><p>A. Primase<br>B. Ligase<br>C. Catalase<br>D. Lipase</p><p><strong>Answer: A.</strong> Primase produces short RNA primers.</p></li>

<li><p>DNA polymerase generally synthesizes new DNA in which direction?</p><p>A. 3' to 5'<br>B. 5' to 3'<br>C. Both directions on the same growing strand<br>D. No fixed direction</p><p><strong>Answer: B.</strong> DNA polymerases extend the new strand in the 5' to 3' direction.</p></li>

<li><p>Short DNA fragments produced on the lagging strand are called:</p><p>A. Okazaki fragments<br>B. Codons<br>C. Introns<br>D. Anticodons</p><p><strong>Answer: A.</strong> Okazaki fragments are synthesized discontinuously on the lagging strand.</p></li>

<li><p>Transcription produces:</p><p>A. RNA from a DNA template<br>B. DNA from protein<br>C. Protein from lipid<br>D. ATP from oxygen only</p><p><strong>Answer: A.</strong> RNA polymerase uses DNA as a template to produce RNA.</p></li>

<li><p>Translation occurs on:</p><p>A. Ribosomes<br>B. Cell walls<br>C. Capsules<br>D. Flagella</p><p><strong>Answer: A.</strong> Ribosomes translate mRNA into polypeptides.</p></li>

<li><p>Which is the usual start codon?</p><p>A. UAA<br>B. UAG<br>C. AUG<br>D. UGA</p><p><strong>Answer: C.</strong> AUG is the usual start codon and specifies methionine in the standard genetic code.</p></li>

<li><p>Which of the following is a stop codon?</p><p>A. AUG<br>B. UAA<br>C. GGG<br>D. CCA</p><p><strong>Answer: B.</strong> UAA is one of the three standard stop codons.</p></li>

<li><p>The central dogma is commonly represented as:</p><p>A. Protein → DNA → RNA<br>B. DNA → RNA → Protein<br>C. RNA → Lipid → DNA<br>D. ATP → DNA → Water</p><p><strong>Answer: B.</strong> The central dogma describes the main flow of genetic information.</p></li>

<li><p>The lac operon is mainly involved in:</p><p>A. Lactose utilization<br>B. Nitrogen fixation<br>C. DNA repair only<br>D. Cell wall synthesis only</p><p><strong>Answer: A.</strong> The lac operon controls genes involved in lactose uptake and metabolism.</p></li>

<li><p>The trp operon is an example of a:</p><p>A. Repressible operon<br>B. Constitutively active virus<br>C. Plasmid only<br>D. Ribosomal enzyme</p><p><strong>Answer: A.</strong> Tryptophan acts as a corepressor to reduce expression when it is abundant.</p></li>

<li><p>A mutation that changes an amino-acid codon into a stop codon is:</p><p>A. Silent<br>B. Missense<br>C. Nonsense<br>D. Neutralization</p><p><strong>Answer: C.</strong> A nonsense mutation introduces a premature stop codon.</p></li>

<li><p>A mutation that changes the reading frame is commonly caused by:</p><p>A. Certain insertions or deletions<br>B. Water absorption<br>C. Normal protein folding<br>D. Osmosis</p><p><strong>Answer: A.</strong> Insertions or deletions not in multiples of three can shift the reading frame.</p></li>

<li><p>Uptake of naked DNA from the environment is called:</p><p>A. Conjugation<br>B. Transformation<br>C. Transduction<br>D. Translation</p><p><strong>Answer: B.</strong> Transformation involves uptake of free environmental DNA.</p></li>

<li><p>DNA transfer mediated by bacteriophages is called:</p><p>A. Transduction<br>B. Transformation<br>C. Conjugation<br>D. Replication</p><p><strong>Answer: A.</strong> Transduction is bacteriophage-mediated gene transfer.</p></li>

<li><p>Direct cell-to-cell transfer of bacterial genetic material is called:</p><p>A. Translation<br>B. Conjugation<br>C. Transcription<br>D. Fermentation</p><p><strong>Answer: B.</strong> Conjugation requires direct cell contact and suitable transfer machinery.</p></li>

<li><p>Which technique amplifies a selected DNA sequence?</p><p>A. PCR<br>B. Gram staining<br>C. Autoclaving<br>D. Filtration</p><p><strong>Answer: A.</strong> PCR uses repeated cycles to amplify target DNA.</p></li>

<li><p>Which technique separates DNA fragments according to size?</p><p>A. Gel electrophoresis<br>B. Fermentation<br>C. Binary fission<br>D. Capsule staining</p><p><strong>Answer: A.</strong> DNA fragments migrate through a gel at rates influenced by their size.</p></li>

<li><p>Which enzyme cuts DNA at specific recognition sequences?</p><p>A. Restriction enzyme<br>B. Amylase<br>C. Lipase<br>D. RNA polymerase</p><p><strong>Answer: A.</strong> Restriction enzymes recognize particular DNA sequences and cut DNA.</p></li>

<li><p>Which technology is widely used for targeted genome editing?</p><p>A. CRISPR-Cas<br>B. Gram staining<br>C. Simple diffusion<br>D. Turbidity measurement</p><p><strong>Answer: A.</strong> Engineered CRISPR-Cas systems can target selected DNA sequences.</p></li>

<li><p>Antibiotic exposure mainly selects for:</p><p>A. Susceptible cells only<br>B. Resistant cells that survive and reproduce<br>C. Cells without genetic material<br>D. All cells equally</p><p><strong>Answer: B.</strong> Antibiotics create selection pressure favoring resistant variants.</p></li>
</ol>

<h3>5.29 Examination Tips</h3>
<ul>
<li>Memorize the four DNA bases and their complementary pairs.</li>
<li>Know the difference between DNA and RNA.</li>
<li>Understand the roles of mRNA, tRNA and rRNA.</li>
<li>Learn DNA replication enzymes and their functions.</li>
<li>Distinguish replication, transcription and translation.</li>
<li>Memorize AUG as the usual start codon and UAA, UAG and UGA as stop codons.</li>
<li>Understand the lac and trp operons.</li>
<li>Practice identifying silent, missense, nonsense and frameshift mutations.</li>
<li>Never confuse transformation, transduction and conjugation.</li>
<li>Understand how genetic changes and gene transfer contribute to antibiotic resistance.</li>
<li>Know the major steps of PCR and the purpose of gel electrophoresis.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 5 loaded successfully.");
})();
