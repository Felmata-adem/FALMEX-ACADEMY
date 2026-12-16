(() => {
  if (typeof notesData === "undefined" || !notesData.ecology) {
    console.error("FALMEX ACADEMY: Ecology course data was not found.");
    return;
  }

  notesData.ecology.chapters[5] = {
    title: "Chapter 6: Ecosystem Structure and Energy Flow",
    content: `
<h2>CHAPTER 6: ECOSYSTEM STRUCTURE AND ENERGY FLOW</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
  <li>Define an ecosystem and explain its major structural components.</li>
  <li>Distinguish producers, consumers, decomposers and detritivores.</li>
  <li>Explain trophic levels, food chains and food webs.</li>
  <li>Describe how energy enters, moves through and leaves ecosystems.</li>
  <li>Apply the laws of thermodynamics to ecological energy transfer.</li>
  <li>Calculate gross primary productivity, net primary productivity and ecological efficiency.</li>
  <li>Compare pyramids of numbers, biomass and energy.</li>
  <li>Explain decomposition, ecosystem stability and ecosystem services.</li>
</ul>

<h3>6.1. Introduction to Ecosystems</h3>
<p><b>Ecosystem:</b> An ecosystem is a functional unit of nature in which living organisms interact with one another and with the non-living environment through the exchange of energy and the cycling of materials.</p>
<p>The term ecosystem was introduced by British ecologist <b>Arthur Tansley in 1935</b>. An ecosystem may be small, such as a pond or a rotting log, or very large, such as a forest, grassland or ocean.</p>

<h4>Examples of ecosystems</h4>
<ul>
  <li><b>Terrestrial:</b> forest, grassland, desert and agricultural fields.</li>
  <li><b>Aquatic:</b> ponds, lakes, rivers, wetlands, seas and oceans.</li>
  <li><b>Artificial:</b> crop farms, aquariums, reservoirs and gardens.</li>
</ul>
<p>An ecosystem is not necessarily a closed or isolated system. Energy and materials can enter and leave it. For example, sunlight and rainfall enter a forest, while heat, water vapour, migrating organisms and flowing materials may leave it.</p>

<h3>6.2. Structure of an Ecosystem</h3>
<p>The structure of an ecosystem refers to the arrangement and composition of its living and non-living components.</p>

<h4>A. Abiotic components</h4>
<p>Abiotic components are the non-living physical and chemical factors of an ecosystem.</p>
<ul>
  <li><b>Climatic factors:</b> sunlight, temperature, rainfall, humidity and wind.</li>
  <li><b>Edaphic factors:</b> soil texture, soil structure, pH, minerals and soil moisture.</li>
  <li><b>Inorganic substances:</b> water, carbon dioxide, oxygen, nitrogen, phosphorus and mineral salts.</li>
  <li><b>Organic substances:</b> carbohydrates, proteins, lipids and humus.</li>
</ul>
<p>Abiotic factors influence organism distribution, growth, reproduction and survival. For example, water availability strongly affects the distribution of plants in deserts.</p>

<h4>B. Biotic components</h4>
<p>Biotic components are all living organisms in an ecosystem. They are commonly grouped according to how they obtain food.</p>

<h4>1. Producers (Autotrophs)</h4>
<p>Producers manufacture organic food from inorganic substances. Most use sunlight through photosynthesis, while some microorganisms use chemical energy through chemosynthesis.</p>
<ul>
  <li>Green plants and grasses.</li>
  <li>Algae and phytoplankton.</li>
  <li>Certain photosynthetic bacteria.</li>
  <li>Chemosynthetic microorganisms in special environments.</li>
</ul>
<p><b>Photosynthesis:</b></p>
<p>6CO<sub>2</sub> + 6H<sub>2</sub>O + light energy → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub></p>
<p>Producers form the energy foundation of most ecosystems because they convert external energy into chemical energy stored in organic matter.</p>

<h4>2. Consumers (Heterotrophs)</h4>
<p>Consumers obtain energy and nutrients by eating other organisms or organic matter.</p>
<ul>
  <li><b>Primary consumers:</b> feed mainly on producers. Examples: grasshoppers, rabbits, cattle and many zooplankton.</li>
  <li><b>Secondary consumers:</b> feed on primary consumers. Examples: frogs that eat insects and small predatory fish.</li>
  <li><b>Tertiary consumers:</b> feed on secondary consumers. Examples: large predatory fish and some snakes.</li>
  <li><b>Top consumers:</b> organisms at the highest trophic position in a particular food chain, such as some eagles and large carnivores.</li>
</ul>
<p>These categories depend on the particular food chain. An organism may occupy different trophic positions when it eats different foods.</p>

<h4>3. Decomposers</h4>
<p>Decomposers, especially bacteria and fungi, chemically break down dead organisms and organic wastes into simpler substances. They release nutrients that can become available to producers again.</p>
<p>Decomposition is essential because it prevents the permanent accumulation of dead organic material and supports nutrient cycling.</p>

<h4>4. Detritivores</h4>
<p>Detritivores ingest dead organic particles called detritus and physically break them into smaller pieces.</p>
<p>Examples include earthworms, millipedes, woodlice and some crabs. Detritivores are different from decomposers: detritivores ingest material, while decomposers externally digest it using enzymes and absorb the resulting substances.</p>

<h3>6.3. Trophic Structure and Trophic Levels</h3>
<p>A <b>trophic level</b> is the feeding position an organism occupies in a food chain or food web.</p>
<ol>
  <li><b>First trophic level:</b> producers.</li>
  <li><b>Second trophic level:</b> primary consumers.</li>
  <li><b>Third trophic level:</b> secondary consumers.</li>
  <li><b>Fourth trophic level:</b> tertiary consumers.</li>
</ol>
<p>Some food chains contain additional trophic levels, but the amount of energy available generally decreases at higher levels.</p>

<h4>Example of trophic levels</h4>
<p>Grass → Grasshopper → Frog → Snake → Eagle</p>
<ul>
  <li>Grass: first trophic level (producer).</li>
  <li>Grasshopper: second trophic level (primary consumer).</li>
  <li>Frog: third trophic level (secondary consumer).</li>
  <li>Snake: fourth trophic level (tertiary consumer).</li>
  <li>Eagle: fifth trophic level (higher-level consumer).</li>
</ul>
<p><b>Important:</b> Trophic level describes feeding position, not simply an organism's size or strength.</p>

<h3>6.4. Food Chains</h3>
<p>A <b>food chain</b> is a linear sequence of organisms through which food, nutrients and energy pass as one organism consumes another.</p>

<h4>A. Grazing food chain</h4>
<p>A grazing food chain begins with living green plants or other photosynthetic producers. Herbivores feed on producers, and carnivores feed on other consumers.</p>
<p><b>Example:</b> Grass → Grasshopper → Lizard → Snake → Hawk.</p>
<p>In aquatic ecosystems, a grazing chain may begin with phytoplankton followed by zooplankton and fish.</p>

<h4>B. Detritus food chain</h4>
<p>A detritus food chain begins with dead organic matter, such as fallen leaves, dead organisms and animal waste. Detritivores and microorganisms use this material, and other organisms may feed on them.</p>
<p><b>Example:</b> Dead leaves → Earthworm → Bird → Hawk.</p>
<p>Detritus food chains are particularly important in forests, soils and many aquatic ecosystems.</p>

<h4>Limitations of food chains</h4>
<ul>
  <li>They show only one feeding pathway.</li>
  <li>Many organisms eat more than one type of food.</li>
  <li>They may not show omnivory or complex feeding relationships.</li>
  <li>They simplify the many connections found in real ecosystems.</li>
</ul>

<h3>6.5. Food Webs</h3>
<p>A <b>food web</b> is a network of interconnected food chains within an ecosystem. It represents the multiple feeding relationships among organisms.</p>
<p>For example, grass may be eaten by rabbits, grasshoppers and mice. Grasshoppers may be eaten by frogs and birds. Snakes may eat mice and frogs, while eagles may feed on snakes, rabbits and birds.</p>

<h4>Importance of food webs</h4>
<ul>
  <li>They provide a more realistic picture of feeding relationships.</li>
  <li>They show that organisms may have several food sources and predators.</li>
  <li>They help explain ecosystem stability and responses to species loss.</li>
  <li>They show how disturbances can affect organisms beyond the directly affected species.</li>
</ul>
<p>Food webs can provide alternative feeding pathways, but this does not mean every food web is automatically stable. Stability depends on species, interaction strengths, environmental conditions and other factors.</p>

<h3>6.6. Energy Flow in Ecosystems</h3>
<p><b>Energy flow</b> is the transfer of energy from one organism or trophic level to another through feeding and other biological processes.</p>
<p>Most ecosystems receive their energy from sunlight. Producers capture a portion of solar energy and store it as chemical energy in organic compounds. Consumers obtain some of this stored energy by feeding, while decomposers obtain energy from dead organic material and wastes.</p>

<h4>Major characteristics of energy flow</h4>
<ul>
  <li>Energy enters most ecosystems mainly as sunlight.</li>
  <li>Producers convert light energy into chemical energy.</li>
  <li>Energy is transferred through feeding relationships.</li>
  <li>Organisms use energy for respiration, movement, growth, reproduction and maintenance.</li>
  <li>Much energy is eventually dissipated as heat.</li>
  <li>Energy flow is one-way, not a cycle.</li>
</ul>

<p><b>Energy flow versus nutrient cycling:</b> Energy moves through an ecosystem and is ultimately dissipated as heat. Chemical nutrients such as carbon, nitrogen and phosphorus are reused through biogeochemical cycles.</p>

<h3>6.7. Laws of Thermodynamics and Ecology</h3>

<h4>First law: Conservation of energy</h4>
<p>Energy cannot be created or destroyed in an isolated system; it can only be transferred or transformed from one form to another.</p>
<p><b>Ecological application:</b> During photosynthesis, plants transform light energy into chemical energy. During respiration, organisms transform chemical energy into forms that support cellular work, with some energy dissipated as heat.</p>

<h4>Second law: Entropy</h4>
<p>Every energy transfer or transformation increases the total entropy of an isolated system. In practical ecological terms, energy transformations are not completely efficient, and some energy becomes dispersed as heat that is less available for biological work.</p>
<p><b>Ecological application:</b> When a herbivore eats a plant, not all the energy stored in the plant becomes new herbivore biomass. Some is used in metabolism, some is lost in waste, and some is dissipated as heat.</p>

<h3>6.8. Primary Productivity</h3>
<p><b>Primary productivity</b> is the rate at which autotrophs produce organic matter in an ecosystem over a given area and time.</p>
<p>It is commonly expressed as energy per unit area per unit time, such as kJ m<sup>-2</sup> year<sup>-1</sup>, or as dry biomass per unit area per unit time, such as g m<sup>-2</sup> year<sup>-1</sup>.</p>

<h4>A. Gross Primary Productivity (GPP)</h4>
<p><b>Gross Primary Productivity</b> is the total rate at which producers capture and store energy through photosynthesis or other autotrophic production processes before subtracting their own respiration.</p>
<p>GPP represents the total primary production, not the amount available to consumers as new plant biomass.</p>

<h4>B. Net Primary Productivity (NPP)</h4>
<p><b>Net Primary Productivity</b> is the rate at which producers accumulate organic matter after subtracting the energy they use in respiration.</p>
<p><b>Formula:</b></p>
<p><b>NPP = GPP − R</b></p>
<p>Where:</p>
<ul>
  <li>NPP = Net Primary Productivity.</li>
  <li>GPP = Gross Primary Productivity.</li>
  <li>R = Autotrophic respiration.</li>
</ul>
<p>NPP is important because it represents the new plant production available for plant growth, herbivores and detritus pathways over the measured period.</p>

<h4>Worked example 1</h4>
<p>A grassland has a GPP of 2,400 kJ m<sup>-2</sup> year<sup>-1</sup>. Producer respiration is 900 kJ m<sup>-2</sup> year<sup>-1</sup>. Calculate NPP.</p>
<p><b>Solution:</b></p>
<p>NPP = GPP − R</p>
<p>NPP = 2,400 − 900</p>
<p><b>NPP = 1,500 kJ m<sup>-2</sup> year<sup>-1</sup></b></p>

<h4>Worked example 2</h4>
<p>If NPP is 800 g m<sup>-2</sup> year<sup>-1</sup> and producer respiration is 300 g m<sup>-2</sup> year<sup>-1</sup> in equivalent production units, calculate GPP.</p>
<p><b>Solution:</b></p>
<p>GPP = NPP + R</p>
<p>GPP = 800 + 300 = <b>1,100 g m<sup>-2</sup> year<sup>-1</sup></b></p>

<h4>Factors affecting primary productivity</h4>
<ul>
  <li>Light intensity and duration.</li>
  <li>Temperature and length of the growing season.</li>
  <li>Water availability.</li>
  <li>Nutrient availability, especially nitrogen and phosphorus.</li>
  <li>Carbon dioxide availability.</li>
  <li>Plant species, leaf area and ecosystem structure.</li>
  <li>Disturbance, pollution and land-use practices.</li>
</ul>

<h3>6.9. Secondary Productivity</h3>
<p><b>Secondary productivity</b> is the rate at which consumers convert assimilated food energy into new organic matter, such as new body tissue, growth and reproduction.</p>
<p>Not all food eaten by an animal is assimilated. Some is not digested and is egested as faeces. Of the assimilated energy, some is used in respiration and other metabolic processes, while the remainder may contribute to new biomass.</p>
<p>A simplified relationship is:</p>
<p><b>Production = Assimilation − Respiration</b></p>
<p>This simplified equation assumes the relevant energy budget is measured consistently and that other minor terms are accounted for in the chosen method.</p>

<h3>6.10. Energy Transfer and the 10% Rule</h3>
<p>Only a fraction of the energy at one trophic level is transferred into new biomass at the next trophic level. The fraction varies among ecosystems, organisms and feeding relationships.</p>
<p>The <b>10% rule</b>, commonly associated with ecological energy transfer, is a teaching approximation suggesting that roughly 10% of energy at one trophic level may be transferred to the next level as production. It is not a universal fixed law.</p>

<h4>Example of energy transfer</h4>
<p>Suppose producers store 10,000 kJ of energy, and an illustrative 10% transfer is assumed at each step.</p>
<ul>
  <li>Producers: 10,000 kJ.</li>
  <li>Primary consumers: 1,000 kJ.</li>
  <li>Secondary consumers: 100 kJ.</li>
  <li>Tertiary consumers: 10 kJ.</li>
</ul>
<p>Each level receives only a fraction of the energy stored at the previous level. The remaining energy is not all simply wasted: it may be used in metabolism, released as heat, remain in uneaten material or enter detritus pathways.</p>

<h4>Ecological efficiency</h4>
<p><b>Ecological efficiency</b> is the percentage of energy or production transferred from one trophic level to the next, depending on the efficiency being measured.</p>
<p><b>Formula:</b></p>
<p>Ecological efficiency (%) = (Production at higher trophic level ÷ Production at lower trophic level) × 100</p>

<h4>Worked example 3</h4>
<p>Producers have a production of 5,000 kJ, while primary consumers produce 500 kJ. Calculate the transfer efficiency.</p>
<p><b>Solution:</b></p>
<p>Efficiency = (500 ÷ 5,000) × 100</p>
<p><b>Efficiency = 10%</b></p>

<h3>6.11. Ecological Pyramids</h3>
<p>An <b>ecological pyramid</b> is a diagram that represents the quantitative relationship among trophic levels in an ecosystem. The three major types are pyramids of numbers, biomass and energy.</p>

<h4>A. Pyramid of numbers</h4>
<p>A pyramid of numbers shows the number of individual organisms at each trophic level per defined area or volume.</p>
<ul>
  <li><b>Upright example:</b> Many grasses support fewer grasshoppers, which support fewer frogs and snakes.</li>
  <li><b>Inverted or irregular example:</b> One large tree may support many insects and parasites.</li>
</ul>
<p><b>Limitation:</b> It counts individuals but does not account for their size. One tree and one insect each count as one individual even though their biomass differs enormously.</p>

<h4>B. Pyramid of biomass</h4>
<p>A pyramid of biomass represents the total dry mass of living organisms at each trophic level per unit area or volume at a particular time.</p>
<ul>
  <li>Terrestrial ecosystems commonly have upright biomass pyramids.</li>
  <li>Some aquatic ecosystems have inverted biomass pyramids because rapidly reproducing phytoplankton may have a small standing biomass while supporting a larger standing biomass of consumers.</li>
</ul>
<p><b>Important distinction:</b> Biomass is the amount of living material present at a particular time. Productivity is the rate at which new material is produced over time.</p>

<h4>C. Pyramid of energy</h4>
<p>A pyramid of energy shows the rate of energy flow or production at successive trophic levels per unit area per unit time.</p>
<p>It is always upright when constructed correctly because usable energy decreases at each successive trophic transfer.</p>
<p><b>Why is it always upright?</b> Organisms use energy for respiration, movement, maintenance and other activities. Energy is also dissipated as heat and may remain in uneaten or undigested material. Therefore, less energy is available as production at higher trophic levels.</p>

<h4>Comparison of ecological pyramids</h4>
<table>
  <tr><th>Type</th><th>What it measures</th><th>Can be inverted?</th></tr>
  <tr><td>Numbers</td><td>Number of individuals</td><td>Yes</td></tr>
  <tr><td>Biomass</td><td>Standing dry mass</td><td>Yes</td></tr>
  <tr><td>Energy</td><td>Energy flow or production per area per time</td><td>No</td></tr>
</table>

<h3>6.12. Decomposition</h3>
<p><b>Decomposition</b> is the biological and physical breakdown of dead organic matter and wastes into simpler substances.</p>
<p>It is carried out by decomposers, detritivores and other organisms, together with physical and chemical processes.</p>

<h4>Main stages of decomposition</h4>
<ol>
  <li><b>Fragmentation:</b> Detritivores break dead organic matter into smaller particles, increasing the surface area available to microorganisms.</li>
  <li><b>Leaching:</b> Water dissolves and carries soluble substances from dead material into the soil or water.</li>
  <li><b>Catabolism:</b> Microbial enzymes break complex organic molecules into simpler compounds.</li>
  <li><b>Humification:</b> Partly decomposed organic matter contributes to the formation of humus, a relatively stable organic fraction of soil.</li>
  <li><b>Mineralization:</b> Microorganisms release inorganic nutrients from organic matter into forms that can be taken up by plants or used by other organisms.</li>
</ol>
<p>These processes may overlap and do not always occur as a perfectly separate sequence.</p>

<h4>Factors affecting decomposition</h4>
<ul>
  <li><b>Temperature:</b> Warm conditions often increase microbial activity, within the organisms' tolerance ranges.</li>
  <li><b>Moisture:</b> Adequate moisture generally supports decomposition, while extreme dryness slows it.</li>
  <li><b>Oxygen:</b> Oxygen availability influences whether aerobic or anaerobic decomposition dominates.</li>
  <li><b>Quality of litter:</b> Material rich in easily decomposed compounds generally breaks down faster than material rich in lignin or other resistant compounds.</li>
  <li><b>Soil organisms:</b> Bacteria, fungi, earthworms and other detritivores influence decomposition rates.</li>
  <li><b>Soil pH and nutrients:</b> These affect microbial communities and their activity.</li>
</ul>

<h4>Importance of decomposition</h4>
<ul>
  <li>Releases nutrients for reuse by producers.</li>
  <li>Contributes to soil organic matter and humus formation.</li>
  <li>Supports soil structure and water retention.</li>
  <li>Maintains nutrient cycling and ecosystem functioning.</li>
  <li>Breaks down dead material and organic wastes.</li>
</ul>

<h3>6.13. Ecosystem Stability, Resistance and Resilience</h3>
<p><b>Ecosystem stability</b> refers broadly to the ability of an ecosystem to maintain or recover important structures and functions under changing conditions.</p>
<ul>
  <li><b>Resistance:</b> The ability of an ecosystem to remain relatively unchanged when disturbed.</li>
  <li><b>Resilience:</b> The ability of an ecosystem to recover after disturbance.</li>
  <li><b>Persistence:</b> The continued existence of a species, population or ecosystem component through time.</li>
</ul>
<p>Stability can depend on biodiversity, food-web structure, environmental conditions, disturbance intensity and the strength of interactions among species. High biodiversity may provide alternative ecological functions, but it does not guarantee stability in every situation.</p>

<h4>Examples of disturbances</h4>
<ul>
  <li>Drought and flooding.</li>
  <li>Wildfire and storms.</li>
  <li>Deforestation and overgrazing.</li>
  <li>Pollution and invasive species.</li>
  <li>Climate change and habitat fragmentation.</li>
</ul>

<h3>6.14. Terrestrial and Aquatic Ecosystem Productivity</h3>
<p>Productivity varies among ecosystems because light, water, temperature and nutrients are not equally available everywhere.</p>

<h4>Terrestrial ecosystems</h4>
<ul>
  <li>Tropical forests often have high productivity because warmth, moisture and long growing seasons support plant growth.</li>
  <li>Temperate forests and grasslands have productivity influenced by seasonal temperature and water availability.</li>
  <li>Deserts generally have low productivity because water is strongly limiting.</li>
  <li>Tundra ecosystems often have low productivity because of cold temperatures and short growing seasons.</li>
</ul>

<h4>Aquatic ecosystems</h4>
<ul>
  <li>Estuaries and some wetlands can be highly productive because nutrients and light may be available in suitable conditions.</li>
  <li>Coral reefs can support high productivity and biodiversity in nutrient-poor surrounding waters through efficient nutrient use and complex biological relationships.</li>
  <li>Open-ocean surface waters may have low productivity per unit area in nutrient-poor regions, despite their enormous total area.</li>
  <li>Upwelling zones can be productive because deep, nutrient-rich water reaches sunlit surface waters.</li>
</ul>

<h3>6.15. Ecosystem Services and Natural Resource Management</h3>
<p><b>Ecosystem services</b> are the benefits people obtain from ecosystems.</p>
<ul>
  <li><b>Provisioning services:</b> food, fresh water, timber, fibres and medicinal resources.</li>
  <li><b>Regulating services:</b> climate regulation, flood control, water purification, pollination and erosion regulation.</li>
  <li><b>Cultural services:</b> recreation, tourism, spiritual value, education and aesthetic benefits.</li>
  <li><b>Supporting processes:</b> primary production, soil formation and nutrient cycling. These processes support many other ecosystem functions and services.</li>
</ul>

<p><b>Natural resource management</b> involves the sustainable use, conservation and restoration of resources such as soil, water, forests, wildlife and biodiversity.</p>
<p>Good ecosystem management can include:</p>
<ul>
  <li>Protecting habitats and biodiversity.</li>
  <li>Preventing soil erosion and land degradation.</li>
  <li>Using water and forests sustainably.</li>
  <li>Restoring degraded ecosystems.</li>
  <li>Reducing pollution and harmful waste disposal.</li>
  <li>Supporting community participation and environmental education.</li>
</ul>

<h3>6.16. Important Formula Summary</h3>
<table>
  <tr><th>Concept</th><th>Formula</th></tr>
  <tr><td>Net primary productivity</td><td>NPP = GPP − R</td></tr>
  <tr><td>Gross primary productivity</td><td>GPP = NPP + R</td></tr>
  <tr><td>Ecological efficiency</td><td>(Higher-level production ÷ Lower-level production) × 100</td></tr>
  <tr><td>Simplified consumer production</td><td>Production = Assimilation − Respiration</td></tr>
</table>
<p><b>Symbols:</b> GPP = Gross Primary Productivity; NPP = Net Primary Productivity; R = producer respiration.</p>
<p><b>Unit reminder:</b> Always check that the quantities being compared use compatible units and the same area and time basis.</p>

<h3>6.17. Key Terms and Definitions</h3>
<ul>
  <li><b>Ecosystem:</b> A functional unit consisting of interacting organisms and their physical environment.</li>
  <li><b>Producer:</b> An autotroph that manufactures organic matter.</li>
  <li><b>Consumer:</b> An organism that obtains food from other organisms or organic matter.</li>
  <li><b>Decomposer:</b> An organism, especially a bacterium or fungus, that chemically breaks down organic material.</li>
  <li><b>Detritivore:</b> An organism that ingests dead organic particles.</li>
  <li><b>Trophic level:</b> The feeding position of an organism in a food chain or web.</li>
  <li><b>Food chain:</b> A linear feeding pathway.</li>
  <li><b>Food web:</b> A network of interconnected food chains.</li>
  <li><b>Energy flow:</b> Transfer of energy through organisms and trophic levels.</li>
  <li><b>Productivity:</b> The rate of production of organic matter or energy storage.</li>
  <li><b>GPP:</b> Total primary production before producer respiration is subtracted.</li>
  <li><b>NPP:</b> Primary production remaining after producer respiration.</li>
  <li><b>Ecological efficiency:</b> The percentage of production transferred between trophic levels.</li>
  <li><b>Biomass:</b> The mass of living biological material in a specified area or volume.</li>
  <li><b>Decomposition:</b> Breakdown of dead organic material and wastes.</li>
  <li><b>Humus:</b> Relatively stable organic matter in soil.</li>
  <li><b>Mineralization:</b> Conversion of organic nutrients into inorganic forms.</li>
  <li><b>Resistance:</b> Ability to withstand disturbance with relatively little change.</li>
  <li><b>Resilience:</b> Ability to recover after disturbance.</li>
</ul>

<h3>6.18. Chapter Review Questions</h3>
<ol>
  <li>Define an ecosystem and explain why it is considered a functional unit of nature.</li>
  <li>Describe the abiotic and biotic components of an ecosystem with examples.</li>
  <li>Differentiate producers, consumers, decomposers and detritivores.</li>
  <li>Explain trophic levels using a suitable terrestrial food chain.</li>
  <li>Compare grazing and detritus food chains.</li>
  <li>What is a food web, and why is it more realistic than a simple food chain?</li>
  <li>Explain why energy flow is one-way while nutrients are recycled.</li>
  <li>State the first and second laws of thermodynamics and explain their ecological importance.</li>
  <li>Define GPP and NPP and explain the relationship between them.</li>
  <li>A plant community has GPP of 3,600 kJ m<sup>-2</sup> year<sup>-1</sup> and respiration of 1,400 kJ m<sup>-2</sup> year<sup>-1</sup>. Calculate NPP.</li>
  <li>Explain secondary productivity and the difference between ingestion and assimilation.</li>
  <li>What is the 10% rule? Why should it be treated as an approximation?</li>
  <li>Calculate ecological efficiency if the production of a consumer level is 240 units and the production of the level below it is 2,000 units.</li>
  <li>Compare pyramids of numbers, biomass and energy.</li>
  <li>Why can a biomass pyramid be inverted in some aquatic ecosystems?</li>
  <li>Describe the major stages of decomposition.</li>
  <li>Explain five factors that affect decomposition rates.</li>
  <li>Differentiate ecosystem resistance and resilience.</li>
  <li>Describe how terrestrial and aquatic productivity may differ.</li>
  <li>Explain the importance of ecosystem services to human wellbeing and natural resource management.</li>
</ol>

<h3>6.19. University-Level Multiple Choice Questions (MCQs)</h3>
<p><b>Choose the single best answer for each question.</b></p>

<ol>
  <li>
    Which statement best defines an ecosystem?
    <ol type="A">
      <li>A group of organisms belonging to one species</li>
      <li>Organisms interacting with one another and their physical environment</li>
      <li>Only the non-living components of a habitat</li>
      <li>A list of all species in a region</li>
    </ol>
    <p><b>Answer: B.</b> An ecosystem includes living communities and non-living environmental components interacting as a functional unit.</p>
  </li>
  <li>
    Which organism is a primary producer?
    <ol type="A">
      <li>Grasshopper</li><li>Green grass</li><li>Frog</li><li>Earthworm</li>
    </ol>
    <p><b>Answer: B.</b> Green grass produces organic matter through photosynthesis.</p>
  </li>
  <li>
    Which organisms are especially important in chemical decomposition?
    <ol type="A">
      <li>Birds and mammals</li><li>Fungi and bacteria</li><li>Large herbivores only</li><li>Green plants only</li>
    </ol>
    <p><b>Answer: B.</b> Fungi and bacteria release enzymes that break down organic material.</p>
  </li>
  <li>
    An organism that ingests dead organic particles is called a:
    <ol type="A">
      <li>Producer</li><li>Detritivore</li><li>Autotroph</li><li>Primary producer</li>
    </ol>
    <p><b>Answer: B.</b> Detritivores ingest detritus, unlike decomposers that chemically break down and absorb organic material.</p>
  </li>
  <li>
    In the chain grass → rabbit → fox, the rabbit occupies which trophic level?
    <ol type="A">
      <li>First</li><li>Second</li><li>Third</li><li>Fourth</li>
    </ol>
    <p><b>Answer: B.</b> Grass is the first level, and the rabbit is a primary consumer at the second level.</p>
  </li>
  <li>
    Which statement about energy flow is correct?
    <ol type="A">
      <li>Energy is recycled indefinitely.</li>
      <li>Energy flows in one direction through trophic pathways.</li>
      <li>Energy is created by consumers.</li>
      <li>All energy is transferred to the next trophic level.</li>
    </ol>
    <p><b>Answer: B.</b> Energy enters, is transferred and is eventually dissipated, largely as heat.</p>
  </li>
  <li>
    Which process converts solar energy into chemical energy in most ecosystems?
    <ol type="A">
      <li>Respiration</li><li>Photosynthesis</li><li>Transpiration</li><li>Decomposition</li>
    </ol>
    <p><b>Answer: B.</b> Photosynthesis stores captured light energy in organic molecules.</p>
  </li>
  <li>
    The first law of thermodynamics states that energy:
    <ol type="A">
      <li>Can be created by plants</li><li>Can be destroyed by respiration</li><li>Can be transformed but not created or destroyed</li><li>Always becomes biomass</li>
    </ol>
    <p><b>Answer: C.</b> Energy is conserved, although it changes form during ecological processes.</p>
  </li>
  <li>
    The second law of thermodynamics helps explain why:
    <ol type="A">
      <li>Every transfer is completely efficient</li><li>Some energy becomes dispersed as heat</li><li>Nutrients cannot be recycled</li><li>Plants do not respire</li>
    </ol>
    <p><b>Answer: B.</b> Energy transformations are not completely efficient, and energy becomes dispersed.</p>
  </li>
  <li>
    Which equation correctly represents net primary productivity?
    <ol type="A">
      <li>NPP = GPP + R</li><li>NPP = GPP − R</li><li>GPP = NPP − R</li><li>NPP = R − GPP</li>
    </ol>
    <p><b>Answer: B.</b> NPP is gross primary productivity minus producer respiration.</p>
  </li>
  <li>
    If GPP is 1,800 units and producer respiration is 600 units, NPP is:
    <ol type="A">
      <li>2,400</li><li>1,200</li><li>600</li><li>3,000</li>
    </ol>
    <p><b>Answer: B.</b> NPP = 1,800 − 600 = 1,200 units.</p>
  </li>
  <li>
    If NPP is 700 units and respiration is 250 units, GPP is:
    <ol type="A">
      <li>450</li><li>700</li><li>950</li><li>1,750</li>
    </ol>
    <p><b>Answer: C.</b> GPP = NPP + R = 700 + 250 = 950 units.</p>
  </li>
  <li>
    The 10% rule is best understood as:
    <ol type="A">
      <li>An exact value for every ecosystem</li><li>A useful approximation of trophic energy transfer</li><li>A law that applies only to plants</li><li>The percentage of species lost each year</li>
    </ol>
    <p><b>Answer: B.</b> Actual transfer efficiency varies with organisms, food quality and ecosystem conditions.</p>
  </li>
  <li>
    Producers store 4,000 energy units and primary consumers produce 400 units. The transfer efficiency is:
    <ol type="A">
      <li>1%</li><li>10%</li><li>40%</li><li>90%</li>
    </ol>
    <p><b>Answer: B.</b> (400 ÷ 4,000) × 100 = 10%.</p>
  </li>
  <li>
    Which ecological pyramid is always upright?
    <ol type="A">
      <li>Numbers</li><li>Biomass</li><li>Energy</li><li>All three can be inverted</li>
    </ol>
    <p><b>Answer: C.</b> Energy available as production decreases at successive trophic transfers.</p>
  </li>
  <li>
    An inverted pyramid of biomass may occur in aquatic ecosystems because:
    <ol type="A">
      <li>Phytoplankton never reproduce</li><li>Phytoplankton have rapid turnover and low standing biomass</li><li>Consumers do not respire</li><li>Energy increases at every trophic level</li>
    </ol>
    <p><b>Answer: B.</b> Rapidly reproducing producers can support consumers despite having a small standing biomass at a given moment.</p>
  </li>
  <li>
    Which stage of decomposition involves soluble substances being washed out by water?
    <ol type="A">
      <li>Leaching</li><li>Photosynthesis</li><li>Pollination</li><li>Predation</li>
    </ol>
    <p><b>Answer: A.</b> Leaching removes soluble substances from dead organic matter.</p>
  </li>
  <li>
    The formation of relatively stable organic matter in soil is associated with:
    <ol type="A">
      <li>Humification</li><li>Immigration</li><li>Transpiration</li><li>Predation</li>
    </ol>
    <p><b>Answer: A.</b> Humification contributes to the formation of humus.</p>
  </li>
  <li>
    The release of inorganic nutrients from organic matter is called:
    <ol type="A">
      <li>Mineralization</li><li>Competition</li><li>Stratification</li><li>Evaporation</li>
    </ol>
    <p><b>Answer: A.</b> Mineralization makes inorganic nutrient forms available for reuse.</p>
  </li>
  <li>
    The ability of an ecosystem to recover after disturbance is:
    <ol type="A">
      <li>Resistance</li><li>Resilience</li><li>Dominance</li><li>Productivity</li>
    </ol>
    <p><b>Answer: B.</b> Resilience refers to recovery following disturbance; resistance refers to remaining relatively unchanged during it.</p>
  </li>
</ol>

<h3>6.20. Final Chapter Summary</h3>
<ul>
  <li>An ecosystem consists of interacting biotic and abiotic components.</li>
  <li>Producers capture energy, consumers transfer it through feeding, and decomposers help recycle nutrients.</li>
  <li>Food chains show linear feeding pathways, while food webs show interconnected pathways.</li>
  <li>Energy flows in one direction and is eventually dissipated as heat; nutrients are recycled.</li>
  <li>GPP is total primary production, while NPP is GPP minus producer respiration.</li>
  <li>Only a fraction of production is transferred to the next trophic level; the 10% rule is an approximation.</li>
  <li>Energy pyramids are upright, whereas pyramids of numbers and biomass may be inverted.</li>
  <li>Decomposition supports nutrient cycling and soil formation.</li>
  <li>Resistance and resilience describe different aspects of ecosystem stability.</li>
  <li>Sustainable ecosystem management protects biodiversity, ecosystem functions and human wellbeing.</li>
</ul>

<p><b>EXAM REMINDER:</b> Be especially confident with the difference between GPP and NPP, the equation NPP = GPP − R, the three ecological pyramids, the 10% rule, and the difference between energy flow and nutrient cycling. These concepts are closely related, but they are not interchangeable.</p>
`
  };

  console.log("FALMEX ACADEMY: Ecology Chapter 6 loaded successfully.");
})();
