
(() => {
  if (typeof notesData === "undefined" || !notesData.ecology) {
    console.error("FALMEX ACADEMY: Ecology course data was not found.");
    return;
  }

  const course = notesData.ecology;

  const chapters = [
    {
      title: "Chapter 1: Introduction to Ecology",
      content: `
<h2>CHAPTER 1: INTRODUCTION TO ECOLOGY</h2>

<h3>1.1. Definition of Ecology</h3>
<p>Ecology is the scientific study of interactions between organisms and their biotic and abiotic environments. It examines how living organisms interact with one another and with the physical and chemical components of their surroundings.</p>

<p>The term ecology comes from two Greek words: <b>Oikos</b>, meaning household or home, and <b>Logos</b>, meaning study. Therefore, ecology literally means the study of organisms in their natural homes.</p>

<p>Ecology explains the distribution and abundance of organisms, the flow of energy, nutrient cycling, population regulation, community organization and ecosystem functioning.</p>

<h3>1.2. Historical Development of Ecology</h3>
<ul>
<li><b>Ernst Haeckel (1866):</b> Introduced the term ecology.</li>
<li><b>Charles Darwin:</b> His theory of evolution by natural selection contributed to understanding adaptation and interactions between organisms and environments.</li>
<li><b>Arthur Tansley (1935):</b> Introduced the ecosystem concept.</li>
<li><b>Raymond Lindeman (1942):</b> Developed the trophic-dynamic concept of ecosystem functioning and energy transfer.</li>
<li><b>Eugene Odum:</b> Contributed greatly to the development of modern ecosystem ecology.</li>
</ul>

<h3>1.3. Scope and Importance of Ecology</h3>
<p>Ecology is a broad biological science with applications in natural resource management, agriculture, forestry, wildlife conservation, environmental protection and climate-change research.</p>

<p>Major areas include:</p>
<ul>
<li>Population ecology: study of population size, density, growth and regulation.</li>
<li>Community ecology: study of interactions among different species.</li>
<li>Ecosystem ecology: study of energy flow and nutrient cycling.</li>
<li>Landscape ecology: study of ecological patterns across connected areas.</li>
<li>Global ecology: study of ecological processes at planetary scale.</li>
</ul>

<h3>1.4. Levels of Ecological Organization</h3>
<ol>
<li><b>Organism:</b> An individual living thing.</li>
<li><b>Population:</b> Individuals of the same species living in a particular area at a particular time.</li>
<li><b>Community:</b> Populations of different species living and interacting in an area.</li>
<li><b>Ecosystem:</b> A community and its non-living environment interacting as a functional unit.</li>
<li><b>Biome:</b> A large ecological region characterized by climate and dominant vegetation.</li>
<li><b>Biosphere:</b> All parts of Earth where life exists.</li>
</ol>

<h3>1.5. Major Branches of Ecology</h3>
<p><b>Autecology:</b> Study of an individual organism or a single species in relation to its environment.</p>
<p><b>Synecology:</b> Study of groups of organisms or communities and their relationships with the environment.</p>

<h3>1.6. Basic Ecological Concepts</h3>
<p><b>Environment:</b> The totality of external conditions affecting an organism.</p>
<p><b>Biotic environment:</b> Living components such as plants, animals, fungi and microorganisms.</p>
<p><b>Abiotic environment:</b> Non-living components such as temperature, light, water, soil and air.</p>
<p><b>Ecological balance:</b> A dynamic condition in which ecological processes and interactions maintain ecosystem functioning. It does not mean that nature never changes.</p>

<h3>1.7. Ecology and Natural Resource Management</h3>
<p>Ecological knowledge supports sustainable management of soil, water, forests, rangelands and wildlife. For example, understanding vegetation succession helps managers restore degraded grazing lands, while knowledge of nutrient cycling supports sustainable soil fertility management.</p>

<h3>Chapter 1 Summary</h3>
<ul>
<li>Ecology studies interactions between organisms and their environments.</li>
<li>Ernst Haeckel introduced the term ecology in 1866.</li>
<li>Ecological organization ranges from organism to biosphere.</li>
<li>Autecology focuses on individual species; synecology focuses on communities.</li>
<li>Ecology provides the scientific foundation for sustainable natural resource management.</li>
</ul>

<h3>Review Questions</h3>
<p><b>1.</b> Define ecology and explain its scientific importance.</p>
<p><b>2.</b> Differentiate between autecology and synecology.</p>
<p><b>3.</b> Explain the six levels of ecological organization with examples.</p>
<p><b>4.</b> Discuss the contributions of Haeckel, Tansley and Lindeman.</p>
<p><b>5.</b> Explain five applications of ecology in natural resource management.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Who introduced the term ecology?<br>A. Darwin<br>B. Ernst Haeckel<br>C. Tansley<br>D. Lindeman<br><b>Answer: B.</b> Haeckel introduced the term in 1866.</li>
<li>The study of a single species in relation to its environment is:<br>A. Synecology<br>B. Autecology<br>C. Geology<br>D. Taxonomy<br><b>Answer: B.</b> Autecology examines an organism or species and its environment.</li>
<li>Which level includes populations of different species?<br>A. Organism<br>B. Population<br>C. Community<br>D. Species<br><b>Answer: C.</b> A community consists of interacting populations of different species.</li>
<li>The ecosystem concept was introduced by:<br>A. Tansley<br>B. Darwin<br>C. Haeckel<br>D. Mendel<br><b>Answer: A.</b> Arthur Tansley introduced the ecosystem concept in 1935.</li>
<li>All regions of Earth where life exists form the:<br>A. Population<br>B. Community<br>C. Biome<br>D. Biosphere<br><b>Answer: D.</b> The biosphere includes all life-supporting regions of Earth.</li>
</ol>
`
    },
    {
      title: "Chapter 2: Abiotic and Biotic Environmental Factors",
      content: `
<h2>CHAPTER 2: ABIOTIC AND BIOTIC ENVIRONMENTAL FACTORS</h2>

<h3>2.1. Introduction</h3>
<p>Environmental factors are the conditions and resources that influence the survival, growth, reproduction, distribution and abundance of organisms. They are broadly classified into abiotic and biotic factors.</p>

<h3>2.2. Abiotic Factors</h3>
<p>Abiotic factors are the non-living physical and chemical components of the environment.</p>

<h4>Temperature</h4>
<p>Temperature affects enzyme activity, metabolism, growth, reproduction and geographical distribution. Every organism has a minimum, optimum and maximum temperature range for its activities.</p>

<h4>Light</h4>
<p>Light provides energy for photosynthesis and influences flowering, seed germination, daily activity and seasonal behavior. Light intensity, quality and duration are important ecological variables.</p>

<h4>Water</h4>
<p>Water is essential for metabolism, nutrient transport, photosynthesis and temperature regulation. Water availability strongly influences vegetation patterns and terrestrial productivity.</p>

<h4>Soil</h4>
<p>Soil provides physical support, water, mineral nutrients and habitat for many organisms. Soil texture, structure, pH, organic matter, moisture and nutrient availability influence ecological communities.</p>

<h4>Other Abiotic Factors</h4>
<ul>
<li>Humidity: amount of water vapour in air.</li>
<li>Wind: influences evaporation, pollination and seed dispersal.</li>
<li>pH: affects nutrient availability and organism survival.</li>
<li>Salinity: influences water balance and species distribution.</li>
<li>Topography: elevation, slope and aspect affect local climate and drainage.</li>
</ul>

<h3>2.3. Biotic Factors</h3>
<p>Biotic factors are the living components of an ecosystem and their interactions.</p>
<ul>
<li><b>Producers:</b> Organisms that manufacture organic food, mainly through photosynthesis.</li>
<li><b>Consumers:</b> Organisms that obtain energy by eating other organisms.</li>
<li><b>Decomposers:</b> Organisms such as fungi and bacteria that break down dead organic materials and release nutrients.</li>
</ul>

<h3>2.4. Liebig's Law of the Minimum</h3>
<p>Liebig's law states that the growth of an organism or process is limited by the essential resource that is in shortest supply relative to its requirement.</p>
<p>For example, a crop may have sufficient water, sunlight and potassium, but if nitrogen is severely deficient, nitrogen may limit its growth.</p>
<p>The limiting factor is not necessarily the resource with the smallest absolute quantity; it is the resource least adequate relative to biological demand.</p>

<h3>2.5. Shelford's Law of Tolerance</h3>
<p>Shelford's law states that the distribution and success of an organism depend on its range of tolerance to environmental conditions. Organisms have minimum, optimum and maximum limits for factors such as temperature, moisture and salinity.</p>
<ul>
<li><b>Minimum limit:</b> Lowest condition under which survival is possible.</li>
<li><b>Optimum range:</b> Conditions under which performance is highest.</li>
<li><b>Maximum limit:</b> Highest condition under which survival is possible.</li>
<li><b>Zone of stress:</b> Conditions near the limits where growth and reproduction are reduced.</li>
<li><b>Zone of intolerance:</b> Conditions beyond tolerance limits where the organism cannot survive.</li>
</ul>

<h3>2.6. Liebig versus Shelford</h3>
<table>
<tr><th>Liebig's law</th><th>Shelford's law</th></tr>
<tr><td>Emphasizes the scarcest essential resource.</td><td>Emphasizes minimum and maximum tolerance limits.</td></tr>
<tr><td>Often applied to nutrient limitation and growth.</td><td>Applied to a broad range of environmental conditions.</td></tr>
<tr><td>Focuses on deficiency relative to demand.</td><td>Focuses on the range within which organisms can function.</td></tr>
</table>

<h3>2.7. Ecological Adaptation</h3>
<p>Adaptation refers to inherited characteristics that improve survival and reproduction in a particular environment. Adaptations may be structural, physiological or behavioral.</p>
<ul>
<li>Structural: thick waxy leaves in many dry-environment plants.</li>
<li>Physiological: water-conserving mechanisms in desert organisms.</li>
<li>Behavioral: migration or nocturnal activity to avoid extreme temperatures.</li>
</ul>

<h3>Chapter 2 Summary</h3>
<p>Abiotic factors are non-living environmental conditions, while biotic factors are living organisms and their interactions. Liebig's law explains limitation by insufficient essential resources, whereas Shelford's law explains tolerance ranges.</p>

<h3>Review Questions</h3>
<p>1. Distinguish between abiotic and biotic factors with examples.</p>
<p>2. Explain Liebig's law of the minimum using an agricultural example.</p>
<p>3. Explain Shelford's law of tolerance and its ecological importance.</p>
<p>4. Compare Liebig's and Shelford's laws.</p>
<p>5. Describe how temperature, water and soil influence species distribution.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Which is an abiotic factor?<br>A. Bacteria<br>B. Grass<br>C. Temperature<br>D. Fungi<br><b>Answer: C.</b> Temperature is a non-living physical factor.</li>
<li>Liebig's law emphasizes:<br>A. Unlimited resources<br>B. The limiting essential resource<br>C. Predation only<br>D. Migration<br><b>Answer: B.</b> The least adequate essential resource can restrict growth.</li>
<li>Shelford's law emphasizes:<br>A. Tolerance limits<br>B. Food chains only<br>C. Soil classification<br>D. Evolution only<br><b>Answer: A.</b> Organisms have minimum and maximum tolerance limits.</li>
<li>Organisms that manufacture food are called:<br>A. Consumers<br>B. Producers<br>C. Predators<br>D. Parasites<br><b>Answer: B.</b> Producers synthesize organic matter, commonly using sunlight.</li>
<li>Which organism group is particularly important in decomposition?<br>A. Fungi and bacteria<br>B. Large herbivores only<br>C. Top predators only<br>D. Birds only<br><b>Answer: A.</b> Microorganisms break down dead organic material and recycle nutrients.</li>
</ol>
`
    },
    {
      title: "Chapter 3: Population Ecology",
      content: `
<h2>CHAPTER 3: POPULATION ECOLOGY</h2>

<h3>3.1. Definition of Population</h3>
<p>A population is a group of individuals of the same species living in a defined geographical area at a particular time and potentially interbreeding.</p>

<h3>3.2. Population Attributes</h3>
<ul>
<li><b>Population size:</b> Total number of individuals.</li>
<li><b>Population density:</b> Number of individuals per unit area or volume.</li>
<li><b>Dispersion:</b> Spatial arrangement of individuals.</li>
<li><b>Age structure:</b> Distribution among age classes.</li>
<li><b>Sex ratio:</b> Proportion of males and females.</li>
<li><b>Birth rate:</b> Production of new individuals.</li>
<li><b>Death rate:</b> Loss of individuals through mortality.</li>
<li><b>Migration:</b> Movement into or out of a population.</li>
</ul>

<h3>3.3. Population Density</h3>
<p>Population density is calculated as:</p>
<p><b>Density = Number of individuals / Area</b></p>
<p>Example: If 240 trees are recorded in 3 hectares:</p>
<p>Density = 240 / 3 = <b>80 trees per hectare.</b></p>

<h3>3.4. Population Change</h3>
<p>Population size changes through births, deaths, immigration and emigration.</p>
<p><b>Population change = (Births + Immigration) - (Deaths + Emigration)</b></p>
<p>Example: A population begins with 500 individuals. During a year, 80 are born, 30 immigrate, 40 die and 20 emigrate.</p>
<p>Final population = 500 + 80 + 30 - 40 - 20 = <b>550 individuals.</b></p>

<h3>3.5. Exponential Population Growth</h3>
<p>Exponential growth occurs when a population increases at a constant per-capita rate under ideal conditions with abundant resources.</p>
<p><b>dN/dt = rN</b></p>
<p>Where N = population size, t = time and r = intrinsic per-capita rate of increase.</p>
<p>Integrated form: <b>N(t) = N₀e<sup>rt</sup></b>.</p>
<p>Example: A population of 100 organisms grows at r = 0.2 per year for 3 years.</p>
<p>N = 100 × e<sup>0.6</sup> ≈ <b>182 individuals.</b></p>

<h3>3.6. Logistic Population Growth</h3>
<p>Logistic growth occurs when population growth slows as environmental resistance increases and the population approaches carrying capacity.</p>
<p><b>dN/dt = rN(1 - N/K)</b></p>
<p>K represents carrying capacity: the population size that an environment can support over time under specified conditions.</p>
<p>When N is much smaller than K, growth may be rapid. When N approaches K, net growth approaches zero.</p>

<h3>3.7. Carrying Capacity</h3>
<p>Carrying capacity is not always fixed. It changes with rainfall, food availability, habitat quality, disease, human activities and resource management.</p>

<h3>3.8. r-Selected and K-Selected Strategies</h3>
<table>
<tr><th>r-selected tendencies</th><th>K-selected tendencies</th></tr>
<tr><td>Many offspring</td><td>Fewer offspring</td></tr>
<tr><td>Often early reproduction</td><td>Often later reproduction</td></tr>
<tr><td>Usually little parental investment</td><td>Often greater parental investment</td></tr>
<tr><td>Common in variable environments</td><td>Often associated with more stable environments</td></tr>
</table>
<p>These are simplified ecological tendencies rather than strict categories. Many species show combinations of traits.</p>

<h3>3.9. Population Regulation</h3>
<p>Density-dependent factors become stronger as population density increases. Examples include competition, disease and predation. Density-independent factors affect populations regardless of density, such as severe storms, droughts and some fires.</p>

<h3>Chapter 3 Summary</h3>
<p>Population ecology studies population size, density, structure, distribution and change. Exponential growth assumes ideal conditions, while logistic growth includes environmental limitation and carrying capacity.</p>

<h3>Review Questions</h3>
<p>1. Define population and population density.</p>
<p>2. Explain the four processes that change population size.</p>
<p>3. Differentiate exponential and logistic growth.</p>
<p>4. Define carrying capacity and explain why it changes.</p>
<p>5. Compare r-selected and K-selected life-history tendencies.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Population density means:<br>A. Number per unit area or volume<br>B. Total rainfall<br>C. Number of ecosystems<br>D. Biomass of soil only<br><b>Answer: A.</b> Density expresses abundance relative to space.</li>
<li>Which equation represents exponential growth?<br>A. dN/dt = rN<br>B. dN/dt = rN(1-N/K)<br>C. N = K only<br>D. N = 0<br><b>Answer: A.</b> Exponential growth assumes a constant per-capita rate.</li>
<li>In logistic growth, K represents:<br>A. Birth rate<br>B. Carrying capacity<br>C. Death rate<br>D. Migration<br><b>Answer: B.</b> K is the environment's carrying capacity.</li>
<li>Competition is usually:<br>A. Density-dependent<br>B. Always density-independent<br>C. Abiotic only<br>D. Unrelated to population size<br><b>Answer: A.</b> Competition often intensifies as density increases.</li>
<li>Which is a density-independent factor?<br>A. Competition<br>B. Disease transmission<br>C. Severe drought<br>D. Crowding<br><b>Answer: C.</b> Drought can affect populations regardless of their density.</li>
</ol>
`
    },
    {
      title: "Chapter 4: Community Ecology and Species Interactions",
      content: `
<h2>CHAPTER 4: COMMUNITY ECOLOGY AND SPECIES INTERACTIONS</h2>

<h3>4.1. Ecological Community</h3>
<p>A community is an assemblage of populations of different species living and interacting in the same area. Communities are characterized by species composition, diversity, dominance, stratification and trophic relationships.</p>

<h3>4.2. Species Richness and Diversity</h3>
<p><b>Species richness</b> is the number of species in a community. <b>Species evenness</b> describes how evenly individuals are distributed among species. Diversity reflects both richness and evenness.</p>

<h3>4.3. Interspecific Interactions</h3>
<table>
<tr><th>Interaction</th><th>Effect</th><th>Explanation</th></tr>
<tr><td>Mutualism</td><td>+/+</td><td>Both species benefit.</td></tr>
<tr><td>Commensalism</td><td>+/0</td><td>One benefits; the other is not significantly affected.</td></tr>
<tr><td>Parasitism</td><td>+/-</td><td>Parasite benefits while host is harmed.</td></tr>
<tr><td>Predation</td><td>+/-</td><td>Predator kills and consumes prey.</td></tr>
<tr><td>Competition</td><td>-/-</td><td>Both experience reduced performance through shared limited resources.</td></tr>
<tr><td>Amensalism</td><td>-/0</td><td>One is harmed while the other is not significantly affected.</td></tr>
</table>

<h3>4.4. Competition</h3>
<p>Competition occurs when organisms use the same limited resource. It may be intraspecific, between individuals of the same species, or interspecific, between different species.</p>
<p>Competition can reduce growth, survival and reproduction. Resource partitioning can reduce competition when species use different resources, places or times.</p>

<h3>4.5. Predation and Herbivory</h3>
<p>Predation is an interaction in which one organism kills and consumes another. Herbivory occurs when animals consume plant material. These interactions can regulate populations and influence community structure.</p>

<h3>4.6. Symbiosis</h3>
<p>Symbiosis refers to close and persistent associations between different species. Mutualism, commensalism and parasitism are commonly discussed forms of symbiotic relationships.</p>

<h3>4.7. Food Chains and Food Webs</h3>
<p>A food chain represents a sequence of feeding relationships through which energy and matter pass. A food web connects multiple food chains and better represents the complexity of natural ecosystems.</p>
<p>Example: Grass → Grasshopper → Frog → Snake → Eagle.</p>

<h3>4.8. Trophic Levels</h3>
<ul>
<li>First trophic level: producers.</li>
<li>Second trophic level: primary consumers.</li>
<li>Third trophic level: secondary consumers.</li>
<li>Fourth trophic level: tertiary consumers.</li>
</ul>

<h3>Chapter 4 Summary</h3>
<p>Communities contain interacting populations. Species interactions can benefit, harm or have little measurable effect on the species involved. Food webs connect feeding relationships and reveal ecosystem complexity.</p>

<h3>Review Questions</h3>
<p>1. Define ecological community.</p>
<p>2. Differentiate species richness and evenness.</p>
<p>3. Explain six types of species interactions using examples.</p>
<p>4. Compare food chains and food webs.</p>
<p>5. Explain how competition can lead to resource partitioning.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Mutualism is represented by:<br>A. +/+<br>B. +/-<br>C. -/-<br>D. +/0<br><b>Answer: A.</b> Both species benefit.</li>
<li>Competition is generally represented by:<br>A. +/+<br>B. -/-<br>C. +/0<br>D. 0/0<br><b>Answer: B.</b> Both competitors may experience reduced performance.</li>
<li>A food web consists of:<br>A. One organism<br>B. Connected food chains<br>C. Only decomposers<br>D. Only abiotic factors<br><b>Answer: B.</b> A food web connects multiple feeding pathways.</li>
<li>A parasite usually:<br>A. Benefits its host<br>B. Harms its host while benefiting itself<br>C. Has no relationship with a host<br>D. Produces sunlight<br><b>Answer: B.</b> Parasitism benefits the parasite and harms the host.</li>
<li>Intraspecific competition occurs between:<br>A. Different ecosystems<br>B. Individuals of the same species<br>C. Different biomes<br>D. Soil and water<br><b>Answer: B.</b> Intraspecific means within one species.</li>
</ol>
`
    },
    {
      title: "Chapter 5: Ecological Succession",
      content: `
<h2>CHAPTER 5: ECOLOGICAL SUCCESSION</h2>

<h3>5.1. Definition</h3>
<p>Ecological succession is the gradual and directional change in species composition and community structure over time. It may follow the formation of new habitat or disturbance of an existing ecosystem.</p>

<h3>5.2. Primary Succession</h3>
<p>Primary succession begins on a surface where soil is absent or extremely undeveloped, such as newly exposed rock. Pioneer organisms help initiate soil formation through weathering and organic matter accumulation.</p>

<h3>5.3. Secondary Succession</h3>
<p>Secondary succession occurs after disturbance in an area where soil remains. Examples include recovery after agricultural abandonment, fire or some forms of deforestation.</p>

<h3>5.4. General Stages</h3>
<ol>
<li>Nudation or formation of a bare area.</li>
<li>Migration and arrival of propagules.</li>
<li>Establishment of pioneer organisms.</li>
<li>Competition and changes in community structure.</li>
<li>Changes in soil, microclimate and resource availability.</li>
<li>Development of a later-stage community.</li>
</ol>

<h3>5.5. Pioneer Species</h3>
<p>Pioneer species are among the first organisms to establish in a newly available or disturbed habitat. Their activities can modify environmental conditions and influence which species establish later.</p>

<h3>5.6. Climax Community</h3>
<p>The traditional climax concept describes a relatively persistent late-successional community under prevailing environmental conditions. Modern ecology recognizes that ecosystems are dynamic and may experience repeated disturbance rather than reaching one permanent final state.</p>

<h3>5.7. Importance in Natural Resource Management</h3>
<p>Understanding succession supports restoration of degraded land, rehabilitation of mined areas, forest management, rangeland recovery and post-fire ecosystem assessment.</p>

<h3>Chapter 5 Summary</h3>
<p>Succession describes changes in communities over time. Primary succession begins where soil is absent or poorly developed, while secondary succession occurs where disturbance leaves soil behind.</p>

<h3>Review Questions</h3>
<p>1. Define ecological succession.</p>
<p>2. Differentiate primary and secondary succession.</p>
<p>3. Explain the ecological role of pioneer species.</p>
<p>4. Why is the climax-community concept considered dynamic in modern ecology?</p>
<p>5. Explain the application of succession in land restoration.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Primary succession commonly begins on:<br>A. Mature agricultural soil<br>B. Bare rock<br>C. Established forest soil<br>D. A cultivated field with soil<br><b>Answer: B.</b> Primary succession can begin on newly exposed surfaces lacking developed soil.</li>
<li>Secondary succession occurs where:<br>A. Soil remains after disturbance<br>B. No life has ever existed<br>C. There is no substrate<br>D. Only oceans exist<br><b>Answer: A.</b> Existing soil often allows faster recovery.</li>
<li>Early colonizing organisms are called:<br>A. Climax predators<br>B. Pioneer species<br>C. Parasites only<br>D. Tertiary consumers<br><b>Answer: B.</b> Pioneer species establish early in succession.</li>
<li>Which activity uses succession principles?<br>A. Restoration ecology<br>B. Astronomy<br>C. Mineral chemistry only<br>D. Computer coding only<br><b>Answer: A.</b> Succession helps guide ecosystem restoration.</li>
<li>Modern ecology views ecosystems as:<br>A. Permanently unchanging<br>B. Dynamic systems<br>C. Always species-free<br>D. Independent of disturbance<br><b>Answer: B.</b> Ecosystems change through succession, disturbance and environmental variation.</li>
</ol>
`
    },
    {
      title: "Chapter 6: Ecosystem Structure and Energy Flow",
      content: `
<h2>CHAPTER 6: ECOSYSTEM STRUCTURE AND ENERGY FLOW</h2>

<h3>6.1. Ecosystem Concept</h3>
<p>An ecosystem is a functional unit consisting of a biological community and its physical environment, interacting through energy flow and nutrient cycling.</p>

<h3>6.2. Ecosystem Components</h3>
<ul>
<li>Abiotic components: sunlight, water, air, soil, minerals and climate.</li>
<li>Biotic components: producers, consumers and decomposers.</li>
</ul>

<h3>6.3. Primary Productivity</h3>
<p>Primary productivity is the rate at which producers convert energy into organic matter.</p>
<p><b>Gross Primary Productivity (GPP)</b> is the total rate of energy captured through photosynthesis.</p>
<p><b>Net Primary Productivity (NPP)</b> is the energy remaining after producers use some captured energy in respiration.</p>
<p><b>NPP = GPP - R</b>, where R is autotrophic respiration.</p>
<p>Example: If GPP = 2,000 units and respiration = 700 units, NPP = 2,000 - 700 = <b>1,300 units.</b></p>

<h3>6.4. Energy Flow</h3>
<p>Energy generally enters most ecosystems through sunlight, is captured by producers and passes through consumers and decomposers. Energy transfer is inefficient, and energy eventually dissipates as heat.</p>

<h3>6.5. Ten Percent Rule</h3>
<p>The ten percent rule is a simplified ecological generalization suggesting that, on average, only a small fraction, often approximated as 10%, of energy at one trophic level is transferred to the next. Actual transfer efficiency varies among ecosystems and trophic pathways.</p>
<p>Example: If producers contain 10,000 kJ of energy, a simplified model estimates about 1,000 kJ at the primary-consumer level and 100 kJ at the secondary-consumer level.</p>

<h3>6.6. Ecological Pyramids</h3>
<ul>
<li>Energy pyramid: represents energy available at trophic levels and is always upright in a standard ecosystem energy accounting.</li>
<li>Biomass pyramid: represents standing biomass and may be inverted in some aquatic ecosystems.</li>
<li>Numbers pyramid: represents numbers of organisms and may be upright or inverted.</li>
</ul>

<h3>6.7. Food Chains and Decomposition</h3>
<p>Energy passes through grazing food chains that begin with living producers and detrital food chains that begin with dead organic matter. Decomposers and detritivores are essential for recycling nutrients.</p>

<h3>Chapter 6 Summary</h3>
<p>Ecosystems function through interactions between living and non-living components. Energy flows through trophic levels, while nutrients are recycled. NPP is the energy fixed by producers after subtracting their respiration.</p>

<h3>Review Questions</h3>
<p>1. Define an ecosystem and describe its components.</p>
<p>2. Differentiate GPP and NPP.</p>
<p>3. Calculate NPP when GPP is 1,500 units and respiration is 450 units.</p>
<p>4. Explain the ten percent rule and its limitations.</p>
<p>5. Compare energy, biomass and numbers pyramids.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>NPP is calculated as:<br>A. GPP + R<br>B. GPP - R<br>C. R - GPP<br>D. GPP × R<br><b>Answer: B.</b> NPP equals gross primary productivity minus autotrophic respiration.</li>
<li>Energy flow in ecosystems is generally:<br>A. Cyclic<br>B. Unidirectional<br>C. Completely recycled<br>D. Independent of producers<br><b>Answer: B.</b> Energy moves through trophic levels and dissipates as heat.</li>
<li>The energy pyramid is generally:<br>A. Inverted<br>B. Upright<br>C. Circular<br>D. Absent<br><b>Answer: B.</b> Available energy decreases at higher trophic levels.</li>
<li>If producers have 5,000 kJ, the simplified ten percent estimate for primary consumers is:<br>A. 5 kJ<br>B. 50 kJ<br>C. 500 kJ<br>D. 5,000 kJ<br><b>Answer: C.</b> Ten percent of 5,000 is 500 kJ.</li>
<li>Which group plays a major role in decomposition?<br>A. Fungi and bacteria<br>B. Only herbivores<br>C. Only top predators<br>D. Only flowering plants<br><b>Answer: A.</b> They break down organic matter and release nutrients.</li>
</ol>
`
    },
    {
      title: "Chapter 7: Biogeochemical Cycles",
      content: `
<h2>CHAPTER 7: BIOGEOCHEMICAL CYCLES</h2>

<h3>7.1. Definition</h3>
<p>Biogeochemical cycles describe the movement and transformation of chemical elements and compounds between living organisms and the atmosphere, hydrosphere, lithosphere and soil.</p>

<h3>7.2. Water Cycle</h3>
<p>The water cycle involves evaporation, transpiration, condensation, precipitation, infiltration, percolation, surface runoff and groundwater flow.</p>
<ul>
<li>Evaporation: liquid water becomes water vapour.</li>
<li>Transpiration: water vapour is released from plants.</li>
<li>Condensation: water vapour forms liquid droplets.</li>
<li>Precipitation: water returns to Earth as rain, snow or other forms.</li>
<li>Infiltration: water enters the soil surface.</li>
<li>Runoff: water flows over land surfaces.</li>
</ul>

<h3>7.3. Carbon Cycle</h3>
<p>Carbon moves through photosynthesis, feeding, respiration, decomposition, ocean exchange, sedimentation and combustion. Photosynthesis removes carbon dioxide from the atmosphere, while respiration and decomposition release it.</p>
<p>Burning fossil fuels and land-use change add carbon dioxide to the atmosphere and contribute to climate change.</p>

<h3>7.4. Nitrogen Cycle</h3>
<p>Nitrogen is essential for proteins, nucleic acids and other biological molecules. Major processes include:</p>
<ol>
<li><b>Nitrogen fixation:</b> Conversion of atmospheric nitrogen into biologically usable forms, often by microorganisms.</li>
<li><b>Nitrification:</b> Microbial oxidation of ammonium to nitrite and then nitrate.</li>
<li><b>Assimilation:</b> Uptake of inorganic nitrogen by plants and incorporation into organic compounds.</li>
<li><b>Ammonification:</b> Conversion of organic nitrogen into ammonium during decomposition.</li>
<li><b>Denitrification:</b> Microbial reduction of nitrate to gaseous nitrogen forms, returning nitrogen to the atmosphere.</li>
</ol>

<h3>7.5. Phosphorus Cycle</h3>
<p>Phosphorus cycles mainly through rocks, soil, water and organisms. Weathering releases phosphate, plants absorb it, animals obtain it through food, and decomposition returns phosphorus to soil and water. Unlike carbon and nitrogen, phosphorus has no major gaseous phase under ordinary ecological conditions.</p>

<h3>7.6. Sulfur Cycle</h3>
<p>Sulfur moves through rocks, soil, water, organisms and the atmosphere. Weathering, decomposition, volcanic activity, microbial transformations and fossil-fuel combustion influence sulfur cycling.</p>

<h3>7.7. Human Impacts on Nutrient Cycles</h3>
<ul>
<li>Fertilizer overuse can increase nutrient runoff and eutrophication.</li>
<li>Deforestation can reduce carbon storage and alter water cycling.</li>
<li>Fossil-fuel combustion increases atmospheric carbon dioxide and sulfur pollutants.</li>
<li>Intensive agriculture can disrupt nitrogen and phosphorus balances.</li>
</ul>

<h3>Chapter 7 Summary</h3>
<p>Biogeochemical cycles connect organisms with air, water and soil. Water, carbon, nitrogen, phosphorus and sulfur cycles are essential for ecosystem function. Human activities can accelerate or disrupt many of these processes.</p>

<h3>Review Questions</h3>
<p>1. Define biogeochemical cycling.</p>
<p>2. Explain the major stages of the water cycle.</p>
<p>3. Describe the five major processes in the nitrogen cycle.</p>
<p>4. Explain why the phosphorus cycle differs from the carbon cycle.</p>
<p>5. Discuss how fertilizer use affects nutrient cycling and water quality.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Nitrogen fixation converts atmospheric nitrogen into:<br>A. Biologically usable nitrogen compounds<br>B. Pure oxygen<br>C. Carbon dioxide<br>D. Water vapour<br><b>Answer: A.</b> Fixation makes atmospheric nitrogen available in usable forms.</li>
<li>Nitrification involves:<br>A. Oxidation of ammonium<br>B. Photosynthesis<br>C. Evaporation<br>D. Predation<br><b>Answer: A.</b> Ammonium is oxidized to nitrite and nitrate.</li>
<li>Denitrification returns nitrogen mainly to:<br>A. The atmosphere<br>B. Plant roots only<br>C. Rocks only<br>D. Sunlight<br><b>Answer: A.</b> It converts nitrate into gaseous nitrogen forms.</li>
<li>The phosphorus cycle has no major:<br>A. Soil phase<br>B. Biological phase<br>C. Gaseous phase<br>D. Rock phase<br><b>Answer: C.</b> Phosphorus generally lacks a major atmospheric gaseous phase.</li>
<li>Excess nutrient runoff may cause:<br>A. Eutrophication<br>B. Reduced nutrient input<br>C. No ecological change<br>D. Elimination of all algae<br><b>Answer: A.</b> Excess nutrients can stimulate algal growth and oxygen depletion.</li>
</ol>
`
    },
    {
      title: "Chapter 8: Biomes and Biodiversity",
      content: `
<h2>CHAPTER 8: BIOMES AND BIODIVERSITY</h2>

<h3>8.1. Definition of Biome</h3>
<p>A biome is a large ecological region characterized by broad climatic conditions and dominant vegetation types, together with associated animal and microbial communities.</p>

<h3>8.2. Major Terrestrial Biomes</h3>
<ul>
<li><b>Tropical rainforest:</b> Warm, high-rainfall environments with complex vegetation and high biodiversity.</li>
<li><b>Savanna:</b> Tropical grassland with scattered trees and seasonal rainfall.</li>
<li><b>Desert:</b> Very low and often unpredictable precipitation; organisms show water-conservation adaptations.</li>
<li><b>Temperate grassland:</b> Grass-dominated ecosystems with seasonal climate and often fertile soils.</li>
<li><b>Temperate forest:</b> Forest ecosystems with seasonal temperature variation.</li>
<li><b>Boreal forest:</b> Cold northern forests dominated by coniferous trees.</li>
<li><b>Tundra:</b> Very cold environments with short growing seasons and often permafrost.</li>
</ul>

<h3>8.3. Aquatic Biomes</h3>
<p>Freshwater ecosystems include rivers, streams, lakes, ponds and wetlands. Marine ecosystems include oceans, coral reefs, estuaries and coastal habitats. Salinity, depth, light and water movement strongly influence aquatic communities.</p>

<h3>8.4. Biodiversity</h3>
<p>Biodiversity is the variety of life at genetic, species and ecosystem levels.</p>
<ul>
<li><b>Genetic diversity:</b> Variation of genes within and among populations.</li>
<li><b>Species diversity:</b> Variety and relative abundance of species.</li>
<li><b>Ecosystem diversity:</b> Variety of habitats, communities and ecological processes.</li>
</ul>

<h3>8.5. Importance of Biodiversity</h3>
<p>Biodiversity supports ecosystem productivity, pollination, soil formation, nutrient cycling, water purification, climate regulation, food security, medicines, cultural values and resilience to environmental change.</p>

<h3>8.6. Threats to Biodiversity</h3>
<ul>
<li>Habitat loss and fragmentation.</li>
<li>Overexploitation of wildlife and natural resources.</li>
<li>Invasive alien species.</li>
<li>Pollution.</li>
<li>Climate change.</li>
</ul>

<h3>8.7. Biodiversity Conservation</h3>
<p><b>In-situ conservation</b> protects species within their natural habitats, for example in national parks and protected areas.</p>
<p><b>Ex-situ conservation</b> protects organisms outside their natural habitats, for example in botanical gardens, seed banks, zoos and gene banks.</p>

<h3>8.8. Ethiopian Biodiversity</h3>
<p>Ethiopia contains diverse ecosystems associated with its highland plateaus, mountains, Rift Valley, woodlands, grasslands, wetlands and arid lowlands. Its biodiversity includes endemic species and important genetic resources. Habitat conversion, overgrazing, deforestation, invasive species and climate pressures threaten many ecosystems.</p>

<h3>Chapter 8 Summary</h3>
<p>Biomes are large ecological regions shaped by climate and vegetation. Biodiversity includes genetic, species and ecosystem diversity. Conservation can occur in natural habitats or outside them.</p>

<h3>Review Questions</h3>
<p>1. Define a biome and identify major terrestrial biomes.</p>
<p>2. Differentiate terrestrial and aquatic biomes.</p>
<p>3. Explain the three levels of biodiversity.</p>
<p>4. Discuss five benefits of biodiversity.</p>
<p>5. Compare in-situ and ex-situ conservation.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>Biodiversity includes diversity at:<br>A. Genetic level only<br>B. Species level only<br>C. Ecosystem level only<br>D. Genetic, species and ecosystem levels<br><b>Answer: D.</b> These are the three major levels of biodiversity.</li>
<li>Which is an example of in-situ conservation?<br>A. Seed bank<br>B. National park<br>C. Laboratory culture<br>D. Botanical garden outside the habitat<br><b>Answer: B.</b> A national park protects organisms in their natural habitat.</li>
<li>Which biome is typically dominated by grasses with scattered trees?<br>A. Savanna<br>B. Tundra<br>C. Boreal forest<br>D. Tropical rainforest<br><b>Answer: A.</b> Savannas have grassland vegetation and scattered woody plants.</li>
<li>Habitat fragmentation means:<br>A. Connecting all habitats<br>B. Breaking continuous habitat into smaller isolated patches<br>C. Increasing rainfall<br>D. Nutrient cycling<br><b>Answer: B.</b> Fragmentation separates habitat into smaller patches.</li>
<li>A seed bank is an example of:<br>A. In-situ conservation<br>B. Ex-situ conservation<br>C. Predation<br>D. Succession<br><b>Answer: B.</b> Seeds are conserved outside their natural growing habitats.</li>
</ol>
`
    },
    {
      title: "Chapter 9: Human Impacts, Environmental Degradation and Conservation",
      content: `
<h2>CHAPTER 9: HUMAN IMPACTS, ENVIRONMENTAL DEGRADATION AND CONSERVATION</h2>

<h3>9.1. Introduction</h3>
<p>Human activities can alter ecosystem structure, biodiversity, energy flow and biogeochemical cycles. Some impacts are local, while others operate at regional or global scales.</p>

<h3>9.2. Major Human Impacts: HIPPO</h3>
<ul>
<li><b>H - Habitat loss:</b> Destruction or conversion of natural habitats.</li>
<li><b>I - Invasive species:</b> Non-native species that spread and cause ecological, economic or social harm.</li>
<li><b>P - Pollution:</b> Introduction of harmful substances or energy into the environment.</li>
<li><b>P - human Population pressure:</b> Increasing demand for land, food, water and energy.</li>
<li><b>O - Overexploitation:</b> Unsustainable harvesting of organisms and natural resources.</li>
</ul>
<p>Climate change is also a major global threat and is frequently added to expanded biodiversity-threat frameworks.</p>

<h3>9.3. Habitat Loss and Fragmentation</h3>
<p>Habitat loss reduces the area available to organisms. Fragmentation divides large habitats into smaller isolated patches, potentially reducing gene flow, increasing edge effects and raising local extinction risk.</p>

<h3>9.4. Pollution</h3>
<ul>
<li><b>Air pollution:</b> Harmful gases and particles in the atmosphere.</li>
<li><b>Water pollution:</b> Contamination of surface water or groundwater.</li>
<li><b>Soil pollution:</b> Accumulation of harmful chemicals or waste in soil.</li>
<li><b>Noise pollution:</b> Unwanted sound that disrupts organisms and human wellbeing.</li>
</ul>

<h3>9.5. Eutrophication</h3>
<p>Eutrophication is nutrient enrichment of water bodies, especially by nitrogen and phosphorus. Excess nutrients may stimulate algal blooms. When algae die and decompose, oxygen consumption can create hypoxic conditions that harm aquatic organisms.</p>

<h3>9.6. Climate Change</h3>
<p>Climate change refers to long-term changes in climate patterns. Human emissions of greenhouse gases, particularly carbon dioxide, methane and nitrous oxide, are major drivers of recent global warming.</p>
<p>Ecological consequences include shifts in species distributions, altered seasonal timing, coral bleaching, increased heat stress, changes in water availability and elevated extinction risks for vulnerable species.</p>

<h3>9.7. Conservation Biology</h3>
<p>Conservation biology applies scientific knowledge to protect biodiversity, maintain ecosystem functions and reduce extinction risk.</p>
<ul>
<li>Protected areas and wildlife corridors.</li>
<li>Habitat restoration and rehabilitation.</li>
<li>Sustainable forestry and rangeland management.</li>
<li>Community-based natural resource management.</li>
<li>Control of invasive species.</li>
<li>Environmental education and monitoring.</li>
<li>Enforcement of environmental laws and policies.</li>
</ul>

<h3>9.8. Sustainable Natural Resource Management</h3>
<p>Sustainable management uses natural resources in ways that meet present needs while maintaining ecological functions and the ability of future generations to meet their needs. It integrates ecological, social and economic considerations.</p>

<h3>9.9. Restoration Ecology</h3>
<p>Restoration ecology uses ecological principles to assist recovery of degraded or damaged ecosystems. Restoration may involve native vegetation recovery, erosion control, watershed rehabilitation, invasive-species management and recovery of soil functions.</p>

<h3>9.10. Role of Individuals and Communities</h3>
<p>Individuals and communities can support conservation through responsible resource use, waste reduction, tree planting with appropriate native species, protection of water sources, sustainable farming and participation in local environmental decisions.</p>

<h3>Chapter 9 Summary</h3>
<p>Human activities affect biodiversity and ecosystem processes through habitat destruction, invasive species, pollution, population pressure and overexploitation. Conservation, restoration and sustainable management reduce these impacts.</p>

<h3>Review Questions</h3>
<p>1. Explain each component of HIPPO.</p>
<p>2. Differentiate habitat loss and habitat fragmentation.</p>
<p>3. Explain the causes and ecological consequences of eutrophication.</p>
<p>4. Discuss the ecological impacts of climate change.</p>
<p>5. Explain the importance of community-based natural resource management.</p>
<p>6. Compare conservation and ecological restoration.</p>

<h3>Multiple-Choice Questions</h3>
<ol>
<li>In HIPPO, H represents:<br>A. Humidity<br>B. Habitat loss<br>C. Hydrology<br>D. Herbivory<br><b>Answer: B.</b> H refers to habitat loss.</li>
<li>Overexploitation means:<br>A. Sustainable harvesting<br>B. Using resources faster than they can recover<br>C. Habitat restoration<br>D. Nutrient cycling<br><b>Answer: B.</b> Unsustainable extraction can deplete populations and resources.</li>
<li>Eutrophication is commonly associated with excess:<br>A. Nitrogen and phosphorus<br>B. Oxygen only<br>C. Sand only<br>D. Sunlight only<br><b>Answer: A.</b> Excess nutrient inputs can stimulate algal blooms.</li>
<li>Protecting species in their natural habitats is:<br>A. Ex-situ conservation<br>B. In-situ conservation<br>C. Pollution<br>D. Overexploitation<br><b>Answer: B.</b> In-situ conservation protects species within natural ecosystems.</li>
<li>Restoration ecology aims to:<br>A. Increase degradation<br>B. Assist recovery of damaged ecosystems<br>C. Eliminate all native species<br>D. Stop nutrient cycling<br><b>Answer: B.</b> Restoration supports the recovery of ecosystem structure and function.</li>
</ol>
`
    }
  ];

  course.chapters = course.chapters || [];

  chapters.forEach((chapter, index) => {
    if (course.chapters[index]) {
      course.chapters[index].title = chapter.title;
      course.chapters[index].content = chapter.content;
    } else {
      course.chapters.push(chapter);
    }
  });

  console.log("FALMEX ACADEMY: Ecology notes loaded.");
})();
