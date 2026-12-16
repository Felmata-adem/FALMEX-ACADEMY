(() => {
  if (typeof notesData === "undefined" || !notesData.soil) {
    console.error("FALMEX ACADEMY: Soil course data not found.");
    return;
  }

  if (!notesData.soil.chapters || !notesData.soil.chapters[1]) {
    console.error("FALMEX ACADEMY: Soil Chapter 2 data not found.");
    return;
  }

  notesData.soil.chapters[1].title =
    "Chapter 2: Origin, Formation and Development of Soils";

  notesData.soil.chapters[1].content = `
<h2>CHAPTER 2: ORIGIN, FORMATION AND DEVELOPMENT OF SOILS</h2>

<h3>Learning Objectives</h3>
<p>At the end of this chapter, students should be able to explain soil-forming minerals, rocks, weathering, soil-forming factors, soil profiles, soil horizons and the major processes responsible for soil development.</p>

<h3>2.1. Soil-forming Minerals</h3>

<h4>2.1.1. Definition of Minerals</h4>
<p>A mineral is a naturally occurring inorganic solid substance with a definite or relatively definite chemical composition and an ordered internal crystalline structure. Minerals are important components of soil because they influence soil texture, colour, nutrient availability, fertility and other soil properties.</p>

<p>The major elements commonly found in the Earth's crust include oxygen (O), silicon (Si), aluminium (Al), iron (Fe), calcium (Ca), sodium (Na), potassium (K) and magnesium (Mg).</p>

<h4>2.1.2. Primary and Secondary Minerals</h4>
<p><b>Primary minerals:</b> These are minerals inherited from the original parent rocks and have not undergone major chemical alteration during soil formation. Examples include quartz, feldspar, mica, amphibole, pyroxene, olivine, zircon and rutile.</p>

<ul>
<li><b>Quartz (SiO₂):</b> Highly resistant to weathering and common in sand and silt.</li>
<li><b>Feldspar:</b> Weathers to form secondary minerals, including clay minerals.</li>
<li><b>Mica:</b> May release potassium and other elements during weathering.</li>
<li><b>Olivine:</b> Relatively susceptible to chemical weathering.</li>
<li><b>Zircon:</b> Highly resistant and useful in studies of soil development.</li>
</ul>

<p><b>Secondary minerals:</b> These develop through the decomposition, alteration or re-synthesis of primary minerals during soil formation. Examples include kaolinite, smectite, illite, vermiculite, chlorite, gibbsite and iron oxides.</p>

<p><b>Key distinction:</b> Primary minerals are inherited from parent rocks, whereas secondary minerals form through weathering and alteration.</p>

<h4>2.1.3. Structural Classification of Minerals</h4>
<p>Minerals can be classified into silicate and non-silicate groups.</p>

<p><b>Non-silicate minerals</b> do not have the silica tetrahedron as their basic structural unit. Examples include oxides, carbonates, chlorides and phosphates.</p>

<p><b>Silicate minerals</b> contain silicon and oxygen as major structural components. Their fundamental structural unit is the silica tetrahedron (SiO₄), consisting of one silicon atom surrounded by four oxygen atoms.</p>

<p>The major structural groups of silicates are:</p>
<ol>
<li>Nesosilicates: olivine, garnet and zircon.</li>
<li>Sorosilicates: epidote.</li>
<li>Cyclosilicates: tourmaline.</li>
<li>Inosilicates: pyroxenes and amphiboles.</li>
<li>Phyllosilicates: kaolinite, smectite, illite, vermiculite and chlorite.</li>
<li>Tectosilicates: quartz and feldspars.</li>
</ol>

<p>Phyllosilicates are especially important because many common soil clay minerals belong to this group.</p>

<h4>2.1.4. Radius Ratio and Coordination Number</h4>
<p>The radius ratio helps explain the stability and arrangement of ions in mineral structures.</p>
<p><b>Radius ratio = radius of cation / radius of anion</b></p>
<ul>
<li>0.15–0.22: coordination number 3, trigonal planar.</li>
<li>0.22–0.41: coordination number 4, tetrahedral.</li>
<li>0.41–0.73: coordination number 6, octahedral.</li>
<li>0.73–1.00: coordination number 8.</li>
<li>Approximately 1.00: coordination number 12.</li>
</ul>
<p>Example: If the cation radius is 0.40 and the anion radius is 1.00, the radius ratio is 0.40.</p>

<h4>2.1.5. Physical Properties of Minerals</h4>
<ul>
<li><b>Crystal form:</b> The external geometric shape of a mineral.</li>
<li><b>Hardness:</b> Resistance to scratching, measured using the Mohs scale.</li>
<li><b>Cleavage:</b> Tendency to break along smooth planes of weakness.</li>
<li><b>Fracture:</b> Breaking that does not follow regular cleavage planes.</li>
<li><b>Luster:</b> The way light is reflected from a mineral surface.</li>
<li><b>Colour:</b> The visible appearance of a mineral.</li>
<li><b>Streak:</b> The colour of a mineral in powdered form.</li>
<li><b>Specific gravity:</b> The ratio of mineral density to water density.</li>
</ul>

<p><b>Mohs hardness scale:</b></p>
<ol>
<li>Talc</li><li>Gypsum</li><li>Calcite</li><li>Fluorite</li><li>Apatite</li>
<li>Orthoclase feldspar</li><li>Quartz</li><li>Topaz</li><li>Corundum</li><li>Diamond</li>
</ol>
<p>Quartz has hardness 7, while diamond has hardness 10.</p>

<p><b>Specific gravity formula:</b></p>
<p>SG = Density of mineral / Density of water.</p>

<h3>2.2. Soil-forming Rocks</h3>
<p>Rocks are naturally occurring solid aggregates composed of one or more minerals. According to their origin, they are classified into three major groups.</p>

<h4>2.2.1. Igneous Rocks</h4>
<p>Igneous rocks form through the cooling and solidification of molten materials.</p>
<ul>
<li><b>Intrusive rocks:</b> Form beneath the Earth's surface through slow cooling. They commonly have large crystals. Examples: granite, diorite and gabbro.</li>
<li><b>Extrusive rocks:</b> Form at or near the Earth's surface through relatively rapid cooling. Examples: basalt, rhyolite, andesite, obsidian and pumice.</li>
</ul>
<p>Parent-rock composition influences the mineral content, texture and fertility of soils developed from igneous rocks. Basalt commonly produces soils with relatively high base-cation content, while granite-derived soils may be relatively sandy and nutrient-poor depending on climate and weathering.</p>

<h4>2.2.2. Sedimentary Rocks</h4>
<p>Sedimentary rocks form through the weathering of existing materials, transportation, deposition, compaction and cementation.</p>
<ul>
<li><b>Clastic rocks:</b> Made of fragments of older rocks. Examples: sandstone, shale, conglomerate and breccia.</li>
<li><b>Chemical rocks:</b> Form through precipitation of dissolved substances. Examples: limestone and dolomite.</li>
<li><b>Biogenic rocks:</b> Form through accumulation of materials produced by organisms, such as shell-rich limestone.</li>
</ul>

<h4>2.2.3. Metamorphic Rocks</h4>
<p>Metamorphic rocks develop when existing rocks undergo changes due to heat, pressure and chemically active fluids without completely melting.</p>
<p>Examples include gneiss, schist, slate, quartzite and marble. Their mineral composition and resistance to weathering influence the characteristics of soils formed from them.</p>

<h3>2.3. Weathering and Soil Formation</h3>

<h4>2.3.1. Definition of Weathering</h4>
<p>Weathering is the physical disintegration and chemical decomposition of rocks and minerals at or near the Earth's surface through the influence of the atmosphere, water and living organisms.</p>
<p><b>Regolith</b> is the unconsolidated layer of weathered materials above solid bedrock. <b>Parent material</b> is the material from which soil develops.</p>

<h4>2.3.2. Physical Weathering</h4>
<p>Physical or mechanical weathering breaks rocks into smaller particles without substantially changing their chemical composition.</p>
<ul>
<li><b>Abrasion:</b> Scraping and grinding by moving water, wind, ice or rock fragments.</li>
<li><b>Wetting and drying:</b> Repeated moisture changes cause expansion, contraction and weakening.</li>
<li><b>Freezing and thawing:</b> Water enters cracks, freezes, expands and widens the cracks.</li>
<li><b>Thermal expansion:</b> Repeated heating and cooling create stress within rocks.</li>
<li><b>Exfoliation:</b> Outer rock layers separate following the release of pressure.</li>
<li><b>Salt crystallization:</b> Growing salt crystals exert pressure within rock pores and cracks.</li>
<li><b>Biological activity:</b> Plant roots and burrowing animals physically disturb rocks and soil.</li>
</ul>

<h4>2.3.3. Chemical Weathering</h4>
<p>Chemical weathering changes the chemical composition of minerals through reactions with water, oxygen, carbon dioxide and other substances.</p>
<ul>
<li><b>Hydrolysis:</b> Reaction of minerals with water-associated hydrogen and hydroxyl ions. It is important in feldspar weathering and clay formation.</li>
<li><b>Hydration:</b> Addition of water or hydroxyl groups to mineral structures. Anhydrite can be converted into gypsum.</li>
<li><b>Carbonation:</b> Carbon dioxide dissolves in water to form carbonic acid, which reacts with carbonate minerals.</li>
<li><b>Oxidation:</b> Oxygen reacts with mineral elements, especially iron, and may produce reddish or yellowish compounds.</li>
<li><b>Dissolution:</b> Water dissolves minerals and releases ions into solution.</li>
</ul>

<p><b>Carbonic acid formation:</b></p>
<p>CO₂ + H₂O ⇌ H₂CO₃</p>
<p><b>Carbonate dissolution:</b></p>
<p>H₂CO₃ + CaCO₃ → Ca²⁺ + 2HCO₃⁻</p>

<h4>2.3.4. Physical versus Chemical Weathering</h4>
<table border="1">
<tr><th>Physical weathering</th><th>Chemical weathering</th></tr>
<tr><td>Breaks rocks into smaller particles</td><td>Changes mineral composition</td></tr>
<tr><td>No major chemical change</td><td>Chemical reactions occur</td></tr>
<tr><td>Abrasion and frost action</td><td>Hydrolysis and oxidation</td></tr>
<tr><td>Mechanical disintegration</td><td>Chemical decomposition</td></tr>
</table>

<h4>2.3.5. Factors Affecting Weathering</h4>
<ol>
<li><b>Climate:</b> Rainfall and temperature influence the rate and type of weathering.</li>
<li><b>Physical characteristics:</b> Particle size, hardness, porosity and cementation affect resistance to weathering.</li>
<li><b>Chemical characteristics:</b> Different minerals have different chemical stability and resistance.</li>
</ol>

<h4>Bowen's Reaction Series</h4>
<p>Bowen's reaction series describes the sequence of mineral crystallization as magma cools.</p>
<p><b>Discontinuous series:</b> Olivine → Pyroxene → Amphibole → Biotite.</p>
<p><b>Continuous series:</b> Calcium-rich plagioclase progressively changes toward sodium-rich plagioclase.</p>
<p>At lower temperatures, potassium feldspar, muscovite and quartz may crystallize. Minerals that form at high temperatures are generally less stable under surface conditions than many minerals formed at lower temperatures.</p>

<h3>2.4. Factors of Soil Formation</h3>
<p>Soil formation is controlled by the interaction of five major factors, commonly represented by the CLORPT concept.</p>

<h4>2.4.1. Jenny's Five Soil-forming Factors</h4>
<ol>
<li><b>Climate:</b> Temperature and precipitation influence weathering, leaching and biological activity.</li>
<li><b>Organisms:</b> Plants, animals, microorganisms and humans contribute organic matter, nutrient cycling and soil mixing.</li>
<li><b>Relief:</b> Slope, elevation and aspect influence runoff, erosion, drainage and soil depth.</li>
<li><b>Parent material:</b> The original mineral or organic material influences texture, mineral composition and nutrient supply.</li>
<li><b>Time:</b> The duration of soil-forming processes influences horizon development and soil maturity.</li>
</ol>

<p><b>Jenny's soil-forming function:</b></p>
<p>s = f(cl, o, r, p, t, ...)</p>
<ul>
<li>s = soil property</li>
<li>cl = climate</li>
<li>o = organisms</li>
<li>r = relief</li>
<li>p = parent material</li>
<li>t = time</li>
</ul>

<h4>2.4.2. Passive and Active Factors</h4>
<p>Passive factors include parent material, topography and time. Active factors include climate and the biosphere or organisms.</p>

<h4>2.4.3. Soil Sequences</h4>
<ul>
<li><b>Climosequence:</b> Soil variation associated with climate.</li>
<li><b>Biosequence:</b> Soil variation associated with organisms.</li>
<li><b>Toposequence:</b> Soil variation associated with topography.</li>
<li><b>Lithosequence:</b> Soil variation associated with parent material.</li>
<li><b>Chronosequence:</b> Soil variation associated with time.</li>
</ul>

<h4>2.4.4. Climate</h4>
<p>Climate affects soil formation through precipitation and temperature. Water supports chemical weathering, leaching and transport of dissolved materials. Temperature influences chemical reactions, plant growth, microbial activity and organic matter decomposition.</p>
<p>Effective precipitation depends on rainfall amount, intensity, seasonal distribution, evaporation, transpiration, slope, soil depth and permeability.</p>

<h4>2.4.5. Organisms</h4>
<p>Vegetation adds litter and roots to soil. Microorganisms decompose organic residues and recycle nutrients. Earthworms, termites and ants mix soil, improve aggregation, influence aeration and contribute to nutrient cycling.</p>

<h4>2.4.6. Parent Material</h4>
<p>Parent materials include residual rock materials, glacial deposits, wind-blown loess, alluvial and marine deposits, and organic deposits. They influence soil texture, mineral composition, natural fertility, colour and clay mineral development.</p>

<h4>2.4.7. Topography</h4>
<p>Steep slopes commonly experience more runoff and erosion, often producing shallower soils. Gentle slopes may permit greater infiltration and deeper soil development. Depressions may accumulate water and transported materials.</p>
<p>Slope aspect affects solar radiation, soil temperature and moisture. The direction receiving more sunlight is generally warmer and may be drier.</p>

<h4>2.4.8. Time</h4>
<p>Time determines how long soil-forming processes have operated. Soil development is not uniform: it depends on climate, parent material, organisms and landscape conditions. A young soil may have weakly developed horizons, while a more developed soil may show stronger horizon differentiation.</p>

<h3>2.5. Soil Profile and Major Horizons</h3>

<h4>2.5.1. Soil Horizon</h4>
<p>A soil horizon is a layer approximately parallel to the land surface that differs from adjacent layers in colour, texture, structure, composition or biological properties.</p>

<h4>2.5.2. Soil Profile</h4>
<p>A soil profile is a vertical section of soil showing the sequence of horizons from the surface toward the parent material or bedrock.</p>

<h4>2.5.3. Major Soil Horizons</h4>
<ul>
<li><b>O horizon:</b> Organic layer containing plant and animal residues at different stages of decomposition. O1 contains recognizable remains; O2 contains more decomposed organic materials.</li>
<li><b>A horizon:</b> Mineral topsoil containing organic matter mixed with mineral particles. It commonly supports roots and biological activity.</li>
<li><b>E horizon:</b> Eluviation horizon from which materials such as clay, iron and aluminium have been removed. It often has a lighter colour.</li>
<li><b>B horizon:</b> Subsoil where materials such as clay, iron, aluminium and carbonates may accumulate or undergo alteration.</li>
<li><b>C horizon:</b> Relatively little-altered parent material affected less strongly by soil-forming processes.</li>
<li><b>R layer:</b> Consolidated bedrock beneath the soil.</li>
</ul>

<h4>2.5.4. Transitional Horizons</h4>
<p>Transitional horizons show properties of two neighbouring master horizons. Examples include AB, BA, EB and BE. The first letter indicates the dominant characteristics.</p>
<p>Horizons with separate recognizable components may be represented using a slash, such as A/B or B/E.</p>

<h4>Eluviation and Illuviation</h4>
<table border="1">
<tr><th>Eluviation</th><th>Illuviation</th></tr>
<tr><td>Removal of materials from a horizon</td><td>Accumulation of materials in a horizon</td></tr>
<tr><td>Often associated with E horizon</td><td>Often associated with B horizon</td></tr>
<tr><td>Materials move out of a layer</td><td>Materials enter and accumulate in a layer</td></tr>
</table>

<h3>2.6. Fundamental Soil-forming Processes</h3>
<p>Four fundamental processes explain changes in soil materials and horizon development.</p>

<h4>2.6.1. Additions</h4>
<p>Additions are materials entering the soil system. Examples include rainfall, irrigation water, organic residues, fertilizers, wind-blown dust, sediments and nitrogen fixed biologically.</p>

<h4>2.6.2. Losses</h4>
<p>Losses are materials leaving the soil system. Examples include erosion, leaching, crop nutrient removal, gaseous losses of carbon and nitrogen, and water loss through evaporation or drainage.</p>

<h4>2.6.3. Transformations</h4>
<p>Transformations are changes in the chemical, physical or biological form of materials. Examples include decomposition of organic matter, humus formation, mineral weathering and formation of secondary clay minerals.</p>

<h4>2.6.4. Translocations</h4>
<p>Translocations are movements of materials from one position to another within the soil profile. Examples include downward movement of clay, dissolved salts, carbonates and organic compounds, as well as mixing by soil organisms.</p>

<h3>Chapter 2: Key Summary</h3>
<ul>
<li>Primary minerals are inherited from parent rocks; secondary minerals form through weathering.</li>
<li>Silicate minerals are built around silica tetrahedra.</li>
<li>Rocks are classified as igneous, sedimentary and metamorphic.</li>
<li>Weathering occurs through physical and chemical processes.</li>
<li>The five soil-forming factors are climate, organisms, relief, parent material and time.</li>
<li>A soil profile contains horizons such as O, A, E, B, C and R.</li>
<li>Eluviation is removal; illuviation is accumulation.</li>
<li>The four fundamental soil-forming processes are additions, losses, transformations and translocations.</li>
</ul>

<h3>Chapter 2: Review Questions</h3>
<ol>
<li>Define minerals and explain their importance in soil formation.</li>
<li>Differentiate primary and secondary minerals with examples.</li>
<li>Describe the six structural groups of silicate minerals.</li>
<li>Explain the physical properties used to identify minerals.</li>
<li>Classify rocks according to their origin and give examples.</li>
<li>Differentiate physical and chemical weathering.</li>
<li>Explain hydrolysis, hydration, carbonation, oxidation and dissolution.</li>
<li>Describe Bowen's reaction series and its importance in soil science.</li>
<li>Explain Jenny's five soil-forming factors.</li>
<li>Differentiate climosequence, biosequence, toposequence, lithosequence and chronosequence.</li>
<li>Describe the O, A, E, B, C and R soil horizons.</li>
<li>Differentiate eluviation and illuviation.</li>
<li>Explain additions, losses, transformations and translocations with examples.</li>
</ol>

<h3>Multiple Choice Questions</h3>
<ol>
<li>Which of the following is a primary mineral?
  <br>A. Kaolinite<br>B. Smectite<br>C. Quartz<br>D. Gibbsite
  <p><b>Answer: C. Quartz.</b></p>
</li>
<li>Which mineral has a Mohs hardness of 7?
  <br>A. Talc<br>B. Quartz<br>C. Gypsum<br>D. Calcite
  <p><b>Answer: B. Quartz.</b></p>
</li>
<li>The fundamental structural unit of silicate minerals is:
  <br>A. Carbonate<br>B. Silica tetrahedron<br>C. Phosphate<br>D. Chloride
  <p><b>Answer: B. Silica tetrahedron.</b></p>
</li>
<li>Which rock forms through cooling of magma beneath the Earth's surface?
  <br>A. Granite<br>B. Shale<br>C. Marble<br>D. Limestone
  <p><b>Answer: A. Granite.</b></p>
</li>
<li>Which process involves the addition of water to a mineral structure?
  <br>A. Oxidation<br>B. Hydration<br>C. Abrasion<br>D. Erosion
  <p><b>Answer: B. Hydration.</b></p>
</li>
<li>Which of the following is a soil-forming factor?
  <br>A. Climate<br>B. Plasticity only<br>C. Soil colour only<br>D. Fertilizer price
  <p><b>Answer: A. Climate.</b></p>
</li>
<li>A soil sequence associated with parent material is called:
  <br>A. Biosequence<br>B. Lithosequence<br>C. Climosequence<br>D. Chronosequence
  <p><b>Answer: B. Lithosequence.</b></p>
</li>
<li>Which horizon is commonly associated with eluviation?
  <br>A. E<br>B. R<br>C. C<br>D. O
  <p><b>Answer: A. E horizon.</b></p>
</li>
<li>The accumulation of clay in a lower horizon is called:
  <br>A. Eluviation<br>B. Illuviation<br>C. Abrasion<br>D. Oxidation
  <p><b>Answer: B. Illuviation.</b></p>
</li>
<li>Which is a fundamental soil-forming process?
  <br>A. Addition<br>B. Photosynthesis only<br>C. Crystallization only<br>D. Respiration only
  <p><b>Answer: A. Addition.</b></p>
</li>
</ol>
`;
  console.log("FALMEX ACADEMY: Soil Chapter 2 loaded successfully.");
})();
