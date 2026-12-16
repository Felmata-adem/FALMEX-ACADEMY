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

  chapters[3] = {
    title: "Chapter 4: Microbial Metabolism",
    content: `
<h2>CHAPTER 4: MICROBIAL METABOLISM</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define microbial metabolism and explain its importance.</li>
<li>Differentiate catabolism from anabolism.</li>
<li>Explain enzyme structure, function and regulation.</li>
<li>Describe ATP and its role in cellular energy transfer.</li>
<li>Explain oxidation-reduction reactions.</li>
<li>Describe glycolysis, pyruvate oxidation and the Krebs cycle.</li>
<li>Explain the electron transport chain and chemiosmosis.</li>
<li>Compare aerobic respiration, anaerobic respiration and fermentation.</li>
<li>Explain basic microbial photosynthesis.</li>
<li>Describe the regulation of microbial metabolic pathways.</li>
</ul>

<h3>4.1 Introduction to Microbial Metabolism</h3>
<p><strong>Metabolism</strong> is the total sum of all chemical reactions that occur inside a living cell. These reactions allow microorganisms to obtain energy, synthesize cellular materials, maintain their structures and reproduce.</p>

<p>Microbial metabolism includes two major categories of reactions:</p>
<ol>
<li><strong>Catabolism:</strong> Breakdown of complex molecules into simpler molecules, usually releasing energy.</li>
<li><strong>Anabolism:</strong> Synthesis of complex molecules from simpler molecules, usually requiring energy.</li>
</ol>

<p>Metabolism is essential because microorganisms need energy and raw materials to perform cellular activities such as transport, movement, growth, repair and reproduction.</p>

<h3>4.2 Catabolism</h3>
<p><strong>Catabolism</strong> refers to metabolic reactions in which complex substances are broken down into simpler products.</p>

<p>Examples include:</p>
<ul>
<li>Breakdown of glucose during glycolysis.</li>
<li>Oxidation of fatty acids.</li>
<li>Degradation of proteins into amino acids.</li>
<li>Breakdown of organic compounds during fermentation.</li>
</ul>

<p>Important characteristics:</p>
<ul>
<li>Often releases usable energy.</li>
<li>May produce ATP.</li>
<li>Produces smaller molecules that can enter other metabolic pathways.</li>
<li>Frequently involves oxidation reactions.</li>
</ul>

<h3>4.3 Anabolism</h3>
<p><strong>Anabolism</strong> refers to metabolic reactions that build complex molecules from simpler substances.</p>

<p>Examples include:</p>
<ul>
<li>Protein synthesis from amino acids.</li>
<li>DNA synthesis from nucleotides.</li>
<li>Formation of cell wall components.</li>
<li>Synthesis of phospholipids.</li>
<li>Production of carbohydrates from smaller carbon compounds.</li>
</ul>

<p>Important characteristics:</p>
<ul>
<li>Requires energy input.</li>
<li>Uses building blocks supplied by metabolism.</li>
<li>Supports growth, repair and reproduction.</li>
<li>Often involves reduction reactions.</li>
</ul>

<h4>Catabolism versus Anabolism</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Catabolism</th><th>Anabolism</th></tr>
<tr><td>Main function</td><td>Breaks down molecules</td><td>Builds molecules</td></tr>
<tr><td>Energy relationship</td><td>Usually releases energy</td><td>Usually requires energy</td></tr>
<tr><td>Products</td><td>Simpler molecules</td><td>Complex molecules</td></tr>
<tr><td>Example</td><td>Glycolysis</td><td>Protein synthesis</td></tr>
<tr><td>Biological role</td><td>Energy and building-block supply</td><td>Growth and cell construction</td></tr>
</table>

<h3>4.4 Enzymes and Their Functions</h3>
<p><strong>Enzymes</strong> are biological catalysts that increase the rate of chemical reactions without being consumed permanently in the reactions.</p>

<p>Most enzymes are proteins, although some RNA molecules called ribozymes also have catalytic activity.</p>

<h4>Important Functions of Enzymes</h4>
<ul>
<li>Accelerate metabolic reactions.</li>
<li>Help break down nutrients.</li>
<li>Support ATP production.</li>
<li>Participate in DNA replication and repair.</li>
<li>Help synthesize cellular structures.</li>
<li>Regulate metabolic pathways.</li>
</ul>

<h4>4.4.1 How Enzymes Work</h4>
<p>A substance on which an enzyme acts is called a <strong>substrate</strong>. The substrate binds to a specific region of the enzyme called the <strong>active site</strong>.</p>

<p>The enzyme-substrate interaction can be represented as:</p>
<p><strong>E + S ⇌ ES → E + P</strong></p>

<ul>
<li>E = Enzyme</li>
<li>S = Substrate</li>
<li>ES = Enzyme-substrate complex</li>
<li>P = Product</li>
</ul>

<p>The enzyme lowers the activation energy required for the reaction. It does not change the overall free-energy difference between reactants and products or change the reaction's equilibrium position.</p>

<h4>4.4.2 Models of Enzyme Action</h4>
<p><strong>Lock-and-key model:</strong> The active site is considered to have a shape complementary to the substrate.</p>

<p><strong>Induced-fit model:</strong> Binding of the substrate causes a conformational adjustment in the enzyme, improving the fit and supporting catalysis.</p>

<h4>4.4.3 Factors Affecting Enzyme Activity</h4>
<ol>
<li><strong>Temperature:</strong> Increasing temperature generally increases reaction rate up to an optimum. Excessive heat may denature the enzyme.</li>
<li><strong>pH:</strong> Each enzyme has a suitable pH range. Extreme pH may alter the active site or protein structure.</li>
<li><strong>Substrate concentration:</strong> Reaction rate increases with substrate concentration until enzyme active sites become saturated.</li>
<li><strong>Enzyme concentration:</strong> Increasing enzyme concentration can increase reaction rate when sufficient substrate is available.</li>
<li><strong>Inhibitors:</strong> Certain substances reduce enzyme activity.</li>
<li><strong>Cofactors:</strong> Some enzymes require non-protein components to function.</li>
</ol>

<h4>4.4.4 Enzyme Inhibition</h4>
<p><strong>Competitive inhibition:</strong> An inhibitor competes with the substrate for the enzyme's active site. Increasing substrate concentration can reduce the effect of a reversible competitive inhibitor.</p>

<p><strong>Noncompetitive inhibition:</strong> An inhibitor binds at a site other than the active site and reduces catalytic activity. In the pure noncompetitive case, increasing substrate concentration does not fully overcome the inhibition.</p>

<p><strong>Uncompetitive inhibition:</strong> The inhibitor binds to the enzyme-substrate complex and reduces product formation.</p>

<p><strong>Irreversible inhibition:</strong> An inhibitor permanently or very strongly inactivates an enzyme, often through covalent modification.</p>

<h4>4.4.5 Cofactors and Coenzymes</h4>
<p>A <strong>cofactor</strong> is a non-protein component required for the activity of certain enzymes.</p>

<p>Types include:</p>
<ul>
<li><strong>Inorganic cofactors:</strong> Metal ions such as Mg2+, Zn2+ and Fe2+.</li>
<li><strong>Coenzymes:</strong> Organic molecules that assist enzyme reactions.</li>
</ul>

<p>Examples of important coenzymes:</p>
<ul>
<li><strong>NAD+:</strong> Accepts electrons during oxidation reactions.</li>
<li><strong>FAD:</strong> Participates in oxidation-reduction reactions.</li>
<li><strong>Coenzyme A:</strong> Transfers acyl groups, including acetyl groups.</li>
<li><strong>NADP+:</strong> Functions in many biosynthetic and redox reactions.</li>
</ul>

<h3>4.5 ATP: The Energy Currency of the Cell</h3>
<p><strong>ATP (adenosine triphosphate)</strong> is a molecule that transfers usable energy to many cellular processes.</p>

<p>ATP consists of:</p>
<ul>
<li>Adenine, a nitrogenous base.</li>
<li>Ribose, a five-carbon sugar.</li>
<li>Three phosphate groups.</li>
</ul>

<p>ATP hydrolysis is commonly represented as:</p>
<p><strong>ATP + H2O → ADP + Pi + energy</strong></p>

<p>ADP means adenosine diphosphate, while Pi represents inorganic phosphate.</p>

<p>ATP is used in:</p>
<ul>
<li>Active transport across cell membranes.</li>
<li>Biosynthesis of proteins and nucleic acids.</li>
<li>Cell movement and motility.</li>
<li>Cell division and other energy-requiring activities.</li>
</ul>

<p>ATP is continuously regenerated from ADP and phosphate using energy from metabolism. It is not a long-term energy-storage molecule in the same way as glycogen or lipids.</p>

<h3>4.6 Oxidation and Reduction Reactions</h3>
<p>Many metabolic pathways involve the transfer of electrons between molecules. These reactions are called <strong>oxidation-reduction (redox) reactions</strong>.</p>

<ul>
<li><strong>Oxidation:</strong> Loss of electrons.</li>
<li><strong>Reduction:</strong> Gain of electrons.</li>
</ul>

<p>A useful memory rule is OIL RIG: Oxidation Is Loss, Reduction Is Gain of electrons.</p>

<p>During microbial metabolism, electron carriers such as NAD+ and FAD accept electrons and become reduced.</p>

<p>Examples:</p>
<p><strong>NAD+ + 2e− + H+ → NADH</strong></p>
<p><strong>FAD + 2e− + 2H+ → FADH2</strong></p>

<p>NADH and FADH2 carry high-energy electrons to other reactions, including the electron transport chain in organisms that use it.</p>

<h3>4.7 Cellular Respiration</h3>
<p><strong>Cellular respiration</strong> is a process in which cells obtain energy by transferring electrons from an electron donor to an electron acceptor. In many organisms, the energy released is used to produce ATP.</p>

<p>Three important stages of aerobic respiration in many bacteria are:</p>
<ol>
<li>Glycolysis.</li>
<li>Pyruvate oxidation and the citric acid cycle.</li>
<li>Electron transport and oxidative phosphorylation.</li>
</ol>

<p>In bacteria, these reactions occur in the cytoplasm and at the plasma membrane. Bacteria do not have mitochondria.</p>

<h3>4.8 Glycolysis</h3>
<p><strong>Glycolysis</strong> is a metabolic pathway in which one molecule of glucose is converted into two molecules of pyruvate.</p>

<p>It occurs in the cytoplasm and does not directly require oxygen.</p>

<h4>Overall Net Reaction</h4>
<p><strong>Glucose + 2 NAD+ + 2 ADP + 2 Pi → 2 Pyruvate + 2 NADH + 2 ATP + 2 H+ + 2 H2O</strong></p>

<p>For each glucose molecule, the net products of the commonly taught Embden-Meyerhof-Parnas pathway are:</p>
<ul>
<li>2 pyruvate molecules.</li>
<li>2 ATP net gain.</li>
<li>2 NADH molecules.</li>
</ul>

<h4>4.8.1 Two Main Phases of Glycolysis</h4>

<p><strong>A. Energy investment phase</strong></p>
<p>The cell uses 2 ATP to phosphorylate and prepare glucose for breakdown.</p>

<p><strong>B. Energy payoff phase</strong></p>
<p>Later reactions produce 4 ATP and 2 NADH per glucose molecule.</p>

<p>Net ATP gain = ATP produced − ATP consumed.</p>
<p>Net ATP = 4 − 2 = <strong>2 ATP</strong>.</p>

<h4>Importance of Glycolysis</h4>
<ul>
<li>Provides ATP rapidly.</li>
<li>Produces pyruvate for further metabolism.</li>
<li>Produces NADH for electron transfer.</li>
<li>Can operate without oxygen.</li>
<li>Provides intermediates for biosynthetic pathways.</li>
</ul>

<h3>4.9 Pyruvate Oxidation</h3>
<p>Under conditions where pyruvate is directed into aerobic respiration, it is converted into acetyl-CoA by the pyruvate dehydrogenase complex in many organisms.</p>

<p>For each pyruvate molecule:</p>
<ul>
<li>One carbon dioxide is released.</li>
<li>One NADH is produced.</li>
<li>One acetyl-CoA is formed.</li>
</ul>

<p>For each glucose molecule, two pyruvate molecules are formed, so pyruvate oxidation produces two acetyl-CoA, two CO2 and two NADH.</p>

<p>Acetyl-CoA enters the citric acid cycle.</p>

<h3>4.10 Krebs Cycle (Citric Acid Cycle)</h3>
<p>The <strong>Krebs cycle</strong>, also called the citric acid cycle or tricarboxylic acid (TCA) cycle, is a series of reactions that oxidize acetyl-CoA and produce reduced electron carriers.</p>

<p>In bacteria, the cycle generally takes place in the cytoplasm. In eukaryotic cells, it occurs mainly in the mitochondrial matrix.</p>

<h4>Major Events</h4>
<ol>
<li>Acetyl-CoA combines with oxaloacetate to form citrate.</li>
<li>Citrate undergoes rearrangement and oxidation reactions.</li>
<li>Carbon dioxide is released during decarboxylation steps.</li>
<li>NADH and FADH2 are produced.</li>
<li>A substrate-level phosphorylation step produces GTP or ATP, depending on the organism and pathway.</li>
<li>Oxaloacetate is regenerated to continue the cycle.</li>
</ol>

<h4>Products per One Acetyl-CoA</h4>
<ul>
<li>3 NADH.</li>
<li>1 FADH2.</li>
<li>1 GTP or ATP.</li>
<li>2 CO2.</li>
</ul>

<p>Because one glucose produces two acetyl-CoA, the cycle turns twice per glucose molecule.</p>

<p><strong>Products per glucose from two turns:</strong></p>
<ul>
<li>6 NADH.</li>
<li>2 FADH2.</li>
<li>2 GTP or ATP.</li>
<li>4 CO2.</li>
</ul>

<p>The citric acid cycle is also important in biosynthesis because its intermediates can be used to produce amino acids and other cellular molecules.</p>

<h3>4.11 Electron Transport Chain (ETC)</h3>
<p>The <strong>electron transport chain</strong> is a series of membrane-associated electron carriers that transfer electrons from reduced coenzymes to a final electron acceptor.</p>

<p>In many bacteria, the electron transport chain is located in the plasma membrane. In eukaryotic cells, it is located in the inner mitochondrial membrane.</p>

<h4>How It Works</h4>
<ol>
<li>NADH and FADH2 deliver electrons to the electron transport system.</li>
<li>Electrons pass through a series of carriers.</li>
<li>Energy released during electron transfer is used to pump protons across the membrane in many respiratory chains.</li>
<li>A proton electrochemical gradient develops.</li>
<li>Protons move back through ATP synthase.</li>
<li>ATP synthase uses this energy to produce ATP.</li>
</ol>

<h3>4.12 Chemiosmosis and Oxidative Phosphorylation</h3>
<p><strong>Chemiosmosis</strong> is the movement of protons down their electrochemical gradient across a membrane through a suitable pathway.</p>

<p><strong>ATP synthase</strong> is a membrane-associated enzyme complex that uses the energy of proton movement to synthesize ATP from ADP and inorganic phosphate.</p>

<p><strong>Oxidative phosphorylation</strong> is ATP production linked to electron transport and the proton motive force.</p>

<p>The proton motive force has both electrical and chemical components. It can also support other cellular processes, including transport and flagellar rotation in many bacteria.</p>

<h3>4.13 Aerobic Respiration</h3>
<p><strong>Aerobic respiration</strong> is respiration in which oxygen serves as the terminal electron acceptor.</p>

<p>General equation for complete glucose oxidation:</p>
<p><strong>C6H12O6 + 6O2 → 6CO2 + 6H2O + energy</strong></p>

<p>Major characteristics:</p>
<ul>
<li>Uses oxygen as the final electron acceptor.</li>
<li>Includes an electron transport chain.</li>
<li>Can generate ATP through oxidative phosphorylation.</li>
<li>Usually extracts more energy from glucose than fermentation.</li>
</ul>

<p>The total ATP yield is not a universal fixed number. It varies with the organism, respiratory chain, transport costs and metabolic conditions.</p>

<h3>4.14 Anaerobic Respiration</h3>
<p><strong>Anaerobic respiration</strong> is respiration that occurs without oxygen as the terminal electron acceptor. It uses an electron transport chain but transfers electrons to a different final acceptor.</p>

<p>Possible terminal electron acceptors include:</p>
<ul>
<li>Nitrate (NO3−).</li>
<li>Sulfate (SO4²−).</li>
<li>Carbon dioxide in certain microbial energy metabolisms.</li>
<li>Fumarate and other compounds in particular organisms.</li>
</ul>

<p>Examples:</p>
<ul>
<li>Some bacteria use nitrate during anaerobic respiration.</li>
<li>Some sulfate-reducing bacteria use sulfate as an electron acceptor.</li>
</ul>

<p>Anaerobic respiration is not the same as fermentation. Anaerobic respiration uses an electron transport chain and an external terminal electron acceptor.</p>

<h3>4.15 Fermentation</h3>
<p><strong>Fermentation</strong> is a metabolic process in which ATP is produced mainly through substrate-level phosphorylation, and an organic molecule derived from the substrate acts as the final electron acceptor.</p>

<p>Fermentation generally does not use an electron transport chain for ATP generation.</p>

<h4>Why Fermentation Is Important</h4>
<ul>
<li>Allows cells to regenerate NAD+ from NADH.</li>
<li>Maintains glycolysis when external electron acceptors are unavailable.</li>
<li>Produces ATP through substrate-level phosphorylation.</li>
<li>Produces characteristic organic end products.</li>
</ul>

<h4>4.15.1 Lactic Acid Fermentation</h4>
<p>In lactic acid fermentation, pyruvate is reduced to lactate using electrons from NADH.</p>

<p><strong>Pyruvate + NADH + H+ → Lactate + NAD+</strong></p>

<p>Examples include lactic acid bacteria such as <em>Lactobacillus</em> and related genera.</p>

<p>Applications:</p>
<ul>
<li>Yogurt production.</li>
<li>Some cheese production.</li>
<li>Fermented vegetables.</li>
</ul>

<h4>4.15.2 Alcoholic Fermentation</h4>
<p>Alcoholic fermentation converts pyruvate into ethanol and carbon dioxide through two main steps.</p>
<ol>
<li>Pyruvate is decarboxylated to acetaldehyde, releasing CO2.</li>
<li>Acetaldehyde is reduced to ethanol, regenerating NAD+.</li>
</ol>

<p>Yeasts such as <em>Saccharomyces cerevisiae</em> carry out alcoholic fermentation.</p>

<p>Applications include bread making and production of fermented beverages.</p>

<h4>4.15.3 Other Types of Fermentation</h4>
<ul>
<li><strong>Mixed-acid fermentation:</strong> Produces a mixture of acids and other products.</li>
<li><strong>2,3-butanediol fermentation:</strong> Produces 2,3-butanediol and related products.</li>
<li><strong>Propionic acid fermentation:</strong> Produces propionate and other products; important in certain cheese fermentations.</li>
<li><strong>Butyric acid fermentation:</strong> Produces butyrate and other products in some anaerobic bacteria.</li>
</ul>

<h3>4.16 Comparison of Energy-Producing Processes</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Aerobic respiration</th><th>Anaerobic respiration</th><th>Fermentation</th></tr>
<tr><td>Oxygen required?</td><td>Oxygen is used</td><td>Oxygen is not the terminal acceptor</td><td>Not required</td></tr>
<tr><td>Electron transport chain</td><td>Present</td><td>Present</td><td>Not used for ATP generation</td></tr>
<tr><td>Final electron acceptor</td><td>Oxygen</td><td>Alternative external acceptor</td><td>Organic molecule derived from substrate</td></tr>
<tr><td>ATP production</td><td>Substrate-level and oxidative phosphorylation</td><td>Substrate-level and oxidative phosphorylation</td><td>Mainly substrate-level phosphorylation</td></tr>
<tr><td>Typical energy yield</td><td>Often high</td><td>Variable</td><td>Usually low</td></tr>
</table>

<h3>4.17 Substrate-Level Phosphorylation</h3>
<p><strong>Substrate-level phosphorylation</strong> is the direct formation of ATP or GTP by transferring a phosphate group from a high-energy metabolic intermediate to ADP or GDP.</p>

<p>It occurs during glycolysis and at a step in the citric acid cycle.</p>

<p>Unlike oxidative phosphorylation, it does not depend directly on a proton gradient and ATP synthase.</p>

<h3>4.18 Photosynthesis in Microorganisms</h3>
<p><strong>Photosynthesis</strong> is the conversion of light energy into chemical energy. Some microorganisms use photosynthesis to obtain energy for growth.</p>

<h4>Oxygenic Photosynthesis</h4>
<p>Oxygenic photosynthesis uses water as an electron donor and releases oxygen.</p>

<p>It is carried out by cyanobacteria and algae, among other photosynthetic organisms.</p>

<p>General simplified equation:</p>
<p><strong>6CO2 + 6H2O + light energy → C6H12O6 + 6O2</strong></p>

<h4>Anoxygenic Photosynthesis</h4>
<p>Anoxygenic photosynthesis does not release oxygen because water is not used as the electron donor.</p>

<p>Some photosynthetic bacteria use substances such as hydrogen sulfide as electron donors.</p>

<p>For example, certain purple sulfur bacteria use reduced sulfur compounds in photosynthetic metabolism.</p>

<h4>Oxygenic versus Anoxygenic Photosynthesis</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Feature</th><th>Oxygenic</th><th>Anoxygenic</th></tr>
<tr><td>Electron donor</td><td>Water</td><td>Other donors, such as H2S</td></tr>
<tr><td>Oxygen release</td><td>Yes</td><td>No</td></tr>
<tr><td>Examples</td><td>Cyanobacteria</td><td>Purple and green sulfur bacteria</td></tr>
</table>

<h3>4.19 Metabolic Pathway Regulation</h3>
<p>Microorganisms regulate metabolic pathways to conserve energy and avoid unnecessary production of enzymes and cellular products.</p>

<h4>A. Feedback Inhibition</h4>
<p>In feedback inhibition, the final product of a metabolic pathway inhibits an enzyme that acts earlier in the same pathway.</p>

<p>This prevents excessive production when enough product is already available.</p>

<h4>B. Allosteric Regulation</h4>
<p>An allosteric regulator binds to a site other than the active site and changes enzyme activity through a change in enzyme shape.</p>

<h4>C. Enzyme Induction</h4>
<p>Enzyme induction occurs when the presence of a particular substance stimulates the production of an enzyme needed to metabolize it.</p>

<h4>D. Enzyme Repression</h4>
<p>Enzyme repression reduces the synthesis of an enzyme, often when the products of a pathway are already sufficiently available.</p>

<h4>E. Catabolite Repression</h4>
<p>Catabolite repression is a regulatory mechanism in which the presence of a preferred carbon source can reduce the expression of genes required to use alternative carbon sources.</p>

<h3>4.20 Metabolic Diversity of Microorganisms</h3>
<p>Microorganisms show remarkable metabolic diversity. Different species can use different energy sources, electron donors and electron acceptors.</p>

<p>Examples include:</p>
<ul>
<li><strong>Nitrifying bacteria:</strong> Obtain energy by oxidizing ammonia or nitrite.</li>
<li><strong>Sulfur-oxidizing bacteria:</strong> Oxidize reduced sulfur compounds.</li>
<li><strong>Methanogens:</strong> Archaea that produce methane under anaerobic conditions.</li>
<li><strong>Sulfate-reducing microorganisms:</strong> Use sulfate as an electron acceptor in anaerobic respiration.</li>
<li><strong>Photosynthetic microorganisms:</strong> Capture light energy.</li>
<li><strong>Fermentative microorganisms:</strong> Produce ATP and characteristic end products through fermentation.</li>
</ul>

<h3>4.21 Industrial and Environmental Importance of Microbial Metabolism</h3>
<ul>
<li><strong>Food industry:</strong> Fermentation is used in bread, yogurt, cheese and other foods.</li>
<li><strong>Medicine:</strong> Microbial metabolism supports production of antibiotics, vitamins and other useful substances.</li>
<li><strong>Biotechnology:</strong> Microorganisms produce enzymes, organic acids and industrial chemicals.</li>
<li><strong>Wastewater treatment:</strong> Microbes degrade organic waste and transform nitrogen compounds.</li>
<li><strong>Bioremediation:</strong> Certain microorganisms transform or degrade environmental pollutants.</li>
<li><strong>Agriculture:</strong> Microbial metabolic processes contribute to nutrient cycling and soil fertility.</li>
</ul>

<h3>4.22 Important Equations to Remember</h3>
<p><strong>ATP hydrolysis:</strong></p>
<p>ATP + H2O → ADP + Pi + energy</p>

<p><strong>Glycolysis, simplified net reaction:</strong></p>
<p>Glucose + 2 NAD+ + 2 ADP + 2 Pi → 2 Pyruvate + 2 NADH + 2 ATP + 2 H+ + 2 H2O</p>

<p><strong>Aerobic respiration, simplified overall reaction:</strong></p>
<p>C6H12O6 + 6O2 → 6CO2 + 6H2O + energy</p>

<p><strong>Reduction of NAD+:</strong></p>
<p>NAD+ + 2e− + H+ → NADH</p>

<p><strong>Lactic acid fermentation:</strong></p>
<p>Pyruvate + NADH + H+ → Lactate + NAD+</p>

<h3>4.23 Chapter Summary</h3>
<p>Microbial metabolism is the complete set of chemical reactions in a microbial cell. Catabolism breaks down molecules and generally releases energy, while anabolism builds cellular materials and requires energy.</p>

<p>Enzymes accelerate biochemical reactions by lowering activation energy. ATP transfers energy to cellular processes. Oxidation-reduction reactions move electrons between molecules, often through carriers such as NADH and FADH2.</p>

<p>Glycolysis converts glucose into pyruvate and produces a net gain of two ATP and two NADH per glucose through the classical pathway. In aerobic respiration, pyruvate oxidation and the Krebs cycle generate additional reduced electron carriers. The electron transport chain and chemiosmosis support oxidative phosphorylation.</p>

<p>Anaerobic respiration uses an electron transport chain with a terminal electron acceptor other than oxygen. Fermentation does not use an electron transport chain for ATP generation and helps regenerate NAD+. Microorganisms also show diverse photosynthetic and chemical metabolic pathways.</p>

<h3>4.24 Review Questions</h3>
<ol>
<li>Define microbial metabolism.</li>
<li>Differentiate catabolism and anabolism with examples.</li>
<li>What are enzymes, and why are they important in metabolism?</li>
<li>Explain the enzyme-substrate complex.</li>
<li>Differentiate competitive and noncompetitive inhibition.</li>
<li>What are cofactors and coenzymes? Give examples.</li>
<li>Describe the structure and function of ATP.</li>
<li>Define oxidation and reduction.</li>
<li>What are NAD+ and FAD used for in metabolism?</li>
<li>Define glycolysis and state its major products.</li>
<li>Explain the energy investment and energy payoff phases of glycolysis.</li>
<li>What happens during pyruvate oxidation?</li>
<li>Describe the major events of the Krebs cycle.</li>
<li>List the products of one turn of the Krebs cycle.</li>
<li>Explain the function of the electron transport chain.</li>
<li>What is chemiosmosis?</li>
<li>Explain oxidative phosphorylation.</li>
<li>Differentiate aerobic respiration and anaerobic respiration.</li>
<li>Differentiate anaerobic respiration and fermentation.</li>
<li>Explain lactic acid fermentation with an equation.</li>
<li>Describe alcoholic fermentation.</li>
<li>Differentiate oxygenic and anoxygenic photosynthesis.</li>
<li>Explain feedback inhibition and catabolite repression.</li>
<li>Discuss the industrial and environmental importance of microbial metabolism.</li>
</ol>

<h3>4.25 Multiple Choice Questions</h3>
<ol>
<li><p>The total sum of chemical reactions in a cell is called:</p><p>A. Osmosis<br>B. Metabolism<br>C. Diffusion<br>D. Mutation</p><p><strong>Answer: B.</strong> Metabolism includes all cellular chemical reactions.</p></li>

<li><p>Which process breaks complex molecules into simpler molecules?</p><p>A. Anabolism<br>B. Catabolism<br>C. Replication<br>D. Translation</p><p><strong>Answer: B.</strong> Catabolism is the breakdown of complex substances.</p></li>

<li><p>Which process generally requires energy to build complex molecules?</p><p>A. Catabolism<br>B. Anabolism<br>C. Fermentation only<br>D. Oxidation only</p><p><strong>Answer: B.</strong> Anabolic reactions synthesize complex cellular components and require energy.</p></li>

<li><p>Enzymes increase reaction rates mainly by:</p><p>A. Increasing activation energy<br>B. Lowering activation energy<br>C. Being permanently consumed<br>D. Changing DNA sequences</p><p><strong>Answer: B.</strong> Enzymes lower activation energy without being consumed permanently.</p></li>

<li><p>The region of an enzyme where the substrate binds is the:</p><p>A. Nucleoid<br>B. Active site<br>C. Capsule<br>D. Ribosome</p><p><strong>Answer: B.</strong> The substrate interacts with the enzyme's active site.</p></li>

<li><p>Which molecule is commonly called the energy currency of the cell?</p><p>A. DNA<br>B. ATP<br>C. Cellulose<br>D. Water</p><p><strong>Answer: B.</strong> ATP transfers usable energy to cellular activities.</p></li>

<li><p>Oxidation refers to:</p><p>A. Gain of electrons<br>B. Loss of electrons<br>C. Gain of water only<br>D. Loss of carbon only</p><p><strong>Answer: B.</strong> Oxidation is the loss of electrons.</p></li>

<li><p>Which molecule is the reduced form of NAD+?</p><p>A. NADH<br>B. ATP<br>C. ADP<br>D. FAD</p><p><strong>Answer: A.</strong> NAD+ accepts electrons and becomes NADH.</p></li>

<li><p>Glycolysis takes place in the:</p><p>A. Cytoplasm<br>B. Nucleus only<br>C. Cell wall<br>D. Golgi apparatus</p><p><strong>Answer: A.</strong> Glycolysis occurs in the cytoplasm.</p></li>

<li><p>The net ATP gain from one glucose during classical glycolysis is:</p><p>A. 1 ATP<br>B. 2 ATP<br>C. 4 ATP<br>D. 36 ATP</p><p><strong>Answer: B.</strong> Four ATP are produced and two are consumed, giving a net gain of two.</p></li>

<li><p>The main end product of glycolysis is:</p><p>A. Pyruvate<br>B. Oxygen<br>C. Acetyl-CoA only<br>D. Methane</p><p><strong>Answer: A.</strong> One glucose molecule produces two pyruvate molecules.</p></li>

<li><p>Acetyl-CoA enters which major metabolic pathway?</p><p>A. Krebs cycle<br>B. DNA replication<br>C. Protein translation<br>D. Binary fission</p><p><strong>Answer: A.</strong> Acetyl-CoA combines with oxaloacetate to enter the citric acid cycle.</p></li>

<li><p>How many NADH molecules are produced in one turn of the usual Krebs cycle per acetyl-CoA?</p><p>A. 1<br>B. 2<br>C. 3<br>D. 6</p><p><strong>Answer: C.</strong> One turn produces three NADH.</p></li>

<li><p>In many bacteria, the electron transport chain is located in the:</p><p>A. Plasma membrane<br>B. Mitochondrial membrane<br>C. Nuclear membrane<br>D. Cell wall</p><p><strong>Answer: A.</strong> Bacteria lack mitochondria, so respiratory electron transport occurs in their plasma membrane.</p></li>

<li><p>ATP synthase uses energy mainly from:</p><p>A. Proton movement down an electrochemical gradient<br>B. DNA mutation<br>C. Cell wall digestion<br>D. Light-independent diffusion only</p><p><strong>Answer: A.</strong> Proton flow through ATP synthase drives ATP formation.</p></li>

<li><p>The terminal electron acceptor in aerobic respiration is:</p><p>A. Oxygen<br>B. Glucose<br>C. Lactate<br>D. Ethanol</p><p><strong>Answer: A.</strong> Oxygen accepts electrons at the end of the aerobic respiratory chain.</p></li>

<li><p>Which process uses an electron transport chain but not oxygen as its terminal electron acceptor?</p><p>A. Anaerobic respiration<br>B. Lactic acid fermentation<br>C. Alcoholic fermentation<br>D. Glycolysis alone</p><p><strong>Answer: A.</strong> Anaerobic respiration uses an alternative terminal electron acceptor.</p></li>

<li><p>Fermentation produces ATP mainly through:</p><p>A. Substrate-level phosphorylation<br>B. Oxidative phosphorylation<br>C. Photosystem II only<br>D. Nitrogen fixation</p><p><strong>Answer: A.</strong> Fermentation relies mainly on substrate-level phosphorylation for ATP generation.</p></li>

<li><p>Which product is formed in lactic acid fermentation?</p><p>A. Lactate<br>B. Oxygen<br>C. Nitrate<br>D. Acetone only</p><p><strong>Answer: A.</strong> Pyruvate is reduced to lactate while NADH is oxidized to NAD+.</p></li>

<li><p>Which microorganism is commonly associated with alcoholic fermentation?</p><p>A. Saccharomyces cerevisiae<br>B. Plasmodium falciparum<br>C. Amoeba proteus<br>D. A bacteriophage</p><p><strong>Answer: A.</strong> This yeast converts sugars into ethanol and carbon dioxide.</p></li>

<li><p>Which photosynthetic process releases oxygen?</p><p>A. Oxygenic photosynthesis<br>B. Anoxygenic photosynthesis<br>C. Fermentation<br>D. Anaerobic respiration</p><p><strong>Answer: A.</strong> Oxygenic photosynthesis uses water as an electron donor and releases oxygen.</p></li>

<li><p>Which organism group includes oxygenic photosynthetic bacteria?</p><p>A. Cyanobacteria<br>B. Methanogens<br>C. Sulfate reducers<br>D. All fungi</p><p><strong>Answer: A.</strong> Cyanobacteria perform oxygenic photosynthesis.</p></li>

<li><p>In feedback inhibition, the final product commonly:</p><p>A. Inhibits an earlier enzyme in its pathway<br>B. Destroys all DNA<br>C. Always activates every enzyme<br>D. Prevents ATP hydrolysis</p><p><strong>Answer: A.</strong> Feedback inhibition prevents unnecessary overproduction of a pathway product.</p></li>

<li><p>Which molecule is an important electron carrier?</p><p>A. NADH<br>B. Cellulose<br>C. Agar<br>D. Peptidoglycan</p><p><strong>Answer: A.</strong> NADH carries high-energy electrons between metabolic reactions.</p></li>

<li><p>Which statement correctly describes anaerobic respiration?</p><p>A. It always uses oxygen as the final acceptor.<br>B. It uses an electron transport chain with a non-oxygen terminal acceptor.<br>C. It never involves electron transfer.<br>D. It is identical to alcoholic fermentation.</p><p><strong>Answer: B.</strong> Anaerobic respiration uses an electron transport chain but uses an alternative final electron acceptor.</p></li>
</ol>

<h3>4.26 Examination Tips</h3>
<ul>
<li>Memorize the difference between catabolism and anabolism.</li>
<li>Understand enzyme-substrate interaction and enzyme inhibition.</li>
<li>Know the net products of glycolysis: 2 pyruvate, 2 ATP and 2 NADH per glucose.</li>
<li>Remember the Krebs cycle products per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP or ATP and 2 CO2.</li>
<li>Understand the role of NADH and FADH2 in electron transport.</li>
<li>Do not confuse anaerobic respiration with fermentation.</li>
<li>Remember that bacterial respiratory electron transport occurs at the plasma membrane.</li>
<li>Compare oxygenic and anoxygenic photosynthesis carefully.</li>
<li>Practice explaining how ATP synthase uses the proton motive force.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 4 loaded successfully.");
})();
