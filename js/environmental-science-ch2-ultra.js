(() => {
  if (typeof notesData === "undefined" || !notesData.environment) {
    console.error("FALMEX ACADEMY: Environmental Science data not found.");
    return;
  }

  if (!notesData.environment.chapters || notesData.environment.chapters.length < 7) {
    console.error("FALMEX ACADEMY: The seven-chapter course structure is missing.");
    return;
  }

  const chapter2 = {
    title: "Chapter 2: Earth's Spheres and Earth Systems",
    content: `
<h2>CHAPTER 2: EARTH'S SPHERES AND EARTH SYSTEMS</h2>

<h3>2.1. Learning Objectives</h3>
<p>After studying this chapter, students should be able to:</p>
<ul>
<li>Define Earth system and explain the concept of Earth's spheres.</li>
<li>Identify and describe the atmosphere, hydrosphere, geosphere, and biosphere.</li>
<li>Explain the major layers, components, and functions of each sphere.</li>
<li>Analyze interactions and exchanges of matter and energy among Earth's spheres.</li>
<li>Describe the water, carbon, nitrogen, and phosphorus cycles.</li>
<li>Explain the roles of solar energy and Earth's internal energy in environmental processes.</li>
<li>Differentiate positive and negative feedback mechanisms.</li>
<li>Explain how natural processes and human activities influence Earth systems.</li>
<li>Apply Earth system concepts to environmental conditions in Ethiopia.</li>
</ul>

<h3>2.2. Introduction to Earth as a System</h3>
<p>Earth is a complex, dynamic planet made up of many interacting physical, chemical, and biological components. These components do not function independently. They exchange matter and energy continuously, forming what scientists call the <strong>Earth system</strong>.</p>

<p>An Earth system is the integrated set of interacting components and processes that operate on, above, and within the planet. It includes the atmosphere, hydrosphere, geosphere, and biosphere, together with the flows of energy and matter connecting them.</p>

<p>For example, rainfall begins with water evaporating from oceans, lakes, rivers, and land surfaces. Water vapor enters the atmosphere, condenses into clouds, and eventually falls as precipitation. Some water infiltrates soil, some flows into rivers, and some is absorbed by plants. Plants release water vapor through transpiration. This single process connects the atmosphere, hydrosphere, geosphere, and biosphere.</p>

<h4>2.2.1. Characteristics of Earth as a system</h4>
<ul>
<li><strong>Interconnected:</strong> A change in one sphere can affect other spheres.</li>
<li><strong>Dynamic:</strong> Earth systems change continuously through natural processes and human activities.</li>
<li><strong>Complex:</strong> Many processes occur simultaneously and influence one another.</li>
<li><strong>Energy-driven:</strong> Solar radiation and internal heat drive many Earth processes.</li>
<li><strong>Matter-cycling:</strong> Water, carbon, nitrogen, and other materials move through different parts of Earth.</li>
<li><strong>Feedback-controlled:</strong> Some changes are amplified, while others are reduced through feedback mechanisms.</li>
</ul>

<h3>2.3. The Four Major Spheres of Earth</h3>
<p>Earth is commonly described using four major environmental spheres:</p>
<ol>
<li>Atmosphere: the gaseous envelope surrounding Earth.</li>
<li>Hydrosphere: all water found on Earth.</li>
<li>Geosphere: the solid Earth, including rocks, minerals, landforms, and Earth's interior.</li>
<li>Biosphere: all living organisms and the regions where life exists.</li>
</ol>

<p>These spheres are useful scientific categories. However, they overlap and interact rather than forming four completely separate systems.</p>

<h3>2.4. The Atmosphere</h3>
<p>The <strong>atmosphere</strong> is the layer of gases surrounding Earth, held in place by gravitational attraction. It provides gases essential for life, regulates temperature, influences weather and climate, and protects organisms from some harmful forms of solar radiation and incoming space materials.</p>

<h4>2.4.1. Composition of the atmosphere</h4>
<p>Dry air near Earth's surface consists mainly of nitrogen and oxygen, with smaller amounts of argon, carbon dioxide, and other gases. The approximate composition by volume is:</p>

<table>
<tr><th>Gas</th><th>Approximate proportion</th><th>Importance</th></tr>
<tr><td>Nitrogen (N₂)</td><td>78.08%</td><td>Important reservoir for the nitrogen cycle and essential for proteins and nucleic acids after biological or industrial conversion into usable forms.</td></tr>
<tr><td>Oxygen (O₂)</td><td>20.95%</td><td>Supports aerobic respiration and combustion.</td></tr>
<tr><td>Argon (Ar)</td><td>0.93%</td><td>A relatively unreactive noble gas.</td></tr>
<tr><td>Carbon dioxide (CO₂)</td><td>About 0.04%, varying over time</td><td>Used in photosynthesis and contributes to the natural greenhouse effect.</td></tr>
<tr><td>Other trace gases</td><td>Small amounts</td><td>Include neon, helium, methane, ozone, and others.</td></tr>
</table>

<p><strong>Important:</strong> Water vapor is variable in the atmosphere and is not included in the standard percentages for dry air. Its concentration changes with temperature, location, and weather conditions.</p>

<h4>2.4.2. Major layers of the atmosphere</h4>
<p>The atmosphere is divided into layers mainly according to how temperature changes with altitude.</p>

<p><strong>1. Troposphere</strong></p>
<ul>
<li>It is the lowest atmospheric layer.</li>
<li>Most atmospheric water vapor, clouds, and weather phenomena occur here.</li>
<li>It contains most of the atmosphere's mass.</li>
<li>Temperature generally decreases with increasing altitude in the troposphere.</li>
<li>Its average thickness is about 8 km near the poles and 18 km near the equator, although actual conditions vary.</li>
</ul>
<p><strong>Environmental importance:</strong> The troposphere supports weather processes, rainfall, cloud formation, and the exchange of gases between the surface and atmosphere.</p>

<p><strong>2. Stratosphere</strong></p>
<ul>
<li>It lies above the troposphere.</li>
<li>It contains the ozone layer, where ozone concentration is relatively high.</li>
<li>Temperature generally increases with altitude because ozone absorbs ultraviolet radiation.</li>
</ul>
<p><strong>Environmental importance:</strong> Stratospheric ozone absorbs much of the Sun's harmful ultraviolet-B radiation, helping protect living organisms.</p>

<p><strong>3. Mesosphere</strong></p>
<ul>
<li>It lies above the stratosphere.</li>
<li>Temperature generally decreases with altitude.</li>
<li>Many small meteoroids burn up in this region due to interactions with atmospheric gases.</li>
</ul>

<p><strong>4. Thermosphere</strong></p>
<ul>
<li>It is located above the mesosphere.</li>
<li>Temperatures can become very high because atmospheric gases absorb high-energy solar radiation.</li>
<li>Parts of the ionosphere overlap with this region.</li>
<li>Auroras occur mainly in the upper atmosphere in this region.</li>
</ul>

<p><strong>5. Exosphere</strong></p>
<ul>
<li>It is the outermost atmospheric region.</li>
<li>Gas particles are extremely widely spaced.</li>
<li>It gradually merges into outer space.</li>
</ul>

<p><strong>Order from Earth's surface upward:</strong> Troposphere → Stratosphere → Mesosphere → Thermosphere → Exosphere.</p>

<h4>2.4.3. Functions of the atmosphere</h4>
<ol>
<li><strong>Gas supply:</strong> Provides oxygen for respiration and carbon dioxide for photosynthesis.</li>
<li><strong>Temperature regulation:</strong> Greenhouse gases absorb and re-emit infrared radiation, helping maintain temperatures suitable for life.</li>
<li><strong>Protection:</strong> The ozone layer absorbs much harmful ultraviolet radiation, while the atmosphere also causes many small incoming space particles to burn or break apart.</li>
<li><strong>Weather and climate:</strong> Atmospheric circulation distributes heat and moisture around the planet.</li>
<li><strong>Water-cycle participation:</strong> Water evaporates, condenses, and returns to the surface as precipitation.</li>
<li><strong>Transport:</strong> Winds move heat, moisture, dust, pollen, and other particles.</li>
</ol>

<h4>2.4.4. The greenhouse effect</h4>
<p>The <strong>greenhouse effect</strong> is a natural process in which certain atmospheric gases absorb and emit infrared radiation, reducing the rate at which heat escapes directly to space and warming Earth's surface and lower atmosphere.</p>

<p>Important greenhouse gases include water vapor, carbon dioxide, methane, nitrous oxide, and ozone. Human activities have increased concentrations of several long-lived greenhouse gases, strengthening the natural greenhouse effect and causing global warming.</p>

<p><strong>Basic process:</strong></p>
<ol>
<li>Solar shortwave radiation passes through the atmosphere.</li>
<li>Earth's surface absorbs part of this energy and becomes warmer.</li>
<li>The surface emits energy as longwave infrared radiation.</li>
<li>Greenhouse gases absorb and emit some of this infrared radiation.</li>
<li>This process warms the surface and lower atmosphere compared with a planet without the natural greenhouse effect.</li>
</ol>

<p><strong>Do not confuse:</strong> The natural greenhouse effect makes Earth habitable. The enhanced greenhouse effect caused by increasing greenhouse gas concentrations leads to additional warming.</p>

<h3>2.5. The Hydrosphere</h3>
<p>The <strong>hydrosphere</strong> includes all water on Earth in liquid, solid, and gaseous forms. It includes oceans, seas, rivers, lakes, groundwater, glaciers, ice sheets, soil moisture, and atmospheric water vapor.</p>

<h4>2.5.1. Distribution of Earth's water</h4>
<p>Approximately 97.5% of Earth's water is saline water, mainly in oceans and seas, while about 2.5% is freshwater. Most freshwater is stored in glaciers, ice caps, and groundwater. Only a small fraction is readily available in rivers, lakes, and other surface-water bodies.</p>

<table>
<tr><th>Water reservoir</th><th>Examples</th><th>Importance</th></tr>
<tr><td>Oceans and seas</td><td>Indian Ocean, Atlantic Ocean</td><td>Major water reservoir, climate regulation, marine ecosystems.</td></tr>
<tr><td>Surface freshwater</td><td>Rivers and lakes</td><td>Drinking-water supply, irrigation, fisheries, and ecosystems.</td></tr>
<tr><td>Groundwater</td><td>Water stored in aquifers</td><td>Water supply for communities, agriculture, and ecosystems.</td></tr>
<tr><td>Glaciers and ice</td><td>Mountain glaciers and ice sheets</td><td>Long-term freshwater storage and influence on sea level.</td></tr>
<tr><td>Atmospheric water</td><td>Water vapor and clouds</td><td>Cloud formation and precipitation.</td></tr>
<tr><td>Soil moisture</td><td>Water held in soil pores</td><td>Supports plant growth and soil organisms.</td></tr>
</table>

<h4>2.5.2. Importance of the hydrosphere</h4>
<ul>
<li>Water is essential for cellular metabolism and life processes.</li>
<li>It provides habitats for aquatic organisms.</li>
<li>It regulates climate by storing and transporting heat.</li>
<li>It supports agriculture, industry, sanitation, and energy production.</li>
<li>It transports nutrients and sediments.</li>
<li>It participates in weathering, erosion, and soil formation.</li>
</ul>

<h4>2.5.3. Water as a renewable but limited resource</h4>
<p>Water is continuously renewed through the hydrological cycle, but usable freshwater is not unlimited at a particular location or time. Water may be polluted, inaccessible, unevenly distributed, or withdrawn faster than local aquifers and rivers can recover.</p>

<p>Therefore, the renewable nature of the global water cycle does not mean that every community has an unlimited supply of clean water.</p>

<h3>2.6. The Geosphere</h3>
<p>The <strong>geosphere</strong> is the solid part of Earth. It includes rocks, minerals, soil, landforms, mountains, oceanic crust, continental crust, and Earth's internal layers.</p>

<p>The geosphere provides the physical foundation on which terrestrial ecosystems and human settlements develop. It also supplies minerals, construction materials, and many natural resources.</p>

<h4>2.6.1. Internal structure of Earth</h4>
<p>Earth's interior is commonly divided into three major compositional layers: crust, mantle, and core.</p>

<p><strong>1. Crust</strong></p>
<ul>
<li>The crust is Earth's thin, outermost solid layer.</li>
<li>Continental crust is generally thicker and less dense than oceanic crust.</li>
<li>Oceanic crust is generally thinner and denser than continental crust.</li>
<li>It contains rocks and minerals that form the foundation of continents and ocean basins.</li>
</ul>

<p><strong>2. Mantle</strong></p>
<ul>
<li>The mantle lies beneath the crust and extends to a depth of approximately 2,900 km.</li>
<li>It consists mainly of hot, solid silicate rocks that can deform and flow very slowly over geological time.</li>
<li>Heat transfer and mantle movement contribute to plate tectonic processes.</li>
</ul>

<p><strong>3. Core</strong></p>
<ul>
<li>The core is Earth's central region, composed mainly of iron and nickel.</li>
<li>The outer core is liquid.</li>
<li>The inner core is solid because of the extremely high pressure.</li>
<li>Movement of electrically conducting liquid metal in the outer core contributes to the generation of Earth's magnetic field.</li>
</ul>

<h4>2.6.2. Major geological processes</h4>

<p><strong>Plate tectonics:</strong> Earth's outer rigid shell is divided into tectonic plates that move slowly relative to one another. Their interactions contribute to mountain building, earthquakes, volcanism, and the formation of ocean basins.</p>

<p><strong>Weathering:</strong> The breakdown or alteration of rocks and minerals at or near Earth's surface. It may be physical, chemical, or biological.</p>

<p><strong>Erosion:</strong> The detachment and transport of soil or rock materials by agents such as water, wind, ice, and gravity.</p>

<p><strong>Deposition:</strong> The accumulation of transported sediments when the transporting agent loses energy or carrying capacity.</p>

<p><strong>Soil formation:</strong> The development of soil through interactions among parent material, climate, organisms, relief, and time.</p>

<h4>2.6.3. Importance of the geosphere</h4>
<ul>
<li>Provides land and physical habitats for terrestrial organisms.</li>
<li>Supplies minerals, metals, construction materials, and fossil fuel resources.</li>
<li>Stores groundwater in geological formations.</li>
<li>Provides soil-forming materials and nutrients.</li>
<li>Influences landscapes, drainage systems, and regional climate.</li>
<li>Participates in the long-term carbon cycle through weathering and sediment formation.</li>
</ul>

<h3>2.7. The Biosphere</h3>
<p>The <strong>biosphere</strong> is the global zone of Earth where life exists. It includes all living organisms and the parts of the atmosphere, hydrosphere, and geosphere that support life.</p>

<p>The biosphere includes microorganisms in soil and water, plants on land, animals, fungi, and organisms living in extreme environments. Life is distributed unevenly because organisms require suitable environmental conditions.</p>

<h4>2.7.1. Levels of biological organization</h4>
<ol>
<li><strong>Organism:</strong> One individual living entity, such as a tree, bird, or bacterium.</li>
<li><strong>Population:</strong> Individuals of the same species living in a particular area and time.</li>
<li><strong>Community:</strong> Populations of different species living and interacting in an area.</li>
<li><strong>Ecosystem:</strong> A community interacting with its physical environment.</li>
<li><strong>Biome:</strong> A large ecological region characterized by climate and typical vegetation and organisms.</li>
<li><strong>Biosphere:</strong> The global sum of all ecosystems and regions where life exists.</li>
</ol>

<h4>2.7.2. Major functions of the biosphere</h4>
<ul>
<li>Captures and transforms energy through photosynthesis and other biological processes.</li>
<li>Participates in nutrient cycling.</li>
<li>Regulates atmospheric gases through photosynthesis, respiration, and decomposition.</li>
<li>Supports food webs and ecological interactions.</li>
<li>Contributes to soil formation and maintenance of soil fertility.</li>
<li>Provides food, medicine, raw materials, and other ecosystem services.</li>
</ul>

<h4>2.7.3. The biosphere and biodiversity</h4>
<p>Biodiversity refers to the variety of life at genetic, species, and ecosystem levels. High biodiversity can contribute to ecosystem functioning, resilience, and the provision of ecosystem services. However, the relationship between biodiversity and ecosystem stability depends on ecological context, species roles, and environmental conditions.</p>

<h3>2.8. Interactions Among Earth's Spheres</h3>
<p>The four spheres are connected by continuous exchanges of matter and energy. Environmental events usually involve more than one sphere.</p>

<table>
<tr><th>Interaction</th><th>Example</th><th>Explanation</th></tr>
<tr><td>Atmosphere–Hydrosphere</td><td>Evaporation and rainfall</td><td>Water moves between Earth's surface and the atmosphere.</td></tr>
<tr><td>Hydrosphere–Geosphere</td><td>River erosion</td><td>Flowing water removes and transports rock and soil materials.</td></tr>
<tr><td>Geosphere–Biosphere</td><td>Plant growth in soil</td><td>Plants obtain water and mineral nutrients from soil.</td></tr>
<tr><td>Atmosphere–Biosphere</td><td>Photosynthesis and respiration</td><td>Organisms exchange gases with the atmosphere.</td></tr>
<tr><td>Hydrosphere–Biosphere</td><td>Aquatic ecosystems</td><td>Water provides habitats and resources for aquatic organisms.</td></tr>
<tr><td>Atmosphere–Geosphere</td><td>Volcanic emissions and weathering</td><td>Geological processes release gases, while atmospheric conditions influence rock weathering.</td></tr>
</table>

<h4>2.8.1. Case study: Heavy rainfall and flooding</h4>
<p>Consider a period of intense rainfall in a highland watershed:</p>
<ol>
<li><strong>Atmosphere:</strong> Moist air and cloud formation produce heavy precipitation.</li>
<li><strong>Hydrosphere:</strong> Rainwater increases river discharge and surface runoff.</li>
<li><strong>Geosphere:</strong> Runoff may remove soil, transport sediment, and trigger slope instability.</li>
<li><strong>Biosphere:</strong> Flooding may damage crops, vegetation, habitats, livestock, and human settlements.</li>
</ol>
<p>This example demonstrates that one environmental event can produce effects across all four spheres.</p>

<h3>2.9. Energy in the Earth System</h3>
<p>Energy drives many environmental processes. Two major sources are solar energy from the Sun and internal heat from within Earth.</p>

<h4>2.9.1. Solar energy</h4>
<p>Solar energy is the dominant energy source for many surface environmental processes. It drives:</p>
<ul>
<li>Photosynthesis and primary production.</li>
<li>Evaporation and the water cycle.</li>
<li>Atmospheric circulation and weather.</li>
<li>Ocean surface circulation and climate processes.</li>
<li>Temperature differences across Earth's surface.</li>
</ul>

<h4>2.9.2. Earth's internal heat</h4>
<p>Earth's internal energy comes from heat remaining from planetary formation and radioactive decay within Earth. It contributes to mantle movement, plate tectonics, volcanism, and geothermal energy.</p>

<h4>2.9.3. Energy balance</h4>
<p>Earth's average temperature is influenced by the balance between incoming solar radiation and outgoing energy emitted back to space.</p>

<p>A simplified conceptual relationship is:</p>
<p><strong>Energy imbalance = Incoming energy − Outgoing energy</strong></p>
<ul>
<li>If incoming and outgoing energy are approximately equal over time, Earth's average energy content is relatively stable.</li>
<li>If incoming energy exceeds outgoing energy, the Earth system gains energy and tends to warm.</li>
<li>If outgoing energy exceeds incoming energy, the Earth system loses energy and tends to cool.</li>
</ul>

<p>This is a simplified global energy-budget concept. Actual climate behavior also depends on heat storage in oceans, clouds, surface reflectivity, greenhouse gases, and other processes.</p>

<h3>2.10. Biogeochemical Cycles</h3>
<p>A <strong>biogeochemical cycle</strong> is the movement and transformation of chemical elements and compounds through biological organisms, geological materials, water, and the atmosphere.</p>

<p>These cycles connect Earth's spheres and maintain the availability of essential materials for life.</p>

<h4>2.10.1. The Hydrological or Water Cycle</h4>
<p>The hydrological cycle describes the continuous movement of water among the atmosphere, land, oceans, and living organisms.</p>

<p><strong>Major processes:</strong></p>
<ul>
<li><strong>Evaporation:</strong> Liquid water changes into water vapor due to energy input.</li>
<li><strong>Transpiration:</strong> Plants release water vapor, mainly through stomata in leaves.</li>
<li><strong>Evapotranspiration:</strong> Combined water transfer to the atmosphere through evaporation and plant transpiration.</li>
<li><strong>Condensation:</strong> Water vapor changes into liquid droplets or ice crystals.</li>
<li><strong>Precipitation:</strong> Water falls from the atmosphere as rain, snow, hail, or other forms.</li>
<li><strong>Infiltration:</strong> Water enters the soil surface.</li>
<li><strong>Percolation:</strong> Water moves downward through soil and geological materials.</li>
<li><strong>Runoff:</strong> Water flows over the land surface into streams, rivers, lakes, or oceans.</li>
<li><strong>Groundwater flow:</strong> Water moves through saturated underground materials.</li>
</ul>

<p><strong>Simple sequence:</strong> Evaporation and transpiration → Condensation → Precipitation → Infiltration and runoff → Collection and storage → Evaporation again.</p>

<p><strong>Environmental importance:</strong> The water cycle distributes freshwater, supports agriculture, recharges groundwater, regulates climate, and maintains aquatic and terrestrial ecosystems.</p>

<h4>2.10.2. The Carbon Cycle</h4>
<p>The carbon cycle describes the movement of carbon among the atmosphere, organisms, oceans, soils, rocks, and fossil fuel deposits.</p>

<p><strong>Major carbon-cycle processes:</strong></p>
<ul>
<li><strong>Photosynthesis:</strong> Plants and other photosynthetic organisms absorb carbon dioxide and convert carbon into organic molecules.</li>
<li><strong>Respiration:</strong> Organisms break down organic molecules to release energy, returning carbon dioxide to the environment.</li>
<li><strong>Decomposition:</strong> Microorganisms break down dead organic matter, releasing carbon dioxide and sometimes methane under oxygen-poor conditions.</li>
<li><strong>Combustion:</strong> Burning biomass and fossil fuels releases carbon-containing gases, particularly carbon dioxide.</li>
<li><strong>Ocean exchange:</strong> Carbon dioxide dissolves in and escapes from ocean water.</li>
<li><strong>Sedimentation and burial:</strong> Some carbon is stored in marine sediments and rocks over long periods.</li>
<li><strong>Weathering and volcanic activity:</strong> Geological processes participate in the long-term carbon cycle.</li>
</ul>

<p><strong>Importance:</strong> Carbon is a major building element of carbohydrates, proteins, lipids, and nucleic acids. The carbon cycle also influences climate because atmospheric carbon dioxide is a greenhouse gas.</p>

<p><strong>Human influence:</strong> Fossil fuel combustion, deforestation, and some land-use changes transfer additional carbon into the atmosphere or reduce natural carbon storage.</p>

<h4>2.10.3. The Nitrogen Cycle</h4>
<p>Nitrogen is essential for amino acids, proteins, enzymes, chlorophyll, and nucleic acids. Although atmospheric nitrogen gas (N₂) is abundant, most plants cannot use atmospheric nitrogen directly.</p>

<p><strong>Major processes:</strong></p>
<ol>
<li><strong>Nitrogen fixation:</strong> Certain microorganisms convert atmospheric nitrogen gas into ammonia or related forms. Lightning and industrial processes also contribute to nitrogen fixation.</li>
<li><strong>Nitrification:</strong> Microorganisms oxidize ammonium into nitrite and then nitrate under suitable conditions.</li>
<li><strong>Assimilation:</strong> Plants absorb ammonium or nitrate and incorporate nitrogen into organic molecules. Animals obtain nitrogen by feeding.</li>
<li><strong>Ammonification:</strong> Decomposers convert organic nitrogen in wastes and dead organisms into ammonium.</li>
<li><strong>Denitrification:</strong> Certain microorganisms convert nitrate into gaseous nitrogen forms, returning nitrogen to the atmosphere, often under oxygen-limited conditions.</li>
</ol>

<p><strong>Importance:</strong> The nitrogen cycle maintains nitrogen availability for biological production and influences soil fertility and aquatic ecosystem productivity.</p>

<h4>2.10.4. The Phosphorus Cycle</h4>
<p>Phosphorus is essential for DNA, RNA, ATP, phospholipids, bones, and teeth. Unlike the carbon and nitrogen cycles, the phosphorus cycle has no major atmospheric gaseous phase under ordinary environmental conditions.</p>

<p><strong>Major processes:</strong></p>
<ul>
<li><strong>Weathering:</strong> Phosphate-containing rocks release phosphate ions into soil and water.</li>
<li><strong>Plant uptake:</strong> Plants absorb available phosphate from soil or water.</li>
<li><strong>Food-chain transfer:</strong> Animals obtain phosphorus by consuming plants or other animals.</li>
<li><strong>Decomposition:</strong> Organic phosphorus is released back into soil and water.</li>
<li><strong>Sedimentation:</strong> Phosphorus may accumulate in aquatic sediments and eventually contribute to rock formation.</li>
<li><strong>Geological uplift:</strong> Geological processes expose phosphate-containing rocks at Earth's surface over long time periods.</li>
</ul>

<p><strong>Environmental concern:</strong> Excessive phosphorus entering lakes and rivers from fertilizers, sewage, and runoff can stimulate excessive algal growth and contribute to eutrophication.</p>

<h4>2.10.5. Comparison of major biogeochemical cycles</h4>
<table>
<tr><th>Cycle</th><th>Major reservoir</th><th>Important processes</th><th>Environmental importance</th></tr>
<tr><td>Water</td><td>Oceans</td><td>Evaporation, condensation, precipitation, runoff</td><td>Freshwater distribution and climate regulation</td></tr>
<tr><td>Carbon</td><td>Rocks, oceans, soils, and atmosphere</td><td>Photosynthesis, respiration, decomposition, combustion</td><td>Organic molecules and climate regulation</td></tr>
<tr><td>Nitrogen</td><td>Atmosphere</td><td>Fixation, nitrification, assimilation, ammonification, denitrification</td><td>Proteins, nucleic acids, and soil fertility</td></tr>
<tr><td>Phosphorus</td><td>Rocks and sediments</td><td>Weathering, uptake, decomposition, sedimentation</td><td>ATP, DNA, cell membranes, and bones</td></tr>
</table>

<h3>2.11. Feedback Mechanisms in Earth Systems</h3>
<p>A <strong>feedback mechanism</strong> occurs when the result of a process influences the process that produced it. Feedbacks help determine how environmental systems respond to change.</p>

<h4>2.11.1. Negative feedback</h4>
<p>Negative feedback reduces or counteracts an initial disturbance. It tends to stabilize a system, although it does not always completely prevent change.</p>
<p><strong>Example:</strong> As atmospheric carbon dioxide increases, some additional carbon may be absorbed by oceans and vegetation. This uptake can reduce the rate of atmospheric carbon dioxide increase relative to what it would otherwise be. However, these natural sinks have limits and may weaken under some conditions.</p>

<h4>2.11.2. Positive feedback</h4>
<p>Positive feedback amplifies an initial disturbance, making the original change stronger.</p>
<p><strong>Example: Ice-albedo feedback.</strong></p>
<ol>
<li>Temperature increases.</li>
<li>Snow and ice cover may decrease.</li>
<li>Darker land or ocean surfaces become exposed.</li>
<li>Darker surfaces absorb more solar energy than bright snow and ice.</li>
<li>Additional energy absorption contributes to further warming and melting.</li>
</ol>

<table>
<tr><th>Negative feedback</th><th>Positive feedback</th></tr>
<tr><td>Counteracts an initial change.</td><td>Amplifies an initial change.</td></tr>
<tr><td>Often promotes stabilization.</td><td>Can promote further change.</td></tr>
<tr><td>Example: Some carbon uptake by natural sinks.</td><td>Example: Ice-albedo feedback.</td></tr>
</table>

<p><strong>Examination warning:</strong> Positive feedback does not mean a beneficial effect, and negative feedback does not mean a harmful effect. The words positive and negative describe whether a feedback amplifies or counteracts the original change.</p>

<h3>2.12. Natural Processes and Human Impacts on Earth Systems</h3>
<p>Earth systems are influenced by natural processes and human activities. Understanding the difference is important for environmental assessment.</p>

<h4>2.12.1. Natural influences</h4>
<ul>
<li>Volcanic eruptions can release gases and particles into the atmosphere.</li>
<li>Earthquakes can alter landforms and damage infrastructure.</li>
<li>Natural climate variability changes rainfall and temperature patterns.</li>
<li>Floods and droughts can alter ecosystems and water availability.</li>
<li>Weathering and erosion continuously reshape landscapes.</li>
</ul>

<h4>2.12.2. Human influences</h4>
<ul>
<li>Fossil fuel combustion increases atmospheric greenhouse gas concentrations.</li>
<li>Deforestation changes carbon storage, habitats, and local water processes.</li>
<li>Mining can alter landforms and generate waste materials.</li>
<li>Agricultural fertilizers can increase nitrogen and phosphorus inputs to water bodies.</li>
<li>Urbanization changes surface drainage, vegetation cover, and local temperature.</li>
<li>Pollution can alter air, water, and soil quality.</li>
</ul>

<h4>2.12.3. Example: Deforestation as a multi-sphere problem</h4>
<p>When a forest is cleared without adequate management, several spheres may be affected:</p>
<ul>
<li><strong>Biosphere:</strong> Habitat is destroyed or fragmented, and biodiversity may decline.</li>
<li><strong>Geosphere:</strong> Exposed soil becomes more vulnerable to erosion and nutrient loss.</li>
<li><strong>Hydrosphere:</strong> Infiltration, runoff, sediment transport, and stream conditions may change.</li>
<li><strong>Atmosphere:</strong> Carbon storage may decline, and burning vegetation can release gases and particles.</li>
</ul>
<p>This example demonstrates why environmental management should consider the whole system rather than a single environmental component.</p>

<h3>2.13. Earth Systems and Ethiopia</h3>
<p>Ethiopia's environmental conditions provide useful examples of interactions among Earth's spheres.</p>

<h4>2.13.1. The Ethiopian Highlands and watershed systems</h4>
<p>The Ethiopian Highlands contain important headwater areas and river systems. Rainfall interacts with vegetation, soils, rocks, and drainage networks to determine runoff, infiltration, erosion, and water availability.</p>
<p>Where vegetation is removed and soil is poorly managed, runoff and soil erosion may increase. Soil and water conservation practices can help reduce these effects and improve watershed conditions.</p>

<h4>2.13.2. The Great Rift Valley</h4>
<p>The Ethiopian Rift Valley is part of the larger East African Rift system, a tectonically active region associated with crustal extension, faults, volcanic activity, and geothermal resources.</p>
<p>This region demonstrates how geological processes shape landforms, influence water systems, and create opportunities and hazards for human communities.</p>

<h4>2.13.3. Lakes and freshwater systems</h4>
<p>Ethiopia contains important lakes and wetlands that support biodiversity, fisheries, local livelihoods, and water-related ecosystem services. Agricultural runoff, wastewater, shoreline development, and water abstraction can affect these systems.</p>

<h4>2.13.4. Drought and rainfall variability</h4>
<p>Variability in rainfall influences soil moisture, crop production, river flow, groundwater recharge, and livestock resources. Drought is therefore not only a water problem; it can affect all four Earth spheres and human livelihoods.</p>

<h3>2.14. Earth System Science and Environmental Management</h3>
<p>Earth system science helps environmental managers understand connections among natural processes and human activities. It supports decisions that consider both immediate effects and longer-term consequences.</p>

<p>Important applications include:</p>
<ul>
<li><strong>Watershed management:</strong> Integrating land, vegetation, soil, and water management within a drainage basin.</li>
<li><strong>Climate adaptation:</strong> Reducing vulnerability to drought, floods, heat, and changing rainfall patterns.</li>
<li><strong>Land restoration:</strong> Improving vegetation cover, soil condition, and ecosystem functions.</li>
<li><strong>Pollution control:</strong> Preventing contaminants from moving among air, water, and soil.</li>
<li><strong>Biodiversity conservation:</strong> Protecting habitats and ecological connections.</li>
<li><strong>Environmental monitoring:</strong> Measuring changes in environmental conditions over time.</li>
</ul>

<h3>2.15. Important Scientific Terms</h3>
<table>
<tr><th>Term</th><th>Definition</th></tr>
<tr><td>Earth system</td><td>Integrated set of interacting components and processes operating on, above, and within Earth.</td></tr>
<tr><td>Atmosphere</td><td>Gaseous envelope surrounding Earth.</td></tr>
<tr><td>Hydrosphere</td><td>All water on Earth in liquid, solid, and gaseous forms.</td></tr>
<tr><td>Geosphere</td><td>Solid Earth, including rocks, minerals, soil, and internal layers.</td></tr>
<tr><td>Biosphere</td><td>All living organisms and the regions of Earth where life exists.</td></tr>
<tr><td>Troposphere</td><td>Lowest atmospheric layer where most weather occurs.</td></tr>
<tr><td>Stratosphere</td><td>Atmospheric layer above the troposphere containing the ozone layer.</td></tr>
<tr><td>Greenhouse effect</td><td>Warming caused when atmospheric gases absorb and emit infrared radiation.</td></tr>
<tr><td>Evaporation</td><td>Change of liquid water into water vapor.</td></tr>
<tr><td>Transpiration</td><td>Release of water vapor from plants.</td></tr>
<tr><td>Infiltration</td><td>Entry of water into the soil surface.</td></tr>
<tr><td>Weathering</td><td>Breakdown or alteration of rocks and minerals.</td></tr>
<tr><td>Erosion</td><td>Detachment and transport of soil or rock material.</td></tr>
<tr><td>Biogeochemical cycle</td><td>Movement of chemical elements through biological, geological, and chemical reservoirs.</td></tr>
<tr><td>Feedback</td><td>A process in which a system's response influences the original change.</td></tr>
<tr><td>Albedo</td><td>The proportion of incoming solar radiation reflected by a surface.</td></tr>
<tr><td>Watershed</td><td>An area of land that drains water toward a common outlet.</td></tr>
<tr><td>Aquifer</td><td>A geological formation capable of storing and transmitting groundwater.</td></tr>
</table>

<h3>2.16. Chapter Summary</h3>
<p>Earth is a dynamic and interconnected system consisting of four major spheres: atmosphere, hydrosphere, geosphere, and biosphere. The atmosphere provides gases, influences weather, regulates temperature, and protects life. The hydrosphere includes all water and supports organisms, climate regulation, agriculture, and other activities. The geosphere forms Earth's solid foundation and provides land, minerals, soils, and geological resources. The biosphere includes living organisms and the regions where life exists.</p>

<p>The four spheres exchange matter and energy continuously. Solar energy drives many surface processes, while internal heat contributes to geological activity. Water, carbon, nitrogen, and phosphorus move through interconnected biogeochemical cycles. Feedback mechanisms can stabilize or amplify environmental changes. Human activities such as deforestation, fossil fuel combustion, mining, and pollution can influence several spheres simultaneously.</p>

<p>Understanding Earth as an integrated system is essential for environmental conservation, sustainable resource management, watershed planning, climate adaptation, and pollution prevention.</p>

<h3>2.17. Multiple-Choice Questions</h3>
<p><strong>Choose the single best answer.</strong></p>

<ol>
<li>Which sphere consists of the gaseous envelope surrounding Earth?
<br>A. Geosphere<br>B. Biosphere<br>C. Atmosphere<br>D. Hydrosphere
<br><strong>Answer: C.</strong> The atmosphere is the gaseous envelope surrounding the planet.</li>

<li>Which sphere includes all water on Earth?
<br>A. Hydrosphere<br>B. Geosphere<br>C. Biosphere<br>D. Lithosphere
<br><strong>Answer: A.</strong> The hydrosphere includes oceans, rivers, groundwater, ice, and atmospheric water.</li>

<li>Which atmospheric layer contains most weather phenomena?
<br>A. Mesosphere<br>B. Troposphere<br>C. Thermosphere<br>D. Exosphere
<br><strong>Answer: B.</strong> Most clouds, water vapor, and weather processes occur in the troposphere.</li>

<li>Which atmospheric layer contains the ozone layer?
<br>A. Stratosphere<br>B. Troposphere<br>C. Exosphere<br>D. Mesosphere
<br><strong>Answer: A.</strong> The ozone layer is located mainly in the stratosphere.</li>

<li>Which gas is the most abundant in dry air near Earth's surface?
<br>A. Oxygen<br>B. Carbon dioxide<br>C. Nitrogen<br>D. Argon
<br><strong>Answer: C.</strong> Nitrogen makes up approximately 78.08% of dry air.</li>

<li>Which of the following is part of the geosphere?
<br>A. Clouds<br>B. Rocks and minerals<br>C. Ocean water<br>D. Birds
<br><strong>Answer: B.</strong> Rocks and minerals are components of the solid Earth.</li>

<li>The biosphere includes:
<br>A. Only forests<br>B. Only animals<br>C. All living organisms and regions where life exists<br>D. Only the atmosphere
<br><strong>Answer: C.</strong> The biosphere encompasses life in terrestrial, aquatic, and other environments.</li>

<li>Which process changes liquid water into water vapor?
<br>A. Condensation<br>B. Evaporation<br>C. Precipitation<br>D. Infiltration
<br><strong>Answer: B.</strong> Evaporation is the conversion of liquid water into vapor.</li>

<li>Which process describes water entering the soil?
<br>A. Infiltration<br>B. Combustion<br>C. Respiration<br>D. Condensation
<br><strong>Answer: A.</strong> Infiltration is the entry of water into the soil surface.</li>

<li>Which process converts atmospheric nitrogen into biologically usable nitrogen compounds?
<br>A. Denitrification<br>B. Nitrogen fixation<br>C. Transpiration<br>D. Sedimentation
<br><strong>Answer: B.</strong> Nitrogen fixation converts atmospheric nitrogen into ammonia or related compounds.</li>

<li>Which cycle lacks a major gaseous atmospheric phase?
<br>A. Water cycle<br>B. Carbon cycle<br>C. Nitrogen cycle<br>D. Phosphorus cycle
<br><strong>Answer: D.</strong> The phosphorus cycle is mainly sedimentary and has no major gaseous phase.</li>

<li>Which process removes carbon dioxide from the atmosphere through biological activity?
<br>A. Photosynthesis<br>B. Combustion<br>C. Respiration<br>D. Volcanic emission
<br><strong>Answer: A.</strong> Photosynthetic organisms absorb carbon dioxide to produce organic matter.</li>

<li>Which feedback amplifies an initial environmental change?
<br>A. Negative feedback<br>B. Positive feedback<br>C. No feedback<br>D. Neutralization
<br><strong>Answer: B.</strong> Positive feedback reinforces an initial change.</li>

<li>The ice-albedo feedback is an example of:
<br>A. Positive feedback<br>B. Negative feedback<br>C. Nitrogen fixation<br>D. Chemical weathering
<br><strong>Answer: A.</strong> Ice loss exposes darker surfaces that absorb more solar energy and can promote further warming.</li>

<li>Which is the main energy source driving evaporation and most surface weather processes?
<br>A. Earth's inner core<br>B. Solar energy<br>C. Earth's magnetic field<br>D. Ocean sediments
<br><strong>Answer: B.</strong> Solar energy supplies the energy driving evaporation and many atmospheric processes.</li>

<li>Which Earth sphere is most directly involved in river erosion?
<br>A. Geosphere and hydrosphere<br>B. Biosphere only<br>C. Atmosphere only<br>D. Biosphere and exosphere
<br><strong>Answer: A.</strong> Flowing water removes and transports geological materials.</li>

<li>Which statement about freshwater is correct?
<br>A. All freshwater is found in rivers.<br>B. Most freshwater is stored in glaciers, ice, and groundwater.<br>C. Oceans contain most freshwater.<br>D. Freshwater is unlimited everywhere.
<br><strong>Answer: B.</strong> Only a small proportion of global freshwater is readily available in rivers and lakes.</li>

<li>Which geological layer is liquid?
<br>A. Inner core<br>B. Outer core<br>C. Crust<br>D. Continental lithosphere
<br><strong>Answer: B.</strong> Earth's outer core is liquid, while its inner core is solid.</li>

<li>What is the major role of decomposers in nutrient cycling?
<br>A. Prevent all nutrient movement<br>B. Convert organic matter into simpler substances<br>C. Stop photosynthesis<br>D. Produce sunlight
<br><strong>Answer: B.</strong> Decomposers break down organic matter and release nutrients.</li>

<li>Why is a watershed approach useful in environmental management?
<br>A. It considers only trees.<br>B. It considers connected land and water processes within a drainage area.<br>C. It ignores human activities.<br>D. It prevents all rainfall.
<br><strong>Answer: B.</strong> Watershed management considers how land, soil, vegetation, and water interact.</li>
</ol>

<h3>2.18. True or False Questions</h3>
<ol>
<li>The four major Earth spheres interact with one another. <strong>True.</strong></li>
<li>The hydrosphere includes only liquid water. <strong>False.</strong> It includes water in liquid, solid, and gaseous forms.</li>
<li>Most weather occurs in the troposphere. <strong>True.</strong></li>
<li>The ozone layer is mainly located in the stratosphere. <strong>True.</strong></li>
<li>Earth's outer core is solid. <strong>False.</strong> The outer core is liquid.</li>
<li>Plants can absorb atmospheric nitrogen gas directly in the same way they absorb nitrate. <strong>False.</strong> Most plants use nitrogen in forms such as ammonium and nitrate.</li>
<li>Photosynthesis transfers carbon from inorganic carbon dioxide into organic matter. <strong>True.</strong></li>
<li>The phosphorus cycle has a major atmospheric gaseous phase. <strong>False.</strong> It is mainly a sedimentary cycle.</li>
<li>Positive feedback amplifies an initial change. <strong>True.</strong></li>
<li>Solar energy drives evaporation in the water cycle. <strong>True.</strong></li>
<li>Deforestation can affect more than one Earth sphere. <strong>True.</strong></li>
<li>All freshwater is readily available for human use. <strong>False.</strong> Much freshwater is stored in ice and groundwater, and some is inaccessible or unsuitable without treatment.</li>
</ol>

<h3>2.19. Short-Answer Questions with Answers</h3>
<ol>
<li><strong>What is an Earth system?</strong><br>
Answer: An Earth system is an integrated set of interacting components and processes operating on, above, and within Earth, including the atmosphere, hydrosphere, geosphere, and biosphere.</li>

<li><strong>Name the four major spheres of Earth.</strong><br>
Answer: Atmosphere, hydrosphere, geosphere, and biosphere.</li>

<li><strong>What is the difference between weather and climate?</strong><br>
Answer: Weather describes short-term atmospheric conditions at a particular place and time, while climate describes long-term patterns and statistics of weather, commonly assessed over periods of about 30 years or more.</li>

<li><strong>Why is the stratospheric ozone layer important?</strong><br>
Answer: It absorbs much of the Sun's harmful ultraviolet radiation, helping protect living organisms.</li>

<li><strong>Differentiate evaporation and transpiration.</strong><br>
Answer: Evaporation is the conversion of liquid water into water vapor from surfaces, while transpiration is the release of water vapor from plants.</li>

<li><strong>What is the difference between weathering and erosion?</strong><br>
Answer: Weathering breaks down or alters rocks in place, whereas erosion involves detachment and transport of soil or rock materials.</li>

<li><strong>Why is the nitrogen cycle important?</strong><br>
Answer: It converts nitrogen among different forms, making nitrogen available for biological processes such as protein and nucleic acid synthesis.</li>

<li><strong>Why is the phosphorus cycle different from the nitrogen cycle?</strong><br>
Answer: The phosphorus cycle is mainly sedimentary and lacks a major gaseous atmospheric phase, whereas the nitrogen cycle has a large atmospheric reservoir.</li>

<li><strong>Explain positive feedback using the ice-albedo example.</strong><br>
Answer: Warming melts ice, exposing darker surfaces that absorb more solar energy. This additional absorption can cause further warming and melting.</li>

<li><strong>How can deforestation affect all four Earth spheres?</strong><br>
Answer: It reduces biological habitats, exposes soil to erosion, changes water infiltration and runoff, and can release stored carbon into the atmosphere.</li>
</ol>

<h3>2.20. Essay and Discussion Questions</h3>
<ol>
<li>Describe the four major spheres of Earth and discuss their environmental importance.</li>
<li>Explain the structure and functions of the atmosphere, including its major layers.</li>
<li>Discuss the hydrological cycle and explain the importance of its major processes.</li>
<li>Describe the carbon, nitrogen, and phosphorus cycles and compare their major reservoirs and processes.</li>
<li>Explain how energy flows through the Earth system and discuss the role of solar energy.</li>
<li>Differentiate positive and negative feedback mechanisms using appropriate environmental examples.</li>
<li>Using a watershed in Ethiopia as an example, explain how the four Earth spheres interact.</li>
<li>Discuss how human activities can produce connected impacts on the atmosphere, hydrosphere, geosphere, and biosphere.</li>
</ol>

<h3>2.21. Important Examination Points</h3>
<ul>
<li>Memorize the four major spheres: atmosphere, hydrosphere, geosphere, and biosphere.</li>
<li>Know the atmospheric layers in order from the surface upward.</li>
<li>Remember that nitrogen is the most abundant gas in dry air.</li>
<li>Distinguish the outer liquid core from the inner solid core.</li>
<li>Understand evaporation, transpiration, condensation, precipitation, infiltration, and runoff.</li>
<li>Know the main stages of the carbon, nitrogen, and phosphorus cycles.</li>
<li>Positive feedback amplifies change; negative feedback counteracts change.</li>
<li>Human activities can affect several Earth spheres simultaneously.</li>
</ul>
`
  };

  notesData.environment.chapters[1] = chapter2;

  console.log("FALMEX ACADEMY: Environmental Science Chapter 2 expanded successfully.");
})();
