(() => {
  if (typeof notesData === "undefined" || !notesData.environment) {
    console.error("FALMEX ACADEMY: Environmental Science course data not found.");
    return;
  }

  notesData.environment.title = "Principles of Environmental Sciences";
  notesData.environment.code = "NaRM251";
  notesData.environment.description =
    "Comprehensive university-level study of environmental systems, ecological principles, natural resources, pollution, sustainability and environmental management.";

  notesData.environment.chapters = [

    {
      title: "Chapter 1: Introduction to Environmental Science",
      content: `
<h2>CHAPTER 1: INTRODUCTION TO ENVIRONMENTAL SCIENCE</h2>

<h3>1.1 Definition of Environment</h3>
<p>The environment is the totality of external conditions, resources and influences that surround living organisms and affect their survival, growth, reproduction and distribution. It includes living organisms, non-living components and the interactions between them.</p>
<p>The environment is not simply a physical place. It is a complex, dynamic system in which biological, chemical, physical and human processes continuously interact.</p>

<h3>1.2 Definition of Environmental Science</h3>
<p>Environmental science is an interdisciplinary scientific field that studies the natural environment, human interactions with environmental systems, environmental changes and possible solutions to environmental problems. It applies scientific principles to understand environmental processes and support sustainable decision-making.</p>
<p>It combines knowledge from biology, chemistry, physics, geology, geography, ecology, soil science, economics, sociology and political science.</p>

<h3>1.3 Characteristics of Environmental Science</h3>
<ul>
<li><b>Interdisciplinary:</b> combines several scientific and social science disciplines.</li>
<li><b>Systems-oriented:</b> examines relationships among environmental components rather than studying each component in isolation.</li>
<li><b>Problem-solving:</b> investigates problems such as pollution, deforestation, biodiversity loss and climate change.</li>
<li><b>Evidence-based:</b> uses observation, measurement, experiments, data analysis and scientific models.</li>
<li><b>Human-centered and ecological:</b> examines both human welfare and the integrity of natural systems.</li>
<li><b>Dynamic:</b> recognizes that environmental conditions change over time and space.</li>
</ul>

<h3>1.4 Environment and Its Major Components</h3>
<p>The environment can be classified into three broad components:</p>
<ol>
<li><b>Abiotic components:</b> non-living physical and chemical factors such as temperature, sunlight, water, air, soil, minerals, pH and climate.</li>
<li><b>Biotic components:</b> living organisms including plants, animals, fungi, bacteria and other microorganisms.</li>
<li><b>Anthropogenic components:</b> human activities and human-created systems such as agriculture, industries, roads, settlements, dams and institutions.</li>
</ol>
<p>These components interact. For example, rainfall affects soil moisture, soil moisture influences plant growth, plants provide food and habitat for animals, and human land-use practices can modify all these relationships.</p>

<h3>1.5 Environmental Science and Related Disciplines</h3>
<ul>
<li><b>Ecology:</b> studies relationships between organisms and their environment.</li>
<li><b>Environmental chemistry:</b> studies chemical substances, reactions and pollutants in environmental systems.</li>
<li><b>Environmental geology:</b> examines geological processes and their environmental consequences.</li>
<li><b>Climatology:</b> studies climate patterns and climate processes.</li>
<li><b>Hydrology:</b> studies the occurrence, movement and distribution of water.</li>
<li><b>Environmental economics:</b> examines economic activities, resource allocation and environmental costs.</li>
<li><b>Environmental sociology:</b> studies relationships between society, culture and environmental change.</li>
</ul>

<h3>1.6 Scope of Environmental Science</h3>
<p>The scope includes ecosystem functioning, biodiversity conservation, natural-resource management, soil degradation, water resources, air quality, solid waste management, environmental health, climate change, environmental policies and sustainable development.</p>
<p>For natural resource management students, the subject is especially important because agricultural production, forestry, water supply, soil conservation and biodiversity depend on healthy environmental systems.</p>

<h3>1.7 Environmental Science, Environmentalism and Environmental Studies</h3>
<ul>
<li><b>Environmental science:</b> scientific investigation of environmental systems and problems.</li>
<li><b>Environmentalism:</b> social and political movements or actions intended to protect the environment.</li>
<li><b>Environmental studies:</b> a broader field that includes scientific, cultural, legal, political and ethical perspectives.</li>
</ul>

<h3>1.8 The Scientific Method in Environmental Studies</h3>
<p>Environmental investigations commonly follow a systematic process:</p>
<ol>
<li>Observation of an environmental condition or problem.</li>
<li>Formulation of a research question.</li>
<li>Development of a testable hypothesis.</li>
<li>Collection of data through fieldwork, experiments or remote sensing.</li>
<li>Analysis and interpretation of results.</li>
<li>Conclusion and communication of findings.</li>
<li>Further testing and revision where necessary.</li>
</ol>
<p><b>Example:</b> A researcher observes declining vegetation near a river. The hypothesis may be that excessive grazing contributes to vegetation loss. The researcher compares vegetation cover in heavily grazed and protected sites while considering rainfall, soil and slope differences.</p>

<h3>1.9 Environmental Problems: Causes and Consequences</h3>
<p>Major environmental problems include deforestation, land degradation, soil erosion, desertification, water pollution, air pollution, biodiversity loss, climate change and unsustainable resource extraction.</p>
<p>Many environmental problems have multiple causes. For example, soil erosion may result from vegetation removal, intense rainfall, steep slopes, poor cultivation practices and inadequate soil conservation.</p>

<h3>1.10 Importance of Environmental Science</h3>
<ul>
<li>Improves understanding of natural processes and environmental change.</li>
<li>Supports conservation of biodiversity and ecosystem services.</li>
<li>Helps prevent and control environmental pollution.</li>
<li>Supports sustainable agriculture and natural-resource management.</li>
<li>Provides scientific evidence for environmental policies.</li>
<li>Protects human health and environmental quality.</li>
</ul>

<h3>1.11 Environmental Science in Ethiopia</h3>
<p>Ethiopia contains diverse ecosystems, highlands, lowlands, forests, wetlands, rivers and lakes. Environmental challenges include soil erosion, deforestation, land degradation, water pollution, biodiversity pressure and climate variability.</p>
<p>Examples of environmental management include watershed rehabilitation, soil and water conservation, afforestation, sustainable grazing management and protection of national parks and wetlands.</p>

<div class="note-box"><b>Key concept:</b> Environmental science studies the environment as an interconnected system and uses scientific knowledge to understand and solve environmental problems.</div>

<h3>Chapter 1: Review Questions</h3>
<ol>
<li>Define environment and environmental science.</li>
<li>Explain the interdisciplinary nature of environmental science.</li>
<li>Differentiate biotic, abiotic and anthropogenic components.</li>
<li>Describe the scientific method and its application to an environmental problem.</li>
<li>Explain five major environmental problems affecting Ethiopia.</li>
<li>Discuss the importance of environmental science to natural resource management.</li>
</ol>
`
    },

    {
      title: "Chapter 2: Earth's Spheres and Earth Systems",
      content: `
<h2>CHAPTER 2: EARTH'S SPHERES AND EARTH SYSTEMS</h2>

<h3>2.1 Introduction to Earth as a System</h3>
<p>Earth is a complex, interconnected system consisting of physical, chemical and biological components. Energy and matter move continuously among these components. Changes in one component can produce effects in other components.</p>
<p>For example, deforestation changes the biosphere, affects soil properties in the geosphere, modifies water movement in the hydrosphere and can influence atmospheric carbon dioxide concentrations.</p>

<h3>2.2 The Atmosphere</h3>
<p>The atmosphere is the layer of gases surrounding Earth. It provides gases essential for life, regulates temperature, transports moisture and protects organisms from harmful solar radiation.</p>
<p>Dry air near Earth's surface consists mainly of nitrogen (approximately 78%) and oxygen (approximately 21%), with argon and carbon dioxide and other trace gases making up most of the remainder. Water vapour varies with location and weather conditions.</p>

<h3>2.3 Layers of the Atmosphere</h3>
<ul>
<li><b>Troposphere:</b> the lowest atmospheric layer, where most weather events and clouds occur. Temperature generally decreases with altitude.</li>
<li><b>Stratosphere:</b> contains the ozone layer, which absorbs much of the Sun's harmful ultraviolet radiation.</li>
<li><b>Mesosphere:</b> a cold atmospheric layer where many incoming meteors burn up.</li>
<li><b>Thermosphere:</b> a region of very high temperatures and strong absorption of high-energy solar radiation.</li>
<li><b>Exosphere:</b> the outermost, extremely thin transition toward outer space.</li>
</ul>

<h3>2.4 The Hydrosphere</h3>
<p>The hydrosphere includes all water on Earth: oceans, seas, rivers, lakes, groundwater, glaciers, ice and atmospheric water vapour.</p>
<p>Water supports metabolism, transports nutrients, regulates temperature, shapes landscapes and provides habitats. Most of Earth's water is saline, while only a small fraction is freshwater readily accessible for human use.</p>

<h3>2.5 The Geosphere and Lithosphere</h3>
<p>The geosphere refers broadly to Earth's solid components, including rocks, minerals, soil and Earth's interior. The lithosphere is the rigid outer layer consisting of the crust and the uppermost mantle.</p>
<p>Geological processes such as weathering, erosion, volcanic activity, earthquakes and plate movement shape Earth's surface and influence soil formation, mineral resources and natural hazards.</p>

<h3>2.6 The Biosphere</h3>
<p>The biosphere includes all living organisms and the regions of Earth where life exists. It includes terrestrial, freshwater and marine ecosystems.</p>
<p>Organisms interact with the atmosphere, hydrosphere and geosphere through photosynthesis, respiration, decomposition, nutrient cycling and other biological processes.</p>

<h3>2.7 The Pedosphere</h3>
<p>The pedosphere is the soil layer at Earth's surface. It forms through interactions among climate, organisms, relief, parent material and time. It connects the atmosphere, hydrosphere, geosphere and biosphere.</p>
<p>Soil stores water and nutrients, supports vegetation, provides habitat for organisms and participates in carbon and nitrogen cycling.</p>

<h3>2.8 Interactions among Earth's Spheres</h3>
<p>Earth's spheres are not independent. They exchange matter and energy continuously.</p>
<ul>
<li>Rainfall moves water from the atmosphere to the hydrosphere and soil.</li>
<li>Plant roots absorb water and minerals from the pedosphere.</li>
<li>Photosynthesis transfers carbon from atmospheric carbon dioxide into living biomass.</li>
<li>Volcanic eruptions release gases and particles into the atmosphere.</li>
<li>Weathering transfers minerals from rocks into soil and water.</li>
</ul>

<h3>2.9 The Water Cycle (Hydrological Cycle)</h3>
<p>The water cycle describes the continuous movement of water through the atmosphere, land and water bodies.</p>
<ol>
<li><b>Evaporation:</b> liquid water changes into water vapour.</li>
<li><b>Transpiration:</b> plants release water vapour through their leaves.</li>
<li><b>Condensation:</b> water vapour cools and forms liquid droplets or ice crystals.</li>
<li><b>Precipitation:</b> water returns to Earth's surface as rain, snow or other forms.</li>
<li><b>Infiltration:</b> water enters the soil.</li>
<li><b>Percolation:</b> water moves downward through soil and rock.</li>
<li><b>Runoff:</b> water flows over land into streams, rivers, lakes and oceans.</li>
</ol>
<p>A simplified water balance is:</p>
<div class="note-box"><b>P = ET + R + ΔS</b><br>P = precipitation; ET = evapotranspiration; R = runoff and drainage leaving the defined area; ΔS = change in water storage. The exact form depends on the system boundary and measurement period.</div>

<h3>2.10 Earth Systems and Feedback Mechanisms</h3>
<p>A feedback occurs when a change in a system produces effects that influence the original change.</p>
<ul>
<li><b>Positive feedback:</b> amplifies an initial change. Example: melting snow reduces surface reflectivity, allowing more solar energy absorption and further warming.</li>
<li><b>Negative feedback:</b> counteracts an initial change and tends to stabilize the system. Example: certain increases in plant growth can increase carbon dioxide uptake, although the strength of this response is limited by nutrients, water and temperature.</li>
</ul>

<h3>2.11 Energy Flow in Earth Systems</h3>
<p>The Sun is the main external energy source driving weather, climate and photosynthesis. Earth's internal heat also drives geological processes. Energy is transformed and transferred, while matter is recycled through biogeochemical cycles.</p>

<div class="note-box"><b>Remember:</b> Energy generally flows through ecosystems, while matter cycles through Earth's spheres.</div>

<h3>Chapter 2: Review Questions</h3>
<ol>
<li>Describe the major spheres of Earth.</li>
<li>Differentiate the atmosphere, hydrosphere, geosphere and biosphere.</li>
<li>Explain how Earth's spheres interact using five examples.</li>
<li>Describe the stages of the hydrological cycle.</li>
<li>Differentiate positive and negative feedback mechanisms.</li>
<li>Explain the importance of the pedosphere.</li>
</ol>
`
    },

    {
      title: "Chapter 3: Ecosystems and Ecological Principles",
      content: `
<h2>CHAPTER 3: ECOSYSTEMS AND ECOLOGICAL PRINCIPLES</h2>

<h3>3.1 Definition of an Ecosystem</h3>
<p>An ecosystem is a functional unit of nature consisting of a community of living organisms and the non-living environment with which they interact. Ecosystems involve energy flow, nutrient cycling and biological relationships.</p>
<p>Examples include forests, grasslands, wetlands, rivers, lakes, agricultural fields and deserts.</p>

<h3>3.2 Structure of an Ecosystem</h3>
<p>Ecosystem structure includes abiotic and biotic components.</p>
<p><b>Abiotic components:</b> sunlight, temperature, water, soil, air, minerals, nutrients and pH.</p>
<p><b>Biotic components:</b></p>
<ul>
<li><b>Producers:</b> autotrophic organisms, mainly green plants and algae, that produce organic matter using light or chemical energy.</li>
<li><b>Consumers:</b> organisms that obtain energy by feeding on other organisms.</li>
<li><b>Decomposers:</b> organisms such as bacteria and fungi that break down dead organic material and release nutrients.</li>
</ul>

<h3>3.3 Trophic Levels</h3>
<p>A trophic level is an organism's feeding position in a food chain or food web.</p>
<ol>
<li>First trophic level: producers.</li>
<li>Second trophic level: primary consumers.</li>
<li>Third trophic level: secondary consumers.</li>
<li>Fourth trophic level: tertiary consumers.</li>
</ol>

<h3>3.4 Food Chains and Food Webs</h3>
<p>A food chain is a linear sequence showing how energy and nutrients pass from one organism to another through feeding.</p>
<p><b>Example:</b> Grass → Grasshopper → Frog → Snake → Eagle.</p>
<p>A food web consists of interconnected food chains. Food webs are more realistic because most organisms feed on multiple species and may be eaten by different predators.</p>

<h3>3.5 Energy Flow in Ecosystems</h3>
<p>Energy enters most ecosystems as sunlight, is captured by producers through photosynthesis and passes to consumers and decomposers. At each transfer, some energy is dissipated as heat through metabolic processes.</p>
<p>The ten-percent rule is a simplified ecological approximation: often around 10% of energy at one trophic level becomes production available to the next level. Actual transfer efficiency varies considerably.</p>
<div class="note-box"><b>Ecological efficiency (%) = (Production at higher trophic level / Production at lower trophic level) × 100</b></div>
<p>Example: if producers store 10,000 kJ of energy and consumers receive 1,000 kJ as production, the transfer efficiency is 10%.</p>

<h3>3.6 Ecological Pyramids</h3>
<ul>
<li><b>Pyramid of numbers:</b> shows the number of organisms at each trophic level.</li>
<li><b>Pyramid of biomass:</b> shows the total living mass at each trophic level per unit area or volume.</li>
<li><b>Pyramid of energy:</b> shows energy transfer per unit area per unit time. It is always upright in conventional ecosystem representations because energy is lost at each transfer.</li>
</ul>

<h3>3.7 Productivity</h3>
<p>Primary productivity is the rate at which producers form organic matter.</p>
<ul>
<li><b>Gross primary productivity (GPP):</b> total rate of photosynthetic energy fixation.</li>
<li><b>Net primary productivity (NPP):</b> energy or biomass remaining after producers' respiration.</li>
</ul>
<div class="note-box"><b>NPP = GPP − R</b><br>R = producer respiration.</div>

<h3>3.8 Ecological Relationships</h3>
<ul>
<li><b>Mutualism (+/+):</b> both species benefit.</li>
<li><b>Commensalism (+/0):</b> one benefits while the other is not significantly affected.</li>
<li><b>Parasitism (+/−):</b> a parasite benefits at the host's expense.</li>
<li><b>Predation (+/−):</b> one organism captures and consumes another.</li>
<li><b>Competition (−/−):</b> organisms compete for limited resources.</li>
</ul>

<h3>3.9 Population and Community Principles</h3>
<p>A population consists of individuals of the same species living in a particular area at a particular time. A community consists of populations of different species interacting in an area.</p>
<p>Population size is influenced by births, deaths, immigration and emigration:</p>
<div class="note-box"><b>Population change = (Births + Immigration) − (Deaths + Emigration)</b></div>
<p>Carrying capacity (K) is the population size that an environment can support over time under particular conditions. It can change when food, water, habitat or climate conditions change.</p>

<h3>3.10 Ecosystem Services</h3>
<ul>
<li><b>Provisioning services:</b> food, freshwater, timber, fibre and medicinal resources.</li>
<li><b>Regulating services:</b> climate regulation, flood control, pollination and water purification.</li>
<li><b>Cultural services:</b> recreation, education, spiritual values and aesthetic benefits.</li>
<li><b>Supporting processes:</b> soil formation, nutrient cycling and primary production.</li>
</ul>

<h3>3.11 Ecological Succession</h3>
<p>Ecological succession is the gradual change in species composition and community structure over time.</p>
<ul>
<li><b>Primary succession:</b> begins in areas lacking developed soil, such as newly exposed rock.</li>
<li><b>Secondary succession:</b> occurs where a previous community has been disturbed but soil remains, such as after cultivation or fire.</li>
</ul>

<h3>3.12 Ecosystem Stability and Resilience</h3>
<p>Resistance describes how little a system changes during disturbance. Resilience describes its ability to recover after disturbance. Biodiversity, functional diversity and ecological connectivity can contribute to ecosystem resilience.</p>

<div class="note-box"><b>Key idea:</b> Ecosystems depend on interactions, energy transfer and nutrient cycling. Disturbance to one component can affect the entire system.</div>

<h3>Chapter 3: Review Questions</h3>
<ol>
<li>Define an ecosystem and describe its components.</li>
<li>Differentiate producers, consumers and decomposers.</li>
<li>Explain food chains and food webs with examples.</li>
<li>Calculate NPP when GPP is 2,000 units and respiration is 700 units.</li>
<li>Explain the three ecological pyramids.</li>
<li>Discuss ecosystem services and their importance to human welfare.</li>
<li>Differentiate primary and secondary succession.</li>
</ol>
`
    },

    {
      title: "Chapter 4: Natural Resources and Sustainability",
      content: `
<h2>CHAPTER 4: NATURAL RESOURCES AND SUSTAINABILITY</h2>

<h3>4.1 Definition of Natural Resources</h3>
<p>Natural resources are materials, organisms and environmental conditions obtained from nature that support life and human activities. Examples include land, soil, water, forests, wildlife, minerals, sunlight and wind.</p>

<h3>4.2 Classification of Natural Resources</h3>
<p><b>Renewable resources</b> can regenerate naturally over time, provided their use does not exceed their capacity for renewal. Examples include forests, fisheries, freshwater and biological resources.</p>
<p><b>Non-renewable resources</b> exist in finite quantities or form so slowly that they cannot be replenished within relevant human time scales. Examples include coal, petroleum, natural gas and many mineral deposits.</p>
<p><b>Perpetual resources</b> are continuously available on human time scales, although their usable flow may depend on technology and location. Examples include solar radiation and wind.</p>

<h3>4.3 Land and Soil Resources</h3>
<p>Land supports settlements, agriculture, forestry, transport and biodiversity. Soil supports plant growth, stores carbon, regulates water and provides habitat for organisms.</p>
<p>Major threats include erosion, nutrient depletion, salinization, compaction, contamination and loss of organic matter.</p>
<p>Conservation measures include terracing, contour farming, cover cropping, agroforestry, controlled grazing, mulching and watershed management.</p>

<h3>4.4 Water Resources</h3>
<p>Water resources include surface water, groundwater and collected rainwater. Water is essential for drinking, sanitation, agriculture, industry, energy generation and ecosystem functioning.</p>
<p>Water scarcity can result from low rainfall, overuse, pollution, poor infrastructure, uneven distribution and weak management.</p>
<p>Integrated Water Resources Management (IWRM) promotes coordinated development and management of water, land and related resources while considering social and ecological needs.</p>

<h3>4.5 Forest Resources</h3>
<p>Forests provide timber, fuelwood, non-timber forest products, wildlife habitat, carbon storage, watershed protection and climate regulation.</p>
<p>Deforestation is the conversion or removal of forest cover. Forest degradation is a decline in forest quality, structure or ecological function.</p>
<p>Sustainable forest management balances ecological integrity, economic benefits and the needs of present and future generations.</p>

<h3>4.6 Biodiversity as a Natural Resource</h3>
<p>Biodiversity refers to variation among living organisms at genetic, species and ecosystem levels. It supports ecosystem functioning, food security, medicine, pollination, soil formation and cultural values.</p>
<p>Conservation approaches include in-situ conservation (protecting species in their natural habitats) and ex-situ conservation (protecting species outside their natural habitats, such as in seed banks and botanical gardens).</p>

<h3>4.7 Mineral and Energy Resources</h3>
<p>Minerals provide raw materials for construction, manufacturing and technology. Extraction may generate income and employment but can also cause habitat destruction, erosion, water contamination and waste generation.</p>
<p>Energy resources include fossil fuels, hydropower, biomass, solar, wind and geothermal energy. Energy planning should consider reliability, affordability, emissions and environmental impacts.</p>

<h3>4.8 Sustainable Development</h3>
<p>Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs.</p>
<p>It involves three closely connected dimensions:</p>
<ul>
<li><b>Environmental sustainability:</b> maintaining ecological systems and natural resources.</li>
<li><b>Economic sustainability:</b> supporting productive and viable economic activities over time.</li>
<li><b>Social sustainability:</b> promoting equity, health, education, participation and human well-being.</li>
</ul>

<h3>4.9 Principles of Sustainability</h3>
<ul>
<li>Intergenerational equity: fairness between present and future generations.</li>
<li>Intragenerational equity: fairness among people living today.</li>
<li>Precautionary principle: lack of complete scientific certainty should not automatically justify delaying measures against serious environmental harm.</li>
<li>Polluter-pays principle: polluters should bear appropriate costs of preventing and controlling pollution.</li>
<li>Resource efficiency: use materials, water and energy efficiently.</li>
<li>Conservation of biodiversity and ecosystem functions.</li>
<li>Public participation and transparent decision-making.</li>
</ul>

<h3>4.10 Carrying Capacity and Ecological Footprint</h3>
<p>Carrying capacity is the population or level of activity that an environment can support over time without unacceptable degradation.</p>
<p>An ecological footprint estimates the biologically productive area needed to provide the resources consumed and absorb certain wastes generated by a person or population under a specified accounting method.</p>

<h3>4.11 Sustainable Resource Management in Ethiopia</h3>
<p>Examples include community-based watershed management, agroforestry, sustainable grazing, forest restoration, rainwater harvesting, soil conservation and participatory natural-resource management.</p>
<p>In Ethiopian highland areas, erosion control may involve physical structures, vegetation establishment and improved land management. In dry lowlands, sustainable grazing and water management are particularly important.</p>

<h3>4.12 The 3Rs and Circular Economy</h3>
<ul>
<li><b>Reduce:</b> prevent unnecessary resource use and waste generation.</li>
<li><b>Reuse:</b> use products repeatedly rather than discarding them.</li>
<li><b>Recycle:</b> process waste materials into usable materials or products.</li>
</ul>
<p>A circular economy aims to keep products and materials in use for as long as possible, reducing waste and pressure on natural resources.</p>

<div class="note-box"><b>Key idea:</b> Sustainable resource management requires using resources responsibly while maintaining ecological functions and meeting human needs.</div>

<h3>Chapter 4: Review Questions</h3>
<ol>
<li>Define natural resources and classify them with examples.</li>
<li>Differentiate renewable and non-renewable resources.</li>
<li>Explain the three dimensions of sustainable development.</li>
<li>Discuss the importance of forests and biodiversity.</li>
<li>Explain the precautionary and polluter-pays principles.</li>
<li>Describe sustainable natural-resource management practices in Ethiopia.</li>
</ol>
`
    },

    {
      title: "Chapter 5: Environmental Problems and Pollution",
      content: `
<h2>CHAPTER 5: ENVIRONMENTAL PROBLEMS AND POLLUTION</h2>

<h3>5.1 Definition of Environmental Pollution</h3>
<p>Environmental pollution is the introduction of substances or forms of energy into the environment at levels, locations or rates that cause harmful changes to organisms, ecosystems, human health or environmental quality.</p>
<p>A pollutant may be chemical, biological or physical. Pollution may originate from natural processes or human activities, although many current pollution problems are strongly associated with human activities.</p>

<h3>5.2 Classification of Pollutants</h3>
<ul>
<li><b>Biodegradable pollutants:</b> can be broken down by biological processes, although excessive quantities may still cause serious harm. Examples include some food wastes and sewage.</li>
<li><b>Persistent pollutants:</b> resist degradation and may remain in the environment for long periods. Examples include some plastics and persistent organic chemicals.</li>
<li><b>Primary pollutants:</b> released directly from a source, such as carbon monoxide from incomplete combustion.</li>
<li><b>Secondary pollutants:</b> formed through chemical reactions in the environment, such as ground-level ozone.</li>
</ul>

<h3>5.3 Air Pollution</h3>
<p>Air pollution occurs when harmful gases, particles or biological materials contaminate indoor or outdoor air.</p>
<p>Major air pollutants include particulate matter (PM), sulfur dioxide (SO2), nitrogen oxides (NOx), carbon monoxide (CO), ground-level ozone (O3) and certain volatile organic compounds.</p>
<p>Sources include vehicle exhaust, industrial combustion, open burning, household solid-fuel use, dust and some agricultural activities.</p>
<p>Effects include respiratory and cardiovascular problems, reduced visibility, crop damage, ecosystem acidification and climate impacts.</p>

<h3>5.4 Air Pollution Control</h3>
<ul>
<li>Cleaner fuels and improved energy efficiency.</li>
<li>Public transport and reduced vehicle emissions.</li>
<li>Industrial emission control equipment and appropriate maintenance.</li>
<li>Dust suppression and improved construction practices.</li>
<li>Clean household cooking technologies and adequate ventilation.</li>
<li>Monitoring and enforcement of air-quality standards.</li>
</ul>

<h3>5.5 Water Pollution</h3>
<p>Water pollution is the deterioration of water quality due to physical, chemical or biological contamination.</p>
<p>Common sources include untreated sewage, industrial discharge, agricultural fertilizers and pesticides, oil spills, mining waste and solid waste disposal.</p>
<p>Consequences include waterborne disease, fish mortality, eutrophication, loss of aquatic biodiversity and reduced suitability for drinking, irrigation and recreation.</p>

<h3>5.6 Eutrophication</h3>
<p>Eutrophication is the enrichment of water with nutrients, especially nitrogen and phosphorus, which can stimulate excessive algal and aquatic plant growth.</p>
<ol>
<li>Excess nutrients enter a water body.</li>
<li>Algae and aquatic plants grow rapidly.</li>
<li>Algal biomass dies and is decomposed by microorganisms.</li>
<li>Microbial decomposition consumes dissolved oxygen.</li>
<li>Low oxygen may cause stress or death of aquatic organisms.</li>
</ol>
<p>Severe oxygen depletion can produce hypoxic or anoxic conditions.</p>

<h3>5.7 Water Quality Indicators</h3>
<ul>
<li><b>pH:</b> indicates how acidic or alkaline water is.</li>
<li><b>Dissolved oxygen (DO):</b> oxygen available in water for aquatic organisms.</li>
<li><b>Biochemical oxygen demand (BOD):</b> oxygen consumed by microorganisms while decomposing biodegradable organic matter under specified test conditions.</li>
<li><b>Chemical oxygen demand (COD):</b> oxygen equivalent required to chemically oxidize substances in a water sample under a specified method.</li>
<li><b>Turbidity:</b> cloudiness caused by suspended particles.</li>
<li><b>Microbial indicators:</b> organisms or tests used to assess possible fecal contamination.</li>
</ul>

<h3>5.8 Soil Pollution</h3>
<p>Soil pollution is the accumulation of harmful substances in soil at concentrations that can damage organisms, reduce soil quality or create risks to human health.</p>
<p>Sources include excessive pesticide application, industrial waste, petroleum spills, mining, improper waste disposal and contaminated irrigation water.</p>
<p>Effects include reduced soil biological activity, crop contamination, groundwater pollution and loss of soil productivity.</p>

<h3>5.9 Solid Waste Management</h3>
<p>Solid waste includes discarded materials from households, institutions, agriculture, commerce and industry.</p>
<p>Waste management hierarchy prioritizes prevention and reduction, followed by reuse, recycling, recovery and, as a last option, safe disposal.</p>
<p>Uncontrolled dumping can cause disease-vector breeding, blocked drainage, soil and water contamination, fires and unpleasant surroundings.</p>

<h3>5.10 Climate Change and Global Warming</h3>
<p>Climate change refers to long-term changes in climate patterns, including temperature and precipitation. Current global warming is primarily driven by human-caused increases in greenhouse gases.</p>
<p>Major greenhouse gases include carbon dioxide (CO2), methane (CH4), nitrous oxide (N2O) and water vapour. Human activities such as fossil-fuel combustion, deforestation, agriculture and industrial processes increase the concentrations of several greenhouse gases.</p>
<p>The enhanced greenhouse effect occurs when increased greenhouse-gas concentrations alter Earth's energy balance and cause additional warming.</p>

<h3>5.11 Ozone Layer Depletion and Acid Deposition</h3>
<p>Stratospheric ozone depletion is associated particularly with ozone-depleting substances such as chlorofluorocarbons (CFCs), which release reactive chlorine or bromine in the stratosphere.</p>
<p>Acid deposition occurs when sulfur dioxide and nitrogen oxides undergo atmospheric reactions and contribute to acidic deposition. It can acidify soils and water bodies and damage vegetation and buildings.</p>

<h3>5.12 Environmental Pollution Prevention</h3>
<p>Pollution prevention focuses on avoiding pollution before it is produced. Measures include cleaner production, proper waste management, wastewater treatment, safer chemical handling, environmental monitoring, education and enforcement of environmental standards.</p>

<div class="note-box"><b>Key idea:</b> Pollution prevention is generally more effective and less costly than trying to repair environmental damage after contamination has occurred.</div>

<h3>Chapter 5: Review Questions</h3>
<ol>
<li>Define environmental pollution and classify pollutants.</li>
<li>Discuss the sources and effects of air pollution.</li>
<li>Explain eutrophication step by step.</li>
<li>Differentiate BOD and COD.</li>
<li>Discuss the causes and effects of soil pollution.</li>
<li>Explain the waste-management hierarchy.</li>
<li>Differentiate climate change, global warming and ozone depletion.</li>
</ol>
`
    },

    {
      title: "Chapter 6: Human-Environment Interactions",
      content: `
<h2>CHAPTER 6: HUMAN-ENVIRONMENT INTERACTIONS</h2>

<h3>6.1 Introduction</h3>
<p>Human-environment interaction refers to the ways people depend on, adapt to and modify the natural environment. Humans obtain food, water, energy and materials from nature, while human activities change landscapes, ecosystems and environmental processes.</p>

<h3>6.2 Human Dependence on the Environment</h3>
<p>Human societies depend on environmental systems for provisioning resources, regulating services, cultural values and essential ecological processes. Agriculture depends on soil, water, climate, pollinators and nutrient cycling.</p>

<h3>6.3 Population Growth and Environmental Pressure</h3>
<p>Population growth can increase demand for food, housing, energy, water and land. However, environmental pressure also depends on consumption patterns, technology, inequality, infrastructure and governance.</p>
<p>A useful conceptual model is the IPAT relationship:</p>
<div class="note-box"><b>I = P × A × T</b><br>I = environmental impact; P = population; A = affluence or consumption per person; T = environmental impact per unit of consumption associated with technology.</div>
<p>IPAT is a simplified conceptual model, not a universal predictive equation. It illustrates that population, consumption and technology can all influence environmental impact.</p>

<h3>6.4 Agriculture and the Environment</h3>
<p>Agriculture transforms land and water systems to produce food and fibre. It may cause environmental impacts when practices are unsustainable.</p>
<p>Potential impacts include soil erosion, nutrient depletion, pesticide contamination, water overuse, habitat conversion, greenhouse-gas emissions and biodiversity loss.</p>
<p>Sustainable agriculture includes crop rotation, integrated pest management, agroforestry, conservation agriculture, efficient irrigation, organic matter management and soil conservation.</p>

<h3>6.5 Urbanization and Industrialization</h3>
<p>Urbanization is the increasing concentration of people in towns and cities. Industrialization involves the expansion of manufacturing and industrial production.</p>
<p>Both can create employment, infrastructure and economic opportunities. Poorly planned development can also increase air pollution, wastewater generation, solid waste, traffic congestion, land conversion and demand for natural resources.</p>
<p>Urban environmental management includes land-use planning, green spaces, public transportation, sanitation, wastewater treatment and sustainable buildings.</p>

<h3>6.6 Deforestation and Land-Use Change</h3>
<p>Land-use change occurs when people modify land for agriculture, settlements, infrastructure, mining or other purposes. Deforestation removes forest cover and may fragment habitats.</p>
<p>Consequences include biodiversity loss, increased erosion, changes in water regulation, carbon emissions and reduced ecosystem services.</p>

<h3>6.7 Environmental Migration and Resource Conflict</h3>
<p>Environmental changes such as drought, land degradation, floods and resource scarcity can contribute to migration and competition over resources. These outcomes are rarely caused by environmental factors alone; economic conditions, institutions, conflict, services and household decisions also matter.</p>
<p>Effective responses include fair resource governance, conflict resolution, livelihood diversification, disaster preparedness and community participation.</p>

<h3>6.8 Environmental Health</h3>
<p>Environmental health examines how environmental conditions influence human health and well-being. Important factors include air quality, drinking water, sanitation, housing, waste management, occupational exposures and chemical safety.</p>
<p>Preventive measures include safe water supply, sanitation, pollution control, food hygiene, public education and environmental health monitoring.</p>

<h3>6.9 Natural Hazards and Disasters</h3>
<p>A natural hazard is a natural process or event that may cause harm. A disaster occurs when a hazardous event seriously disrupts a community or society and interacts with exposure and vulnerability.</p>
<p>Examples include droughts, floods, landslides, earthquakes and storms. Disaster risk depends on hazard, exposure, vulnerability and capacity to respond.</p>
<p>Risk reduction includes early-warning systems, land-use planning, resilient infrastructure, preparedness, ecosystem restoration and public awareness.</p>

<h3>6.10 Climate Change Adaptation and Mitigation</h3>
<p><b>Adaptation</b> means adjusting human or natural systems to actual or expected climate conditions to reduce harm or take advantage of beneficial opportunities.</p>
<p>Examples include drought-tolerant crops, water harvesting, improved drainage, climate information services and watershed restoration.</p>
<p><b>Mitigation</b> means reducing greenhouse-gas emissions or increasing greenhouse-gas removals.</p>
<p>Examples include renewable energy, energy efficiency, forest conservation, reforestation and improved agricultural practices.</p>

<h3>6.11 Human Population and Resource Consumption</h3>
<p>Environmental sustainability depends not only on how many people use resources but also on how much each person consumes, how resources are produced, who benefits and how much waste is generated.</p>
<p>Responsible consumption, efficient technology, education and equitable resource access can reduce environmental pressure.</p>

<h3>6.12 Environmental Management at Community Level</h3>
<p>Community-based approaches involve local people in identifying environmental problems, planning interventions, implementing activities and monitoring results.</p>
<p>Examples include community watershed rehabilitation, participatory forest management, local waste collection, grazing-land management and water-user associations.</p>

<div class="note-box"><b>Key idea:</b> Humans are part of the environment. Sustainable development requires reducing harmful impacts while improving human well-being.</div>

<h3>Chapter 6: Review Questions</h3>
<ol>
<li>Explain the three main forms of human-environment interaction.</li>
<li>Describe the IPAT model and its limitations.</li>
<li>Discuss positive and negative environmental effects of agriculture.</li>
<li>Explain how urbanization can affect environmental quality.</li>
<li>Differentiate climate adaptation and mitigation.</li>
<li>Explain the relationship between environmental hazards, exposure and vulnerability.</li>
<li>Discuss the importance of community participation in environmental management.</li>
</ol>
`
    },

    {
      title: "Chapter 7: Environmental Ethics and Management Approaches",
      content: `
<h2>CHAPTER 7: ENVIRONMENTAL ETHICS AND MANAGEMENT APPROACHES</h2>

<h3>7.1 Definition of Environmental Ethics</h3>
<p>Environmental ethics is the branch of philosophy that examines moral relationships between human beings and the natural environment. It asks what responsibilities people have toward animals, plants, ecosystems, natural resources and future generations.</p>

<h3>7.2 Major Environmental Ethical Perspectives</h3>
<ul>
<li><b>Anthropocentrism:</b> places human interests and welfare at the center of moral consideration. Nature is often valued for its contribution to human well-being.</li>
<li><b>Biocentrism:</b> recognizes that living organisms have moral value beyond their usefulness to humans.</li>
<li><b>Ecocentrism:</b> emphasizes the value of ecological communities, species relationships and ecosystem integrity.</li>
</ul>

<h3>7.3 Conservation and Preservation</h3>
<p><b>Conservation</b> means the responsible protection and management of natural resources so they remain available and ecologically functional over time.</p>
<p><b>Preservation</b> emphasizes protecting nature from damaging human use or disturbance.</p>
<p>Both approaches can be important depending on ecological conditions, conservation objectives and community needs.</p>

<h3>7.4 Environmental Principles</h3>
<ul>
<li><b>Precautionary principle:</b> where there is a threat of serious or irreversible environmental damage, uncertainty should not automatically delay appropriate preventive measures.</li>
<li><b>Polluter-pays principle:</b> those responsible for pollution should bear appropriate prevention and control costs.</li>
<li><b>Prevention principle:</b> preventing environmental harm is preferable to repairing damage after it occurs.</li>
<li><b>Public participation:</b> people affected by environmental decisions should have meaningful opportunities to participate.</li>
<li><b>Intergenerational equity:</b> present generations have responsibilities toward future generations.</li>
<li><b>Environmental justice:</b> environmental benefits and burdens should be distributed fairly, with meaningful participation and protection of vulnerable groups.</li>
</ul>

<h3>7.5 Environmental Impact Assessment (EIA)</h3>
<p>Environmental Impact Assessment is a systematic process for identifying, predicting and evaluating the likely environmental effects of a proposed project before important decisions are made.</p>
<p>Typical EIA stages include:</p>
<ol>
<li>Screening: determines whether a project requires assessment and at what level.</li>
<li>Scoping: identifies important issues and boundaries for the assessment.</li>
<li>Baseline study: describes existing environmental and social conditions.</li>
<li>Impact prediction and evaluation: identifies likely positive and negative impacts.</li>
<li>Alternatives analysis: compares project designs, locations or the no-project option.</li>
<li>Mitigation planning: identifies ways to avoid, reduce, restore or compensate for impacts.</li>
<li>Reporting and public consultation: communicates findings and gathers stakeholder input.</li>
<li>Review and decision-making: evaluates the assessment and informs approval conditions.</li>
<li>Monitoring and auditing: checks actual impacts and implementation of mitigation measures.</li>
</ol>

<h3>7.6 Environmental Management Systems</h3>
<p>An Environmental Management System (EMS) is an organized framework used by an organization to identify, manage, monitor and improve its environmental performance.</p>
<p>ISO 14001 is an internationally recognized standard that specifies requirements for an environmental management system.</p>
<p>The Plan-Do-Check-Act cycle provides a continuous improvement approach:</p>
<ul>
<li><b>Plan:</b> identify environmental aspects, obligations, objectives and actions.</li>
<li><b>Do:</b> implement planned activities and controls.</li>
<li><b>Check:</b> monitor performance and evaluate compliance.</li>
<li><b>Act:</b> correct problems and improve the system.</li>
</ul>

<h3>7.7 Environmental Laws and Policies</h3>
<p>Environmental governance includes laws, regulations, standards, policies and institutions that guide human activities and protect environmental quality.</p>
<p>Effective governance requires clear responsibilities, enforcement, reliable information, public participation, coordination and accountability.</p>

<h3>7.8 Environmental Management Tools</h3>
<ul>
<li><b>Environmental Impact Assessment:</b> evaluates possible effects before project implementation.</li>
<li><b>Strategic Environmental Assessment:</b> considers environmental consequences of policies, plans and programmes.</li>
<li><b>Environmental auditing:</b> systematically examines environmental performance and compliance.</li>
<li><b>Environmental monitoring:</b> measures environmental conditions over time.</li>
<li><b>Life-cycle assessment:</b> evaluates environmental impacts associated with stages of a product's life cycle.</li>
<li><b>Geographic Information Systems (GIS):</b> capture, manage, analyze and display geographically referenced data.</li>
<li><b>Remote sensing:</b> collects information about Earth's surface without direct physical contact, often using satellites or aircraft.</li>
</ul>

<h3>7.9 Integrated Environmental Management</h3>
<p>Integrated environmental management coordinates decisions across sectors and environmental components. It recognizes that land, water, forests, agriculture, settlements and biodiversity are interconnected.</p>
<p>Integrated watershed management, for example, considers land use, soil erosion, vegetation, water flow, livelihoods and downstream impacts within the same watershed.</p>

<h3>7.10 Environmental Education and Public Awareness</h3>
<p>Environmental education develops knowledge, values, attitudes and practical skills needed to understand environmental problems and participate in solutions.</p>
<p>It can support responsible consumption, community conservation, pollution prevention and informed environmental decision-making.</p>

<h3>7.11 Environmental Management Challenges</h3>
<p>Common challenges include limited financial resources, weak enforcement, conflicting interests, insufficient environmental data, poverty, rapid land-use change, low public awareness and poor coordination among institutions.</p>
<p>Possible responses include capacity building, community participation, transparent governance, improved monitoring, appropriate technology and stronger institutional coordination.</p>

<h3>7.12 Environmental Management and Sustainable Development in Ethiopia</h3>
<p>Important approaches include watershed-based planning, soil and water conservation, forest landscape restoration, biodiversity protection, environmental assessment, sustainable agriculture and community participation.</p>
<p>Successful management must consider local ecological conditions, scientific evidence, community knowledge, livelihoods and applicable national laws and policies.</p>

<div class="note-box"><b>Key idea:</b> Environmental ethics explains why environmental protection matters, while environmental management provides practical systems and tools for achieving it.</div>

<h3>Chapter 7: Review Questions</h3>
<ol>
<li>Define environmental ethics.</li>
<li>Differentiate anthropocentrism, biocentrism and ecocentrism.</li>
<li>Explain the precautionary and polluter-pays principles.</li>
<li>Describe the major stages of Environmental Impact Assessment.</li>
<li>Explain the Plan-Do-Check-Act cycle.</li>
<li>Differentiate EIA and Strategic Environmental Assessment.</li>
<li>Discuss the importance of GIS and remote sensing in environmental management.</li>
<li>Explain the importance of public participation in environmental decisions.</li>
</ol>
`
    }
  ];

  console.log(
    "FALMEX ACADEMY: Environmental Science loaded successfully. Chapters:",
    notesData.environment.chapters.length
  );
})();
