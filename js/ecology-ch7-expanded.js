(() => {
  if (typeof notesData === "undefined" || !notesData.ecology) {
    console.error("FALMEX ACADEMY: Ecology course data was not found.");
    return;
  }

  notesData.ecology.chapters[6] = {
    title: "Chapter 7: Biogeochemical Cycles",
    content: `
<h2>CHAPTER 7: BIOGEOCHEMICAL CYCLES</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define biogeochemical cycles and explain their ecological importance.</li>
<li>Identify the major reservoirs and pathways of matter in ecosystems.</li>
<li>Explain the hydrological, carbon, nitrogen, phosphorus and sulfur cycles.</li>
<li>Describe the role of microorganisms in nutrient transformations.</li>
<li>Explain how human activities alter natural biogeochemical cycles.</li>
<li>Discuss nutrient pollution, eutrophication, acid rain and climate change.</li>
<li>Explain the importance of nutrient conservation and sustainable resource management.</li>
</ul>

<h3>7.1. Introduction to Biogeochemical Cycles</h3>
<p><b>Biogeochemical cycles</b> are the natural pathways through which chemical elements and compounds move between living organisms and the non-living environment.</p>
<p>The term has three parts:</p>
<ul>
<li><b>Bio:</b> Living organisms.</li>
<li><b>Geo:</b> Earth, rocks, soil, water and atmosphere.</li>
<li><b>Chemical:</b> Elements and chemical compounds involved in biological and environmental processes.</li>
</ul>
<p>Therefore, biogeochemical cycles describe the circulation and transformation of essential materials between organisms, soil, water, rocks and the atmosphere.</p>

<h4>Why are biogeochemical cycles important?</h4>
<ul>
<li>They recycle essential nutrients needed for life.</li>
<li>They maintain the availability of carbon, nitrogen, phosphorus and other elements.</li>
<li>They support plant growth and primary productivity.</li>
<li>They maintain soil fertility and ecosystem functioning.</li>
<li>They regulate atmospheric composition and climate.</li>
<li>They connect terrestrial, aquatic and atmospheric ecosystems.</li>
</ul>

<h3>7.2. General Components of Biogeochemical Cycles</h3>

<h4>A. Reservoirs or storage pools</h4>
<p>A <b>reservoir</b> is a place where an element is stored for a particular period.</p>
<p>Examples include:</p>
<ul>
<li>Atmosphere: carbon dioxide and atmospheric nitrogen.</li>
<li>Oceans and freshwater: dissolved carbon, nitrogen and phosphorus compounds.</li>
<li>Soil: organic matter and mineral nutrients.</li>
<li>Rocks and sediments: large stores of phosphorus and carbon.</li>
<li>Living organisms: elements incorporated into tissues and biological molecules.</li>
</ul>

<h4>B. Fluxes or transfer processes</h4>
<p>A <b>flux</b> is the movement of an element from one reservoir to another over time.</p>
<p>Examples include photosynthesis, respiration, decomposition, weathering, leaching, evaporation, nitrogen fixation and sedimentation.</p>

<h4>C. Biotic and abiotic components</h4>
<p>Biotic components include plants, animals and microorganisms. Abiotic components include air, water, soil, rocks and minerals. Both are involved in nutrient cycling.</p>

<h3>7.3. Types of Biogeochemical Cycles</h3>

<h4>A. Gaseous cycles</h4>
<p>In gaseous cycles, the atmosphere or oceans form important reservoirs, and materials can circulate relatively rapidly through air, water and living organisms.</p>
<p>Examples include:</p>
<ul>
<li>Carbon cycle.</li>
<li>Nitrogen cycle.</li>
<li>Oxygen cycle.</li>
</ul>

<h4>B. Sedimentary cycles</h4>
<p>In sedimentary cycles, rocks, soil and sediments are major reservoirs. Nutrients may be released slowly through weathering and erosion.</p>
<p><b>Example:</b> Phosphorus cycle.</p>

<h4>Comparison</h4>
<table>
<tr><th>Feature</th><th>Gaseous cycle</th><th>Sedimentary cycle</th></tr>
<tr><td>Major reservoir</td><td>Atmosphere or water</td><td>Rocks and sediments</td></tr>
<tr><td>General movement</td><td>Often relatively rapid</td><td>Often relatively slow</td></tr>
<tr><td>Examples</td><td>Carbon and nitrogen</td><td>Phosphorus</td></tr>
</table>
<p>This is a useful general classification. Real cycles often involve several reservoirs and may include both gaseous and sedimentary processes.</p>

<h3>7.4. The Hydrological or Water Cycle</h3>
<p>The <b>hydrological cycle</b> is the continuous movement of water between the atmosphere, land, oceans and living organisms.</p>
<p>Water changes its physical state between liquid, solid and gas during this cycle.</p>

<h4>Major processes of the water cycle</h4>

<h4>1. Evaporation</h4>
<p>Evaporation is the process by which liquid water changes into water vapour due to energy, mainly from the sun.</p>
<p>It occurs from oceans, lakes, rivers, wetlands and moist soil.</p>

<h4>2. Transpiration</h4>
<p>Transpiration is the loss of water vapour from plants, mainly through stomata in leaves.</p>
<p>Water absorbed by roots moves through plant tissues and eventually evaporates from leaf surfaces.</p>

<h4>3. Evapotranspiration</h4>
<p>Evapotranspiration is the combined loss of water through evaporation from surfaces and transpiration from plants.</p>

<h4>4. Condensation</h4>
<p>Condensation occurs when water vapour cools and changes into tiny liquid water droplets or ice crystals, contributing to cloud formation.</p>

<h4>5. Precipitation</h4>
<p>Precipitation is water released from clouds to the Earth's surface in forms such as rain, snow, sleet or hail.</p>

<h4>6. Infiltration</h4>
<p>Infiltration is the entry of water into the soil from the ground surface.</p>
<p>Infiltrated water can replenish soil moisture and contribute to groundwater recharge.</p>

<h4>7. Percolation</h4>
<p>Percolation is the downward movement of water through soil and porous rock toward deeper layers and groundwater.</p>

<h4>8. Surface runoff</h4>
<p>Surface runoff is water that flows over land into streams, rivers, lakes and oceans instead of infiltrating into the soil.</p>

<h4>9. Groundwater flow</h4>
<p>Groundwater moves through saturated soil and geological formations. It may eventually enter springs, rivers, lakes or oceans.</p>

<h4>10. Storage</h4>
<p>Water is stored in oceans, lakes, rivers, glaciers, ice caps, groundwater, soil and the atmosphere.</p>

<h4>Importance of the water cycle</h4>
<ul>
<li>Maintains freshwater availability.</li>
<li>Supports plant photosynthesis and animal survival.</li>
<li>Regulates temperature and climate.</li>
<li>Transports dissolved nutrients.</li>
<li>Supports groundwater recharge.</li>
<li>Maintains aquatic and terrestrial ecosystems.</li>
</ul>

<h4>Human impacts on the water cycle</h4>
<ul>
<li>Deforestation reduces interception and may alter transpiration.</li>
<li>Urbanization increases impermeable surfaces and often increases runoff.</li>
<li>Groundwater over-extraction lowers groundwater levels.</li>
<li>Dam construction changes river flow and water storage.</li>
<li>Climate change alters precipitation patterns and evaporation.</li>
<li>Pollution reduces the quality of freshwater resources.</li>
</ul>

<h3>7.5. The Carbon Cycle</h3>
<p>The <b>carbon cycle</b> describes the movement of carbon among the atmosphere, oceans, living organisms, soils, rocks and fossil fuel deposits.</p>
<p>Carbon is essential because it forms the structural backbone of carbohydrates, proteins, lipids, nucleic acids and many other organic compounds.</p>

<h4>Major carbon reservoirs</h4>
<ul>
<li>Atmosphere: carbon dioxide (CO2) and methane (CH4).</li>
<li>Oceans: dissolved carbon dioxide, bicarbonate and carbonate ions.</li>
<li>Living organisms: organic carbon in plant and animal tissues.</li>
<li>Soils: organic matter and soil carbon.</li>
<li>Rocks and sediments: carbonate minerals and buried organic carbon.</li>
<li>Fossil fuels: coal, petroleum and natural gas.</li>
</ul>

<h4>Major processes in the carbon cycle</h4>

<h4>1. Photosynthesis</h4>
<p>Green plants, algae and some bacteria absorb carbon dioxide and convert it into organic molecules using energy.</p>
<p><b>Simplified equation:</b></p>
<p>6CO2 + 6H2O + light energy → C6H12O6 + 6O2</p>
<p>This process transfers carbon from inorganic carbon dioxide into organic matter.</p>

<h4>2. Feeding</h4>
<p>Carbon moves through food chains when herbivores eat plants and carnivores eat other animals.</p>

<h4>3. Respiration</h4>
<p>Plants, animals and microorganisms release carbon dioxide during cellular respiration as they break down organic compounds to obtain usable energy.</p>
<p><b>Simplified equation:</b></p>
<p>C6H12O6 + 6O2 → 6CO2 + 6H2O + energy</p>

<h4>4. Decomposition</h4>
<p>Decomposers break down dead organisms and wastes. Carbon is released through microbial respiration, while some remains stored in soil organic matter.</p>

<h4>5. Ocean-atmosphere exchange</h4>
<p>Carbon dioxide moves between the atmosphere and ocean surface through dissolution and release. Ocean chemistry, temperature and circulation influence this exchange.</p>

<h4>6. Sedimentation and burial</h4>
<p>Some carbon becomes buried in sediments and may eventually form carbonate rocks or long-term geological carbon stores.</p>

<h4>7. Combustion</h4>
<p>Burning biomass and fossil fuels releases stored carbon, mainly as carbon dioxide, into the atmosphere.</p>

<h4>8. Volcanic activity and weathering</h4>
<p>Volcanic activity releases geological carbon. Chemical weathering consumes carbon dioxide over long timescales, and dissolved products may eventually be transported to oceans.</p>

<h4>Carbon cycle summary</h4>
<p>Atmospheric CO2 → Photosynthesis → Plant biomass → Feeding → Animal biomass → Respiration and decomposition → CO2.</p>
<p>Some carbon also enters soils, oceans, sediments and geological reservoirs.</p>

<h4>Importance of the carbon cycle</h4>
<ul>
<li>Provides carbon needed to build organic molecules.</li>
<li>Supports photosynthesis and food production.</li>
<li>Regulates atmospheric carbon dioxide.</li>
<li>Contributes to long-term climate regulation.</li>
<li>Connects biological, geological and atmospheric processes.</li>
</ul>

<h4>Human impacts on the carbon cycle</h4>
<ul>
<li>Burning fossil fuels increases atmospheric CO2.</li>
<li>Deforestation reduces carbon storage in vegetation and soils.</li>
<li>Land-use change can release stored soil carbon.</li>
<li>Cement production releases carbon dioxide through chemical reactions and energy use.</li>
<li>Warming can increase carbon release from some soils and alter ocean carbon uptake.</li>
</ul>

<h4>Carbon cycle and climate change</h4>
<p>Carbon dioxide and methane are greenhouse gases. Increasing their atmospheric concentrations strengthens the greenhouse effect and contributes to global warming and climate change.</p>
<p>The greenhouse effect is a natural process that keeps Earth warm enough for life. The problem is the additional warming caused by increased greenhouse gas concentrations from human activities.</p>

<h3>7.6. The Nitrogen Cycle</h3>
<p>The <b>nitrogen cycle</b> describes the movement and transformation of nitrogen among the atmosphere, soil, water and living organisms.</p>
<p>Nitrogen is essential for amino acids, proteins, nucleic acids such as DNA and RNA, and chlorophyll.</p>

<h4>Why is nitrogen important?</h4>
<ul>
<li>It is a major component of proteins.</li>
<li>It is present in DNA and RNA.</li>
<li>It contributes to chlorophyll formation.</li>
<li>It supports plant growth and agricultural productivity.</li>
</ul>

<h4>Atmospheric nitrogen</h4>
<p>Approximately 78% of Earth's atmosphere is nitrogen gas (N2). However, most organisms cannot directly use atmospheric N2 because its triple bond is very strong.</p>
<p>Nitrogen must be converted into biologically available forms through processes such as nitrogen fixation.</p>

<h4>Major stages of the nitrogen cycle</h4>

<h4>1. Nitrogen fixation</h4>
<p>Nitrogen fixation is the conversion of atmospheric nitrogen gas (N2) into ammonia (NH3) or related biologically available forms.</p>
<p>There are three important forms:</p>
<ul>
<li><b>Biological fixation:</b> Certain microorganisms convert atmospheric nitrogen into ammonia.</li>
<li><b>Atmospheric fixation:</b> Lightning can help convert atmospheric nitrogen into nitrogen oxides, which may enter soil through precipitation.</li>
<li><b>Industrial fixation:</b> The Haber-Bosch process converts nitrogen and hydrogen into ammonia for fertilizer production.</li>
</ul>

<h4>Important nitrogen-fixing microorganisms</h4>
<ul>
<li><b>Rhizobium:</b> Symbiotic bacteria associated with root nodules of many legumes.</li>
<li><b>Frankia:</b> Symbiotic nitrogen-fixing bacteria associated with certain non-leguminous plants.</li>
<li><b>Azotobacter:</b> Free-living nitrogen-fixing bacteria in soil.</li>
<li><b>Clostridium:</b> Some anaerobic nitrogen-fixing bacteria.</li>
<li><b>Anabaena and Nostoc:</b> Nitrogen-fixing cyanobacteria.</li>
</ul>

<h4>2. Ammonification (mineralization)</h4>
<p>Ammonification is the conversion of organic nitrogen in dead organisms, animal wastes and other organic materials into ammonia or ammonium ions by decomposer microorganisms.</p>
<p>Organic nitrogen → NH3 / NH4+.</p>
<p>This process returns nitrogen from organic matter to the soil or water environment.</p>

<h4>3. Nitrification</h4>
<p>Nitrification is the aerobic microbial oxidation of ammonium into nitrite and then nitrate.</p>
<p>It commonly involves two steps:</p>
<ol>
<li><b>First step:</b> Ammonium (NH4+) is oxidized to nitrite (NO2-). Organisms such as Nitrosomonas and related ammonia-oxidizing microorganisms can perform this process.</li>
<li><b>Second step:</b> Nitrite (NO2-) is oxidized to nitrate (NO3-). Nitrobacter and related nitrite-oxidizing bacteria can perform this process.</li>
</ol>
<p><b>Simplified sequence:</b></p>
<p>NH4+ → NO2- → NO3-</p>
<p>Nitrate is a form of nitrogen that many plants can absorb through their roots.</p>

<h4>4. Assimilation</h4>
<p>Assimilation is the uptake of inorganic nitrogen by plants and its incorporation into organic compounds such as amino acids and proteins.</p>
<p>Animals obtain nitrogen by feeding on plants or other animals.</p>

<h4>5. Denitrification</h4>
<p>Denitrification is the microbial reduction of nitrate or nitrite into gaseous nitrogen compounds, ultimately returning nitrogen to the atmosphere as N2 under suitable conditions.</p>
<p>It is commonly carried out by facultative anaerobic microorganisms in oxygen-limited environments.</p>
<p>Simplified sequence:</p>
<p>NO3- → NO2- → NO → N2O → N2</p>
<p>Examples of denitrifying bacteria include Pseudomonas and Paracoccus species.</p>

<h4>6. Anammox</h4>
<p>Anammox means anaerobic ammonium oxidation. Certain microorganisms convert ammonium and nitrite into nitrogen gas under oxygen-free conditions.</p>
<p>Simplified reaction:</p>
<p>NH4+ + NO2- → N2 + 2H2O</p>
<p>Anammox is important in some aquatic and engineered wastewater environments.</p>

<h4>Nitrogen cycle summary</h4>
<p>Atmospheric N2 → Nitrogen fixation → NH3 / NH4+ → Nitrification → NO2- → NO3- → Plant assimilation → Organic nitrogen → Ammonification.</p>
<p>Nitrate can also undergo denitrification and return to atmospheric nitrogen.</p>

<h4>Human impacts on the nitrogen cycle</h4>
<ul>
<li>Excessive nitrogen fertilizer application adds large amounts of reactive nitrogen to ecosystems.</li>
<li>Fertilizer runoff and wastewater can cause eutrophication.</li>
<li>Combustion releases nitrogen oxides (NOx) into the atmosphere.</li>
<li>Industrial activities increase reactive nitrogen production.</li>
<li>Some agricultural practices increase nitrous oxide (N2O) emissions.</li>
</ul>

<h3>7.7. The Phosphorus Cycle</h3>
<p>The <b>phosphorus cycle</b> describes the movement of phosphorus through rocks, soil, water, sediments and living organisms.</p>
<p>Phosphorus is essential for ATP, DNA, RNA, phospholipids in cell membranes, bones and teeth.</p>

<h4>Special characteristics of the phosphorus cycle</h4>
<ul>
<li>It is mainly a sedimentary cycle.</li>
<li>It has no major gaseous atmospheric reservoir under normal natural conditions.</li>
<li>Rocks and sediments are major long-term phosphorus stores.</li>
<li>Its natural cycle is generally slower than the nitrogen and carbon cycles.</li>
</ul>

<h4>Major stages of the phosphorus cycle</h4>

<h4>1. Weathering of rocks</h4>
<p>Physical and chemical weathering releases phosphate ions from phosphorus-containing rocks into soil and water.</p>

<h4>2. Plant uptake</h4>
<p>Plants absorb dissolved inorganic phosphate from soil water through their roots.</p>

<h4>3. Movement through food chains</h4>
<p>Animals obtain phosphorus by consuming plants or other animals.</p>

<h4>4. Excretion and decomposition</h4>
<p>Animal wastes and dead organisms are decomposed, returning phosphorus to soil and water.</p>

<h4>5. Runoff and leaching</h4>
<p>Phosphate can be transported from land into rivers, lakes and oceans by erosion, runoff and other water movement.</p>

<h4>6. Sedimentation</h4>
<p>Phosphorus can settle and become incorporated into aquatic sediments. Over geological time, sediments may form rocks.</p>

<h4>7. Geological uplift</h4>
<p>Geological processes can expose phosphorus-containing rocks at the Earth's surface, allowing weathering to begin again.</p>

<h4>Importance of phosphorus</h4>
<ul>
<li>Forms part of ATP, the major cellular energy-transfer molecule.</li>
<li>Is a structural component of DNA and RNA.</li>
<li>Forms part of phospholipid cell membranes.</li>
<li>Contributes to bones and teeth in vertebrates.</li>
<li>Supports root growth, seed formation and plant development.</li>
</ul>

<h4>Human impacts on the phosphorus cycle</h4>
<ul>
<li>Mining phosphate rock for fertilizer production.</li>
<li>Excess fertilizer runoff into rivers and lakes.</li>
<li>Wastewater discharge containing phosphorus.</li>
<li>Soil erosion transporting phosphorus-rich particles.</li>
<li>Detergent and industrial discharges in places where phosphorus-containing products are used.</li>
</ul>

<h4>Phosphorus limitation</h4>
<p>Phosphorus can limit biological productivity, especially in many freshwater ecosystems and in old, highly weathered soils. When phosphorus becomes scarce, plant and algal growth may be restricted.</p>

<h3>7.8. Eutrophication</h3>
<p><b>Eutrophication</b> is the enrichment of water bodies with nutrients, particularly nitrogen and phosphorus, which can stimulate excessive growth of algae and aquatic plants.</p>

<h4>Stages of eutrophication</h4>
<ol>
<li>Excess nutrients enter a lake or other water body.</li>
<li>Algae and aquatic plants grow rapidly under suitable conditions.</li>
<li>Some algal material dies and accumulates.</li>
<li>Decomposers break down the dead organic matter.</li>
<li>Microbial respiration consumes dissolved oxygen.</li>
<li>Oxygen concentrations may become too low for fish and other aquatic organisms.</li>
<li>Fish kills, biodiversity loss and changes in ecosystem structure may occur.</li>
</ol>
<p>Severe oxygen depletion can lead to hypoxia or anoxia.</p>

<h4>Causes</h4>
<ul>
<li>Agricultural fertilizer runoff.</li>
<li>Animal manure and livestock waste.</li>
<li>Untreated or poorly treated sewage.</li>
<li>Some industrial wastewater.</li>
<li>Soil erosion carrying nutrient-rich particles.</li>
</ul>

<h4>Effects</h4>
<ul>
<li>Harmful algal blooms.</li>
<li>Reduced water clarity.</li>
<li>Oxygen depletion.</li>
<li>Fish mortality.</li>
<li>Loss of aquatic biodiversity.</li>
<li>Reduced water quality and recreational value.</li>
</ul>

<h4>Prevention and control</h4>
<ul>
<li>Apply fertilizers according to crop needs and soil tests.</li>
<li>Maintain vegetated buffer strips near waterways.</li>
<li>Improve sewage and wastewater treatment.</li>
<li>Control soil erosion and livestock waste.</li>
<li>Reduce nutrient discharge into lakes and rivers.</li>
</ul>

<h3>7.9. The Sulfur Cycle</h3>
<p>The <b>sulfur cycle</b> describes the movement of sulfur through rocks, soil, water, air and living organisms.</p>
<p>Sulfur is important for certain amino acids, proteins, enzymes and vitamins.</p>

<h4>Major reservoirs</h4>
<ul>
<li>Rocks and minerals.</li>
<li>Ocean water as dissolved sulfate.</li>
<li>Soil organic matter and mineral compounds.</li>
<li>Atmosphere as sulfur dioxide (SO2), hydrogen sulfide (H2S) and other sulfur compounds.</li>
<li>Living organisms as organic sulfur compounds.</li>
</ul>

<h4>Major processes</h4>

<h4>1. Weathering</h4>
<p>Weathering releases sulfur-containing compounds from rocks and minerals into soil and water.</p>

<h4>2. Plant absorption</h4>
<p>Plants absorb sulfur mainly as sulfate ions (SO4 2-) through their roots.</p>

<h4>3. Movement through food chains</h4>
<p>Animals obtain sulfur by eating plants or other animals. Sulfur becomes part of proteins and other organic molecules.</p>

<h4>4. Decomposition</h4>
<p>Decomposers break down sulfur-containing organic matter and return sulfur compounds to soil and water.</p>

<h4>5. Microbial transformations</h4>
<p>Microorganisms can oxidize reduced sulfur compounds or reduce sulfate under suitable environmental conditions.</p>
<ul>
<li><b>Sulfate reduction:</b> Certain anaerobic microorganisms convert sulfate into sulfide or hydrogen sulfide.</li>
<li><b>Sulfur oxidation:</b> Certain microorganisms oxidize hydrogen sulfide or elemental sulfur into more oxidized sulfur compounds, including sulfate.</li>
</ul>

<h4>6. Atmospheric release</h4>
<p>Volcanic activity, sea spray, decomposition and human activities can release sulfur compounds into the atmosphere.</p>

<h4>7. Atmospheric deposition</h4>
<p>Sulfur compounds can return to Earth's surface through wet deposition (rain, snow or fog) and dry deposition (gases and particles).</p>

<h4>Importance of sulfur</h4>
<ul>
<li>Forms part of the amino acids cysteine and methionine.</li>
<li>Contributes to protein structure and enzyme activity.</li>
<li>Participates in microbial metabolism.</li>
<li>Supports plant and animal growth.</li>
</ul>

<h3>7.10. Acid Rain and Sulfur Pollution</h3>
<p><b>Acid deposition</b> refers to acidic substances reaching Earth's surface through rain, snow, fog or dry particles and gases.</p>
<p>Sulfur dioxide (SO2) and nitrogen oxides (NOx) can react in the atmosphere to form sulfuric acid and nitric acid.</p>

<h4>Formation in simplified form</h4>
<p>SO2 → atmospheric oxidation → sulfuric acid (H2SO4).</p>
<p>NOx → atmospheric reactions → nitric acid (HNO3).</p>

<h4>Effects of acid deposition</h4>
<ul>
<li>Acidifies lakes and streams.</li>
<li>Can harm fish, aquatic invertebrates and other organisms.</li>
<li>Leaches important nutrients from soils.</li>
<li>Can mobilize toxic aluminum in some soils and waters.</li>
<li>Damages sensitive vegetation and ecosystems.</li>
<li>Corrodes buildings and monuments, especially those made of carbonate stone.</li>
</ul>

<h4>Control measures</h4>
<ul>
<li>Reduce sulfur dioxide and nitrogen oxide emissions.</li>
<li>Use cleaner energy sources and improve energy efficiency.</li>
<li>Install appropriate emission-control technologies.</li>
<li>Improve industrial and vehicle emission standards.</li>
<li>Monitor sensitive aquatic and terrestrial ecosystems.</li>
</ul>

<h3>7.11. The Oxygen Cycle</h3>
<p>The <b>oxygen cycle</b> describes the movement of oxygen among the atmosphere, living organisms, water and Earth's crust.</p>

<h4>Major processes</h4>
<ul>
<li><b>Photosynthesis:</b> Releases molecular oxygen into the environment.</li>
<li><b>Respiration:</b> Consumes oxygen during aerobic cellular respiration.</li>
<li><b>Decomposition:</b> Aerobic decomposition uses oxygen.</li>
<li><b>Combustion:</b> Burning fuels consumes oxygen.</li>
<li><b>Oxidation:</b> Oxygen reacts with minerals and other substances.</li>
<li><b>Ocean exchange:</b> Oxygen moves between water and the atmosphere.</li>
</ul>

<p><b>Important relationship:</b> Photosynthesis and aerobic respiration are closely connected. Photosynthesis releases oxygen, while aerobic respiration uses oxygen and releases carbon dioxide and water.</p>

<h3>7.12. Comparison of Major Biogeochemical Cycles</h3>
<table>
<tr><th>Cycle</th><th>Main reservoir</th><th>Important biological process</th><th>Major human impact</th></tr>
<tr><td>Water</td><td>Oceans</td><td>Transpiration and biological water use</td><td>Deforestation and groundwater extraction</td></tr>
<tr><td>Carbon</td><td>Rocks, oceans and other reservoirs</td><td>Photosynthesis and respiration</td><td>Fossil fuel combustion</td></tr>
<tr><td>Nitrogen</td><td>Atmosphere</td><td>Fixation, nitrification and denitrification</td><td>Fertilizer use and combustion emissions</td></tr>
<tr><td>Phosphorus</td><td>Rocks and sediments</td><td>Uptake and decomposition</td><td>Mining and fertilizer runoff</td></tr>
<tr><td>Sulfur</td><td>Rocks and oceans</td><td>Microbial oxidation and reduction</td><td>SO2 emissions</td></tr>
<tr><td>Oxygen</td><td>Atmosphere and other reservoirs</td><td>Photosynthesis and respiration</td><td>Combustion and ecosystem change</td></tr>
</table>

<h3>7.13. Human Activities and Disruption of Biogeochemical Cycles</h3>
<p>Human activities can change the rate, direction and balance of natural nutrient cycles.</p>

<h4>Major activities</h4>
<ul>
<li><b>Deforestation:</b> Reduces vegetation cover, changes carbon storage, affects water movement and increases erosion.</li>
<li><b>Agriculture:</b> Fertilizer application changes nitrogen and phosphorus movement.</li>
<li><b>Fossil fuel combustion:</b> Adds carbon dioxide, sulfur dioxide and nitrogen oxides to the atmosphere.</li>
<li><b>Industrialization:</b> Can release greenhouse gases, pollutants and nutrient-rich wastewater.</li>
<li><b>Urbanization:</b> Changes infiltration, runoff and water quality.</li>
<li><b>Mining:</b> Disturbs geological nutrient reservoirs and can increase erosion and pollution.</li>
<li><b>Waste disposal:</b> Improper waste management can introduce nutrients and pollutants into soil and water.</li>
</ul>

<h4>Major environmental consequences</h4>
<ul>
<li>Climate change and global warming.</li>
<li>Eutrophication and oxygen depletion.</li>
<li>Acid deposition.</li>
<li>Soil nutrient imbalance and land degradation.</li>
<li>Water pollution and loss of biodiversity.</li>
<li>Changes in ecosystem productivity and stability.</li>
</ul>

<h3>7.14. Sustainable Management of Nutrient Cycles</h3>
<p>Sustainable management aims to reduce nutrient losses, prevent pollution and maintain ecosystem functioning.</p>
<ul>
<li>Use fertilizers efficiently and avoid unnecessary application.</li>
<li>Practice crop rotation and include suitable legumes in farming systems.</li>
<li>Maintain soil cover and use erosion-control measures.</li>
<li>Protect wetlands, forests and riparian buffer zones.</li>
<li>Treat sewage and industrial wastewater before discharge.</li>
<li>Recycle organic wastes through safe composting.</li>
<li>Protect groundwater and surface-water sources.</li>
<li>Reduce fossil fuel consumption and air pollutant emissions.</li>
<li>Restore degraded ecosystems and monitor environmental quality.</li>
</ul>

<h3>7.15. Important Key Terms</h3>
<ul>
<li><b>Biogeochemical cycle:</b> Movement of chemical elements between living organisms and the non-living environment.</li>
<li><b>Reservoir:</b> A storage location for an element or compound.</li>
<li><b>Flux:</b> Movement of material between reservoirs.</li>
<li><b>Gaseous cycle:</b> A cycle with an important atmospheric or aquatic reservoir.</li>
<li><b>Sedimentary cycle:</b> A cycle in which rocks and sediments are major reservoirs.</li>
<li><b>Evaporation:</b> Conversion of liquid water into water vapour.</li>
<li><b>Transpiration:</b> Water-vapour loss from plants.</li>
<li><b>Condensation:</b> Conversion of water vapour into liquid droplets or ice.</li>
<li><b>Infiltration:</b> Entry of water into soil.</li>
<li><b>Photosynthesis:</b> Conversion of light energy into chemical energy, with carbon dioxide incorporated into organic matter.</li>
<li><b>Carbon sequestration:</b> Capture and storage of carbon in vegetation, soils, oceans or geological reservoirs.</li>
<li><b>Nitrogen fixation:</b> Conversion of atmospheric N2 into ammonia or related biologically available forms.</li>
<li><b>Ammonification:</b> Conversion of organic nitrogen into ammonia or ammonium.</li>
<li><b>Nitrification:</b> Microbial oxidation of ammonium to nitrite and nitrate.</li>
<li><b>Denitrification:</b> Microbial reduction of nitrate or nitrite into gaseous nitrogen compounds.</li>
<li><b>Assimilation:</b> Uptake and incorporation of nutrients into organic matter.</li>
<li><b>Weathering:</b> Physical and chemical breakdown of rocks and minerals.</li>
<li><b>Eutrophication:</b> Nutrient enrichment of water that can stimulate excessive biological growth and oxygen depletion.</li>
<li><b>Acid deposition:</b> Transfer of acidic substances from the atmosphere to Earth's surface.</li>
<li><b>Mineralization:</b> Conversion of organic nutrients into inorganic forms.</li>
</ul>

<h3>7.16. Chapter Review Questions</h3>
<ol>
<li>Define biogeochemical cycles and explain their importance in ecosystems.</li>
<li>Explain the meaning of reservoir and flux with examples.</li>
<li>Differentiate gaseous cycles from sedimentary cycles.</li>
<li>Describe the major processes involved in the hydrological cycle.</li>
<li>Explain the roles of evaporation, transpiration, infiltration and runoff.</li>
<li>Describe the major reservoirs and processes of the carbon cycle.</li>
<li>Explain how photosynthesis and respiration contribute to carbon cycling.</li>
<li>Discuss the effects of fossil fuel combustion and deforestation on the carbon cycle.</li>
<li>Why can most organisms not use atmospheric nitrogen gas directly?</li>
<li>Explain biological nitrogen fixation and identify important nitrogen-fixing microorganisms.</li>
<li>Differentiate ammonification, nitrification, assimilation and denitrification.</li>
<li>What are the roles of Nitrosomonas and Nitrobacter in nitrification?</li>
<li>Explain the importance and major stages of the phosphorus cycle.</li>
<li>Why is the phosphorus cycle classified mainly as a sedimentary cycle?</li>
<li>Define eutrophication and describe its major stages and effects.</li>
<li>Explain the sulfur cycle and the importance of sulfur to organisms.</li>
<li>What is acid deposition, and how can it affect aquatic and terrestrial ecosystems?</li>
<li>Describe the major processes of the oxygen cycle.</li>
<li>Discuss five human activities that disrupt natural biogeochemical cycles.</li>
<li>Suggest practical measures for sustainable nutrient and water management.</li>
</ol>

<h3>7.17. University-Level Multiple Choice Questions (MCQs)</h3>
<p><b>Choose the single best answer.</b></p>
<ol>
<li>
Biogeochemical cycles describe the movement of:
<ol type="A"><li>Only energy</li><li>Chemical elements between living and non-living components</li><li>Only animals</li><li>Only water in rivers</li></ol>
<p><b>Answer: B.</b> These cycles connect biological, geological, chemical and atmospheric processes.</p>
</li>
<li>
Which is a major reservoir in the phosphorus cycle?
<ol type="A"><li>Atmospheric nitrogen</li><li>Rocks and sediments</li><li>Clouds only</li><li>Living animals only</li></ol>
<p><b>Answer: B.</b> Rocks and sediments store large quantities of phosphorus.</p>
</li>
<li>
Which process converts liquid water into water vapour?
<ol type="A"><li>Condensation</li><li>Evaporation</li><li>Precipitation</li><li>Infiltration</li></ol>
<p><b>Answer: B.</b> Evaporation changes liquid water into vapour.</p>
</li>
<li>
The combined loss of water through evaporation and plant transpiration is:
<ol type="A"><li>Percolation</li><li>Evapotranspiration</li><li>Runoff</li><li>Condensation</li></ol>
<p><b>Answer: B.</b> Evapotranspiration includes evaporation and transpiration.</p>
</li>
<li>
Which process transfers carbon dioxide into organic matter?
<ol type="A"><li>Photosynthesis</li><li>Combustion</li><li>Respiration</li><li>Denitrification</li></ol>
<p><b>Answer: A.</b> Photosynthetic organisms fix carbon dioxide into organic compounds.</p>
</li>
<li>
Which activity is a major human source of additional atmospheric carbon dioxide?
<ol type="A"><li>Rock weathering only</li><li>Fossil fuel combustion</li><li>Plant growth</li><li>Nitrogen fixation</li></ol>
<p><b>Answer: B.</b> Burning coal, oil and natural gas releases long-stored carbon.</p>
</li>
<li>
Approximately what percentage of Earth's atmosphere is nitrogen gas?
<ol type="A"><li>21%</li><li>50%</li><li>78%</li><li>95%</li></ol>
<p><b>Answer: C.</b> Atmospheric nitrogen makes up approximately 78% of dry air.</p>
</li>
<li>
Nitrogen fixation converts atmospheric nitrogen mainly into:
<ol type="A"><li>Oxygen</li><li>Ammonia or related available nitrogen forms</li><li>Carbon dioxide</li><li>Phosphate</li></ol>
<p><b>Answer: B.</b> Fixation makes atmospheric nitrogen available for biological use.</p>
</li>
<li>
Which bacterium is commonly associated with nitrogen fixation in legume root nodules?
<ol type="A"><li>Rhizobium</li><li>Nitrobacter</li><li>Paramecium</li><li>Penicillium</li></ol>
<p><b>Answer: A.</b> Rhizobium species form symbiotic associations with many legumes.</p>
</li>
<li>
Ammonification converts:
<ol type="A"><li>Organic nitrogen into ammonia or ammonium</li><li>Nitrate into nitrogen gas</li><li>Oxygen into carbon dioxide</li><li>Phosphate into sulfate</li></ol>
<p><b>Answer: A.</b> Decomposers release ammonia or ammonium from organic nitrogen.</p>
</li>
<li>
Nitrification involves the conversion of:
<ol type="A"><li>Nitrate into atmospheric nitrogen</li><li>Ammonium into nitrite and nitrate</li><li>Carbon dioxide into glucose</li><li>Phosphate into organic sulfur</li></ol>
<p><b>Answer: B.</b> Nitrifying microorganisms oxidize ammonium first to nitrite and then nitrate.</p>
</li>
<li>
Which organisms commonly oxidize nitrite into nitrate?
<ol type="A"><li>Nitrobacter and related organisms</li><li>Rhizobium only</li><li>Earthworms</li><li>Green plants only</li></ol>
<p><b>Answer: A.</b> Nitrite-oxidizing bacteria convert nitrite into nitrate.</p>
</li>
<li>
Denitrification generally returns nitrogen to the atmosphere by converting:
<ol type="A"><li>Nitrate into gaseous nitrogen compounds</li><li>Ammonia into protein directly</li><li>Carbon into glucose</li><li>Phosphate into rock</li></ol>
<p><b>Answer: A.</b> Denitrifying microorganisms reduce nitrate or nitrite into gases such as N2.</p>
</li>
<li>
Which nitrogen-cycle process is most closely associated with plant uptake of nitrate and incorporation into proteins?
<ol type="A"><li>Assimilation</li><li>Combustion</li><li>Condensation</li><li>Weathering</li></ol>
<p><b>Answer: A.</b> Assimilation incorporates absorbed inorganic nitrogen into organic molecules.</p>
</li>
<li>
Which cycle generally lacks a major gaseous atmospheric reservoir?
<ol type="A"><li>Carbon</li><li>Nitrogen</li><li>Phosphorus</li><li>Water</li></ol>
<p><b>Answer: C.</b> The phosphorus cycle is primarily sedimentary.</p>
</li>
<li>
The major long-term natural reservoir of phosphorus is:
<ol type="A"><li>Atmospheric oxygen</li><li>Phosphate-containing rocks and sediments</li><li>Cloud water</li><li>Animal blood</li></ol>
<p><b>Answer: B.</b> Phosphorus is stored mainly in geological materials.</p>
</li>
<li>
Excessive nutrient enrichment of lakes can cause:
<ol type="A"><li>Eutrophication</li><li>Condensation</li><li>Nitrogen fixation only</li><li>Weathering only</li></ol>
<p><b>Answer: A.</b> Excess nitrogen and phosphorus can stimulate excessive algal growth.</p>
</li>
<li>
A major cause of oxygen depletion during severe eutrophication is:
<ol type="A"><li>Respiration by decomposers</li><li>Photosynthesis by all plants</li><li>Rock formation</li><li>Groundwater recharge</li></ol>
<p><b>Answer: A.</b> Microorganisms consume dissolved oxygen while decomposing organic matter.</p>
</li>
<li>
Acid deposition is strongly associated with atmospheric emissions of:
<ol type="A"><li>SO2 and NOx</li><li>Only oxygen</li><li>Only nitrogen gas</li><li>Only water vapour</li></ol>
<p><b>Answer: A.</b> Sulfur dioxide and nitrogen oxides can form sulfuric and nitric acids in the atmosphere.</p>
</li>
<li>
Which pair of processes is most directly connected in the oxygen cycle?
<ol type="A"><li>Photosynthesis and aerobic respiration</li><li>Weathering and sedimentation only</li><li>Infiltration and runoff only</li><li>Fixation and nitrification only</li></ol>
<p><b>Answer: A.</b> Photosynthesis releases oxygen, while aerobic respiration consumes it.</p>
</li>
</ol>

<h3>7.18. Final Chapter Summary</h3>
<ul>
<li>Biogeochemical cycles recycle essential elements between organisms and the physical environment.</li>
<li>Reservoirs store elements, while fluxes transfer them between reservoirs.</li>
<li>The water cycle involves evaporation, transpiration, condensation, precipitation, infiltration and runoff.</li>
<li>The carbon cycle involves photosynthesis, feeding, respiration, decomposition, ocean exchange and geological storage.</li>
<li>The nitrogen cycle includes fixation, ammonification, nitrification, assimilation and denitrification.</li>
<li>The phosphorus cycle is mainly sedimentary, with rocks and sediments as major reservoirs.</li>
<li>The sulfur cycle involves weathering, biological uptake, decomposition and microbial transformations.</li>
<li>The oxygen cycle is strongly connected to photosynthesis and respiration.</li>
<li>Excess nitrogen and phosphorus can cause eutrophication.</li>
<li>Sulfur dioxide and nitrogen oxides contribute to acid deposition.</li>
<li>Human activities can disrupt natural cycles and damage ecosystem functioning.</li>
<li>Sustainable management reduces pollution, nutrient loss and environmental degradation.</li>
</ul>

<p><b>EXAM REMINDER:</b> Master the sequence of nitrogen-cycle processes: fixation, ammonification, nitrification, assimilation and denitrification. Also remember that phosphorus has no major gaseous reservoir, and distinguish eutrophication from acid deposition.</p>
`
  };

  console.log("FALMEX ACADEMY: Ecology Chapter 7 loaded successfully.");
})();
