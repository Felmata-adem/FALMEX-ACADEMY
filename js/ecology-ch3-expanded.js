(() => {
  if (typeof notesData === "undefined" || !notesData.ecology) {
    console.error("FALMEX ACADEMY: Ecology course data was not found.");
    return;
  }

  notesData.ecology.chapters[2] = {
    title: "Chapter 3: Population Ecology",
    content: `
<h2>CHAPTER 3: POPULATION ECOLOGY</h2>

<h3>Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define population ecology and explain the characteristics of populations.</li>
<li>Differentiate population size, density, distribution and dispersion.</li>
<li>Explain natality, mortality, immigration and emigration.</li>
<li>Describe exponential and logistic population growth.</li>
<li>Explain carrying capacity and environmental resistance.</li>
<li>Interpret age structures and survivorship curves.</li>
<li>Compare density-dependent and density-independent factors.</li>
<li>Apply population sampling methods and population models.</li>
</ul>

<h3>3.1. Introduction to Population Ecology</h3>
<p><b>Population ecology</b> is the branch of ecology that studies populations, their characteristics, distribution, abundance, changes in size, interactions with the environment and mechanisms regulating their growth.</p>

<p>A <b>population</b> is a group of individuals of the same species living in a particular geographical area at a particular time and having the potential to interact and reproduce.</p>

<p>Examples include:</p>
<ul>
<li>All tilapia fish of the same species living in a particular lake.</li>
<li>All acacia trees of one species within a forest.</li>
<li>All humans living in a defined town at a given time.</li>
<li>A population of grasshoppers occupying a particular grassland.</li>
</ul>

<p><b>Important distinction:</b> A population consists of members of one species. A community consists of populations of different species living and interacting in an area.</p>

<h3>3.2. Characteristics of Populations</h3>
<p>Some ecological characteristics describe a population rather than an individual organism.</p>

<h4>3.2.1. Population Size</h4>
<p>Population size (N) is the total number of individuals belonging to a population at a particular time.</p>
<p>For example, if a forest contains 500 individuals of a particular tree species, its population size is 500.</p>

<h4>3.2.2. Population Density</h4>
<p><b>Population density</b> is the number of individuals per unit area or volume.</p>
<p><b>Formula:</b></p>
<p><code>Population density = Number of individuals / Area or volume</code></p>
<p><b>Example:</b> A grassland of 10 hectares contains 200 rabbits.</p>
<p>Density = 200 / 10 = <b>20 rabbits per hectare</b>.</p>
<p>Population density may be:</p>
<ul>
<li><b>Crude density:</b> Number of individuals per total area or volume.</li>
<li><b>Ecological density:</b> Number of individuals per actual usable habitat area.</li>
</ul>

<h4>3.2.3. Population Distribution and Dispersion</h4>
<p>Dispersion describes how individuals are spaced relative to one another within a population.</p>

<p><b>A. Clumped dispersion</b></p>
<p>Individuals occur in groups or patches. It is common where resources are unevenly distributed, organisms live socially, or reproduction produces groups of offspring.</p>
<p>Examples: schools of fish, herds of elephants, and plants growing around water sources.</p>

<p><b>B. Uniform dispersion</b></p>
<p>Individuals are distributed at relatively equal distances from one another. It may result from territorial behaviour or competition for resources.</p>
<p>Examples: nesting seabirds defending territories and some desert plants competing for water.</p>

<p><b>C. Random dispersion</b></p>
<p>Individuals are distributed without a predictable pattern. It may occur when resources are relatively uniform and interactions between individuals are weak.</p>
<p>Example: some wind-dispersed plants in suitable habitats.</p>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Pattern</th><th>Arrangement</th><th>Common cause</th></tr>
<tr><td>Clumped</td><td>Groups or patches</td><td>Uneven resources or social behaviour</td></tr>
<tr><td>Uniform</td><td>Regular spacing</td><td>Territoriality or competition</td></tr>
<tr><td>Random</td><td>No predictable spacing</td><td>Weak interactions and suitable uniform conditions</td></tr>
</table>

<h3>3.3. Population Structure</h3>

<h4>3.3.1. Age Structure</h4>
<p>Age structure is the distribution of individuals among different age groups in a population.</p>
<p>Ecologists commonly divide populations into:</p>
<ul>
<li><b>Pre-reproductive group:</b> Individuals not yet capable of reproduction.</li>
<li><b>Reproductive group:</b> Individuals capable of reproduction.</li>
<li><b>Post-reproductive group:</b> Individuals beyond the usual reproductive age.</li>
</ul>
<p>A population with many young individuals may have the potential for future growth, while a population with a large older proportion may experience slower growth or decline. Actual growth also depends on survival, fertility and environmental conditions.</p>

<h4>3.3.2. Sex Ratio</h4>
<p>Sex ratio is the proportion of males to females in a population. It can influence reproductive potential, particularly in species where reproduction requires individuals of different sexes.</p>

<h4>3.3.3. Population Pyramids</h4>
<p>Age-structure diagrams, often called population pyramids in human demography, show the relative sizes of age groups and may be separated by sex.</p>
<ul>
<li><b>Expansive structure:</b> Broad younger-age base, often associated with a growing population.</li>
<li><b>Stationary structure:</b> More similar proportions across several age groups, often associated with relatively stable population size.</li>
<li><b>Constrictive structure:</b> Narrower younger-age base, often associated with low birth rates and population ageing.</li>
</ul>

<h3>3.4. Population Change</h3>
<p>Population size changes through four main processes:</p>

<h4>3.4.1. Natality (Birth Rate)</h4>
<p>Natality is the production of new individuals through reproduction. It increases population size.</p>
<p><b>Crude birth rate:</b> Number of births per 1,000 individuals in a population per year.</p>
<p>In population ecology, natality may also be expressed as births per individual per unit time.</p>

<h4>3.4.2. Mortality (Death Rate)</h4>
<p>Mortality is the loss of individuals through death. It decreases population size.</p>
<p><b>Crude death rate:</b> Number of deaths per 1,000 individuals per year.</p>
<p>Causes of mortality include disease, predation, starvation, old age, extreme weather and accidents.</p>

<h4>3.4.3. Immigration</h4>
<p>Immigration is the movement of individuals into a population from another area. It increases population size.</p>

<h4>3.4.4. Emigration</h4>
<p>Emigration is the movement of individuals out of a population to another area. It decreases population size.</p>

<p><b>Population accounting equation:</b></p>
<p><code>Final population = Initial population + Births - Deaths + Immigration - Emigration</code></p>

<p><b>Worked example:</b></p>
<p>A population initially contains 800 individuals. During one year, 120 births, 50 deaths, 30 immigrants and 20 emigrants are recorded.</p>
<p>Final population = 800 + 120 - 50 + 30 - 20</p>
<p><b>Final population = 880 individuals.</b></p>
<p>The population increased by 80 individuals.</p>

<h3>3.5. Population Growth</h3>
<p>Population growth is the change in population size over time. It depends on birth rate, death rate, immigration and emigration.</p>

<h4>3.5.1. Intrinsic Rate of Natural Increase</h4>
<p>The intrinsic rate of natural increase (r) represents the per-capita rate of population increase under specified conditions, excluding migration.</p>
<p><code>r = b - d</code></p>
<p>Where:</p>
<ul>
<li><b>b</b> = per-capita birth rate.</li>
<li><b>d</b> = per-capita death rate.</li>
</ul>
<p>Interpretation:</p>
<ul>
<li>If r is positive, births exceed deaths and the population tends to grow.</li>
<li>If r is zero, births and deaths balance and the population tends to remain stable in the absence of migration.</li>
<li>If r is negative, deaths exceed births and the population tends to decline.</li>
</ul>

<h4>3.5.2. Exponential Growth</h4>
<p>Exponential growth occurs when a population increases at a constant per-capita rate under ideal or highly favourable conditions with effectively unlimited resources.</p>
<p>Its growth curve is typically J-shaped.</p>
<p><b>Continuous exponential growth equation:</b></p>
<p><code>dN/dt = rN</code></p>
<p>Where:</p>
<ul>
<li>N = population size.</li>
<li>t = time.</li>
<li>r = intrinsic rate of natural increase.</li>
<li>dN/dt = rate of population change.</li>
</ul>
<p><b>Integrated equation:</b></p>
<p><code>N(t) = N0 e^(rt)</code></p>
<p>N0 is the initial population size and e is the mathematical constant approximately 2.71828.</p>

<p><b>Example:</b> A population of 100 bacteria grows with r = 0.2 per hour. Under the continuous exponential model, after 3 hours:</p>
<p>N(t) = 100 × e^(0.2 × 3)</p>
<p>N(t) = 100 × e^0.6 ≈ 182 individuals.</p>
<p>This is a mathematical model, not a guarantee that a real bacterial population can maintain ideal growth conditions.</p>

<h4>3.5.3. Logistic Growth</h4>
<p>Logistic growth occurs when population growth slows as resources become limited and environmental resistance increases.</p>
<p>Its curve is generally S-shaped, or sigmoid.</p>
<p><b>Logistic growth equation:</b></p>
<p><code>dN/dt = rN(1 - N/K)</code></p>
<p>Where:</p>
<ul>
<li>N = current population size.</li>
<li>r = intrinsic rate of increase.</li>
<li>K = carrying capacity.</li>
<li>(1 - N/K) = term representing the effect of population size relative to carrying capacity.</li>
</ul>
<p>When N is much smaller than K, growth can be rapid. As N approaches K, growth slows. At N = K, the model predicts zero net population growth.</p>

<h4>3.5.4. Phases of Logistic Growth</h4>
<ol>
<li><b>Initial or lag phase:</b> Population is small and growth may be slow.</li>
<li><b>Rapid growth phase:</b> Resources are relatively available and population increases quickly.</li>
<li><b>Decelerating phase:</b> Competition and other limiting factors increasingly slow growth.</li>
<li><b>Equilibrium phase:</b> Population fluctuates around carrying capacity under relatively stable conditions.</li>
</ol>

<h3>3.6. Carrying Capacity and Environmental Resistance</h3>
<p><b>Carrying capacity (K)</b> is the approximate maximum population size that an environment can sustain over time under particular environmental conditions.</p>
<p>Carrying capacity is not always fixed. It can change with climate, resource availability, habitat quality, disease, disturbance and human activities.</p>

<p><b>Environmental resistance</b> refers to the combined factors that limit population growth and prevent a population from increasing indefinitely.</p>
<p>Examples include:</p>
<ul>
<li>Limited food and water.</li>
<li>Limited living space and shelter.</li>
<li>Competition.</li>
<li>Predation.</li>
<li>Parasitism and disease.</li>
<li>Unfavourable climatic conditions.</li>
</ul>

<p><b>Biotic potential</b> is the maximum reproductive capacity of a population under ideal conditions. It varies among species and is influenced by reproductive age, number of offspring and frequency of reproduction.</p>

<p><b>Remember the difference:</b> Biotic potential describes the capacity for population increase, while environmental resistance describes factors that restrict that increase.</p>

<h3>3.7. Population Doubling Time</h3>
<p>Doubling time is the time required for a population to become twice its original size, assuming a constant growth rate.</p>
<p>For continuous exponential growth:</p>
<p><code>Doubling time = ln(2) / r ≈ 0.693 / r</code></p>
<p><b>Example:</b> If r = 0.05 per year:</p>
<p>Doubling time = 0.693 / 0.05 = 13.86 years.</p>
<p>This approximation assumes a constant exponential growth rate.</p>

<h3>3.8. Life Tables</h3>
<p>A life table is a systematic summary of survival and mortality in a population at different ages or life stages.</p>
<p>Life tables help ecologists estimate life expectancy, survival probabilities and age-specific mortality.</p>

<p>Common life-table terms include:</p>
<ul>
<li><b>Age interval:</b> A defined period or age class.</li>
<li><b>Survivorship (lx):</b> Proportion or number surviving to a particular age, depending on the table's convention.</li>
<li><b>Mortality (dx):</b> Number dying during an age interval.</li>
<li><b>Survival rate:</b> Proportion surviving from one age interval to the next.</li>
<li><b>Life expectancy:</b> Average expected remaining lifespan at a particular age under the life-table conditions.</li>
</ul>

<h3>3.9. Survivorship Curves</h3>
<p>A survivorship curve represents the pattern of survival in a population across age groups.</p>

<h4>Type I</h4>
<p>Mortality is relatively low during early and middle life, but rises sharply in old age. It is common in some large mammals, including humans in populations with high survival through early life.</p>

<h4>Type II</h4>
<p>The probability of dying is relatively constant across age groups. It is observed in some birds, small mammals and other organisms, although patterns vary by species and environment.</p>

<h4>Type III</h4>
<p>Mortality is very high during early life, but individuals that survive the early stages may live much longer. It is common among many fish, marine invertebrates and plants that produce numerous offspring or seeds.</p>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Curve</th><th>Mortality pattern</th><th>Examples</th></tr>
<tr><td>Type I</td><td>Low early mortality, high late mortality</td><td>Humans, some large mammals</td></tr>
<tr><td>Type II</td><td>Relatively constant mortality</td><td>Some birds and small mammals</td></tr>
<tr><td>Type III</td><td>Very high early mortality</td><td>Many fish, plants and marine invertebrates</td></tr>
</table>

<h3>3.10. Reproductive Strategies: r-Selected and K-Selected Models</h3>
<p>Ecologists have used r/K selection as a simplified framework for describing contrasting life-history patterns. Real organisms do not always fit neatly into either category.</p>

<h4>r-Selected Characteristics</h4>
<ul>
<li>Often produce many offspring.</li>
<li>Often have relatively early reproduction.</li>
<li>May provide limited parental care.</li>
<li>Can be favoured in disturbed or unpredictable environments.</li>
<li>Many offspring may experience high juvenile mortality.</li>
</ul>
<p>Examples often used in introductory ecology include many insects, weeds and small organisms with rapid reproduction.</p>

<h4>K-Selected Characteristics</h4>
<ul>
<li>Often produce fewer offspring.</li>
<li>May reproduce later.</li>
<li>Often invest more resources in individual offspring.</li>
<li>Can be favoured in relatively stable environments where populations are near carrying capacity.</li>
<li>Offspring may receive substantial parental care.</li>
</ul>
<p>Examples often used include elephants, whales and some large mammals.</p>

<h3>3.11. Population Regulation</h3>
<p>Population regulation refers to ecological processes that influence population growth and abundance over time.</p>

<h4>3.11.1. Density-Dependent Factors</h4>
<p>Their effects often become stronger as population density increases.</p>
<ul>
<li><b>Competition:</b> Individuals compete for food, water, light, nesting sites or territory.</li>
<li><b>Disease:</b> Crowding can increase contact and transmission of infectious agents.</li>
<li><b>Parasitism:</b> High host density may favour parasite transmission.</li>
<li><b>Predation:</b> Predator effects may change with prey abundance and predator response.</li>
<li><b>Territoriality:</b> Limited territories may restrict the number of individuals that can occupy an area.</li>
</ul>

<h4>3.11.2. Density-Independent Factors</h4>
<p>These factors can affect populations regardless of their density, although the actual impact may still vary.</p>
<ul>
<li>Drought.</li>
<li>Flooding.</li>
<li>Frost and extreme temperatures.</li>
<li>Storms and fires.</li>
<li>Volcanic eruptions.</li>
<li>Some forms of pollution and habitat destruction.</li>
</ul>

<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Density-dependent</th><th>Density-independent</th></tr>
<tr><td>Effect often increases with population density</td><td>Can affect populations at different densities</td></tr>
<tr><td>Competition, disease and territoriality</td><td>Drought, floods and extreme weather</td></tr>
<tr><td>Often associated with biological interactions</td><td>Often associated with physical or chemical disturbances</td></tr>
</table>

<h3>3.12. Population Fluctuations and Cycles</h3>
<p>Population size rarely remains perfectly constant. It may rise and fall because of resource availability, predators, disease, climate, migration and other ecological processes.</p>
<ul>
<li><b>Population fluctuation:</b> A change in population size over time.</li>
<li><b>Population cycle:</b> A repeated pattern of increase and decrease over time.</li>
<li><b>Seasonal variation:</b> Changes associated with seasons, such as rainfall or temperature.</li>
<li><b>Migration:</b> Movement of organisms from one region to another, often involving regular or seasonal movement.</li>
<li><b>Dispersal:</b> Movement away from the place of birth or from an existing population area.</li>
</ul>

<h3>3.13. Methods of Estimating Population Size</h3>
<p>Counting every organism is not always possible. Ecologists therefore use sampling methods to estimate abundance and density.</p>

<h4>3.13.1. Quadrat Sampling</h4>
<p>A quadrat is a square or rectangular frame used to sample organisms within a known area. It is commonly used for plants and slow-moving or stationary organisms.</p>
<p>Basic procedure:</p>
<ol>
<li>Define the study area.</li>
<li>Choose a suitable quadrat size.</li>
<li>Place quadrats randomly or systematically according to the study design.</li>
<li>Count the organisms inside each quadrat.</li>
<li>Calculate average density from the samples.</li>
<li>Estimate the total population where appropriate.</li>
</ol>
<p><b>Example:</b> Five quadrats of 1 m² contain 4, 6, 5, 3 and 7 plants.</p>
<p>Mean number per quadrat = (4 + 6 + 5 + 3 + 7) / 5 = 5 plants/m².</p>
<p>If the suitable habitat covers 100 m² and the sample is representative, estimated population = 5 × 100 = 500 plants.</p>
<p><b>Limitations:</b> Results may be biased by poor placement, unsuitable quadrat size, patchy distribution or incorrect identification.</p>

<h4>3.13.2. Transect Sampling</h4>
<p>A transect is a line or belt across a habitat along which organisms are recorded.</p>
<ul>
<li><b>Line transect:</b> Organisms touching or occurring along a line are recorded.</li>
<li><b>Belt transect:</b> Organisms within a strip of defined width are recorded.</li>
</ul>
<p>Transects are useful for studying changes in species abundance across environmental gradients, such as from a riverbank to dry land.</p>

<h4>3.13.3. Mark-Recapture Method</h4>
<p>Mark-recapture is used to estimate the size of mobile animal populations.</p>
<p>Basic steps:</p>
<ol>
<li>Capture an initial sample of individuals.</li>
<li>Count and harmlessly mark them.</li>
<li>Release them and allow them to mix with the population.</li>
<li>Capture a second sample.</li>
<li>Count how many in the second sample carry marks.</li>
</ol>

<p><b>Lincoln-Petersen estimator:</b></p>
<p><code>N ≈ (M × C) / R</code></p>
<p>Where:</p>
<ul>
<li>N = estimated total population size.</li>
<li>M = number marked in the first sample.</li>
<li>C = total individuals captured in the second sample.</li>
<li>R = marked individuals recaptured in the second sample.</li>
</ul>

<p><b>Worked example:</b></p>
<p>First sample: 40 fish are captured and marked. Second sample: 50 fish are captured, of which 10 are marked.</p>
<p>N ≈ (40 × 50) / 10</p>
<p><b>Estimated population = 200 fish.</b></p>

<p><b>Important assumptions:</b></p>
<ul>
<li>The population is approximately closed during sampling, with little birth, death, immigration or emigration.</li>
<li>Marks are retained and correctly recognized.</li>
<li>Marking does not substantially affect survival or capture probability.</li>
<li>Marked individuals mix randomly with unmarked individuals.</li>
<li>Individuals have approximately equal chances of capture.</li>
</ul>
<p>Violations of these assumptions can make estimates biased. When R is very small, the estimate can be particularly unstable.</p>

<h3>3.14. Human Population Ecology</h3>
<p>Human population ecology studies human population size, distribution, structure, growth and relationships with environmental resources.</p>

<h4>3.14.1. Human Population Growth</h4>
<p>Human population change is influenced by fertility, mortality, migration, health care, education, economic conditions, culture, technology and public policy.</p>

<h4>3.14.2. Demographic Transition Model</h4>
<p>The demographic transition model describes a historical pattern in which birth and death rates change as societies undergo social and economic development. The exact timing and pathway differ among countries.</p>
<ol>
<li><b>Stage 1: High stationary.</b> Birth and death rates are both high, so long-term growth is generally slow.</li>
<li><b>Stage 2: Early expanding.</b> Death rates decline while birth rates remain high, causing rapid population growth.</li>
<li><b>Stage 3: Late expanding.</b> Birth rates begin to decline, slowing population growth.</li>
<li><b>Stage 4: Low stationary.</b> Both birth and death rates are relatively low, and population growth is often slow.</li>
<li><b>Stage 5: Possible decline.</b> In some interpretations, birth rates remain below replacement level and population size may decline without sufficient immigration.</li>
</ol>

<h3>3.15. Importance of Population Ecology in Natural Resource Management</h3>
<p>Population ecology supports responsible management of natural resources in several ways:</p>
<ul>
<li><b>Wildlife conservation:</b> Estimating population size and identifying declining species.</li>
<li><b>Forest management:</b> Monitoring tree regeneration, density and age structure.</li>
<li><b>Fisheries:</b> Estimating fish abundance and setting sustainable harvest levels.</li>
<li><b>Agriculture:</b> Understanding pest population growth and biological control.</li>
<li><b>Rangeland management:</b> Monitoring livestock and wild herbivore populations in relation to carrying capacity.</li>
<li><b>Public health:</b> Studying the population dynamics of disease vectors and hosts.</li>
<li><b>Habitat restoration:</b> Evaluating whether restored habitats support population recovery.</li>
</ul>

<h3>3.16. Key Terms and Definitions</h3>
<ul>
<li><b>Population:</b> Individuals of the same species living in a defined area at a particular time.</li>
<li><b>Population ecology:</b> Study of population abundance, structure, distribution and dynamics.</li>
<li><b>Population size:</b> Total number of individuals.</li>
<li><b>Population density:</b> Number of individuals per unit area or volume.</li>
<li><b>Dispersion:</b> Spatial arrangement of individuals.</li>
<li><b>Natality:</b> Production of new individuals.</li>
<li><b>Mortality:</b> Death of individuals.</li>
<li><b>Immigration:</b> Movement into a population.</li>
<li><b>Emigration:</b> Movement out of a population.</li>
<li><b>Carrying capacity:</b> Population size an environment can sustain over time under specified conditions.</li>
<li><b>Biotic potential:</b> Maximum reproductive capacity under ideal conditions.</li>
<li><b>Environmental resistance:</b> Factors that limit population increase.</li>
<li><b>Survivorship:</b> Survival of individuals to different ages.</li>
<li><b>Life table:</b> Summary of survival and mortality by age or life stage.</li>
<li><b>Quadrat:</b> Frame used to sample organisms in a known area.</li>
<li><b>Transect:</b> Line or strip used to record organisms across a habitat.</li>
<li><b>Mark-recapture:</b> Sampling technique for estimating mobile animal populations.</li>
</ul>

<h3>3.17. Important Formula Summary</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Concept</th><th>Formula</th></tr>
<tr><td>Population density</td><td>Number of individuals / Area</td></tr>
<tr><td>Population accounting</td><td>Nf = Ni + B - D + I - E</td></tr>
<tr><td>Natural increase</td><td>r = b - d</td></tr>
<tr><td>Exponential growth</td><td>dN/dt = rN</td></tr>
<tr><td>Exponential population size</td><td>N(t) = N0 e^(rt)</td></tr>
<tr><td>Logistic growth</td><td>dN/dt = rN(1 - N/K)</td></tr>
<tr><td>Doubling time</td><td>td ≈ 0.693/r</td></tr>
<tr><td>Mark-recapture</td><td>N ≈ MC/R</td></tr>
</table>

<h3>3.18. Common Examination Distinctions</h3>
<table border="1" cellpadding="7" cellspacing="0">
<tr><th>Term 1</th><th>Term 2</th><th>Main difference</th></tr>
<tr><td>Population</td><td>Community</td><td>One species vs populations of different species</td></tr>
<tr><td>Size</td><td>Density</td><td>Total individuals vs individuals per unit area or volume</td></tr>
<tr><td>Immigration</td><td>Emigration</td><td>Movement in vs movement out</td></tr>
<tr><td>Natality</td><td>Mortality</td><td>Births vs deaths</td></tr>
<tr><td>Exponential growth</td><td>Logistic growth</td><td>Unlimited-resource model vs growth limited by carrying capacity</td></tr>
<tr><td>Biotic potential</td><td>Environmental resistance</td><td>Capacity to increase vs factors limiting increase</td></tr>
<tr><td>Density-dependent</td><td>Density-independent</td><td>Effect related to density vs effect not necessarily related to density</td></tr>
</table>

<h3>3.19. Chapter Review Questions</h3>
<ol>
<li>Define population ecology and explain its importance.</li>
<li>What are the major characteristics of a population?</li>
<li>Differentiate population size and population density with examples.</li>
<li>Describe clumped, uniform and random dispersion.</li>
<li>Explain the importance of age structure and sex ratio.</li>
<li>Discuss natality, mortality, immigration and emigration.</li>
<li>Explain the difference between exponential and logistic growth.</li>
<li>Define carrying capacity and discuss factors that influence it.</li>
<li>Explain biotic potential and environmental resistance.</li>
<li>What is a life table, and what information does it provide?</li>
<li>Compare the three survivorship curves.</li>
<li>Discuss density-dependent and density-independent factors.</li>
<li>Explain how quadrat and transect sampling are conducted.</li>
<li>Describe the mark-recapture method and its assumptions.</li>
<li>Explain the stages of the demographic transition model.</li>
</ol>

<h3>3.20. University-Level Multiple Choice Questions</h3>
<p><b>Choose the best answer. Read the explanations carefully because understanding the reason is more useful than memorizing a letter.</b></p>

<ol>
<li>A population is best defined as:
<br>A. All organisms in the world
<br>B. Individuals of one species living in a defined area at a particular time
<br>C. All species in a forest
<br>D. All non-living components of an ecosystem
<br><b>Answer: B.</b> A population consists of members of the same species occupying a defined area at a particular time.</li>

<li>Which characteristic is expressed as individuals per unit area?
<br>A. Population size
<br>B. Natality
<br>C. Population density
<br>D. Mortality
<br><b>Answer: C.</b> Density relates the number of individuals to the area or volume occupied.</li>

<li>Fish living in groups or schools show which dispersion pattern?
<br>A. Uniform
<br>B. Random
<br>C. Clumped
<br>D. Regularly isolated
<br><b>Answer: C.</b> Clumped dispersion occurs when individuals form groups or patches.</li>

<li>Which process increases population size through movement?
<br>A. Emigration
<br>B. Mortality
<br>C. Immigration
<br>D. Predation
<br><b>Answer: C.</b> Immigration adds individuals arriving from outside the population.</li>

<li>A population has 500 individuals, 80 births, 30 deaths, 20 immigrants and 10 emigrants. What is its final size?
<br>A. 520
<br>B. 540
<br>C. 560
<br>D. 600
<br><b>Answer: C.</b> 500 + 80 - 30 + 20 - 10 = 560.</li>

<li>Which growth model produces a J-shaped curve under ideal conditions?
<br>A. Logistic
<br>B. Exponential
<br>C. Declining
<br>D. Stationary
<br><b>Answer: B.</b> Exponential growth assumes a constant per-capita growth rate under effectively unlimited resources.</li>

<li>Which parameter represents carrying capacity?
<br>A. r
<br>B. N
<br>C. K
<br>D. t
<br><b>Answer: C.</b> K represents the approximate population size an environment can sustain over time.</li>

<li>When a population reaches K in the basic logistic model:
<br>A. Growth rate is zero
<br>B. Growth becomes infinite
<br>C. Birth rate must be zero
<br>D. Mortality must be zero
<br><b>Answer: A.</b> At N = K, the term (1 - N/K) becomes zero, so net growth is zero in the model.</li>

<li>Which is an example of a density-dependent factor?
<br>A. Drought
<br>B. Flood
<br>C. Competition
<br>D. Volcanic eruption
<br><b>Answer: C.</b> Competition often becomes stronger as more individuals use the same limited resources.</li>

<li>Which factor is generally classified as density-independent?
<br>A. Territorial competition
<br>B. Disease transmission in crowded populations
<br>C. Drought
<br>D. Competition for nesting sites
<br><b>Answer: C.</b> Drought can affect populations at both low and high densities.</li>

<li>Type III survivorship is characterized by:
<br>A. High survival in early life and high mortality in old age
<br>B. Constant mortality at all ages
<br>C. Very high early mortality
<br>D. No mortality
<br><b>Answer: C.</b> Many organisms produce numerous offspring, but only a small proportion survive early life.</li>

<li>Which sampling method is commonly used for estimating mobile animal populations?
<br>A. Quadrat only
<br>B. Mark-recapture
<br>C. Soil profiling
<br>D. pH measurement
<br><b>Answer: B.</b> Mark-recapture estimates abundance by comparing marked individuals with a later sample.</li>

<li>Forty animals are marked. Later, 60 animals are captured, including 12 marked animals. Estimate the population.
<br>A. 120
<br>B. 150
<br>C. 200
<br>D. 240
<br><b>Answer: C.</b> N ≈ (40 × 60) / 12 = 200.</li>

<li>Which term describes the maximum reproductive capacity under ideal conditions?
<br>A. Mortality
<br>B. Biotic potential
<br>C. Environmental resistance
<br>D. Carrying capacity
<br><b>Answer: B.</b> Biotic potential describes reproductive capacity under favourable conditions.</li>

<li>Which age group has not yet reached reproductive capability?
<br>A. Reproductive
<br>B. Post-reproductive
<br>C. Pre-reproductive
<br>D. Senescent only
<br><b>Answer: C.</b> The pre-reproductive group has not yet reached the usual reproductive stage.</li>

<li>Which method is particularly useful for studying vegetation changes along an environmental gradient?
<br>A. Transect sampling
<br>B. Blood sampling
<br>C. Marking fish
<br>D. Measuring population sex ratio only
<br><b>Answer: A.</b> Transects allow organisms to be recorded across changing habitat conditions.</li>

<li>If r is negative, the population's natural increase is:
<br>A. Positive
<br>B. Zero
<br>C. Negative
<br>D. Infinite
<br><b>Answer: C.</b> A negative r means the per-capita death rate exceeds the per-capita birth rate.</li>

<li>A population of 200 organisms occupies 25 hectares. Its density is:
<br>A. 5 per hectare
<br>B. 8 per hectare
<br>C. 25 per hectare
<br>D. 50 per hectare
<br><b>Answer: B.</b> 200 / 25 = 8 organisms per hectare.</li>

<li>Which demographic transition stage is associated with falling death rates while birth rates remain high?
<br>A. Stage 1
<br>B. Stage 2
<br>C. Stage 4
<br>D. Stage 5
<br><b>Answer: B.</b> In Stage 2, declining mortality with continued high fertility produces rapid growth.</li>

<li>In the logistic equation, the factor (1 - N/K) represents:
<br>A. The effect of population size relative to carrying capacity
<br>B. The total number of births
<br>C. The number of immigrants
<br>D. The age of the population
<br><b>Answer: A.</b> This term reduces growth as N approaches K.</li>
</ol>

<h3>3.21. Final Chapter Summary</h3>
<p>Population ecology explains how populations are structured, distributed and changed over time. Population size is influenced by births, deaths, immigration and emigration. Population growth may be exponential under ideal conditions or logistic when environmental limits operate. Carrying capacity, environmental resistance, age structure, survivorship and density-dependent regulation help explain population dynamics. Quadrat, transect and mark-recapture methods allow ecologists to estimate abundance. These concepts are essential for wildlife conservation, forestry, fisheries, agriculture, public health and sustainable natural resource management.</p>

<div class="note-box">
<h3>FALMEX ACADEMY – Examination Reminder</h3>
<p>Master these five areas before the examination:</p>
<ol>
<li>Population accounting equation and numerical problems.</li>
<li>Exponential versus logistic growth and their equations.</li>
<li>Carrying capacity, biotic potential and environmental resistance.</li>
<li>Three survivorship curves and density-dependent factors.</li>
<li>Quadrat, transect and mark-recapture sampling calculations.</li>
</ol>
<p><b>Study principle:</b> Understand the ecological process, practise the calculations, and explain why each answer is correct.</p>
</div>
`
  };

  console.log("FALMEX ACADEMY: Ecology Chapter 3 loaded successfully.");
})();
