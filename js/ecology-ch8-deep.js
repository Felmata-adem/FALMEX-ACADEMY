
(() => {
  if (!window.notesData || !notesData.ecology) {
    console.error("Ecology course data was not found.");
    return;
  }

  const content = `
<h2>8.1 Introduction to Biomes</h2>

<h3>Definition of a Biome</h3>
A biome is a large geographical region characterized by a particular climate, dominant vegetation, and associated animal and microbial communities.

Biomes are broad ecological units. They contain many ecosystems that share similar environmental conditions and biological characteristics.

For example, tropical rainforests, deserts, grasslands, and tundra are major terrestrial biomes.

<h3>Characteristics of Biomes</h3>
1. Climate: Temperature and precipitation are major determinants.
2. Dominant vegetation: Each biome has characteristic plant forms.
3. Animal communities: Organisms possess adaptations suited to local conditions.
4. Soil: Soil characteristics influence vegetation and productivity.
5. Geographical distribution: Biomes occur in particular climatic zones and elevations.
6. Ecological processes: Productivity, decomposition, and nutrient cycling differ among biomes.

<h3>Factors Determining Biome Distribution</h3>

1. Temperature
Temperature influences photosynthesis, respiration, growth, reproduction, and survival.

2. Precipitation
The amount and seasonal distribution of rainfall strongly influence vegetation types.

3. Latitude
Latitude affects solar radiation and temperature. Tropical, temperate, and polar regions differ in climate.

4. Altitude
Temperature generally decreases with increasing elevation. This creates different vegetation zones on mountains.

5. Soil
Soil depth, texture, fertility, drainage, and pH influence plant communities.

6. Topography
Slope, aspect, and elevation affect sunlight, water availability, and temperature.

7. Disturbance
Fire, grazing, floods, droughts, storms, and human activities influence biome structure.

<h2>8.2 Major Terrestrial Biomes</h2>

Terrestrial biomes are large ecological regions found on land.

<h3>1. Tropical Rainforest</h3>

Definition:
Tropical rainforests are warm, humid forest biomes characterized by high annual rainfall, dense vegetation, and exceptionally high biodiversity.

Climate:
- High temperatures throughout the year.
- High annual precipitation.
- High humidity.
- Little seasonal temperature variation.

Vegetation:
- Tall evergreen trees.
- Multiple vegetation layers.
- Lianas and climbing plants.
- Epiphytes such as orchids and ferns.
- Broad leaves in many tree species.

Animal life:
- Primates.
- Birds.
- Insects.
- Amphibians.
- Reptiles.
- Mammals.

Ecological importance:
- Stores large quantities of carbon.
- Regulates local and regional water cycles.
- Provides habitats for many species.
- Supports nutrient cycling.
- Contributes to climate regulation.

Threats:
- Deforestation.
- Agricultural expansion.
- Logging.
- Mining.
- Habitat fragmentation.
- Climate change.

<h3>2. Tropical Savanna</h3>

Definition:
A tropical savanna is a tropical grassland biome characterized by continuous or discontinuous grass cover with scattered trees and shrubs.

Climate:
- Warm throughout the year.
- Distinct wet and dry seasons.
- Rainfall is seasonal.
- Drought may occur during the dry season.

Vegetation:
- Grasses dominate.
- Scattered drought-resistant trees.
- Deep-rooted plants.
- Fire-tolerant vegetation in many regions.

Animal life:
- Grazing mammals.
- Predators.
- Birds.
- Reptiles.
- Insects.

Ecological processes:
- Fire influences vegetation structure.
- Grazing affects plant composition.
- Seasonal rainfall controls productivity.
- Nutrient cycling is influenced by decomposition and animal activity.

Threats:
- Overgrazing.
- Agricultural expansion.
- Frequent uncontrolled fires.
- Invasive species.
- Habitat fragmentation.

<h3>3. Temperate Grassland</h3>

Definition:
Temperate grasslands are open ecosystems dominated by grasses and herbs, generally occurring in regions with seasonal temperature variation and moderate precipitation.

Examples include:
- Prairies in North America.
- Steppes in Eurasia.
- Pampas in South America.

Climate:
- Warm or hot summers.
- Cold winters.
- Moderate and seasonal rainfall.
- Periodic drought.

Vegetation:
- Perennial grasses.
- Herbs.
- Few trees because of climatic and disturbance conditions.

Ecological importance:
- Supports grazing animals.
- Stores substantial soil organic carbon.
- Maintains soil structure.
- Provides agricultural land.

Threats:
- Conversion into cropland.
- Overgrazing.
- Soil erosion.
- Invasive plants.
- Urban development.

<h3>4. Desert Biome</h3>

Definition:
A desert is a biome characterized by very low and irregular precipitation, resulting in limited water availability and specialized organisms.

Types of deserts:

A. Hot deserts
- Very high daytime temperatures in many areas.
- Low rainfall.
- Large daily temperature variations.

B. Cold deserts
- Cold winters.
- Low precipitation.
- Water may be available mainly as snow.

Vegetation:
- Succulents.
- Thorny shrubs.
- Drought-resistant grasses.
- Plants with reduced leaves or protective coverings.

Animal adaptations:
- Nocturnal activity.
- Burrowing.
- Water conservation.
- Efficient kidney function in many desert animals.
- Behavioural avoidance of extreme heat.

Plant adaptations:
- Deep or widespread root systems.
- Water storage tissues.
- Reduced leaf surface area.
- Thick waxy cuticles.
- Dormancy during unfavorable periods.

Threats:
- Desertification.
- Unsustainable water extraction.
- Overgrazing.
- Mining.
- Climate change.

<h3>5. Temperate Deciduous Forest</h3>

Definition:
A temperate deciduous forest is a forest biome dominated by trees that shed their leaves seasonally, usually in response to unfavorable climatic conditions.

Climate:
- Four distinct seasons in many regions.
- Moderate to high precipitation.
- Warm summers and cold winters.

Vegetation:
- Oak.
- Maple.
- Beech.
- Other broad-leaved deciduous trees.

Animal life:
- Deer.
- Foxes.
- Bears.
- Birds.
- Insects.
- Small mammals.

Importance:
- Stores carbon.
- Protects soil.
- Regulates water flow.
- Provides wildlife habitat.

Threats:
- Logging.
- Agricultural conversion.
- Urbanization.
- Fragmentation.
- Invasive species.

<h3>6. Temperate Rainforest</h3>

Definition:
Temperate rainforests are forests found in temperate regions with high precipitation and relatively mild conditions.

Characteristics:
- High moisture availability.
- Dense forest vegetation.
- Large trees.
- Mosses, ferns, and epiphytes.
- High biomass in many locations.

<h3>7. Boreal Forest (Taiga)</h3>

Definition:
The boreal forest, also called taiga, is a cold northern biome dominated by coniferous trees.

Climate:
- Long, cold winters.
- Short growing seasons.
- Low to moderate precipitation, much of it as snow.

Vegetation:
- Pine.
- Spruce.
- Fir.
- Other conifers.

Adaptations:
- Needle-like leaves reduce water loss.
- Cone-shaped crowns help shed snow.
- Evergreen foliage allows photosynthesis when conditions become suitable.

Threats:
- Logging.
- Wildfires.
- Mining.
- Climate warming.
- Insect outbreaks.

<h3>8. Tundra</h3>

Definition:
Tundra is a cold biome characterized by low-growing vegetation, a short growing season, and often permanently frozen subsoil called permafrost.

Types:
- Arctic tundra.
- Alpine tundra.

Climate:
- Very low temperatures.
- Short summers.
- Long winters.
- Low precipitation.

Vegetation:
- Mosses.
- Lichens.
- Sedges.
- Dwarf shrubs.
- Small grasses.

Adaptations:
- Low growth forms reduce exposure to strong winds.
- Shallow roots avoid permanently frozen ground.
- Rapid reproduction during the short growing season.

Threats:
- Climate warming.
- Permafrost thaw.
- Industrial development.
- Habitat disturbance.

<h2>8.3 Comparison of Major Terrestrial Biomes</h2>

| Biome | Climate | Dominant Vegetation | Key Feature |
|---|---|---|---|
| Tropical rainforest | Warm and wet | Evergreen trees | Very high biodiversity |
| Savanna | Warm, seasonal rainfall | Grasses and scattered trees | Fire and grazing |
| Temperate grassland | Seasonal, moderate rainfall | Grasses | Fertile soils in many regions |
| Desert | Very dry | Xerophytes | Water scarcity |
| Temperate deciduous forest | Seasonal | Broad-leaved trees | Seasonal leaf fall |
| Temperate rainforest | Mild and wet | Large trees | High moisture |
| Taiga | Cold | Coniferous trees | Long winters |
| Tundra | Very cold | Mosses, lichens, dwarf shrubs | Permafrost in many regions |

<h2>8.4 Aquatic Biomes</h2>

<h3>Definition</h3>
Aquatic biomes are large ecological regions dominated by water environments. Their organisms are influenced by salinity, depth, light, temperature, water movement, and dissolved oxygen.

The two major categories are:
1. Freshwater biomes.
2. Marine biomes.

<h3>1. Freshwater Biomes</h3>

Freshwater ecosystems generally have low concentrations of dissolved salts.

A. Lakes and Ponds (Lentic Ecosystems)

Lentic ecosystems contain standing or slowly moving water.

Characteristics:
- Water movement is generally limited.
- Light penetration decreases with depth.
- Temperature and oxygen may vary with depth.
- They support plankton, aquatic plants, fish, and microorganisms.

B. Rivers and Streams (Lotic Ecosystems)

Lotic ecosystems contain flowing water.

Characteristics:
- Water moves in a particular direction.
- Flow rate affects organisms.
- Oxygen may be relatively high in rapidly flowing water.
- Organisms show adaptations to currents.

C. Wetlands

Wetlands are ecosystems where water covers the soil or is present near the surface for all or part of the year.

Examples:
- Marshes.
- Swamps.
- Peatlands.
- Floodplains.

Ecological importance:
- Water purification.
- Flood regulation.
- Groundwater recharge in some settings.
- Carbon storage.
- Wildlife habitat.
- Nutrient retention.

<h3>2. Marine Biomes</h3>

Marine ecosystems are saltwater ecosystems found in oceans and seas.

A. Oceans

Oceans are the largest aquatic ecosystems on Earth.

Characteristics:
- High salt concentration.
- Large variation in depth.
- Major influence on global climate.
- Support diverse marine organisms.

B. Coral Reefs

Coral reefs are highly diverse marine ecosystems built mainly by colonies of reef-building corals.

Characteristics:
- Usually occur in warm, clear, shallow tropical waters.
- Support many fish and invertebrates.
- Provide nursery and feeding habitats.

Threats:
- Ocean warming.
- Coral bleaching.
- Ocean acidification.
- Pollution.
- Destructive fishing.

C. Estuaries

An estuary is a coastal environment where freshwater from rivers mixes with seawater.

Characteristics:
- Variable salinity.
- High nutrient availability in many systems.
- Important nursery habitats.
- High biological productivity.

D. Mangrove Forests

Mangroves are salt-tolerant woody plants growing in tropical and subtropical coastal intertidal zones.

Importance:
- Protect shorelines.
- Trap sediments.
- Store carbon.
- Provide fish nursery habitats.
- Support coastal biodiversity.

<h3>Freshwater versus Marine Ecosystems</h3>

| Feature | Freshwater | Marine |
|---|---|---|
| Salinity | Low | Generally high |
| Examples | Rivers, lakes, ponds | Oceans, seas, reefs |
| Main environmental challenge | Flow, depth, oxygen, nutrients | Salinity, pressure, depth, currents |
| Organisms | Freshwater-adapted species | Saltwater-adapted species |

<h2>8.5 Ecological Zonation in Aquatic Ecosystems</h2>

1. Littoral zone: Shallow near-shore area where light can reach the bottom and rooted plants may grow.
2. Limnetic zone: Open, well-lit surface water away from the shore.
3. Profundal zone: Deeper water receiving little or no sunlight.
4. Benthic zone: The bottom region of an aquatic ecosystem, including its sediments.

In marine ecosystems:
- Intertidal zone: Area between high and low tide.
- Neritic zone: Shallow marine waters over the continental shelf.
- Oceanic zone: Open ocean beyond the continental shelf.
- Pelagic zone: Open water inhabited by swimming and drifting organisms.
- Benthic zone: Ocean floor.
- Abyssal zone: Deep ocean region characterized by very high pressure and darkness.

<h2>8.6 Introduction to Biodiversity</h2>

<h3>Definition</h3>
Biodiversity, or biological diversity, is the variety and variability of living organisms and the ecological complexes in which they occur.

It includes variation:
- Within species.
- Between species.
- Among ecosystems.

<h3>Three Main Levels of Biodiversity</h3>

1. Genetic Diversity

Genetic diversity is the variation in genes and inherited characteristics among individuals and populations of the same species.

Importance:
- Enables adaptation to environmental change.
- Increases resistance to diseases.
- Provides material for evolution.
- Supports crop and livestock improvement.

Example:
Different varieties of teff, maize, wheat, or coffee may contain different genetic characteristics.

2. Species Diversity

Species diversity refers to the variety of species in a particular area and their relative abundance.

It includes:
- Species richness.
- Species evenness.

Species richness is the number of different species in a given area.

Species evenness describes how evenly individuals are distributed among those species.

Example:
A forest with many species and relatively balanced populations may have high species diversity.

3. Ecosystem Diversity

Ecosystem diversity is the variety of habitats, ecological communities, and ecological processes within a region.

Examples:
- Forests.
- Grasslands.
- Wetlands.
- Rivers.
- Lakes.
- Deserts.
- Mountain ecosystems.

<h2>8.7 Species Richness and Species Evenness</h2>

Species richness measures the number of species in a community.

Species evenness measures how equally individuals are distributed among species.

Example:

Community A:
- Species 1: 25 individuals.
- Species 2: 25 individuals.
- Species 3: 25 individuals.
- Species 4: 25 individuals.

Community B:
- Species 1: 97 individuals.
- Species 2: 1 individual.
- Species 3: 1 individual.
- Species 4: 1 individual.

Both communities have four species, so their species richness is equal.

However, Community A has greater evenness.

<h3>Shannon Diversity Index</h3>

The Shannon diversity index combines species richness and evenness.

H' = -Σ(pi × ln pi)

Where:
- H' = Shannon diversity index.
- pi = proportion of individuals belonging to species i.
- ln = natural logarithm.
- Σ = sum across all species.

A larger H' often indicates greater diversity, but comparisons should consider sampling effort and ecological context.

<h3>Worked Example</h3>

Suppose a community contains:
- Species A = 50 individuals.
- Species B = 30 individuals.
- Species C = 20 individuals.

Total individuals = 100.

Proportions:
- A = 50/100 = 0.5.
- B = 30/100 = 0.3.
- C = 20/100 = 0.2.

H' = -[(0.5 ln 0.5) + (0.3 ln 0.3) + (0.2 ln 0.2)]

H' ≈ 1.03.

<h2>8.8 Biodiversity Patterns and Distribution</h2>

<h3>Latitudinal Diversity Gradient</h3>
The latitudinal diversity gradient is the general pattern in which species richness tends to be greater in tropical regions and lower toward the poles.

Possible explanations:
- Greater solar energy in the tropics.
- Relatively stable climates over long periods.
- High habitat complexity.
- Greater opportunities for speciation.
- Long evolutionary history in some tropical regions.

This is a broad ecological pattern, not a rule without exceptions.

<h3>Endemism</h3>
Endemism occurs when a species is naturally restricted to a particular geographical region.

An endemic species may be especially vulnerable because its entire natural distribution is limited.

<h3>Endangered Species</h3>
An endangered species faces a very high risk of extinction in the wild.

Conservation status is assessed using evidence such as population decline, geographic range, and population size.

<h2>8.9 Biodiversity Hotspots</h2>

A biodiversity hotspot is a region with exceptionally high concentrations of endemic plant species that has experienced extensive habitat loss.

The widely used Conservation International criteria require:
- At least 1,500 endemic vascular plant species.
- Loss of at least 70% of original natural vegetation.

<h3>Why Hotspots Matter</h3>
- They contain unique species.
- They face severe habitat threats.
- Conservation action can protect many endemic organisms.
- They often provide important ecosystem services.

<h3>Eastern Afromontane Biodiversity Hotspot</h3>
The Eastern Afromontane region includes mountain ecosystems in eastern Africa.

Its ecological importance includes:
- High levels of endemism.
- Diverse forest habitats.
- Important watersheds.
- Unique highland species.

<h3>Horn of Africa Hotspot</h3>
The Horn of Africa includes arid and semi-arid ecosystems with distinctive plants and animals.

It contains species adapted to dry climates and faces pressures from habitat degradation and land-use change.

<h2>8.10 Importance of Biodiversity</h2>

1. Ecological stability: Diverse communities may maintain ecosystem functions under environmental changes.
2. Food security: Biodiversity provides crops, livestock genetic resources, fish, and wild foods.
3. Medicine: Many organisms contain compounds useful in medicine.
4. Pollination: Insects, birds, and other animals pollinate plants.
5. Soil formation: Organisms contribute to decomposition and soil development.
6. Water purification: Wetlands and microorganisms help remove or transform pollutants.
7. Climate regulation: Forests, soils, and oceans store carbon.
8. Cultural value: Biodiversity supports cultural traditions and recreation.
9. Economic value: It supports agriculture, forestry, fisheries, and tourism.
10. Scientific value: Organisms provide opportunities for research and discovery.

<h2>8.11 Major Threats to Biodiversity</h2>

1. Habitat Loss

Habitat loss occurs when natural habitats are destroyed or converted into other land uses.

Examples:
- Deforestation.
- Agricultural expansion.
- Urbanization.
- Road construction.
- Mining.

2. Habitat Fragmentation

Fragmentation divides large continuous habitats into smaller isolated patches.

Consequences:
- Reduced movement of organisms.
- Restricted gene flow.
- Increased edge effects.
- Greater vulnerability to local extinction.

3. Overexploitation

Overexploitation occurs when organisms are harvested faster than populations can recover.

Examples:
- Overfishing.
- Illegal hunting.
- Unsustainable logging.
- Excessive collection of wild plants.

4. Invasive Alien Species

An invasive alien species is a non-native species that establishes and spreads, causing or likely causing ecological, economic, or social harm.

Possible effects:
- Competition with native species.
- Predation on native organisms.
- Disease transmission.
- Changes in ecosystem processes.

5. Pollution

Pollution may occur through:
- Pesticides.
- Industrial chemicals.
- Plastics.
- Sewage.
- Fertilizer runoff.
- Oil spills.

6. Climate Change

Climate change can alter:
- Species distribution.
- Seasonal activities.
- Migration patterns.
- Habitat suitability.
- Reproductive timing.
- Extinction risk.

7. Diseases

Emerging diseases can cause serious population declines, especially in species already stressed by habitat loss or climate change.

<h2>8.12 Biodiversity Conservation</h2>

<h3>Definition</h3>
Biodiversity conservation is the protection, sustainable management, and restoration of genetic diversity, species, and ecosystems.

<h3>Two Main Conservation Approaches</h3>

1. In-situ Conservation

In-situ conservation protects organisms in their natural habitats.

Examples:
- National parks.
- Wildlife reserves.
- Biosphere reserves.
- Community conservation areas.
- Protected forests.

Advantages:
- Maintains natural ecological interactions.
- Protects entire habitats.
- Allows natural evolution and adaptation.
- Can conserve many species together.

Limitations:
- Requires effective management.
- May face illegal exploitation.
- Can be affected by surrounding land-use pressures.

2. Ex-situ Conservation

Ex-situ conservation protects organisms outside their natural habitats.

Examples:
- Zoos.
- Botanical gardens.
- Seed banks.
- Gene banks.
- Tissue culture collections.
- Captive breeding programs.

Advantages:
- Provides protection from immediate threats.
- Supports research and education.
- Preserves genetic material.
- May support reintroduction programs.

Limitations:
- Can be expensive.
- May preserve only a limited part of genetic diversity.
- Does not fully conserve natural ecosystem interactions.

<h3>In-situ versus Ex-situ Conservation</h3>

| Feature | In-situ | Ex-situ |
|---|---|---|
| Location | Natural habitat | Outside natural habitat |
| Main target | Ecosystems and populations | Individual species or genetic material |
| Examples | National parks, reserves | Zoos, seed banks |
| Advantage | Maintains ecological interactions | Protects threatened material under controlled conditions |
| Limitation | Requires habitat protection | Limited representation of natural ecosystems |

<h2>8.13 Protected Areas and Conservation Strategies</h2>

Important strategies include:

1. Establishing and managing protected areas.
2. Restoring degraded habitats.
3. Establishing ecological corridors.
4. Preventing illegal hunting and wildlife trade.
5. Controlling invasive alien species.
6. Promoting sustainable agriculture and forestry.
7. Conserving genetic resources.
8. Supporting community participation.
9. Strengthening environmental education.
10. Monitoring species and ecosystems.

<h3>Ecological Corridors</h3>
An ecological corridor is a strip or network of habitat that connects separated habitat patches and allows organisms to move between them.

Importance:
- Supports migration and dispersal.
- Maintains gene flow.
- Reduces isolation.
- Helps species respond to climate change.

<h2>8.14 Ethiopian Biomes and Biodiversity</h2>

Ethiopia has diverse ecosystems because of differences in altitude, rainfall, temperature, and topography.

<h3>Major Ethiopian Ecosystem Types</h3>

1. Afroalpine and Sub-Afroalpine Ecosystems

These occur in high mountain environments.

Characteristics:
- Low temperatures.
- Specialized high-altitude plants.
- Short growing seasons.
- Unique endemic species.

Examples of associated wildlife include the Ethiopian wolf and Walia ibex, which are endemic to Ethiopia.

2. Montane Forests

These forests occur in highland and mountain regions.

Importance:
- Watershed protection.
- Carbon storage.
- Habitat for endemic species.
- Soil protection.

The Afromontane forest system is particularly important for biodiversity.

3. Dry Afromontane Forests

These are highland forest ecosystems adapted to seasonal moisture conditions.

They may contain tree species such as Juniperus procera and other characteristic highland vegetation.

4. Moist Evergreen Forests

These occur in areas with relatively high rainfall and support diverse plants and animals.

The southwestern Ethiopian highlands are especially important for forest biodiversity and wild Coffea arabica genetic resources.

5. Acacia-Commiphora Woodland

These dry woodland ecosystems occur mainly in lowland and semi-arid areas.

Characteristics:
- Drought-adapted trees and shrubs.
- Seasonal grasses.
- High temperature.
- Adaptation to limited water availability.

6. Grassland Ecosystems

Grasslands support livestock grazing, wildlife, and diverse herbaceous plants.

Their condition is influenced by grazing pressure, fire, rainfall, and land management.

7. Wetlands and Aquatic Ecosystems

Ethiopia contains lakes, rivers, marshes, and other wetlands.

Importance:
- Water storage.
- Fisheries.
- Bird habitats.
- Flood regulation.
- Nutrient retention.

<h3>Examples of Ethiopian Endemic Wildlife</h3>

- Ethiopian wolf (Canis simensis).
- Walia ibex (Capra walie).
- Gelada (Theropithecus gelada).
- Mountain nyala (Tragelaphus buxtoni).
- Bale monkey (Chlorocebus djamdjamensis).

These species are associated with particular Ethiopian ecosystems and face different conservation challenges.

<h3>Examples of Ethiopian Endemic Plants</h3>

- Ensete ventricosum is an important cultivated and food-security species in Ethiopia, but it should not be described as endemic without careful taxonomic and distributional qualification.
- Some Ethiopian highland plant species have restricted distributions and require habitat protection.

<h3>Major Threats to Ethiopian Biodiversity</h3>

1. Deforestation.
2. Agricultural expansion.
3. Overgrazing.
4. Habitat fragmentation.
5. Soil erosion.
6. Illegal hunting.
7. Invasive alien species.
8. Climate change.
9. Wetland degradation.
10. Unsustainable natural resource use.

<h3>Conservation Actions in Ethiopia</h3>

1. Protected-area management.
2. Forest conservation and restoration.
3. Community-based natural resource management.
4. Sustainable livestock management.
5. Watershed management.
6. Soil and water conservation.
7. Control of invasive alien species.
8. Conservation education.
9. Research and biodiversity monitoring.
10. Sustainable use of natural resources.

<h2>8.15 Ecosystem Services of Biomes and Biodiversity</h2>

Ecosystem services are the benefits people obtain from ecosystems.

Four broad categories are commonly recognized:

1. Provisioning Services
Products obtained from ecosystems.
Examples:
- Food.
- Freshwater.
- Timber.
- Fuelwood.
- Medicinal resources.

2. Regulating Services
Benefits obtained from ecosystem regulation.
Examples:
- Climate regulation.
- Flood regulation.
- Pollination.
- Water purification.
- Disease regulation.

3. Cultural Services
Non-material benefits.
Examples:
- Recreation.
- Spiritual values.
- Education.
- Aesthetic value.
- Cultural identity.

4. Supporting Services
Ecological processes that support other ecosystem services.
Examples:
- Nutrient cycling.
- Soil formation.
- Primary production.
- Habitat provision.

<h2>8.16 Common Misconceptions</h2>

1. Misconception: A biome and an ecosystem are exactly the same.
Correction: A biome is a broad regional ecological unit, while an ecosystem is a functional system of organisms interacting with their environment.

2. Misconception: All deserts are extremely hot.
Correction: Cold deserts also exist.

3. Misconception: Grasslands contain no trees.
Correction: Some grasslands contain scattered trees and shrubs.

4. Misconception: Biodiversity means only the number of animal species.
Correction: Biodiversity includes genetic, species, and ecosystem diversity.

5. Misconception: High species richness always means high evenness.
Correction: A community can have many species but be dominated by one species.

6. Misconception: Conservation only means protecting animals in zoos.
Correction: Conservation includes habitat protection, restoration, sustainable management, and genetic-resource preservation.

7. Misconception: All non-native species are invasive.
Correction: A non-native species is not necessarily invasive; harm and spread are important considerations.

<h2>8.17 Chapter Summary</h2>

A biome is a large geographical region characterized by climate, dominant vegetation, and associated organisms.

Major terrestrial biomes include tropical rainforest, savanna, grassland, desert, temperate forest, taiga, and tundra.

Aquatic biomes include freshwater and marine ecosystems. Freshwater systems include lakes, rivers, and wetlands. Marine systems include oceans, coral reefs, estuaries, and mangroves.

Biodiversity is the variety of life at genetic, species, and ecosystem levels.

Species richness measures the number of species, while species evenness measures how evenly individuals are distributed.

Major threats to biodiversity include habitat loss, fragmentation, overexploitation, invasive species, pollution, climate change, and disease.

In-situ conservation protects organisms in their natural habitats, while ex-situ conservation protects them outside their natural habitats.

Ethiopia contains diverse highland, lowland, forest, grassland, wetland, and aquatic ecosystems with important endemic species.

<h2>8.18 Multiple-Choice Questions (MCQs)</h2>

<p><b>1. A biome is best defined as:</b><br>
A. A single population<br>
B. A large ecological region characterized by climate and vegetation<br>
C. A single organism<br>
D. A laboratory culture<br>
<b>Answer: B.</b> Biomes are large regional ecological units.</p>

<p><b>2. The two major factors controlling terrestrial biome distribution are:</b><br>
A. Temperature and precipitation<br>
B. Animal size and color<br>
C. Wind direction only<br>
D. Soil organisms only<br>
<b>Answer: A.</b> Temperature and precipitation strongly influence vegetation and biome distribution.</p>

<p><b>3. Which biome generally has the highest terrestrial species richness?</b><br>
A. Tundra<br>
B. Tropical rainforest<br>
C. Hot desert<br>
D. Polar desert<br>
<b>Answer: B.</b> Tropical rainforests generally support exceptionally high terrestrial biodiversity.</p>

<p><b>4. Savannas are characterized by:</b><br>
A. Dense evergreen forests only<br>
B. Grasses with scattered trees and seasonal rainfall<br>
C. Permanent ice<br>
D. No vegetation<br>
<b>Answer: B.</b> Savannas are tropical grasslands with scattered trees or shrubs.</p>

<p><b>5. Which biome is dominated by coniferous trees?</b><br>
A. Taiga<br>
B. Tundra<br>
C. Desert<br>
D. Tropical grassland<br>
<b>Answer: A.</b> Boreal forests are dominated by conifers.</p>

<p><b>6. Permafrost is commonly associated with:</b><br>
A. Tundra<br>
B. Tropical rainforest<br>
C. Coral reef<br>
D. Savanna<br>
<b>Answer: A.</b> Tundra often contains permanently frozen subsoil.</p>

<p><b>7. Which plant adaptation is useful in deserts?</b><br>
A. Large thin leaves in all cases<br>
B. Water storage and reduced leaf area<br>
C. Permanent submergence<br>
D. Absence of roots<br>
<b>Answer: B.</b> These features can reduce water loss or improve water storage.</p>

<p><b>8. Which is an example of a freshwater ecosystem?</b><br>
A. Coral reef<br>
B. Ocean<br>
C. Lake<br>
D. Open sea<br>
<b>Answer: C.</b> Lakes are freshwater lentic ecosystems.</p>

<p><b>9. Rivers and streams are called:</b><br>
A. Lotic ecosystems<br>
B. Lentic ecosystems<br>
C. Terrestrial ecosystems<br>
D. Desert ecosystems<br>
<b>Answer: A.</b> Lotic ecosystems contain flowing water.</p>

<p><b>10. Which ecosystem occurs where freshwater mixes with seawater?</b><br>
A. Estuary<br>
B. Tundra<br>
C. Taiga<br>
D. Desert<br>
<b>Answer: A.</b> Estuaries have variable salinity.</p>

<p><b>11. Mangroves are especially adapted to:</b><br>
A. Coastal intertidal environments<br>
B. Permanent snowfields<br>
C. Dry alpine peaks only<br>
D. Deep desert sand<br>
<b>Answer: A.</b> Mangroves tolerate saline coastal conditions.</p>

<p><b>12. Biodiversity includes:</b><br>
A. Genetic diversity only<br>
B. Species diversity only<br>
C. Ecosystem diversity only<br>
D. Genetic, species, and ecosystem diversity<br>
<b>Answer: D.</b> These are the three main levels of biodiversity.</p>

<p><b>13. Genetic diversity refers to variation:</b><br>
A. Within and among populations of a species<br>
B. Only among continents<br>
C. Only in climate<br>
D. Only among ecosystems<br>
<b>Answer: A.</b> Genetic diversity is variation in inherited genetic material.</p>

<p><b>14. Species richness measures:</b><br>
A. Number of species<br>
B. Number of habitats only<br>
C. Average rainfall<br>
D. Soil pH<br>
<b>Answer: A.</b> Species richness is a count of species in an area.</p>

<p><b>15. Species evenness measures:</b><br>
A. How equally individuals are distributed among species<br>
B. The size of the ecosystem<br>
C. Annual rainfall<br>
D. The age of a forest<br>
<b>Answer: A.</b> Evenness describes the relative abundance distribution.</p>

<p><b>16. The Shannon index measures:</b><br>
A. Species diversity<br>
B. Rainfall intensity<br>
C. Soil depth<br>
D. Temperature only<br>
<b>Answer: A.</b> It combines species richness and relative abundance.</p>

<p><b>17. A biodiversity hotspot must have high plant endemism and:</b><br>
A. Extensive loss of original habitat<br>
B. No human population<br>
C. Only freshwater habitats<br>
D. No threatened species<br>
<b>Answer: A.</b> Hotspot criteria include endemic vascular plants and severe habitat loss.</p>

<p><b>18. An endemic species is one that:</b><br>
A. Occurs naturally only in a particular geographical region<br>
B. Occurs everywhere<br>
C. Is always domesticated<br>
D. Lives only in zoos<br>
<b>Answer: A.</b> Endemism means natural restriction to a defined region.</p>

<p><b>19. Which is a major threat to biodiversity?</b><br>
A. Habitat destruction<br>
B. Habitat restoration<br>
C. Wildlife protection<br>
D. Ecological monitoring<br>
<b>Answer: A.</b> Habitat loss is a major driver of biodiversity decline.</p>

<p><b>20. Habitat fragmentation causes:</b><br>
A. Isolation of habitat patches<br>
B. Automatic increase in gene flow<br>
C. Elimination of all edge effects<br>
D. Permanent climate stability<br>
<b>Answer: A.</b> Fragmentation divides continuous habitats into smaller patches.</p>

<p><b>21. An invasive alien species is:</b><br>
A. A non-native species that spreads and causes or is likely to cause harm<br>
B. Every native species<br>
C. Every rare species<br>
D. Every domesticated species<br>
<b>Answer: A.</b> Invasiveness involves establishment, spread, and harmful effects.</p>

<p><b>22. In-situ conservation means:</b><br>
A. Conservation in natural habitats<br>
B. Conservation only in laboratories<br>
C. Conservation only in zoos<br>
D. Conservation only in seed packets<br>
<b>Answer: A.</b> In-situ conservation protects species in their natural environments.</p>

<p><b>23. Which is an example of ex-situ conservation?</b><br>
A. National park<br>
B. Wildlife corridor<br>
C. Seed bank<br>
D. Natural forest reserve<br>
<b>Answer: C.</b> Seed banks preserve plant genetic resources outside natural habitats.</p>

<p><b>24. Ecological corridors help:</b><br>
A. Connect separated habitats<br>
B. Increase habitat isolation<br>
C. Prevent all natural migration<br>
D. Destroy genetic exchange<br>
<b>Answer: A.</b> Corridors facilitate movement and gene flow.</p>

<p><b>25. Which animal is endemic to Ethiopia?</b><br>
A. Ethiopian wolf<br>
B. African elephant<br>
C. Lion<br>
D. Hippopotamus<br>
<b>Answer: A.</b> The Ethiopian wolf is naturally restricted to Ethiopia.</p>

<p><b>26. The Ethiopian wolf is mainly associated with:</b><br>
A. Afroalpine and highland habitats<br>
B. Coral reefs<br>
C. Tropical oceans<br>
D. Mangrove swamps<br>
<b>Answer: A.</b> It is adapted to high-altitude grassland and heathland ecosystems.</p>

<p><b>27. Which ecosystem service includes pollination?</b><br>
A. Regulating service<br>
B. Cultural service only<br>
C. Geological service<br>
D. Industrial service<br>
<b>Answer: A.</b> Pollination is commonly classified as a regulating ecosystem service.</p>

<p><b>28. Which is a provisioning ecosystem service?</b><br>
A. Food production<br>
B. Climate regulation<br>
C. Flood regulation<br>
D. Aesthetic value<br>
<b>Answer: A.</b> Food is a material product obtained from ecosystems.</p>

<p><b>29. Which practice supports biodiversity conservation?</b><br>
A. Sustainable habitat restoration<br>
B. Illegal hunting<br>
C. Uncontrolled deforestation<br>
D. Wetland drainage<br>
<b>Answer: A.</b> Habitat restoration helps recover ecological functions and species habitat.</p>

<p><b>30. The best definition of ecosystem diversity is:</b><br>
A. Variety of ecosystems and ecological communities in a region<br>
B. Number of genes in one individual<br>
C. Number of animals in one herd<br>
D. Amount of rainfall in one month<br>
<b>Answer: A.</b> Ecosystem diversity describes variation among ecological systems.</p>

<h2>8.19 True or False Questions</h2>

1. A biome is a large ecological region. <b>True.</b>
2. Precipitation has no effect on biome distribution. <b>False.</b>
3. Tropical rainforests generally have high biodiversity. <b>True.</b>
4. All deserts are hot. <b>False.</b>
5. Savannas commonly contain grasses and scattered trees. <b>True.</b>
6. Taiga is dominated by coniferous trees. <b>True.</b>
7. Tundra commonly has a short growing season. <b>True.</b>
8. Rivers are lentic ecosystems. <b>False.</b> Rivers are lotic ecosystems.
9. Lakes are generally lentic ecosystems. <b>True.</b>
10. Estuaries contain only freshwater. <b>False.</b> Freshwater mixes with seawater.
11. Biodiversity includes genetic diversity. <b>True.</b>
12. Species richness and species evenness mean exactly the same thing. <b>False.</b>
13. Habitat fragmentation can reduce gene flow. <b>True.</b>
14. Every non-native species is invasive. <b>False.</b>
15. Seed banks are an example of ex-situ conservation. <b>True.</b>
16. National parks are generally an example of in-situ conservation. <b>True.</b>
17. Ecological corridors can help organisms move between habitat patches. <b>True.</b>
18. The Ethiopian wolf is endemic to Ethiopia. <b>True.</b>
19. Wetlands can help regulate floods. <b>True.</b>
20. Biodiversity has no economic or ecological value. <b>False.</b>

<h2>8.20 Numerical and Application Questions</h2>

<h3>Problem 1: Species Richness</h3>
A forest contains 12 species of birds, 8 species of mammals, and 15 species of insects. Assuming no species overlap between the groups, calculate total species richness.

Solution:
12 + 8 + 15 = 35 species.

Answer: 35 species.

<h3>Problem 2: Relative Abundance</h3>
A community has 40 individuals of species A, 30 of species B, and 30 of species C. Calculate the relative abundance of each species.

Total = 40 + 30 + 30 = 100.

Species A = 40/100 = 0.40 = 40%.

Species B = 30/100 = 0.30 = 30%.

Species C = 30/100 = 0.30 = 30%.

<h3>Problem 3: Shannon Diversity Index</h3>
Use the following community:
- A = 50 individuals.
- B = 30 individuals.
- C = 20 individuals.

Formula:
H' = -Σ(pi ln pi)

Proportions:
- A = 0.5
- B = 0.3
- C = 0.2

H' = -[(0.5 ln 0.5) + (0.3 ln 0.3) + (0.2 ln 0.2)]

H' ≈ 1.03.

<h3>Problem 4: Compare Two Communities</h3>
Community X has 4 species with equal abundance. Community Y has 4 species, but one species represents 97% of individuals.

Question: Which community has greater evenness?

Answer: Community X, because its individuals are distributed equally among species.

<h3>Problem 5: Hotspot Criteria</h3>
A region has 1,800 endemic vascular plant species and has lost 75% of its original natural vegetation.

Does it meet the commonly used biodiversity hotspot criteria?

Solution:
- Endemic vascular plant species: 1,800, which is greater than 1,500.
- Habitat loss: 75%, which is greater than 70%.

Answer: Yes, it meets both criteria.

<h2>8.21 Short-Answer Questions</h2>

1. Define a biome and give four examples.
2. Explain the main factors determining biome distribution.
3. Describe the characteristics of tropical rainforests.
4. Differentiate savanna and temperate grassland.
5. Explain two adaptations of desert plants.
6. Describe the main characteristics of tundra.
7. Differentiate lentic and lotic ecosystems.
8. What is an estuary?
9. Define biodiversity and explain its three levels.
10. Differentiate species richness and species evenness.
11. What is endemism?
12. State the main criteria used to identify a biodiversity hotspot.
13. Explain five major threats to biodiversity.
14. Differentiate in-situ and ex-situ conservation.
15. Explain the ecological importance of wetlands.
16. Describe three Ethiopian ecosystems.
17. Name four endemic Ethiopian mammals.
18. Explain how habitat fragmentation affects populations.
19. Describe the four categories of ecosystem services.
20. Suggest five practical measures to conserve biodiversity in Ethiopia.

<h2>8.22 Essay Questions</h2>

1. Discuss the major terrestrial biomes, their climatic characteristics, vegetation, and animal adaptations.
2. Compare freshwater and marine biomes and explain their ecological importance.
3. Explain the three levels of biodiversity with suitable examples.
4. Discuss the major threats to biodiversity and their ecological consequences.
5. Compare in-situ and ex-situ conservation, including their advantages and limitations.
6. Explain the importance of Ethiopian biodiversity and describe major conservation challenges.
7. Discuss ecosystem services and explain their contribution to human well-being.
8. Explain how climate change can influence biome distribution and species survival.

<h2>8.23 Exam-Focused Key Points</h2>

- Biome: Large geographical ecological region.
- Temperature and precipitation are major biome determinants.
- Tropical rainforest: Warm, wet, and highly diverse.
- Savanna: Grasses with scattered trees and seasonal rainfall.
- Desert: Very low and irregular precipitation.
- Taiga: Cold coniferous forest.
- Tundra: Cold biome with low vegetation and often permafrost.
- Lentic: Standing water.
- Lotic: Flowing water.
- Biodiversity: Genetic, species, and ecosystem diversity.
- Species richness: Number of species.
- Species evenness: Distribution of individuals among species.
- Endemic: Naturally restricted to a particular region.
- Hotspot: High endemism and severe habitat loss.
- In-situ: Conservation in natural habitats.
- Ex-situ: Conservation outside natural habitats.
- Habitat loss and fragmentation are major threats.
- Ethiopian wolf, Walia ibex, and gelada are examples of endemic Ethiopian mammals.

<h2>8.24 Important Key Terms</h2>

- Biome: Large ecological region characterized by climate and vegetation.
- Terrestrial biome: Land-based biome.
- Aquatic biome: Water-based biome.
- Savanna: Tropical grassland with scattered trees.
- Tundra: Cold biome with low-growing vegetation.
- Taiga: Boreal coniferous forest.
- Permafrost: Ground that remains frozen for at least two consecutive years.
- Lentic: Standing-water ecosystem.
- Lotic: Flowing-water ecosystem.
- Estuary: Coastal area where freshwater and seawater mix.
- Wetland: Ecosystem with water at or near the soil surface.
- Biodiversity: Variety of life.
- Genetic diversity: Variation in genes.
- Species richness: Number of species.
- Species evenness: Relative equality of species abundance.
- Endemism: Natural restriction of a species to a region.
- Biodiversity hotspot: Region with high endemic plant diversity and severe habitat loss.
- Habitat fragmentation: Division of continuous habitat into isolated patches.
- Invasive alien species: Non-native species that spreads and causes or is likely to cause harm.
- In-situ conservation: Conservation within natural habitats.
- Ex-situ conservation: Conservation outside natural habitats.
- Ecological corridor: Habitat connection between separated patches.
- Ecosystem services: Benefits people obtain from ecosystems.
`;

  const chapters = notesData.ecology.chapters || [];
  if (!chapters[7]) chapters[7] = { title: "", content: "" };

  chapters[7].title = "Chapter 8: Biomes and Biodiversity";
  chapters[7].content = content;
  notesData.ecology.chapters = chapters;

  console.log("Ecology Chapter 8 loaded successfully.");
})();
