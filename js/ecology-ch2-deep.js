
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data was not found.");
    return;
  }

  const content = `
  <h2>CHAPTER 2: ABIOTIC AND BIOTIC ENVIRONMENTAL FACTORS</h2>

  <h3>2.1. Learning Objectives</h3>
  <p>After studying this chapter, students should be able to:</p>
  <ul>
    <li>Define environmental factors and distinguish abiotic from biotic factors.</li>
    <li>Explain how temperature, light, water, humidity, wind, soil and other physical factors affect organisms.</li>
    <li>Describe the ecological roles of producers, consumers and decomposers.</li>
    <li>Explain Liebig's Law of Minimum and Shelford's Law of Tolerance.</li>
    <li>Identify limiting factors and explain how organisms adapt to environmental conditions.</li>
    <li>Apply ecological principles to natural resource management.</li>
  </ul>

  <h3>2.2. Meaning of Environmental Factors</h3>
  <p>An environmental factor is any physical, chemical or biological component of the environment that influences the survival, growth, reproduction, distribution or abundance of an organism.</p>
  <p>Organisms do not live independently of their surroundings. Their activities and distribution are influenced by environmental conditions and by interactions with other organisms.</p>

  <p>Environmental factors are broadly classified into two major categories:</p>
  <ol>
    <li><b>Abiotic factors:</b> Non-living physical and chemical components of the environment.</li>
    <li><b>Biotic factors:</b> Living organisms and their interactions with one another.</li>
  </ol>

  <h3>2.3. Abiotic Environmental Factors</h3>
  <p>Abiotic factors are the non-living components of an ecosystem. They influence the physiological activities, distribution and ecological performance of organisms.</p>

  <h4>2.3.1. Temperature</h4>
  <p>Temperature is a measure of the degree of hotness or coldness of an environment. It is one of the most important ecological factors because it affects biochemical reactions, enzyme activity, metabolism, growth and reproduction.</p>

  <p><b>Major ecological effects of temperature:</b></p>
  <ul>
    <li>Controls the rate of enzyme-catalysed biochemical reactions.</li>
    <li>Influences respiration and photosynthesis.</li>
    <li>Affects seed germination and plant growth.</li>
    <li>Determines the geographical distribution of many organisms.</li>
    <li>Influences evaporation, transpiration and water availability.</li>
    <li>Affects breeding, migration and seasonal behaviour.</li>
  </ul>

  <p><b>Cardinal temperatures:</b> Organisms generally have three important temperature limits:</p>
  <ul>
    <li><b>Minimum temperature:</b> The lowest temperature at which an organism can perform a particular biological activity.</li>
    <li><b>Optimum temperature:</b> The temperature at which the activity or performance is greatest.</li>
    <li><b>Maximum temperature:</b> The highest temperature at which the organism can survive or perform that activity.</li>
  </ul>

  <p>Temperatures below the minimum or above the maximum may stop biological activity or cause death. These limits vary among species and among biological processes.</p>

  <p><b>Classification according to body-temperature regulation:</b></p>
  <ul>
    <li><b>Ectotherms:</b> Organisms whose body temperature depends strongly on external environmental heat. Examples include most reptiles, amphibians, fish and many invertebrates.</li>
    <li><b>Endotherms:</b> Organisms that produce substantial metabolic heat and regulate body temperature internally. Examples include birds and mammals.</li>
  </ul>

  <p><b>Temperature adaptations:</b></p>
  <ul>
    <li>Thick fur and fat layers reduce heat loss in cold environments.</li>
    <li>Large ears can help some mammals lose excess heat.</li>
    <li>Migration allows animals to move away from unfavourable temperatures.</li>
    <li>Some plants become dormant during unfavourable seasons.</li>
    <li>Some organisms use burrows or shade to avoid extreme heat.</li>
  </ul>

  <p><b>Q10 temperature coefficient:</b> Q10 describes how much the rate of a biological process changes when temperature increases by 10°C.</p>
  <p><b>Formula:</b></p>
  <p>Q10 = (R2 / R1) ^ [10 / (T2 - T1)]</p>
  <ul>
    <li>R1 = reaction rate at the first temperature.</li>
    <li>R2 = reaction rate at the second temperature.</li>
    <li>T1 = initial temperature.</li>
    <li>T2 = final temperature.</li>
  </ul>
  <p><b>Example:</b> If a biological process occurs at a rate of 2 units at 20°C and 4 units at 30°C:</p>
  <p>Q10 = 4 / 2 = 2.</p>
  <p>This means the rate doubled following a 10°C increase. Q10 is an approximate measure and does not remain constant at all temperatures, especially near damaging temperature limits.</p>

  <h4>2.3.2. Light</h4>
  <p>Light is electromagnetic radiation from the sun and is the primary energy source for most ecosystems. It is essential for photosynthesis and influences plant development and animal behaviour.</p>

  <p><b>Ecological dimensions of light:</b></p>
  <ol>
    <li><b>Light intensity:</b> The amount of light energy reaching a surface. It influences the rate of photosynthesis, subject to other limiting factors.</li>
    <li><b>Light quality:</b> The wavelength or colour composition of light. Different wavelengths influence photosynthesis and plant development differently.</li>
    <li><b>Light duration:</b> The length of time an organism is exposed to light during a 24-hour period.</li>
  </ol>

  <p><b>Importance of light:</b></p>
  <ul>
    <li>Provides energy for photosynthesis.</li>
    <li>Controls flowering and seed germination in many plants.</li>
    <li>Influences daily activity patterns of animals.</li>
    <li>Regulates seasonal activities such as migration and reproduction.</li>
    <li>Influences vertical distribution of aquatic organisms.</li>
  </ul>

  <p><b>Photoperiodism:</b> The physiological response of organisms to the relative lengths of day and night.</p>
  <p>Plants are commonly classified according to flowering responses as:</p>
  <ul>
    <li><b>Short-day plants:</b> Flower when the night length exceeds a critical duration.</li>
    <li><b>Long-day plants:</b> Flower when the night length is shorter than a critical duration.</li>
    <li><b>Day-neutral plants:</b> Flowering is not strongly controlled by photoperiod.</li>
  </ul>
  <p>The actual response depends on species and environmental conditions. In many plants, uninterrupted night length is especially important.</p>

  <h4>2.3.3. Water</h4>
  <p>Water is an essential resource for all known forms of life. It acts as a solvent, participates in metabolic reactions, transports nutrients and helps regulate temperature.</p>

  <p><b>Importance of water in organisms:</b></p>
  <ul>
    <li>It is a major component of cells and tissues.</li>
    <li>It participates in photosynthesis.</li>
    <li>It transports dissolved minerals in plants.</li>
    <li>It supports digestion and metabolic reactions.</li>
    <li>It maintains cell turgidity in plants.</li>
    <li>It helps regulate body temperature in animals.</li>
  </ul>

  <p><b>Water availability and plant adaptations:</b></p>
  <ul>
    <li><b>Xerophytes:</b> Plants adapted to dry environments. Examples include many succulents and drought-resistant shrubs.</li>
    <li><b>Hydrophytes:</b> Plants adapted to aquatic or very wet environments.</li>
    <li><b>Mesophytes:</b> Plants adapted to environments with moderate water availability.</li>
  </ul>

  <p><b>Common xerophytic adaptations:</b></p>
  <ul>
    <li>Deep or widely spreading root systems.</li>
    <li>Thick waxy cuticles that reduce water loss.</li>
    <li>Reduced leaves or spines.</li>
    <li>Water-storage tissues.</li>
    <li>Stomatal regulation to reduce transpiration.</li>
  </ul>

  <p><b>Water stress:</b> A condition in which water availability is insufficient to meet the requirements of an organism. In plants it may cause wilting, reduced photosynthesis, poor growth and reduced crop yield.</p>

  <h4>2.3.4. Humidity</h4>
  <p>Humidity refers to the amount of water vapour present in the atmosphere. It influences evaporation, transpiration, heat exchange and the water balance of organisms.</p>

  <p><b>Relative humidity:</b> The percentage ratio of actual water vapour pressure to saturation water vapour pressure at the same temperature.</p>
  <p><b>Formula:</b></p>
  <p>Relative Humidity (%) = (Actual vapour pressure / Saturation vapour pressure) × 100</p>
  <p><b>Example:</b> If actual vapour pressure is 1.5 kPa and saturation vapour pressure is 3.0 kPa:</p>
  <p>Relative humidity = (1.5 / 3.0) × 100 = 50%.</p>
  <p>Low relative humidity generally increases the potential for evaporation and plant water loss, while high relative humidity reduces the gradient for evaporation.</p>

  <h4>2.3.5. Wind</h4>
  <p>Wind is the movement of air from areas of relatively high atmospheric pressure toward areas of relatively low atmospheric pressure.</p>
  <p><b>Ecological effects of wind:</b></p>
  <ul>
    <li>Increases evaporation and transpiration.</li>
    <li>Disperses pollen, seeds and spores.</li>
    <li>Influences plant shape and growth direction.</li>
    <li>Can cause mechanical damage to trees and crops.</li>
    <li>Moves heat and moisture between locations.</li>
    <li>Can increase soil erosion when vegetation cover is poor.</li>
  </ul>
  <p>Wind can be beneficial for seed dispersal but harmful when it causes excessive drying or erosion.</p>

  <h4>2.3.6. Atmospheric Gases</h4>
  <p>The atmosphere contains gases that are essential for ecological processes.</p>
  <ul>
    <li><b>Oxygen (O2):</b> Required for aerobic cellular respiration in most organisms.</li>
    <li><b>Carbon dioxide (CO2):</b> Used by plants and other photosynthetic organisms during photosynthesis.</li>
    <li><b>Nitrogen (N2):</b> Makes up most of the atmosphere, but most organisms cannot use atmospheric nitrogen directly. Nitrogen-fixing microorganisms convert it into biologically usable forms.</li>
    <li><b>Ozone (O3):</b> Stratospheric ozone absorbs much of the sun's harmful ultraviolet radiation.</li>
  </ul>
  <p>Changes in atmospheric gas concentrations can affect climate, plant productivity and ecosystem functioning.</p>

  <h4>2.3.7. Soil</h4>
  <p>Soil is a natural body composed of mineral particles, organic matter, water, air and living organisms. It provides plants with physical support, water and mineral nutrients.</p>

  <p><b>Important ecological soil properties:</b></p>
  <ul>
    <li><b>Soil texture:</b> The relative proportions of sand, silt and clay.</li>
    <li><b>Soil structure:</b> The arrangement of soil particles into aggregates.</li>
    <li><b>Soil pH:</b> A measure of soil acidity or alkalinity.</li>
    <li><b>Soil organic matter:</b> Decomposed and partially decomposed plant and animal materials.</li>
    <li><b>Soil moisture:</b> The amount of water held in soil pores.</li>
    <li><b>Soil nutrients:</b> Mineral elements required for plant growth.</li>
    <li><b>Soil depth:</b> The thickness of soil available for root development.</li>
  </ul>

  <p><b>Soil texture and water:</b></p>
  <ul>
    <li>Sandy soils generally have large particles, rapid drainage and relatively low water-holding capacity.</li>
    <li>Clay soils have very small particles and often hold more water, although some of it may be tightly held and unavailable to plants.</li>
    <li>Loamy soils contain a mixture of sand, silt and clay and often provide favourable conditions for agriculture.</li>
  </ul>

  <p><b>Soil pH:</b> Soil pH influences nutrient availability and microbial activity. Extremely acidic or alkaline conditions can restrict the availability of certain nutrients and affect plant growth.</p>

  <h4>2.3.8. Salinity</h4>
  <p>Salinity refers to the concentration of dissolved salts in soil or water. Excessive salinity can make it difficult for plants to absorb water because the water potential of the soil solution becomes more negative.</p>
  <p><b>Effects of high salinity:</b></p>
  <ul>
    <li>Reduces water uptake by plants.</li>
    <li>May cause ion toxicity.</li>
    <li>Can reduce seed germination and crop yield.</li>
    <li>Changes the composition of plant communities.</li>
  </ul>
  <p><b>Halophytes</b> are plants adapted to saline environments. Some tolerate salt through salt exclusion, storage in special tissues or salt secretion.</p>

  <h4>2.3.9. Topography and Elevation</h4>
  <p>Topography refers to the physical features and shape of the land surface, including slope, elevation and aspect.</p>
  <ul>
    <li><b>Elevation:</b> Higher elevations generally have lower average temperatures than nearby lower elevations.</li>
    <li><b>Slope:</b> Steep slopes often experience greater runoff and erosion.</li>
    <li><b>Aspect:</b> The direction a slope faces influences solar radiation, temperature and moisture.</li>
    <li><b>Landform:</b> Valleys, ridges and plateaus can create different local microclimates.</li>
  </ul>
  <p>Topography influences vegetation patterns, soil development, water movement and agricultural suitability.</p>

  <h4>2.3.10. Fire and Natural Disturbance</h4>
  <p>Fire is a disturbance that can change vegetation structure, nutrient cycling and habitat conditions. Its effects depend on frequency, intensity, season and ecosystem type.</p>
  <ul>
    <li>Some plant species have adaptations that allow them to recover after fire.</li>
    <li>Frequent severe fires can reduce vegetation cover and increase erosion.</li>
    <li>Fire can temporarily release nutrients from organic matter into the soil.</li>
    <li>Uncontrolled fires may destroy habitats and threaten biodiversity.</li>
  </ul>

  <h3>2.4. Biotic Environmental Factors</h3>
  <p>Biotic factors are the living components of an ecosystem and the relationships among them. They influence access to resources, survival, reproduction and population size.</p>

  <h4>2.4.1. Producers</h4>
  <p>Producers, also called autotrophs, manufacture organic food from inorganic materials using light or chemical energy.</p>
  <ul>
    <li><b>Photoautotrophs:</b> Use light energy to produce organic compounds. Examples include green plants, algae and cyanobacteria.</li>
    <li><b>Chemoautotrophs:</b> Obtain energy from chemical reactions and use it to produce organic compounds. Certain bacteria and archaea perform this process.</li>
  </ul>
  <p>Producers form the base of most food chains and introduce energy into ecosystems.</p>

  <h4>2.4.2. Consumers</h4>
  <p>Consumers are organisms that obtain energy and nutrients by feeding on other organisms or organic matter.</p>
  <ul>
    <li><b>Primary consumers:</b> Feed directly on producers. Examples include grasshoppers, cattle and rabbits.</li>
    <li><b>Secondary consumers:</b> Feed on primary consumers. Examples include many insect-eating birds and frogs.</li>
    <li><b>Tertiary consumers:</b> Feed on secondary consumers and may occupy higher trophic levels.</li>
    <li><b>Herbivores:</b> Feed mainly on plants.</li>
    <li><b>Carnivores:</b> Feed mainly on other animals.</li>
    <li><b>Omnivores:</b> Feed on both plant and animal materials.</li>
  </ul>

  <h4>2.4.3. Decomposers and Detritivores</h4>
  <p><b>Decomposers</b> break down dead organic matter and release simpler substances into the environment. Fungi and bacteria are major decomposers.</p>
  <p><b>Detritivores</b> ingest and physically break down dead organic materials. Examples include earthworms, millipedes and some insects.</p>
  <p><b>Ecological importance:</b></p>
  <ul>
    <li>Recycle nutrients.</li>
    <li>Break down dead plants and animals.</li>
    <li>Contribute to soil formation and fertility.</li>
    <li>Help maintain ecosystem nutrient cycles.</li>
  </ul>
  <p>Decomposition is essential because nutrients are reused rather than remaining permanently locked in dead organic matter.</p>

  <h4>2.4.4. Other Important Biotic Influences</h4>
  <ul>
    <li><b>Pathogens:</b> Disease-causing organisms that can reduce survival and reproduction.</li>
    <li><b>Pollinators:</b> Animals such as bees, butterflies and birds that transfer pollen between flowers.</li>
    <li><b>Competitors:</b> Organisms that use the same limited resources.</li>
    <li><b>Predators:</b> Organisms that capture and consume other organisms.</li>
    <li><b>Parasites:</b> Organisms that live in or on hosts and obtain resources at the host's expense.</li>
    <li><b>Mutualistic partners:</b> Organisms that participate in interactions beneficial to both partners.</li>
  </ul>

  <h3>2.5. Major Types of Biotic Interactions</h3>
  <p>Biotic interactions may be classified according to their effects on the interacting organisms.</p>

  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Interaction</th><th>Effect</th><th>Explanation and example</th></tr>
    <tr><td>Mutualism</td><td>+/+</td><td>Both species benefit. Example: bees obtain nectar while pollinating flowers.</td></tr>
    <tr><td>Commensalism</td><td>+/0</td><td>One benefits while the other is not significantly affected. Example: some epiphytes use trees for physical support.</td></tr>
    <tr><td>Parasitism</td><td>+/-</td><td>The parasite benefits while the host is harmed. Example: ticks feeding on mammals.</td></tr>
    <tr><td>Predation</td><td>+/-</td><td>A predator captures and consumes prey. Example: a lion hunting an antelope.</td></tr>
    <tr><td>Competition</td><td>-/-</td><td>Both organisms experience reduced performance when competing for limited resources.</td></tr>
    <tr><td>Amensalism</td><td>-/0</td><td>One species is harmed while the other is not significantly affected.</td></tr>
    <tr><td>Neutralism</td><td>0/0</td><td>Neither species has a measurable effect on the other under the conditions considered.</td></tr>
  </table>
  <p>The symbols +, - and 0 represent positive, negative and approximately neutral effects, respectively. Real ecological interactions can be more complex and may change with environmental conditions.</p>

  <h3>2.6. Liebig's Law of the Minimum</h3>
  <p>Liebig's Law of the Minimum states that plant growth or biological performance is limited by the essential resource that is in shortest supply relative to the organism's requirement.</p>
  <p>The principle is associated with Justus von Liebig, a nineteenth-century chemist who studied plant nutrition.</p>

  <p><b>Example:</b> A crop may have sufficient water, sunlight and potassium but insufficient nitrogen. Even if all other resources are abundant, nitrogen deficiency can restrict growth.</p>

  <p><b>The barrel analogy:</b> Imagine a barrel made from wooden boards of different heights. Each board represents the availability of an essential resource. The shortest board determines how much water the barrel can hold. Similarly, the scarcest essential resource can restrict biological performance.</p>

  <p><b>Important points:</b></p>
  <ul>
    <li>Essential resources are required for normal growth and reproduction.</li>
    <li>An organism cannot fully compensate for a severe shortage of one essential resource simply by receiving more of another.</li>
    <li>When the limiting resource is supplied, another resource may become limiting.</li>
    <li>The law is especially useful in understanding nutrient limitations in agriculture and ecosystems.</li>
  </ul>

  <p><b>Agricultural application:</b> If nitrogen is deficient in a crop field, applying an appropriate amount of nitrogen fertilizer may improve growth. However, fertilizer should be based on soil testing and crop requirements because excess fertilizer can pollute water and damage ecosystems.</p>

  <h3>2.7. Shelford's Law of Tolerance</h3>
  <p>Shelford's Law of Tolerance states that the distribution and success of an organism depend on its tolerance limits for environmental conditions. Each species has a range of environmental conditions within which it can survive and reproduce.</p>
  <p>The principle is associated with Victor Ernest Shelford.</p>

  <p><b>Important parts of a tolerance range:</b></p>
  <ol>
    <li><b>Minimum limit:</b> The lowest level of an environmental factor that an organism can tolerate.</li>
    <li><b>Optimum range:</b> Conditions under which the organism performs best.</li>
    <li><b>Zones of physiological stress:</b> Conditions near the lower or upper limits where organisms may survive but show reduced growth or reproduction.</li>
    <li><b>Maximum limit:</b> The highest level of the factor that the organism can tolerate.</li>
    <li><b>Zones of intolerance:</b> Conditions beyond the tolerance limits where the organism cannot survive for long.</li>
  </ol>

  <p><b>Ecological amplitude:</b> The range of environmental conditions within which a species can survive and function.</p>

  <p><b>Specialized tolerance terms:</b></p>
  <ul>
    <li><b>Stenothermal species:</b> Species that tolerate a narrow range of temperatures.</li>
    <li><b>Eurythermal species:</b> Species that tolerate a wide range of temperatures.</li>
    <li><b>Stenohaline species:</b> Species that tolerate a narrow range of salinity.</li>
    <li><b>Euryhaline species:</b> Species that tolerate a wide range of salinity.</li>
  </ul>

  <p><b>Example:</b> A freshwater fish may tolerate only a narrow range of salinity. If salt concentration increases beyond its tolerance, its ability to regulate water and ions may fail.</p>

  <h3>2.8. Comparison of Liebig's Law and Shelford's Law</h3>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Feature</th><th>Liebig's Law</th><th>Shelford's Law</th></tr>
    <tr><td>Main idea</td><td>Growth is limited by an essential resource in short supply.</td><td>Success depends on tolerance limits for environmental factors.</td></tr>
    <tr><td>Focus</td><td>Resource deficiency.</td><td>Both deficiency and excess.</td></tr>
    <tr><td>Example</td><td>Nitrogen deficiency limits crop growth.</td><td>Excessive temperature prevents survival.</td></tr>
    <tr><td>Application</td><td>Understanding nutrient limitation.</td><td>Understanding species distribution and environmental tolerance.</td></tr>
  </table>

  <p><b>Key distinction:</b> Liebig emphasizes the shortage of an essential resource, whereas Shelford emphasizes the full range of conditions an organism can tolerate, including both too little and too much.</p>

  <h3>2.9. Limiting Factors</h3>
  <p>A limiting factor is an environmental condition or resource that restricts the growth, reproduction, survival or distribution of an organism or population.</p>

  <p><b>Examples of limiting factors:</b></p>
  <ul>
    <li>Water shortage in arid regions.</li>
    <li>Low nitrogen availability in agricultural soils.</li>
    <li>Insufficient sunlight beneath a dense forest canopy.</li>
    <li>Extreme temperatures in mountain or desert environments.</li>
    <li>Food shortage in animal populations.</li>
    <li>Competition for nesting sites or breeding territories.</li>
  </ul>

  <p>Limiting factors can be abiotic or biotic. They can also change over time. For example, water may limit plant growth during a dry season, while nutrients may become more important during a rainy season.</p>

  <h3>2.10. Interactions Among Environmental Factors</h3>
  <p>Environmental factors rarely act independently. The effect of one factor may depend on the level of another factor.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>High temperature combined with low humidity can increase water loss in plants.</li>
    <li>High light intensity may not increase photosynthesis when water or carbon dioxide is severely limiting.</li>
    <li>Soil nutrient availability can change with soil pH.</li>
    <li>Wind can increase the drying effect of high temperature.</li>
    <li>Soil moisture influences the movement and availability of dissolved nutrients.</li>
  </ul>
  <p>This means ecological performance must be understood by considering several interacting factors rather than studying one factor in isolation.</p>

  <h3>2.11. Adaptation to Environmental Conditions</h3>
  <p>Adaptation refers to inherited characteristics that improve an organism's ability to survive and reproduce in a particular environment over generations.</p>

  <p><b>Major types of adaptation:</b></p>
  <ol>
    <li><b>Structural or morphological adaptation:</b> Physical features of an organism. Example: thick cuticles in plants living in dry environments.</li>
    <li><b>Physiological adaptation:</b> Internal functional processes. Example: regulation of water and salt balance.</li>
    <li><b>Behavioural adaptation:</b> Patterns of activity or behaviour. Example: animals becoming active at night to avoid daytime heat.</li>
  </ol>

  <p><b>Examples from different environments:</b></p>
  <ul>
    <li>Desert plants may have reduced leaves and extensive root systems.</li>
    <li>Some highland plants tolerate relatively low temperatures.</li>
    <li>Animals in dry environments may reduce daytime activity.</li>
    <li>Some aquatic organisms regulate internal salt and water concentrations.</li>
  </ul>

  <p>Adaptation should not be confused with short-term adjustment. An individual may acclimatize physiologically during its lifetime, while evolutionary adaptation involves inherited changes across generations.</p>

  <h3>2.12. Indicator Species</h3>
  <p>An indicator species is an organism whose presence, absence, abundance or condition provides information about environmental conditions.</p>
  <p><b>Examples:</b></p>
  <ul>
    <li>Some lichens are sensitive to air pollution and can help indicate air quality.</li>
    <li>Some aquatic invertebrates are sensitive to water pollution and help assess stream health.</li>
    <li>Changes in vegetation composition may indicate soil degradation or altered grazing pressure.</li>
  </ul>
  <p>Indicator species are useful, but they should be interpreted alongside other environmental measurements because one species alone may not reveal the entire condition of an ecosystem.</p>

  <h3>2.13. Environmental Factors and Natural Resource Management in Ethiopia</h3>
  <p>Ethiopia contains diverse environments, including highlands, lowlands, drylands, forests, wetlands and freshwater ecosystems. Environmental factors strongly influence land productivity and natural resource management.</p>

  <h4>2.13.1. Water Limitation in Drylands</h4>
  <p>In many dryland areas, low and variable rainfall limits plant growth and livestock production. Drought-tolerant vegetation, water harvesting, grazing management and soil-moisture conservation can help reduce vulnerability.</p>

  <h4>2.13.2. Temperature and Elevation in Highland Areas</h4>
  <p>Elevation influences temperature and growing conditions. Different crops and natural vegetation are therefore suited to different altitude zones. Land-use planning should consider local climate and slope conditions.</p>

  <h4>2.13.3. Soil Erosion on Sloping Land</h4>
  <p>Heavy rainfall, steep slopes and inadequate vegetation cover can increase soil erosion. Terracing, contour farming, vegetation restoration and controlled grazing can reduce soil loss.</p>

  <h4>2.13.4. Salinity and Irrigation</h4>
  <p>In poorly drained irrigated areas, salts may accumulate in the root zone. Suitable drainage, efficient irrigation and soil monitoring are important for managing salinity.</p>

  <h4>2.13.5. Biotic Pressure and Grazing</h4>
  <p>Excessive grazing can reduce vegetation cover, expose soil and contribute to erosion. Sustainable grazing systems allow vegetation to recover and help maintain ecosystem functions.</p>

  <h3>2.14. Differences Between Abiotic and Biotic Factors</h3>
  <table border="1" cellpadding="7" cellspacing="0" style="border-collapse:collapse;width:100%">
    <tr><th>Abiotic factors</th><th>Biotic factors</th></tr>
    <tr><td>Non-living components.</td><td>Living components and biological interactions.</td></tr>
    <tr><td>Include temperature, water, light and soil.</td><td>Include plants, animals, fungi and microorganisms.</td></tr>
    <tr><td>Influence organisms through physical and chemical conditions.</td><td>Influence organisms through feeding, competition, disease and cooperation.</td></tr>
    <tr><td>Can determine the types of organisms that can survive in an area.</td><td>Can influence population size and community structure.</td></tr>
  </table>

  <h3>2.15. Chapter Summary</h3>
  <ol>
    <li>Environmental factors influence organism survival, growth, reproduction and distribution.</li>
    <li>Abiotic factors are non-living components such as temperature, light, water, humidity, wind and soil.</li>
    <li>Biotic factors include producers, consumers, decomposers and interactions among organisms.</li>
    <li>Temperature affects metabolism, while light provides energy for photosynthesis and regulates biological rhythms.</li>
    <li>Water is essential for metabolism, transport and temperature regulation.</li>
    <li>Soil properties influence plant growth and nutrient availability.</li>
    <li>Liebig's Law explains how shortage of an essential resource can limit growth.</li>
    <li>Shelford's Law explains how both deficiency and excess of environmental factors affect organisms.</li>
    <li>Limiting factors may be abiotic or biotic and often interact.</li>
    <li>Adaptations help organisms survive and reproduce under particular environmental conditions.</li>
  </ol>

  <h3>2.16. Multiple Choice Questions (MCQs)</h3>
  <p><b>Choose the single best answer for each question.</b></p>

  <ol>
    <li>Which of the following is an abiotic factor?
      <ol type="A"><li>Fungi</li><li>Temperature</li><li>Bacteria</li><li>Grass</li></ol>
      <p><b>Answer: B. Temperature.</b> Temperature is a non-living physical condition of the environment.</p>
    </li>
    <li>Which organism is an autotroph?
      <ol type="A"><li>Lion</li><li>Rabbit</li><li>Green plant</li><li>Earthworm</li></ol>
      <p><b>Answer: C. Green plant.</b> Green plants produce organic compounds through photosynthesis.</p>
    </li>
    <li>The temperature at which an organism performs best is called:
      <ol type="A"><li>Maximum</li><li>Minimum</li><li>Optimum</li><li>Critical death point</li></ol>
      <p><b>Answer: C. Optimum.</b> It is the condition associated with the greatest performance for the process considered.</p>
    </li>
    <li>Which law states that growth may be limited by an essential resource in shortest supply?
      <ol type="A"><li>Shelford's Law</li><li>Liebig's Law</li><li>Hardy-Weinberg principle</li><li>Competitive exclusion principle</li></ol>
      <p><b>Answer: B. Liebig's Law.</b> It emphasizes limitation by insufficient essential resources.</p>
    </li>
    <li>Shelford's Law of Tolerance considers:
      <ol type="A"><li>Only resource deficiency</li><li>Only resource abundance</li><li>Both deficiency and excess</li><li>Only predation</li></ol>
      <p><b>Answer: C. Both deficiency and excess.</b> Organisms have lower and upper tolerance limits.</p>
    </li>
    <li>Which organisms are major decomposers?
      <ol type="A"><li>Fungi and bacteria</li><li>Lions and tigers</li><li>Grass and trees</li><li>Fish and birds</li></ol>
      <p><b>Answer: A. Fungi and bacteria.</b> They break down organic matter and recycle nutrients.</p>
    </li>
    <li>Photoperiodism refers to a response to:
      <ol type="A"><li>Soil texture</li><li>Day and night length</li><li>Wind direction</li><li>Soil salinity</li></ol>
      <p><b>Answer: B. Day and night length.</b> Photoperiod influences processes such as flowering.</p>
    </li>
    <li>A plant adapted to dry conditions is called:
      <ol type="A"><li>Hydrophyte</li><li>Xerophyte</li><li>Mesophyte</li><li>Halophyte</li></ol>
      <p><b>Answer: B. Xerophyte.</b> Xerophytes possess adaptations that help them cope with water shortage.</p>
    </li>
    <li>A plant adapted to saline conditions is called:
      <ol type="A"><li>Halophyte</li><li>Xerophyte</li><li>Hydrophyte</li><li>Mesophyte</li></ol>
      <p><b>Answer: A. Halophyte.</b> Halophytes tolerate relatively high salt concentrations.</p>
    </li>
    <li>Which is a primary consumer?
      <ol type="A"><li>Grass</li><li>Grasshopper</li><li>Fungus</li><li>Green algae</li></ol>
      <p><b>Answer: B. Grasshopper.</b> It feeds directly on producers such as grasses.</p>
    </li>
    <li>Which interaction benefits both species?
      <ol type="A"><li>Parasitism</li><li>Competition</li><li>Mutualism</li><li>Predation</li></ol>
      <p><b>Answer: C. Mutualism.</b> Both partners receive a benefit.</p>
    </li>
    <li>In parasitism:
      <ol type="A"><li>Both organisms benefit</li><li>One benefits and the host is harmed</li><li>Neither is affected</li><li>Both are always killed</li></ol>
      <p><b>Answer: B. One benefits and the host is harmed.</b> A parasite obtains resources from its host.</p>
    </li>
    <li>Which gas is directly used in photosynthesis?
      <ol type="A"><li>Oxygen</li><li>Nitrogen</li><li>Carbon dioxide</li><li>Argon</li></ol>
      <p><b>Answer: C. Carbon dioxide.</b> Photosynthetic organisms use CO2 to produce organic compounds.</p>
    </li>
    <li>Relative humidity is expressed as:
      <ol type="A"><li>A percentage</li><li>A distance</li><li>A mass</li><li>A soil texture class</li></ol>
      <p><b>Answer: A. A percentage.</b> It compares actual vapour pressure with saturation vapour pressure.</p>
    </li>
    <li>Which soil texture generally has the fastest drainage?
      <ol type="A"><li>Clay</li><li>Sand</li><li>Heavy clay</li><li>Fine clay</li></ol>
      <p><b>Answer: B. Sand.</b> Sandy soils have relatively large particles and larger pores.</p>
    </li>
    <li>Which organisms are endotherms?
      <ol type="A"><li>Most reptiles</li><li>Most fish</li><li>Birds and mammals</li><li>Most insects</li></ol>
      <p><b>Answer: C. Birds and mammals.</b> They produce substantial metabolic heat and regulate body temperature internally.</p>
    </li>
    <li>Stenothermal organisms tolerate:
      <ol type="A"><li>A narrow temperature range</li><li>A wide temperature range</li><li>Every salinity level</li><li>No temperature variation</li></ol>
      <p><b>Answer: A. A narrow temperature range.</b> Stenothermal describes narrow temperature tolerance.</p>
    </li>
    <li>Which factor can increase soil erosion on sloping land?
      <ol type="A"><li>Good vegetation cover</li><li>Heavy rainfall and steep slopes</li><li>Mulching</li><li>Terracing</li></ol>
      <p><b>Answer: B. Heavy rainfall and steep slopes.</b> Runoff can detach and transport soil particles.</p>
    </li>
    <li>Which of the following is a behavioural adaptation?
      <ol type="A"><li>Thick cuticle</li><li>Deep roots</li><li>Nocturnal activity</li><li>Water-storage tissue</li></ol>
      <p><b>Answer: C. Nocturnal activity.</b> It is a pattern of behaviour that may reduce exposure to daytime heat.</p>
    </li>
    <li>Which factor is biotic?
      <ol type="A"><li>Humidity</li><li>Salinity</li><li>Predation</li><li>Temperature</li></ol>
      <p><b>Answer: C. Predation.</b> Predation is an interaction between living organisms.</p>
    </li>
    <li>Which organism physically ingests and breaks down detritus?
      <ol type="A"><li>Detritivore</li><li>Autotroph</li><li>Primary producer</li><li>Photoautotroph</li></ol>
      <p><b>Answer: A. Detritivore.</b> Detritivores ingest dead organic material.</p>
    </li>
    <li>Which term describes organisms that tolerate a wide range of salinity?
      <ol type="A"><li>Stenohaline</li><li>Euryhaline</li><li>Stenothermal</li><li>Eurythermal</li></ol>
      <p><b>Answer: B. Euryhaline.</b> Euryhaline organisms tolerate broad salinity variation.</p>
    </li>
    <li>Which of the following is a major function of decomposers?
      <ol type="A"><li>Prevent all nutrient cycling</li><li>Recycle nutrients</li><li>Stop photosynthesis</li><li>Remove all soil organic matter</li></ol>
      <p><b>Answer: B. Recycle nutrients.</b> Decomposition returns nutrients to the environment.</p>
    </li>
    <li>If nitrogen is the nutrient in shortest supply relative to plant demand, it may:
      <ol type="A"><li>Increase all nutrients automatically</li><li>Limit plant growth</li><li>Stop soil formation</li><li>Remove sunlight</li></ol>
      <p><b>Answer: B. Limit plant growth.</b> This illustrates Liebig's Law of the Minimum.</p>
    </li>
    <li>Which environmental factor describes the direction a slope faces?
      <ol type="A"><li>Texture</li><li>Aspect</li><li>Humidity</li><li>Salinity</li></ol>
      <p><b>Answer: B. Aspect.</b> Aspect affects the amount of solar radiation received by a slope.</p>
    </li>
  </ol>

  <h3>2.17. True or False Questions</h3>
  <ol>
    <li>Temperature is an abiotic factor. <b>True.</b> It is a non-living physical condition.</li>
    <li>All organisms tolerate every environmental condition equally. <b>False.</b> Species have different tolerance ranges.</li>
    <li>Plants use carbon dioxide during photosynthesis. <b>True.</b> Carbon dioxide supplies carbon for organic compound production.</li>
    <li>Fungi and bacteria are important decomposers. <b>True.</b> They break down dead organic material.</li>
    <li>Liebig's Law focuses on shortages of essential resources. <b>True.</b> A resource in insufficient supply may limit growth.</li>
    <li>Shelford's Law considers only environmental excess. <b>False.</b> It considers both deficiency and excess.</li>
    <li>High soil salinity can make water uptake difficult for plants. <b>True.</b> It can create osmotic stress.</li>
    <li>Mutualism benefits both interacting species. <b>True.</b> Both partners benefit in the interaction.</li>
    <li>Stenothermal organisms tolerate a wide range of temperatures. <b>False.</b> They tolerate a narrow range.</li>
    <li>Decomposers are important in nutrient cycling. <b>True.</b> They return nutrients to the ecosystem.</li>
  </ol>

  <h3>2.18. Short-Answer Questions</h3>
  <ol>
    <li>Define environmental factors and give four examples.</li>
    <li>Differentiate abiotic and biotic factors.</li>
    <li>Explain the three cardinal temperatures.</li>
    <li>What is photoperiodism? Explain its ecological importance.</li>
    <li>Describe three ways in which water influences organisms.</li>
    <li>Differentiate xerophytes, hydrophytes and mesophytes.</li>
    <li>Define relative humidity and write its formula.</li>
    <li>Explain the ecological importance of soil texture and soil pH.</li>
    <li>Differentiate producers, consumers and decomposers.</li>
    <li>Explain mutualism, commensalism and parasitism with examples.</li>
    <li>State Liebig's Law of the Minimum.</li>
    <li>Explain Shelford's Law of Tolerance.</li>
    <li>What is a limiting factor? Give five examples.</li>
    <li>Differentiate structural, physiological and behavioural adaptations.</li>
    <li>Explain how environmental factors influence natural resource management in Ethiopia.</li>
  </ol>

  <h3>2.19. Essay Questions</h3>
  <ol>
    <li>Discuss the major abiotic environmental factors and explain how each influences the distribution and performance of organisms.</li>
    <li>Describe the major biotic components of an ecosystem and explain their ecological functions.</li>
    <li>Compare and contrast Liebig's Law of the Minimum and Shelford's Law of Tolerance using appropriate examples.</li>
    <li>Discuss the major types of biological interactions and their effects on interacting species.</li>
    <li>Explain how adaptations help organisms survive in dry, aquatic and highland environments.</li>
    <li>Discuss the importance of understanding environmental factors in sustainable natural resource management in Ethiopia.</li>
  </ol>

  <h3>2.20. Important Examination Points</h3>
  <ul>
    <li>Know the difference between abiotic and biotic factors.</li>
    <li>Memorize the cardinal temperature terms: minimum, optimum and maximum.</li>
    <li>Understand light intensity, quality, duration and photoperiodism.</li>
    <li>Know xerophytes, hydrophytes, mesophytes and halophytes.</li>
    <li>Understand the roles of producers, consumers, decomposers and detritivores.</li>
    <li>Remember the interaction signs: mutualism (+/+), commensalism (+/0), parasitism (+/-), competition (-/-).</li>
    <li>Distinguish Liebig's Law from Shelford's Law.</li>
    <li>Understand limiting factors and tolerance ranges.</li>
    <li>Be able to calculate relative humidity from vapour pressures.</li>
    <li>Connect ecological concepts with Ethiopian examples such as drought, soil erosion, salinity and grazing pressure.</li>
  </ul>

  <h3>2.21. Key Terms and Definitions</h3>
  <ul>
    <li><b>Abiotic factor:</b> A non-living environmental component.</li>
    <li><b>Biotic factor:</b> A living component or biological interaction.</li>
    <li><b>Photoperiodism:</b> A biological response to day and night length.</li>
    <li><b>Xerophyte:</b> A plant adapted to dry conditions.</li>
    <li><b>Hydrophyte:</b> A plant adapted to aquatic or very wet conditions.</li>
    <li><b>Mesophyte:</b> A plant adapted to moderate water conditions.</li>
    <li><b>Halophyte:</b> A plant adapted to saline conditions.</li>
    <li><b>Limiting factor:</b> A condition or resource that restricts biological performance.</li>
    <li><b>Ecological amplitude:</b> The range of environmental conditions a species can tolerate.</li>
    <li><b>Autotroph:</b> An organism that produces organic compounds from inorganic materials.</li>
    <li><b>Heterotroph:</b> An organism that obtains organic nutrients from other organisms or organic matter.</li>
    <li><b>Decomposer:</b> An organism that chemically breaks down dead organic matter.</li>
    <li><b>Indicator species:</b> A species that provides information about environmental conditions.</li>
  </ul>
  `;

  const chapters = notesData.ecology.chapters || [];

  if (!chapters[1]) {
    chapters[1] = { title: "", content: "" };
  }

  chapters[1].title = "Chapter 2: Abiotic and Biotic Environmental Factors";
  chapters[1].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 2 loaded successfully.");
})();
