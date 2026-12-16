
const notesData = {
  soil: {
    title: "Introductory Soils",
    code: "NaRM211",
    description: "A comprehensive introduction to soil science, soil properties, classification and management.",
    chapters: [
      {
        title: "Chapter 1: Introduction to Soil Science",
        content: `
          <h2>1.1 Meaning and Definition of Soil</h2>
          <p>Soil is a natural, dynamic body occurring at the Earth's surface. It consists of mineral particles, organic matter, water, air and living organisms. Soil develops through the interaction of climate, organisms, relief, parent material and time.</p>
          <h3>1.2 The Pedological Concept</h3>
          <p>Pedology considers soil as a natural body with its own origin, profile, properties and classification. It focuses on soil genesis, morphology and classification rather than only its immediate use.</p>
          <div class="note-box"><b>Key idea:</b> Pedology studies soil as a natural body. It asks how soil forms, develops and differs from place to place.</div>
          <h3>1.3 The Edaphological Concept</h3>
          <p>Edaphology studies soil in relation to higher plants. It considers soil as a natural habitat and growth medium that supplies plants with nutrients, water and air.</p>
          <p>It focuses on soil fertility, nutrient availability, soil-water relationships, plant production and soil management.</p>
          <h3>1.4 Pedology and Edaphology Compared</h3>
          <ul>
            <li><b>Pedology:</b> soil genesis, morphology and classification.</li>
            <li><b>Edaphology:</b> soil-plant relationships, fertility and crop production.</li>
          </ul>
          <h3>1.5 Major Functions of Soil</h3>
          <ol>
            <li><b>Plant growth support:</b> provides anchorage and a medium for root development.</li>
            <li><b>Water regulation:</b> controls infiltration, runoff, water storage and groundwater recharge.</li>
            <li><b>Recycling raw materials:</b> decomposes organic residues and recycles nutrients.</li>
            <li><b>Habitat:</b> provides living space for microorganisms, insects and other organisms.</li>
            <li><b>Engineering medium:</b> supports roads, buildings and other structures.</li>
            <li><b>Environmental regulation:</b> modifies atmospheric gases and filters or retains some pollutants and dust.</li>
          </ol>
          <h3>1.6 Main Components of Soil</h3>
          <ul>
            <li><b>Mineral matter:</b> sand, silt, clay and rock fragments.</li>
            <li><b>Organic matter:</b> decomposing plant and animal remains and humus.</li>
            <li><b>Soil water:</b> water held in soil pores.</li>
            <li><b>Soil air:</b> gases occupying pores not filled with water.</li>
            <li><b>Living organisms:</b> roots, bacteria, fungi, earthworms and other organisms.</li>
          </ul>
          <div class="note-box"><b>Remember:</b> Soil is not simply broken rock. It is a living, changing natural system.</div>
        `
      },
      {
        title: "Chapter 2: Origin, Formation and Development of Soil",
        content: `
          <h2>2.1 Rocks as Soil Parent Materials</h2>
          <p>Rocks are important sources of mineral material from which soils develop. The three major rock groups are igneous, sedimentary and metamorphic rocks.</p>
          <h3>Igneous Rocks</h3>
          <p>Igneous rocks form when molten magma or lava cools and solidifies.</p>
          <ul><li><b>Granite:</b> generally felsic, rich in silica and commonly contains quartz and feldspar.</li><li><b>Basalt:</b> generally mafic and relatively rich in iron and magnesium.</li></ul>
          <h3>Sedimentary Rocks</h3>
          <p>These form when sediments are deposited, compacted and cemented, or when minerals precipitate from solution.</p>
          <ul><li>Sandstone</li><li>Shale</li><li>Limestone</li></ul>
          <h3>Metamorphic Rocks</h3>
          <p>These form when existing rocks are changed by heat, pressure and chemically active fluids without completely melting.</p>
          <ul><li>Gneiss may form from granite.</li><li>Marble may form from limestone.</li><li>Slate may form from shale.</li></ul>
          <h3>2.2 Primary and Secondary Minerals</h3>
          <p><b>Primary minerals</b> are inherited mainly from parent rocks and have not been substantially altered during soil formation. Examples include quartz, feldspars, micas, amphiboles and pyroxenes.</p>
          <p><b>Secondary minerals</b> form through weathering and chemical alteration of primary minerals. Examples include kaolinite, montmorillonite, illite, hematite and gibbsite.</p>
          <h3>2.3 Weathering Processes</h3>
          <p>Weathering is the breakdown and alteration of rocks and minerals at or near the Earth's surface.</p>
          <h3>Physical or Mechanical Weathering</h3>
          <ul><li><b>Temperature change:</b> repeated heating and cooling cause expansion and contraction.</li><li><b>Exfoliation:</b> outer rock layers peel away.</li><li><b>Freeze-thaw:</b> water freezes in cracks, expands and widens them; also called frost wedging.</li><li><b>Abrasion:</b> particles wear rocks through friction and impact.</li><li><b>Root wedging:</b> growing roots widen rock cracks.</li></ul>
          <h3>Chemical Weathering</h3>
          <ul><li><b>Hydrolysis:</b> water reacts with minerals and changes their chemical composition.</li><li><b>Hydration:</b> water becomes incorporated into a mineral structure.</li><li><b>Dissolution:</b> soluble minerals dissolve in water.</li><li><b>Carbonation:</b> carbonic acid reacts with minerals, especially carbonates.</li><li><b>Oxidation-reduction:</b> electron-transfer reactions change the chemical state of elements such as iron.</li></ul>
          <h3>Biological Weathering</h3>
          <ul><li>Lichens and microorganisms produce organic acids that attack rock minerals.</li><li>Burrowing animals mix and expose soil materials.</li><li>Root respiration releases carbon dioxide, which can contribute to carbonic acid formation in soil water.</li></ul>
          <h3>2.4 Jenny's Soil-Forming Equation</h3>
          <p>Hans Jenny expressed soil formation as:</p>
          <div class="note-box"><b>S = f(cl, o, r, p, t)</b><br>Soil is a function of climate, organisms, relief, parent material and time.</div>
          <ol>
            <li><b>Climate:</b> temperature and precipitation influence weathering and biological activity.</li>
            <li><b>Organisms:</b> plants, animals and microorganisms add organic matter and transform soil.</li>
            <li><b>Relief or topography:</b> slope and landscape position influence erosion, drainage and deposition.</li>
            <li><b>Parent material:</b> the original mineral or organic material from which soil develops.</li>
            <li><b>Time:</b> soil properties change as soil-forming processes continue.</li>
          </ol>
          <h3>2.5 Types of Parent Material</h3>
          <ul><li><b>Residual:</b> formed in place from underlying rock.</li><li><b>Colluvial:</b> moved downslope mainly by gravity.</li><li><b>Alluvial:</b> deposited by rivers and streams.</li><li><b>Aeolian:</b> transported and deposited by wind.</li><li><b>Glacial:</b> transported or deposited by glacier ice.</li></ul>
          <h3>2.6 Pedogenic Processes</h3>
          <ul><li><b>Additions:</b> materials enter soil, such as organic residues, dust and water.</li><li><b>Losses:</b> materials leave through erosion, leaching or gas release.</li><li><b>Translocations:</b> materials move within the soil profile. <i>Eluviation</i> is removal from an upper horizon; <i>illuviation</i> is accumulation in a lower horizon.</li><li><b>Transformations:</b> materials change form, such as mineral weathering and organic matter decomposition.</li></ul>
        `
      },
      {
        title: "Chapter 3: Soil Profile and Soil Horizons",
        content: `
          <h2>3.1 Soil Profile</h2>
          <p>A soil profile is a vertical section of soil extending from the surface down through the horizons into the parent material or bedrock. A horizon is a layer approximately parallel to the land surface with properties different from adjacent layers.</p>
          <h3>3.2 Major Soil Horizons</h3>
          <ul>
            <li><b>O horizon:</b> surface organic layer dominated by plant litter and decomposing organic materials. It is common in forests.</li>
            <li><b>A horizon:</b> mineral topsoil, usually containing organic matter mixed with mineral particles. It is often biologically active.</li>
            <li><b>E horizon:</b> zone of eluviation, commonly depleted in clay, iron, aluminium or organic matter. It may appear pale.</li>
            <li><b>B horizon:</b> subsoil where materials such as clay, iron, aluminium or humus may accumulate. It often shows structural or colour development.</li>
            <li><b>C horizon:</b> relatively weakly altered parent material with limited biological activity.</li>
            <li><b>R horizon:</b> continuous, hard bedrock beneath the soil.</li>
          </ul>
          <div class="note-box"><b>Important:</b> Not every soil has all six horizons. Horizon sequence and thickness vary with environment and soil development.</div>
          <h3>3.3 Common Horizon Sequences</h3>
          <p>A simple soil may show A-C-R, while a more developed soil may show O-A-E-B-C-R. The sequence depends on the soil-forming environment.</p>
          <h3>3.4 Why Soil Profiles Matter</h3>
          <ul><li>Help describe and classify soils.</li><li>Show evidence of soil-forming processes.</li><li>Help assess rooting depth, drainage and limitations for land use.</li><li>Support soil survey and land-use planning.</li></ul>
        `
      },
      {
        title: "Chapter 4: Physical Properties of Soil",
        content: `
          <h2>4.1 Soil Texture</h2>
          <p>Soil texture refers to the relative proportions of sand, silt and clay in the fine-earth fraction. It strongly influences water movement, water storage, aeration and workability.</p>
          <h3>Particle Size Classes</h3>
          <ul><li><b>Sand:</b> 2.0 to 0.05 mm. Feels gritty and has relatively large pores.</li><li><b>Silt:</b> 0.05 to 0.002 mm. Feels smooth or floury when dry.</li><li><b>Clay:</b> smaller than 0.002 mm. Feels sticky and plastic when wet and has high surface area.</li></ul>
          <h3>4.2 Determining Soil Texture</h3>
          <ul><li><b>Feel method:</b> estimates texture by rubbing moist soil between fingers and assessing grittiness, smoothness and stickiness.</li><li><b>Hydrometer method:</b> estimates particle-size distribution from the settling behaviour of particles in suspension.</li><li><b>Pipette method:</b> determines particle fractions by sampling soil suspension at specified times and depths.</li></ul>
          <p>The USDA textural triangle classifies soil using the percentages of sand, silt and clay. The three percentages should total 100%.</p>
          <h3>4.3 Soil Structure</h3>
          <p>Soil structure is the arrangement of primary particles into aggregates called peds.</p>
          <ul><li><b>Granular:</b> rounded aggregates, often in surface horizons.</li><li><b>Blocky:</b> roughly cube-shaped aggregates.</li><li><b>Platy:</b> thin horizontal plates.</li><li><b>Prismatic:</b> vertically elongated peds with flat tops.</li><li><b>Columnar:</b> vertically elongated peds with rounded tops.</li></ul>
          <h3>4.4 Particle Density, Bulk Density and Porosity</h3>
          <p><b>Particle density</b> is the mass of soil solids per volume of solids. For many mineral soils, a commonly used approximate value is 2.65 g/cm³.</p>
          <p><b>Bulk density</b> is the dry mass of soil per total soil volume, including pore spaces. Compaction generally increases bulk density and reduces pore space.</p>
          <p><b>Porosity</b> is the proportion of total soil volume occupied by pores.</p>
          <div class="note-box"><b>Porosity formula:</b><br>f = [1 − (ρb / ρp)] × 100%<br>ρb = bulk density; ρp = particle density.</div>
          <p><b>Macropores</b> support rapid drainage and air movement. <b>Micropores</b> retain water more strongly.</p>
          <h3>4.5 Soil Water Potential and Water Availability</h3>
          <ul><li><b>Matric potential:</b> results from attraction of water to soil surfaces and capillary effects.</li><li><b>Osmotic potential:</b> results from dissolved salts in soil water.</li><li><b>Gravitational potential:</b> results from the position of water in the gravitational field.</li></ul>
          <p><b>Saturation</b> occurs when nearly all soil pores are filled with water. <b>Field capacity (FC)</b> is the water content remaining after excess gravitational water has drained; common approximate reference potentials are −10 to −33 kPa, depending on soil and convention. <b>Permanent wilting point (PWP)</b> is conventionally associated with about −1500 kPa.</p>
          <div class="note-box"><b>Available water capacity:</b><br>AWC = FC − PWP</div>
          <h3>4.6 Soil Aeration and Temperature</h3>
          <p>Soil aeration refers to the exchange and availability of gases in soil pores. Oxygen is needed for aerobic root and microbial respiration, while carbon dioxide is produced through respiration. Waterlogging reduces air-filled pore space and can restrict oxygen supply.</p>
          <p>Soil temperature influences seed germination, root growth, microbial activity, decomposition and nutrient availability.</p>
          <h3>4.7 Soil Colour: Munsell System</h3>
          <p>The Munsell soil colour system describes colour using three components:</p>
          <ul><li><b>Hue:</b> the dominant spectral colour.</li><li><b>Value:</b> lightness or darkness.</li><li><b>Chroma:</b> colour intensity or strength.</li></ul>
          <p>Organic matter often darkens soil. Drainage conditions and iron minerals also influence soil colour.</p>
        `
      },
      {
        title: "Chapter 5: Chemical Properties of Soil",
        content: `
          <h2>5.1 Soil Colloids</h2>
          <p>Soil colloids are extremely small particles, commonly including clay minerals and humus. They have large surface areas relative to their mass and carry electrical charges that influence nutrient retention and exchange.</p>
          <h3>5.2 Major Types of Clay Minerals</h3>
          <ul><li><b>1:1 minerals:</b> kaolinite, with one silica sheet and one aluminium hydroxide sheet in each layer unit; generally low shrink-swell behaviour.</li><li><b>2:1 expanding minerals:</b> smectite, including montmorillonite; water and some cations can enter between layers, causing expansion.</li><li><b>2:1 non-expanding or limited-expansion minerals:</b> illite has potassium between layers; vermiculite has high charge and may show limited expansion.</li><li><b>Iron and aluminium oxides:</b> important in many highly weathered soils.</li><li><b>Humus:</b> stable organic colloidal material with high charge and nutrient-retention capacity.</li></ul>
          <h3>5.3 Cation Exchange Capacity (CEC)</h3>
          <p>CEC is the capacity of soil to retain and exchange positively charged ions (cations). Common exchangeable cations include calcium (Ca²⁺), magnesium (Mg²⁺), potassium (K⁺), sodium (Na⁺), hydrogen (H⁺) and aluminium (Al³⁺).</p>
          <p>CEC is commonly expressed as cmolc/kg (centimoles of charge per kilogram). Clay type, clay content, organic matter and soil pH influence CEC.</p>
          <h3>5.4 Base Saturation</h3>
          <p>Base saturation is the proportion of the CEC occupied by basic cations, commonly Ca²⁺, Mg²⁺, K⁺ and Na⁺.</p>
          <div class="note-box"><b>Base saturation (%)</b> = (Sum of exchangeable base cations / CEC) × 100</div>
          <h3>5.5 Soil pH</h3>
          <p>Soil pH measures acidity or alkalinity and is defined as the negative logarithm of hydrogen-ion activity; in introductory treatments it is often written as pH = −log[H⁺].</p>
          <ul><li>pH below 7: acidic.</li><li>pH around 7: neutral.</li><li>pH above 7: alkaline.</li></ul>
          <p>Soil pH influences nutrient solubility, microbial activity and plant growth. Strong acidity, often below about pH 5.5, can increase the risk of aluminium and manganese toxicity in susceptible soils. Many crops perform well within a moderately acidic to near-neutral range, often around pH 6–7, although crop requirements differ.</p>
          <h3>5.6 Buffering Capacity</h3>
          <p>Soil buffering capacity is the ability of soil to resist changes in pH when acids or bases are added. Clay and organic matter commonly increase buffering capacity.</p>
          <h3>5.7 Salt-Affected Soils</h3>
          <ul><li><b>Saline soil:</b> contains excessive soluble salts that restrict plant water uptake. A traditional diagnostic threshold is electrical conductivity of the saturated-paste extract (ECe) around 4 dS/m or greater.</li><li><b>Sodic soil:</b> has excessive exchangeable sodium, which can disperse clay and damage soil structure. A traditional criterion is exchangeable sodium percentage (ESP) of 15% or greater.</li><li><b>Saline-sodic soil:</b> has both high soluble salts and high exchangeable sodium.</li></ul>
          <p>Management depends on diagnosis and drainage. Saline soils may require suitable-quality leaching water and drainage. Sodic soils commonly require a calcium source such as gypsum, followed by leaching where drainage permits. Gypsum supplies calcium that can replace exchangeable sodium.</p>
        `
      },
      {
        title: "Chapter 6: Soil Biological Properties and Organic Matter",
        content: `
          <h2>6.1 Soil Organisms</h2>
          <p>Soil organisms decompose residues, cycle nutrients, build soil structure and influence plant health.</p>
          <h3>6.2 Groups of Soil Organisms</h3>
          <ul><li><b>Macrofauna:</b> earthworms, termites, ants and beetles. They fragment residues, create pores and mix soil.</li><li><b>Mesofauna:</b> mites, collembola and many nematodes. They feed on microorganisms and organic materials and contribute to decomposition.</li><li><b>Microflora:</b> bacteria, actinomycetes, fungi, mycorrhizal fungi and algae.</li><li><b>Microfauna:</b> protozoa and small organisms that graze on microbes and influence nutrient release.</li></ul>
          <h3>6.3 Soil Organic Matter (SOM)</h3>
          <p>Soil organic matter includes living organisms, fresh plant and animal residues, partially decomposed materials and stable humus.</p>
          <h3>6.4 Fractions of Soil Organic Matter</h3>
          <ol><li><b>Living biomass:</b> living roots, microorganisms and soil animals.</li><li><b>Fresh residues:</b> recently added plant and animal materials.</li><li><b>Active fractions:</b> relatively rapidly decomposing organic materials.</li><li><b>Stable humus:</b> more persistent organic matter that decomposes slowly.</li></ol>
          <h3>6.5 Functions of Soil Organic Matter</h3>
          <ul><li>Improves aggregate formation and soil structure.</li><li>Increases water-holding capacity, especially in many coarse-textured soils.</li><li>Stores and releases nutrients such as nitrogen, phosphorus and sulfur.</li><li>Contributes to cation exchange capacity.</li><li>Helps buffer changes in soil pH.</li><li>Provides energy and carbon for soil organisms.</li></ul>
          <h3>6.6 Carbon-to-Nitrogen Ratio (C:N)</h3>
          <p>The C:N ratio compares the amount of carbon with the amount of nitrogen in organic material. It influences the rate and direction of nitrogen cycling during decomposition.</p>
          <ul><li><b>High C:N residues:</b> cereal straw is a common example. Microorganisms may temporarily immobilize mineral nitrogen while decomposing carbon-rich material.</li><li><b>Low C:N residues:</b> legume residues are often relatively nitrogen-rich and may support faster net nitrogen mineralization.</li></ul>
          <div class="note-box"><b>Mineralization:</b> conversion of organic nutrients into inorganic forms. <b>Immobilization:</b> uptake of inorganic nutrients by microorganisms into organic biomass.</div>
        `
      },
      {
        title: "Chapter 7: Soil Classification and Soil Survey",
        content: `
          <h2>7.1 Purpose of Soil Classification</h2>
          <p>Soil classification organizes soils into groups according to observable and measurable properties. It helps communicate soil information, interpret soil behaviour and support land-use planning.</p>
          <h3>7.2 Diagnostic Horizons</h3>
          <p>Diagnostic horizons are soil layers or features used in formal soil classification.</p>
          <h3>Surface Diagnostic Horizons (Epipedons)</h3>
          <ul><li><b>Mollic:</b> relatively dark, base-rich mineral surface horizon with substantial organic matter and other specified properties.</li><li><b>Umbric:</b> dark surface horizon similar in some respects to mollic but with lower base saturation.</li><li><b>Ochric:</b> surface horizon that does not meet the criteria for other defined epipedons.</li><li><b>Histic:</b> organic-rich surface horizon formed under conditions of prolonged saturation or other specified conditions.</li></ul>
          <h3>Subsurface Diagnostic Horizons</h3>
          <ul><li><b>Argillic:</b> horizon with clay accumulation.</li><li><b>Natric:</b> clay-enriched horizon with high exchangeable sodium and characteristic structure.</li><li><b>Cambic:</b> weakly developed subsurface horizon showing alteration.</li><li><b>Oxic:</b> highly weathered horizon dominated by low-activity minerals and oxides.</li><li><b>Spodic:</b> horizon with accumulation of organic matter and aluminium, with or without iron.</li><li><b>Calcic:</b> horizon with secondary calcium carbonate accumulation.</li></ul>
          <h3>7.3 USDA Soil Taxonomy</h3>
          <p>USDA Soil Taxonomy uses six hierarchical categories, from broad to specific:</p>
          <ol><li>Order</li><li>Suborder</li><li>Great Group</li><li>Subgroup</li><li>Family</li><li>Series</li></ol>
          <p>The 12 soil orders are Alfisols, Andisols, Aridisols, Entisols, Gelisols, Histosols, Inceptisols, Mollisols, Oxisols, Spodosols, Ultisols and Vertisols.</p>
          <h3>7.4 World Reference Base (WRB)</h3>
          <p>The FAO-supported World Reference Base for Soil Resources is an international soil correlation system. It includes Reference Soil Groups such as Nitisols, Vertisols, Cambisols, Luvisols, Fluvisols and Leptosols. The WRB system is periodically updated.</p>
          <h3>7.5 Soil Survey Methods</h3>
          <ul><li><b>Field examination:</b> direct observation of soil and landscape properties.</li><li><b>Profile pits:</b> expose soil horizons for description and sampling.</li><li><b>Augering:</b> collects soil samples and observations from narrow boreholes.</li><li><b>Aerial photography:</b> helps identify landforms, drainage patterns and vegetation differences.</li><li><b>Remote sensing:</b> uses satellite or airborne data to support soil and land mapping.</li><li><b>Soil mapping:</b> shows the distribution of soil units across an area.</li><li><b>Land capability and suitability:</b> evaluate limitations and potential uses of land.</li></ul>
        `
      },
      {
        title: "Chapter 8: Essential Plant Nutrients and Soil Management",
        content: `
          <h2>8.1 Essential Plant Nutrients</h2>
          <p>An essential plant nutrient is an element required for a plant to complete its life cycle. The classical Arnon and Stout criteria state that an element is essential when:</p>
          <ol><li>A plant cannot complete its life cycle in the absence of the element.</li><li>The deficiency is specific and can be corrected only by supplying that element.</li><li>The element is directly involved in plant nutrition or metabolism, rather than merely correcting an unrelated condition.</li></ol>
          <h3>8.2 The 17 Essential Elements</h3>
          <p><b>Non-mineral elements:</b> carbon (C), hydrogen (H) and oxygen (O), mainly obtained from air and water.</p>
          <p><b>Primary macronutrients:</b> nitrogen (N), phosphorus (P) and potassium (K).</p>
          <p><b>Secondary macronutrients:</b> calcium (Ca), magnesium (Mg) and sulfur (S).</p>
          <p><b>Micronutrients:</b> iron (Fe), manganese (Mn), zinc (Zn), copper (Cu), boron (B), molybdenum (Mo), chlorine (Cl) and nickel (Ni).</p>
          <h3>8.3 Integrated Soil Fertility Management (ISFM)</h3>
          <p>ISFM combines appropriate soil fertility practices to improve nutrient-use efficiency, crop productivity and soil health.</p>
          <ul><li><b>Mineral fertilizers:</b> supply nutrients in concentrated and often readily available forms.</li><li><b>Organic inputs:</b> manure, compost and crop residues add nutrients and organic matter.</li><li><b>Biological nitrogen fixation (BNF):</b> selected microorganisms convert atmospheric nitrogen into biologically usable forms.</li><li><b>Lime:</b> used where appropriate to reduce soil acidity and improve conditions for plant growth.</li></ul>
          <h3>8.4 Soil and Water Conservation (SWC)</h3>
          <p>Soil and water conservation practices reduce erosion, improve infiltration and protect soil productivity.</p>
          <h3>Physical Measures</h3>
          <ul><li><b>Terraces:</b> reshape slopes to shorten slope length and reduce runoff velocity.</li><li><b>Bunds:</b> earth or stone barriers that slow runoff and retain soil and water.</li><li><b>Check dams:</b> small barriers across channels that slow flowing water and trap sediment.</li></ul>
          <h3>Biological Measures</h3>
          <ul><li><b>Contour farming:</b> field operations follow contour lines across a slope.</li><li><b>Strip cropping:</b> alternating crop strips reduce runoff and erosion.</li><li><b>Agroforestry:</b> integrates trees or shrubs with crops and/or livestock.</li><li><b>Mulching:</b> covers the soil surface with plant residues or other suitable materials to reduce raindrop impact and evaporation.</li></ul>
          <div class="note-box"><b>Chapter summary:</b> Sustainable soil management combines sound nutrient management, organic matter improvement, erosion control and appropriate land use.</div>
        `
      }
    ]
  },

  ecology: {
    title: "Introduction to Ecology",
    code: "NaRM221",
    description: "Ecological principles, populations, communities, ecosystems and biodiversity.",
    chapters: Array.from({ length: 9 }, (_, i) => ({
      title: `Chapter ${i + 1}`,
      content: ""
    }))
  },
  microbiology: {
    title: "General Microbiology",
    code: "NaRM231",
    description: "Microorganisms, microbial structure, growth, metabolism, genetics and applications.",
    chapters: [
      { title: "Chapter 1: Introduction to Microbiology", content: "<h2>Microbiology course notes</h2><p>The detailed microbiology chapters will be added in the next content stage.</p>" }
    ]
  },
  inclusiveness: {
    title: "Inclusiveness",
    code: "SNIE241",
    description: "Inclusion, diversity, disability, gender and inclusive education practices.",
    chapters: [
      { title: "Chapter 1: Foundations of Inclusion", content: "<h2>Inclusiveness course notes</h2><p>The detailed inclusiveness chapters will be added in the next content stage.</p>" }
    ]
  },
  environment: {
    title: "Principles of Environmental Sciences",
    code: "NaRM251",
    description: "Earth systems, environmental resources, pollution, sustainability and management.",
    chapters: [
      { title: "Chapter 1: Introduction to Environmental Sciences", content: "<h2>Environmental science notes</h2><p>The detailed environmental science chapters will be added in the next content stage.</p>" }
    ]
  },
  statistics: {
    title: "Introduction to Statistics",
    code: "Stat261",
    description: "Descriptive statistics, probability, distributions, sampling and inference.",
    chapters: [
      { title: "Chapter 1: Introduction to Statistics", content: "<h2>Statistics course notes</h2><p>The detailed statistics chapters will be added in the next content stage.</p>" }
    ]
  },
  computer: {
    title: "Computer Science and Its Application",
    code: "Comp271",
    description: "Computer systems, software, data management, networking and NRM applications.",
    chapters: [
      { title: "Chapter 1: Introduction to Computer Science", content: "<h2>Computer science notes</h2><p>The detailed computer science chapters will be added in the next content stage.</p>" }
    ]
  }
};
