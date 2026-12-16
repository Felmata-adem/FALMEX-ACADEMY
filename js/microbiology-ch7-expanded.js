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

  chapters[6] = {
    title: "Chapter 7: Applied Microbiology and Environmental Microbiology",
    content: `
<h2>CHAPTER 7: APPLIED MICROBIOLOGY AND ENVIRONMENTAL MICROBIOLOGY</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define applied microbiology and environmental microbiology.</li>
<li>Explain the importance of microorganisms in medicine, agriculture and industry.</li>
<li>Describe the role of microorganisms in food production and preservation.</li>
<li>Explain microbial activities in soil and aquatic ecosystems.</li>
<li>Discuss wastewater treatment and decomposition.</li>
<li>Describe bioremediation and bioaugmentation.</li>
<li>Explain the importance of biofertilizers and biopesticides.</li>
<li>Discuss microbial biotechnology and its applications.</li>
<li>Explain the role of microorganisms in public health and environmental protection.</li>
</ul>

<h3>7.1 Introduction to Applied Microbiology</h3>
<p><strong>Applied microbiology</strong> is the branch of microbiology concerned with the practical use of microorganisms and their products to solve problems and provide useful services in medicine, agriculture, food production, industry and environmental management.</p>

<p>Microorganisms may be used directly as living cells or indirectly through products such as enzymes, antibiotics, organic acids, vitamins and other metabolites.</p>

<h4>Major Branches of Applied Microbiology</h4>
<ul>
<li>Medical and clinical microbiology.</li>
<li>Industrial microbiology.</li>
<li>Food microbiology.</li>
<li>Agricultural microbiology.</li>
<li>Environmental microbiology.</li>
<li>Pharmaceutical microbiology.</li>
<li>Veterinary microbiology.</li>
<li>Biotechnology and molecular microbiology.</li>
</ul>

<h3>7.2 Medical and Clinical Microbiology</h3>
<p><strong>Medical microbiology</strong> studies microorganisms that cause human diseases and the methods used to prevent, diagnose and treat microbial infections.</p>

<p><strong>Clinical microbiology</strong> focuses on laboratory investigation of clinical specimens to identify infectious agents and provide information useful for patient management.</p>

<h4>7.2.1 Major Groups of Medically Important Microorganisms</h4>

<p><strong>1. Bacteria</strong></p>
<p>Bacteria are prokaryotic microorganisms. Some species cause infectious diseases, while many others are harmless or beneficial.</p>

<p>Examples of bacterial pathogens include:</p>
<ul>
<li><em>Mycobacterium tuberculosis</em>, which causes tuberculosis.</li>
<li><em>Salmonella enterica</em>, which can cause salmonellosis.</li>
<li><em>Vibrio cholerae</em>, which causes cholera.</li>
<li><em>Staphylococcus aureus</em>, which can cause skin and other infections.</li>
</ul>

<p><strong>2. Viruses</strong></p>
<p>Viruses are acellular infectious agents that replicate inside suitable host cells.</p>

<p>Examples include influenza viruses, hepatitis viruses and human immunodeficiency virus (HIV).</p>

<p><strong>3. Fungi</strong></p>
<p>Some fungi cause human infections. Examples include <em>Candida</em> species and dermatophytes.</p>

<p><strong>4. Protozoa</strong></p>
<p>Some protozoan parasites cause important diseases.</p>

<p>Examples include:</p>
<ul>
<li><em>Plasmodium</em> species, which cause malaria.</li>
<li><em>Entamoeba histolytica</em>, which causes amoebiasis.</li>
<li><em>Giardia duodenalis</em>, which causes giardiasis.</li>
</ul>

<h4>7.2.2 Diagnosis of Microbial Diseases</h4>
<p>Clinical microbiology laboratories use different methods to identify microorganisms.</p>

<p><strong>Microscopy:</strong> Direct examination of specimens to observe microbial cells or structures.</p>

<p><strong>Culture:</strong> Growing microorganisms on suitable laboratory media for identification and further testing.</p>

<p><strong>Biochemical tests:</strong> Detecting metabolic and enzymatic characteristics of microorganisms.</p>

<p><strong>Serological tests:</strong> Detecting microbial antigens or antibodies produced by the host.</p>

<p><strong>Molecular methods:</strong> Detecting microbial genetic material using techniques such as PCR and nucleic acid sequencing.</p>

<h4>7.2.3 Prevention and Control of Infectious Diseases</h4>
<ul>
<li>Vaccination.</li>
<li>Hand hygiene.</li>
<li>Safe drinking water.</li>
<li>Food hygiene.</li>
<li>Environmental sanitation.</li>
<li>Appropriate antimicrobial treatment.</li>
<li>Infection prevention and control in healthcare facilities.</li>
<li>Surveillance and early detection of outbreaks.</li>
</ul>

<h3>7.3 Industrial Microbiology</h3>
<p><strong>Industrial microbiology</strong> is the use of microorganisms or their products in large-scale industrial processes to manufacture useful substances.</p>

<p>Microorganisms are selected for industrial production because they can grow rapidly, use relatively inexpensive raw materials and produce valuable products.</p>

<h4>7.3.1 Important Industrial Microorganisms</h4>

<p><strong><em>Saccharomyces cerevisiae</em></strong></p>
<p>A yeast widely used in baking, brewing and industrial ethanol production.</p>

<p><strong><em>Lactobacillus</em> species</strong></p>
<p>Lactic acid bacteria used in fermented foods and industrial production of lactic acid.</p>

<p><strong><em>Aspergillus niger</em></strong></p>
<p>A fungus used in industrial production of citric acid and certain enzymes.</p>

<p><strong><em>Penicillium</em> species</strong></p>
<p>Some species are important sources of antibiotics and are used in selected food processes.</p>

<p><strong><em>Bacillus</em> species</strong></p>
<p>Some species are used to produce industrial enzymes and other useful biological products.</p>

<h4>7.3.2 Industrial Products of Microorganisms</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Product</th><th>Microorganism or example</th><th>Application</th></tr>
<tr><td>Ethanol</td><td><em>Saccharomyces cerevisiae</em></td><td>Fuel and beverage industries</td></tr>
<tr><td>Citric acid</td><td><em>Aspergillus niger</em></td><td>Food and pharmaceutical industries</td></tr>
<tr><td>Lactic acid</td><td>Lactic acid bacteria</td><td>Food production and industrial materials</td></tr>
<tr><td>Penicillin</td><td>Selected <em>Penicillium</em> strains</td><td>Antibiotic production</td></tr>
<tr><td>Industrial enzymes</td><td><em>Bacillus</em> and other microbes</td><td>Food, detergent and textile processing</td></tr>
<tr><td>Vitamin B12</td><td>Selected bacteria</td><td>Food and pharmaceutical production</td></tr>
</table>

<h4>7.3.3 Fermentation Technology</h4>
<p><strong>Industrial fermentation</strong> is the controlled cultivation of microorganisms or cells to produce useful products.</p>

<p>Industrial fermentation may involve aerobic or anaerobic processes, depending on the microorganism and desired product.</p>

<p>Important requirements include:</p>
<ul>
<li>A suitable production microorganism.</li>
<li>Appropriate nutrient medium.</li>
<li>Controlled temperature and pH.</li>
<li>Suitable oxygen supply when required.</li>
<li>Control of contamination.</li>
<li>Appropriate agitation and mixing.</li>
<li>Product recovery and purification.</li>
</ul>

<h4>7.3.4 Fermenters and Bioreactors</h4>
<p>A <strong>fermenter</strong> or <strong>bioreactor</strong> is a vessel designed to support controlled biological production by microorganisms or cells.</p>

<p>Major components may include:</p>
<ul>
<li>Vessel and sterile connections.</li>
<li>Agitation system.</li>
<li>Temperature control system.</li>
<li>pH monitoring and control.</li>
<li>Air supply and gas exchange systems.</li>
<li>Sampling ports.</li>
<li>Foam control systems.</li>
<li>Monitoring instruments.</li>
</ul>

<h4>7.3.5 Types of Industrial Fermentation Processes</h4>

<p><strong>Batch fermentation:</strong> A fixed amount of medium is added at the beginning, and the process proceeds without continuous addition of fresh medium during the main production stage.</p>

<p><strong>Fed-batch fermentation:</strong> Additional nutrients are supplied during the process without continuous removal of an equal volume of culture.</p>

<p><strong>Continuous fermentation:</strong> Fresh medium enters the bioreactor while culture liquid is removed at a controlled rate.</p>

<p>These systems differ in productivity, process control, contamination risks and suitable applications.</p>

<h3>7.4 Food Microbiology</h3>
<p><strong>Food microbiology</strong> studies microorganisms associated with food production, food spoilage, food preservation and foodborne diseases.</p>

<p>Microorganisms can be beneficial, harmful or neutral depending on the species, food and environmental conditions.</p>

<h4>7.4.1 Beneficial Microorganisms in Food</h4>

<p><strong>Lactic acid bacteria:</strong> Convert fermentable carbohydrates into lactic acid and are important in yoghurt, cheese and other fermented foods.</p>

<p><strong><em>Saccharomyces cerevisiae</em>:</strong> Produces carbon dioxide and ethanol during fermentation. Carbon dioxide helps bread dough rise.</p>

<p><strong>Selected molds:</strong> Some species are used in cheese production and other traditional food processes.</p>

<h4>7.4.2 Fermented Foods</h4>
<p>Fermentation can improve flavor, texture, shelf life and, in some cases, nutritional characteristics.</p>

<p>Examples include:</p>
<ul>
<li>Yoghurt.</li>
<li>Cheese.</li>
<li>Bread.</li>
<li>Fermented milk products.</li>
<li>Traditional fermented cereals.</li>
<li>Selected fermented vegetables.</li>
</ul>

<p>In Ethiopia, traditional fermented foods and beverages include injera, tella, tej and other regional products. Their microbial communities and production methods vary according to ingredients, location and preparation practices.</p>

<h4>7.4.3 Food Spoilage</h4>
<p><strong>Food spoilage</strong> is the deterioration of food quality due to microbial growth, chemical reactions or physical changes, making the food unacceptable for consumption.</p>

<p>Common signs of microbial spoilage include:</p>
<ul>
<li>Unpleasant odors.</li>
<li>Changes in taste.</li>
<li>Changes in color.</li>
<li>Slime formation.</li>
<li>Gas production.</li>
<li>Visible mold growth.</li>
<li>Changes in texture.</li>
</ul>

<p>Important spoilage microorganisms include selected bacteria, yeasts and molds.</p>

<h4>7.4.4 Foodborne Diseases</h4>
<p>Foodborne illness may result from consuming food contaminated with pathogenic microorganisms or their toxins.</p>

<p>Examples include:</p>
<ul>
<li><em>Salmonella</em> infections.</li>
<li>Campylobacteriosis.</li>
<li>Foodborne illness caused by pathogenic <em>Escherichia coli</em>.</li>
<li>Botulism caused by botulinum neurotoxin.</li>
<li>Listeriosis caused by <em>Listeria monocytogenes</em>.</li>
</ul>

<p>Some foodborne illnesses are infections caused by microbial multiplication in the host, while others are intoxications caused by toxins already present in food.</p>

<h4>7.4.5 Food Preservation</h4>
<p>Food preservation uses methods that prevent or slow spoilage and reduce food safety risks.</p>

<p>Major methods include:</p>
<ul>
<li>Refrigeration.</li>
<li>Freezing.</li>
<li>Drying.</li>
<li>Salting.</li>
<li>Sugaring.</li>
<li>Pasteurization.</li>
<li>Appropriate canning and heat processing.</li>
<li>Fermentation.</li>
<li>Packaging and controlled storage.</li>
</ul>

<h3>7.5 Agricultural Microbiology</h3>
<p><strong>Agricultural microbiology</strong> studies microorganisms that influence soil fertility, plant growth, crop production, animal production and agricultural sustainability.</p>

<p>Microorganisms are essential components of agricultural ecosystems.</p>

<h4>7.5.1 Importance of Soil Microorganisms</h4>
<ul>
<li>Decomposition of organic matter.</li>
<li>Nutrient cycling.</li>
<li>Nitrogen fixation.</li>
<li>Phosphorus solubilization.</li>
<li>Plant growth promotion.</li>
<li>Formation and maintenance of soil structure.</li>
<li>Suppression of certain plant pathogens.</li>
</ul>

<h4>7.5.2 Nitrogen Fixation</h4>
<p><strong>Biological nitrogen fixation</strong> is the conversion of atmospheric nitrogen gas (N2) into ammonia or related biologically available nitrogen compounds by certain microorganisms.</p>

<p>The enzyme complex responsible is called <strong>nitrogenase</strong>.</p>

<p>Nitrogen fixation is important because most plants cannot directly use atmospheric nitrogen gas.</p>

<h4>Types of Nitrogen-Fixing Microorganisms</h4>

<p><strong>1. Symbiotic nitrogen fixers</strong></p>
<p>These microorganisms live in close association with plants and exchange nutrients or other benefits.</p>

<p>Example: <em>Rhizobium</em> species form nitrogen-fixing nodules on the roots of many legumes.</p>

<p><strong>2. Free-living nitrogen fixers</strong></p>
<p>These microorganisms fix nitrogen without forming a permanent symbiotic relationship with a plant.</p>

<p>Example: <em>Azotobacter</em> species.</p>

<p><strong>3. Associative nitrogen fixers</strong></p>
<p>These microorganisms live near or associated with plant roots and may contribute nitrogen fixation.</p>

<p>Example: Certain <em>Azospirillum</em> species.</p>

<p><strong>4. Photosynthetic nitrogen fixers</strong></p>
<p>Some cyanobacteria can fix atmospheric nitrogen. Examples include selected species of <em>Anabaena</em> and <em>Nostoc</em>.</p>

<h4>7.5.3 Symbiotic Nitrogen Fixation in Legumes</h4>
<p>In many legumes, compatible rhizobia interact with plant roots and stimulate the formation of root nodules.</p>

<p>Within suitable nodules, bacteria convert atmospheric nitrogen into ammonia using nitrogenase.</p>

<p>The plant provides carbohydrates and an appropriate environment, while the bacteria contribute biologically available nitrogen.</p>

<p><strong>Important:</strong> Nitrogenase is sensitive to oxygen. Legume nodules regulate oxygen availability to support nitrogen fixation.</p>

<h4>7.5.4 The Nitrogen Cycle</h4>
<p>The nitrogen cycle involves several microbial processes:</p>

<p><strong>1. Nitrogen fixation:</strong> Conversion of atmospheric N2 into biologically available nitrogen compounds.</p>

<p><strong>2. Ammonification:</strong> Conversion of organic nitrogen into ammonia or ammonium during decomposition.</p>

<p><strong>3. Nitrification:</strong> Biological oxidation of ammonium to nitrite and then nitrate by specialized microorganisms.</p>

<p><strong>4. Assimilation:</strong> Uptake of inorganic nitrogen by organisms and incorporation into organic molecules.</p>

<p><strong>5. Denitrification:</strong> Reduction of nitrate or nitrite to gaseous nitrogen forms under suitable conditions, often in oxygen-limited environments.</p>

<p>These processes maintain nitrogen availability and influence soil fertility and environmental nitrogen losses.</p>

<h4>7.5.5 Phosphorus-Solubilizing Microorganisms</h4>
<p>Some microorganisms increase the availability of phosphorus by producing organic acids, releasing enzymes or modifying chemical conditions in the soil.</p>

<p>Examples include selected species of <em>Bacillus</em>, <em>Pseudomonas</em> and certain fungi.</p>

<p>Phosphorus is essential for ATP, nucleic acids, phospholipids and other biological molecules.</p>

<h4>7.5.6 Mycorrhizae</h4>
<p><strong>Mycorrhizae</strong> are mutualistic associations between fungi and plant roots.</p>

<p>The fungal hyphae increase the effective absorptive area of the root system and can improve the uptake of phosphorus, water and other mineral nutrients.</p>

<p>In return, the plant supplies carbohydrates and other organic compounds to the fungus.</p>

<p>Major forms include:</p>
<ul>
<li><strong>Arbuscular mycorrhizae:</strong> Fungi form specialized structures inside root cortical cells.</li>
<li><strong>Ectomycorrhizae:</strong> Fungal structures surround roots and form a network between root cells without generally entering the cells themselves.</li>
</ul>

<h3>7.6 Biofertilizers</h3>
<p><strong>Biofertilizers</strong> are products containing beneficial living microorganisms that improve nutrient availability or nutrient acquisition by plants.</p>

<p>They may support plant growth through nitrogen fixation, phosphorus solubilization, nutrient mobilization or other beneficial interactions.</p>

<h4>Examples of Biofertilizer Organisms</h4>
<ul>
<li><em>Rhizobium</em> species for compatible leguminous crops.</li>
<li><em>Azotobacter</em> species for biological nitrogen fixation.</li>
<li><em>Azospirillum</em> species for root-associated plant growth promotion.</li>
<li>Selected cyanobacteria for nitrogen fixation in suitable agricultural systems.</li>
<li>Phosphate-solubilizing bacteria and fungi.</li>
<li>Arbuscular mycorrhizal fungi.</li>
</ul>

<h4>Advantages of Biofertilizers</h4>
<ul>
<li>May improve nutrient availability.</li>
<li>Can support plant growth and soil biological activity.</li>
<li>May reduce dependence on some chemical fertilizers when properly integrated.</li>
<li>Can contribute to sustainable agricultural practices.</li>
<li>May improve nutrient-use efficiency.</li>
</ul>

<h4>Limitations</h4>
<ul>
<li>Performance depends on soil conditions.</li>
<li>Microorganisms may not survive unsuitable storage conditions.</li>
<li>Effectiveness depends on compatibility with the crop and environment.</li>
<li>Results may vary between locations and seasons.</li>
<li>Quality control is essential.</li>
</ul>

<h3>7.7 Biopesticides and Biological Control</h3>
<p><strong>Biological control</strong> uses living organisms or their biological products to suppress pests, pathogens or weeds.</p>

<p><strong>Biopesticides</strong> are pest-control products derived from microorganisms, natural substances or biological systems.</p>

<h4>7.7.1 Microbial Biopesticides</h4>

<p><strong><em>Bacillus thuringiensis</em> (Bt)</strong></p>
<p>Produces insecticidal proteins active against susceptible insect larvae. It is used in selected biological pest-control products and biotechnology applications.</p>

<p><strong><em>Beauveria bassiana</em></strong></p>
<p>An entomopathogenic fungus that infects susceptible insects.</p>

<p><strong><em>Metarhizium</em> species</strong></p>
<p>Fungi that infect certain insect pests and are used in biological control research and products.</p>

<p><strong><em>Trichoderma</em> species</strong></p>
<p>Some species suppress plant pathogens through competition, mycoparasitism and the production of inhibitory substances.</p>

<h4>7.7.2 Advantages of Biological Control</h4>
<ul>
<li>Can reduce reliance on some chemical pesticides.</li>
<li>May be compatible with integrated pest management.</li>
<li>Some agents are relatively target-specific.</li>
<li>Can contribute to sustainable crop protection.</li>
</ul>

<p>Biological control requires appropriate selection, quality control and assessment of possible effects on non-target organisms.</p>

<h3>7.8 Environmental Microbiology</h3>
<p><strong>Environmental microbiology</strong> studies microorganisms in natural and human-influenced environments, including soil, water, air and sediments.</p>

<p>It examines their ecological roles, interactions, nutrient cycling, pollution degradation and effects on environmental quality.</p>

<h4>7.8.1 Major Environmental Habitats</h4>
<ul>
<li>Soil.</li>
<li>Freshwater ecosystems.</li>
<li>Marine environments.</li>
<li>Wetlands.</li>
<li>Sediments.</li>
<li>Air and atmospheric particles.</li>
<li>Extreme environments.</li>
<li>Wastewater treatment systems.</li>
</ul>

<h3>7.9 Soil Microbiology</h3>
<p><strong>Soil microbiology</strong> studies microorganisms living in soil and their roles in soil fertility, decomposition, nutrient cycling and plant health.</p>

<p>Soil contains bacteria, archaea, fungi, algae, protozoa and viruses.</p>

<h4>7.9.1 Major Groups of Soil Microorganisms</h4>

<p><strong>Bacteria:</strong> Participate in decomposition, nitrogen transformations and many other biochemical processes.</p>

<p><strong>Archaea:</strong> Some are involved in methane production, ammonia oxidation and other environmental processes.</p>

<p><strong>Fungi:</strong> Decompose complex organic materials and form mycorrhizal associations.</p>

<p><strong>Actinomycetes:</strong> Filamentous bacteria that contribute to decomposition of complex organic matter. Some produce antibiotics.</p>

<p><strong>Algae and cyanobacteria:</strong> Some perform photosynthesis and contribute organic matter to soil environments.</p>

<p><strong>Protozoa:</strong> Feed on microorganisms and contribute to microbial population regulation and nutrient release.</p>

<h4>7.9.2 Decomposition</h4>
<p><strong>Decomposition</strong> is the breakdown of dead organisms and organic wastes into simpler substances through the activities of decomposers and other environmental processes.</p>

<p>Microorganisms release enzymes that break down complex organic compounds into smaller molecules.</p>

<p>Important materials decomposed by microorganisms include:</p>
<ul>
<li>Carbohydrates.</li>
<li>Proteins.</li>
<li>Lipids.</li>
<li>Cellulose.</li>
<li>Hemicellulose.</li>
<li>Some components of lignin-rich plant materials.</li>
</ul>

<p>Decomposition releases nutrients that can be reused by plants and other organisms.</p>

<h4>7.9.3 Factors Affecting Soil Microbial Activity</h4>
<ul>
<li>Soil moisture.</li>
<li>Temperature.</li>
<li>Soil pH.</li>
<li>Oxygen availability.</li>
<li>Organic matter content.</li>
<li>Nutrient availability.</li>
<li>Soil texture and structure.</li>
<li>Land-use practices.</li>
</ul>

<h3>7.10 Aquatic Microbiology</h3>
<p><strong>Aquatic microbiology</strong> studies microorganisms in freshwater, marine water, sediments and other aquatic environments.</p>

<p>Microorganisms are essential to aquatic food webs, nutrient cycling, decomposition and water quality.</p>

<h4>7.10.1 Microorganisms in Aquatic Ecosystems</h4>

<p><strong>Phytoplankton:</strong> Photosynthetic microorganisms and other microscopic photosynthetic organisms that contribute to primary production.</p>

<p><strong>Bacterioplankton:</strong> Free-living aquatic bacteria that participate in nutrient cycling and decomposition.</p>

<p><strong>Protozoa:</strong> Important consumers of bacteria and other microorganisms.</p>

<p><strong>Viruses:</strong> Infect aquatic microorganisms and influence microbial population dynamics and nutrient release.</p>

<h4>7.10.2 Microbial Roles in Aquatic Ecosystems</h4>
<ul>
<li>Production of organic matter through photosynthesis.</li>
<li>Decomposition of dead organisms.</li>
<li>Carbon cycling.</li>
<li>Nitrogen cycling.</li>
<li>Phosphorus cycling.</li>
<li>Food-web interactions.</li>
<li>Influence on water quality.</li>
</ul>

<h3>7.11 Microorganisms in the Carbon Cycle</h3>
<p>Microorganisms play major roles in the movement of carbon between living organisms, soil, water and the atmosphere.</p>

<h4>Major Processes</h4>

<p><strong>Photosynthesis:</strong> Photosynthetic microorganisms use light energy to convert carbon dioxide into organic compounds.</p>

<p><strong>Respiration:</strong> Microorganisms oxidize organic compounds and release carbon dioxide.</p>

<p><strong>Decomposition:</strong> Decomposers break down dead organic material and release carbon-containing products.</p>

<p><strong>Methanogenesis:</strong> Certain archaea produce methane under suitable anaerobic conditions.</p>

<p><strong>Methane oxidation:</strong> Methanotrophic microorganisms use methane as a carbon and energy source.</p>

<h3>7.12 Wastewater Microbiology</h3>
<p><strong>Wastewater microbiology</strong> studies microorganisms involved in the treatment of domestic, agricultural and industrial wastewater.</p>

<p>Wastewater often contains organic matter, nutrients, microorganisms and other substances that require appropriate treatment before discharge or reuse.</p>

<h4>7.12.1 Objectives of Wastewater Treatment</h4>
<ul>
<li>Reduce organic pollution.</li>
<li>Reduce suspended solids.</li>
<li>Remove or transform nutrients.</li>
<li>Reduce pathogens.</li>
<li>Protect aquatic ecosystems.</li>
<li>Improve the safety of treated water for appropriate reuse or discharge.</li>
</ul>

<h4>7.12.2 Primary Treatment</h4>
<p>Primary treatment mainly uses physical processes to remove large materials, grit and settleable suspended solids.</p>

<p>Common processes include screening, grit removal and sedimentation.</p>

<h4>7.12.3 Secondary Treatment</h4>
<p>Secondary treatment uses biological processes to remove or transform biodegradable organic matter.</p>

<p>Microorganisms metabolize organic pollutants and convert them into new biomass, carbon dioxide, water and other products depending on environmental conditions.</p>

<p>Common biological treatment systems include:</p>
<ul>
<li>Activated sludge systems.</li>
<li>Trickling filters.</li>
<li>Oxidation ponds.</li>
<li>Other attached-growth and suspended-growth systems.</li>
</ul>

<h4>7.12.4 Activated Sludge Process</h4>
<p>The activated sludge process is a biological wastewater treatment method that uses a mixed microbial community suspended in wastewater.</p>

<p>Major stages include:</p>
<ol>
<li>Wastewater enters an aeration tank.</li>
<li>Air or oxygen is supplied under controlled conditions.</li>
<li>Microorganisms form biological flocs and degrade organic matter.</li>
<li>The mixture moves to a secondary settling tank.</li>
<li>Activated sludge settles and treated liquid is separated.</li>
<li>Some settled biomass is returned to the aeration tank.</li>
<li>Excess sludge is removed for further treatment.</li>
</ol>

<h4>7.12.5 Trickling Filters</h4>
<p>Trickling filters are attached-growth biological treatment systems in which wastewater passes over a surface containing microbial biofilms.</p>

<p>Microorganisms in the biofilm degrade biodegradable organic substances.</p>

<h4>7.12.6 Anaerobic Wastewater Treatment</h4>
<p>Anaerobic treatment uses microorganisms that degrade organic matter in the absence of molecular oxygen.</p>

<p>It can produce biogas containing methane and carbon dioxide.</p>

<p>It is useful for treating certain high-strength organic wastewaters and organic residues.</p>

<h4>7.12.7 Tertiary or Advanced Treatment</h4>
<p>Advanced treatment provides additional removal of nutrients, suspended solids, dissolved substances or microorganisms after earlier treatment stages.</p>

<p>Depending on the treatment objective, it may include:</p>
<ul>
<li>Nitrogen removal.</li>
<li>Phosphorus removal.</li>
<li>Filtration.</li>
<li>Activated carbon treatment.</li>
<li>Disinfection.</li>
<li>Other advanced treatment technologies.</li>
</ul>

<h3>7.13 Biological Oxygen Demand and Chemical Oxygen Demand</h3>

<p><strong>Biochemical Oxygen Demand (BOD)</strong> is the amount of dissolved oxygen consumed by microorganisms while biologically degrading biodegradable organic matter under specified test conditions.</p>

<p>BOD is commonly measured using a standardized five-day test at 20°C, called BOD5.</p>

<p><strong>Chemical Oxygen Demand (COD)</strong> is an estimate of the oxygen equivalent required to chemically oxidize substances in a water sample using a specified chemical method.</p>

<h4>Difference Between BOD and COD</h4>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>BOD</th><th>COD</th></tr>
<tr><td>Measures oxygen consumption associated with biological degradation.</td><td>Measures oxygen equivalent for chemical oxidation.</td></tr>
<tr><td>Depends on biological activity.</td><td>Uses a chemical oxidation method.</td></tr>
<tr><td>Usually requires several days in the standard BOD5 test.</td><td>Usually completed more rapidly.</td></tr>
<tr><td>Focuses on biodegradable organic matter under test conditions.</td><td>May include biodegradable and some non-biodegradable oxidizable substances.</td></tr>
</table>

<p>Higher BOD or COD values often indicate greater pollution by oxidizable substances, although interpretation depends on the type of water and the measurement method.</p>

<h3>7.14 Bioremediation</h3>
<p><strong>Bioremediation</strong> is the use of microorganisms, plants or biological processes to remove, degrade, transform or reduce the harmful effects of environmental contaminants.</p>

<p>Microorganisms may use some pollutants as carbon sources, energy sources or electron acceptors.</p>

<h4>7.14.1 Types of Bioremediation</h4>

<p><strong>In situ bioremediation:</strong> Treatment takes place at the contaminated site without removing the contaminated material.</p>

<p><strong>Ex situ bioremediation:</strong> Contaminated soil or water is removed and treated at another location.</p>

<h4>7.14.2 Important Bioremediation Approaches</h4>

<p><strong>Biostimulation:</strong> Improving environmental conditions or supplying appropriate nutrients and electron acceptors to stimulate existing pollutant-degrading microorganisms.</p>

<p><strong>Bioaugmentation:</strong> Introducing selected microorganisms to support the degradation of particular contaminants.</p>

<p><strong>Phytoremediation:</strong> Using plants and their associated microorganisms to remove, stabilize or transform environmental contaminants.</p>

<h4>7.14.3 Examples of Bioremediation</h4>
<ul>
<li>Microbial degradation of certain petroleum hydrocarbons.</li>
<li>Biological treatment of some industrial organic pollutants.</li>
<li>Transformation of selected pesticides.</li>
<li>Microbial treatment of contaminated wastewater.</li>
<li>Use of plant-microbe systems to manage certain contaminated soils.</li>
</ul>

<h4>7.14.4 Factors Affecting Bioremediation</h4>
<ul>
<li>Type and concentration of pollutant.</li>
<li>Availability of suitable microorganisms.</li>
<li>Temperature.</li>
<li>pH.</li>
<li>Moisture.</li>
<li>Oxygen or other electron acceptors.</li>
<li>Nutrient availability.</li>
<li>Pollutant bioavailability.</li>
<li>Presence of toxic substances.</li>
</ul>

<p>Not every pollutant can be completely degraded by microorganisms. Some contaminants are transformed into other forms or become less mobile rather than being destroyed.</p>

<h3>7.15 Microorganisms and Pollution Control</h3>
<p>Microorganisms can help reduce several forms of environmental pollution.</p>

<h4>Organic Pollution</h4>
<p>Microorganisms degrade biodegradable organic wastes and reduce organic loading in wastewater treatment systems.</p>

<h4>Petroleum Pollution</h4>
<p>Selected bacteria and fungi can degrade certain petroleum hydrocarbons under suitable conditions.</p>

<h4>Metal Contamination</h4>
<p>Some microorganisms can change the chemical form, mobility or availability of metals through processes such as biosorption, bioaccumulation and redox transformations.</p>

<p><strong>Important:</strong> Metals cannot be biodegraded into non-metal elements. Biological processes may change their form, mobility or distribution.</p>

<h4>7.15.1 Biosorption</h4>
<p><strong>Biosorption</strong> is the passive binding of substances, including some metals, to biological materials such as microbial cell walls or other biomass.</p>

<h4>7.15.2 Bioaccumulation</h4>
<p><strong>Bioaccumulation</strong> is the uptake and accumulation of substances by living organisms through biological processes.</p>

<h3>7.16 Methane Production and Biogas</h3>
<p><strong>Biogas</strong> is a gas mixture produced through anaerobic digestion of organic materials by microbial communities.</p>

<p>It commonly contains methane and carbon dioxide, with smaller quantities of other gases depending on the feedstock and process.</p>

<h4>7.16.1 Stages of Anaerobic Digestion</h4>

<p><strong>1. Hydrolysis:</strong> Complex organic materials are broken into smaller soluble molecules.</p>

<p><strong>2. Acidogenesis:</strong> Fermentative microorganisms convert these products into organic acids, alcohols and other compounds.</p>

<p><strong>3. Acetogenesis:</strong> Intermediate products are converted into acetate, hydrogen and carbon dioxide.</p>

<p><strong>4. Methanogenesis:</strong> Methanogenic archaea produce methane from suitable substrates such as acetate or carbon dioxide and hydrogen.</p>

<h4>7.16.2 Uses of Biogas</h4>
<ul>
<li>Cooking and heating.</li>
<li>Electricity generation.</li>
<li>Energy recovery from organic waste.</li>
<li>Waste management.</li>
</ul>

<h3>7.17 Microbial Biotechnology</h3>
<p><strong>Microbial biotechnology</strong> uses microorganisms, their genetic material or their products to develop useful technologies and products.</p>

<h4>7.17.1 Applications</h4>
<ul>
<li>Production of antibiotics.</li>
<li>Production of enzymes.</li>
<li>Production of recombinant proteins.</li>
<li>Development of vaccines and diagnostic tools.</li>
<li>Industrial fermentation.</li>
<li>Biofuel production.</li>
<li>Biological wastewater treatment.</li>
<li>Agricultural biofertilizers and biopesticides.</li>
</ul>

<h4>7.17.2 Recombinant Microorganisms</h4>
<p>Genetically engineered microorganisms may be designed to produce selected proteins, enzymes or other valuable substances.</p>

<p>Examples include engineered bacteria or yeasts used in the production of certain therapeutic proteins and industrial enzymes.</p>

<h4>7.17.3 Biofuels</h4>
<p>Microorganisms can be used to produce renewable fuels from biological materials.</p>

<p>Examples include:</p>
<ul>
<li>Bioethanol produced by fermentation of suitable sugars.</li>
<li>Biogas produced through anaerobic digestion.</li>
<li>Research into microbial production of other bio-based fuels.</li>
</ul>

<h3>7.18 Microbiology and Public Health</h3>
<p><strong>Public health microbiology</strong> applies microbiological knowledge to protect and improve the health of populations.</p>

<p>It includes disease surveillance, outbreak investigation, laboratory diagnosis, environmental monitoring and infection prevention.</p>

<h4>7.18.1 Disease Surveillance</h4>
<p>Disease surveillance involves the systematic collection, analysis and interpretation of health information to detect changes in disease occurrence and guide public health action.</p>

<h4>7.18.2 Outbreak Investigation</h4>
<p>An outbreak investigation aims to identify the source, transmission route and factors contributing to an increase in disease cases.</p>

<p>Microbiological laboratory testing can help identify the causative organism and link cases.</p>

<h4>7.18.3 One Health Approach</h4>
<p><strong>One Health</strong> is an integrated approach recognizing that human health, animal health and environmental health are interconnected.</p>

<p>It is important in controlling zoonotic diseases, antimicrobial resistance, food safety and environmental health threats.</p>

<h3>7.19 Microorganisms: Beneficial and Harmful Effects</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Beneficial effects</th><th>Harmful effects</th></tr>
<tr><td>Decomposition of organic matter.</td><td>Food spoilage.</td></tr>
<tr><td>Nutrient cycling.</td><td>Human and animal diseases.</td></tr>
<tr><td>Food fermentation.</td><td>Plant diseases.</td></tr>
<tr><td>Antibiotic and enzyme production.</td><td>Foodborne illness.</td></tr>
<tr><td>Wastewater treatment.</td><td>Some forms of water contamination.</td></tr>
<tr><td>Bioremediation.</td><td>Microbial corrosion and material deterioration.</td></tr>
<tr><td>Nitrogen fixation.</td><td>Some harmful algal blooms and toxin production.</td></tr>
</table>

<h3>7.20 Harmful Algal Blooms</h3>
<p><strong>Harmful algal blooms</strong> occur when certain algae or cyanobacteria increase in abundance and produce harmful environmental effects.</p>

<p>Some blooms produce toxins that affect humans, animals and aquatic organisms.</p>

<p>Other blooms may reduce dissolved oxygen when large amounts of biomass decompose.</p>

<p>Factors contributing to some blooms include nutrient enrichment, suitable temperatures, light availability and water-column conditions.</p>

<h3>7.21 Microbial Indicators of Water Quality</h3>
<p>Microbial indicators are organisms or microbial measurements used to assess possible contamination and the sanitary quality of water.</p>

<p><strong>Escherichia coli</strong> is widely used as an indicator of fecal contamination in drinking-water assessment.</p>

<p>Other indicator groups may include total coliforms and intestinal enterococci, depending on the water type and monitoring purpose.</p>

<p>Detection of an indicator organism suggests possible contamination, but it does not mean that every pathogen is present or absent.</p>

<h3>7.22 Sustainable Applications of Microbiology</h3>
<p>Applied microbiology can contribute to sustainable development through:</p>
<ul>
<li>Recycling nutrients through biological processes.</li>
<li>Reducing organic waste through composting and digestion.</li>
<li>Improving soil fertility through beneficial microorganisms.</li>
<li>Supporting biological pest control.</li>
<li>Producing renewable bio-based products.</li>
<li>Treating wastewater before discharge or reuse.</li>
<li>Reducing some forms of environmental pollution.</li>
<li>Improving food safety and preservation.</li>
</ul>

<h3>7.23 Key Terms</h3>
<ul>
<li><strong>Applied microbiology:</strong> Practical use of microorganisms and their products.</li>
<li><strong>Industrial microbiology:</strong> Use of microorganisms in industrial production.</li>
<li><strong>Food microbiology:</strong> Study of microorganisms in food systems.</li>
<li><strong>Agricultural microbiology:</strong> Study of microorganisms in agricultural environments.</li>
<li><strong>Environmental microbiology:</strong> Study of microorganisms in natural and human-influenced environments.</li>
<li><strong>Fermentation:</strong> Microbial metabolic process used in food and industrial production.</li>
<li><strong>Bioreactor:</strong> Controlled vessel for biological production or treatment.</li>
<li><strong>Biofertilizer:</strong> Product containing beneficial microorganisms that improve plant nutrient acquisition.</li>
<li><strong>Biopesticide:</strong> Biological product used to control pests.</li>
<li><strong>Nitrogen fixation:</strong> Conversion of atmospheric nitrogen into biologically available nitrogen compounds.</li>
<li><strong>Mycorrhiza:</strong> Mutualistic association between fungi and plant roots.</li>
<li><strong>Wastewater treatment:</strong> Processes that improve wastewater quality.</li>
<li><strong>BOD:</strong> Biochemical oxygen demand.</li>
<li><strong>COD:</strong> Chemical oxygen demand.</li>
<li><strong>Bioremediation:</strong> Biological treatment of environmental contamination.</li>
<li><strong>Biostimulation:</strong> Stimulation of existing pollutant-degrading organisms.</li>
<li><strong>Bioaugmentation:</strong> Introduction of selected microorganisms to support biological treatment.</li>
<li><strong>Biosorption:</strong> Passive binding of substances to biological material.</li>
<li><strong>Bioaccumulation:</strong> Biological uptake and accumulation of substances.</li>
<li><strong>Biogas:</strong> Gas produced through biological conversion of organic matter.</li>
<li><strong>One Health:</strong> Integrated approach connecting human, animal and environmental health.</li>
</ul>

<h3>7.24 Chapter Summary</h3>
<p>Applied microbiology uses microorganisms and their products to solve practical problems in medicine, industry, agriculture, food production and environmental management.</p>

<p>Medical microbiology contributes to diagnosis, treatment and prevention of infectious diseases. Industrial microbiology uses selected microorganisms to produce antibiotics, enzymes, organic acids, ethanol and other valuable products. Food microbiology examines fermentation, spoilage, food safety and preservation.</p>

<p>Agricultural microorganisms improve soil fertility through decomposition, nitrogen fixation, nutrient solubilization and mycorrhizal associations. Biofertilizers and biopesticides can support sustainable agriculture.</p>

<p>Environmental microbiology investigates microbial activities in soil, water and other habitats. Microorganisms participate in carbon and nitrogen cycling, wastewater treatment, anaerobic digestion and bioremediation.</p>

<p>Microbiology also supports public health through disease surveillance, outbreak investigation, water-quality monitoring and the One Health approach.</p>

<h3>7.25 Review Questions</h3>
<ol>
<li>Define applied microbiology and explain its major branches.</li>
<li>Differentiate medical microbiology and clinical microbiology.</li>
<li>Explain the importance of microorganisms in industrial production.</li>
<li>Describe the role of <em>Saccharomyces cerevisiae</em> in food and industry.</li>
<li>Explain the importance of industrial fermentation.</li>
<li>Differentiate batch, fed-batch and continuous fermentation.</li>
<li>Describe the main components of a bioreactor.</li>
<li>Explain the beneficial and harmful roles of microorganisms in food.</li>
<li>Differentiate food infection and food intoxication.</li>
<li>Discuss major methods of food preservation.</li>
<li>Define agricultural microbiology and explain its importance.</li>
<li>Explain biological nitrogen fixation.</li>
<li>Differentiate symbiotic and free-living nitrogen fixation.</li>
<li>Describe the role of Rhizobium in leguminous plants.</li>
<li>Explain the major stages of the nitrogen cycle.</li>
<li>What are mycorrhizae, and why are they important?</li>
<li>Define biofertilizers and discuss their advantages and limitations.</li>
<li>Explain the use of microorganisms as biopesticides.</li>
<li>Define environmental microbiology and identify its major habitats.</li>
<li>Explain the roles of soil microorganisms in decomposition.</li>
<li>Describe the importance of microorganisms in aquatic ecosystems.</li>
<li>Differentiate primary, secondary and tertiary wastewater treatment.</li>
<li>Explain the activated sludge process.</li>
<li>Differentiate BOD and COD.</li>
<li>Define bioremediation and explain its major approaches.</li>
<li>Differentiate biostimulation and bioaugmentation.</li>
<li>Explain the stages of anaerobic digestion.</li>
<li>Discuss the importance of microorganisms in public health.</li>
<li>Explain the One Health approach.</li>
<li>Discuss the beneficial and harmful effects of microorganisms in the environment.</li>
</ol>

<h3>7.26 Multiple Choice Questions</h3>
<ol>
<li><p>Applied microbiology is concerned mainly with:</p><p>A. Practical uses of microorganisms<br>B. Study of stars<br>C. Formation of rocks<br>D. Planetary motion</p><p><strong>Answer: A.</strong> Applied microbiology uses microorganisms and their products to solve practical problems.</p></li>

<li><p>Which branch studies microorganisms associated with food production and spoilage?</p><p>A. Food microbiology<br>B. Astronomy<br>C. Geology<br>D. Anatomy</p><p><strong>Answer: A.</strong> Food microbiology investigates microorganisms in food systems.</p></li>

<li><p>Which yeast is widely used in bread production?</p><p>A. Saccharomyces cerevisiae<br>B. Mycobacterium tuberculosis<br>C. Plasmodium falciparum<br>D. Vibrio cholerae</p><p><strong>Answer: A.</strong> This yeast produces carbon dioxide during fermentation, helping dough rise.</p></li>

<li><p>Industrial microbiology commonly uses microorganisms to produce:</p><p>A. Antibiotics and enzymes<br>B. Rocks and minerals only<br>C. Solar radiation<br>D. Atmospheric pressure</p><p><strong>Answer: A.</strong> Microbial industrial processes produce valuable substances such as enzymes and antibiotics.</p></li>

<li><p>A vessel used for controlled biological production is called a:</p><p>A. Bioreactor<br>B. Microscope slide<br>C. Petri dish lid<br>D. Thermometer</p><p><strong>Answer: A.</strong> A bioreactor provides controlled conditions for biological production or treatment.</p></li>

<li><p>In batch fermentation:</p><p>A. A fixed medium is initially supplied<br>B. Fresh medium must continuously enter<br>C. No microorganisms are used<br>D. The product is never collected</p><p><strong>Answer: A.</strong> Batch fermentation starts with a fixed amount of medium.</p></li>

<li><p>Which organism is commonly associated with citric acid production?</p><p>A. Aspergillus niger<br>B. Plasmodium species<br>C. Influenza virus<br>D. Giardia species</p><p><strong>Answer: A.</strong> Selected strains of Aspergillus niger are used for industrial citric acid production.</p></li>

<li><p>Which group is important in yoghurt production?</p><p>A. Lactic acid bacteria<br>B. Bacteriophages only<br>C. Helminths<br>D. Prions</p><p><strong>Answer: A.</strong> Lactic acid bacteria ferment milk sugars and contribute to yoghurt production.</p></li>

<li><p>Food spoilage may be indicated by:</p><p>A. Unpleasant odor and slime formation<br>B. Increased food safety in every case<br>C. Complete absence of microorganisms<br>D. Normal packaging only</p><p><strong>Answer: A.</strong> Unpleasant odor and slime can be signs of microbial spoilage.</p></li>

<li><p>Biological nitrogen fixation converts atmospheric nitrogen into:</p><p>A. Biologically available nitrogen compounds<br>B. Pure oxygen<br>C. Glucose directly<br>D. Carbon dioxide only</p><p><strong>Answer: A.</strong> Nitrogen fixation converts N2 into ammonia or related nitrogen compounds.</p></li>

<li><p>Which enzyme complex is responsible for biological nitrogen fixation?</p><p>A. Nitrogenase<br>B. Amylase<br>C. Lipase<br>D. Catalase</p><p><strong>Answer: A.</strong> Nitrogenase catalyzes the reduction of atmospheric nitrogen.</p></li>

<li><p>Rhizobium commonly forms nitrogen-fixing associations with:</p><p>A. Leguminous plants<br>B. All animals<br>C. Viruses<br>D. Rocks</p><p><strong>Answer: A.</strong> Compatible rhizobia form root nodules in many legumes.</p></li>

<li><p>Which microorganism is an example of a free-living nitrogen fixer?</p><p>A. Azotobacter<br>B. Plasmodium<br>C. Candida albicans<br>D. Influenza virus</p><p><strong>Answer: A.</strong> Azotobacter species can fix nitrogen without a permanent plant symbiosis.</p></li>

<li><p>Mycorrhizae are associations between:</p><p>A. Fungi and plant roots<br>B. Viruses and animals<br>C. Bacteria and rocks<br>D. Algae and insects only</p><p><strong>Answer: A.</strong> Mycorrhizae are mutualistic fungal-root associations.</p></li>

<li><p>Biofertilizers contain:</p><p>A. Beneficial living microorganisms<br>B. Only synthetic plastics<br>C. Harmful pathogens only<br>D. Pure sand</p><p><strong>Answer: A.</strong> Biofertilizers contain beneficial microbes that improve nutrient availability or uptake.</p></li>

<li><p>Bacillus thuringiensis is important because it:</p><p>A. Produces insecticidal proteins<br>B. Causes all human diseases<br>C. Produces methane only<br>D. Fixes phosphorus into oxygen</p><p><strong>Answer: A.</strong> Certain Bt strains produce proteins toxic to susceptible insect larvae.</p></li>

<li><p>Environmental microbiology studies microorganisms in:</p><p>A. Soil, water and other environments<br>B. Only human blood<br>C. Only laboratory glassware<br>D. Only food factories</p><p><strong>Answer: A.</strong> It investigates microbes in natural and human-influenced environments.</p></li>

<li><p>Which organisms are especially important in decomposition of complex organic matter?</p><p>A. Bacteria and fungi<br>B. Viruses only<br>C. Prions only<br>D. All insects only</p><p><strong>Answer: A.</strong> Bacteria and fungi release enzymes that break down organic materials.</p></li>

<li><p>Which process converts organic nitrogen into ammonia or ammonium?</p><p>A. Ammonification<br>B. Denitrification<br>C. Photosynthesis<br>D. Transduction</p><p><strong>Answer: A.</strong> Ammonification releases ammonium from organic nitrogen during decomposition.</p></li>

<li><p>Nitrification generally involves the conversion of ammonium into:</p><p>A. Nitrite and then nitrate<br>B. Methane only<br>C. Glucose<br>D. Oxygen gas only</p><p><strong>Answer: A.</strong> Nitrification is the biological oxidation of ammonium to nitrite and nitrate.</p></li>

<li><p>Denitrification generally converts nitrate or nitrite into:</p><p>A. Gaseous nitrogen forms<br>B. Glucose<br>C. Proteins directly<br>D. Cellulose</p><p><strong>Answer: A.</strong> Denitrification returns nitrogen to the atmosphere through gaseous products.</p></li>

<li><p>Primary wastewater treatment mainly involves:</p><p>A. Physical removal of solids<br>B. Genetic engineering<br>C. Antibiotic production<br>D. Nitrogen fixation only</p><p><strong>Answer: A.</strong> Primary treatment removes settleable solids and other physical materials.</p></li>

<li><p>Secondary wastewater treatment mainly uses:</p><p>A. Biological processes<br>B. Only large sieves<br>C. Freezing alone<br>D. Sunlight without treatment systems</p><p><strong>Answer: A.</strong> Secondary treatment uses microbial activity to remove biodegradable organic matter.</p></li>

<li><p>The activated sludge process commonly uses:</p><p>A. Suspended microbial communities<br>B. Only dry heat<br>C. Pure oxygen without microorganisms<br>D. Antibiotics as the main treatment</p><p><strong>Answer: A.</strong> Microbial flocs suspended in wastewater degrade organic pollutants.</p></li>

<li><p>BOD measures:</p><p>A. Oxygen consumed during biological degradation under specified conditions<br>B. Total amount of soil<br>C. Number of fish species<br>D. Atmospheric nitrogen only</p><p><strong>Answer: A.</strong> BOD measures oxygen consumption associated with microbial degradation of biodegradable material.</p></li>

<li><p>COD estimates:</p><p>A. Oxygen equivalent required for chemical oxidation<br>B. Number of bacteria only<br>C. Amount of sunlight<br>D. Soil texture</p><p><strong>Answer: A.</strong> COD is based on chemical oxidation of substances in a sample.</p></li>

<li><p>Bioremediation is the use of biological systems to:</p><p>A. Remove, degrade or reduce environmental contamination<br>B. Increase all pollutants<br>C. Produce only plastics<br>D. Stop all nutrient cycles</p><p><strong>Answer: A.</strong> Bioremediation uses biological activity to manage contaminants.</p></li>

<li><p>Adding selected microorganisms to a contaminated site is called:</p><p>A. Bioaugmentation<br>B. Pasteurization<br>C. Sterilization<br>D. Nitrification</p><p><strong>Answer: A.</strong> Bioaugmentation introduces selected organisms to support contaminant treatment.</p></li>

<li><p>Improving environmental conditions to stimulate existing pollutant-degrading microorganisms is:</p><p>A. Biostimulation<br>B. Transduction<br>C. Conjugation<br>D. Translation</p><p><strong>Answer: A.</strong> Biostimulation supports the activity of microorganisms already present.</p></li>

<li><p>Methane production during anaerobic digestion is mainly performed by:</p><p>A. Methanogenic archaea<br>B. All fungi<br>C. All viruses<br>D. Human red blood cells</p><p><strong>Answer: A.</strong> Methanogenic archaea produce methane under suitable anaerobic conditions.</p></li>

<li><p>Which approach recognizes the connection between human, animal and environmental health?</p><p>A. One Health<br>B. One Cell<br>C. Pure Culture<br>D. Gram Staining</p><p><strong>Answer: A.</strong> One Health integrates human, animal and environmental health.</p></li>

<li><p>Which microorganism is widely used as an indicator of fecal contamination in drinking water?</p><p>A. Escherichia coli<br>B. Saccharomyces cerevisiae<br>C. Penicillium chrysogenum<br>D. Rhizobium</p><p><strong>Answer: A.</strong> E. coli is widely used as an indicator of fecal contamination.</p></li>

<li><p>Which statement about metals in bioremediation is correct?</p><p>A. Metals can be biodegraded into non-metal elements.<br>B. Microorganisms may change metal mobility or chemical form.<br>C. Metals are always destroyed by fermentation.<br>D. Metals are living microorganisms.</p><p><strong>Answer: B.</strong> Biological processes can transform or bind metals but cannot biodegrade elements themselves.</p></li>

<li><p>Which process is important for the production of biogas?</p><p>A. Anaerobic digestion<br>B. Aerobic photosynthesis only<br>C. Gram staining<br>D. DNA sequencing</p><p><strong>Answer: A.</strong> Anaerobic microbial communities convert organic materials into biogas.</p></li>

<li><p>Which is a major benefit of microorganisms in agriculture?</p><p>A. Nutrient cycling and plant growth promotion<br>B. Destruction of all soil nutrients<br>C. Prevention of all plant growth<br>D. Elimination of all organic matter</p><p><strong>Answer: A.</strong> Soil microorganisms support nutrient cycling and many plant-associated processes.</p></li>

<li><p>Harmful algal blooms may cause:</p><p>A. Toxin production and oxygen depletion<br>B. Complete elimination of all pollution<br>C. Permanent sterilization of water<br>D. No ecological effects</p><p><strong>Answer: A.</strong> Some blooms produce toxins or contribute to oxygen depletion during decomposition.</p></li>
</ol>

<h3>7.27 Examination Tips</h3>
<ul>
<li>Know the major branches of applied microbiology and their applications.</li>
<li>Memorize important industrial microorganisms and their products.</li>
<li>Understand the difference between batch, fed-batch and continuous fermentation.</li>
<li>Learn the roles of Rhizobium, Azotobacter and Azospirillum.</li>
<li>Understand nitrogen fixation, ammonification, nitrification and denitrification.</li>
<li>Remember that mycorrhizae involve fungi and plant roots.</li>
<li>Differentiate biofertilizers and biopesticides.</li>
<li>Know the three main stages of wastewater treatment.</li>
<li>Understand the activated sludge process.</li>
<li>Differentiate BOD and COD.</li>
<li>Distinguish biostimulation from bioaugmentation.</li>
<li>Remember that methanogenic archaea produce methane during anaerobic digestion.</li>
<li>Understand the One Health approach.</li>
<li>Practice explaining beneficial and harmful microbial effects with examples.</li>
</ul>
`
  };

  console.log("FALMEX ACADEMY: Microbiology Chapter 7 loaded successfully.");
})();
