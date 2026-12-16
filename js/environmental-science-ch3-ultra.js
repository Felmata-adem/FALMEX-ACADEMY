(() => {
  if (typeof notesData === "undefined" || !notesData.environment) {
    console.error("FALMEX ACADEMY: Environmental Science data not found.");
    return;
  }

  if (!notesData.environment.chapters || notesData.environment.chapters.length < 7) {
    console.error("FALMEX ACADEMY: Seven-chapter course structure is missing.");
    return;
  }

  const chapter3 = {
    title: "Chapter 3: Ecosystems and Ecological Principles",
    content: `
<h2>CHAPTER 3: ECOSYSTEMS AND ECOLOGICAL PRINCIPLES</h2>

<h3>3.1. Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define ecosystem and explain its major characteristics.</li>
<li>Distinguish biotic and abiotic components of ecosystems.</li>
<li>Explain ecosystem structure, organization, and functions.</li>
<li>Describe energy flow through trophic levels.</li>
<li>Differentiate food chains, food webs, and ecological pyramids.</li>
<li>Explain primary productivity and secondary productivity.</li>
<li>Analyze ecological relationships among organisms.</li>
<li>Describe nutrient cycling and ecosystem stability.</li>
<li>Explain ecological succession and its major stages.</li>
<li>Apply ecological principles to ecosystems found in Ethiopia.</li>
</ul>

<h3>3.2. Introduction to Ecosystems</h3>
<p>An <strong>ecosystem</strong> is a functional unit of nature in which a community of living organisms interacts with one another and with the non-living physical and chemical environment through the exchange of energy and the cycling of matter.</p>

<p>The concept of an ecosystem emphasizes that organisms cannot be understood separately from their surroundings. Plants depend on sunlight, water, carbon dioxide, and soil nutrients. Animals depend on plants or other animals for food. Decomposers break down dead organic matter and return nutrients to the environment.</p>

<p>For example, a natural lake ecosystem includes fish, algae, aquatic plants, bacteria, plankton, water, dissolved oxygen, sunlight, sediments, and nutrients. These components interact through feeding, photosynthesis, respiration, decomposition, and nutrient cycling.</p>

<h4>3.2.1. Origin of the ecosystem concept</h4>
<p>The term <strong>ecosystem</strong> was introduced by British ecologist Arthur Tansley in 1935. He emphasized that organisms and their physical environment should be considered together as an integrated system.</p>

<h4>3.2.2. Major characteristics of ecosystems</h4>
<ul>
<li><strong>Structural organization:</strong> Ecosystems contain biological communities and non-living environmental components.</li>
<li><strong>Functional relationships:</strong> Components interact through feeding, competition, decomposition, and other processes.</li>
<li><strong>Energy flow:</strong> Energy enters ecosystems mainly through sunlight and moves through trophic levels.</li>
<li><strong>Nutrient cycling:</strong> Chemical elements move between organisms and the physical environment.</li>
<li><strong>Dynamic nature:</strong> Ecosystems change with seasons, disturbances, succession, and human activities.</li>
<li><strong>Open-system behavior:</strong> Most ecosystems exchange energy and matter with their surroundings.</li>
<li><strong>Biological diversity:</strong> Ecosystems may contain organisms with different ecological roles.</li>
</ul>

<h3>3.3. Structure of an Ecosystem</h3>
<p>Ecosystem structure refers to the composition and arrangement of its living and non-living components. These components are commonly classified into abiotic and biotic factors.</p>

<h4>3.3.1. Abiotic components</h4>
<p>Abiotic components are the non-living physical and chemical conditions and materials of an ecosystem.</p>

<p><strong>A. Physical factors</strong></p>
<ul>
<li><strong>Light:</strong> Supplies energy for photosynthesis and influences plant growth and animal behavior.</li>
<li><strong>Temperature:</strong> Influences metabolism, reproduction, growth, and species distribution.</li>
<li><strong>Water availability:</strong> Determines the ability of organisms to survive and reproduce.</li>
<li><strong>Rainfall:</strong> Influences vegetation patterns, soil moisture, and ecosystem productivity.</li>
<li><strong>Wind:</strong> Influences evaporation, seed dispersal, pollination, and heat exchange.</li>
<li><strong>Topography:</strong> Slope, elevation, and aspect influence drainage, sunlight exposure, and local climate.</li>
</ul>

<p><strong>B. Chemical factors</strong></p>
<ul>
<li><strong>Soil pH:</strong> Influences nutrient availability and microbial activity.</li>
<li><strong>Oxygen:</strong> Supports aerobic respiration in many organisms.</li>
<li><strong>Carbon dioxide:</strong> Used by photosynthetic organisms to produce organic matter.</li>
<li><strong>Nutrients:</strong> Nitrogen, phosphorus, potassium, calcium, and other elements support biological growth.</li>
<li><strong>Salinity:</strong> Affects water balance and the distribution of aquatic and terrestrial organisms.</li>
</ul>

<h4>3.3.2. Biotic components</h4>
<p>Biotic components are living organisms in an ecosystem. They are classified according to their ecological roles.</p>

<p><strong>1. Producers (autotrophs)</strong></p>
<p>Producers manufacture organic matter from inorganic substances. Most terrestrial plants and aquatic algae use sunlight through photosynthesis. Some microorganisms produce organic matter through chemosynthesis.</p>

<p>The simplified photosynthesis equation is:</p>
<p><strong>6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂</strong></p>
<p>This process converts light energy into chemical energy stored in organic molecules.</p>

<p>Examples include grasses, trees, shrubs, algae, and photosynthetic bacteria.</p>

<p><strong>2. Consumers (heterotrophs)</strong></p>
<p>Consumers obtain energy by eating other organisms or organic matter.</p>
<ul>
<li><strong>Primary consumers:</strong> Feed directly on producers. Examples include cattle, goats, zebras, and grasshoppers.</li>
<li><strong>Secondary consumers:</strong> Feed on primary consumers. Examples include frogs that eat insects and some small predatory fish.</li>
<li><strong>Tertiary consumers:</strong> Feed on secondary consumers. Examples include some large predatory birds and carnivorous mammals.</li>
<li><strong>Omnivores:</strong> Feed on both plant and animal materials. Humans and some birds are examples.</li>
<li><strong>Scavengers:</strong> Feed on dead animals. Vultures are an example.</li>
</ul>

<p>These categories are functional descriptions. An organism may occupy different trophic positions depending on its diet and the ecosystem.</p>

<p><strong>3. Decomposers</strong></p>
<p>Decomposers, especially bacteria and fungi, break down dead organisms and organic wastes into simpler substances. This process releases nutrients that can become available to producers.</p>

<p><strong>4. Detritivores</strong></p>
<p>Detritivores consume dead organic matter and break it into smaller particles. Earthworms and some soil insects are examples. Their activities help decomposition and nutrient recycling.</p>

<p><strong>Important distinction:</strong> Decomposers chemically break down organic matter, whereas detritivores ingest and fragment dead organic material. Both contribute to decomposition and nutrient cycling.</p>

<h3>3.4. Functions of Ecosystems</h3>
<p>Ecosystem functions are the biological, chemical, and physical processes through which ecosystems operate and maintain their structure.</p>

<h4>3.4.1. Primary production</h4>
<p>Primary production is the formation of organic matter by autotrophic organisms. It provides the energy-rich materials that support food webs.</p>

<h4>3.4.2. Energy transfer</h4>
<p>Energy moves from producers to consumers and decomposers through feeding relationships. Energy transfer is not completely efficient because organisms use energy for metabolism and release much of it as heat.</p>

<h4>3.4.3. Decomposition</h4>
<p>Decomposition breaks down dead organisms and wastes. It releases nutrients and contributes to soil organic matter formation.</p>

<h4>3.4.4. Nutrient cycling</h4>
<p>Essential elements such as carbon, nitrogen, and phosphorus circulate between living organisms and environmental reservoirs.</p>

<h4>3.4.5. Regulation of environmental conditions</h4>
<p>Ecosystems influence climate, water quality, soil stability, carbon storage, and other environmental processes.</p>

<h3>3.5. Types of Ecosystems</h3>
<p>Ecosystems can be classified in several ways based on their origin, physical environment, and dominant ecological characteristics.</p>

<h4>3.5.1. Natural ecosystems</h4>
<p>Natural ecosystems develop mainly through natural ecological processes, although human influence may still be present.</p>

<p><strong>A. Terrestrial ecosystems</strong></p>
<p>Terrestrial ecosystems occur on land. Their distribution is strongly influenced by climate, soil, topography, and vegetation.</p>
<ul>
<li><strong>Forest ecosystems:</strong> Dominated by trees and characterized by complex vegetation layers and habitats.</li>
<li><strong>Grassland ecosystems:</strong> Dominated by grasses and other herbaceous plants, often supporting grazing animals.</li>
<li><strong>Desert ecosystems:</strong> Characterized by low and irregular precipitation, with organisms adapted to water scarcity.</li>
<li><strong>Shrubland ecosystems:</strong> Dominated by shrubs and small woody plants.</li>
<li><strong>Mountain ecosystems:</strong> Influenced by elevation, slope, temperature, and changing vegetation zones.</li>
</ul>

<p><strong>B. Aquatic ecosystems</strong></p>
<p>Aquatic ecosystems occur in water environments.</p>
<ul>
<li><strong>Freshwater ecosystems:</strong> Rivers, streams, lakes, ponds, and wetlands with relatively low salt concentrations.</li>
<li><strong>Marine ecosystems:</strong> Oceans and seas with relatively high salinity.</li>
<li><strong>Estuarine ecosystems:</strong> Areas where freshwater from rivers mixes with seawater.</li>
</ul>

<h4>3.5.2. Artificial or human-managed ecosystems</h4>
<p>Artificial ecosystems are created or strongly managed by people for particular purposes.</p>
<ul>
<li>Agricultural fields and plantations.</li>
<li>Urban parks and gardens.</li>
<li>Reservoirs and fish ponds.</li>
<li>Managed forests and pasture systems.</li>
<li>Greenhouses and aquaculture systems.</li>
</ul>

<p>Artificial ecosystems may depend on human inputs such as irrigation, fertilizers, pest management, energy, and maintenance.</p>

<h3>3.6. Energy Flow in Ecosystems</h3>
<p><strong>Energy flow</strong> is the transfer of energy through organisms and trophic levels in an ecosystem. It usually begins when producers capture solar energy through photosynthesis.</p>

<p>Unlike nutrients, which are recycled, energy flows through ecosystems in one general direction and is eventually dissipated as heat.</p>

<h4>3.6.1. Trophic levels</h4>
<p>A trophic level is the feeding position an organism occupies in a food chain or food web.</p>

<table>
<tr><th>Trophic level</th><th>Organisms</th><th>Example</th></tr>
<tr><td>First</td><td>Producers</td><td>Grass</td></tr>
<tr><td>Second</td><td>Primary consumers</td><td>Grasshopper</td></tr>
<tr><td>Third</td><td>Secondary consumers</td><td>Frog</td></tr>
<tr><td>Fourth</td><td>Tertiary consumers</td><td>Snake</td></tr>
<tr><td>Higher level</td><td>Top predators</td><td>Large predatory bird</td></tr>
</table>

<p>Example of a simplified feeding sequence:</p>
<p><strong>Grass → Grasshopper → Frog → Snake → Eagle</strong></p>

<p>The arrows indicate the direction of energy transfer: from the organism being eaten to the organism that consumes it.</p>

<h4>3.6.2. The 10% law of energy transfer</h4>
<p>The ecological 10% rule is a simplified generalization stating that, on average, roughly 10% of the energy available at one trophic level may be transferred to the next trophic level. The remaining energy is used in metabolism, lost as heat, or remains in material that is not consumed or assimilated.</p>

<p><strong>Example:</strong> Suppose producers contain 10,000 kJ of energy.</p>

<table>
<tr><th>Trophic level</th><th>Illustrative energy</th></tr>
<tr><td>Producers</td><td>10,000 kJ</td></tr>
<tr><td>Primary consumers</td><td>1,000 kJ</td></tr>
<tr><td>Secondary consumers</td><td>100 kJ</td></tr>
<tr><td>Tertiary consumers</td><td>10 kJ</td></tr>
</table>

<p><strong>Formula:</strong></p>
<p>Energy transferred = Energy at previous level × Transfer efficiency</p>
<p>For a simplified 10% transfer:</p>
<p>Energy transferred = Previous energy × 0.10</p>

<p><strong>Calculation:</strong> If producers store 5,000 kJ, estimated energy transferred to primary consumers is:</p>
<p>5,000 × 0.10 = <strong>500 kJ</strong>.</p>

<p><strong>Important:</strong> Ten percent is not a fixed universal value. Actual transfer efficiency varies among ecosystems, organisms, food types, and trophic levels.</p>

<h4>3.6.3. Why energy decreases at higher trophic levels</h4>
<ul>
<li>Organisms use energy for respiration and metabolism.</li>
<li>Energy is released as heat during biological processes.</li>
<li>Not all organisms or body parts are consumed.</li>
<li>Not all consumed material is digested and assimilated.</li>
<li>Some energy remains in waste materials.</li>
</ul>

<h4>3.6.4. One-way flow of energy</h4>
<p>Energy enters many ecosystems mainly as solar radiation, is converted into chemical energy by producers, and moves through consumers and decomposers. At each transfer, some energy is dissipated as heat.</p>

<p>Therefore, energy is not recycled in the same way as chemical nutrients. Ecosystems require a continuous energy input to maintain biological activity.</p>

<h3>3.7. Food Chains</h3>
<p>A <strong>food chain</strong> is a linear sequence of organisms through which food, matter, and energy are transferred as one organism consumes another.</p>

<h4>3.7.1. Types of food chains</h4>

<p><strong>1. Grazing food chain</strong></p>
<p>Begins with living green plants or other producers and continues through herbivores to carnivores.</p>
<p>Example: Grass → Grasshopper → Frog → Snake.</p>

<p><strong>2. Detritus food chain</strong></p>
<p>Begins with dead organic matter, which is consumed or decomposed by microorganisms and detritivores.</p>
<p>Example: Dead leaves → Earthworm → Bird → Hawk.</p>

<p><strong>3. Parasitic food chain</strong></p>
<p>Involves energy and materials moving from larger host organisms to smaller parasites and sometimes to organisms that live on the parasites.</p>
<p>Example: Tree → Parasitic insect → Parasite of the insect.</p>

<h4>3.7.2. Importance of food chains</h4>
<ul>
<li>Show feeding relationships among organisms.</li>
<li>Explain how energy moves through ecosystems.</li>
<li>Help identify trophic levels.</li>
<li>Illustrate the ecological dependence of organisms.</li>
<li>Help explain the possible effects of removing or adding species.</li>
</ul>

<h3>3.8. Food Webs</h3>
<p>A <strong>food web</strong> is a network of interconnected food chains within an ecosystem. It represents the multiple feeding relationships that occur in real ecological communities.</p>

<p>Most organisms have more than one food source and may be consumed by several predators. Therefore, food webs usually describe ecosystems more accurately than a single food chain.</p>

<h4>3.8.1. Example of a simplified grassland food web</h4>
<ul>
<li>Grass may be eaten by grasshoppers, rabbits, and grazing mammals.</li>
<li>Grasshoppers may be eaten by frogs and birds.</li>
<li>Rabbits may be eaten by foxes and eagles.</li>
<li>Frogs and small birds may be eaten by snakes.</li>
<li>Dead organisms and wastes are broken down by decomposers.</li>
</ul>

<h4>3.8.2. Importance of food webs</h4>
<ul>
<li>Show complex feeding relationships.</li>
<li>Help explain ecosystem stability and species dependence.</li>
<li>Reveal alternative food sources available to consumers.</li>
<li>Help predict indirect effects of species loss or population changes.</li>
<li>Support ecosystem conservation and management.</li>
</ul>

<h4>3.8.3. Food chain versus food web</h4>
<table>
<tr><th>Food chain</th><th>Food web</th></tr>
<tr><td>Linear feeding sequence.</td><td>Network of interconnected feeding sequences.</td></tr>
<tr><td>Shows a simplified pathway.</td><td>Shows multiple feeding pathways.</td></tr>
<tr><td>Usually less complex.</td><td>Usually more complex.</td></tr>
<tr><td>May show one route of energy transfer.</td><td>Shows several routes of energy transfer.</td></tr>
</table>

<h3>3.9. Ecological Pyramids</h3>
<p>An <strong>ecological pyramid</strong> is a graphical representation of the quantitative relationship among trophic levels in an ecosystem.</p>

<p>Ecological pyramids are commonly classified into three types: pyramid of numbers, pyramid of biomass, and pyramid of energy.</p>

<h4>3.9.1. Pyramid of numbers</h4>
<p>A pyramid of numbers represents the number of individual organisms at each trophic level.</p>
<p>Example: Many grasses may support fewer grasshoppers, which support fewer frogs, which support even fewer snakes.</p>
<p><strong>Important:</strong> A pyramid of numbers may be upright, inverted, or irregular. For example, one large tree may support many insects, producing an inverted pattern at the first consumer level.</p>

<h4>3.9.2. Pyramid of biomass</h4>
<p>A pyramid of biomass represents the total dry mass of living organisms at each trophic level at a particular time.</p>
<p>Biomass is often expressed as grams of dry matter per square meter (g/m²) in terrestrial systems or grams per cubic meter in some aquatic studies.</p>
<p>Biomass pyramids are often upright in terrestrial ecosystems, but may be inverted in some aquatic ecosystems because rapidly reproducing phytoplankton can have a lower standing biomass than the zooplankton they support.</p>

<h4>3.9.3. Pyramid of energy</h4>
<p>A pyramid of energy represents the amount of energy transferred or available at each trophic level per unit area per unit time.</p>
<p>It is always upright in a properly constructed energy pyramid because energy decreases with each trophic transfer.</p>

<table>
<tr><th>Pyramid type</th><th>What it measures</th><th>Can it be inverted?</th></tr>
<tr><td>Numbers</td><td>Number of individuals</td><td>Yes</td></tr>
<tr><td>Biomass</td><td>Standing mass of organisms</td><td>Yes</td></tr>
<tr><td>Energy</td><td>Energy transfer per area per time</td><td>No</td></tr>
</table>

<h3>3.10. Ecosystem Productivity</h3>
<p><strong>Productivity</strong> refers to the rate at which biological material or energy is produced in an ecosystem over a given period.</p>

<h4>3.10.1. Primary productivity</h4>
<p>Primary productivity is the rate at which producers form organic matter through photosynthesis or chemosynthesis.</p>

<p><strong>Gross Primary Productivity (GPP):</strong> The total rate at which producers capture energy and fix carbon into organic matter through primary production.</p>

<p><strong>Net Primary Productivity (NPP):</strong> The amount of primary production remaining after producers use some of the captured energy for respiration.</p>

<p><strong>Formula:</strong></p>
<p><strong>NPP = GPP − R</strong></p>
<p>Where:</p>
<ul>
<li>NPP = Net Primary Productivity</li>
<li>GPP = Gross Primary Productivity</li>
<li>R = Producer respiration</li>
</ul>

<p><strong>Calculation example:</strong></p>
<p>If an ecosystem has a GPP of 2,000 g C/m²/year and producer respiration of 800 g C/m²/year:</p>
<p>NPP = 2,000 − 800</p>
<p><strong>NPP = 1,200 g C/m²/year.</strong></p>

<p>NPP represents the organic production available for plant growth, consumers, and other ecosystem processes.</p>

<h4>3.10.2. Secondary productivity</h4>
<p>Secondary productivity is the rate at which heterotrophic organisms, such as animals, produce new biomass from consumed and assimilated organic matter.</p>

<p>It depends on food availability, food quality, digestion, assimilation efficiency, and energy used for metabolism.</p>

<h4>3.10.3. Factors affecting ecosystem productivity</h4>
<ul>
<li>Availability of sunlight.</li>
<li>Temperature and length of the growing season.</li>
<li>Water availability and rainfall.</li>
<li>Soil nutrient availability.</li>
<li>Carbon dioxide concentration.</li>
<li>Vegetation type and species composition.</li>
<li>Disturbances such as fire, drought, and grazing pressure.</li>
</ul>

<h3>3.11. Ecological Relationships Among Organisms</h3>
<p>Organisms interact in different ways. These interactions influence population size, species distribution, community structure, and ecosystem functioning.</p>

<h4>3.11.1. Competition</h4>
<p>Competition occurs when organisms use the same limited resource, such as food, water, light, nutrients, or space.</p>

<p><strong>Intraspecific competition:</strong> Competition among individuals of the same species.</p>
<p>Example: Two trees of the same species competing for sunlight and soil moisture.</p>

<p><strong>Interspecific competition:</strong> Competition between individuals of different species.</p>
<p>Example: Different plant species competing for soil nutrients and light.</p>

<h4>3.11.2. Predation</h4>
<p>Predation is an interaction in which one organism, the predator, captures and consumes another organism, the prey.</p>
<p>Example: A lion hunting a zebra or a bird eating an insect.</p>
<p>Predation can regulate prey populations, influence species behavior, and shape community structure.</p>

<h4>3.11.3. Herbivory</h4>
<p>Herbivory occurs when animals feed on plants or algae. It may influence plant growth, vegetation composition, and nutrient cycling.</p>
<p>Example: Cattle grazing on grassland vegetation.</p>

<h4>3.11.4. Parasitism</h4>
<p>Parasitism is an interaction in which one organism, the parasite, benefits while the host is harmed.</p>
<p>Example: Ticks feeding on the blood of mammals or parasitic worms living inside animal hosts.</p>

<h4>3.11.5. Mutualism</h4>
<p>Mutualism is an interaction in which both participating species benefit.</p>
<p>Example: Bees obtain nectar from flowers while transferring pollen that helps plants reproduce.</p>

<h4>3.11.6. Commensalism</h4>
<p>Commensalism is an interaction in which one species benefits while the other is neither significantly helped nor harmed.</p>
<p>Example: Some birds use trees for nesting without significantly affecting the trees.</p>

<h4>3.11.7. Amensalism</h4>
<p>Amensalism is an interaction in which one species is harmed while the other is not significantly affected.</p>
<p>Example: Some microorganisms release chemicals that inhibit the growth of other microorganisms.</p>

<table>
<tr><th>Interaction</th><th>Species A</th><th>Species B</th><th>Example</th></tr>
<tr><td>Mutualism</td><td>Benefits (+)</td><td>Benefits (+)</td><td>Bee and flowering plant</td></tr>
<tr><td>Commensalism</td><td>Benefits (+)</td><td>Unaffected (0)</td><td>Bird nesting in a tree</td></tr>
<tr><td>Parasitism</td><td>Benefits (+)</td><td>Harmed (−)</td><td>Tick and mammal</td></tr>
<tr><td>Predation</td><td>Benefits (+)</td><td>Harmed (−)</td><td>Lion and zebra</td></tr>
<tr><td>Competition</td><td>Negative (−)</td><td>Negative (−)</td><td>Two species competing for food</td></tr>
<tr><td>Amensalism</td><td>Unaffected (0)</td><td>Harmed (−)</td><td>Chemical inhibition</td></tr>
</table>

<h3>3.12. Ecological Niches and Habitats</h3>
<p>A <strong>habitat</strong> is the physical place or environment where an organism lives.</p>
<p>An <strong>ecological niche</strong> describes the role of a species in its ecosystem, including its resource use, environmental requirements, interactions, and functional position.</p>

<p>For example, a frog's habitat may be a wetland, pond, or stream margin. Its ecological niche includes feeding on insects, serving as prey for other animals, and requiring suitable moisture and breeding conditions.</p>

<h4>3.12.1. Fundamental and realized niches</h4>
<p><strong>Fundamental niche:</strong> The full range of environmental conditions and resources under which a species could potentially survive and reproduce in the absence of limiting biotic interactions.</p>
<p><strong>Realized niche:</strong> The actual range of conditions and resources occupied by a species after interactions such as competition, predation, and other ecological constraints are considered.</p>

<h4>3.12.2. Habitat versus niche</h4>
<table>
<tr><th>Habitat</th><th>Ecological niche</th></tr>
<tr><td>Where an organism lives.</td><td>How an organism functions and uses resources.</td></tr>
<tr><td>Describes its physical living place.</td><td>Describes its ecological role and relationships.</td></tr>
<tr><td>Example: A forest.</td><td>Example: A seed-eating bird that disperses seeds.</td></tr>
</table>

<h3>3.13. Ecological Succession</h3>
<p><strong>Ecological succession</strong> is the gradual change in species composition and community structure of an ecological community over time.</p>

<p>Succession occurs as organisms modify environmental conditions, new species establish, and disturbances alter habitats.</p>

<h4>3.13.1. Primary succession</h4>
<p>Primary succession begins in a place where a community develops on a newly exposed surface with little or no developed soil.</p>
<p>Example: Development of vegetation on newly exposed volcanic rock.</p>

<p>Typical simplified stages:</p>
<ol>
<li>Newly exposed surface.</li>
<li>Colonization by pioneer organisms such as lichens and some microorganisms.</li>
<li>Physical and biological weathering and accumulation of organic matter.</li>
<li>Development of shallow soil and establishment of grasses or small plants.</li>
<li>Development of shrubs and eventually more complex vegetation, depending on climate and conditions.</li>
</ol>

<h4>3.13.2. Secondary succession</h4>
<p>Secondary succession occurs after a disturbance in an area where soil remains and some biological legacies, such as seeds, roots, or microorganisms, may survive.</p>
<p>Examples include vegetation recovery after agricultural abandonment, some fires, or forest clearing.</p>

<h4>3.13.3. Differences between primary and secondary succession</h4>
<table>
<tr><th>Primary succession</th><th>Secondary succession</th></tr>
<tr><td>Begins on a surface with little or no developed soil.</td><td>Begins where soil remains after disturbance.</td></tr>
<tr><td>Often begins with pioneer organisms such as lichens.</td><td>May begin with grasses, herbs, seeds, roots, or surviving organisms.</td></tr>
<tr><td>Usually takes longer to develop.</td><td>Often proceeds faster than primary succession.</td></tr>
<tr><td>Example: Newly exposed volcanic rock.</td><td>Example: Recovery after farmland abandonment.</td></tr>
</table>

<h4>3.13.4. Pioneer species and later communities</h4>
<p>Pioneer species are among the first organisms to colonize a newly available or disturbed habitat. They may tolerate harsh conditions and help modify the environment, making it more suitable for other species.</p>

<p>Later communities may contain more complex vegetation structures and different species interactions. However, succession does not always follow a single predictable pathway or end in one permanent climax community. Disturbance, climate, soil, species availability, and human activities influence its direction.</p>

<h3>3.14. Ecosystem Stability, Resistance, and Resilience</h3>
<p>Ecosystem stability refers broadly to the ability of an ecosystem to maintain important structures and functions over time despite environmental variation and disturbance.</p>

<h4>3.14.1. Resistance</h4>
<p>Resistance is the ability of an ecosystem to withstand a disturbance without undergoing major change.</p>
<p>Example: A vegetation community that experiences a short dry period but changes very little may have relatively high resistance to that disturbance.</p>

<h4>3.14.2. Resilience</h4>
<p>Resilience is the ability of an ecosystem to recover or reorganize after a disturbance while retaining important functions or identity.</p>
<p>Example: Grassland vegetation that regrows after moderate grazing or seasonal drought may demonstrate resilience.</p>

<h4>3.14.3. Factors influencing ecosystem stability</h4>
<ul>
<li>Biodiversity and functional diversity.</li>
<li>Availability of water and nutrients.</li>
<li>Soil condition and vegetation cover.</li>
<li>Strength and frequency of disturbances.</li>
<li>Species interactions and food-web structure.</li>
<li>Connectivity among habitats.</li>
<li>Human management practices.</li>
</ul>

<p><strong>Important distinction:</strong> Resistance describes how much an ecosystem changes during disturbance. Resilience describes its capacity to recover or reorganize after disturbance.</p>

<h3>3.15. Ecosystem Services</h3>
<p><strong>Ecosystem services</strong> are the benefits people obtain from ecosystems. They support human well-being, livelihoods, economic activities, and cultural values.</p>

<h4>3.15.1. Provisioning services</h4>
<p>These are material products obtained from ecosystems.</p>
<ul>
<li>Food, such as crops, fish, fruits, and livestock products.</li>
<li>Freshwater.</li>
<li>Timber, fuelwood, and fibers.</li>
<li>Medicinal resources and other biological materials.</li>
</ul>

<h4>3.15.2. Regulating services</h4>
<p>These are benefits obtained through the regulation of environmental processes.</p>
<ul>
<li>Climate regulation and carbon storage.</li>
<li>Flood regulation.</li>
<li>Water purification.</li>
<li>Erosion control.</li>
<li>Pollination and natural pest regulation.</li>
</ul>

<h4>3.15.3. Cultural services</h4>
<p>These include non-material benefits such as recreation, tourism, spiritual values, cultural identity, education, and aesthetic appreciation.</p>

<h4>3.15.4. Supporting or underlying ecosystem processes</h4>
<p>These include primary production, soil formation, nutrient cycling, and other processes that support the delivery of ecosystem services.</p>

<table>
<tr><th>Service category</th><th>Examples</th></tr>
<tr><td>Provisioning</td><td>Food, freshwater, timber, medicinal plants</td></tr>
<tr><td>Regulating</td><td>Climate regulation, flood control, pollination</td></tr>
<tr><td>Cultural</td><td>Tourism, recreation, spiritual and educational values</td></tr>
<tr><td>Supporting processes</td><td>Soil formation, nutrient cycling, primary production</td></tr>
</table>

<h3>3.16. Threats to Ecosystems</h3>
<p>Ecosystems face natural and human-induced pressures that may alter their structure, functions, and ability to provide services.</p>

<h4>3.16.1. Habitat destruction</h4>
<p>Habitat destruction occurs when natural habitats are removed or converted to other uses. It is a major driver of biodiversity decline.</p>

<h4>3.16.2. Habitat fragmentation</h4>
<p>Fragmentation divides continuous habitats into smaller and more isolated patches. It may restrict movement, reduce gene flow, and increase the vulnerability of small populations.</p>

<h4>3.16.3. Pollution</h4>
<p>Air, water, and soil pollution can harm organisms, disrupt reproduction, alter food webs, and reduce ecosystem functioning.</p>

<h4>3.16.4. Overexploitation</h4>
<p>Overexploitation occurs when organisms or natural resources are harvested at rates that exceed their ability to recover.</p>

<h4>3.16.5. Invasive alien species</h4>
<p>Invasive alien species are non-native organisms that establish and spread in new areas and cause or are likely to cause ecological, economic, or social harm.</p>

<h4>3.16.6. Climate change</h4>
<p>Changes in temperature, rainfall, extreme events, and seasonal patterns can alter species distributions, breeding periods, productivity, and ecosystem composition.</p>

<h4>3.16.7. Unsustainable land use</h4>
<p>Excessive grazing, poorly managed cultivation, inappropriate infrastructure development, and vegetation removal can degrade habitats and ecological processes.</p>

<h3>3.17. Ecosystems in Ethiopia</h3>
<p>Ethiopia contains a wide range of ecosystems because of its varied elevation, climate, rainfall, soils, and geographical features.</p>

<h4>3.17.1. Highland ecosystems</h4>
<p>Ethiopian highland ecosystems include forests, grasslands, agricultural landscapes, and afroalpine habitats. They support biodiversity, livestock production, water regulation, and important watershed functions.</p>

<h4>3.17.2. Dryland and pastoral ecosystems</h4>
<p>Dryland ecosystems occur in areas with limited and variable rainfall. Their vegetation and wildlife are adapted to water scarcity and seasonal conditions. Pastoral communities depend heavily on rangelands and livestock resources.</p>

<h4>3.17.3. Forest ecosystems</h4>
<p>Forests provide habitat, carbon storage, soil protection, water regulation, timber, non-timber products, and cultural benefits.</p>

<h4>3.17.4. Freshwater and wetland ecosystems</h4>
<p>Rivers, lakes, wetlands, and associated habitats support fish, birds, aquatic plants, water supply, agriculture, and local livelihoods.</p>

<h4>3.17.5. Major ecological challenges</h4>
<ul>
<li>Habitat loss and fragmentation.</li>
<li>Deforestation and degradation of vegetation.</li>
<li>Overgrazing in vulnerable rangelands.</li>
<li>Soil erosion and sedimentation.</li>
<li>Water pollution and eutrophication in some aquatic systems.</li>
<li>Climate-related stress and changing rainfall patterns.</li>
<li>Invasive species and pressure on native biodiversity.</li>
</ul>

<h4>3.17.6. Ecosystem conservation approaches</h4>
<ul>
<li>Protected areas and biodiversity conservation.</li>
<li>Community-based natural resource management.</li>
<li>Reforestation and assisted natural regeneration.</li>
<li>Rangeland restoration and improved grazing management.</li>
<li>Watershed management and soil conservation.</li>
<li>Wetland protection and water-quality monitoring.</li>
<li>Environmental education and local participation.</li>
</ul>

<h3>3.18. Ecological Calculations and Important Formulas</h3>

<h4>3.18.1. Energy transfer efficiency</h4>
<p><strong>Formula:</strong></p>
<p>Transfer efficiency (%) = (Energy transferred to next trophic level ÷ Energy at previous trophic level) × 100</p>

<p><strong>Example:</strong> Producers contain 8,000 kJ, and primary consumers receive 800 kJ.</p>
<p>Efficiency = (800 ÷ 8,000) × 100 = <strong>10%</strong>.</p>

<h4>3.18.2. Net primary productivity</h4>
<p><strong>NPP = GPP − R</strong></p>
<p>Example: GPP = 1,500 g C/m²/year and respiration = 600 g C/m²/year.</p>
<p>NPP = 1,500 − 600 = <strong>900 g C/m²/year</strong>.</p>

<h4>3.18.3. Population density</h4>
<p>Population density is the number of individuals per unit area or volume.</p>
<p><strong>Density = Number of individuals ÷ Area</strong></p>
<p>Example: If 200 rabbits live in an area of 10 km²:</p>
<p>Density = 200 ÷ 10 = <strong>20 rabbits/km²</strong>.</p>

<h4>3.18.4. Percentage change in population</h4>
<p><strong>Percentage change = [(Final value − Initial value) ÷ Initial value] × 100</strong></p>
<p>Example: A population increases from 500 to 600 individuals.</p>
<p>Percentage change = [(600 − 500) ÷ 500] × 100 = <strong>20% increase</strong>.</p>

<h3>3.19. Important Scientific Terms</h3>
<table>
<tr><th>Term</th><th>Definition</th></tr>
<tr><td>Ecosystem</td><td>Organisms interacting with one another and their physical environment.</td></tr>
<tr><td>Ecology</td><td>Scientific study of relationships among organisms and their environment.</td></tr>
<tr><td>Producer</td><td>Autotrophic organism that produces organic matter from inorganic substances.</td></tr>
<tr><td>Consumer</td><td>Organism that obtains energy by consuming other organisms or organic matter.</td></tr>
<tr><td>Decomposer</td><td>Organism that chemically breaks down dead organic material.</td></tr>
<tr><td>Trophic level</td><td>Feeding position in a food chain or food web.</td></tr>
<tr><td>Food chain</td><td>Linear sequence of feeding relationships.</td></tr>
<tr><td>Food web</td><td>Network of interconnected food chains.</td></tr>
<tr><td>Biomass</td><td>Mass of biological material in a defined area or volume.</td></tr>
<tr><td>Productivity</td><td>Rate of biological production over time.</td></tr>
<tr><td>GPP</td><td>Total primary production by autotrophs.</td></tr>
<tr><td>NPP</td><td>Primary production remaining after autotrophic respiration.</td></tr>
<tr><td>Predation</td><td>Interaction in which a predator captures and consumes prey.</td></tr>
<tr><td>Mutualism</td><td>Interaction in which both species benefit.</td></tr>
<tr><td>Parasitism</td><td>Interaction in which a parasite benefits while the host is harmed.</td></tr>
<tr><td>Habitat</td><td>Physical place where an organism lives.</td></tr>
<tr><td>Niche</td><td>Ecological role and resource-use pattern of a species.</td></tr>
<tr><td>Succession</td><td>Change in community composition over time.</td></tr>
<tr><td>Resilience</td><td>Capacity to recover or reorganize after disturbance.</td></tr>
<tr><td>Resistance</td><td>Ability to withstand disturbance with limited change.</td></tr>
<tr><td>Ecosystem services</td><td>Benefits people obtain from ecosystems.</td></tr>
</table>

<h3>3.20. Chapter Summary</h3>
<p>An ecosystem is a functional unit consisting of a biological community and its non-living environment. Its structure includes abiotic factors such as light, water, temperature, soil, and nutrients, together with biotic components such as producers, consumers, decomposers, and detritivores.</p>

<p>Ecosystems function through primary production, energy transfer, decomposition, and nutrient cycling. Energy generally flows in one direction through trophic levels, while chemical nutrients are recycled. Food chains show simplified feeding pathways, whereas food webs represent interconnected feeding relationships.</p>

<p>Ecological pyramids represent numbers, biomass, or energy at different trophic levels. Primary productivity is measured through GPP and NPP, with NPP calculated as GPP minus producer respiration. Organisms interact through competition, predation, herbivory, parasitism, mutualism, commensalism, and amensalism.</p>

<p>Ecological succession describes changes in community composition over time. Ecosystems also provide provisioning, regulating, cultural, and supporting benefits. Habitat destruction, fragmentation, pollution, overexploitation, invasive species, and climate change threaten ecosystem structure and functioning. Understanding these principles is essential for conservation and sustainable environmental management.</p>

<h3>3.21. Multiple-Choice Questions</h3>
<p><strong>Choose the single best answer.</strong></p>
<ol>
<li>Who introduced the term ecosystem in 1935?<br>
A. Charles Darwin<br>B. Arthur Tansley<br>C. Gregor Mendel<br>D. Louis Pasteur<br>
<strong>Answer: B.</strong> Arthur Tansley introduced the ecosystem concept in 1935.</li>

<li>An ecosystem consists of:<br>
A. Only plants<br>B. Only animals<br>C. A biological community and its physical environment<br>D. Only soil and water<br>
<strong>Answer: C.</strong> An ecosystem includes interacting living organisms and non-living environmental components.</li>

<li>Which organisms form the first trophic level in a typical grazing food chain?<br>
A. Carnivores<br>B. Producers<br>C. Decomposers<br>D. Parasites<br>
<strong>Answer: B.</strong> Producers capture energy and form organic matter.</li>

<li>Which of the following is an abiotic factor?<br>
A. Fungi<br>B. Grass<br>C. Temperature<br>D. Insects<br>
<strong>Answer: C.</strong> Temperature is a non-living environmental factor.</li>

<li>Which organisms are primarily responsible for chemical decomposition of dead organic matter?<br>
A. Producers<br>B. Fungi and bacteria<br>C. Herbivores only<br>D. Top predators<br>
<strong>Answer: B.</strong> Many fungi and bacteria break down dead organic matter.</li>

<li>Which statement about energy flow is correct?<br>
A. Energy is recycled completely.<br>B. Energy flows through trophic levels and is dissipated as heat.<br>C. Energy moves only from predators to plants.<br>D. Energy is created by consumers.<br>
<strong>Answer: B.</strong> Energy moves through ecosystems and is progressively dissipated as heat.</li>

<li>The simplified 10% rule describes:<br>
A. The proportion of species in a habitat<br>B. Approximate energy transfer between trophic levels<br>C. The rate of rainfall<br>D. The percentage of soil organic matter<br>
<strong>Answer: B.</strong> It is a simplified estimate of trophic energy transfer efficiency.</li>

<li>Which food chain is correctly arranged?<br>
A. Snake → Grass → Frog → Grasshopper<br>B. Grass → Grasshopper → Frog → Snake<br>C. Frog → Grass → Snake → Grasshopper<br>D. Grasshopper → Grass → Snake → Frog<br>
<strong>Answer: B.</strong> Energy moves from producer to herbivore and then to higher consumers.</li>

<li>A food web is:<br>
A. One organism only<br>B. A network of interconnected food chains<br>C. A list of abiotic factors<br>D. A single feeding relationship<br>
<strong>Answer: B.</strong> Food webs show multiple connected feeding relationships.</li>

<li>Which ecological pyramid is always upright?<br>
A. Pyramid of numbers<br>B. Pyramid of biomass<br>C. Pyramid of energy<br>D. None of them<br>
<strong>Answer: C.</strong> Energy decreases at each trophic transfer, so an energy pyramid is upright.</li>

<li>Which productivity measure represents total primary production?<br>
A. NPP<br>B. GPP<br>C. Secondary productivity<br>D. Respiration only<br>
<strong>Answer: B.</strong> Gross primary productivity represents total primary production.</li>

<li>If GPP is 1,200 g C/m²/year and respiration is 400 g C/m²/year, NPP equals:<br>
A. 400<br>B. 800<br>C. 1,200<br>D. 1,600<br>
<strong>Answer: B.</strong> NPP = GPP − R = 1,200 − 400 = 800 g C/m²/year.</li>

<li>Competition between members of the same species is called:<br>
A. Interspecific competition<br>B. Intraspecific competition<br>C. Mutualism<br>D. Commensalism<br>
<strong>Answer: B.</strong> Intraspecific competition occurs within the same species.</li>

<li>Which interaction benefits both participating species?<br>
A. Parasitism<br>B. Competition<br>C. Mutualism<br>D. Amensalism<br>
<strong>Answer: C.</strong> Both species benefit in mutualism.</li>

<li>A tick feeding on a mammal is an example of:<br>
A. Mutualism<br>B. Parasitism<br>C. Commensalism<br>D. Competition<br>
<strong>Answer: B.</strong> The tick benefits while the host is harmed.</li>

<li>The physical place where an organism lives is its:<br>
A. Niche<br>B. Habitat<br>C. Trophic level<br>D. Productivity<br>
<strong>Answer: B.</strong> Habitat describes the organism's living place.</li>

<li>Primary succession commonly begins on:<br>
A. Developed agricultural soil<br>B. Newly exposed rock with little or no soil<br>C. A mature forest with intact soil<br>D. A cultivated field with seeds<br>
<strong>Answer: B.</strong> Primary succession starts on surfaces without developed soil.</li>

<li>Secondary succession is generally faster than primary succession because:<br>
A. It always has more sunlight<br>B. Soil and some biological legacies may remain<br>C. It has no organisms<br>D. It does not involve plants<br>
<strong>Answer: B.</strong> Remaining soil, seeds, roots, and microorganisms can support recovery.</li>

<li>The ability of an ecosystem to recover after disturbance is called:<br>
A. Resistance<br>B. Resilience<br>C. Predation<br>D. Competition<br>
<strong>Answer: B.</strong> Resilience describes recovery or reorganization after disturbance.</li>

<li>Which is an example of a regulating ecosystem service?<br>
A. Timber production<br>B. Climate regulation<br>C. Recreation<br>D. Harvesting fruit<br>
<strong>Answer: B.</strong> Climate regulation is a regulating service.</li>

<li>Which is an example of a provisioning ecosystem service?<br>
A. Flood regulation<br>B. Food production<br>C. Spiritual value<br>D. Climate regulation<br>
<strong>Answer: B.</strong> Food is a material product obtained from ecosystems.</li>

<li>Habitat fragmentation refers to:<br>
A. Increasing habitat connectivity<br>B. Dividing continuous habitat into smaller isolated patches<br>C. Increasing soil fertility<br>D. Improving water quality<br>
<strong>Answer: B.</strong> Fragmentation separates habitats and may isolate populations.</li>

<li>Which is an example of a detritus food chain beginning material?<br>
A. Living green grass only<br>B. Dead leaves<br>C. Sunlight<br>D. Mineral rock<br>
<strong>Answer: B.</strong> Detritus food chains begin with dead organic matter.</li>

<li>Which factor can influence ecosystem productivity?<br>
A. Sunlight<br>B. Water availability<br>C. Nutrient availability<br>D. All of the above<br>
<strong>Answer: D.</strong> Light, water, and nutrients all influence productivity.</li>

<li>Which statement about nutrient cycling is correct?<br>
A. Nutrients are permanently destroyed after use.<br>B. Nutrients move between organisms and environmental reservoirs.<br>C. Nutrients move only through predators.<br>D. Nutrients never enter soil.<br>
<strong>Answer: B.</strong> Nutrient cycling transfers elements through biological and physical reservoirs.</li>
</ol>

<h3>3.22. True or False Questions</h3>
<ol>
<li>An ecosystem includes both biotic and abiotic components. <strong>True.</strong></li>
<li>Energy is recycled in exactly the same way as nutrients. <strong>False.</strong> Energy flows through ecosystems and is dissipated as heat.</li>
<li>Producers are usually found at the first trophic level. <strong>True.</strong></li>
<li>All energy is transferred from one trophic level to the next. <strong>False.</strong> Much energy is used in metabolism or not assimilated.</li>
<li>A food web consists of interconnected food chains. <strong>True.</strong></li>
<li>A pyramid of numbers can sometimes be inverted. <strong>True.</strong></li>
<li>An energy pyramid is normally inverted. <strong>False.</strong> It is always upright when properly constructed.</li>
<li>Net primary productivity equals gross primary productivity minus producer respiration. <strong>True.</strong></li>
<li>Mutualism benefits both participating species. <strong>True.</strong></li>
<li>Parasitism benefits both the parasite and the host. <strong>False.</strong> The parasite benefits while the host is harmed.</li>
<li>Primary succession begins on a surface with little or no developed soil. <strong>True.</strong></li>
<li>Resistance and resilience have exactly the same meaning. <strong>False.</strong> Resistance concerns withstanding change; resilience concerns recovery or reorganization.</li>
<li>Ecosystems provide benefits such as food, water regulation, and recreation. <strong>True.</strong></li>
<li>Habitat fragmentation can isolate populations. <strong>True.</strong></li>
<li>Decomposers contribute to nutrient recycling. <strong>True.</strong></li>
</ol>

<h3>3.23. Short-Answer Questions with Answers</h3>
<ol>
<li><strong>Define ecosystem.</strong><br>
Answer: An ecosystem is a functional unit in which organisms interact with one another and with their non-living environment through energy flow and matter cycling.</li>

<li><strong>List the major components of an ecosystem.</strong><br>
Answer: Abiotic components, producers, consumers, decomposers, and detritivores.</li>

<li><strong>Differentiate food chain and food web.</strong><br>
Answer: A food chain is a linear feeding sequence, while a food web is a network of interconnected food chains.</li>

<li><strong>What is a trophic level?</strong><br>
Answer: It is the feeding position occupied by an organism in a food chain or food web.</li>

<li><strong>State the 10% rule.</strong><br>
Answer: It is a simplified ecological generalization that roughly 10% of energy at one trophic level may be transferred to the next level, although actual efficiency varies.</li>

<li><strong>Differentiate GPP and NPP.</strong><br>
Answer: GPP is total primary production, whereas NPP is the production remaining after producer respiration. NPP = GPP − R.</li>

<li><strong>What is ecological succession?</strong><br>
Answer: It is the gradual change in species composition and community structure over time.</li>

<li><strong>Differentiate primary and secondary succession.</strong><br>
Answer: Primary succession begins where developed soil is absent or very limited; secondary succession occurs after disturbance where soil remains.</li>

<li><strong>What is an ecological niche?</strong><br>
Answer: It describes the ecological role of a species, including resource use, environmental requirements, and interactions.</li>

<li><strong>Explain ecosystem resilience.</strong><br>
Answer: It is the ability of an ecosystem to recover or reorganize after disturbance while retaining important functions or identity.</li>

<li><strong>List four ecosystem services.</strong><br>
Answer: Food production, freshwater supply, climate regulation, and recreation are examples of ecosystem benefits.</li>

<li><strong>Why are decomposers important?</strong><br>
Answer: They break down dead organic matter and wastes, releasing nutrients that can be reused by organisms.</li>
</ol>

<h3>3.24. Essay and Discussion Questions</h3>
<ol>
<li>Explain the structure and major functions of an ecosystem.</li>
<li>Discuss energy flow through trophic levels and explain the ecological 10% rule.</li>
<li>Compare food chains, food webs, and the three types of ecological pyramids.</li>
<li>Explain GPP and NPP and solve numerical problems using the NPP formula.</li>
<li>Discuss major ecological interactions with relevant examples.</li>
<li>Differentiate primary and secondary ecological succession and describe their stages.</li>
<li>Explain ecosystem stability, resistance, and resilience.</li>
<li>Discuss the four major categories of ecosystem services.</li>
<li>Analyze major threats to Ethiopian ecosystems and propose conservation approaches.</li>
</ol>

<h3>3.25. Important Examination Points</h3>
<ul>
<li>Remember the definition of ecosystem and its two broad component groups.</li>
<li>Understand the roles of producers, consumers, decomposers, and detritivores.</li>
<li>Energy flows through trophic levels; nutrients are recycled.</li>
<li>Understand the 10% rule as a generalization, not a fixed universal law.</li>
<li>Food chains are linear; food webs are interconnected networks.</li>
<li>Energy pyramids are always upright.</li>
<li>Memorize NPP = GPP − R.</li>
<li>Know the differences among competition, predation, parasitism, mutualism, and commensalism.</li>
<li>Primary succession begins without developed soil; secondary succession occurs where soil remains.</li>
<li>Distinguish ecosystem resistance from resilience.</li>
<li>Know the provisioning, regulating, cultural, and supporting ecosystem-service categories.</li>
</ul>
`
  };

  notesData.environment.chapters[2] = chapter3;

  console.log("FALMEX ACADEMY: Environmental Science Chapter 3 expanded successfully.");
})();
