
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data was not found.");
    return;
  }

  const content = `
  <h2>CHAPTER 4: COMMUNITY ECOLOGY AND SPECIES INTERACTIONS</h2>

  <h3>4.1. Learning Objectives</h3>
  <p>After studying this chapter, students should be able to:</p>
  <ul>
    <li>Define ecological community and distinguish it from a population.</li>
    <li>Explain community structure, composition and organization.</li>
    <li>Describe species richness, evenness and diversity.</li>
    <li>Identify dominant, keystone and foundation species.</li>
    <li>Explain major types of interspecific interactions.</li>
    <li>Discuss competition, predation, herbivory, parasitism and mutualism.</li>
    <li>Explain ecological niches and competitive exclusion.</li>
    <li>Describe food chains, food webs and ecological pyramids.</li>
    <li>Explain community stability, resistance and resilience.</li>
    <li>Apply community ecology to biodiversity conservation in Ethiopia.</li>
  </ul>

  <h3>4.2. Meaning and Definition of Ecological Community</h3>
  <p>An <b>ecological community</b> is an assemblage of populations of different species living and interacting in the same geographical area during a particular period.</p>
  <p>Members of a community interact through feeding, competition, predation, parasitism, mutualism and other ecological relationships.</p>

  <p><b>Examples:</b></p>
  <ul>
    <li>A forest community containing trees, shrubs, birds, insects, mammals, fungi and microorganisms.</li>
    <li>A grassland community containing grasses, herbivores, predators, insects and decomposers.</li>
    <li>An aquatic community containing algae, fish, aquatic plants, plankton and microorganisms.</li>
  </ul>

  <h3>4.3. Population versus Community</h3>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Population</th><th>Community</th></tr>
    <tr><td>Consists of individuals of one species.</td><td>Consists of populations of different species.</td></tr>
    <tr><td>Focuses on population size, density and growth.</td><td>Focuses on species composition, diversity and interactions.</td></tr>
    <tr><td>Example: all zebras of one species in an area.</td><td>Example: zebras, grasses, lions and other organisms in a grassland.</td></tr>
  </table>

  <h3>4.4. Characteristics of Ecological Communities</h3>

  <h4>4.4.1. Species Composition</h4>
  <p>Species composition refers to the identity and variety of species present in a community.</p>
  <p>Different habitats support different species because environmental conditions and biological interactions vary among locations.</p>

  <h4>4.4.2. Species Richness</h4>
  <p>Species richness is the total number of different species present in a community.</p>
  <p><b>Example:</b> If a forest contains 15 species of trees, 20 species of birds and 10 species of mammals, its total community richness cannot be calculated simply by adding these numbers if species overlap across groups. Each distinct species must be counted once.</p>
  <p>Species richness describes how many species occur, but does not show how abundant each species is.</p>

  <h4>4.4.3. Species Evenness</h4>
  <p>Species evenness describes how equally individuals are distributed among the different species in a community.</p>
  <p><b>Example:</b></p>
  <ul>
    <li>Community A contains four species, each with 25 individuals.</li>
    <li>Community B contains four species with 85, 5, 5 and 5 individuals.</li>
  </ul>
  <p>Both communities have four species and therefore equal richness, but Community A has greater evenness.</p>

  <h4>4.4.4. Species Diversity</h4>
  <p>Species diversity considers both species richness and species evenness. A community with many species and relatively balanced abundances generally has higher diversity than one dominated by a few species.</p>

  <p><b>Shannon-Wiener diversity index:</b></p>
  <p>H' = -Σ(pi × ln pi)</p>
  <ul>
    <li>H' = Shannon diversity index.</li>
    <li>pi = proportion of individuals belonging to species i.</li>
    <li>ln = natural logarithm.</li>
    <li>Σ = sum across all species.</li>
  </ul>

  <p><b>Example:</b> A community contains two species with 50 individuals each. The proportion of each species is 0.5.</p>
  <p>H' = -[(0.5 × ln 0.5) + (0.5 × ln 0.5)]</p>
  <p>H' ≈ 0.693.</p>
  <p>The index increases when species richness and/or evenness increases, although comparisons should use consistent sampling methods and effort.</p>

  <h3>4.5. Community Structure</h3>
  <p>Community structure describes how species are organized within a community, including their abundance, spatial arrangement, feeding relationships and ecological roles.</p>

  <h4>4.5.1. Vertical Stratification</h4>
  <p>Vertical stratification refers to the arrangement of organisms in different vertical layers of a habitat.</p>
  <p><b>Forest stratification may include:</b></p>
  <ol>
    <li><b>Emergent layer:</b> Very tall trees rising above the main canopy.</li>
    <li><b>Canopy layer:</b> Upper tree crowns forming a relatively continuous cover.</li>
    <li><b>Understory layer:</b> Smaller trees and shrubs beneath the canopy.</li>
    <li><b>Herbaceous layer:</b> Grasses, herbs and small plants near the ground.</li>
    <li><b>Forest floor:</b> Leaf litter, decomposers and soil organisms.</li>
  </ol>
  <p>Stratification provides different microhabitats and resources for different organisms.</p>

  <h4>4.5.2. Horizontal Zonation</h4>
  <p>Horizontal zonation refers to changes in community composition across geographical space or environmental gradients.</p>
  <p><b>Example:</b> Vegetation may change from wet riverbanks to dry upland slopes as soil moisture decreases.</p>

  <h4>4.5.3. Trophic Structure</h4>
  <p>Trophic structure describes feeding relationships among organisms in a community.</p>
  <ul>
    <li>Producers form the base of most food systems.</li>
    <li>Primary consumers feed on producers.</li>
    <li>Secondary consumers feed on primary consumers.</li>
    <li>Higher-level consumers feed on organisms at lower trophic levels.</li>
    <li>Decomposers break down dead organic material and recycle nutrients.</li>
  </ul>

  <h3>4.6. Ecological Roles of Species</h3>

  <h4>4.6.1. Dominant Species</h4>
  <p>A dominant species is a species that has a major influence on community structure because of its high abundance, large biomass or substantial ecological influence.</p>
  <p><b>Example:</b> A particular grass species may dominate a grassland by contributing most of its plant biomass.</p>

  <h4>4.6.2. Keystone Species</h4>
  <p>A keystone species has an ecological effect that is disproportionately large relative to its abundance or biomass.</p>
  <p>Removing a keystone species may cause major changes in community structure and species interactions.</p>
  <p><b>Example:</b> A predator may control the abundance of a dominant herbivore, allowing several plant species to coexist.</p>

  <h4>4.6.3. Foundation Species</h4>
  <p>A foundation species creates, maintains or strongly shapes a habitat and provides resources or physical structure for many other organisms.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Coral species that build coral reef structures.</li>
    <li>Trees that create forest habitats.</li>
    <li>Seagrasses that form underwater habitats.</li>
  </ul>

  <h4>4.6.4. Ecosystem Engineers</h4>
  <p>Ecosystem engineers are organisms that physically modify the environment and thereby create, maintain or change habitats for other organisms.</p>
  <p><b>Examples:</b> Beavers build dams that alter water flow, while earthworms modify soil structure through burrowing and feeding.</p>

  <h3>4.7. Interspecific and Intraspecific Interactions</h3>
  <p>Ecological interactions can occur among individuals of the same species or among individuals of different species.</p>

  <p><b>Intraspecific interactions:</b> Interactions among members of the same species.</p>
  <p>Examples include competition among members of a population for food, territory and mates, as well as cooperation in group defence.</p>

  <p><b>Interspecific interactions:</b> Interactions between individuals of different species.</p>
  <p>Examples include predation, mutualism, parasitism and competition between different species.</p>

  <h3>4.8. Major Types of Species Interactions</h3>
  <p>Species interactions are commonly described according to their effects on the two interacting species.</p>

  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Interaction</th><th>Species A</th><th>Species B</th><th>Meaning</th></tr>
    <tr><td>Mutualism</td><td>+</td><td>+</td><td>Both species benefit.</td></tr>
    <tr><td>Commensalism</td><td>+</td><td>0</td><td>One benefits while the other is not significantly affected.</td></tr>
    <tr><td>Parasitism</td><td>+</td><td>-</td><td>Parasite benefits while host is harmed.</td></tr>
    <tr><td>Predation</td><td>+</td><td>-</td><td>Predator benefits by consuming prey.</td></tr>
    <tr><td>Competition</td><td>-</td><td>-</td><td>Both experience reduced performance due to shared limited resources.</td></tr>
    <tr><td>Amensalism</td><td>-</td><td>0</td><td>One species is harmed while the other is not significantly affected.</td></tr>
    <tr><td>Neutralism</td><td>0</td><td>0</td><td>No measurable effect on either species under the conditions considered.</td></tr>
  </table>
  <p>The symbols +, - and 0 represent positive, negative and approximately neutral effects. Actual interactions may vary with environmental conditions.</p>

  <h3>4.9. Competition</h3>
  <p>Competition is an interaction in which organisms use the same limited resource, reducing the performance of one or both competitors.</p>
  <p>Resources involved in competition include food, water, light, nutrients, nesting sites, shelter and territory.</p>

  <h4>4.9.1. Intraspecific Competition</h4>
  <p>Intraspecific competition occurs among individuals of the same species.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Two male antelopes competing for access to mates.</li>
    <li>Young trees of the same species competing for sunlight.</li>
    <li>Livestock of the same species competing for pasture and water.</li>
  </ul>

  <h4>4.9.2. Interspecific Competition</h4>
  <p>Interspecific competition occurs between individuals of different species that use the same limited resources.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Different bird species competing for nesting cavities.</li>
    <li>Different plant species competing for soil moisture and sunlight.</li>
    <li>Different herbivore species competing for forage.</li>
  </ul>

  <h4>4.9.3. Mechanisms of Competition</h4>
  <ul>
    <li><b>Exploitation competition:</b> Species indirectly compete by consuming or using a shared limited resource.</li>
    <li><b>Interference competition:</b> One organism directly prevents another from accessing a resource through aggression, territorial defence or chemical inhibition.</li>
  </ul>

  <h3>4.10. Competitive Exclusion Principle</h3>
  <p>The competitive exclusion principle states that two species with identical ecological requirements cannot coexist indefinitely in a stable environment when they compete for the same limiting resource.</p>
  <p>Over time, one species may outcompete the other, or the species may reduce competition through resource partitioning or other ecological changes.</p>

  <p><b>Important conditions:</b></p>
  <ul>
    <li>The species must have strongly overlapping resource requirements.</li>
    <li>The same resource must be limiting.</li>
    <li>The environment must be sufficiently stable for competitive effects to operate over time.</li>
  </ul>
  <p>The principle does not mean that every pair of competing species must lead to extinction. Differences in resource use, habitat or activity can permit coexistence.</p>

  <h3>4.11. Resource Partitioning</h3>
  <p>Resource partitioning occurs when competing species use different portions, locations or times of a shared resource, reducing direct competition.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Bird species feeding on different parts of the same tree.</li>
    <li>Different herbivores feeding on plants of different heights.</li>
    <li>Predators hunting at different times of the day.</li>
    <li>Plant species developing different root depths.</li>
  </ul>
  <p>Resource partitioning can promote coexistence and contribute to community diversity.</p>

  <h3>4.12. Predation</h3>
  <p>Predation is an interaction in which one organism, the predator, captures, kills and consumes another organism, the prey.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Lions feeding on antelopes.</li>
    <li>Spiders capturing insects.</li>
    <li>Birds feeding on small insects.</li>
    <li>Fish consuming smaller aquatic organisms.</li>
  </ul>

  <h4>4.12.1. Ecological Importance of Predation</h4>
  <ul>
    <li>Regulates prey population size.</li>
    <li>Can prevent one prey species from becoming excessively abundant.</li>
    <li>May influence prey behaviour and habitat use.</li>
    <li>Can maintain species diversity in some communities.</li>
    <li>Transfers energy from prey to predators.</li>
  </ul>

  <h4>4.12.2. Predator Adaptations</h4>
  <ul>
    <li>Sharp claws and teeth.</li>
    <li>Camouflage and concealment.</li>
    <li>Speed and agility.</li>
    <li>Specialized sensory organs.</li>
    <li>Cooperative hunting behaviour in some species.</li>
  </ul>

  <h4>4.12.3. Prey Defences</h4>
  <ul>
    <li><b>Camouflage:</b> Blending into the surroundings.</li>
    <li><b>Warning coloration:</b> Bright colours that signal toxicity or unpalatability.</li>
    <li><b>Mimicry:</b> Resembling another organism or object to reduce predation risk.</li>
    <li><b>Mechanical defence:</b> Spines, shells and protective structures.</li>
    <li><b>Chemical defence:</b> Production of harmful or unpleasant substances.</li>
    <li><b>Group defence:</b> Living in groups to improve detection and reduce individual risk.</li>
  </ul>

  <h3>4.13. Herbivory</h3>
  <p>Herbivory is an interaction in which an animal consumes plants or plant parts such as leaves, stems, roots, seeds or fruits.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Cattle grazing on grasses.</li>
    <li>Grasshoppers feeding on leaves.</li>
    <li>Elephants feeding on branches and leaves.</li>
    <li>Insects consuming seeds or plant tissues.</li>
  </ul>

  <p><b>Ecological effects of herbivory:</b></p>
  <ul>
    <li>Influences plant growth and vegetation structure.</li>
    <li>Transfers energy from producers to consumers.</li>
    <li>May promote plant community changes.</li>
    <li>Can encourage compensatory plant growth under some conditions.</li>
    <li>Excessive grazing can reduce vegetation cover and contribute to land degradation.</li>
  </ul>

  <p><b>Plant defences against herbivores:</b></p>
  <ul>
    <li>Thorns and spines.</li>
    <li>Tough leaves and thick cuticles.</li>
    <li>Toxic or bitter chemical compounds.</li>
    <li>Rapid regrowth or replacement of damaged tissues.</li>
  </ul>

  <h3>4.14. Parasitism</h3>
  <p>Parasitism is a biological interaction in which one organism, the parasite, obtains resources from another organism, the host, causing harm to the host.</p>

  <h4>4.14.1. Ectoparasites</h4>
  <p>Ectoparasites live on the external surface of their hosts.</p>
  <p><b>Examples:</b> Ticks, fleas and lice.</p>

  <h4>4.14.2. Endoparasites</h4>
  <p>Endoparasites live inside the body of their hosts.</p>
  <p><b>Examples:</b> Tapeworms and some parasitic protozoa.</p>

  <h4>4.14.3. Ecological Importance</h4>
  <ul>
    <li>Can reduce host growth and reproduction.</li>
    <li>May influence population size and community structure.</li>
    <li>Can regulate host populations under some conditions.</li>
    <li>May contribute to natural selection and coevolution.</li>
  </ul>

  <h3>4.15. Mutualism</h3>
  <p>Mutualism is an interaction in which both participating species benefit.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li><b>Pollination:</b> Bees obtain nectar or pollen while transferring pollen between flowers.</li>
    <li><b>Mycorrhizae:</b> Fungi obtain carbohydrates from plants while helping plant roots absorb water and nutrients.</li>
    <li><b>Rhizobium-legume association:</b> Nitrogen-fixing bacteria receive resources and shelter from legume roots while contributing biologically available nitrogen.</li>
    <li><b>Lichens:</b> A fungus associates with a photosynthetic partner, usually an alga or cyanobacterium.</li>
  </ul>

  <p><b>Types of mutualism:</b></p>
  <ul>
    <li><b>Obligate mutualism:</b> The partners depend strongly on the relationship for survival or reproduction.</li>
    <li><b>Facultative mutualism:</b> Both benefit, but they can survive independently under some conditions.</li>
  </ul>

  <h3>4.16. Commensalism</h3>
  <p>Commensalism is an interaction in which one species benefits while the other is neither significantly helped nor harmed.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Epiphytic plants using tree branches as physical support.</li>
    <li>Some birds using abandoned nests made by other species.</li>
    <li>Some organisms using larger organisms for transport without significantly affecting them.</li>
  </ul>
  <p>It may be difficult to demonstrate a perfectly neutral effect in nature, so commensalism is often an approximate ecological description.</p>

  <h3>4.17. Amensalism</h3>
  <p>Amensalism is an interaction in which one species is harmed while the other is not significantly affected.</p>
  <p><b>Example:</b> Some plants release chemicals that inhibit the germination or growth of nearby plants. This chemical inhibition is called allelopathy.</p>
  <p>Amensalism can influence plant distribution and community composition.</p>

  <h3>4.18. Food Chains</h3>
  <p>A food chain is a linear sequence of organisms through which food, energy and nutrients pass as one organism consumes another.</p>

  <p><b>Example of a grassland food chain:</b></p>
  <p>Grass → Grasshopper → Frog → Snake → Eagle</p>

  <p><b>Explanation:</b></p>
  <ol>
    <li>Grass is the producer.</li>
    <li>Grasshopper is the primary consumer.</li>
    <li>Frog is the secondary consumer.</li>
    <li>Snake is the tertiary consumer.</li>
    <li>Eagle is a higher-level consumer in this simplified chain.</li>
  </ol>

  <h4>4.18.1. Grazing Food Chain</h4>
  <p>A grazing food chain begins with living green plants, which are consumed by herbivores and then by carnivores.</p>
  <p><b>Example:</b> Grass → Zebra → Lion.</p>

  <h4>4.18.2. Detritus Food Chain</h4>
  <p>A detritus food chain begins with dead organic matter, which is consumed or decomposed by detritivores and microorganisms.</p>
  <p><b>Example:</b> Dead leaves → Earthworm → Bird.</p>
  <p>Decomposers also act on dead organisms and wastes throughout ecosystems, returning nutrients to the environment.</p>

  <h3>4.19. Food Webs</h3>
  <p>A food web is a network of interconnected food chains within an ecosystem.</p>
  <p>Most organisms consume more than one type of food and may be consumed by several predators. Therefore, real ecosystems are more accurately represented by food webs than by single linear food chains.</p>

  <p><b>Importance of food webs:</b></p>
  <ul>
    <li>Show complex feeding relationships.</li>
    <li>Explain alternative energy pathways.</li>
    <li>Help ecologists understand ecosystem responses to species loss.</li>
    <li>Show the dependence of consumers on producers and other organisms.</li>
  </ul>

  <h3>4.20. Trophic Levels</h3>
  <p>A trophic level is the feeding position occupied by an organism in a food chain or food web.</p>
  <ol>
    <li><b>First trophic level:</b> Producers.</li>
    <li><b>Second trophic level:</b> Primary consumers.</li>
    <li><b>Third trophic level:</b> Secondary consumers.</li>
    <li><b>Fourth trophic level:</b> Tertiary consumers.</li>
    <li><b>Higher trophic levels:</b> Consumers feeding at still higher positions.</li>
  </ol>
  <p>Decomposers obtain energy from organic material originating at multiple trophic levels rather than belonging to only one level.</p>

  <h3>4.21. Ecological Pyramids</h3>
  <p>Ecological pyramids are graphical representations of trophic relationships and quantities at different trophic levels.</p>

  <h4>4.21.1. Pyramid of Numbers</h4>
  <p>A pyramid of numbers represents the number of individual organisms at each trophic level.</p>
  <p>It may be upright or inverted depending on the ecosystem.</p>
  <p><b>Example:</b> One large tree may support many insects, producing an inverted or irregular pyramid of numbers at the lower levels.</p>

  <h4>4.21.2. Pyramid of Biomass</h4>
  <p>A pyramid of biomass represents the total dry mass of living organisms at each trophic level per unit area or volume at a particular time.</p>
  <p>It is often upright in terrestrial ecosystems, but can be inverted in some aquatic ecosystems where phytoplankton have a small standing biomass but reproduce rapidly.</p>

  <h4>4.21.3. Pyramid of Energy</h4>
  <p>A pyramid of energy represents the rate of energy transfer through trophic levels per unit area per unit time.</p>
  <p>It is always upright because energy is lost through respiration, heat and other processes at each transfer.</p>

  <h3>4.22. Energy Transfer and the 10% Rule</h3>
  <p>Only a fraction of the energy available at one trophic level is transferred to the next level. A commonly used approximation is the 10% rule, although actual transfer efficiency varies considerably among ecosystems and organisms.</p>
  <p><b>Example:</b></p>
  <ul>
    <li>Producers: 10,000 energy units.</li>
    <li>Primary consumers: approximately 1,000 units.</li>
    <li>Secondary consumers: approximately 100 units.</li>
    <li>Tertiary consumers: approximately 10 units.</li>
  </ul>
  <p>The remaining energy is used in metabolism, lost as heat or remains in materials not consumed or assimilated by the next trophic level.</p>

  <h3>4.23. Community Stability</h3>
  <p>Community stability refers to the ability of a community to maintain its structure and ecological functions despite environmental variation or disturbance.</p>

  <h4>4.23.1. Resistance</h4>
  <p>Resistance is the ability of a community to remain relatively unchanged when exposed to a disturbance.</p>

  <h4>4.23.2. Resilience</h4>
  <p>Resilience is the ability of a community to recover or return toward its previous condition after disturbance.</p>

  <h4>4.23.3. Persistence</h4>
  <p>Persistence refers to the ability of a community or its species to continue existing over time despite environmental changes.</p>

  <p><b>Factors influencing community stability:</b></p>
  <ul>
    <li>Species diversity and functional diversity.</li>
    <li>Food-web complexity.</li>
    <li>Environmental conditions.</li>
    <li>Intensity and frequency of disturbance.</li>
    <li>Availability of resources.</li>
    <li>Human land-use practices.</li>
  </ul>
  <p>High species diversity can sometimes improve stability through functional redundancy, but the relationship is not universal and depends on the ecosystem and disturbance.</p>

  <h3>4.24. Ecological Disturbance</h3>
  <p>Disturbance is an event that changes the structure or functioning of a community by affecting organisms, resources or physical conditions.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Wildfire.</li>
    <li>Flooding.</li>
    <li>Drought.</li>
    <li>Storms.</li>
    <li>Deforestation.</li>
    <li>Overgrazing.</li>
    <li>Invasive species introduction.</li>
  </ul>
  <p>Some disturbances are natural and contribute to ecological processes, while others are intensified by human activities. Their effects depend on frequency, intensity, duration and ecosystem context.</p>

  <h3>4.25. Community Ecology and Biodiversity Conservation in Ethiopia</h3>

  <h4>4.25.1. Forest Communities</h4>
  <p>Ethiopian forests contain trees, shrubs, herbs, birds, mammals, insects, fungi and microorganisms. Conservation requires protecting habitat structure, ecological interactions and regeneration processes.</p>

  <h4>4.25.2. Grassland Communities</h4>
  <p>Grassland communities contain grasses, herbivores, predators and decomposers. Sustainable grazing management helps maintain vegetation cover, soil condition and habitat quality.</p>

  <h4>4.25.3. Afroalpine Communities</h4>
  <p>High-altitude ecosystems contain specialized plants and animals adapted to cold conditions and particular habitat requirements. Habitat disturbance and climate change can threaten these communities.</p>

  <h4>4.25.4. Wetland Communities</h4>
  <p>Wetlands support aquatic plants, fish, amphibians, birds and microorganisms. They contribute to water purification, flood regulation and biodiversity conservation.</p>

  <h4>4.25.5. Invasive Species</h4>
  <p>Invasive species are organisms introduced outside their native range that establish and spread, sometimes causing ecological, economic or social harm.</p>
  <p>Invasive species may compete with native organisms, alter habitats, change food webs and affect ecosystem functions. Prevention, early detection and appropriate management are important.</p>

  <h3>4.26. Human Effects on Ecological Communities</h3>
  <ul>
    <li><b>Habitat destruction:</b> Removes or reduces the areas required by species.</li>
    <li><b>Habitat fragmentation:</b> Divides continuous habitat into smaller isolated patches.</li>
    <li><b>Pollution:</b> Changes air, soil and water quality.</li>
    <li><b>Overexploitation:</b> Removes organisms faster than populations can recover.</li>
    <li><b>Climate change:</b> Alters temperature, rainfall and habitat suitability.</li>
    <li><b>Invasive species:</b> Can compete with or prey on native organisms and alter community structure.</li>
  </ul>

  <h3>4.27. Common Misconceptions</h3>
  <ul>
    <li><b>Misconception:</b> A community consists of only one species.<br><b>Correction:</b> It contains populations of different species.</li>
    <li><b>Misconception:</b> Species richness and species diversity are identical.<br><b>Correction:</b> Richness counts species; diversity considers richness and evenness.</li>
    <li><b>Misconception:</b> A keystone species must be the most abundant species.<br><b>Correction:</b> Its ecological effect is disproportionately large relative to its abundance.</li>
    <li><b>Misconception:</b> All competition occurs between different species.<br><b>Correction:</b> Competition can be intra- or interspecific.</li>
    <li><b>Misconception:</b> All ecological pyramids are upright.<br><b>Correction:</b> Pyramids of numbers and biomass can be inverted; energy pyramids are upright.</li>
    <li><b>Misconception:</b> Only predators regulate communities.<br><b>Correction:</b> Competition, disease, environmental conditions and other interactions also regulate communities.</li>
  </ul>

  <h3>4.28. Chapter Summary</h3>
  <ol>
    <li>An ecological community consists of populations of different species living and interacting in an area.</li>
    <li>Community structure includes species composition, abundance, spatial arrangement and trophic relationships.</li>
    <li>Species richness counts the number of species, while evenness describes the distribution of individuals among species.</li>
    <li>Dominant species have major influence through abundance or biomass; keystone species have disproportionately large ecological effects.</li>
    <li>Competition may occur within or between species.</li>
    <li>Predation, herbivory and parasitism involve one organism benefiting while another is harmed.</li>
    <li>Mutualism benefits both partners, while commensalism benefits one without significantly affecting the other.</li>
    <li>Resource partitioning can reduce competition and support coexistence.</li>
    <li>Food chains and food webs describe feeding relationships and energy pathways.</li>
    <li>Ecological pyramids represent numbers, biomass or energy at trophic levels.</li>
    <li>Resistance and resilience are important dimensions of community stability.</li>
    <li>Community ecology provides a foundation for biodiversity conservation and ecosystem management.</li>
  </ol>

  <h3>4.29. Multiple Choice Questions (MCQs)</h3>
  <p><b>Choose the single best answer.</b></p>
  <ol>
    <li>An ecological community consists of:
      <ol type="A"><li>Individuals of one species only</li><li>Populations of different species</li><li>Only abiotic factors</li><li>Only one organism</li></ol>
      <p><b>Answer: B.</b> A community contains populations of multiple species interacting in an area.</p>
    </li>
    <li>Species richness refers to:
      <ol type="A"><li>Total number of species</li><li>Number of individuals only</li><li>Average body size</li><li>Amount of rainfall</li></ol>
      <p><b>Answer: A.</b> Richness is the number of distinct species present.</p>
    </li>
    <li>Species evenness describes:
      <ol type="A"><li>How equally individuals are distributed among species</li><li>Total habitat size</li><li>Soil fertility</li><li>Predator body size</li></ol>
      <p><b>Answer: A.</b> Evenness measures the relative balance of species abundances.</p>
    </li>
    <li>A keystone species is one that:
      <ol type="A"><li>Must always be the most abundant</li><li>Has a disproportionately large ecological effect</li><li>Cannot interact with other species</li><li>Is always a producer</li></ol>
      <p><b>Answer: B.</b> Keystone species exert a large influence relative to their abundance or biomass.</p>
    </li>
    <li>Which interaction benefits both species?
      <ol type="A"><li>Competition</li><li>Parasitism</li><li>Mutualism</li><li>Predation</li></ol>
      <p><b>Answer: C.</b> Both partners benefit in mutualism.</p>
    </li>
    <li>Commensalism is represented by:
      <ol type="A"><li>+/+</li><li>+/-</li><li>+/0</li><li>-/-</li></ol>
      <p><b>Answer: C.</b> One species benefits and the other is not significantly affected.</p>
    </li>
    <li>Competition between members of the same species is:
      <ol type="A"><li>Interspecific</li><li>Intraspecific</li><li>Mutualistic</li><li>Commensal</li></ol>
      <p><b>Answer: B.</b> Intraspecific means within the same species.</p>
    </li>
    <li>Competition between different species is:
      <ol type="A"><li>Intraspecific</li><li>Interspecific</li><li>Neutralism</li><li>Commensalism</li></ol>
      <p><b>Answer: B.</b> Interspecific interactions occur between different species.</p>
    </li>
    <li>The competitive exclusion principle states that:
      <ol type="A"><li>All species always coexist</li><li>Two species with identical limiting resource requirements cannot coexist indefinitely under stable conditions</li><li>Competition never affects population size</li><li>Predators eliminate every competitor</li></ol>
      <p><b>Answer: B.</b> Identical ecological requirements can result in competitive exclusion under the stated conditions.</p>
    </li>
    <li>Resource partitioning helps species:
      <ol type="A"><li>Increase direct competition</li><li>Reduce competition by using resources differently</li><li>Stop all feeding interactions</li><li>Become identical</li></ol>
      <p><b>Answer: B.</b> Different resource use can reduce niche overlap.</p>
    </li>
    <li>Predation is an interaction in which:
      <ol type="A"><li>Both species always benefit</li><li>A predator consumes prey</li><li>Neither species is affected</li><li>A plant produces flowers</li></ol>
      <p><b>Answer: B.</b> Predators obtain food by capturing and consuming prey.</p>
    </li>
    <li>Herbivory involves:
      <ol type="A"><li>Animals feeding on plants</li><li>Plants feeding on animals</li><li>Fungi producing sunlight</li><li>Predators feeding only on predators</li></ol>
      <p><b>Answer: A.</b> Herbivores consume plant material.</p>
    </li>
    <li>An ectoparasite lives:
      <ol type="A"><li>Inside its host</li><li>On the outside of its host</li><li>Only in soil</li><li>Only in water</li></ol>
      <p><b>Answer: B.</b> Ectoparasites live on the external surface of hosts.</p>
    </li>
    <li>A food chain represents:
      <ol type="A"><li>A linear feeding sequence</li><li>Only competition</li><li>Only abiotic factors</li><li>A population pyramid</li></ol>
      <p><b>Answer: A.</b> A food chain shows a sequence of feeding relationships.</p>
    </li>
    <li>A food web is:
      <ol type="A"><li>A single species</li><li>A network of interconnected food chains</li><li>A type of soil profile</li><li>A population growth curve</li></ol>
      <p><b>Answer: B.</b> Food webs represent multiple interconnected feeding pathways.</p>
    </li>
    <li>The first trophic level is generally occupied by:
      <ol type="A"><li>Top predators</li><li>Producers</li><li>Parasites only</li><li>Decomposers only</li></ol>
      <p><b>Answer: B.</b> Producers capture energy and form the base of most food chains.</p>
    </li>
    <li>Which ecological pyramid is always upright?
      <ol type="A"><li>Pyramid of numbers</li><li>Pyramid of biomass</li><li>Pyramid of energy</li><li>All pyramids can be inverted</li></ol>
      <p><b>Answer: C.</b> Energy decreases at successive trophic transfers.</p>
    </li>
    <li>The 10% rule is an approximation of:
      <ol type="A"><li>Energy transfer between trophic levels</li><li>Population density</li><li>Soil water content</li><li>Species richness</li></ol>
      <p><b>Answer: A.</b> It approximates the fraction of energy transferred to the next trophic level.</p>
    </li>
    <li>Resistance refers to the ability of a community to:
      <ol type="A"><li>Remain relatively unchanged during disturbance</li><li>Recover after disturbance only</li><li>Increase rainfall</li><li>Prevent all species interactions</li></ol>
      <p><b>Answer: A.</b> Resistance describes the extent to which disturbance changes a community.</p>
    </li>
    <li>Resilience refers to the ability of a community to:
      <ol type="A"><li>Remain unchanged under every condition</li><li>Recover after disturbance</li><li>Eliminate all predators</li><li>Stop nutrient cycling</li></ol>
      <p><b>Answer: B.</b> Resilience describes recovery following disturbance.</p>
    </li>
    <li>Which is an example of a foundation species?
      <ol type="A"><li>A reef-building coral</li><li>A passing cloud</li><li>A mineral particle</li><li>A rainfall event</li></ol>
      <p><b>Answer: A.</b> Reef-building corals create physical habitat for many other organisms.</p>
    </li>
    <li>Allelopathy is associated with:
      <ol type="A"><li>Chemical inhibition between organisms</li><li>Mutualism only</li><li>Migration only</li><li>Energy production by animals</li></ol>
      <p><b>Answer: A.</b> Some organisms release chemicals that inhibit the growth of others.</p>
    </li>
    <li>Which interaction is represented by -/-?
      <ol type="A"><li>Mutualism</li><li>Competition</li><li>Commensalism</li><li>Neutralism</li></ol>
      <p><b>Answer: B.</b> Both competitors may experience reduced performance.</p>
    </li>
    <li>A forest community is vertically stratified when:
      <ol type="A"><li>Organisms occur in different vertical layers</li><li>All organisms live underground</li><li>Only one species is present</li><li>All trees have equal heights</li></ol>
      <p><b>Answer: A.</b> Stratification describes vertical organization of habitat and organisms.</p>
    </li>
    <li>Which factor can reduce community biodiversity?
      <ol type="A"><li>Habitat destruction</li><li>Habitat restoration</li><li>Native vegetation recovery</li><li>Effective conservation</li></ol>
      <p><b>Answer: A.</b> Habitat destruction removes resources and living space required by species.</p>
    </li>
  </ol>

  <h3>4.30. True or False Questions</h3>
  <ol>
    <li>A community contains populations of different species. <b>True.</b></li>
    <li>Species richness measures how evenly individuals are distributed. <b>False.</b> That is species evenness.</li>
    <li>A keystone species must be the most abundant species. <b>False.</b> Its effect is disproportionately large relative to its abundance.</li>
    <li>Competition can occur within the same species. <b>True.</b></li>
    <li>Mutualism benefits both interacting species. <b>True.</b></li>
    <li>Predation generally benefits the predator and harms the prey. <b>True.</b></li>
    <li>Resource partitioning may reduce competition. <b>True.</b></li>
    <li>A food web contains interconnected food chains. <b>True.</b></li>
    <li>The energy pyramid can be inverted. <b>False.</b> Energy pyramids are always upright.</li>
    <li>Resilience means the ability to recover after disturbance. <b>True.</b></li>
    <li>All ecological disturbances are caused by humans. <b>False.</b> Disturbances may be natural or human-induced.</li>
    <li>Excessive grazing can change community structure. <b>True.</b></li>
  </ol>

  <h3>4.31. Numerical and Conceptual Practice</h3>

  <p><b>Question 1: Species richness</b></p>
  <p>A community contains 12 plant species, 8 bird species and 5 mammal species. Assume no species belongs to more than one of these groups. Calculate total richness.</p>
  <p><b>Solution:</b> Richness = 12 + 8 + 5 = 25 species.</p>

  <p><b>Question 2: Shannon diversity</b></p>
  <p>A community contains two species, each representing 50% of the individuals. Calculate H'.</p>
  <p><b>Solution:</b> H' = -[(0.5 ln 0.5) + (0.5 ln 0.5)] = 0.693.</p>

  <p><b>Question 3: Energy transfer</b></p>
  <p>Producers contain 20,000 energy units. Using the approximate 10% rule, estimate the energy available to primary and secondary consumers.</p>
  <p><b>Solution:</b> Primary consumers = 20,000 × 0.10 = 2,000 units. Secondary consumers = 2,000 × 0.10 = 200 units.</p>

  <p><b>Question 4: Interaction identification</b></p>
  <p>A bee obtains nectar from a flower and transfers pollen to it. Identify the interaction.</p>
  <p><b>Answer:</b> Mutualism (+/+), because both the bee and flowering plant benefit.</p>

  <h3>4.32. Short-Answer Questions</h3>
  <ol>
    <li>Define ecological community.</li>
    <li>Differentiate population and community.</li>
    <li>Explain species richness, evenness and diversity.</li>
    <li>Differentiate dominant, keystone and foundation species.</li>
    <li>Explain vertical stratification and horizontal zonation.</li>
    <li>Differentiate intraspecific and interspecific competition.</li>
    <li>Explain the competitive exclusion principle.</li>
    <li>What is resource partitioning? Give three examples.</li>
    <li>Explain predator adaptations and prey defences.</li>
    <li>Differentiate predation, herbivory and parasitism.</li>
    <li>Explain mutualism, commensalism and amensalism.</li>
    <li>Differentiate a food chain from a food web.</li>
    <li>Describe the three major ecological pyramids.</li>
    <li>Explain the 10% rule of energy transfer.</li>
    <li>Differentiate community resistance and resilience.</li>
  </ol>

  <h3>4.33. Essay Questions</h3>
  <ol>
    <li>Discuss the major characteristics and structural organization of ecological communities.</li>
    <li>Explain the major types of species interactions using appropriate examples.</li>
    <li>Discuss competition, the competitive exclusion principle and resource partitioning.</li>
    <li>Explain food chains, food webs and ecological pyramids, highlighting energy transfer between trophic levels.</li>
    <li>Discuss the importance of keystone and foundation species in maintaining ecological communities.</li>
    <li>Explain the effects of human activities on community structure and biodiversity conservation in Ethiopia.</li>
  </ol>

  <h3>4.34. Important Examination Points</h3>
  <ul>
    <li>Community = populations of different species living and interacting in an area.</li>
    <li>Richness = number of species; evenness = balance of their abundances.</li>
    <li>Keystone species have disproportionately large ecological effects.</li>
    <li>Know the interaction signs: mutualism +/+, commensalism +/0, parasitism +/-, competition -/-.</li>
    <li>Distinguish intraspecific from interspecific competition.</li>
    <li>Understand competitive exclusion and resource partitioning.</li>
    <li>Know grazing and detritus food chains.</li>
    <li>Distinguish food chains from food webs.</li>
    <li>Know pyramids of numbers, biomass and energy.</li>
    <li>Remember that the energy pyramid is always upright.</li>
    <li>Differentiate resistance and resilience.</li>
    <li>Connect community ecology to habitat protection and biodiversity conservation.</li>
  </ul>

  <h3>4.35. Key Terms and Definitions</h3>
  <ul>
    <li><b>Ecological community:</b> Populations of different species living and interacting in an area.</li>
    <li><b>Species richness:</b> Number of distinct species in a community.</li>
    <li><b>Species evenness:</b> Relative equality of species abundances.</li>
    <li><b>Species diversity:</b> A measure considering richness and evenness.</li>
    <li><b>Dominant species:</b> A species with major influence because of abundance, biomass or ecological role.</li>
    <li><b>Keystone species:</b> A species with a disproportionately large ecological effect.</li>
    <li><b>Foundation species:</b> A species that creates or maintains habitat structure.</li>
    <li><b>Competition:</b> Interaction involving shared limited resources.</li>
    <li><b>Predation:</b> An interaction in which a predator consumes prey.</li>
    <li><b>Herbivory:</b> Consumption of plant material by animals.</li>
    <li><b>Parasitism:</b> An interaction in which a parasite benefits at the host's expense.</li>
    <li><b>Mutualism:</b> An interaction in which both species benefit.</li>
    <li><b>Commensalism:</b> An interaction in which one species benefits and the other is not significantly affected.</li>
    <li><b>Resource partitioning:</b> Division of resource use among competing species.</li>
    <li><b>Food chain:</b> A linear feeding sequence.</li>
    <li><b>Food web:</b> A network of interconnected food chains.</li>
    <li><b>Trophic level:</b> Feeding position in a food chain or web.</li>
    <li><b>Resistance:</b> Ability to remain relatively unchanged during disturbance.</li>
    <li><b>Resilience:</b> Ability to recover after disturbance.</li>
  </ul>
  `;

  const chapters = notesData.ecology.chapters || [];

  if (!chapters[3]) {
    chapters[3] = { title: "", content: "" };
  }

  chapters[3].title = "Chapter 4: Community Ecology and Species Interactions";
  chapters[3].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 4 loaded successfully.");
})();
