const mongoose = require("mongoose");
const path = require("path");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const Pest = require("../models/Pest");

const MONGO_URI = process.env.MONGODB_URI;

const pests = [
  /* =====================================================
     TOMATO PESTS
  ===================================================== */
  {
    crop: "Tomato",
    pestName: "Tomato Fruit Borer",
    localName: "टमाटर फल छेदक (इल्ली)",
    scientificName: "Helicoverpa armigera",
    description: "A destructive polyphagous pest. The moth lays single yellowish eggs on leaves and buds. Larvae bore circular holes into fruits with their head inside while body remains outside, leading to rotting and severe yield drops.",
    identificationSymptoms: [
      "Green, yellow or brown caterpillars with lateral stripes seen on foliage and fruits.",
      "Round circular entry holes in tomato fruits with chewed margins.",
      "Frass (caterpillar droppings) visible near the fruit calyx or feeding entry hole.",
      "Bored buds and damaged young flowers."
    ],
    damageSymptoms: [
      "Hollow, rotted fruits unusable for market.",
      "Early fruit drop and secondary bacterial/fungal rot around bore holes.",
      "Yield losses exceeding 35-50% in untreated fields."
    ],
    severity: "critical",
    favorableConditions: [
      "Warm temperatures between 24°C and 32°C.",
      "Cloudy humid weather during flowering and fruit setting.",
      "Continuous cropping of solanaceous vegetables."
    ],
    organicControl: [
      "Install Helicoverpa pheromone traps @ 5-8 traps/acre for monitoring and mass trapping.",
      "Spray Neem Oil 1500 ppm @ 3-5 ml/L water or Neem Seed Kernel Extract (NSKE) 5% at early egg hatch.",
      "Release Trichogramma pretiosum parasitoid cards @ 40,000 to 50,000 eggs/acre at 7-day intervals.",
      "Spray Bacillus thuringiensis (Bt) formulation @ 2 g/L during early evening hours.",
      "Spray HaNPV (Helicoverpa Nuclear Polyhedrosis Virus) @ 250 LE/acre with 0.1% jaggery."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre) — 3 days waiting period (PHI).",
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre) — 3 days PHI.",
      "Flubendiamide 39.35% SC @ 0.2 ml/L (40-50 ml/acre).",
      "Spinosad 45% SC @ 0.3 ml/L (60-75 ml/acre)."
    ],
    prevention: [
      "Plant African Marigold (Tagetes erecta) as a trap crop (1 row of marigold every 16 rows of tomato).",
      "Deep summer ploughing to expose pupae to predatory birds and intense sun.",
      "Collect and destroy all infested fruits regularly to break the breeding cycle.",
      "Avoid monoculture and rotate with non-host crops like cereals or legumes."
    ],
    ipmPractices: [
      "Scout fields twice weekly starting from bud formation.",
      "Set economic threshold level (ETL): 1 larva per meter row or 5% fruit damage.",
      "Apply bio-pesticides first; reserve synthetic diamides for ETL breach.",
      "Rotate chemical modes of action to prevent insecticide resistance."
    ],
    imageReference: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Tomato",
    pestName: "Whitefly",
    localName: "सफेद मक्खी",
    scientificName: "Bemisia tabaci",
    description: "Tiny sap-sucking insects that shelter on leaf undersides. Major vector for Tomato Leaf Curl Virus (ToLCV), which dwarfs plants and crumples leaves. Excretes sticky honeydew that fosters black sooty mould.",
    identificationSymptoms: [
      "Minute white-winged insects fluttering in swarms when plants are gently shaken.",
      "Pale, translucent scale-like nymphs adhering to leaf undersides.",
      "Sticky translucent honeydew secretion covering leaves and developing fruits."
    ],
    damageSymptoms: [
      "Upward cupping and curling of leaves with yellow chlorotic margins.",
      "Black sooty mould covering upper leaf surfaces, impeding photosynthesis.",
      "Transmission of Tomato Leaf Curl Virus causing severe stunting and bushy growth."
    ],
    severity: "high",
    favorableConditions: [
      "Dry, warm weather with temperatures 28°C-36°C.",
      "Absence of frequent rainfall.",
      "Over-fertilization with excess nitrogenous fertilizers."
    ],
    organicControl: [
      "Install Yellow Sticky Traps @ 15-20 traps/acre at crop canopy level.",
      "Foliar spray of Neem Oil (Azadirachtin 0.03% or 1500 ppm) @ 4 ml/L with soap solution.",
      "Spray Verticillium lecanii entomopathogenic fungus @ 5 g/L in high relative humidity.",
      "Erect 2 rows of maize or bajra border crop as physical wind barrier."
    ],
    chemicalControl: [
      "Diafenthiuron 50% WP @ 1.25 g/L water (250 g/acre).",
      "Spiromesifen 22.9% SC @ 1 ml/L (200 ml/acre).",
      "Pyriproxyfen 10% EC @ 1.5 ml/L for nymphal control.",
      "Acetamiprid 20% SP @ 0.3 g/L or Thiamethoxam 25% WG @ 0.4 g/L."
    ],
    prevention: [
      "Use nylon insect-proof net (40-50 mesh) in nursery seedbeds.",
      "Remove alternate solanaceous weed hosts (Parthenium, Datura) along farm borders.",
      "Avoid excessive nitrogenous fertilizer application which promotes lush growth.",
      "Grow ToLCV-tolerant tomato hybrids."
    ],
    ipmPractices: [
      "Monitor sticky traps weekly; act when trap count exceeds 5 whiteflies/trap/day.",
      "Conserve mirid bugs (Nesidiocoris tenuis) and ladybird beetles.",
      "Target sprays strictly towards the undersides of leaves."
    ],
    imageReference: "https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Tomato",
    pestName: "Serpentine Leaf Miner",
    localName: "पर्ण सुरंगक कीट (लीफ माइनर)",
    scientificName: "Liriomyza trifolii",
    description: "Small yellow-and-black fly whose larvae mine within leaf mesophyll tissue, creating characteristic serpentine white trails. Heavy infestation causes drying and premature leaf drop.",
    identificationSymptoms: [
      "White or silvery winding, serpentine tunnels visible on upper leaf surfaces.",
      "Minute feeding puncture spots (stippling) made by adult female flies.",
      "Pupa often hanging from leaf margins by silk-like thread."
    ],
    damageSymptoms: [
      "Extensive leaf mines resulting in reduced photosynthetic area.",
      "Leaves turn yellow, papery, dry up and drop prematurely.",
      "Exposed fruits suffer sunscald damage."
    ],
    severity: "medium",
    favorableConditions: [
      "Moderate temperatures 20°C-28°C with moderate humidity.",
      "Intensive vegetable cropping zones."
    ],
    organicControl: [
      "Collect and destroy heavily mined lower leaves during initial infestation.",
      "Spray Neem Seed Kernel Extract (NSKE 5%) or Azadirachtin 1% @ 2 ml/L.",
      "Conserve native parasitic wasps like Diglyphus isaea."
    ],
    chemicalControl: [
      "Abamectin 1.9% EC @ 0.5 ml/L water.",
      "Cyantraniliprole 10.26% OD @ 1.8 ml/L.",
      "Spinosad 45% SC @ 0.3 ml/L."
    ],
    prevention: [
      "Remove and bury mined leaves during early vegetative stages.",
      "Maintain weed-free field boundaries.",
      "Use yellow sticky sheets to capture adult flies."
    ],
    ipmPractices: [
      "Early scouting of lower leaves.",
      "Maintain natural parasitoid populations by avoiding broad-spectrum synthetic pyrethroids."
    ],
    imageReference: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Tomato",
    pestName: "Red Spider Mite",
    localName: "लाल मकड़ी (माइट)",
    scientificName: "Tetranychus urticae",
    description: "Microscopic reddish-brown eight-legged arachnids living in colonies on leaf undersides under fine silk webbing. They puncture plant cells and suck chlorophyll.",
    identificationSymptoms: [
      "Fine silky webbing visible on undersides of leaves and leaf axils.",
      "Tiny yellowish-white speckling or stippling on the upper surface of leaves.",
      "Leaves take on a bronze, dusty or burnt appearance."
    ],
    damageSymptoms: [
      "Leaves turn rusty-brown, curl downward, become brittle and drop.",
      "Stunted vine growth and premature cessation of flowering.",
      "Dwarfed, rough fruits with leathery skin."
    ],
    severity: "high",
    favorableConditions: [
      "Hot, dry and dusty weather conditions (temperature >30°C and RH <50%).",
      "Overuse of synthetic pyrethroid insecticides that kill predatory mites."
    ],
    organicControl: [
      "High-pressure water jet spraying on leaf undersides to disrupt webbing colonies.",
      "Spray Wettable Sulphur 80% WDG @ 3 g/L.",
      "Spray Neem Oil 3000 ppm @ 4 ml/L with mild surfactant.",
      "Encourage predatory mites like Phytoseiulus persimilis."
    ],
    chemicalControl: [
      "Spiromesifen 22.9% SC @ 1 ml/L (200 ml/acre).",
      "Fenazaquin 10% EC @ 2 ml/L (400 ml/acre).",
      "Propargite 57% EC @ 2 ml/L (400 ml/acre)."
    ],
    prevention: [
      "Maintain adequate soil moisture and field humidity during hot dry periods.",
      "Keep crop borders free from dusty tracks and weeds.",
      "Avoid indiscriminate use of broad-spectrum synthetic pyrethroids."
    ],
    ipmPractices: [
      "Monitor lower and middle leaves using a 10x hand lens.",
      "Treat hot spots early before mites blanket the canopy with webbing."
    ],
    imageReference: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     RICE / PADDY PESTS
  ===================================================== */
  {
    crop: "Rice",
    pestName: "Yellow Stem Borer",
    localName: "पीला तना छेदक",
    scientificName: "Scirpophaga incertulas",
    description: "The most destructive monophagous rice pest across Asia. Female moths lay egg masses covered with buff-coloured silky hair near leaf tips. The caterpillars bore into the central stem core.",
    identificationSymptoms: [
      "Yellowish moth with a distinct black spot on each forewing.",
      "Egg masses covered with brownish hairs on leaf tips.",
      "Presence of tiny bore holes plugged with brownish frass at the stem base."
    ],
    damageSymptoms: [
      "'Dead Heart' symptom during vegetative tillering stage (central leaf shoot wilts and pulls out easily).",
      "'White Earhead' or empty panicle symptom at heading stage (grainless, bleached erect panicles).",
      "Total failure of panicle grain filling."
    ],
    severity: "critical",
    favorableConditions: [
      "High humidity (80-95%) and warm temperatures (25-30°C).",
      "High application rates of nitrogen fertilizer.",
      "Staggered planting across adjoining fields."
    ],
    organicControl: [
      "Clip seedlings leaf tips before transplanting to discard egg masses.",
      "Install Yellow Stem Borer Pheromone traps @ 5-8 traps/acre.",
      "Release Trichogramma japonicum egg parasitoids @ 40,000/acre at weekly intervals.",
      "Erect bamboo bird perches @ 15-20 per acre for insectivorous birds."
    ],
    chemicalControl: [
      "Chlorantraniliprole 0.4% GR @ 4 kg/acre (broadcast in standing water).",
      "Cartap Hydrochloride 4% GR @ 7.5-10 kg/acre or 50% SP @ 2 g/L.",
      "Fipronil 5% SC @ 2 ml/L (400 ml/acre) or 0.3% GR @ 7.5 kg/acre.",
      "Flubendiamide 20% WG @ 0.25 g/L (50 g/acre)."
    ],
    prevention: [
      "Clip and burn seedling tips prior to transplanting.",
      "Synchronized community planting to avoid overlapping broods.",
      "Harvest crop close to ground level to eliminate overwintering diapausing larvae in stubble.",
      "Plow stubbles immediately after harvest."
    ],
    ipmPractices: [
      "Economic Threshold Level (ETL): 2 egg masses/sq.m or 5% dead hearts at tillering; 1 moth/sq.m or 1% white earhead at panicle initiation.",
      "Drain water temporarily before pesticide application if needed.",
      "Integrate biological control cards with pheromone monitoring."
    ],
    imageReference: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Rice",
    pestName: "Brown Planthopper",
    localName: "भूरा फुदका / भूरा माहू",
    scientificName: "Nilaparvata lugens",
    description: "High-density sap-sucking pest that congregated at the base of rice tillers just above standing water. Sucks sap rapidly, triggering severe dehydration known as 'Hopper Burn'.",
    identificationSymptoms: [
      "Crowds of small brown hopper nymphs and adults clustered on tiller bases.",
      "Insects hop vigorously when tiller clusters are separated by hand.",
      "White cottony honeydew deposits and exuviae on basal stems."
    ],
    damageSymptoms: [
      "Leaves turn yellow, then orange-brown, wilting from tip downward.",
      "'Hopper Burn': Circular patches of dry, burnt-looking lodging plants expanding rapidly like a wildfire.",
      "Total lodging and hollow, chaffy grains."
    ],
    severity: "critical",
    favorableConditions: [
      "Close planting and dense canopy without alleyways.",
      "Excessive nitrogenous fertilization.",
      "Continuous stagnation of standing water.",
      "Indiscriminate sprays of synthetic pyrethroids."
    ],
    organicControl: [
      "Practice Alternate Wetting and Drying (AWD) irrigation; drain field for 3-4 days.",
      "Provide 30 cm alleyways ('skip row') every 2.5 to 3 meters for aeration and sunlight.",
      "Conserve wolf spiders (Lycosa pseudoannulata) and mirid bugs (Cyrtorhinus lividipennis).",
      "Spray Metarhizium anisopliae or Beauveria bassiana @ 5 g/L."
    ],
    chemicalControl: [
      "Triflumuron + Pymetrozine 50% WG @ 120 g/acre.",
      "Dinotefuran 20% SG @ 80-100 g/acre (0.5 g/L).",
      "Pymetrozine 50% WDG @ 120 g/acre.",
      "Triflumezopyrim 10% SC @ 94 ml/acre."
    ],
    prevention: [
      "Form alleyway pathways (1 foot skip every 8 feet) during transplanting.",
      "Avoid heavy prophylactic insecticide sprays early in the season.",
      "Apply balanced NPK nutrients based on Soil Health Card.",
      "Grow BPH-resistant/tolerant paddy varieties (e.g., IR64, MTU1010)."
    ],
    ipmPractices: [
      "ETL: 5-10 hoppers per hill during vegetative stage; 15-20 hoppers per hill at heading.",
      "Direct spray strictly to the basal portion of hills, not on upper leaves.",
      "Maintain dry field conditions for 3-4 days upon detecting hopper build-up."
    ],
    imageReference: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Rice",
    pestName: "Rice Leaf Folder",
    localName: "पत्ती लपेटक कीट",
    scientificName: "Cnaphalocrocis medinalis",
    description: "The caterpillar folds the leaf longitudinally with silk threads and feeds on green chlorophyll inside the fold, creating bleached white streaks along leaf blades.",
    identificationSymptoms: [
      "Leaves folded lengthwise into cylindrical tubes tied with silk.",
      "Whitish translucent scraped patches inside the folded leaf blade.",
      "Greenish caterpillar excreta inside the folded leaf."
    ],
    damageSymptoms: [
      "Whitish, papery leaves visible across the field, resembling scorch marks.",
      "Reduced leaf photosynthesis and poor panicle emergence.",
      "Chaffy panicles under severe flag leaf destruction."
    ],
    severity: "medium",
    favorableConditions: [
      "Overcast, cloudy weather with intermittent rains.",
      "Shaded field margins under trees.",
      "Excessive nitrogen application."
    ],
    organicControl: [
      "Pass a rope or coir string briskly across the crop canopy to dislodge larvae into standing water.",
      "Release Trichogramma chilonis @ 40,000/acre.",
      "Spray NSKE 5% or Neem Oil 1500 ppm @ 3 ml/L.",
      "Erect bird perches across the paddy fields."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre).",
      "Flubendiamide 39.35% SC @ 0.2 ml/L (40 ml/acre).",
      "Cartap Hydrochloride 50% SP @ 2 g/L (400 g/acre)."
    ],
    prevention: [
      "Keep field bunds clean of grass weeds like Echinochloa.",
      "Avoid excessive top-dressing of urea.",
      "Maintain open canopy."
    ],
    ipmPractices: [
      "ETL: 1-2 freshly folded damaged leaves with live larva per hill.",
      "Time sprays during early larval instars before leaf folding becomes dense."
    ],
    imageReference: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Rice",
    pestName: "Gundhi Bug",
    localName: "गंधी बग (बदबूदार कीड़ा)",
    scientificName: "Leptocorisa acuta",
    description: "Slender greenish-brown bugs with long antennae emitting a pungent, foul odor. Nymphs and adults suck milk from developing rice grains during the milky dough stage.",
    identificationSymptoms: [
      "Pungent offensive odor perceptible in the paddy field during morning hours.",
      "Slender greenish bugs resting on ripening panicles.",
      "Brown feeding punctures on grain husks."
    ],
    damageSymptoms: [
      "Empty, unfilled chaffy grains or partially filled spotted black grains ('pecky rice').",
      "Substantial decline in milling recovery and grain weight."
    ],
    severity: "high",
    favorableConditions: [
      "Warm, humid mornings during the milky stage of paddy.",
      "Weedy bunds with alternate wild grasses."
    ],
    organicControl: [
      "Smear rotten crab, dried fish or frog bait in bamboo traps across field corners to attract and drown bugs.",
      "Light traps during evening hours.",
      "Dust Neem cake or spray NSKE 5%."
    ],
    chemicalControl: [
      "Malathion 5% DP or Chlorpyriphos 1.5% DP dust @ 10 kg/acre in early morning calm air.",
      "Lambda Cyhalothrin 5% EC @ 1 ml/L (200 ml/acre).",
      "Thiamethoxam 25% WG @ 0.4 g/L."
    ],
    prevention: [
      "Keep bunds weed-free to eliminate alternate hosts during pre-flowering.",
      "Synchronize planting so all fields flower simultaneously."
    ],
    ipmPractices: [
      "ETL: 1-2 bugs per hill or 5 bugs/sq.m.",
      "Apply treatments during early morning hours when bugs are less active."
    ],
    imageReference: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     WHEAT PESTS
  ===================================================== */
  {
    crop: "Wheat",
    pestName: "Wheat Aphid",
    localName: "गेहूँ का माहू (चेपा)",
    scientificName: "Rhopalosiphum padi / Sitobion avenae",
    description: "Small green or brownish pear-shaped sap-sucking insects colonizing leaves, stems, and emerging wheat ears during heading stage. Heavy sucking shrivels grains.",
    identificationSymptoms: [
      "Dense clusters of small green/black aphids covering the earheads and flag leaves.",
      "Sticky shining honeydew layer on wheat spikes.",
      "Cast skins (white specks) accumulating on the leaves below."
    ],
    damageSymptoms: [
      "Yellowing of flag leaves.",
      "Premature drying of earheads resulting in shrivelled, lightweight grains.",
      "Yield losses of 15% to 25% if unchecked at milking stage."
    ],
    severity: "medium",
    favorableConditions: [
      "Cloudy, cool weather with temperature 15-22°C and high relative humidity.",
      "Late-sown wheat crops with delayed vegetative growth."
    ],
    organicControl: [
      "Conserve natural predators: Coccinellid ladybird beetles, hoverfly maggots, and Chrysoperla.",
      "Spray 5% NSKE (Neem Seed Kernel Extract) or Neem Oil 1500 ppm @ 3 ml/L.",
      "Avoid excess nitrogen top-dressing in late season."
    ],
    chemicalControl: [
      "Thiamethoxam 25% WG @ 0.3-0.4 g/L (50 g/acre).",
      "Clothianidin 50% WDG @ 10-12 g/acre.",
      "Dimethoate 30% EC @ 1.5 ml/L (300 ml/acre)."
    ],
    prevention: [
      "Timely sowing of wheat before mid-November to escape peak aphid flight.",
      "Balanced application of potassic and phosphatic fertilizers.",
      "Monitor borders during late January to mid-February."
    ],
    ipmPractices: [
      "ETL: 10-15 aphids per earhead during flowering/dough stage.",
      "Do not spray if ladybird beetle population exceeds 1 predator per 15-20 aphids."
    ],
    imageReference: "https://images.unsplash.com/photo-1501430654243-c934cec2e1c0?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Wheat",
    pestName: "Termite",
    localName: "दीमक",
    scientificName: "Odontotermes obesus / Microtermes obesi",
    description: "Subterranean social insects that attack root systems and crown stems of wheat plants, especially in light sandy soils under rainfed or moisture-stressed conditions.",
    identificationSymptoms: [
      "Damaged plants turn dry, yellow, wilt and can be pulled out effortlessly.",
      "Roots and basal stem portions appear hollowed out and packed with soil/mud tubes.",
      "Active cream-colored worker termites visible inside the tap root hollows."
    ],
    damageSymptoms: [
      "Patches of drying plants in the field.",
      "Thin plant stand and total seedling mortality in rainfed tracts.",
      "Lodging and severed tillers during late stage."
    ],
    severity: "high",
    favorableConditions: [
      "Sandy, loamy soil with low organic matter.",
      "Moisture stress or delayed first irrigation.",
      "Un-decomposed farmyard manure incorporated into soil."
    ],
    organicControl: [
      "Ensure farmyard manure is completely composted and decomposed before spreading.",
      "Incorporate Neem cake @ 100 kg/acre during field preparation.",
      "Drench soil with Metarhizium anisopliae @ 2 kg/acre mixed with well-rotted FYM."
    ],
    chemicalControl: [
      "Seed treatment: Chlorpyriphos 20% EC @ 4 ml/kg seed OR Fipronil 5% SC @ 5 ml/kg seed.",
      "Standing crop remedy: Apply Fipronil 0.3% GR @ 8-10 kg/acre or Chlorpyriphos 20% EC @ 1.5 L/acre with irrigation water."
    ],
    prevention: [
      "Always treat wheat seed prior to sowing.",
      "Do not use fresh, raw cow dung in wheat fields.",
      "Ensure timely crown root initiation (CRI) irrigation at 21 days."
    ],
    ipmPractices: [
      "Focus on prophylactic seed treatment which is 10x more cost-effective than standing rescue.",
      "Locate and destroy termite queen mounds on field embankments."
    ],
    imageReference: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Wheat",
    pestName: "Armyworm",
    localName: "सैनिक कीट (आर्मीवर्म)",
    scientificName: "Mythimna separata",
    description: "Nocturnal caterpillars that march in large numbers across fields, hiding in leaf sheaths or soil cracks by day and devouring leaves and severing earheads by night.",
    identificationSymptoms: [
      "Ragged, chewed leaf margins with only central midrib remaining.",
      "Wheat earheads clipped off and scattered on the ground.",
      "Caterpillars hiding in soil cracks and tiller bases during daytime."
    ],
    damageSymptoms: [
      "Severe defoliation and ear cutting resulting in drastic grain losses within a few days.",
      "Defoliated stems stripped clean of photosynthetic leaf blades."
    ],
    severity: "high",
    favorableConditions: [
      "Heavy rains followed by sudden dry spells.",
      "Dense canopy with lodged crop patches."
    ],
    organicControl: [
      "Dig a trench (30 cm wide, 30 cm deep) around the infested patch with vertical edges to halt advancing march.",
      "Apply poisoned bran bait (10 kg rice bran + 1 kg jaggery + 100 g insecticide) in evening.",
      "Erect bird perches."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre).",
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre).",
      "Quinalphos 25% EC @ 2 ml/L (400 ml/acre) sprayed late afternoon."
    ],
    prevention: [
      "Clear weed grasses from bunds.",
      "Scout lodged patches of crop carefully."
    ],
    ipmPractices: [
      "Spray in late afternoon or early evening when caterpillars emerge from hiding.",
      "ETL: 4-5 larvae per meter row."
    ],
    imageReference: "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     COTTON PESTS
  ===================================================== */
  {
    crop: "Cotton",
    pestName: "Pink Bollworm",
    localName: "गुलाबी सुंडी",
    scientificName: "Pectinophora gossypiella",
    description: "The most perilous menace to Bt cotton in India. The caterpillar enters young green bolls within hours of hatching and seals the entrance hole. Larvae feed inside on cotton seeds and stain lint.",
    identificationSymptoms: [
      "Rosetted flower buds ('rosette flowers') where petals fail to open and are tied with silk.",
      "Developing green bolls show no external hole after initial entry.",
      "Pinkish caterpillar found inside dissected bolls feeding on developing seeds."
    ],
    damageSymptoms: [
      "Premature opening of bolls with stained, weak, discoloured lint.",
      "Crushed, hollowed cotton seeds with poor ginning out-turn.",
      "Economic devastation exceeding 40-70% in late-season pickings."
    ],
    severity: "critical",
    favorableConditions: [
      "Continuous extended cotton season (overlapping ratoon crops).",
      "Warm, humid mid-season weather (August-November).",
      "Unchecked storage of un-ginned cotton seed in village premises."
    ],
    organicControl: [
      "Install Pheromone Traps (Pectino-lure) @ 8-10 traps/acre for monitoring and mass male annihilation.",
      "Release Trichogrammatoidea bactrae parasitoids @ 40,000/acre at 7-day intervals.",
      "Spray Neem Oil 3000 ppm @ 3 ml/L at rosette flower appearance.",
      "Apply mating disruption PB-Rope dispensers at 40-45 days crop age."
    ],
    chemicalControl: [
      "Chlorpyriphos 20% EC @ 2.5 ml/L (500 ml/acre).",
      "Profenofos 50% EC @ 2 ml/L (400 ml/acre).",
      "Emamectin Benzoate 5% SG @ 0.5 g/L (100 g/acre).",
      "Spinetoram 11.7% SC @ 1 ml/L (200 ml/acre)."
    ],
    prevention: [
      "Terminate cotton crop by December-January; strictly avoid ratoon cotton.",
      "Deep summer ploughing to expose hibernating diapausing larvae.",
      "Plant non-Bt refuge border rows.",
      "Destroy cotton stalks immediately after final picking using chopper/shredder."
    ],
    ipmPractices: [
      "ETL: 8 moths/trap/night for 3 consecutive days OR 10% damaged green bolls with live larvae.",
      "Destructively sample 20 green bolls per acre weekly from 60 days onwards.",
      "Strict avoidance of early broad-spectrum pyrethroid sprays."
    ],
    imageReference: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Cotton",
    pestName: "American Bollworm",
    localName: "अमेरिकन सुंडी / बॉलवर्म",
    scientificName: "Helicoverpa armigera",
    description: "Caterpillar feeds on squares, flowers, and bolls. Unlike pink bollworm, it leaves its posterior body outside the hole while devouring boll interiors.",
    identificationSymptoms: [
      "Large caterpillars (green, brown, or blackish) with white lateral stripes.",
      "Big, circular entry holes in bolls with abundant granular frass at entrance.",
      "Flared squares (bracts spread open and drop prematurely)."
    ],
    damageSymptoms: [
      "Heavy shedding of squares and young bolls.",
      "Extensive hollowed bolls and damaged lint.",
      "Significant direct reduction in seed cotton yield."
    ],
    severity: "critical",
    favorableConditions: [
      "Warm humid days with cloudy skies.",
      "Abundant flowering and square formation stage.",
      "Excess vegetative growth caused by over-irrigation."
    ],
    organicControl: [
      "Install Helicoverpa pheromone traps @ 5-8 traps/acre.",
      "Spray HaNPV @ 250 LE/acre with 0.1% jaggery in late afternoon.",
      "Plant Marigold and Castor as trap crops along cotton borders.",
      "Spray Bt kurstaki formulation @ 2 g/L."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre).",
      "Flubendiamide 39.35% SC @ 0.2 ml/L (40-50 ml/acre).",
      "Indoxacarb 14.5% SC @ 1 ml/L (200 ml/acre)."
    ],
    prevention: [
      "Maintain trap crops (Castor on border; Marigold every 20 rows).",
      "Hand-pick early instar larvae from squares and terminals."
    ],
    ipmPractices: [
      "ETL: 1 larva/meter row or 5% flared squares.",
      "Rotate chemical families to avoid insecticide resistance."
    ],
    imageReference: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Cotton",
    pestName: "Cotton Jassid / Leafhopper",
    localName: "हरा फुदका (जैसिड)",
    scientificName: "Amrasca biguttula biguttula",
    description: "Small wedge-shaped pale green insects walking diagonally across leaf undersides. They inject toxic saliva while sucking sap, producing characteristic 'hopper burn'.",
    identificationSymptoms: [
      "Tiny pale green hoppers moving sideways rapidly when disturbed.",
      "Yellowing of leaf margins progressing inwards in a wedge shape.",
      "Leaf edges curl downward and develop a reddish-brown burnt rim."
    ],
    damageSymptoms: [
      "'Hopper Burn': Leaves become red or brick-brown, brittle, and shed.",
      "Severely retarded plant growth and square shedding."
    ],
    severity: "high",
    favorableConditions: [
      "Warm and humid conditions during vegetative growth.",
      "Excessive nitrogen application."
    ],
    organicControl: [
      "Install Yellow Sticky Traps @ 10-15 per acre.",
      "Spray 5% Neem Seed Kernel Extract (NSKE) or 1500 ppm Neem Oil @ 3-5 ml/L.",
      "Release Chrysoperla zastrowi sillemi predators @ 4,000 larvae/acre."
    ],
    chemicalControl: [
      "Flonicamid 50% WG @ 0.3 g/L (60-80 g/acre).",
      "Dinotefuran 20% SG @ 0.5 g/L (100 g/acre).",
      "Diafenthiuron 50% WP @ 1.2 g/L (250 g/acre)."
    ],
    prevention: [
      "Grow hairy/pubescent cotton varieties resistant to leafhopper piercing.",
      "Seed treatment with Imidacloprid 70% WS @ 5 g/kg seed."
    ],
    ipmPractices: [
      "ETL: 2 nymphs per leaf on upper, middle, and lower canopies.",
      "Avoid early blanket organophosphate sprays."
    ],
    imageReference: "https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     POTATO PESTS
  ===================================================== */
  {
    crop: "Potato",
    pestName: "Potato Tuber Moth",
    localName: "आलू कंद कीट",
    scientificName: "Phthorimaea operculella",
    description: "Serious field and country-store pest. Larvae mine leaves and stems in the field, then crawl through soil cracks to bore into tubers, packing tunnels with frass.",
    identificationSymptoms: [
      "Serpentine mines on leaves and wilting of terminal shoots.",
      "Tubers with black frass pellets protruding from eye buds.",
      "Tunnels winding throughout the internal tuber pulp."
    ],
    damageSymptoms: [
      "Rotting of stored potatoes caused by secondary fungal and bacterial rot.",
      "Significant storage losses exceeding 50% in non-refrigerated village stores."
    ],
    severity: "high",
    favorableConditions: [
      "Dry, hot post-monsoon or summer weather.",
      "Cracking soils that expose tubers to ovipositing moths."
    ],
    organicControl: [
      "Install PTM pheromone traps @ 5-8 traps/acre.",
      "Cover tubers with a 2-3 cm layer of dried Lantana camara or Eucalyptus leaves in country storage.",
      "Spray Bacillus thuringiensis (Bt) @ 2 g/L."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L.",
      "Quinalphos 25% EC @ 2 ml/L."
    ],
    prevention: [
      "Ensure proper earthing up to 10-15 cm height so tubers remain completely covered under soil.",
      "Prompt harvesting and immediate storage in clean, insect-proof conditions.",
      "Never leave harvested tubers exposed overnight in open field."
    ],
    ipmPractices: [
      "Combine regular earthing-up with sex pheromone monitoring.",
      "Treat seed tubers with approved dust before storage."
    ],
    imageReference: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Potato",
    pestName: "Cutworm",
    localName: "कटवर्म (जमीन काटने वाली इल्ली)",
    scientificName: "Agrotis ipsilon",
    description: "Stout greasy blackish-grey caterpillars hiding under soil clods during the day and severing young potato seedlings at ground level at night.",
    identificationSymptoms: [
      "Young plants cut off cleanly right at the soil surface.",
      "Greasy dark caterpillars curled into a C-shape when unearthed near severed plants.",
      "Cavities chewed into developing tubers near the ground line."
    ],
    damageSymptoms: [
      "Severe seedling loss leading to empty patchy rows in the field.",
      "Direct tuber quality degradation from surface chewing."
    ],
    severity: "high",
    favorableConditions: [
      "Low-lying areas prone to high moisture and cloddy seedbeds.",
      "Weedy fields before planting."
    ],
    organicControl: [
      "Hand-pick larvae around freshly severed plants early in the morning.",
      "Spread poisoned bran bait (10 kg bran + 1 kg jaggery + 100 g Chlorpyriphos) in late afternoon.",
      "Flood field before planting to expose larvae to birds."
    ],
    chemicalControl: [
      "Drench ridges with Chlorpyriphos 20% EC @ 3-4 ml/L water in evening.",
      "Soil application of Fipronil 0.3% GR @ 8 kg/acre at earthing-up."
    ],
    prevention: [
      "Deep summer ploughing to destroy pupae.",
      "Keep fields and bunds free of broadleaf weeds."
    ],
    ipmPractices: [
      "Target evening drenching at plant base.",
      "Scout newly emerged seedlings every morning."
    ],
    imageReference: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     MAIZE / CORN PESTS
  ===================================================== */
  {
    crop: "Maize",
    pestName: "Fall Armyworm",
    localName: "फॉल आर्मीवर्म (मक्का इल्ली)",
    scientificName: "Spodoptera frugiperda",
    description: "Invasive highly destructive moth pest. Caterpillars have an inverted white 'Y' mark on the dark head capsule and four square dark dots on the eighth abdominal segment. Devours central whorl leaves.",
    identificationSymptoms: [
      "Larvae inside whorl with distinctive inverted 'Y' on head capsule.",
      "Copious sawdust-like brownish frass packing the central leaf whorl.",
      "Characteristic 'window pane' feeding patches on young expanding leaves."
    ],
    damageSymptoms: [
      "Severely shredded, ragged leaves giving a gunshot appearance.",
      "Central whorl destroyed, leading to dead heart and barren plants.",
      "Bored cobs with direct kernel destruction."
    ],
    severity: "critical",
    favorableConditions: [
      "Warm tropical weather (25°C-35°C).",
      "Continuous maize cultivation without crop break.",
      "Staggered planting dates."
    ],
    organicControl: [
      "Place sand + wood ash (9:1 ratio) or neem cake powder directly into the central whorls.",
      "Install FAW pheromone traps @ 5-8 traps/acre.",
      "Release egg parasitoid Trichogramma pretiosum @ 50,000/acre.",
      "Spray Metarhizium rileyi or Beauveria bassiana @ 5 g/L."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.4 ml/L (80 ml/acre) directed into whorl.",
      "Spinetoram 11.7% SC @ 0.5 ml/L (100 ml/acre).",
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre).",
      "Thiamethoxam 12.6% + Lambda Cyhalothrin 9.5% ZC @ 0.5 ml/L."
    ],
    prevention: [
      "Seed treatment with Cyantraniliprole 19.8% + Thiamethoxam 19.8% FS @ 6 ml/kg seed.",
      "Synchronized community planting within 2-3 weeks.",
      "Intercrop with legumes like Cowpea or Pigeonpea.",
      "Clean cultivation and destruction of crop residues."
    ],
    ipmPractices: [
      "ETL: 5% damaged plants at seedling stage; 10% damaged plants at mid-whorl stage.",
      "Direct spray nozzles directly down into the leaf whorl ('funnel application')."
    ],
    imageReference: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Maize",
    pestName: "Maize Stem Borer",
    localName: "मक्का तना छेदक",
    scientificName: "Chilo partellus",
    description: "Caterpillars feed initially on tender whorl leaves, then bore downwards into the central stem, killing the growing point.",
    identificationSymptoms: [
      "Parallel pinholes across leaves when unfurled.",
      "Central leaf shoot dries up causing 'Dead Heart'.",
      "Entry holes in the stem with bore-dust protruding."
    ],
    damageSymptoms: [
      "Dead hearts in young 3-4 week old maize plants.",
      "Stem breakage and lodging before harvest.",
      "Poor cob development."
    ],
    severity: "high",
    favorableConditions: [
      "Moderate temperature (26-30°C) with low to moderate rainfall.",
      "Kharif season plantings."
    ],
    organicControl: [
      "Release Trichogramma chilonis @ 40,000/acre at weekly intervals.",
      "Apply whorl application of neem seed powder or sawdust.",
      "Erect bird perches @ 15/acre."
    ],
    chemicalControl: [
      "Carbofuran 3% CG @ 7 kg/acre or Fipronil 0.3% GR @ 7.5 kg/acre applied in leaf whorls.",
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L spray."
    ],
    prevention: [
      "Uproot and bury plants exhibiting dead heart symptoms.",
      "Chop and feed or compost crop stubbles after harvest.",
      "Sow maize early in the season."
    ],
    ipmPractices: [
      "ETL: 10% dead hearts.",
      "Whorl placement of granular insecticides or botanicals."
    ],
    imageReference: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     CHILLI PESTS
  ===================================================== */
  {
    crop: "Chilli",
    pestName: "Chilli Thrips",
    localName: "मिर्च का थ्रिप्स (मरोड़िया कीट)",
    scientificName: "Scirtothrips dorsalis",
    description: "Slender, minute fringed-winged insects rasping leaf tissues and sucking oozing cell sap. Infested leaves cup upward like a boat.",
    identificationSymptoms: [
      "Leaves curl upwards in a canoe or boat shape.",
      "Brownish necrotic streaks along the veins on the underside of leaves.",
      "Buds become brittle and drop."
    ],
    damageSymptoms: [
      "'Murda' / leaf curl complex: severe upward curling and stunted bushes.",
      "Flower drop and poor fruit setting.",
      "Scabbed, deformed, unmarketable chilli pods."
    ],
    severity: "critical",
    favorableConditions: [
      "Dry, warm weather with low relative humidity.",
      "Drought periods during vegetative and flowering stages."
    ],
    organicControl: [
      "Install Blue Sticky Traps @ 15-20 traps/acre (thrips are strongly attracted to blue).",
      "Spray Neem Oil 3000 ppm @ 4 ml/L.",
      "Spray Lecanicillium lecanii @ 5 g/L.",
      "Intercrop with Coriander or Marigold."
    ],
    chemicalControl: [
      "Spinetoram 11.7% SC @ 1 ml/L (200 ml/acre).",
      "Fipronil 5% SC @ 2 ml/L (400 ml/acre).",
      "Cyantraniliprole 10.26% OD @ 1.8 ml/L.",
      "Acetamiprid 20% SP @ 0.3 g/L."
    ],
    prevention: [
      "Raise barrier crops (2 rows of Maize or Sorghum) around chilli fields.",
      "Keep field borders clean of weeds.",
      "Avoid dry stress; maintain regular light irrigation."
    ],
    ipmPractices: [
      "ETL: 2 thrips per leaf.",
      "Alternate insecticide groups to prevent rapid resistance build-up."
    ],
    imageReference: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Chilli",
    pestName: "Yellow Mite",
    localName: "पीली मकड़ी (माइट)",
    scientificName: "Polyphagotarsonemus latus",
    description: "Microscopic mites infesting the underside of young leaves. Sucking causes leaves to curl downward like an inverted cup.",
    identificationSymptoms: [
      "Downward curling of leaves ('inverted boat' shape).",
      "Leaves become dark green, thick, brittle, and leathery.",
      "Elongation of petioles giving a 'rat-tail' appearance."
    ],
    damageSymptoms: [
      "Severe cessation of plant growth and stunted canopy.",
      "Heavy blossom drop.",
      "Small, distorted fruits with rough corky skin."
    ],
    severity: "high",
    favorableConditions: [
      "Warm and humid conditions (>75% RH).",
      "Overuse of synthetic pyrethroids."
    ],
    organicControl: [
      "Spray Wettable Sulphur 80% WDG @ 3 g/L.",
      "Spray Neem Oil 1500 ppm @ 4 ml/L.",
      "Spray soap solution on leaf undersides."
    ],
    chemicalControl: [
      "Spiromesifen 22.9% SC @ 1 ml/L (200 ml/acre).",
      "Diafenthiuron 50% WP @ 1.25 g/L (250 g/acre).",
      "Fenazaquin 10% EC @ 2 ml/L (400 ml/acre)."
    ],
    prevention: [
      "Differentiate symptoms: Thrips = upward curling; Mites = downward curling.",
      "Avoid unnecessary pyrethroid sprays that induce mite flare-up."
    ],
    ipmPractices: [
      "ETL: 2 mites per leaf on top leaves.",
      "Ensure spray reaches the underside of young terminal foliage."
    ],
    imageReference: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     BRINJAL PESTS
  ===================================================== */
  {
    crop: "Brinjal",
    pestName: "Brinjal Shoot and Fruit Borer",
    localName: "बैंगन तना एवं फल छेदक",
    scientificName: "Leucinodes orbonalis",
    description: "The most destructive key pest of brinjal. Caterpillars bore into tender growing shoots in early stages and later enter fruits, plugging holes with excreta.",
    identificationSymptoms: [
      "Drooping, wilting and drying of growing shoot tips.",
      "Circular entry holes on fruits with brownish frass pellets.",
      "Pinkish caterpillar inside fruits feeding on pulp and seeds."
    ],
    damageSymptoms: [
      "Wilted terminal shoots ('dead hearts' in shoots).",
      "Deformed, unmarketable and rotting fruits.",
      "Yield losses exceeding 60-70% in endemic areas."
    ],
    severity: "critical",
    favorableConditions: [
      "Warm, humid conditions throughout the year.",
      "Monoculture and continuous staggered planting of brinjal."
    ],
    organicControl: [
      "Regularly clip and destroy wilted shoots along with larvae twice a week.",
      "Install Lucin-lure pheromone traps @ 8-10 traps/acre.",
      "Release egg parasitoid Trichogramma chilonis @ 50,000/acre.",
      "Spray Bacillus thuringiensis @ 2 g/L or NSKE 5%."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.4 ml/L (80 ml/acre).",
      "Flubendiamide 39.35% SC @ 0.2 ml/L (40 ml/acre).",
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre).",
      "Spinosad 45% SC @ 0.3 ml/L."
    ],
    prevention: [
      "Collect and safely dispose of all bored shoots and fruits in deep pits.",
      "Avoid ratooning of old brinjal crops.",
      "Practice crop rotation with non-solanaceous crops."
    ],
    ipmPractices: [
      "Mechanical clipping twice weekly cuts down population by 40%.",
      "Maintain pheromone traps from 3 weeks after transplanting.",
      "Adhere strictly to pre-harvest intervals before picking fruits."
    ],
    imageReference: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Brinjal",
    pestName: "Hadda Beetle",
    localName: "हाडा बीटल (काँटेदार भृंग)",
    scientificName: "Epilachna vigintioctopunctata",
    description: "Yellowish-brown hemispherical beetles with 28 black spots. Both adults and spiny yellowish grubs scrape leaf chlorophyll in semicircular strips.",
    identificationSymptoms: [
      "Beetles with 14 or 28 black spots on reddish wing covers.",
      "Yellow spiny grubs crawling on leaf surfaces.",
      "Leaves skeletonized into a lace-like mesh with veins remaining intact."
    ],
    damageSymptoms: [
      "Skeletonized papery leaves drying up completely.",
      "Severe defoliation leading to stunted bushes and zero fruit yield."
    ],
    severity: "medium",
    favorableConditions: [
      "Warm and humid monsoon and post-monsoon weather.",
      "Presence of wild solanaceous weeds."
    ],
    organicControl: [
      "Hand-pick and crush slow-moving adult beetles and spiny grubs in small farm holdings.",
      "Spray Neem Seed Kernel Extract (NSKE) 5% or Neem Oil 1500 ppm @ 4 ml/L."
    ],
    chemicalControl: [
      "Quinalphos 25% EC @ 2 ml/L.",
      "Carbaryl 50% WP @ 2 g/L.",
      "Malathion 50% EC @ 2 ml/L."
    ],
    prevention: [
      "Collect and destroy egg masses laid in clusters on leaf undersides.",
      "Eradicate Datura and Solanum nigrum weeds around fields."
    ],
    ipmPractices: [
      "Manual collection during morning hours when beetles are sluggish.",
      "Spot spraying only on affected patches."
    ],
    imageReference: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     MUSTARD PESTS
  ===================================================== */
  {
    crop: "Mustard",
    pestName: "Mustard Aphid",
    localName: "सरसों का चेपा या माहू",
    scientificName: "Lipaphis erysimi",
    description: "The primary biotic yield-limiting factor for mustard and rapeseed. Millions of greenish-yellow aphids smother shoots, inflorescences, and pods, sucking sap relentlessly.",
    identificationSymptoms: [
      "Dense colonies of greenish plant lice covering terminal twigs, flowers, and pods.",
      "Copious sticky honeydew attracting soot mould, making plants black.",
      "Curled, twisted inflorescences covered in cast skins."
    ],
    damageSymptoms: [
      "Complete drying of flowers and failure of pod formation.",
      "Thin, shrivelled mustard seeds with drastically reduced oil content.",
      "Yield losses exceeding 50-80% under epidemic outbreaks."
    ],
    severity: "critical",
    favorableConditions: [
      "Cold, cloudy and overcast weather with high morning humidity (>80%) and temperatures between 10°C and 18°C.",
      "Late sown mustard crops (sown after October 25)."
    ],
    organicControl: [
      "Install Yellow Sticky Traps @ 15-20 traps/acre.",
      "Conserve Coccinella septempunctata (ladybird beetles); a single beetle eats 50 aphids/day.",
      "Spray 5% NSKE or Neem Oil 1500 ppm @ 3 ml/L at initial colony appearance.",
      "Spray solution of cow urine (10%) + neem extract."
    ],
    chemicalControl: [
      "Dimethoate 30% EC @ 1.5 ml/L (300 ml/acre).",
      "Oxydemeton Methyl 25% EC @ 1.5 ml/L.",
      "Thiamethoxam 25% WG @ 0.3 g/L (50 g/acre).",
      "Imidacloprid 17.8% SL @ 0.3 ml/L."
    ],
    prevention: [
      "Early sowing of mustard before 20th October allows crop to escape peak aphid flight.",
      "Grow aphid-tolerant varieties like Pusa Mustard 21, RH-749, or NRCHB 101.",
      "Avoid excessive nitrogenous top-dressing."
    ],
    ipmPractices: [
      "ETL: 20-25 aphids per 10 cm terminal shoot or 1.5 cm aphid colony on 10% of plants.",
      "Pluck and destroy early infested twigs at border rows.",
      "Spray during late afternoon hours to minimize toxicity to honeybee pollinators."
    ],
    imageReference: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     SOYBEAN PESTS
  ===================================================== */
  {
    crop: "Soybean",
    pestName: "Soybean Girdle Beetle",
    localName: "गर्डल बीटल (चक्र भृंग)",
    scientificName: "Oberea brevis",
    description: "Female beetle cuts two parallel circular girdles on stems or petioles, making three puncture marks to lay eggs. Larvae bore internally, causing the upper part to dry up and drop.",
    identificationSymptoms: [
      "Two distinct circular cut rings (girdles) on petioles or stems.",
      "Drooping and drying of leaves and branches above the girdled ring.",
      "Hollow, tunnelled stems packed with bore frass."
    ],
    damageSymptoms: [
      "Branches break off and fall away under windy conditions.",
      "Premature drying of plants before pod filling.",
      "Yield losses of 25-35% in affected fields."
    ],
    severity: "high",
    favorableConditions: [
      "Warm and humid monsoon conditions during July-August.",
      "Continuous soybean cropping without crop rotation."
    ],
    organicControl: [
      "Collect and destroy girdled petioles and branches twice a week during early crop stage.",
      "Spray Neem Oil 1500 ppm @ 4 ml/L or NSKE 5% at initial girdle observation.",
      "Conserve generalist predators like spiders and dragonflies."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre).",
      "Thiamethoxam 12.6% + Lambda Cyhalothrin 9.5% ZC @ 0.5 ml/L.",
      "Triazophos 40% EC @ 2 ml/L (400 ml/acre)."
    ],
    prevention: [
      "Deep summer ploughing to expose hibernating grubs in crop stubble.",
      "Plant resistant/tolerant soybean varieties like NRC-37, JS-9752, or NRC-7.",
      "Optimum seed rate to maintain recommended plant canopy."
    ],
    ipmPractices: [
      "Scout for girdled rings from 30 to 45 days after sowing.",
      "ETL: 2-3 girdled plants per meter row.",
      "Clip damaged petioles before the grub tunnels into the main tap stem."
    ],
    imageReference: "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },
  {
    crop: "Soybean",
    pestName: "Tobacco Caterpillar",
    localName: "तम्बाकू की इल्ली",
    scientificName: "Spodoptera litura",
    description: "Gregarious nocturnal polyphagous caterpillars. Early instars feed together on leaf surfaces scraping chlorophyll, later dispersing to devour leaves and pods.",
    identificationSymptoms: [
      "Leaves skeletonized into papery white meshes by clustered young larvae.",
      "Fat brownish-black caterpillars with yellow/orange stripes along flanks.",
      "Extensive leaf defoliation and chopped pods."
    ],
    damageSymptoms: [
      "Complete stripping of foliage leaving bare stem skeletons.",
      "Severed green pods and eaten seeds."
    ],
    severity: "critical",
    favorableConditions: [
      "Prolonged dry spells followed by sudden heavy rainfall.",
      "High humidity and warm temperatures."
    ],
    organicControl: [
      "Install Spodoptera litura pheromone traps @ 5-8 traps/acre.",
      "Collect and burn leaf clusters carrying early gregarious broods.",
      "Spray SlNPV (Spodoptera litura Nuclear Polyhedrosis Virus) @ 250 LE/acre with jaggery.",
      "Castor trap crop planted on border."
    ],
    chemicalControl: [
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre).",
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L.",
      "Flubendiamide 39.35% SC @ 0.2 ml/L."
    ],
    prevention: [
      "Plant castor as a trap crop around soybean borders to attract egg laying.",
      "Deep summer ploughing."
    ],
    ipmPractices: [
      "Target early morning/late afternoon spraying.",
      "ETL: 10 larvae/meter row or 2 egg masses per 100 meters."
    ],
    imageReference: "https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     SUGARCANE PESTS
  ===================================================== */
  {
    crop: "Sugarcane",
    pestName: "Early Shoot Borer",
    localName: "कनसुआ (अग्र तना छेदक)",
    scientificName: "Chilo infuscatellus",
    description: "Caterpillars bore into young sugarcane shoots at or below ground level before internode formation, killing the central heart.",
    identificationSymptoms: [
      "Central spindle leaf dries up, forming a typical 'Dead Heart' that emits a foul smell when pulled out.",
      "Bore hole visible on the stem near the ground surface.",
      "Larva active inside the damaged shoot."
    ],
    damageSymptoms: [
      "Mortality of young shoots, reducing tiller count and millable cane population.",
      "Yield losses of 20-30% and severe reduction in sugar recovery."
    ],
    severity: "high",
    favorableConditions: [
      "Hot, dry summer months (March-June) with low humidity and high temperatures.",
      "Light, sandy soils with low soil moisture."
    ],
    organicControl: [
      "Release egg parasitoid Trichogramma chilonis @ 20,000/acre at 10-day intervals from 30 days after planting.",
      "Install pheromone traps @ 8-10 traps/acre.",
      "Apply trash mulching (10 cm thick dried cane trash layer) in inter-row spaces."
    ],
    chemicalControl: [
      "Soil drenching/application of Fipronil 0.3% GR @ 10 kg/acre or Chlorantraniliprole 0.4% GR @ 7.5 kg/acre at planting.",
      "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L directed at cane bases."
    ],
    prevention: [
      "Early planting during December-January to allow tillering before the onset of peak summer heat.",
      "Frequent light irrigations during hot summer months.",
      "Earthing-up at 45-60 days to bury the cane base and prevent moth oviposition."
    ],
    ipmPractices: [
      "Trash mulching conserves moisture and halves borer incidence.",
      "ETL: 15% dead hearts during the first 100 days."
    ],
    imageReference: "https://images.unsplash.com/photo-1527842891421-42eec6e703ea?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  },

  /* =====================================================
     CHICKPEA / GRAM PESTS
  ===================================================== */
  {
    crop: "Chickpea",
    pestName: "Gram Pod Borer",
    localName: "चने की इल्ली (फली छेदक)",
    scientificName: "Helicoverpa armigera",
    description: "The primary pest of chickpea. Caterpillars feed on foliage during vegetative stage, then bore circular holes into green pods and feed on developing gram seeds.",
    identificationSymptoms: [
      "Green, yellow, or dark brown caterpillars seen on foliage and pods.",
      "Circular entry holes in chickpea pods with the caterpillar thrusting its head inside.",
      "Defoliated leaflets and empty hollow pods."
    ],
    damageSymptoms: [
      "Hollow, damaged pods lacking grain.",
      "Yield reduction between 40% and 80% in unprotected gram fields."
    ],
    severity: "critical",
    favorableConditions: [
      "Warm, dry winter days with mild nights.",
      "Over-fertilized vegetative growth in fertile soils."
    ],
    organicControl: [
      "Install Helicoverpa pheromone traps @ 5-6 traps/acre.",
      "Spray HaNPV @ 250 LE/acre with 0.1% jaggery late afternoon.",
      "Erect wooden 'T'-shaped bird perches @ 20 per acre.",
      "Spray NSKE 5% or Neem Oil 1500 ppm @ 3 ml/L at early flowering."
    ],
    chemicalControl: [
      "Chlorantraniliprole 18.5% SC @ 0.3 ml/L (60 ml/acre).",
      "Emamectin Benzoate 5% SG @ 0.4 g/L (80 g/acre).",
      "Flubendiamide 39.35% SC @ 0.2 ml/L.",
      "Indoxacarb 14.5% SC @ 1 ml/L."
    ],
    prevention: [
      "Intercrop with Coriander, Mustard, or Linseed (e.g. 4:1 chickpea:coriander ratio).",
      "Deep summer ploughing to expose pupae to predatory birds.",
      "Sow early with wilt-resistant chickpea varieties."
    ],
    ipmPractices: [
      "ETL: 1-2 caterpillars per meter row or 5% pod damage.",
      "Spray at pod initiation before larvae enter pod cavities."
    ],
    imageReference: "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80",
    isActive: true,
  }
];

async function seedPests() {
  try {
    if (!MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables.");
    }

    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully.");

    await Pest.deleteMany({});
    console.log("Existing pest records cleared.");

    const inserted = await Pest.insertMany(pests);
    console.log(`Successfully seeded ${inserted.length} comprehensive pest records.`);

    const cropsCovered = [...new Set(inserted.map(p => p.crop))];
    console.log(`Crops covered (${cropsCovered.length}):`, cropsCovered.join(", "));

    process.exit(0);
  } catch (error) {
    console.error("Pest seed error:", error);
    process.exit(1);
  }
}

seedPests();