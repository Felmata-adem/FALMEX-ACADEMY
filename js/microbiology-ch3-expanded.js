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

  chapters[2] = {
    title: "Chapter 3: Microbial Nutrition and Growth",
    content: `
<h2>CHAPTER 3: MICROBIAL NUTRITION AND GROWTH</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Explain the nutritional requirements of microorganisms.</li>
<li>Classify microorganisms according to their energy, carbon and electron sources.</li>
<li>Differentiate macronutrients from micronutrients.</li>
<li>Describe the major types of microbiological culture media.</li>
<li>Explain the environmental factors affecting microbial growth.</li>
<li>Describe bacterial reproduction through binary fission.</li>
<li>Explain the bacterial growth curve and its phases.</li>
<li>Discuss techniques used to measure microbial growth.</li>
</ul>

<h3>3.1 Introduction to Microbial Nutrition</h3>
<p><strong>Microbial nutrition</strong> is the process by which microorganisms obtain and use nutrients required for energy production, cellular growth, maintenance and reproduction.</p>

<p>Nutrients are substances that microorganisms obtain from their surroundings and use to build cellular components and perform metabolic activities.</p>

<p>Microorganisms require nutrients for several reasons:</p>
<ul>
<li>Construction of cellular structures.</li>
<li>Synthesis of proteins, nucleic acids and membranes.</li>
<li>Production of ATP and other energy-rich compounds.</li>
<li>Maintenance of cellular activities.</li>
<li>Growth and reproduction.</li>
</ul>

<h3>3.2 Nutritional Requirements of Microorganisms</h3>
<p>Microorganisms require different chemical elements and compounds. Their nutritional requirements vary according to their species and metabolic characteristics.</p>

<h4>A. Macronutrients</h4>
<p><strong>Macronutrients</strong> are elements required in relatively large quantities because they form major cellular structures and participate in important metabolic processes.</p>

<p>The major macronutrients are commonly represented by CHNOPS:</p>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Element</th><th>Symbol</th><th>Major functions</th></tr>
<tr><td>Carbon</td><td>C</td><td>Forms the backbone of organic molecules.</td></tr>
<tr><td>Hydrogen</td><td>H</td><td>Part of water and organic compounds.</td></tr>
<tr><td>Oxygen</td><td>O</td><td>Present in water and many organic molecules.</td></tr>
<tr><td>Nitrogen</td><td>N</td><td>Required for amino acids, proteins and nucleic acids.</td></tr>
<tr><td>Phosphorus</td><td>P</td><td>Required for ATP, nucleic acids and phospholipids.</td></tr>
<tr><td>Sulfur</td><td>S</td><td>Found in certain amino acids and coenzymes.</td></tr>
</table>

<p>Other important macronutrients include potassium, magnesium, calcium and iron. Their exact classification may vary between textbooks depending on the organism and the quantity required.</p>

<h4>B. Micronutrients (Trace Elements)</h4>
<p><strong>Micronutrients</strong> are elements required in very small quantities. They often function as enzyme cofactors or components of proteins.</p>

<p>Examples include:</p>
<ul>
<li><strong>Manganese (Mn):</strong> Activates several enzymes.</li>
<li><strong>Zinc (Zn):</strong> Important in enzyme structure and function.</li>
<li><strong>Cobalt (Co):</strong> Present in vitamin B12.</li>
<li><strong>Molybdenum (Mo):</strong> Required by certain enzymes involved in nitrogen metabolism.</li>
<li><strong>Nickel (Ni):</strong> Required by enzymes such as urease in certain microorganisms.</li>
<li><strong>Copper (Cu):</strong> Functions in several oxidation-reduction enzymes.</li>
</ul>

<p><strong>Difference:</strong> Macronutrients are required in relatively large quantities, whereas micronutrients are required in trace quantities.</p>

<h3>3.3 Carbon Sources</h3>
<p>Carbon is essential because it forms the structural backbone of cellular organic compounds.</p>

<p>Microorganisms are classified according to their major carbon source into two broad groups.</p>

<h4>Autotrophs</h4>
<p><strong>Autotrophs</strong> obtain their carbon mainly from inorganic carbon, usually carbon dioxide (CO2).</p>
<p>They use energy from light or chemical reactions to synthesize organic compounds from inorganic carbon.</p>

<p>Examples include:</p>
<ul>
<li>Cyanobacteria.</li>
<li>Many algae.</li>
<li>Nitrifying bacteria.</li>
<li>Some sulfur-oxidizing bacteria.</li>
</ul>

<h4>Heterotrophs</h4>
<p><strong>Heterotrophs</strong> obtain carbon mainly from pre-existing organic compounds produced by other organisms.</p>
<p>Examples include many bacteria, fungi and protozoa.</p>

<p>They may use carbohydrates, proteins, lipids and other organic compounds as carbon sources.</p>

<h3>3.4 Energy Sources</h3>
<p>Microorganisms also differ in how they obtain energy.</p>

<h4>Phototrophs</h4>
<p>Phototrophs obtain energy from light.</p>
<p>Examples include cyanobacteria, algae and certain photosynthetic bacteria.</p>

<h4>Chemotrophs</h4>
<p>Chemotrophs obtain energy from chemical compounds through metabolic reactions.</p>

<p>Chemotrophs may obtain energy by oxidizing:</p>
<ul>
<li>Organic compounds such as glucose.</li>
<li>Inorganic compounds such as hydrogen, ammonia, hydrogen sulfide or ferrous iron.</li>
</ul>

<h3>3.5 Electron Sources</h3>
<p>Microorganisms can also be classified according to the source of electrons used in energy metabolism.</p>

<ul>
<li><strong>Lithotrophs:</strong> Use reduced inorganic substances as electron donors.</li>
<li><strong>Organotrophs:</strong> Use organic compounds as electron donors.</li>
</ul>

<h3>3.6 Nutritional Classification of Microorganisms</h3>
<p>Microorganisms can be classified using three major criteria:</p>
<ol>
<li>Energy source: light or chemicals.</li>
<li>Carbon source: carbon dioxide or organic compounds.</li>
<li>Electron source: inorganic or organic compounds.</li>
</ol>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Group</th><th>Energy source</th><th>Carbon source</th><th>Example</th></tr>
<tr><td>Photoautotroph</td><td>Light</td><td>CO2</td><td>Cyanobacteria</td></tr>
<tr><td>Photoheterotroph</td><td>Light</td><td>Organic compounds</td><td>Certain purple non-sulfur bacteria</td></tr>
<tr><td>Chemoautotroph (chemolithoautotroph)</td><td>Oxidation of inorganic chemicals</td><td>CO2</td><td>Many nitrifying bacteria</td></tr>
<tr><td>Chemoheterotroph</td><td>Chemical compounds</td><td>Organic compounds</td><td>Many fungi and animals</td></tr>
</table>

<p><strong>Important examination point:</strong> Energy source and carbon source are different concepts. A phototroph obtains energy from light, while an autotroph obtains carbon mainly from CO2.</p>

<h3>3.7 Nitrogen Requirements</h3>
<p>Nitrogen is required for the synthesis of amino acids, proteins, nucleotides and other cellular components.</p>

<p>Microorganisms obtain nitrogen from several sources:</p>
<ul>
<li>Ammonia and ammonium ions.</li>
<li>Nitrate and nitrite.</li>
<li>Organic nitrogen compounds such as amino acids.</li>
<li>Atmospheric nitrogen in certain nitrogen-fixing microorganisms.</li>
</ul>

<h4>Biological Nitrogen Fixation</h4>
<p>Biological nitrogen fixation is the conversion of atmospheric nitrogen gas (N2) into ammonia by certain microorganisms.</p>

<p>The enzyme complex responsible is called <strong>nitrogenase</strong>.</p>

<p>Examples of nitrogen-fixing microorganisms include:</p>
<ul>
<li><em>Rhizobium</em>, which forms symbiotic associations with leguminous plants.</li>
<li><em>Azotobacter</em>, a free-living nitrogen fixer.</li>
<li>Some cyanobacteria, including species of <em>Anabaena</em>.</li>
</ul>

<p>Nitrogen fixation is important because most organisms cannot directly use atmospheric nitrogen gas for building cellular materials.</p>

<h3>3.8 Sulfur and Phosphorus Requirements</h3>

<h4>Sulfur</h4>
<p>Sulfur is required for the synthesis of sulfur-containing amino acids such as cysteine and methionine. It also occurs in several vitamins and coenzymes.</p>

<p>Microorganisms may obtain sulfur from sulfate, sulfide or organic sulfur compounds.</p>

<h4>Phosphorus</h4>
<p>Phosphorus is essential for:</p>
<ul>
<li>ATP and energy transfer.</li>
<li>DNA and RNA structure.</li>
<li>Phospholipid membranes.</li>
<li>Phosphorylation reactions.</li>
</ul>

<p>Many microorganisms obtain phosphorus from inorganic phosphate in their environment.</p>

<h3>3.9 Growth Factors</h3>
<p><strong>Growth factors</strong> are organic compounds required in small amounts by certain microorganisms that cannot synthesize them sufficiently.</p>

<p>Examples include:</p>
<ul>
<li>Vitamins.</li>
<li>Some amino acids.</li>
<li>Purines.</li>
<li>Pyrimidines.</li>
<li>Other essential organic compounds.</li>
</ul>

<p>Not all microorganisms require external growth factors. Many can synthesize the compounds they need.</p>

<h3>3.10 Nutritional Uptake and Transport</h3>
<p>Most nutrients must enter the microbial cell before they can be used in metabolism.</p>

<h4>A. Simple Diffusion</h4>
<p>Simple diffusion is the passive movement of molecules from a region of higher concentration to a region of lower concentration.</p>
<ul>
<li>Does not directly require cellular energy.</li>
<li>Movement follows the concentration gradient.</li>
<li>Suitable for some small molecules that can cross the membrane.</li>
</ul>

<h4>B. Facilitated Diffusion</h4>
<p>Facilitated diffusion uses specific membrane proteins to help substances cross the membrane down their concentration gradient.</p>
<ul>
<li>Does not directly require ATP.</li>
<li>Uses channels or carrier proteins.</li>
<li>Is selective for particular substances.</li>
</ul>

<h4>C. Active Transport</h4>
<p>Active transport moves substances against their concentration or electrochemical gradient.</p>
<ul>
<li>Requires an energy source.</li>
<li>Uses specialized transport proteins.</li>
<li>Can concentrate nutrients inside the cell.</li>
</ul>

<h4>D. Group Translocation</h4>
<p>Group translocation is a transport mechanism in which a substance is chemically modified as it enters the cell.</p>
<p>A classic example is the phosphotransferase system (PTS), which transports and phosphorylates certain sugars using phosphoenolpyruvate as a phosphate donor.</p>

<h3>3.11 Culture Media</h3>
<p><strong>Culture media</strong> are nutrient preparations used to grow microorganisms under controlled laboratory conditions.</p>

<p>They supply the nutrients and environmental conditions required for microbial growth.</p>

<h4>A. Classification Based on Physical State</h4>

<p><strong>1. Liquid media (broth)</strong></p>
<p>Liquid media contain nutrients dissolved in water without a solidifying agent.</p>
<p>Uses:</p>
<ul>
<li>Growing large populations of microorganisms.</li>
<li>Studying growth patterns.</li>
<li>Preparing microbial suspensions.</li>
</ul>

<p><strong>2. Solid media</strong></p>
<p>Solid media commonly contain agar as a solidifying agent.</p>
<p>Uses:</p>
<ul>
<li>Isolating individual colonies.</li>
<li>Observing colony morphology.</li>
<li>Obtaining pure cultures.</li>
</ul>

<p><strong>3. Semisolid media</strong></p>
<p>Semisolid media contain a lower concentration of agar than ordinary solid media.</p>
<p>They are commonly used to investigate bacterial motility and some specialized growth requirements.</p>

<h4>B. Classification Based on Chemical Composition</h4>

<p><strong>1. Chemically defined media</strong></p>
<p>These media have an exactly known chemical composition and concentration of each component.</p>
<p>They are useful in nutritional and metabolic studies.</p>

<p><strong>2. Complex media</strong></p>
<p>Complex media contain ingredients such as peptone, yeast extract or meat extract, whose exact chemical composition is not completely defined.</p>
<p>They support the growth of many microorganisms.</p>

<h4>C. Classification Based on Function</h4>

<p><strong>1. General-purpose media</strong></p>
<p>Support the growth of many non-fastidious microorganisms.</p>
<p>Example: Nutrient agar.</p>

<p><strong>2. Enriched media</strong></p>
<p>Contain additional nutrients such as blood, serum or special growth supplements to support fastidious organisms.</p>
<p>Example: Blood agar.</p>

<p><strong>3. Selective media</strong></p>
<p>Contain substances that inhibit certain microorganisms while allowing others to grow.</p>
<p>Example: MacConkey agar, which selects for many Gram-negative bacteria.</p>

<p><strong>4. Differential media</strong></p>
<p>Contain indicators that allow microorganisms to be distinguished by visible biochemical reactions.</p>
<p>Example: MacConkey agar differentiates lactose fermenters from non-lactose fermenters.</p>

<p><strong>5. Enrichment media</strong></p>
<p>Provide conditions that favor the multiplication of a desired organism within a mixed population. Enrichment is often carried out in liquid media.</p>

<p><strong>6. Transport media</strong></p>
<p>Help maintain the viability of microorganisms in clinical specimens during transportation without encouraging extensive multiplication.</p>

<h3>3.12 Agar as a Solidifying Agent</h3>
<p>Agar is a polysaccharide obtained from certain red algae. It is commonly used to solidify microbiological culture media.</p>

<p>Important properties:</p>
<ul>
<li>Most bacteria cannot readily digest ordinary laboratory agar.</li>
<li>It melts at a relatively high temperature and solidifies at a lower temperature.</li>
<li>It provides a stable surface for microbial colony development.</li>
<li>It is useful for isolation and observation of microorganisms.</li>
</ul>

<h3>3.13 Factors Affecting Microbial Growth</h3>
<p>Microbial growth is influenced by physical, chemical and biological conditions.</p>

<h4>A. Temperature</h4>
<p>Temperature affects enzyme activity, membrane structure and metabolic reactions.</p>

<p>Microorganisms are classified according to their temperature preferences:</p>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Group</th><th>General temperature preference</th><th>Typical habitat</th></tr>
<tr><td>Psychrophiles</td><td>Cold-loving organisms; optimum generally at or below 15°C</td><td>Polar and permanently cold environments</td></tr>
<tr><td>Psychrotrophs</td><td>Can grow at refrigeration temperatures but often have higher optima</td><td>Refrigerated foods and cold environments</td></tr>
<tr><td>Mesophiles</td><td>Moderate temperatures, commonly around 20–45°C</td><td>Soil, water and many animal-associated habitats</td></tr>
<tr><td>Thermophiles</td><td>High temperatures, commonly around 45–80°C</td><td>Hot springs and heated environments</td></tr>
<tr><td>Hyperthermophiles</td><td>Very high temperatures, commonly with optima at or above 80°C</td><td>Hydrothermal environments</td></tr>
</table>

<p>These ranges are general teaching categories; actual temperature limits vary among species.</p>

<h4>B. pH</h4>
<p>pH measures the acidity or alkalinity of an aqueous environment.</p>

<ul>
<li><strong>Acidophiles:</strong> Grow best under acidic conditions.</li>
<li><strong>Neutrophiles:</strong> Grow best near neutral pH.</li>
<li><strong>Alkaliphiles:</strong> Grow best under alkaline conditions.</li>
</ul>

<p>pH affects enzyme activity, membrane function and nutrient availability.</p>

<h4>C. Oxygen Requirements</h4>
<p>Microorganisms differ in their relationships with oxygen.</p>

<ul>
<li><strong>Obligate aerobes:</strong> Require oxygen for growth.</li>
<li><strong>Obligate anaerobes:</strong> Cannot grow in the presence of ordinary atmospheric oxygen levels, which may be toxic to them.</li>
<li><strong>Facultative anaerobes:</strong> Can grow with or without oxygen but often grow better when oxygen is available.</li>
<li><strong>Aerotolerant anaerobes:</strong> Do not use oxygen for respiration but can tolerate its presence.</li>
<li><strong>Microaerophiles:</strong> Require oxygen at concentrations lower than atmospheric levels.</li>
</ul>

<h4>D. Osmotic Pressure and Water Availability</h4>
<p>Water is essential for microbial metabolism. High concentrations of dissolved substances can reduce water availability and cause water to move out of cells.</p>

<p>Important terms:</p>
<ul>
<li><strong>Osmosis:</strong> Movement of water across a selectively permeable membrane.</li>
<li><strong>Hypertonic environment:</strong> Water tends to leave the cell.</li>
<li><strong>Hypotonic environment:</strong> Water tends to enter the cell.</li>
<li><strong>Isotonic environment:</strong> There is no net movement of water under equilibrium conditions.</li>
</ul>

<p><strong>Halophiles</strong> are microorganisms that require or prefer high salt concentrations. Halotolerant organisms can tolerate salt but do not necessarily require it.</p>

<h4>E. Light and Radiation</h4>
<p>Light supplies energy to phototrophic microorganisms. However, ultraviolet radiation can damage DNA and other cellular components.</p>

<h4>F. Pressure</h4>
<p>Some microorganisms are adapted to high hydrostatic pressure and are called piezophiles or barophiles.</p>

<h4>G. Nutrient Availability</h4>
<p>Growth depends on the availability of essential nutrients. If a required nutrient becomes limiting, growth may slow or stop.</p>

<h3>3.14 Binary Fission</h3>
<p>Binary fission is the common asexual method of reproduction in many bacteria. A single cell divides to produce two daughter cells.</p>

<h4>Major Steps</h4>
<ol>
<li>Cell growth and chromosome replication.</li>
<li>Segregation of replicated DNA copies.</li>
<li>Formation of a division site and septum.</li>
<li>Separation into two daughter cells.</li>
</ol>

<p>Under favorable conditions, the daughter cells may continue dividing, causing a rapid increase in population size.</p>

<h3>3.15 Generation Time</h3>
<p><strong>Generation time</strong> is the time required for a microbial population to double under specified conditions.</p>

<p>For a population undergoing exponential growth:</p>

<p><strong>N = N₀ × 2ⁿ</strong></p>

<ul>
<li>N = Final number of cells.</li>
<li>N₀ = Initial number of cells.</li>
<li>n = Number of generations.</li>
</ul>

<p>The number of generations can be calculated using:</p>

<p><strong>n = (log N − log N₀) / log 2</strong></p>

<p>Generation time:</p>

<p><strong>g = t / n</strong></p>

<ul>
<li>g = Generation time.</li>
<li>t = Total growth time.</li>
<li>n = Number of generations.</li>
</ul>

<h4>Worked Example 1</h4>
<p>A bacterial culture starts with 100 cells and undergoes 3 generations. Calculate the final number of cells, assuming no cell death.</p>

<p>N = N₀ × 2ⁿ</p>
<p>N = 100 × 2³</p>
<p>N = 100 × 8</p>
<p><strong>Answer = 800 cells.</strong></p>

<h4>Worked Example 2</h4>
<p>A bacterial population increases from 1,000 cells to 8,000 cells in 90 minutes. Calculate its generation time.</p>

<p>Number of generations:</p>
<p>8,000 = 1,000 × 2ⁿ</p>
<p>8 = 2ⁿ</p>
<p>n = 3 generations.</p>

<p>Generation time:</p>
<p>g = t / n</p>
<p>g = 90 / 3</p>
<p><strong>Answer = 30 minutes per generation.</strong></p>

<h3>3.16 The Bacterial Growth Curve</h3>
<p>When bacteria are inoculated into a closed batch culture and their population is followed over time, a typical growth curve has four major phases.</p>

<h4>1. Lag Phase</h4>
<p>During the lag phase, cells adapt to the new environment.</p>
<ul>
<li>Cells synthesize enzymes and other necessary molecules.</li>
<li>Metabolic activity may be high.</li>
<li>There is little or no increase in cell number.</li>
<li>Duration depends on the organism and growth conditions.</li>
</ul>

<h4>2. Log or Exponential Phase</h4>
<p>During the log phase, cells divide at a relatively constant and rapid rate.</p>
<ul>
<li>Population size increases exponentially.</li>
<li>Generation time is relatively constant under stable conditions.</li>
<li>Cells are generally metabolically active.</li>
<li>Many antimicrobial agents are especially effective against actively growing cells.</li>
</ul>

<h4>3. Stationary Phase</h4>
<p>During the stationary phase, the rate of new cell formation approximately equals the rate of cell death, so the total viable population remains relatively stable.</p>

<p>Common causes include:</p>
<ul>
<li>Nutrient depletion.</li>
<li>Accumulation of toxic metabolic products.</li>
<li>Changes in pH.</li>
<li>Limited oxygen or space.</li>
</ul>

<p>Some bacteria produce secondary metabolites or develop stress-response mechanisms during this phase.</p>

<h4>4. Death or Decline Phase</h4>
<p>During the death phase, the number of viable cells decreases because cell death exceeds the formation of new viable cells.</p>

<p>Cells may die due to nutrient depletion, toxic substances and prolonged environmental stress.</p>

<h4>Summary of Growth Phases</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Phase</th><th>Main event</th><th>Population behavior</th></tr>
<tr><td>Lag</td><td>Adaptation</td><td>Little increase in cell number</td></tr>
<tr><td>Log</td><td>Rapid cell division</td><td>Exponential increase</td></tr>
<tr><td>Stationary</td><td>Growth balances death</td><td>Relatively stable viable population</td></tr>
<tr><td>Death</td><td>Death exceeds growth</td><td>Decline in viable population</td></tr>
</table>

<h3>3.17 Measurement of Microbial Growth</h3>
<p>Microbial growth can be measured using direct or indirect methods.</p>

<h4>A. Direct Microscopic Count</h4>
<p>Cells are counted directly under a microscope using a specialized counting chamber.</p>

<p>Advantages:</p>
<ul>
<li>Rapid method.</li>
<li>Allows direct observation of cells.</li>
</ul>

<p>Limitations:</p>
<ul>
<li>May not distinguish living cells from dead cells without special methods.</li>
<li>Small cells may be difficult to count accurately.</li>
</ul>

<h4>B. Viable Plate Count</h4>
<p>The viable plate count estimates the number of living, culturable microorganisms by counting colony-forming units (CFU).</p>

<p>Common methods include spread plating and pour plating.</p>

<p>The results are usually expressed as CFU/mL for liquid samples.</p>

<p><strong>Formula:</strong></p>
<p>CFU/mL = (Number of colonies × Dilution factor) / Volume plated in mL</p>

<h4>Worked Example 3</h4>
<p>A plate contains 75 colonies. The dilution used was 10⁻⁵, and 0.1 mL was plated. Calculate the CFU/mL in the original sample.</p>

<p>CFU/mL = (75 × 10⁵) / 0.1</p>
<p>CFU/mL = 7.5 × 10⁷</p>
<p><strong>Answer = 7.5 × 10⁷ CFU/mL.</strong></p>

<p>Note: A colony may originate from one cell or a cluster of cells, so CFU is not always equal to the exact number of individual cells.</p>

<h4>C. Turbidity Measurement</h4>
<p>Turbidity is the cloudiness of a microbial suspension caused by suspended cells.</p>

<p>A spectrophotometer can measure optical density, commonly at 600 nm (OD600), for many bacterial cultures.</p>

<p>Higher turbidity often indicates higher cell density, but calibration is needed to relate optical density to cell concentration.</p>

<h4>D. Dry Weight Measurement</h4>
<p>Cells are collected, dried and weighed. This method estimates total microbial biomass.</p>

<h4>E. Metabolic Activity Measurement</h4>
<p>Microbial growth can also be estimated by measuring metabolic products or activity, such as acid production, gas production or oxygen consumption.</p>

<h3>3.18 Batch Culture and Continuous Culture</h3>

<h4>Batch Culture</h4>
<p>Batch culture is a closed culture system in which a fixed volume of medium is inoculated and incubated without continuous replacement of nutrients.</p>

<p>Characteristics:</p>
<ul>
<li>Nutrients are gradually consumed.</li>
<li>Waste products accumulate.</li>
<li>Environmental conditions change over time.</li>
<li>Cells commonly pass through the four growth phases.</li>
</ul>

<h4>Continuous Culture</h4>
<p>Continuous culture is an open system in which fresh medium is continuously supplied while an equivalent volume of culture is removed.</p>

<p>Characteristics:</p>
<ul>
<li>Nutrient supply is maintained.</li>
<li>Growth conditions can be controlled.</li>
<li>Cells may be maintained in a steady state.</li>
<li>Useful for studying microbial physiology and industrial processes.</li>
</ul>

<h4>Chemostat</h4>
<p>A chemostat is a continuous culture device in which the growth rate is controlled by a limiting nutrient and the dilution rate.</p>

<h4>Turbidostat</h4>
<p>A turbidostat controls the culture by monitoring turbidity and adjusting the rate of fresh medium supply to maintain a selected cell density.</p>

<h3>3.19 Factors Limiting Microbial Growth</h3>
<p>A limiting nutrient is a required nutrient whose shortage restricts microbial growth even when other nutrients are available.</p>

<p>Microbial growth can also be restricted by:</p>
<ul>
<li>Unsuitable temperature.</li>
<li>Extreme pH.</li>
<li>Insufficient water availability.</li>
<li>Oxygen limitation or oxygen toxicity.</li>
<li>Accumulation of inhibitory substances.</li>
<li>Competition with other organisms.</li>
</ul>

<h3>3.20 Importance of Microbial Growth in Applied Science</h3>
<ul>
<li><strong>Medicine:</strong> Culturing pathogens for identification and antimicrobial susceptibility testing.</li>
<li><strong>Food production:</strong> Controlled growth of microorganisms for fermentation.</li>
<li><strong>Agriculture:</strong> Growth of beneficial soil and plant-associated microorganisms.</li>
<li><strong>Industry:</strong> Production of enzymes, organic acids and other metabolites.</li>
<li><strong>Environmental science:</strong> Microbial treatment of wastewater and pollutant degradation.</li>
<li><strong>Research:</strong> Studying metabolism, genetics and microbial physiology.</li>
</ul>

<h3>3.21 Important Scientific Terms</h3>
<ul>
<li><strong>Nutrient:</strong> Substance required for growth and metabolism.</li>
<li><strong>Macronutrient:</strong> Element required in relatively large amounts.</li>
<li><strong>Micronutrient:</strong> Element required in trace amounts.</li>
<li><strong>Autotroph:</strong> Organism that obtains carbon mainly from CO2.</li>
<li><strong>Heterotroph:</strong> Organism that obtains carbon mainly from organic compounds.</li>
<li><strong>Phototroph:</strong> Organism that obtains energy from light.</li>
<li><strong>Chemotroph:</strong> Organism that obtains energy from chemical reactions.</li>
<li><strong>Culture medium:</strong> Nutrient preparation used to grow microorganisms.</li>
<li><strong>Inoculum:</strong> Microbial material introduced into a culture.</li>
<li><strong>Generation time:</strong> Time required for a population to double.</li>
<li><strong>CFU:</strong> Colony-forming unit.</li>
<li><strong>Lag phase:</strong> Adaptation phase before rapid population increase.</li>
<li><strong>Exponential phase:</strong> Period of rapid population multiplication.</li>
<li><strong>Stationary phase:</strong> Period when viable cell formation approximately balances cell death.</li>
<li><strong>Chemostat:</strong> Continuous culture system controlled by a limiting nutrient.</li>
</ul>

<h3>3.22 Chapter Summary</h3>
<p>Microorganisms require nutrients for cellular construction, energy production and reproduction. Macronutrients such as carbon, hydrogen, oxygen, nitrogen, phosphorus and sulfur are required in relatively large quantities. Micronutrients such as zinc, manganese and cobalt are required in small amounts.</p>

<p>Microorganisms are classified by their energy, carbon and electron sources. Culture media are used to grow microorganisms and may be liquid, solid or semisolid, chemically defined or complex, and classified by function. Temperature, pH, oxygen, water availability, pressure and nutrient supply influence growth.</p>

<p>Many bacteria reproduce by binary fission. Their population growth in batch culture commonly shows lag, exponential, stationary and death phases. Growth can be measured using microscopic counts, viable plate counts, turbidity, dry weight and metabolic activity measurements.</p>

<h3>3.23 Review Questions</h3>
<ol>
<li>Define microbial nutrition and explain its importance.</li>
<li>Differentiate macronutrients and micronutrients with examples.</li>
<li>Explain the biological importance of carbon, nitrogen, phosphorus and sulfur.</li>
<li>Differentiate autotrophs and heterotrophs.</li>
<li>Differentiate phototrophs and chemotrophs.</li>
<li>Explain the nutritional classification of microorganisms.</li>
<li>What is biological nitrogen fixation?</li>
<li>Explain the role of nitrogenase.</li>
<li>Differentiate simple diffusion, facilitated diffusion and active transport.</li>
<li>What is group translocation?</li>
<li>Define culture media and explain their major classifications.</li>
<li>Differentiate enriched media and enrichment media.</li>
<li>Explain the functions of agar in microbiology.</li>
<li>Classify microorganisms according to temperature preference.</li>
<li>Differentiate obligate aerobes and obligate anaerobes.</li>
<li>Explain the effects of pH and osmotic pressure on microbial growth.</li>
<li>Describe binary fission step by step.</li>
<li>Define generation time and solve a related calculation.</li>
<li>Describe the four phases of the bacterial growth curve.</li>
<li>Differentiate viable plate count and direct microscopic count.</li>
<li>Calculate CFU/mL using a dilution and plating example.</li>
<li>Compare batch culture and continuous culture.</li>
<li>Explain how microorganisms are used in food and industrial production.</li>
</ol>

<h3>3.24 Multiple Choice Questions</h3>
<ol>
<li><p>Which element forms the basic backbone of most organic cellular molecules?</p><p>A. Sodium<br>B. Carbon<br>C. Calcium<br>D. Iron</p><p><strong>Answer: B.</strong> Carbon forms the backbone of carbohydrates, proteins, lipids and nucleic acids.</p></li>

<li><p>Which of the following is a micronutrient?</p><p>A. Carbon<br>B. Hydrogen<br>C. Zinc<br>D. Oxygen</p><p><strong>Answer: C.</strong> Zinc is required in small quantities, often as an enzyme cofactor.</p></li>

<li><p>Organisms that obtain carbon mainly from CO2 are called:</p><p>A. Heterotrophs<br>B. Autotrophs<br>C. Organotrophs<br>D. Saprotrophs</p><p><strong>Answer: B.</strong> Autotrophs use inorganic carbon, usually CO2, as their major carbon source.</p></li>

<li><p>Phototrophs obtain energy from:</p><p>A. Light<br>B. Only glucose<br>C. Proteins only<br>D. Mineral salts only</p><p><strong>Answer: A.</strong> Phototrophs use light as an energy source.</p></li>

<li><p>Which enzyme is responsible for biological nitrogen fixation?</p><p>A. Amylase<br>B. Nitrogenase<br>C. Lipase<br>D. Catalase</p><p><strong>Answer: B.</strong> Nitrogenase catalyzes the conversion of atmospheric nitrogen into ammonia.</p></li>

<li><p>Which nutrient is especially important in ATP and nucleic acids?</p><p>A. Phosphorus<br>B. Sodium<br>C. Chlorine<br>D. Silicon</p><p><strong>Answer: A.</strong> Phosphorus is part of ATP, DNA, RNA and phospholipids.</p></li>

<li><p>Which transport process moves substances against a concentration gradient?</p><p>A. Simple diffusion<br>B. Osmosis<br>C. Active transport<br>D. Passive diffusion</p><p><strong>Answer: C.</strong> Active transport requires energy to move substances against a gradient.</p></li>

<li><p>Which transport process chemically modifies a substance during uptake?</p><p>A. Group translocation<br>B. Simple diffusion<br>C. Osmosis<br>D. Filtration</p><p><strong>Answer: A.</strong> Group translocation modifies transported molecules during entry.</p></li>

<li><p>Which medium is commonly used to isolate individual bacterial colonies?</p><p>A. Solid agar medium<br>B. Distilled water only<br>C. Pure oil<br>D. Air only</p><p><strong>Answer: A.</strong> Solid agar provides a surface on which separated colonies can develop.</p></li>

<li><p>Blood agar is generally classified as:</p><p>A. Enriched medium<br>B. Pure water<br>C. Transport medium only<br>D. Chemically defined medium</p><p><strong>Answer: A.</strong> Blood agar contains additional nutrients that support fastidious microorganisms.</p></li>

<li><p>MacConkey agar is commonly used as a:</p><p>A. Selective and differential medium<br>B. Purely defined medium<br>C. Fungal-only medium<br>D. Viral growth medium</p><p><strong>Answer: A.</strong> It selects for many Gram-negative bacteria and differentiates lactose fermentation.</p></li>

<li><p>Which organisms generally grow best at moderate temperatures?</p><p>A. Mesophiles<br>B. Hyperthermophiles<br>C. Psychrophiles<br>D. Extreme halophiles</p><p><strong>Answer: A.</strong> Mesophiles are adapted to moderate temperature ranges.</p></li>

<li><p>Microorganisms that require lower-than-atmospheric oxygen concentrations are:</p><p>A. Obligate aerobes<br>B. Microaerophiles<br>C. Obligate anaerobes<br>D. Aerotolerant anaerobes</p><p><strong>Answer: B.</strong> Microaerophiles require oxygen but at reduced concentrations.</p></li>

<li><p>Which phase of the growth curve involves adaptation to a new medium?</p><p>A. Lag phase<br>B. Log phase<br>C. Stationary phase<br>D. Death phase</p><p><strong>Answer: A.</strong> During lag phase, cells adjust their metabolism to the new environment.</p></li>

<li><p>During which phase does the population increase exponentially?</p><p>A. Lag phase<br>B. Log phase<br>C. Stationary phase<br>D. Death phase</p><p><strong>Answer: B.</strong> Cells divide rapidly at a relatively constant generation time.</p></li>

<li><p>During stationary phase:</p><p>A. All cells immediately die<br>B. Cell formation approximately balances cell death<br>C. No metabolism occurs<br>D. Cells always double every minute</p><p><strong>Answer: B.</strong> The viable population remains relatively stable when growth and death rates balance.</p></li>

<li><p>Generation time refers to:</p><p>A. Time required for a population to double<br>B. Time required for sterilization<br>C. Time required to stain cells<br>D. Time required for a microscope to focus</p><p><strong>Answer: A.</strong> Generation time measures the time needed for population doubling.</p></li>

<li><p>A population of 200 cells undergoes 3 generations. What is the final population, assuming no cell death?</p><p>A. 400<br>B. 600<br>C. 800<br>D. 1,600</p><p><strong>Answer: D.</strong> N = 200 × 2³ = 200 × 8 = 1,600 cells.</p></li>

<li><p>Which method estimates viable, culturable microorganisms using colonies?</p><p>A. Turbidity only<br>B. Viable plate count<br>C. Dry weight only<br>D. Temperature measurement</p><p><strong>Answer: B.</strong> The viable plate count estimates colony-forming units.</p></li>

<li><p>Which method measures cloudiness in a microbial suspension?</p><p>A. Turbidity measurement<br>B. Gram staining<br>C. Endospore staining<br>D. Simple diffusion</p><p><strong>Answer: A.</strong> Optical density is used to estimate cell density.</p></li>

<li><p>Which system continuously supplies fresh medium and removes culture?</p><p>A. Batch culture<br>B. Continuous culture<br>C. Closed flask only<br>D. Solid culture only</p><p><strong>Answer: B.</strong> Continuous culture maintains a flow of fresh medium and culture removal.</p></li>

<li><p>Which device controls continuous growth using a limiting nutrient?</p><p>A. Chemostat<br>B. Microscope<br>C. Autoclave<br>D. Incubator only</p><p><strong>Answer: A.</strong> A chemostat uses nutrient limitation and dilution rate to control growth.</p></li>

<li><p>Which organism is a well-known symbiotic nitrogen fixer?</p><p>A. Rhizobium<br>B. Staphylococcus<br>C. Plasmodium<br>D. Saccharomyces</p><p><strong>Answer: A.</strong> Rhizobium forms nitrogen-fixing associations with leguminous plants.</p></li>

<li><p>Which group of microorganisms can grow at refrigeration temperatures but may have higher optimum temperatures?</p><p>A. Psychrotrophs<br>B. Hyperthermophiles<br>C. Strict thermophiles<br>D. Obligate anaerobes</p><p><strong>Answer: A.</strong> Psychrotrophs can grow in cold conditions, including refrigeration.</p></li>

<li><p>Which phase is associated with a decline in viable cell numbers?</p><p>A. Lag phase<br>B. Log phase<br>C. Death phase<br>D. Adaptation phase</p><p><strong>Answer: C.</strong> Cell death exceeds the formation of new viable cells during the death phase.</p></li>
</ol>

<h3>3.25 Examination Tips</h3>
<ul>
<li>Memorize CHNOPS and explain the function of each element.</li>
<li>Do not confuse carbon source with energy source.</li>
<li>Learn the nutritional classification table carefully.</li>
<li>Distinguish enriched media from enrichment media.</li>
<li>Remember the five major oxygen-requirement categories.</li>
<li>Practice generation-time and CFU/mL calculations step by step.</li>
<li>Draw and label the four phases of the bacterial growth curve.</li>
<li>Understand the difference between batch and continuous culture.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 3 loaded successfully.");
})();
