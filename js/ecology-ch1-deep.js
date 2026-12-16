
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data not found. Load notes-data.js first.");
    return;
  }

  const content = `
<h2>CHAPTER 1: INTRODUCTION TO ECOLOGY</h2>

<h3>1.1. Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define ecology and explain its origin, meaning and scientific nature.</li>
<li>Describe the historical development of ecological science.</li>
<li>Explain the scope, branches and major divisions of ecology.</li>
<li>Differentiate the levels of ecological organization.</li>
<li>Explain the relationship between organisms and their environment.</li>
<li>Distinguish habitat, ecological niche and ecosystem.</li>
<li>Describe the importance of ecology in natural resource management.</li>
<li>Apply ecological concepts to environmental problems and conservation.</li>
</ul>

<h3>1.2. Meaning and Definition of Ecology</h3>
<p>Ecology is the scientific study of the relationships and interactions among organisms and between organisms and their physical, chemical and biological environments. It investigates how organisms survive, grow, reproduce, distribute themselves and interact within natural systems.</p>

<p>Ecology is not simply the study of plants, animals or the environment separately. Its central concern is the relationships connecting living organisms with one another and with the conditions surrounding them.</p>

<p>For example, the growth of a grass species in a rangeland depends on rainfall, temperature, soil nutrients, sunlight, grazing pressure, competition with other plants and interactions with microorganisms. Ecology studies these connected influences rather than examining each factor in isolation.</p>

<h4>Origin of the Term Ecology</h4>
<p>The word ecology originates from two Greek words:</p>
<ul>
<li><b>Oikos:</b> Home, household or place of living.</li>
<li><b>Logos:</b> Study, knowledge or science.</li>
</ul>
<p>Therefore, ecology literally means the study of the household of nature or the study of organisms in their natural homes.</p>

<p>The German biologist <b>Ernst Haeckel</b> introduced the term ecology in 1866. He used it to describe the study of relationships between organisms and their surrounding environment.</p>

<h4>Important Characteristics of Ecology</h4>
<ol>
<li><b>Scientific discipline:</b> Ecology uses observation, measurement, experimentation, hypothesis testing and scientific evidence.</li>
<li><b>Relational science:</b> It examines interactions among organisms and environmental factors.</li>
<li><b>Multidisciplinary:</b> It combines knowledge from biology, chemistry, physics, geology, geography, mathematics and statistics.</li>
<li><b>Dynamic:</b> Ecological systems change over time because of natural processes and human activities.</li>
<li><b>Hierarchical:</b> It investigates organization from individual organisms to the entire biosphere.</li>
<li><b>Applied science:</b> Ecological knowledge supports agriculture, forestry, conservation, environmental management and sustainable development.</li>
</ol>

<h3>1.3. Historical Development of Ecology</h3>
<p>Ecological thinking existed long before ecology became an independent scientific discipline. Early naturalists observed relationships between organisms, climate, water, soil and food resources. Over time, these observations developed into systematic scientific investigation.</p>

<h4>Early Ecological Ideas</h4>
<p>Ancient Greek philosophers and naturalists described organisms and their natural surroundings. Their explanations were often descriptive, but they helped establish the idea that living things are influenced by environmental conditions.</p>

<h4>Important Scientists and Their Contributions</h4>
<table>
<tr><th>Scientist</th><th>Contribution</th><th>Ecological significance</th></tr>
<tr><td>Aristotle</td><td>Early observations of animals and their natural history.</td><td>Contributed to early understanding of organisms and their environments.</td></tr>
<tr><td>Alexander von Humboldt</td><td>Studied geographical patterns of vegetation and climate.</td><td>Helped develop plant geography and ecological distribution studies.</td></tr>
<tr><td>Charles Darwin</td><td>Developed the theory of evolution by natural selection.</td><td>Explained adaptation, competition and relationships among organisms.</td></tr>
<tr><td>Ernst Haeckel</td><td>Introduced the term ecology in 1866.</td><td>Established a name for the scientific study of organism-environment relationships.</td></tr>
<tr><td>Arthur Tansley</td><td>Introduced the ecosystem concept in 1935.</td><td>Emphasized interactions between communities and their physical environment.</td></tr>
<tr><td>Charles Elton</td><td>Developed important ideas in animal ecology and food chains.</td><td>Contributed to food-web and community ecology.</td></tr>
<tr><td>Raymond Lindeman</td><td>Published the trophic-dynamic concept in 1942.</td><td>Explained energy transfer through trophic levels.</td></tr>
<tr><td>Eugene Odum</td><td>Advanced ecosystem ecology.</td><td>Helped establish ecosystem functioning as a central area of ecological study.</td></tr>
</table>

<h4>Charles Darwin and Ecological Thought</h4>
<p>Darwin's theory of evolution by natural selection explains how inherited characteristics that improve survival and reproduction can become more common in populations over generations.</p>
<p>His ideas are important in ecology because organisms face environmental pressures such as competition, predation, disease, temperature variation and limited food resources.</p>

<h4>Arthur Tansley and the Ecosystem Concept</h4>
<p>In 1935, Arthur Tansley introduced the term ecosystem. The concept emphasizes that a biological community cannot be fully understood without considering the physical environment with which it interacts.</p>
<p>For example, a forest ecosystem includes trees, shrubs, animals, fungi, bacteria, soil, water, air, sunlight and the processes connecting these components.</p>

<h4>Raymond Lindeman and Energy Flow</h4>
<p>Lindeman's trophic-dynamic concept emphasized the transfer and transformation of energy through feeding relationships. It helped explain why energy availability generally decreases at higher trophic levels.</p>

<h3>1.4. Scope of Ecology</h3>
<p>The scope of ecology is broad because ecological relationships occur at many spatial and organizational scales.</p>

<h4>A. Organismal Ecology</h4>
<p>Organismal ecology studies how individual organisms respond to environmental conditions. It examines adaptations, physiological responses, behaviour and survival strategies.</p>
<p><b>Example:</b> Studying how a drought-resistant plant reduces water loss through small leaves, thick cuticles or stomatal regulation.</p>

<h4>B. Population Ecology</h4>
<p>Population ecology studies groups of individuals belonging to the same species in a defined area. It examines population size, density, distribution, age structure, reproduction, mortality, migration and growth.</p>
<p><b>Example:</b> Monitoring changes in the population of an antelope species in a protected area.</p>

<h4>C. Community Ecology</h4>
<p>Community ecology investigates interactions among populations of different species living in the same area. It includes competition, predation, mutualism, parasitism, species diversity and community structure.</p>
<p><b>Example:</b> Studying relationships among grasses, herbivores, predators and decomposers in a savanna.</p>

<h4>D. Ecosystem Ecology</h4>
<p>Ecosystem ecology studies interactions between biological communities and the abiotic environment, with particular attention to energy flow, productivity and nutrient cycling.</p>
<p><b>Example:</b> Measuring carbon storage, decomposition and nutrient movement in a forest ecosystem.</p>

<h4>E. Landscape Ecology</h4>
<p>Landscape ecology examines ecological patterns and processes across spatially connected habitats and land-use units. It studies fragmentation, habitat connectivity, landscape structure and movement of organisms and materials.</p>
<p><b>Example:</b> Investigating how roads and agricultural expansion divide wildlife habitats.</p>

<h4>F. Global Ecology</h4>
<p>Global ecology investigates ecological processes at the planetary scale. It includes global biodiversity patterns, climate change, atmospheric carbon, global nutrient cycles and interactions between human activities and Earth's life-support systems.</p>

<h3>1.5. Major Branches of Ecology</h3>

<h4>1. Autecology</h4>
<p>Autecology is the study of an individual organism or a single species in relation to its environment. It focuses on the environmental requirements, adaptations, tolerance limits, behaviour and physiological responses of a species.</p>
<p><b>Example:</b> Investigating the temperature, soil moisture and nutrient conditions required for the growth of a particular grass species.</p>

<h4>2. Synecology</h4>
<p>Synecology is the study of groups of organisms or ecological communities and their relationships with the environment. It examines species composition, community structure, biodiversity and interactions among populations.</p>
<p><b>Example:</b> Studying how plant, animal and microbial communities interact in a forest.</p>

<h4>Comparison between Autecology and Synecology</h4>
<table>
<tr><th>Autecology</th><th>Synecology</th></tr>
<tr><td>Studies one species or organism.</td><td>Studies communities of different species.</td></tr>
<tr><td>Focuses on individual species responses.</td><td>Focuses on community structure and interactions.</td></tr>
<tr><td>Examines tolerance and adaptation.</td><td>Examines diversity, competition and food webs.</td></tr>
<tr><td>Example: drought tolerance of one plant species.</td><td>Example: relationships among all species in a grassland.</td></tr>
</table>

<h3>1.6. Levels of Ecological Organization</h3>
<p>Ecological systems are organized hierarchically. Each level includes biological units and interactions that are not fully explained by examining only the level below it.</p>

<h4>1. Organism</h4>
<p>An organism is an individual living entity capable of carrying out life processes. It may be a bacterium, fungus, plant or animal.</p>
<p><b>Example:</b> One acacia tree, one lion or one bacterium.</p>

<h4>2. Population</h4>
<p>A population consists of individuals of the same species living in a particular geographical area at a particular time, with the potential to reproduce with one another.</p>
<p><b>Example:</b> All individuals of a particular antelope species occupying a defined protected area.</p>

<h4>3. Community</h4>
<p>A community consists of populations of different species living and interacting in a particular area. It includes producers, consumers, decomposers and other organisms.</p>
<p><b>Example:</b> All plant, animal, fungal and microbial populations in a woodland.</p>

<h4>4. Ecosystem</h4>
<p>An ecosystem includes a biological community and the abiotic environment interacting as a functional unit.</p>
<p><b>Example:</b> A lake containing fish, algae, aquatic plants, bacteria, water, dissolved nutrients, sediments and sunlight.</p>

<h4>5. Biome</h4>
<p>A biome is a large ecological region characterized by broad climatic conditions, dominant vegetation and associated animal communities.</p>
<p><b>Examples:</b> Tropical rainforest, savanna, desert, temperate grassland and tundra.</p>

<h4>6. Biosphere</h4>
<p>The biosphere includes all parts of Earth where living organisms exist. It connects terrestrial, aquatic and atmospheric environments that support life.</p>

<h4>Hierarchy of Ecological Organization</h4>
<p><b>Organism → Population → Community → Ecosystem → Biome → Biosphere</b></p>
<p>As we move upward, the scale of ecological organization increases and additional interactions become important.</p>

<h3>1.7. Environment and Its Components</h3>
<p>The environment refers to the totality of external conditions, resources and influences that affect an organism or ecological system.</p>

<h4>A. Abiotic Environment</h4>
<p>Abiotic factors are non-living physical and chemical components of the environment.</p>
<ul>
<li>Temperature.</li>
<li>Sunlight and radiation.</li>
<li>Water availability.</li>
<li>Air and atmospheric gases.</li>
<li>Soil texture, structure and fertility.</li>
<li>Soil and water pH.</li>
<li>Salinity.</li>
<li>Wind and humidity.</li>
<li>Topography and elevation.</li>
</ul>

<h4>B. Biotic Environment</h4>
<p>Biotic factors are living organisms and their interactions.</p>
<ul>
<li>Plants and other photosynthetic organisms.</li>
<li>Animals and other consumers.</li>
<li>Fungi and bacteria.</li>
<li>Parasites, pathogens and mutualistic organisms.</li>
<li>Competitors, predators and prey.</li>
</ul>

<h3>1.8. Habitat and Ecological Niche</h3>

<h4>Habitat</h4>
<p>A habitat is the natural place or physical environment where an organism lives. It provides the resources and environmental conditions required for survival and reproduction.</p>
<p><b>Example:</b> A wetland may serve as a habitat for frogs, aquatic plants, insects and water birds.</p>

<h4>Ecological Niche</h4>
<p>An ecological niche describes the role of a species in its ecosystem, including the resources it uses, the conditions it tolerates, its interactions with other organisms and its contribution to ecosystem processes.</p>
<p>A niche is therefore broader than simply identifying the location where an organism lives.</p>

<h4>Fundamental and Realized Niches</h4>
<p><b>Fundamental niche:</b> The full range of environmental conditions and resources under which a species could potentially survive and reproduce in the absence of limiting biotic interactions.</p>
<p><b>Realized niche:</b> The actual range of conditions and resources used by a species after competition, predation and other ecological interactions are considered.</p>

<table>
<tr><th>Habitat</th><th>Ecological niche</th></tr>
<tr><td>Describes where an organism lives.</td><td>Describes how an organism lives and functions.</td></tr>
<tr><td>Focuses on physical location.</td><td>Focuses on ecological role and resource use.</td></tr>
<tr><td>Example: pond.</td><td>Example: an insect larva feeding on algae in a pond.</td></tr>
</table>

<h3>1.9. Ecology as an Interdisciplinary Science</h3>
<p>Ecology depends on several scientific disciplines because environmental systems involve physical, chemical, biological and social processes.</p>

<ul>
<li><b>Biology:</b> Provides knowledge about organisms, evolution, physiology and genetics.</li>
<li><b>Chemistry:</b> Explains nutrient cycling, soil chemistry, pollution and biochemical processes.</li>
<li><b>Physics:</b> Explains energy transfer, radiation, heat and water movement.</li>
<li><b>Geology:</b> Helps explain rocks, minerals, landforms and geological influences on habitats.</li>
<li><b>Geography:</b> Supports the analysis of spatial patterns and species distribution.</li>
<li><b>Mathematics and statistics:</b> Help quantify population growth, diversity, ecological relationships and uncertainty.</li>
<li><b>Economics and sociology:</b> Help explain human resource use, livelihoods, institutions and conservation decisions.</li>
</ul>

<h3>1.10. Scientific Methods Used in Ecology</h3>

<h4>Observation</h4>
<p>Scientists observe organisms and environmental conditions in natural habitats. Observations help identify patterns and develop research questions.</p>

<h4>Hypothesis Formation</h4>
<p>A hypothesis is a testable proposed explanation for an observation.</p>
<p><b>Example:</b> Increased grazing intensity reduces grass biomass in a rangeland.</p>

<h4>Field Studies</h4>
<p>Field studies investigate ecological processes under natural environmental conditions. They may involve vegetation sampling, wildlife monitoring, soil analysis and measurement of water quality.</p>

<h4>Experiments</h4>
<p>Experiments test hypotheses by manipulating one or more variables while measuring responses. Controlled experiments help identify causal relationships.</p>

<h4>Sampling</h4>
<p>Ecologists often study a representative sample instead of measuring every organism in a large area.</p>
<ul>
<li><b>Quadrat sampling:</b> Used to estimate plant abundance, density, frequency and cover.</li>
<li><b>Transect sampling:</b> Used to study changes in vegetation or organisms along a defined line or environmental gradient.</li>
<li><b>Capture-mark-recapture:</b> Used to estimate the size of some mobile animal populations.</li>
<li><b>Remote sensing:</b> Uses satellite or aerial observations to assess vegetation, land cover and ecosystem change.</li>
</ul>

<h3>1.11. Importance and Applications of Ecology</h3>

<h4>A. Natural Resource Management</h4>
<p>Ecology provides scientific information for sustainable management of forests, rangelands, wildlife, soil, water and biodiversity. It helps managers understand the consequences of resource extraction and land-use change.</p>

<h4>B. Agriculture</h4>
<p>Ecological principles support crop rotation, integrated pest management, pollinator protection, soil conservation and sustainable nutrient management.</p>

<h4>C. Forestry</h4>
<p>Forest ecology supports regeneration, species selection, biodiversity protection, fire management and sustainable harvesting.</p>

<h4>D. Wildlife Conservation</h4>
<p>Population and community ecology help determine habitat requirements, migration patterns, population trends and conservation priorities.</p>

<h4>E. Environmental Protection</h4>
<p>Ecology helps assess pollution, habitat degradation, invasive species, climate change and ecosystem restoration.</p>

<h4>F. Climate Change Research</h4>
<p>Ecologists investigate the effects of changing temperature and precipitation on species distributions, ecosystem productivity, carbon storage and biodiversity.</p>

<h3>1.12. Ecology and Natural Resource Management in Ethiopia</h3>
<p>Ethiopia contains diverse ecological systems, including highland forests, Afro-alpine ecosystems, savannas, drylands, wetlands, river systems and agricultural landscapes. Differences in altitude, rainfall, temperature, geology and land use create variation in species distribution and ecosystem functioning.</p>

<p>Ecological knowledge is particularly important for:</p>
<ul>
<li>Rehabilitation of degraded highland watersheds.</li>
<li>Control of soil erosion and restoration of vegetation cover.</li>
<li>Sustainable management of grazing lands.</li>
<li>Protection of endemic species and wildlife habitats.</li>
<li>Management of wetlands and river ecosystems.</li>
<li>Control of invasive alien species.</li>
<li>Adaptation to drought and climate variability.</li>
</ul>

<p><b>Example:</b> In a degraded highland watershed, reduced vegetation cover can increase runoff and soil erosion. Ecological restoration using suitable native vegetation, controlled grazing and watershed management can improve habitat conditions and soil-water conservation.</p>

<h3>1.13. Common Misconceptions in Ecology</h3>
<ul>
<li><b>Misconception:</b> Ecology is only the study of environmental pollution.<br><b>Correction:</b> Ecology studies all relationships between organisms and their environments. Pollution is only one topic within its broad scope.</li>
<li><b>Misconception:</b> An ecosystem consists only of living organisms.<br><b>Correction:</b> An ecosystem includes living organisms and the non-living environment with which they interact.</li>
<li><b>Misconception:</b> Habitat and niche mean the same thing.<br><b>Correction:</b> Habitat is where an organism lives; niche describes its ecological role and resource use.</li>
<li><b>Misconception:</b> Ecological balance means nature never changes.<br><b>Correction:</b> Ecosystems are dynamic and change through succession, disturbance, seasonal cycles and environmental variation.</li>
<li><b>Misconception:</b> Ecology and environmentalism are identical.<br><b>Correction:</b> Ecology is a scientific discipline; environmentalism is a broader social and political movement concerned with environmental protection.</li>
</ul>

<h3>1.14. Chapter Summary</h3>
<ul>
<li>Ecology is the scientific study of interactions among organisms and their environments.</li>
<li>The term ecology was introduced by Ernst Haeckel in 1866.</li>
<li>Ecology developed through contributions from naturalists and scientists including Humboldt, Darwin, Tansley, Elton, Lindeman and Odum.</li>
<li>Its scope ranges from organismal ecology to global ecology.</li>
<li>Autecology focuses on individual species; synecology focuses on communities.</li>
<li>Ecological organization includes organism, population, community, ecosystem, biome and biosphere.</li>
<li>Environment includes both abiotic and biotic components.</li>
<li>Habitat describes where an organism lives, while niche describes its ecological role.</li>
<li>Ecology uses observation, sampling, experimentation and quantitative analysis.</li>
<li>Ecological science supports conservation and sustainable natural resource management.</li>
</ul>

<h3>1.15. Multiple-Choice Questions</h3>
<p><b>Choose the single best answer.</b></p>
<ol>
<li>Ecology is best defined as the scientific study of:<br>A. Rocks and minerals only<br>B. Relationships between organisms and their environments<br>C. Human anatomy only<br>D. Classification of animals only<br><b>Answer: B.</b> Ecology studies interactions among organisms and between organisms and their surroundings.</li>

<li>Who introduced the term ecology in 1866?<br>A. Charles Darwin<br>B. Arthur Tansley<br>C. Ernst Haeckel<br>D. Eugene Odum<br><b>Answer: C.</b> Ernst Haeckel introduced the term ecology in 1866.</li>

<li>The Greek word Oikos means:<br>A. Energy<br>B. Home or household<br>C. Population<br>D. Climate<br><b>Answer: B.</b> Oikos means home or household.</li>

<li>Which scientist introduced the ecosystem concept in 1935?<br>A. Tansley<br>B. Darwin<br>C. Lindeman<br>D. Humboldt<br><b>Answer: A.</b> Arthur Tansley introduced the ecosystem concept.</li>

<li>The study of a single species in relation to its environment is:<br>A. Synecology<br>B. Autecology<br>C. Geology<br>D. Taxonomy<br><b>Answer: B.</b> Autecology examines individual organisms or single species and their environmental relationships.</li>

<li>Synecology mainly investigates:<br>A. A single cell<br>B. Communities of organisms<br>C. One mineral<br>D. Atmospheric pressure only<br><b>Answer: B.</b> Synecology focuses on ecological communities and their relationships.</li>

<li>Which is the correct sequence of ecological organization?<br>A. Population, organism, ecosystem, community<br>B. Organism, population, community, ecosystem<br>C. Biome, organism, population, biosphere<br>D. Community, organism, biome, population<br><b>Answer: B.</b> The sequence progresses from organism to population, community and ecosystem.</li>

<li>A group of individuals of the same species living in a defined area is called:<br>A. Community<br>B. Population<br>C. Biome<br>D. Biosphere<br><b>Answer: B.</b> A population consists of individuals of the same species in an area.</li>

<li>Which level includes both living organisms and their abiotic environment?<br>A. Population<br>B. Community<br>C. Ecosystem<br>D. Species<br><b>Answer: C.</b> An ecosystem combines a biological community with its physical environment.</li>

<li>The largest ecological level of organization is the:<br>A. Population<br>B. Community<br>C. Ecosystem<br>D. Biosphere<br><b>Answer: D.</b> The biosphere includes all regions of Earth that support life.</li>

<li>A biome is mainly characterized by:<br>A. One individual organism<br>B. Broad climate and dominant vegetation<br>C. A single predator<br>D. One soil particle<br><b>Answer: B.</b> Biomes are broad ecological regions associated with climate and vegetation.</li>

<li>The physical place where an organism lives is its:<br>A. Niche<br>B. Habitat<br>C. Population<br>D. Trophic level<br><b>Answer: B.</b> Habitat refers to the natural place occupied by an organism.</li>

<li>An organism's ecological role and resource use are described by its:<br>A. Habitat<br>B. Niche<br>C. Biome<br>D. Latitude<br><b>Answer: B.</b> A niche describes ecological role, resource use and environmental relationships.</li>

<li>Who developed the theory of evolution by natural selection?<br>A. Charles Darwin<br>B. Arthur Tansley<br>C. Raymond Lindeman<br>D. Ernst Haeckel<br><b>Answer: A.</b> Darwin developed the theory of evolution by natural selection.</li>

<li>Which scientist is associated with the trophic-dynamic concept?<br>A. Humboldt<br>B. Lindeman<br>C. Haeckel<br>D. Aristotle<br><b>Answer: B.</b> Raymond Lindeman developed the trophic-dynamic concept in 1942.</li>

<li>Which of the following is an abiotic environmental component?<br>A. Fungi<br>B. Grass<br>C. Temperature<br>D. Bacteria<br><b>Answer: C.</b> Temperature is a non-living environmental factor.</li>

<li>Which is an example of a biotic factor?<br>A. Rainfall<br>B. Soil pH<br>C. Bacterial population<br>D. Sunlight<br><b>Answer: C.</b> Bacteria are living organisms.</li>

<li>Which ecological method is especially suitable for estimating plant cover in a defined plot?<br>A. Quadrat sampling<br>B. Telescope observation<br>C. Blood testing<br>D. Chemical titration only<br><b>Answer: A.</b> Quadrat sampling is commonly used to measure plant abundance, density and cover.</li>

<li>Landscape ecology commonly studies:<br>A. Habitat fragmentation and connectivity<br>B. Only cell division<br>C. Human blood groups<br>D. Mineral hardness only<br><b>Answer: A.</b> Landscape ecology examines spatial patterns, habitat patches and connectivity.</li>

<li>Which statement about ecological balance is correct?<br>A. Ecosystems never change.<br>B. All populations remain constant forever.<br>C. Ecosystems are dynamic and ecological processes interact.<br>D. Disturbance never occurs.<br><b>Answer: C.</b> Ecological systems change over time while interactions and processes influence their functioning.</li>

<li>Which discipline contributes knowledge about nutrient transformations in ecosystems?<br>A. Chemistry<br>B. Literature only<br>C. Music<br>D. Architecture only<br><b>Answer: A.</b> Chemistry explains nutrient transformations and many ecological processes.</li>

<li>Which is a direct application of ecology in natural resource management?<br>A. Sustainable rangeland management<br>B. Ignoring biodiversity<br>C. Increasing uncontrolled erosion<br>D. Removing all vegetation<br><b>Answer: A.</b> Ecological principles guide sustainable management of grazing lands and other resources.</li>
</ol>

<h3>1.16. True or False Questions</h3>
<ol>
<li>Ecology studies relationships between organisms and their environments. <b>True.</b></li>
<li>Ernst Haeckel introduced the term ecology in 1866. <b>True.</b></li>
<li>Habitat and niche have exactly the same meaning. <b>False.</b> Habitat is the place where an organism lives; niche describes its ecological role.</li>
<li>An ecosystem includes only living organisms. <b>False.</b> It includes biotic and abiotic components.</li>
<li>Synecology focuses on communities. <b>True.</b></li>
<li>Population consists of individuals of different species. <b>False.</b> A population consists of individuals of the same species.</li>
<li>The biosphere is the broadest level of ecological organization. <b>True.</b></li>
<li>Ecology is a multidisciplinary science. <b>True.</b></li>
<li>All ecosystems are permanently stable and never change. <b>False.</b> Ecosystems are dynamic.</li>
<li>Quadrats can be used in vegetation studies. <b>True.</b></li>
</ol>

<h3>1.17. Short-Answer Questions</h3>
<ol>
<li>Define ecology and explain its origin.</li>
<li>Why is ecology considered a multidisciplinary science?</li>
<li>Explain the historical contribution of Ernst Haeckel.</li>
<li>What is the difference between population and community?</li>
<li>Explain the ecosystem concept introduced by Tansley.</li>
<li>Differentiate autecology and synecology.</li>
<li>Describe the levels of ecological organization with examples.</li>
<li>Differentiate habitat and ecological niche.</li>
<li>Explain three applications of ecology in Ethiopia.</li>
<li>Why is ecological sampling important in field studies?</li>
</ol>

<h3>1.18. Essay Questions</h3>
<ol>
<li>Define ecology and discuss its historical development, scope and importance in modern natural resource management.</li>
<li>Explain in detail the levels of ecological organization from organism to biosphere, using suitable examples.</li>
<li>Discuss the major branches of ecology and compare autecology with synecology.</li>
<li>Explain how ecology integrates biological, chemical, physical and social sciences.</li>
<li>Discuss the importance of ecological knowledge in managing Ethiopia's forests, rangelands, watersheds and biodiversity.</li>
</ol>

<h3>1.19. Important Examination Points</h3>
<ul>
<li>Ecology = study of interactions between organisms and their environments.</li>
<li>Oikos = home; Logos = study.</li>
<li>Ernst Haeckel = term ecology, 1866.</li>
<li>Arthur Tansley = ecosystem concept, 1935.</li>
<li>Raymond Lindeman = trophic-dynamic concept, 1942.</li>
<li>Autecology = one species; Synecology = communities.</li>
<li>Habitat = where an organism lives; Niche = how it lives and functions.</li>
<li>Ecological levels = organism → population → community → ecosystem → biome → biosphere.</li>
</ul>
`;

  const chapters = notesData.ecology.chapters || [];
  if (!chapters[0]) {
    chapters[0] = { title: "Chapter 1: Introduction to Ecology", content: "" };
  }

  chapters[0].title = "Chapter 1: Introduction to Ecology";
  chapters[0].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 1 deep notes loaded successfully.");
})();
