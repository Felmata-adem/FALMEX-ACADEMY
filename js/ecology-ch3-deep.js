
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data was not found.");
    return;
  }

  const content = `
  <h2>CHAPTER 3: POPULATION ECOLOGY</h2>

  <h3>3.1. Learning Objectives</h3>
  <p>After completing this chapter, students should be able to:</p>
  <ul>
    <li>Define population ecology and explain the characteristics of populations.</li>
    <li>Calculate population size, density, birth rate and death rate.</li>
    <li>Describe the major patterns of population dispersion.</li>
    <li>Explain exponential and logistic population growth models.</li>
    <li>Define carrying capacity and identify factors regulating population growth.</li>
    <li>Explain age structure, sex ratio, immigration and emigration.</li>
    <li>Describe population sampling and estimation techniques.</li>
    <li>Apply population ecology principles to natural resource management.</li>
  </ul>

  <h3>3.2. Meaning and Definition of Population Ecology</h3>
  <p><b>Population ecology</b> is the branch of ecology that studies the size, density, distribution, structure, growth, dynamics and regulation of populations in relation to environmental conditions.</p>
  <p>A <b>population</b> is a group of individuals of the same species living in a particular geographical area at a particular time and having the potential to interact and reproduce with one another.</p>

  <p><b>Examples:</b></p>
  <ul>
    <li>All grasshoppers of one species living in a grassland.</li>
    <li>All eucalyptus trees of the same species within a forest area.</li>
    <li>All zebras of one species living in a national park.</li>
    <li>All individuals of a particular fish species in a lake.</li>
  </ul>

  <p>A population is different from a community. A population consists of individuals of one species, whereas a community consists of populations of different species living and interacting in an area.</p>

  <h3>3.3. Characteristics of a Population</h3>
  <p>Populations have characteristics that cannot be described simply by examining one individual. These characteristics include population size, density, dispersion, age structure, sex ratio and growth rate.</p>

  <h4>3.3.1. Population Size</h4>
  <p>Population size is the total number of individuals belonging to a particular population in a defined area at a given time.</p>
  <p><b>Symbol:</b> N</p>
  <p><b>Example:</b> If a grassland contains 450 individuals of a particular antelope species, its estimated population size is N = 450.</p>
  <p>Population size changes through births, deaths, immigration and emigration.</p>

  <h4>3.3.2. Population Density</h4>
  <p>Population density refers to the number of individuals per unit area or volume.</p>
  <p><b>Formula:</b></p>
  <p>Population Density = Number of individuals / Area occupied</p>

  <p><b>Example 1:</b> A forest of 20 hectares contains 400 trees of a particular species.</p>
  <p>Density = 400 / 20 = 20 trees per hectare.</p>

  <p><b>Example 2:</b> A lake contains 1,200 fish within an estimated habitat volume of 600 cubic metres.</p>
  <p>Density = 1,200 / 600 = 2 fish per cubic metre.</p>

  <p><b>Types of density:</b></p>
  <ul>
    <li><b>Crude density:</b> Number of individuals per total area of the geographical region.</li>
    <li><b>Ecological density:</b> Number of individuals per unit area of suitable or actually occupied habitat.</li>
  </ul>

  <p>Density is important because it helps ecologists compare populations, estimate resource requirements and monitor changes over time.</p>

  <h4>3.3.3. Population Dispersion</h4>
  <p>Population dispersion, also called spatial distribution, describes how individuals are arranged in space within their habitat.</p>

  <p>There are three major patterns:</p>

  <h5>A. Clumped Dispersion</h5>
  <p>Individuals occur in groups or clusters rather than being evenly distributed.</p>
  <p><b>Causes:</b></p>
  <ul>
    <li>Uneven distribution of food and water.</li>
    <li>Social behaviour and group protection.</li>
    <li>Reproduction and family grouping.</li>
    <li>Availability of favourable habitat patches.</li>
  </ul>
  <p><b>Examples:</b> Fish gathering in schools, elephants moving in herds and plants growing in patches where soil moisture is favourable.</p>
  <p>Clumped dispersion is one of the most common patterns in nature because environmental resources are often unevenly distributed.</p>

  <h5>B. Uniform Dispersion</h5>
  <p>Individuals are distributed at relatively equal distances from one another.</p>
  <p><b>Causes:</b></p>
  <ul>
    <li>Territorial behaviour.</li>
    <li>Competition for space or resources.</li>
    <li>Chemical inhibition between plants.</li>
  </ul>
  <p><b>Examples:</b> Territorial nesting birds and some desert shrubs that compete for limited water.</p>

  <h5>C. Random Dispersion</h5>
  <p>Individuals occur independently of one another, and their locations are not strongly influenced by attraction or repulsion.</p>
  <p><b>Conditions:</b></p>
  <ul>
    <li>Resources are relatively uniform.</li>
    <li>Individuals have weak interactions affecting their positions.</li>
    <li>Environmental conditions do not strongly favour particular locations.</li>
  </ul>
  <p>Random dispersion is less common than clumped dispersion in many natural populations.</p>

  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Pattern</th><th>Arrangement</th><th>Major cause</th><th>Example</th></tr>
    <tr><td>Clumped</td><td>Groups or clusters</td><td>Resource patches and social behaviour</td><td>Herds of elephants</td></tr>
    <tr><td>Uniform</td><td>Regular spacing</td><td>Territoriality and competition</td><td>Territorial birds</td></tr>
    <tr><td>Random</td><td>Unpredictable spacing</td><td>Weak interactions and relatively uniform conditions</td><td>Some wind-dispersed plants</td></tr>
  </table>

  <h3>3.4. Population Growth</h3>
  <p>Population growth refers to the change in the number of individuals in a population over a period of time.</p>
  <p>Four major processes determine population size:</p>
  <ul>
    <li><b>Births (B):</b> Addition of individuals through reproduction.</li>
    <li><b>Deaths (D):</b> Removal of individuals through mortality.</li>
    <li><b>Immigration (I):</b> Movement of individuals into a population.</li>
    <li><b>Emigration (E):</b> Movement of individuals out of a population.</li>
  </ul>

  <p><b>Population change equation:</b></p>
  <p>Change in N = (B + I) - (D + E)</p>

  <p><b>Population balance equation:</b></p>
  <p>N at end = N at beginning + B + I - D - E</p>

  <p><b>Example:</b></p>
  <p>A population initially contains 500 animals. During one year:</p>
  <ul>
    <li>Births = 80</li>
    <li>Immigration = 20</li>
    <li>Deaths = 50</li>
    <li>Emigration = 10</li>
  </ul>
  <p>Final population = 500 + 80 + 20 - 50 - 10 = 540 individuals.</p>
  <p>The population increased by 40 individuals.</p>

  <h3>3.5. Population Growth Rates</h3>

  <h4>3.5.1. Crude Birth Rate</h4>
  <p>Birth rate is the number of births occurring in a population during a specified period relative to the population size.</p>
  <p><b>Formula:</b></p>
  <p>Crude Birth Rate = (Number of births / Initial population size) × 100</p>
  <p><b>Example:</b> If 40 births occur in a population of 800 individuals:</p>
  <p>Birth rate = (40 / 800) × 100 = 5% per period.</p>

  <h4>3.5.2. Crude Death Rate</h4>
  <p>Death rate is the number of deaths occurring during a specified period relative to population size.</p>
  <p><b>Formula:</b></p>
  <p>Crude Death Rate = (Number of deaths / Initial population size) × 100</p>
  <p><b>Example:</b> If 24 individuals die in a population of 800:</p>
  <p>Death rate = (24 / 800) × 100 = 3% per period.</p>

  <h4>3.5.3. Natural Increase</h4>
  <p>Natural increase is the difference between births and deaths, without considering migration.</p>
  <p>Natural Increase = Births - Deaths</p>
  <p>When births exceed deaths, natural population increase is positive. When deaths exceed births, it is negative.</p>

  <h4>3.5.4. Per Capita Growth Rate</h4>
  <p>The per capita growth rate describes the average contribution to population change by each individual over a specified time interval.</p>
  <p><b>Formula for a population with no migration:</b></p>
  <p>r = b - d</p>
  <ul>
    <li>r = per capita growth rate.</li>
    <li>b = per capita birth rate.</li>
    <li>d = per capita death rate.</li>
  </ul>
  <p>When migration is included, the corresponding per capita rates of immigration and emigration must also be considered.</p>

  <h3>3.6. Exponential Population Growth</h3>
  <p>Exponential growth occurs when a population increases at a constant per capita rate under ideal conditions, with resources sufficiently available and limiting factors weak.</p>
  <p>As the population becomes larger, the number of additional individuals produced per unit time also increases.</p>

  <p><b>Differential equation:</b></p>
  <p>dN/dt = rN</p>
  <ul>
    <li>N = population size.</li>
    <li>t = time.</li>
    <li>r = intrinsic per capita growth rate.</li>
    <li>dN/dt = rate of change in population size.</li>
  </ul>

  <p><b>Integrated exponential growth equation:</b></p>
  <p>Nt = N0 e^(rt)</p>
  <ul>
    <li>Nt = population size at time t.</li>
    <li>N0 = initial population size.</li>
    <li>e = mathematical constant approximately equal to 2.71828.</li>
    <li>r = intrinsic growth rate.</li>
    <li>t = elapsed time.</li>
  </ul>

  <p><b>Example:</b> A population starts with 100 individuals and has an intrinsic growth rate of 0.2 per year. Estimate its size after 5 years under exponential growth.</p>
  <p>Nt = 100 × e^(0.2 × 5)</p>
  <p>Nt = 100 × e^1</p>
  <p>Nt ≈ 100 × 2.71828 = 271.8.</p>
  <p>The estimated population is approximately 272 individuals.</p>

  <p><b>Characteristics of exponential growth:</b></p>
  <ul>
    <li>Constant per capita growth rate.</li>
    <li>Rapid increase in total population size.</li>
    <li>Occurs under ideal or temporarily favourable conditions.</li>
    <li>Produces a J-shaped growth curve.</li>
    <li>Cannot continue indefinitely in a finite environment.</li>
  </ul>

  <h3>3.7. Logistic Population Growth</h3>
  <p>Logistic growth occurs when population growth is initially rapid but slows as resources become limited and environmental resistance increases.</p>
  <p>It produces an S-shaped or sigmoid growth curve.</p>

  <p><b>Logistic growth equation:</b></p>
  <p>dN/dt = rN(1 - N/K)</p>
  <ul>
    <li>N = current population size.</li>
    <li>r = intrinsic per capita growth rate.</li>
    <li>K = carrying capacity.</li>
    <li>(1 - N/K) = environmental limitation term.</li>
  </ul>

  <p><b>Explanation of the growth stages:</b></p>
  <ol>
    <li><b>Lag phase:</b> Population growth is relatively slow as individuals establish themselves or reproduce at low population size.</li>
    <li><b>Exponential phase:</b> Population increases rapidly because resources are relatively abundant.</li>
    <li><b>Deceleration phase:</b> Growth slows as competition and environmental resistance increase.</li>
    <li><b>Stationary phase:</b> Population size fluctuates around carrying capacity when births and immigration approximately balance deaths and emigration.</li>
  </ol>

  <p><b>Important note:</b> The logistic model is a simplified model. Real populations may fluctuate around carrying capacity, overshoot it, or experience sudden declines because environmental conditions change.</p>

  <h3>3.8. Carrying Capacity</h3>
  <p>Carrying capacity (K) is the maximum population size that an environment can support over a long period under particular environmental conditions without persistent degradation of the resource base.</p>

  <p><b>Factors influencing carrying capacity:</b></p>
  <ul>
    <li>Availability of food and water.</li>
    <li>Suitable habitat and shelter.</li>
    <li>Space and nesting sites.</li>
    <li>Climate and seasonal conditions.</li>
    <li>Disease and predation.</li>
    <li>Competition within and between species.</li>
    <li>Human activities and resource management.</li>
  </ul>

  <p><b>Example:</b> A grassland can support a certain number of grazing animals based on forage production, water availability and habitat condition. If the number of animals remains far above the sustainable level, vegetation may decline and soil erosion may increase.</p>

  <p><b>Population overshoot:</b> Occurs when population size temporarily exceeds the carrying capacity of the environment.</p>
  <p><b>Population crash:</b> A rapid decline that may occur after severe resource depletion, disease outbreaks, drought or other disturbances.</p>

  <h3>3.9. Population Regulation</h3>
  <p>Population regulation refers to the processes that influence population size and prevent or reduce unlimited growth.</p>

  <h4>3.9.1. Density-Dependent Factors</h4>
  <p>Density-dependent factors have effects that generally become stronger as population density increases.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Competition for food, water and space.</li>
    <li>Transmission of infectious diseases.</li>
    <li>Parasitism.</li>
    <li>Predation responses to prey availability.</li>
    <li>Territorial competition.</li>
  </ul>
  <p>At high population density, competition and disease transmission may increase, reducing survival or reproduction.</p>

  <h4>3.9.2. Density-Independent Factors</h4>
  <p>Density-independent factors influence populations regardless of their density, although the magnitude of their effects can vary.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Drought.</li>
    <li>Flooding.</li>
    <li>Extreme temperature events.</li>
    <li>Severe storms.</li>
    <li>Wildfires.</li>
    <li>Sudden habitat destruction.</li>
  </ul>

  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Feature</th><th>Density-dependent</th><th>Density-independent</th></tr>
    <tr><td>Relationship to density</td><td>Effect generally changes with population density.</td><td>Effect does not depend directly on population density.</td></tr>
    <tr><td>Examples</td><td>Competition, disease and parasitism.</td><td>Drought, flood and extreme weather.</td></tr>
    <tr><td>Typical influence</td><td>Often stronger at high density.</td><td>Can affect populations at low or high density.</td></tr>
  </table>

  <h3>3.10. Age Structure</h3>
  <p>Age structure describes the proportion of individuals in different age groups within a population.</p>
  <p>In many ecological studies, individuals are grouped into:</p>
  <ol>
    <li><b>Pre-reproductive individuals:</b> Individuals that have not yet reached reproductive maturity.</li>
    <li><b>Reproductive individuals:</b> Individuals capable of reproduction.</li>
    <li><b>Post-reproductive individuals:</b> Individuals beyond the usual reproductive age.</li>
  </ol>

  <p><b>Importance of age structure:</b></p>
  <ul>
    <li>Helps predict future population growth.</li>
    <li>Shows the reproductive potential of a population.</li>
    <li>Helps identify population decline or recovery.</li>
    <li>Supports wildlife and conservation management.</li>
  </ul>

  <h3>3.11. Population Pyramids</h3>
  <p>A population pyramid is a graphical representation of the age and sex composition of a population. It is commonly used in human population studies, but age structure can also be examined in wildlife populations.</p>

  <p><b>Common forms:</b></p>
  <ul>
    <li><b>Expansive pyramid:</b> A broad base indicating a relatively large proportion of young individuals. It often suggests potential for future growth.</li>
    <li><b>Stationary pyramid:</b> A relatively balanced age distribution, suggesting a more stable population structure.</li>
    <li><b>Constrictive pyramid:</b> A narrower base indicating a smaller proportion of young individuals, which may suggest declining future population size.</li>
  </ul>

  <p>Population pyramids help planners understand age composition, reproductive trends and future resource needs.</p>

  <h3>3.12. Sex Ratio</h3>
  <p>Sex ratio refers to the relative proportion of males and females in a population.</p>
  <p><b>Formula:</b></p>
  <p>Sex Ratio = (Number of males / Number of females) × 100</p>
  <p><b>Example:</b> A wildlife population contains 120 males and 150 females.</p>
  <p>Sex ratio = (120 / 150) × 100 = 80 males per 100 females.</p>
  <p>Sex ratio can influence reproductive potential, mating systems and population growth.</p>

  <h3>3.13. Immigration and Emigration</h3>
  <p><b>Immigration</b> is the movement of individuals into a population from another area.</p>
  <p><b>Emigration</b> is the movement of individuals out of a population to another area.</p>
  <p>Both processes influence population size, genetic composition and geographical distribution.</p>

  <p><b>Example:</b> If 25 antelopes enter a protected area and 10 leave it, the net migration is:</p>
  <p>Net migration = Immigration - Emigration = 25 - 10 = +15.</p>
  <p>The population gains 15 individuals through migration.</p>

  <h3>3.14. Population Sampling Methods</h3>
  <p>It is often difficult or impossible to count every individual in a large population. Ecologists therefore use sampling methods to estimate population characteristics.</p>

  <h4>3.14.1. Quadrat Sampling</h4>
  <p>A quadrat is a square or rectangular frame used to define a known area for sampling plants or relatively stationary organisms.</p>
  <p><b>Procedure:</b></p>
  <ol>
    <li>Select a representative study area.</li>
    <li>Place quadrats randomly or systematically.</li>
    <li>Count the individuals or estimate percentage cover within each quadrat.</li>
    <li>Repeat the sampling at several locations.</li>
    <li>Calculate the mean density or frequency.</li>
  </ol>
  <p><b>Example:</b> Five quadrats of 1 square metre contain 8, 10, 12, 9 and 11 plants.</p>
  <p>Mean number per quadrat = (8 + 10 + 12 + 9 + 11) / 5 = 10 plants.</p>
  <p>Estimated density = 10 plants per square metre.</p>

  <h4>3.14.2. Transect Sampling</h4>
  <p>A transect is a line or belt placed across a habitat to study the distribution of organisms along an environmental gradient.</p>
  <p><b>Types:</b></p>
  <ul>
    <li><b>Line transect:</b> Organisms touching or occurring along a defined line are recorded.</li>
    <li><b>Belt transect:</b> Organisms within a strip of known width along a transect are recorded.</li>
  </ul>
  <p>Transects are useful for studying changes in vegetation from riverbanks to uplands or from forest edges to forest interiors.</p>

  <h4>3.14.3. Capture-Mark-Recapture</h4>
  <p>Capture-mark-recapture is a method used to estimate the size of mobile animal populations.</p>
  <p><b>Procedure:</b></p>
  <ol>
    <li>Capture an initial sample of animals.</li>
    <li>Mark the captured animals using a suitable, harmless method.</li>
    <li>Release them and allow time for them to mix with the population.</li>
    <li>Capture a second sample.</li>
    <li>Count how many individuals in the second sample are marked.</li>
    <li>Use the data to estimate total population size.</li>
  </ol>

  <p><b>Lincoln-Petersen estimator:</b></p>
  <p>N = (M × C) / R</p>
  <ul>
    <li>N = estimated total population size.</li>
    <li>M = number captured and marked in the first sample.</li>
    <li>C = total number captured in the second sample.</li>
    <li>R = number of marked individuals recaptured in the second sample.</li>
  </ul>

  <p><b>Example:</b></p>
  <p>First sample: 40 animals are captured, marked and released.</p>
  <p>Second sample: 50 animals are captured, of which 10 are marked.</p>
  <p>N = (40 × 50) / 10 = 200 animals.</p>
  <p>The estimated population size is 200 animals.</p>

  <p><b>Assumptions and limitations:</b></p>
  <ul>
    <li>The population should be approximately closed during the sampling period.</li>
    <li>Marks should not be lost or overlooked.</li>
    <li>Marking should not affect survival or the probability of recapture.</li>
    <li>Marked individuals should mix randomly with the population.</li>
    <li>All individuals should have a reasonably similar chance of capture.</li>
  </ul>
  <p>If these assumptions are violated, the estimate may be biased.</p>

  <h4>3.14.4. Direct and Indirect Counts</h4>
  <p><b>Direct counting:</b> Individuals are observed and counted directly. It may be suitable for visible plants, large animals or small populations.</p>
  <p><b>Indirect counting:</b> Population size is estimated using signs such as tracks, nests, burrows, droppings or calls. It is useful when animals are difficult to observe directly.</p>

  <h3>3.15. Survivorship and Mortality</h3>
  <p>Survivorship describes the proportion of individuals in a population that remain alive at different ages.</p>

  <p><b>Three idealized survivorship patterns:</b></p>
  <ul>
    <li><b>Type I:</b> High survival during early and middle life, followed by high mortality in old age. It is common in humans and many large mammals.</li>
    <li><b>Type II:</b> Approximately constant mortality risk across age groups. It is found in some birds and small mammals.</li>
    <li><b>Type III:</b> Very high mortality among young individuals, with relatively few survivors living much longer. It is common in many fish, plants and marine invertebrates.</li>
  </ul>

  <p>These are simplified patterns. Actual survival curves vary among species and environments.</p>

  <h3>3.16. Reproductive Strategies</h3>
  <p>Species differ in how they allocate energy to reproduction, growth and survival.</p>

  <p><b>Traditional r- and K-selection framework:</b></p>
  <ul>
    <li><b>r-selected characteristics:</b> Often include early reproduction, many offspring, relatively small offspring and limited parental care. These characteristics may be advantageous in variable or disturbed environments.</li>
    <li><b>K-selected characteristics:</b> Often include fewer offspring, greater investment in each offspring, later maturity and longer lifespans. These characteristics may be advantageous in relatively stable environments near carrying capacity.</li>
  </ul>
  <p>This framework is a simplified ecological model. Many species do not fit neatly into one category, and modern ecology recognizes a continuum of reproductive strategies.</p>

  <h3>3.17. Human Population Ecology</h3>
  <p>Human population ecology studies the size, distribution, growth and environmental effects of human populations.</p>
  <p><b>Major influences on human population change:</b></p>
  <ul>
    <li>Birth and fertility rates.</li>
    <li>Death and mortality rates.</li>
    <li>Migration.</li>
    <li>Healthcare and sanitation.</li>
    <li>Education and economic conditions.</li>
    <li>Food, water and housing availability.</li>
  </ul>

  <p><b>Environmental consequences of population growth may include:</b></p>
  <ul>
    <li>Increased demand for land, water and energy.</li>
    <li>Expansion of agriculture and settlements.</li>
    <li>Increased waste generation.</li>
    <li>Pressure on forests and wildlife habitats.</li>
    <li>Changes in resource consumption and pollution.</li>
  </ul>
  <p>Population size alone does not determine environmental impact. Consumption patterns, technology, inequality, governance and resource management also matter.</p>

  <h3>3.18. Population Ecology and Natural Resource Management in Ethiopia</h3>

  <h4>3.18.1. Wildlife Population Monitoring</h4>
  <p>Population surveys help conservation managers estimate wildlife abundance, identify population trends and assess the effectiveness of protected areas.</p>

  <h4>3.18.2. Sustainable Grazing</h4>
  <p>Livestock population size should be considered in relation to available forage, water and seasonal conditions. Excessive stocking can contribute to overgrazing, vegetation loss and land degradation.</p>

  <h4>3.18.3. Forest Regeneration</h4>
  <p>Population density and age structure of trees help forest managers understand regeneration, recruitment and long-term forest health.</p>

  <h4>3.18.4. Human Settlement and Land Use</h4>
  <p>Population distribution and growth influence demand for agricultural land, housing, infrastructure and water. Land-use planning can help balance human needs with ecosystem conservation.</p>

  <h4>3.18.5. Conservation of Endangered Species</h4>
  <p>Monitoring population size, sex ratio, age structure, birth rates and mortality helps identify species at risk and supports appropriate conservation interventions.</p>

  <h3>3.19. Common Misconceptions</h3>
  <ul>
    <li><b>Misconception:</b> Population means all organisms living in an ecosystem.<br><b>Correction:</b> A population consists of individuals of the same species in a defined area.</li>
    <li><b>Misconception:</b> Population density and population size mean the same thing.<br><b>Correction:</b> Size is the total number of individuals, while density is the number per unit area or volume.</li>
    <li><b>Misconception:</b> Exponential growth continues forever.<br><b>Correction:</b> Environmental limitations prevent unlimited growth in real ecosystems.</li>
    <li><b>Misconception:</b> Carrying capacity is always fixed.<br><b>Correction:</b> It changes with climate, resources, habitat condition and management.</li>
    <li><b>Misconception:</b> Every population has random dispersion.<br><b>Correction:</b> Populations may show clumped, uniform or random dispersion.</li>
    <li><b>Misconception:</b> Population growth is determined only by births and deaths.<br><b>Correction:</b> Immigration and emigration also influence population size.</li>
  </ul>

  <h3>3.20. Chapter Summary</h3>
  <ol>
    <li>Population ecology studies population size, density, distribution, structure, growth and regulation.</li>
    <li>Population size is the total number of individuals, whereas density is the number per unit area or volume.</li>
    <li>Population dispersion can be clumped, uniform or random.</li>
    <li>Births and immigration increase population size; deaths and emigration decrease it.</li>
    <li>Exponential growth produces a J-shaped curve under ideal conditions.</li>
    <li>Logistic growth produces an S-shaped curve as environmental limitations increase.</li>
    <li>Carrying capacity is the population size an environment can support over time under particular conditions.</li>
    <li>Density-dependent factors include competition and disease; density-independent factors include drought and flooding.</li>
    <li>Age structure and sex ratio provide information about population composition and reproductive potential.</li>
    <li>Quadrat, transect and capture-mark-recapture methods help estimate population characteristics.</li>
    <li>Population ecology supports wildlife conservation and sustainable resource management.</li>
  </ol>

  <h3>3.21. Multiple Choice Questions (MCQs)</h3>
  <p><b>Choose the single best answer.</b></p>
  <ol>
    <li>Population ecology primarily studies:
      <ol type="A"><li>Only individual behaviour</li><li>Population size, structure and dynamics</li><li>Only soil chemistry</li><li>Only climate classification</li></ol>
      <p><b>Answer: B.</b> Population ecology investigates population characteristics and their changes over time.</p>
    </li>
    <li>A population consists of:
      <ol type="A"><li>Different species in a forest</li><li>Individuals of the same species in a defined area</li><li>All ecosystems on Earth</li><li>Only plants of different species</li></ol>
      <p><b>Answer: B.</b> A population consists of members of the same species living in a particular area.</p>
    </li>
    <li>Population density is:
      <ol type="A"><li>Total births only</li><li>Individuals per unit area or volume</li><li>Total deaths only</li><li>Number of species in a community</li></ol>
      <p><b>Answer: B.</b> Density expresses abundance relative to a defined area or volume.</p>
    </li>
    <li>Which dispersion pattern is characterized by individuals occurring in groups?
      <ol type="A"><li>Uniform</li><li>Random</li><li>Clumped</li><li>Regular</li></ol>
      <p><b>Answer: C.</b> Clumped dispersion occurs when individuals are concentrated in groups or patches.</p>
    </li>
    <li>Territorial behaviour commonly leads to:
      <ol type="A"><li>Uniform dispersion</li><li>Clumped dispersion only</li><li>Random dispersion always</li><li>No dispersion pattern</li></ol>
      <p><b>Answer: A.</b> Territoriality can maintain relatively regular spacing between individuals.</p>
    </li>
    <li>Which process increases population size?
      <ol type="A"><li>Death</li><li>Emigration</li><li>Immigration</li><li>Predation</li></ol>
      <p><b>Answer: C.</b> Immigration adds individuals to a population.</p>
    </li>
    <li>Which process decreases population size?
      <ol type="A"><li>Birth</li><li>Immigration</li><li>Emigration</li><li>Recruitment</li></ol>
      <p><b>Answer: C.</b> Emigration removes individuals from the population.</p>
    </li>
    <li>The exponential growth curve is:
      <ol type="A"><li>S-shaped</li><li>J-shaped</li><li>U-shaped</li><li>Always horizontal</li></ol>
      <p><b>Answer: B.</b> Exponential population growth produces a J-shaped curve.</p>
    </li>
    <li>The logistic growth curve is:
      <ol type="A"><li>J-shaped</li><li>S-shaped</li><li>V-shaped</li><li>Perfectly straight</li></ol>
      <p><b>Answer: B.</b> Logistic growth slows as environmental resistance increases.</p>
    </li>
    <li>In the logistic growth equation, K represents:
      <ol type="A"><li>Birth rate</li><li>Death rate</li><li>Carrying capacity</li><li>Immigration</li></ol>
      <p><b>Answer: C.</b> K represents the environment's carrying capacity.</p>
    </li>
    <li>Which is a density-dependent factor?
      <ol type="A"><li>Drought</li><li>Flood</li><li>Competition</li><li>Earthquake</li></ol>
      <p><b>Answer: C.</b> Competition generally becomes stronger as population density increases.</p>
    </li>
    <li>Which is a density-independent factor?
      <ol type="A"><li>Territoriality</li><li>Competition</li><li>Drought</li><li>Density-related disease transmission</li></ol>
      <p><b>Answer: C.</b> Drought can affect populations regardless of their density.</p>
    </li>
    <li>Which method is especially suitable for estimating mobile animal populations?
      <ol type="A"><li>Quadrat sampling</li><li>Capture-mark-recapture</li><li>Soil profiling</li><li>Soil sieving</li></ol>
      <p><b>Answer: B.</b> Capture-mark-recapture is commonly used for mobile animals.</p>
    </li>
    <li>Which sampling method is commonly used for plants?
      <ol type="A"><li>Quadrat sampling</li><li>Blood sampling</li><li>Mark-recapture only</li><li>Sound recording only</li></ol>
      <p><b>Answer: A.</b> Quadrats define known areas for sampling plants and stationary organisms.</p>
    </li>
    <li>A transect is useful for studying:
      <ol type="A"><li>Only laboratory chemicals</li><li>Distribution along an environmental gradient</li><li>Only genetic mutations</li><li>Only animal age</li></ol>
      <p><b>Answer: B.</b> Transects record changes in organisms across space or environmental gradients.</p>
    </li>
    <li>A population contains 200 individuals in 10 hectares. What is its density?
      <ol type="A"><li>2 individuals/ha</li><li>10 individuals/ha</li><li>20 individuals/ha</li><li>200 individuals/ha</li></ol>
      <p><b>Answer: C.</b> Density = 200 / 10 = 20 individuals per hectare.</p>
    </li>
    <li>Which age group is capable of reproduction?
      <ol type="A"><li>Pre-reproductive</li><li>Reproductive</li><li>Post-reproductive only</li><li>Newborn only</li></ol>
      <p><b>Answer: B.</b> Reproductive individuals have reached reproductive maturity.</p>
    </li>
    <li>Type III survivorship is characterized by:
      <ol type="A"><li>Low mortality at young ages</li><li>High mortality among young individuals</li><li>Equal survival at every age in all species</li><li>No reproduction</li></ol>
      <p><b>Answer: B.</b> Many young individuals die, while a smaller proportion survive to adulthood.</p>
    </li>
    <li>Population overshoot occurs when:
      <ol type="A"><li>Population temporarily exceeds carrying capacity</li><li>All individuals emigrate</li><li>Births stop permanently</li><li>Density becomes zero</li></ol>
      <p><b>Answer: A.</b> Overshoot means population size temporarily exceeds the environment's carrying capacity.</p>
    </li>
    <li>Which equation represents exponential population growth?
      <ol type="A"><li>dN/dt = rN</li><li>dN/dt = K/N</li><li>N = B - D only</li><li>dN/dt = 0 always</li></ol>
      <p><b>Answer: A.</b> The exponential model is dN/dt = rN.</p>
    </li>
    <li>In capture-mark-recapture, R represents:
      <ol type="A"><li>Number initially marked</li><li>Total second capture</li><li>Marked individuals recaptured</li><li>Total births</li></ol>
      <p><b>Answer: C.</b> R is the number of marked animals found in the second sample.</p>
    </li>
    <li>Which is an example of clumped dispersion?
      <ol type="A"><li>Animals gathering in herds</li><li>Equal spacing caused by territoriality</li><li>Completely independent placement</li><li>Uniform crop spacing</li></ol>
      <p><b>Answer: A.</b> Herds represent individuals grouped together.</p>
    </li>
    <li>When births equal deaths and there is no migration, the population:
      <ol type="A"><li>Must double</li><li>Has no net numerical change</li><li>Must become extinct</li><li>Must exceed carrying capacity</li></ol>
      <p><b>Answer: B.</b> Births and deaths cancel each other in the population balance.</p>
    </li>
    <li>Which population characteristic describes the proportion of males and females?
      <ol type="A"><li>Density</li><li>Sex ratio</li><li>Dispersion</li><li>Carrying capacity</li></ol>
      <p><b>Answer: B.</b> Sex ratio compares the numbers of males and females.</p>
    </li>
    <li>Which statement about carrying capacity is correct?
      <ol type="A"><li>It never changes</li><li>It depends on environmental conditions and resources</li><li>It is always equal to population size</li><li>It applies only to humans</li></ol>
      <p><b>Answer: B.</b> Carrying capacity varies with resources, habitat and environmental conditions.</p>
    </li>
  </ol>

  <h3>3.22. True or False Questions</h3>
  <ol>
    <li>Population size is the total number of individuals in a population. <b>True.</b></li>
    <li>Population density and population size are identical. <b>False.</b> Density is measured per unit area or volume.</li>
    <li>Clumped dispersion is common in nature. <b>True.</b></li>
    <li>Immigration decreases population size. <b>False.</b> Immigration adds individuals.</li>
    <li>Exponential growth produces a J-shaped curve. <b>True.</b></li>
    <li>Logistic growth considers environmental limitations. <b>True.</b></li>
    <li>Carrying capacity is always constant. <b>False.</b> It changes with environmental conditions.</li>
    <li>Competition is commonly density-dependent. <b>True.</b></li>
    <li>Drought is generally density-independent. <b>True.</b></li>
    <li>Quadrat sampling is useful for studying plants. <b>True.</b></li>
    <li>Capture-mark-recapture is commonly used for mobile animals. <b>True.</b></li>
    <li>Emigration adds individuals to a population. <b>False.</b> Emigration removes individuals.</li>
  </ol>

  <h3>3.23. Numerical Practice Questions</h3>
  <p><b>Question 1:</b> A forest contains 600 trees in 30 hectares. Calculate population density.</p>
  <p><b>Solution:</b> Density = 600 / 30 = 20 trees per hectare.</p>

  <p><b>Question 2:</b> A population has 1,000 individuals. During a year, 150 births and 90 deaths occur. There is no migration. Calculate the final population size.</p>
  <p><b>Solution:</b> Final population = 1,000 + 150 - 90 = 1,060 individuals.</p>

  <p><b>Question 3:</b> A population has 500 individuals. During a period, 50 births and 25 deaths occur. Calculate the birth and death rates as percentages of the initial population.</p>
  <p><b>Solution:</b> Birth rate = (50 / 500) × 100 = 10%. Death rate = (25 / 500) × 100 = 5%.</p>

  <p><b>Question 4:</b> In a capture-mark-recapture study, 60 animals are marked initially. In the second sample, 80 animals are captured, of which 20 are marked. Estimate population size.</p>
  <p><b>Solution:</b> N = (M × C) / R = (60 × 80) / 20 = 240 animals.</p>

  <p><b>Question 5:</b> A population begins with 200 individuals. Its intrinsic growth rate is 0.1 per year. Estimate the population after 10 years using exponential growth.</p>
  <p><b>Solution:</b> Nt = N0e^(rt) = 200e^(0.1 × 10) = 200e^1 ≈ 544 individuals.</p>

  <h3>3.24. Short-Answer Questions</h3>
  <ol>
    <li>Define population ecology.</li>
    <li>Differentiate population size and population density.</li>
    <li>Describe the three population dispersion patterns.</li>
    <li>Explain the four processes that influence population size.</li>
    <li>Define birth rate and death rate.</li>
    <li>Explain exponential population growth and its assumptions.</li>
    <li>Describe logistic population growth.</li>
    <li>Define carrying capacity and explain five factors that influence it.</li>
    <li>Differentiate density-dependent and density-independent factors.</li>
    <li>Explain the importance of age structure and sex ratio.</li>
    <li>Describe quadrat and transect sampling.</li>
    <li>Explain capture-mark-recapture and its assumptions.</li>
    <li>Differentiate immigration and emigration.</li>
    <li>Explain Type I, Type II and Type III survivorship.</li>
    <li>Discuss the importance of population monitoring in natural resource management.</li>
  </ol>

  <h3>3.25. Essay Questions</h3>
  <ol>
    <li>Discuss the major characteristics of populations and explain their ecological importance.</li>
    <li>Compare exponential and logistic population growth models, including their equations, assumptions and growth curves.</li>
    <li>Explain the major mechanisms of population regulation and distinguish density-dependent from density-independent factors.</li>
    <li>Discuss the different population sampling methods and explain their advantages and limitations.</li>
    <li>Explain the importance of population ecology in wildlife conservation and sustainable grazing management in Ethiopia.</li>
    <li>Discuss how human population growth and resource consumption influence environmental sustainability.</li>
  </ol>

  <h3>3.26. Important Examination Points</h3>
  <ul>
    <li>Population = individuals of the same species in a defined area.</li>
    <li>Density = number of individuals divided by area or volume.</li>
    <li>Know clumped, uniform and random dispersion.</li>
    <li>Remember: births and immigration increase population size; deaths and emigration decrease it.</li>
    <li>Exponential model: dN/dt = rN.</li>
    <li>Logistic model: dN/dt = rN(1 - N/K).</li>
    <li>Know the meaning of carrying capacity (K).</li>
    <li>Know density-dependent and density-independent factors.</li>
    <li>Understand age structure, sex ratio and survivorship curves.</li>
    <li>Memorize quadrat, transect and capture-mark-recapture methods.</li>
    <li>Practise numerical questions involving density, population change and capture-mark-recapture.</li>
  </ul>

  <h3>3.27. Key Terms and Definitions</h3>
  <ul>
    <li><b>Population:</b> Individuals of the same species living in a defined area at a particular time.</li>
    <li><b>Population size:</b> Total number of individuals in a population.</li>
    <li><b>Population density:</b> Number of individuals per unit area or volume.</li>
    <li><b>Dispersion:</b> Spatial arrangement of individuals in a population.</li>
    <li><b>Birth rate:</b> Number of births relative to population size and time.</li>
    <li><b>Death rate:</b> Number of deaths relative to population size and time.</li>
    <li><b>Immigration:</b> Movement into a population.</li>
    <li><b>Emigration:</b> Movement out of a population.</li>
    <li><b>Exponential growth:</b> Population growth at a constant per capita rate under ideal conditions.</li>
    <li><b>Logistic growth:</b> Population growth that slows as environmental limitations increase.</li>
    <li><b>Carrying capacity:</b> Population size an environment can support over time under particular conditions.</li>
    <li><b>Population overshoot:</b> Temporary increase above carrying capacity.</li>
    <li><b>Age structure:</b> Distribution of individuals among age groups.</li>
    <li><b>Sex ratio:</b> Relative proportion of males and females.</li>
    <li><b>Survivorship:</b> Pattern of survival across age groups.</li>
    <li><b>Quadrat:</b> A defined sampling frame used to study organisms in a known area.</li>
    <li><b>Transect:</b> A line or strip used to study organisms across a habitat.</li>
    <li><b>Capture-mark-recapture:</b> A method for estimating mobile animal population size.</li>
  </ul>
  `;

  const chapters = notesData.ecology.chapters || [];

  if (!chapters[2]) {
    chapters[2] = { title: "", content: "" };
  }

  chapters[2].title = "Chapter 3: Population Ecology";
  chapters[2].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 3 loaded successfully.");
})();
