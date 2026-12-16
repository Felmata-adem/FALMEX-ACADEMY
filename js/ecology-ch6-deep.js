
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data was not found.");
    return;
  }

  const content = `
  <h2>CHAPTER 6: ECOSYSTEM STRUCTURE AND ENERGY FLOW</h2>

  <h3>6.1. Learning Objectives</h3>
  <p>After studying this chapter, students should be able to:</p>
  <ul>
    <li>Define an ecosystem and explain its major characteristics.</li>
    <li>Identify the biotic and abiotic components of ecosystems.</li>
    <li>Explain ecosystem structure and functions.</li>
    <li>Describe producers, consumers and decomposers.</li>
    <li>Explain trophic levels and feeding relationships.</li>
    <li>Differentiate food chains from food webs.</li>
    <li>Explain energy flow through ecosystems.</li>
    <li>Differentiate gross primary productivity and net primary productivity.</li>
    <li>Calculate ecological efficiency and energy transfer.</li>
    <li>Describe ecological pyramids and their limitations.</li>
    <li>Explain decomposition and nutrient recycling.</li>
    <li>Discuss ecosystem energy flow using Ethiopian examples.</li>
  </ul>

  <h3>6.2. Meaning and Definition of an Ecosystem</h3>
  <p>An <b>ecosystem</b> is a functional unit of nature in which living organisms interact with one another and with the non-living environment through the exchange of energy and the cycling of nutrients.</p>
  <p>The term ecosystem was introduced by British ecologist <b>Arthur Tansley in 1935</b>.</p>
  <p>An ecosystem includes both biological communities and their physical environment. These components are connected through feeding relationships, decomposition, energy transfer and biogeochemical cycles.</p>

  <p><b>Examples of ecosystems:</b></p>
  <ul>
    <li>Forest ecosystems.</li>
    <li>Grassland ecosystems.</li>
    <li>Desert ecosystems.</li>
    <li>Freshwater ecosystems such as lakes, rivers and ponds.</li>
    <li>Marine ecosystems such as oceans and coral reefs.</li>
    <li>Agricultural ecosystems.</li>
    <li>Urban ecosystems.</li>
  </ul>

  <h3>6.3. Main Characteristics of Ecosystems</h3>
  <ol>
    <li><b>Biotic and abiotic components:</b> Ecosystems contain living organisms and non-living environmental factors.</li>
    <li><b>Energy flow:</b> Energy enters mainly through sunlight and moves through organisms and trophic levels.</li>
    <li><b>Nutrient cycling:</b> Chemical elements such as carbon, nitrogen and phosphorus are recycled.</li>
    <li><b>Feeding relationships:</b> Organisms are connected through food chains and food webs.</li>
    <li><b>Dynamic nature:</b> Ecosystems change over time due to environmental conditions and biological interactions.</li>
    <li><b>Interdependence:</b> Organisms depend on other organisms and environmental resources.</li>
    <li><b>Self-regulation:</b> Feedback processes can influence ecosystem structure and functioning.</li>
  </ol>

  <h3>6.4. Structure of an Ecosystem</h3>
  <p>Ecosystem structure refers to the organization of its living and non-living components, including their abundance, distribution and relationships.</p>
  <p>The two major structural components are:</p>
  <ol>
    <li>Abiotic components.</li>
    <li>Biotic components.</li>
  </ol>

  <h3>6.5. Abiotic Components of Ecosystems</h3>
  <p><b>Abiotic components</b> are the non-living physical and chemical factors that influence organisms and ecosystem processes.</p>

  <h4>6.5.1. Climatic Factors</h4>
  <ul>
    <li><b>Sunlight:</b> Provides energy for photosynthesis and influences biological activity.</li>
    <li><b>Temperature:</b> Affects enzyme activity, metabolism, growth and reproduction.</li>
    <li><b>Rainfall:</b> Determines water availability and influences vegetation distribution.</li>
    <li><b>Humidity:</b> Influences evaporation and water loss from organisms.</li>
    <li><b>Wind:</b> Influences evaporation, pollination and seed dispersal.</li>
  </ul>

  <h4>6.5.2. Edaphic Factors</h4>
  <p>Edaphic factors are soil-related environmental conditions.</p>
  <ul>
    <li>Soil texture and structure.</li>
    <li>Soil pH.</li>
    <li>Soil moisture.</li>
    <li>Mineral nutrients.</li>
    <li>Organic matter content.</li>
    <li>Soil depth and aeration.</li>
  </ul>

  <h4>6.5.3. Topographic Factors</h4>
  <p>Topographic factors relate to the physical features of the land.</p>
  <ul>
    <li>Elevation.</li>
    <li>Slope gradient.</li>
    <li>Slope aspect.</li>
    <li>Landform and drainage pattern.</li>
  </ul>

  <h4>6.5.4. Chemical Factors</h4>
  <ul>
    <li>Oxygen concentration.</li>
    <li>Carbon dioxide concentration.</li>
    <li>Water salinity.</li>
    <li>Acidity and alkalinity.</li>
    <li>Availability of dissolved nutrients.</li>
  </ul>

  <h3>6.6. Biotic Components of Ecosystems</h3>
  <p><b>Biotic components</b> are all living organisms within an ecosystem. They are commonly classified according to how they obtain energy and nutrients.</p>

  <h4>6.6.1. Producers (Autotrophs)</h4>
  <p>Producers are organisms that manufacture organic substances from inorganic materials using an external energy source.</p>
  <p>Most ecosystem producers use sunlight through photosynthesis. Some microorganisms use chemical energy through chemosynthesis.</p>

  <p><b>Examples of producers:</b></p>
  <ul>
    <li>Green plants.</li>
    <li>Grasses and trees.</li>
    <li>Algae.</li>
    <li>Phytoplankton.</li>
    <li>Photosynthetic bacteria.</li>
    <li>Certain chemosynthetic bacteria.</li>
  </ul>

  <p><b>Photosynthesis:</b></p>
  <p>6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂</p>
  <p>During photosynthesis, producers capture light energy and convert it into chemical energy stored in organic molecules.</p>

  <h4>6.6.2. Consumers (Heterotrophs)</h4>
  <p>Consumers are organisms that obtain energy and nutrients by feeding on other organisms or organic matter.</p>

  <p><b>Major categories of consumers:</b></p>
  <ul>
    <li><b>Primary consumers:</b> Feed mainly on producers. Examples include cattle, goats, rabbits and many insects.</li>
    <li><b>Secondary consumers:</b> Feed on primary consumers. Examples include frogs that eat insects.</li>
    <li><b>Tertiary consumers:</b> Feed on secondary consumers. Examples include some large snakes and predatory birds.</li>
    <li><b>Higher-level consumers:</b> Feed at higher trophic positions in particular food webs.</li>
    <li><b>Omnivores:</b> Feed on both plant and animal materials. Humans and some birds are examples.</li>
  </ul>

  <h4>6.6.3. Decomposers</h4>
  <p>Decomposers are organisms, especially bacteria and fungi, that break down dead organic material and release simpler substances into the environment.</p>
  <p>They play a major role in nutrient recycling by converting complex organic materials into simpler substances that can re-enter ecosystem nutrient cycles.</p>

  <p><b>Examples:</b></p>
  <ul>
    <li>Soil bacteria.</li>
    <li>Fungi.</li>
    <li>Some aquatic microorganisms.</li>
  </ul>

  <h4>6.6.4. Detritivores</h4>
  <p>Detritivores are organisms that ingest dead organic matter and fragment it into smaller particles.</p>
  <p><b>Examples:</b> Earthworms, millipedes, woodlice and some insect larvae.</p>

  <p><b>Decomposers versus detritivores:</b></p>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Decomposers</th><th>Detritivores</th></tr>
    <tr><td>Break down organic material mainly through external chemical digestion.</td><td>Ingest and physically fragment dead organic material.</td></tr>
    <tr><td>Common examples are bacteria and fungi.</td><td>Examples include earthworms and millipedes.</td></tr>
    <tr><td>Release simpler chemical substances into the environment.</td><td>Increase the surface area available for microbial decomposition.</td></tr>
  </table>

  <h3>6.7. Ecosystem Functions</h3>
  <p>Ecosystems perform several essential functions that maintain ecological processes and support life.</p>

  <h4>6.7.1. Productivity</h4>
  <p>Productivity refers to the rate at which biomass or organic matter is produced in an ecosystem over a given area and time.</p>

  <h4>6.7.2. Energy Flow</h4>
  <p>Energy moves from an external source, mainly sunlight, through producers and consumers, and is eventually dissipated as heat.</p>

  <h4>6.7.3. Decomposition</h4>
  <p>Decomposition is the breakdown of dead organic matter and wastes into simpler substances.</p>

  <h4>6.7.4. Nutrient Cycling</h4>
  <p>Nutrients are transferred between organisms and the physical environment through processes such as absorption, feeding, excretion and decomposition.</p>

  <h3>6.8. Trophic Levels</h3>
  <p>A <b>trophic level</b> is the feeding position occupied by an organism in a food chain or food web.</p>

  <h4>6.8.1. First Trophic Level: Producers</h4>
  <p>Producers form the first trophic level in most ecosystems because they convert external energy into chemical energy in organic compounds.</p>

  <h4>6.8.2. Second Trophic Level: Primary Consumers</h4>
  <p>Primary consumers feed directly on producers. Most are herbivores.</p>

  <h4>6.8.3. Third Trophic Level: Secondary Consumers</h4>
  <p>Secondary consumers feed on primary consumers. Many are carnivores or omnivores.</p>

  <h4>6.8.4. Fourth Trophic Level: Tertiary Consumers</h4>
  <p>Tertiary consumers feed on secondary consumers and occupy higher trophic positions.</p>

  <p><b>Example:</b></p>
  <p>Grass → Grasshopper → Frog → Snake → Eagle</p>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Organism</th><th>Trophic Position</th></tr>
    <tr><td>Grass</td><td>First: Producer</td></tr>
    <tr><td>Grasshopper</td><td>Second: Primary consumer</td></tr>
    <tr><td>Frog</td><td>Third: Secondary consumer</td></tr>
    <tr><td>Snake</td><td>Fourth: Tertiary consumer</td></tr>
    <tr><td>Eagle</td><td>Fifth: Higher-level consumer</td></tr>
  </table>
  <p>An organism may occupy different trophic positions in different food chains. Omnivores, for example, may feed at more than one trophic level.</p>

  <h3>6.9. Food Chains</h3>
  <p>A <b>food chain</b> is a linear sequence of organisms through which food, energy and nutrients pass as one organism consumes another.</p>

  <h4>6.9.1. Grazing Food Chain</h4>
  <p>A grazing food chain begins with living green plants, which are consumed by herbivores and then by carnivores.</p>
  <p><b>Example:</b></p>
  <p>Grass → Zebra → Lion</p>
  <p><b>Explanation:</b></p>
  <ol>
    <li>Grass captures sunlight through photosynthesis.</li>
    <li>Zebra consumes grass and obtains chemical energy.</li>
    <li>Lion consumes zebra and obtains energy stored in its tissues.</li>
  </ol>

  <h4>6.9.2. Detritus Food Chain</h4>
  <p>A detritus food chain begins with dead organic material such as fallen leaves, dead plants and animal remains.</p>
  <p><b>Example:</b></p>
  <p>Dead leaves → Earthworm → Bird</p>
  <p>Fungi and bacteria also break down detritus and release nutrients into the environment.</p>

  <h4>6.9.3. Parasitic Food Chain</h4>
  <p>A parasitic food chain involves energy transfer from larger host organisms to smaller parasites and sometimes to organisms that feed on those parasites.</p>
  <p><b>Example:</b> Tree → Parasitic insect → Parasite of the insect.</p>
  <p>This is a simplified example; real parasitic relationships are often more complex.</p>

  <h3>6.10. Food Webs</h3>
  <p>A <b>food web</b> is a network of interconnected food chains in an ecosystem.</p>
  <p>Most organisms consume several types of food and may be eaten by multiple predators. Therefore, food webs represent ecological feeding relationships more realistically than simple food chains.</p>

  <p><b>Example of a grassland food web:</b></p>
  <ul>
    <li>Grass is eaten by grasshoppers, rabbits and grazing mammals.</li>
    <li>Grasshoppers may be eaten by frogs and insect-eating birds.</li>
    <li>Rabbits may be eaten by foxes and eagles.</li>
    <li>Frogs may be eaten by snakes.</li>
    <li>Snakes may be eaten by eagles.</li>
    <li>Dead organisms are processed by detritivores and decomposers.</li>
  </ul>

  <p><b>Importance of food webs:</b></p>
  <ul>
    <li>Show complex feeding relationships.</li>
    <li>Demonstrate alternative pathways of energy transfer.</li>
    <li>Help explain how species removal affects ecosystems.</li>
    <li>Reveal the dependence of organisms on other species.</li>
    <li>Help ecologists understand ecosystem stability and trophic cascades.</li>
  </ul>

  <h3>6.11. Energy Flow in Ecosystems</h3>
  <p><b>Energy flow</b> is the movement of energy through an ecosystem from its original source to producers and then to consumers and decomposers.</p>
  <p>For most ecosystems, sunlight is the main energy source. Producers capture a fraction of incoming solar radiation through photosynthesis.</p>

  <h4>6.11.1. Direction of Energy Flow</h4>
  <p>Energy generally moves in one direction:</p>
  <p>Sunlight → Producers → Primary consumers → Secondary consumers → Higher-level consumers</p>
  <p>At every trophic transfer, some energy is used in biological activities and dissipated as heat.</p>

  <h4>6.11.2. Why Energy Flow Is Unidirectional</h4>
  <ul>
    <li>Energy enters most ecosystems as sunlight.</li>
    <li>Producers convert light energy into chemical energy.</li>
    <li>Consumers obtain chemical energy by feeding.</li>
    <li>Organisms use energy for respiration, movement, growth and reproduction.</li>
    <li>Energy is eventually dissipated as heat and cannot be completely recycled by organisms.</li>
  </ul>
  <p>Unlike nutrients, energy does not cycle repeatedly through an ecosystem. It flows through the ecosystem and requires continuous input.</p>

  <h3>6.12. The Laws of Thermodynamics and Ecosystems</h3>

  <h4>6.12.1. First Law of Thermodynamics</h4>
  <p>The first law states that energy cannot be created or destroyed; it can only be transformed from one form into another.</p>
  <p><b>Ecological application:</b> During photosynthesis, plants transform light energy into chemical energy stored in organic compounds.</p>

  <h4>6.12.2. Second Law of Thermodynamics</h4>
  <p>The second law states that every energy transformation increases the total entropy of an isolated system. In practical biological energy transfers, some usable energy is dispersed, often as heat.</p>
  <p><b>Ecological application:</b> Not all chemical energy in food becomes new biomass. A substantial portion is used in respiration and other metabolic processes.</p>

  <h3>6.13. Primary Productivity</h3>
  <p><b>Primary productivity</b> is the rate at which producers capture energy and form organic matter through photosynthesis or chemosynthesis.</p>
  <p>It is commonly expressed as mass of carbon fixed or dry biomass produced per unit area per unit time.</p>

  <h4>6.13.1. Gross Primary Productivity (GPP)</h4>
  <p><b>Gross Primary Productivity</b> is the total rate at which producers capture energy and fix carbon into organic compounds before subtracting their own respiratory losses.</p>
  <p>GPP represents the total photosynthetic production by producers.</p>

  <h4>6.13.2. Net Primary Productivity (NPP)</h4>
  <p><b>Net Primary Productivity</b> is the rate at which producers accumulate biomass after subtracting their own respiration from gross primary productivity.</p>
  <p><b>Formula:</b></p>
  <p>NPP = GPP - R</p>
  <p>Where:</p>
  <ul>
    <li>NPP = Net Primary Productivity.</li>
    <li>GPP = Gross Primary Productivity.</li>
    <li>R = Producers' respiration.</li>
  </ul>
  <p>NPP represents the energy stored as new plant biomass and potentially available to consumers and decomposers.</p>

  <h4>6.13.3. Example Calculation</h4>
  <p>A grassland ecosystem has a GPP of 2,000 g C/m²/year. Producers use 800 g C/m²/year through respiration. Calculate NPP.</p>
  <p><b>Solution:</b></p>
  <p>NPP = GPP - R</p>
  <p>NPP = 2,000 - 800</p>
  <p><b>NPP = 1,200 g C/m²/year.</b></p>

  <h4>6.13.4. Secondary Productivity</h4>
  <p>Secondary productivity is the rate at which consumers convert assimilated food energy into new biomass.</p>
  <p>It depends on food availability, food quality, assimilation efficiency, metabolism and environmental conditions.</p>

  <h3>6.14. Factors Affecting Primary Productivity</h3>
  <ul>
    <li><b>Light availability:</b> Influences the rate of photosynthesis.</li>
    <li><b>Temperature:</b> Affects photosynthetic enzymes and plant metabolism.</li>
    <li><b>Water availability:</b> Water shortage can reduce photosynthesis and plant growth.</li>
    <li><b>Nutrient availability:</b> Nitrogen, phosphorus and other nutrients influence plant growth.</li>
    <li><b>Carbon dioxide:</b> Carbon dioxide is a raw material for photosynthesis.</li>
    <li><b>Growing season:</b> The length of favourable growing conditions influences annual production.</li>
    <li><b>Vegetation type:</b> Different plants have different growth rates and photosynthetic capacities.</li>
  </ul>

  <h3>6.15. Energy Transfer Between Trophic Levels</h3>
  <p>Only a portion of the energy available at one trophic level becomes available to the next trophic level.</p>
  <p>Energy may be lost from the potential food supply because organisms do not consume all available biomass, cannot digest all consumed materials, and use assimilated energy in metabolism.</p>

  <h4>6.15.1. The 10% Rule</h4>
  <p>The 10% rule is a simplified ecological approximation stating that roughly 10% of the energy at one trophic level may be transferred to the next level.</p>
  <p>Actual transfer efficiency varies among ecosystems, trophic levels and organisms. Ten percent is not a universal fixed value.</p>

  <p><b>Example:</b></p>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Trophic Level</th><th>Available Energy</th></tr>
    <tr><td>Producers</td><td>10,000 kJ</td></tr>
    <tr><td>Primary consumers</td><td>1,000 kJ</td></tr>
    <tr><td>Secondary consumers</td><td>100 kJ</td></tr>
    <tr><td>Tertiary consumers</td><td>10 kJ</td></tr>
  </table>

  <h4>6.15.2. Ecological Efficiency</h4>
  <p>Ecological efficiency is the percentage of energy transferred from one trophic level to the next.</p>
  <p><b>Formula:</b></p>
  <p>Ecological efficiency (%) = (Energy at higher trophic level / Energy at lower trophic level) × 100</p>

  <p><b>Example:</b></p>
  <p>Producers contain 5,000 kJ, while primary consumers contain 500 kJ. Calculate ecological efficiency.</p>
  <p>Efficiency = (500 / 5,000) × 100</p>
  <p><b>Efficiency = 10%.</b></p>

  <h4>6.15.3. Reasons for Energy Loss</h4>
  <ul>
    <li>Energy used in cellular respiration.</li>
    <li>Energy released as heat.</li>
    <li>Movement and other metabolic activities.</li>
    <li>Undigested food materials and faeces.</li>
    <li>Dead organic matter not consumed by the next trophic level.</li>
    <li>Excretory products.</li>
  </ul>

  <h3>6.16. Ecological Pyramids</h3>
  <p>An <b>ecological pyramid</b> is a graphical representation of the quantitative relationships among organisms at different trophic levels in an ecosystem.</p>
  <p>The three major types are:</p>
  <ol>
    <li>Pyramid of numbers.</li>
    <li>Pyramid of biomass.</li>
    <li>Pyramid of energy.</li>
  </ol>

  <h4>6.16.1. Pyramid of Numbers</h4>
  <p>A pyramid of numbers represents the number of individual organisms at each trophic level per unit area or volume.</p>

  <p><b>Upright pyramid of numbers:</b></p>
  <p>In many grassland food chains, numerous grasses support fewer herbivores, which support still fewer predators.</p>

  <p><b>Inverted or irregular pyramid of numbers:</b></p>
  <p>One large tree may support hundreds of insects, and those insects may support numerous parasites. In such a system, the number of organisms increases at some higher trophic levels.</p>

  <h4>6.16.2. Pyramid of Biomass</h4>
  <p>A pyramid of biomass represents the total dry mass of living organisms at each trophic level per unit area or volume at a particular time.</p>

  <p><b>Upright biomass pyramid:</b></p>
  <p>In many terrestrial ecosystems, producers have the greatest standing biomass, followed by smaller quantities at higher trophic levels.</p>

  <p><b>Inverted biomass pyramid:</b></p>
  <p>Some aquatic ecosystems have a small standing biomass of phytoplankton compared with the biomass of consumers at a particular moment. Phytoplankton reproduce rapidly and can support a larger consumer biomass despite their low standing stock.</p>

  <h4>6.16.3. Pyramid of Energy</h4>
  <p>A pyramid of energy represents the rate of energy flow through trophic levels per unit area per unit time.</p>
  <p>It is always upright because usable energy decreases at each successive trophic transfer.</p>

  <p><b>Comparison of ecological pyramids:</b></p>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Pyramid</th><th>Measures</th><th>Can Be Inverted?</th></tr>
    <tr><td>Numbers</td><td>Number of individuals</td><td>Yes</td></tr>
    <tr><td>Biomass</td><td>Total standing dry mass</td><td>Yes</td></tr>
    <tr><td>Energy</td><td>Rate of energy transfer</td><td>No</td></tr>
  </table>

  <h3>6.17. Limitations of Ecological Pyramids</h3>
  <ul>
    <li>Simple pyramids may not represent complex food webs.</li>
    <li>Omnivores may occupy several trophic levels.</li>
    <li>Decomposers are not always represented clearly.</li>
    <li>Pyramids of numbers do not account for organism size.</li>
    <li>Pyramids of biomass provide a snapshot and may not show productivity over time.</li>
    <li>Some ecological relationships are difficult to assign to a single trophic level.</li>
  </ul>

  <h3>6.18. Decomposition in Ecosystems</h3>
  <p><b>Decomposition</b> is the biological and chemical breakdown of dead organisms, fallen leaves, animal remains and waste materials into simpler substances.</p>
  <p>Decomposition is essential because it releases nutrients from organic matter and makes them available for reuse in ecosystems.</p>

  <h4>6.18.1. Major Steps of Decomposition</h4>
  <ol>
    <li><b>Fragmentation:</b> Detritivores break large organic materials into smaller pieces.</li>
    <li><b>Leaching:</b> Water dissolves and carries soluble substances from organic matter into the soil.</li>
    <li><b>Catabolism:</b> Microorganisms break complex organic compounds into simpler substances using enzymes.</li>
    <li><b>Humification:</b> Some organic materials are transformed into relatively stable dark organic matter called humus.</li>
    <li><b>Mineralization:</b> Organic nutrients are released into inorganic forms that organisms can absorb.</li>
  </ol>

  <h4>6.18.2. Factors Affecting Decomposition</h4>
  <ul>
    <li><b>Temperature:</b> Microbial activity is generally faster under favourable temperatures.</li>
    <li><b>Moisture:</b> Water supports microbial activity, although excessive waterlogging may restrict oxygen.</li>
    <li><b>Oxygen:</b> Many decomposers function efficiently under aerobic conditions.</li>
    <li><b>Organic matter quality:</b> Easily decomposed materials break down faster than materials rich in resistant compounds such as lignin.</li>
    <li><b>Soil organisms:</b> Bacteria, fungi and detritivores influence decomposition rates.</li>
    <li><b>Soil pH:</b> Acidity and alkalinity influence decomposer activity.</li>
  </ul>

  <h3>6.19. Ecosystem Energy Flow versus Nutrient Cycling</h3>
  <p>Energy flow and nutrient cycling are related but fundamentally different ecological processes.</p>

  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Energy Flow</th><th>Nutrient Cycling</th></tr>
    <tr><td>Energy moves through ecosystems in one direction.</td><td>Nutrients move repeatedly between organisms and the environment.</td></tr>
    <tr><td>Sunlight is the main energy source for most ecosystems.</td><td>Nutrients originate from environmental reservoirs and organic matter.</td></tr>
    <tr><td>Energy is eventually dissipated as heat.</td><td>Chemical elements are reused through biological and physical processes.</td></tr>
    <tr><td>Energy requires continuous external input.</td><td>Nutrients can be recycled within ecosystems, although losses and new inputs occur.</td></tr>
  </table>

  <h3>6.20. Trophic Cascades</h3>
  <p>A <b>trophic cascade</b> is an ecological process in which changes in the abundance or activity of organisms at one trophic level indirectly affect organisms at other trophic levels.</p>
  <p>For example, an increase in predators may reduce herbivore populations. Reduced herbivory may then allow vegetation to increase.</p>
  <p>Trophic cascades demonstrate that species can influence ecosystem structure and processes indirectly through feeding relationships.</p>

  <h3>6.21. Ecosystem Types and Energy Flow</h3>

  <h4>6.21.1. Forest Ecosystems</h4>
  <p>Forest ecosystems contain trees, shrubs, herbs, animals, fungi and microorganisms. Trees and other plants capture solar energy, while herbivores and predators transfer energy through food webs. Decomposers process large quantities of leaf litter and woody material.</p>

  <h4>6.21.2. Grassland Ecosystems</h4>
  <p>Grasslands are dominated by grasses and other herbaceous plants. Grazing mammals, insects, birds and predators form interconnected food webs.</p>

  <h4>6.21.3. Aquatic Ecosystems</h4>
  <p>Aquatic ecosystems contain phytoplankton, aquatic plants, zooplankton, fish and microorganisms. Phytoplankton often form the foundation of aquatic food webs.</p>

  <h4>6.21.4. Desert Ecosystems</h4>
  <p>Desert ecosystems are characterized by limited water availability. Producers are often adapted to drought, while consumers have behavioural and physiological adaptations that help them survive dry conditions.</p>

  <h3>6.22. Ecosystem Energy Flow in Ethiopia</h3>

  <h4>6.22.1. Ethiopian Grasslands</h4>
  <p>Grasses capture solar energy and support herbivores such as cattle, sheep, goats and wild grazing animals. Predators and scavengers use energy stored in other organisms, while decomposers recycle nutrients from dead materials.</p>

  <h4>6.22.2. Ethiopian Forests</h4>
  <p>Forest plants form the producer level. Insects, birds and mammals obtain energy directly or indirectly from vegetation. Fungi, bacteria and soil organisms decompose litter and contribute to nutrient cycling.</p>

  <h4>6.22.3. Lake Ecosystems</h4>
  <p>Phytoplankton and aquatic plants capture energy through photosynthesis. Zooplankton and herbivorous fish consume producers, while predatory fish and fish-eating birds occupy higher trophic positions.</p>

  <h4>6.22.4. Agricultural Ecosystems</h4>
  <p>Crops are primary producers. Humans and livestock obtain energy from agricultural products, while insects, birds, soil organisms and decomposers influence ecosystem functioning.</p>

  <h3>6.23. Importance of Ecosystems</h3>
  <ul>
    <li><b>Food production:</b> Ecosystems support agriculture, livestock and fisheries.</li>
    <li><b>Climate regulation:</b> Vegetation and soils store carbon and influence local climate.</li>
    <li><b>Water regulation:</b> Ecosystems influence infiltration, storage and water quality.</li>
    <li><b>Soil formation:</b> Organisms and decomposition contribute to soil development.</li>
    <li><b>Biodiversity support:</b> Ecosystems provide habitats for diverse species.</li>
    <li><b>Nutrient recycling:</b> Decomposers maintain nutrient availability.</li>
    <li><b>Human livelihoods:</b> Ecosystems provide food, fuel, fibre and other resources.</li>
  </ul>

  <h3>6.24. Common Misconceptions</h3>
  <ul>
    <li><b>Misconception:</b> Energy is recycled in ecosystems just like nutrients.<br><b>Correction:</b> Energy flows through ecosystems and is eventually dissipated as heat; nutrients cycle.</li>
    <li><b>Misconception:</b> All consumers are carnivores.<br><b>Correction:</b> Consumers include herbivores, carnivores and omnivores.</li>
    <li><b>Misconception:</b> Decomposers and detritivores are exactly the same.<br><b>Correction:</b> Detritivores ingest and fragment organic matter; decomposers chemically break it down.</li>
    <li><b>Misconception:</b> GPP and NPP are identical.<br><b>Correction:</b> NPP is GPP minus producer respiration.</li>
    <li><b>Misconception:</b> Every trophic transfer is exactly 10%.<br><b>Correction:</b> The 10% rule is only an approximation.</li>
    <li><b>Misconception:</b> All ecological pyramids are upright.<br><b>Correction:</b> Pyramids of numbers and biomass may be inverted, but energy pyramids are always upright.</li>
    <li><b>Misconception:</b> Decomposition is not important in energy flow.<br><b>Correction:</b> Decomposition supports detrital food webs and nutrient recycling.</li>
  </ul>

  <h3>6.25. Chapter Summary</h3>
  <ol>
    <li>An ecosystem is a functional unit consisting of organisms and their physical environment.</li>
    <li>Abiotic components include light, temperature, water, soil and chemical substances.</li>
    <li>Biotic components include producers, consumers, decomposers and detritivores.</li>
    <li>Producers capture energy and form organic matter.</li>
    <li>Consumers obtain energy by feeding on other organisms or organic material.</li>
    <li>Decomposers break down organic matter and contribute to nutrient recycling.</li>
    <li>Trophic levels describe feeding positions in food chains and food webs.</li>
    <li>Food chains represent linear feeding relationships, whereas food webs represent interconnected feeding pathways.</li>
    <li>Energy flows in one direction through ecosystems.</li>
    <li>GPP is total primary production, while NPP is GPP minus producer respiration.</li>
    <li>Ecological efficiency measures energy transfer between trophic levels.</li>
    <li>Ecological pyramids represent numbers, biomass or energy.</li>
    <li>The energy pyramid is always upright.</li>
    <li>Decomposition involves fragmentation, leaching, catabolism, humification and mineralization.</li>
    <li>Energy flow and nutrient cycling are essential but different ecosystem processes.</li>
  </ol>

  <h3>6.26. Multiple Choice Questions (MCQs)</h3>
  <p><b>Choose the single best answer.</b></p>
  <ol>
    <li>An ecosystem is best defined as:
      <ol type="A"><li>Only a group of animals</li><li>Organisms interacting with their physical environment</li><li>Only plants in a forest</li><li>A population of one species</li></ol>
      <p><b>Answer: B.</b> Ecosystems include biological communities and their non-living environment.</p>
    </li>
    <li>The term ecosystem was introduced by:
      <ol type="A"><li>Charles Darwin</li><li>Arthur Tansley</li><li>Ernst Haeckel</li><li>Robert Hooke</li></ol>
      <p><b>Answer: B.</b> Arthur Tansley introduced the term in 1935.</p>
    </li>
    <li>Which of the following is an abiotic component?
      <ol type="A"><li>Fungi</li><li>Grass</li><li>Temperature</li><li>Bacteria</li></ol>
      <p><b>Answer: C.</b> Temperature is a non-living environmental factor.</p>
    </li>
    <li>Organisms that manufacture organic food from inorganic substances are:
      <ol type="A"><li>Consumers</li><li>Producers</li><li>Parasites</li><li>Predators</li></ol>
      <p><b>Answer: B.</b> Producers are autotrophs that form organic matter.</p>
    </li>
    <li>The first trophic level is generally occupied by:
      <ol type="A"><li>Producers</li><li>Primary consumers</li><li>Secondary consumers</li><li>Top predators</li></ol>
      <p><b>Answer: A.</b> Producers form the base of most food chains.</p>
    </li>
    <li>A primary consumer is usually:
      <ol type="A"><li>A herbivore</li><li>A top predator</li><li>A decomposer</li><li>A mineral</li></ol>
      <p><b>Answer: A.</b> Primary consumers feed directly on producers.</p>
    </li>
    <li>Which organisms are major decomposers?
      <ol type="A"><li>Lions and zebras</li><li>Bacteria and fungi</li><li>Grass and trees</li><li>Eagles and snakes</li></ol>
      <p><b>Answer: B.</b> Bacteria and fungi chemically break down organic materials.</p>
    </li>
    <li>Earthworms are commonly classified as:
      <ol type="A"><li>Producers</li><li>Detritivores</li><li>Primary producers</li><li>Photosynthetic organisms</li></ol>
      <p><b>Answer: B.</b> Earthworms ingest and fragment organic material.</p>
    </li>
    <li>A food chain is:
      <ol type="A"><li>A linear feeding sequence</li><li>A list of abiotic factors</li><li>A type of population pyramid</li><li>A nutrient reservoir</li></ol>
      <p><b>Answer: A.</b> It shows a sequence of feeding relationships.</p>
    </li>
    <li>A food web is:
      <ol type="A"><li>A single organism</li><li>A network of interconnected food chains</li><li>Only one predator and one prey</li><li>A soil horizon</li></ol>
      <p><b>Answer: B.</b> Food webs represent interconnected feeding relationships.</p>
    </li>
    <li>Energy flow in ecosystems is generally:
      <ol type="A"><li>Cyclic</li><li>Unidirectional</li><li>Completely reversible</li><li>Independent of producers</li></ol>
      <p><b>Answer: B.</b> Energy enters, moves through organisms and is eventually dissipated as heat.</p>
    </li>
    <li>Which law explains that energy cannot be created or destroyed?
      <ol type="A"><li>First law of thermodynamics</li><li>Second law of thermodynamics</li><li>Law of tolerance</li><li>Law of minimum</li></ol>
      <p><b>Answer: A.</b> The first law describes conservation of energy.</p>
    </li>
    <li>The second law of thermodynamics is associated with:
      <ol type="A"><li>Energy transformation and entropy</li><li>Species richness only</li><li>Population density only</li><li>Soil classification</li></ol>
      <p><b>Answer: A.</b> Energy transformations involve an increase in total entropy.</p>
    </li>
    <li>Gross primary productivity is:
      <ol type="A"><li>Total energy fixed by producers before subtracting their respiration</li><li>Only consumer respiration</li><li>Energy lost by predators</li><li>Total animal biomass</li></ol>
      <p><b>Answer: A.</b> GPP measures total primary production before producer respiratory losses.</p>
    </li>
    <li>Net primary productivity is calculated as:
      <ol type="A"><li>GPP + R</li><li>GPP - R</li><li>R - GPP</li><li>GPP × R</li></ol>
      <p><b>Answer: B.</b> NPP equals gross primary productivity minus producer respiration.</p>
    </li>
    <li>If GPP is 1,500 units and respiration is 500 units, NPP is:
      <ol type="A"><li>2,000</li><li>1,500</li><li>1,000</li><li>500</li></ol>
      <p><b>Answer: C.</b> NPP = 1,500 - 500 = 1,000 units.</p>
    </li>
    <li>The 10% rule is related to:
      <ol type="A"><li>Energy transfer between trophic levels</li><li>Rainfall distribution</li><li>Soil pH</li><li>Population sex ratio</li></ol>
      <p><b>Answer: A.</b> It is an approximate value for trophic energy transfer.</p>
    </li>
    <li>Ecological efficiency is calculated by:
      <ol type="A"><li>Higher-level energy divided by lower-level energy, multiplied by 100</li><li>Lower-level energy divided by rainfall</li><li>Biomass multiplied by temperature</li><li>Species number divided by area</li></ol>
      <p><b>Answer: A.</b> This formula gives the percentage of energy transferred to a higher trophic level.</p>
    </li>
    <li>Which ecological pyramid is always upright?
      <ol type="A"><li>Numbers</li><li>Biomass</li><li>Energy</li><li>All can be inverted</li></ol>
      <p><b>Answer: C.</b> Energy decreases at successive trophic levels.</p>
    </li>
    <li>An inverted biomass pyramid may occur in:
      <ol type="A"><li>Some aquatic ecosystems</li><li>All terrestrial forests</li><li>Every desert</li><li>Every grassland</li></ol>
      <p><b>Answer: A.</b> Rapidly reproducing phytoplankton can support a larger consumer standing biomass.</p>
    </li>
    <li>The first major stage of decomposition involving the physical breakdown of organic material is:
      <ol type="A"><li>Fragmentation</li><li>Photosynthesis</li><li>Predation</li><li>Pollination</li></ol>
      <p><b>Answer: A.</b> Fragmentation reduces organic material into smaller pieces.</p>
    </li>
    <li>Humification produces:
      <ol type="A"><li>Humus</li><li>Solar radiation</li><li>Oxygen gas only</li><li>Fresh leaves</li></ol>
      <p><b>Answer: A.</b> Humification forms relatively stable organic matter.</p>
    </li>
    <li>Mineralization releases:
      <ol type="A"><li>Inorganic nutrients from organic matter</li><li>Only sunlight</li><li>Only heat</li><li>New predators</li></ol>
      <p><b>Answer: A.</b> Mineralization converts organic nutrients into inorganic forms.</p>
    </li>
    <li>Which factor generally promotes aerobic decomposition?
      <ol type="A"><li>Adequate oxygen</li><li>Complete oxygen absence</li><li>Permanent freezing</li><li>Extreme dryness</li></ol>
      <p><b>Answer: A.</b> Many decomposers function efficiently when oxygen is available.</p>
    </li>
    <li>Energy flow differs from nutrient cycling because:
      <ol type="A"><li>Energy flows and is dissipated, while nutrients are recycled</li><li>Energy and nutrients both disappear immediately</li><li>Nutrients cannot be reused</li><li>Energy is created by consumers</li></ol>
      <p><b>Answer: A.</b> Energy requires continuous input, while nutrients cycle through ecosystem components.</p>
    </li>
    <li>A trophic cascade occurs when:
      <ol type="A"><li>Changes at one trophic level affect other levels indirectly</li><li>All organisms become producers</li><li>Energy is created by predators</li><li>Soil formation stops</li></ol>
      <p><b>Answer: A.</b> Feeding relationships can cause indirect effects across trophic levels.</p>
    </li>
    <li>Which of the following is an example of a producer in a lake?
      <ol type="A"><li>Phytoplankton</li><li>Predatory fish</li><li>Frog</li><li>Fish-eating bird</li></ol>
      <p><b>Answer: A.</b> Phytoplankton photosynthesize and form the base of many aquatic food webs.</p>
    </li>
    <li>Which statement about NPP is correct?
      <ol type="A"><li>It is the energy used in producer respiration only</li><li>It represents production remaining after producer respiration</li><li>It is always equal to GPP</li><li>It measures predator abundance</li></ol>
      <p><b>Answer: B.</b> NPP is the net accumulation of producer biomass after respiration.</p>
    </li>
    <li>Which ecosystem component breaks down dead organic matter?
      <ol type="A"><li>Decomposers</li><li>Only top predators</li><li>Only producers</li><li>Abiotic minerals alone</li></ol>
      <p><b>Answer: A.</b> Decomposers chemically break down dead organic material.</p>
    </li>
    <li>Which statement about the 10% rule is most accurate?
      <ol type="A"><li>It is an exact universal law</li><li>It is a useful approximation and actual efficiencies vary</li><li>It applies only to plants</li><li>It means all energy is lost</li></ol>
      <p><b>Answer: B.</b> Energy transfer efficiency varies among ecosystems and organisms.</p>
    </li>
  </ol>

  <h3>6.27. True or False Questions</h3>
  <ol>
    <li>An ecosystem includes biotic and abiotic components. <b>True.</b></li>
    <li>Energy is recycled in exactly the same way as nutrients. <b>False.</b> Energy flows through ecosystems, while nutrients cycle.</li>
    <li>Producers form the first trophic level in most ecosystems. <b>True.</b></li>
    <li>All consumers are herbivores. <b>False.</b> Consumers include herbivores, carnivores and omnivores.</li>
    <li>Bacteria and fungi are important decomposers. <b>True.</b></li>
    <li>Food webs contain interconnected food chains. <b>True.</b></li>
    <li>GPP is always smaller than NPP. <b>False.</b> GPP is equal to or greater than NPP because respiration is subtracted.</li>
    <li>NPP equals GPP minus producer respiration. <b>True.</b></li>
    <li>The 10% rule is an exact value in every ecosystem. <b>False.</b> It is an approximation.</li>
    <li>The energy pyramid is always upright. <b>True.</b></li>
    <li>A pyramid of biomass can be inverted in some aquatic ecosystems. <b>True.</b></li>
    <li>Decomposition contributes to nutrient recycling. <b>True.</b></li>
    <li>Detritivores ingest and fragment organic material. <b>True.</b></li>
    <li>Energy flow is generally unidirectional. <b>True.</b></li>
    <li>Humification contributes to the formation of humus. <b>True.</b></li>
  </ol>

  <h3>6.28. Numerical Problems and Worked Solutions</h3>

  <p><b>Problem 1: Net Primary Productivity</b></p>
  <p>An ecosystem has GPP = 3,000 g C/m²/year and producer respiration = 1,200 g C/m²/year. Calculate NPP.</p>
  <p><b>Formula:</b> NPP = GPP - R</p>
  <p><b>Solution:</b> NPP = 3,000 - 1,200 = <b>1,800 g C/m²/year.</b></p>

  <p><b>Problem 2: Ecological Efficiency</b></p>
  <p>Producers contain 8,000 kJ of energy and primary consumers contain 800 kJ. Calculate the transfer efficiency.</p>
  <p><b>Formula:</b> Efficiency = (Energy at higher level / Energy at lower level) × 100</p>
  <p><b>Solution:</b> (800 / 8,000) × 100 = <b>10%.</b></p>

  <p><b>Problem 3: Energy at Successive Trophic Levels</b></p>
  <p>Producers contain 50,000 kJ. Using the approximate 10% rule, estimate energy available to primary, secondary and tertiary consumers.</p>
  <p><b>Solution:</b></p>
  <ul>
    <li>Producers = 50,000 kJ.</li>
    <li>Primary consumers = 5,000 kJ.</li>
    <li>Secondary consumers = 500 kJ.</li>
    <li>Tertiary consumers = 50 kJ.</li>
  </ul>

  <p><b>Problem 4: Calculate Energy Transfer</b></p>
  <p>A primary consumer receives 2,500 kJ, and a secondary consumer receives 300 kJ. Calculate the ecological efficiency.</p>
  <p><b>Solution:</b> (300 / 2,500) × 100 = <b>12%.</b></p>

  <p><b>Problem 5: Identify Trophic Levels</b></p>
  <p>Consider the food chain: Maize → Mouse → Snake → Eagle. Identify the trophic position of each organism.</p>
  <p><b>Solution:</b></p>
  <ul>
    <li>Maize = Producer, first trophic level.</li>
    <li>Mouse = Primary consumer, second trophic level.</li>
    <li>Snake = Secondary consumer, third trophic level.</li>
    <li>Eagle = Tertiary consumer, fourth trophic level.</li>
  </ul>

  <h3>6.29. Short-Answer Questions</h3>
  <ol>
    <li>Define an ecosystem and explain its major characteristics.</li>
    <li>Differentiate biotic and abiotic components with examples.</li>
    <li>Explain the roles of producers, consumers and decomposers.</li>
    <li>Differentiate decomposers and detritivores.</li>
    <li>Define trophic level and explain the major trophic positions.</li>
    <li>Differentiate grazing and detritus food chains.</li>
    <li>Explain the importance of food webs.</li>
    <li>Why is energy flow unidirectional?</li>
    <li>Explain the first and second laws of thermodynamics in ecological contexts.</li>
    <li>Differentiate GPP and NPP.</li>
    <li>Explain the 10% rule and ecological efficiency.</li>
    <li>Describe the three major ecological pyramids.</li>
    <li>Why is the energy pyramid always upright?</li>
    <li>Describe the major stages of decomposition.</li>
    <li>Differentiate energy flow from nutrient cycling.</li>
    <li>Explain trophic cascades with an example.</li>
  </ol>

  <h3>6.30. Essay Questions</h3>
  <ol>
    <li>Discuss the structure and functions of ecosystems, explaining the roles of biotic and abiotic components.</li>
    <li>Explain the movement of energy through ecosystems, including trophic levels and feeding relationships.</li>
    <li>Discuss primary productivity, distinguishing GPP, NPP and secondary productivity.</li>
    <li>Explain energy transfer efficiency and discuss why energy decreases at successive trophic levels.</li>
    <li>Compare pyramids of numbers, biomass and energy, including their advantages and limitations.</li>
    <li>Discuss decomposition and its importance in maintaining ecosystem nutrient availability.</li>
    <li>Explain the differences between energy flow and nutrient cycling.</li>
    <li>Discuss ecosystem structure and energy flow using examples from Ethiopian forests, grasslands and lakes.</li>
  </ol>

  <h3>6.31. Important Examination Points</h3>
  <ul>
    <li>Ecosystem = organisms interacting with their physical environment.</li>
    <li>Arthur Tansley introduced the term ecosystem in 1935.</li>
    <li>Know biotic and abiotic ecosystem components.</li>
    <li>Producers, consumers, decomposers and detritivores have different ecological roles.</li>
    <li>Know the meaning of trophic levels.</li>
    <li>Differentiate grazing and detritus food chains.</li>
    <li>Food webs are networks of interconnected food chains.</li>
    <li>Energy flow is unidirectional, whereas nutrients cycle.</li>
    <li>First law: energy is conserved during transformation.</li>
    <li>Second law: energy transformations involve increased entropy.</li>
    <li>GPP = total primary production before producer respiration.</li>
    <li>NPP = GPP - R.</li>
    <li>Ecological efficiency = (higher-level energy / lower-level energy) × 100.</li>
    <li>The 10% rule is an approximation, not an exact universal law.</li>
    <li>The energy pyramid is always upright.</li>
    <li>Decomposition supports nutrient recycling.</li>
    <li>Know fragmentation, leaching, catabolism, humification and mineralization.</li>
  </ul>

  <h3>6.32. Key Terms and Definitions</h3>
  <ul>
    <li><b>Ecosystem:</b> A functional unit of organisms interacting with their physical environment.</li>
    <li><b>Abiotic components:</b> Non-living physical and chemical environmental factors.</li>
    <li><b>Biotic components:</b> Living organisms in an ecosystem.</li>
    <li><b>Producer:</b> An autotrophic organism that produces organic matter.</li>
    <li><b>Consumer:</b> An organism that obtains energy by feeding on other organisms or organic matter.</li>
    <li><b>Decomposer:</b> An organism that chemically breaks down dead organic material.</li>
    <li><b>Detritivore:</b> An organism that ingests and fragments dead organic matter.</li>
    <li><b>Trophic level:</b> Feeding position in a food chain or food web.</li>
    <li><b>Food chain:</b> A linear feeding sequence.</li>
    <li><b>Food web:</b> A network of interconnected food chains.</li>
    <li><b>Energy flow:</b> Movement of energy through ecosystem components.</li>
    <li><b>Primary productivity:</b> Rate of organic matter production by producers.</li>
    <li><b>GPP:</b> Total rate of primary production before producer respiration.</li>
    <li><b>NPP:</b> GPP minus producer respiration.</li>
    <li><b>Secondary productivity:</b> Rate of new biomass production by consumers.</li>
    <li><b>Ecological efficiency:</b> Percentage of energy transferred between trophic levels.</li>
    <li><b>Ecological pyramid:</b> Graphical representation of quantities at different trophic levels.</li>
    <li><b>Decomposition:</b> Breakdown of dead organic material.</li>
    <li><b>Humification:</b> Formation of relatively stable organic matter called humus.</li>
    <li><b>Mineralization:</b> Release of inorganic nutrients from organic matter.</li>
    <li><b>Trophic cascade:</b> Indirect effects across trophic levels caused by changes in organisms at another level.</li>
  </ul>
  `;

  const chapters = notesData.ecology.chapters || [];

  if (!chapters[5]) {
    chapters[5] = { title: "", content: "" };
  }

  chapters[5].title = "Chapter 6: Ecosystem Structure and Energy Flow";
  chapters[5].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 6 loaded successfully.");
})();
