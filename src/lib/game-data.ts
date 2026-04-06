export interface Puzzle {
  id: number;
  clues: string[];
  answer: string;
}

const PUZZLE_POOL: Puzzle[] = [
  { id: 1, clues: ["Connects two sides", "Goes over water", "Has a deck", "Cars drive on it", "Golden Gate is one"], answer: "bridge" },
  { id: 2, clues: ["Felt on skin", "Gentle wind", "Refreshing", "Moves leaves", "Light air current"], answer: "breeze" },
  { id: 3, clues: ["Everything has it", "Measured in units", "Always present, never seen", "Gravity affects it", "Step on a scale"], answer: "weight" },
  { id: 4, clues: ["A large building", "Has towers", "Medieval structure", "Kings lived here", "Has a moat"], answer: "castle" },
  { id: 5, clues: ["The middle point", "Heart of something", "Downtown area", "Shopping location", "Core position"], answer: "center" },
  { id: 6, clues: ["To make different", "Coins returned", "Inevitable thing", "Swap or alter", "Seasons do this"], answer: "change" },
  { id: 7, clues: ["Power a battery", "Rush forward", "A fee or cost", "Electric current", "Lead an attack"], answer: "charge" },
  { id: 8, clues: ["Dairy product", "Comes in wheels", "Used on pizza", "Has many varieties", "Mice love it"], answer: "cheese" },
  { id: 9, clues: ["A small fruit", "Red and round", "Grows on trees", "Has a pit", "On top of sundaes"], answer: "cherry" },
  { id: 10, clues: ["A decision", "Pick one option", "Multiple options", "Freedom to select", "Consumer's right"], answer: "choice" },
  { id: 11, clues: ["A round shape", "Has no corners", "360 degrees", "Drawn with compass", "Ring shape"], answer: "circle" },
  { id: 12, clues: ["Very smart", "Quick-witted", "Resourceful", "Bright mind", "Opposite of dumb"], answer: "clever" },
  { id: 13, clues: ["Secure a deal", "Tight embrace", "Settle decisively", "Win for certain", "Close grip"], answer: "clinch" },
  { id: 14, clues: ["Storage space", "Holds clothes", "Has a door", "In a bedroom", "Walk-in type"], answer: "closet" },
  { id: 15, clues: ["In the sky", "White and fluffy", "Block the sun", "Bring rain", "Have silver linings"], answer: "clouds" },
  { id: 16, clues: ["A small plant", "Found in lawns", "Four-leaf is lucky", "Green leaves", "Bees visit it"], answer: "clover" },
  { id: 17, clues: ["A shade of blue", "A metal element", "Deep blue color", "Used in batteries", "Chemical element"], answer: "cobalt" },
  { id: 18, clues: ["Morning drink", "Contains caffeine", "Brewed from beans", "Served hot or cold", "Espresso type"], answer: "coffee" },
  { id: 19, clues: ["Where walls meet", "A sharp turn", "Boxing location", "Kick in soccer", "Tucked away spot"], answer: "corner" },
  { id: 20, clues: ["Two together", "A pair", "Romantic duo", "A few items", "Dance partners"], answer: "couple" },
  { id: 21, clues: ["A relative", "Family member", "Parent's sibling's kid", "Not a sibling", "Extended family"], answer: "cousin" },
  { id: 22, clues: ["Baby's bed", "Rocks gently", "Holds an infant", "Civilization's start", "Phone holder"], answer: "cradle" },
  { id: 23, clues: ["Handmade items", "Creative hobby", "Art projects", "Made with skill", "Glue and scissors"], answer: "crafts" },
  { id: 24, clues: ["Tall machines", "Lift heavy loads", "Also a bird", "Construction site", "Paper folding art"], answer: "cranes" },
  { id: 25, clues: ["To make new", "Build something", "Invent or design", "Artistic process", "Bring into being"], answer: "create" },
  { id: 26, clues: ["Borrow to buy", "Bank offers it", "Score matters", "Card payment", "Acknowledgement"], answer: "credit" },
  { id: 27, clues: ["Ocean vacation", "Ship travel", "Sail the seas", "All-inclusive trip", "Tom in movies"], answer: "cruise" },
  { id: 28, clues: ["Made to order", "Personalized", "Tailored fit", "Not standard", "Unique design"], answer: "custom" },
  { id: 29, clues: ["A short blade", "Stabbing weapon", "Medieval tool", "Cloak and this", "Pointed knife"], answer: "dagger" },
  { id: 30, clues: ["Cause harm", "Break or ruin", "Storm aftermath", "Needs repair", "Collateral type"], answer: "damage" },
  { id: 31, clues: ["Risk or threat", "Warning sign", "Hazardous state", "Stranger type", "Exclamation mark"], answer: "danger" },
  { id: 32, clues: ["Can cause death", "Very dangerous", "Fatal outcome", "Lethal force", "Seven sins type"], answer: "deadly" },
  { id: 33, clues: ["Argue a point", "Formal discussion", "Political event", "Two sides argue", "Candidates do it"], answer: "debate" },
  { id: 34, clues: ["Make a choice", "Settle a matter", "Come to conclusion", "Choose an option", "Make up your mind"], answer: "decide" },
  { id: 35, clues: ["Profoundly", "Far below surface", "Intensely felt", "Very much so", "Think this way"], answer: "deeply" },
  { id: 36, clues: ["Protect from harm", "Guard position", "Legal representation", "Shield or block", "Stand up for"], answer: "defend" },
  { id: 37, clues: ["Ask forcefully", "Supply and this", "Strong request", "Market forces", "Insist upon"], answer: "demand" },
  { id: 38, clues: ["Sandy landscape", "Very dry place", "Cactus habitat", "Sahara is one", "Little rainfall"], answer: "desert" },
  { id: 39, clues: ["Create a plan", "Visual layout", "Pattern or style", "Architect's work", "Graphic type"], answer: "design" },
  { id: 40, clues: ["Small element", "Fine point", "Close attention", "Specific info", "Devil is in this"], answer: "detail" },
  { id: 41, clues: ["A gadget", "Electronic tool", "Phone or tablet", "Invented machine", "Tech product"], answer: "device" },
  { id: 42, clues: ["Evening meal", "Main daily meal", "Table is set", "Family gathers", "Reservation needed"], answer: "dinner" },
  { id: 43, clues: ["Straight path", "Give orders", "Movie director", "No detours", "Opposite of indirect"], answer: "direct" },
  { id: 44, clues: ["Medical professional", "Heals the sick", "Has a stethoscope", "Writes prescriptions", "PhD holder"], answer: "doctor" },
  { id: 45, clues: ["US currency", "Green bill", "Hundred cents", "Money unit", "Sign is S with line"], answer: "dollar" },
  { id: 46, clues: ["Farm animal", "Related to horse", "Has long ears", "Stubborn creature", "Shrek's friend"], answer: "donkey" },
  { id: 47, clues: ["Twice as much", "Two of something", "Look-alike person", "Room for two", "Dutch or nothing"], answer: "double" },
  { id: 48, clues: ["Mythical beast", "Breathes fire", "Has wings", "Scales covered", "Slayed by knights"], answer: "dragon" },
  { id: 49, clues: ["Furniture part", "Slides open", "Stores items", "In a desk", "Pull the handle"], answer: "drawer" },
  { id: 50, clues: ["Night visions", "Sleep images", "Hopes and goals", "Imagination runs", "Sweet ones wished"], answer: "dreams" },
  { id: 51, clues: ["Highly motivated", "Powered forward", "Ambitious person", "Car was this", "Snow type"], answer: "driven" },
  { id: 52, clues: ["Deserved reward", "Worked for it", "Gained through effort", "Salary was this", "Not given freely"], answer: "earned" },
  { id: 53, clues: ["Without effort", "Simply done", "No difficulty", "Effortlessly", "Breeze to do"], answer: "easily" },
  { id: 54, clues: ["Reviews text", "Newspaper role", "Cuts and changes", "Magazine head", "Video or text"], answer: "editor" },
  { id: 55, clues: ["A result", "Cause and this", "Impact or outcome", "Special in movies", "Consequence"], answer: "effect" },
  { id: 56, clues: ["Hard work", "Energy applied", "Trying hard", "Physical exertion", "Worth the attempt"], answer: "effort" },
  { id: 57, clues: ["After ten", "A prime number", "Soccer team size", "Stranger Things", "Double digit"], answer: "eleven" },
  { id: 58, clues: ["Come out", "Appear suddenly", "Rise from water", "Become visible", "Surface from depth"], answer: "emerge" },
  { id: 59, clues: ["Vast kingdom", "Ruled territory", "Roman or British", "State Building", "Strikes Back"], answer: "empire" },
  { id: 60, clues: ["Make possible", "Turn on feature", "Allow access", "Activate function", "Empower someone"], answer: "enable" },
  { id: 61, clues: ["The conclusion", "Final part", "Story's close", "Happy or sad", "Beginning's opposite"], answer: "ending" },
  { id: 62, clues: ["Power source", "Physical vigor", "Renewable type", "Keeps you going", "Measured in joules"], answer: "energy" },
  { id: 63, clues: ["Powers a car", "Mechanical heart", "Search type", "Steam or gas", "Under the hood"], answer: "engine" },
  { id: 64, clues: ["Sufficient amount", "Adequate quantity", "No more needed", "That will do", "Had plenty"], answer: "enough" },
  { id: 65, clues: ["The whole thing", "Complete amount", "Nothing excluded", "Full extent", "Every single bit"], answer: "entire" },
  { id: 66, clues: ["Removes marks", "Pencil's partner", "Rubber tool", "Corrects mistakes", "On pencil's end"], answer: "eraser" },
  { id: 67, clues: ["Get away", "Break free", "Emergency exit", "Flee danger", "Room puzzle game"], answer: "escape" },
  { id: 68, clues: ["Cloth material", "Woven threads", "Textile product", "Sewing supply", "Cotton or silk"], answer: "fabric" },
  { id: 69, clues: ["Contributing element", "Math term", "Key component", "Fear type show", "Multiply these"], answer: "factor" },
  { id: 70, clues: ["A bird of prey", "Fast flyer", "Sharp talons", "Trained for hunting", "Millennium type"], answer: "falcon" },
  { id: 71, clues: ["Related people", "Home group", "Parents and kids", "Thanksgiving gathering", "Blood relations"], answer: "family" },
  { id: 72, clues: ["Grows crops", "Works the land", "Has a tractor", "Raises animals", "Old MacDonald"], answer: "farmer" },
  { id: 73, clues: ["Water outlet", "Kitchen fixture", "Turn the handle", "Drips when broken", "Sink hardware"], answer: "faucet" },
  { id: 74, clues: ["A man or guy", "Companion", "Research position", "Good type", "Odd one out"], answer: "fellow" },
  { id: 75, clues: ["An herb", "Licorice flavor", "Used in cooking", "Bulbous vegetable", "Italian cuisine"], answer: "fennel" },
  { id: 76, clues: ["Small mammal", "Long body", "Kept as pet", "Curious nature", "Burrows well"], answer: "ferret" },
  { id: 77, clues: ["String instrument", "Played with bow", "Folk music tool", "Nero did this", "Violin cousin"], answer: "fiddle" },
  { id: 78, clues: ["A number", "Body shape", "Calculate out", "Public person", "Stick type"], answer: "figure" },
  { id: 79, clues: ["Organizing papers", "Office task", "Cabinet storage", "Nail smoothing", "Tax return"], answer: "filing" },
  { id: 80, clues: ["Removes impurities", "Coffee needs one", "Photo effect", "Water purifier", "Sorts through"], answer: "filter" },
  { id: 81, clues: ["The last part", "Grand ending", "Season ender", "Show's conclusion", "Musical climax"], answer: "finale" },
  { id: 82, clues: ["Hand digit", "Points at things", "Has a nail", "Ring goes here", "Five per hand"], answer: "finger" },
  { id: 83, clues: ["Complete a task", "The end point", "Race conclusion", "Surface coating", "Done at last"], answer: "finish" },
  { id: 84, clues: ["Die out slowly", "Lose momentum", "Soda bubbles do", "Fade away", "Weak ending"], answer: "fizzle" },
  { id: 85, clues: ["Taste of food", "Ice cream type", "Added seasoning", "Vanilla or chocolate", "Sense of taste"], answer: "flavor" },
  { id: 86, clues: ["Warm fabric", "Sheep's coat", "Soft material", "Winter jacket", "Golden type myth"], answer: "fleece" },
  { id: 87, clues: ["Air travel", "Plane journey", "Birds in this", "Stairs grouping", "Booking needed"], answer: "flight" },
  { id: 88, clues: ["Garden beauty", "Has petals", "Bees visit", "Given as gift", "Bouquet piece"], answer: "flower" },
  { id: 89, clues: ["Speaks smoothly", "Language mastery", "Flows easily", "No hesitation", "Native-like"], answer: "fluent" },
  { id: 90, clues: ["Musical tubes", "Blown to play", "Orchestra member", "Champagne glass", "Woodwind family"], answer: "flutes" },
  { id: 91, clues: ["Melted cheese dish", "Swiss specialty", "Dipping food", "Shared pot meal", "Chocolate type"], answer: "fondue" },
  { id: 92, clues: ["Dense woodland", "Full of trees", "Animals live here", "Rain type exists", "Hiking trails"], answer: "forest" },
  { id: 93, clues: ["Ancient remains", "Found in rock", "Dinosaur evidence", "Millions years old", "Fuel type"], answer: "fossil" },
  { id: 94, clues: ["Turn to ice", "Very cold", "Stop moving", "Winter weather", "Brain type"], answer: "freeze" },
  { id: 95, clues: ["Wild excitement", "Feeding type", "Frantic activity", "Uncontrolled state", "Media causes"], answer: "frenzy" },
  { id: 96, clues: ["Kitchen appliance", "Keeps food cold", "Has shelves", "Door has magnets", "Next to freezer"], answer: "fridge" },
  { id: 97, clues: ["Outer edge", "Hair bangs", "Border area", "Decorative trim", "Benefits type"], answer: "fringe" },
  { id: 98, clues: ["Solid from cold", "Ice state", "Disney movie", "Not moving", "Food preservation"], answer: "frozen" },
  { id: 99, clues: ["Drop clumsily", "Football mistake", "Clumsy handling", "Lose grip", "Awkward attempt"], answer: "fumble" },
  { id: 100, clues: ["Plant growing area", "Has flowers", "Backyard space", "Needs watering", "Secret type"], answer: "garden" },
  { id: 101, clues: ["Pungent bulb", "Cooking essential", "Wards off vampires", "Italian staple", "Strong smell"], answer: "garlic" },
  { id: 102, clues: ["Come together", "Collect items", "Assemble a group", "Harvest crops", "Meeting up"], answer: "gather" },
  { id: 103, clues: ["Brilliant mind", "Exceptional talent", "Einstein was one", "Very high IQ", "Apple store"], answer: "genius" },
  { id: 104, clues: ["Soft and kind", "Not rough", "Tender touch", "Mild manner", "Easy movement"], answer: "gentle" },
  { id: 105, clues: ["Hot water spout", "Natural eruption", "Old Faithful", "Steam burst", "Iceland has many"], answer: "geyser" },
  { id: 106, clues: ["Spicy root", "Used in cooking", "Tea flavor", "Red hair color", "Ale ingredient"], answer: "ginger" },
  { id: 107, clues: ["Worldwide", "Entire planet", "International scope", "Warming issue", "Village concept"], answer: "global" },
  { id: 108, clues: ["Shiny surface", "Magazine finish", "Smooth and bright", "Photo paper type", "Polished look"], answer: "glossy" },
  { id: 109, clues: ["Hand coverings", "Winter wear", "Boxing gear", "Latex type", "Five fingers"], answer: "gloves" },
  { id: 110, clues: ["Drinking vessel", "Wine glass", "Medieval cup", "Has a stem", "Fire type Harry"], answer: "goblet" },
  { id: 111, clues: ["Made of gold", "Shiny yellow", "Gate bridge", "Retriever breed", "Age or era"], answer: "golden" },
  { id: 112, clues: ["Small stones", "Driveway surface", "Crunchy underfoot", "Road material", "Garden path"], answer: "gravel" },
  { id: 113, clues: ["String instrument", "Six strings", "Played with picks", "Rock and roll", "Acoustic or electric"], answer: "guitar" },
  { id: 114, clues: ["Rain channel", "Roof drainage", "Bowling lane edge", "Street edge", "Water runs here"], answer: "gutter" },
  { id: 115, clues: ["Two equal parts", "Split in two", "Better other", "Time periods", "Cut down middle"], answer: "halves" },
  { id: 116, clues: ["Small village", "Shakespeare play", "Tiny settlement", "Danish prince", "Rural community"], answer: "hamlet" },
  { id: 117, clues: ["Hitting tool", "Drives nails", "Has a handle", "MC type", "Thor carries one"], answer: "hammer" },
  { id: 118, clues: ["Grip part", "Door has one", "Hold onto this", "Cup feature", "Manage a situation"], answer: "handle" },
  { id: 119, clues: ["Take place", "Occur naturally", "Events do this", "Come about", "What will occur"], answer: "happen" },
  { id: 120, clues: ["Boat shelter", "Port area", "Safe haven", "Ships dock here", "Pearl type"], answer: "harbor" },
  { id: 121, clues: ["A danger", "Risk factor", "Warning sign", "Golf obstacle", "Duke of type"], answer: "hazard" },
  { id: 122, clues: ["Paradise above", "Afterlife place", "Sky realm", "Angels live here", "Stairway to"], answer: "heaven" },
  { id: 123, clues: ["Not visible", "Concealed away", "Secret location", "Out of sight", "Treasure is this"], answer: "hidden" },
  { id: 124, clues: ["Truthful person", "Not lying", "Sincere nature", "Frank and open", "Integrity shown"], answer: "honest" },
  { id: 125, clues: ["Casual jacket", "Has a hood", "Pullover style", "Comfy clothing", "Campus wear"], answer: "hoodie" },
  { id: 126, clues: ["Jumping thing", "Container funnel", "Grace was one", "Bug's Life name", "Grain storage"], answer: "hopper" },
  { id: 127, clues: ["Stinging insect", "Larger than wasp", "Builds nests", "Aggressive flyer", "Charlotte team"], answer: "hornet" },
  { id: 128, clues: ["Work hard", "Quick movement", "Side gig", "Street smarts", "Busy activity"], answer: "hustle" },
  { id: 129, clues: ["Frozen spike", "Hangs from roof", "Winter formation", "Dripping ice", "Cold decoration"], answer: "icicle" },
  { id: 130, clues: ["Pay no attention", "Disregard fully", "Look away from", "Not acknowledge", "Pretend unseen"], answer: "ignore" },
  { id: 131, clues: ["Strong effect", "Collision force", "Major influence", "Hit with power", "Environmental type"], answer: "impact" },
  { id: 132, clues: ["Bring in goods", "Foreign purchase", "Trade activity", "Code statement", "Customs check"], answer: "import" },
  { id: 133, clues: ["Force upon", "Establish firmly", "Place a burden", "Tax or rule", "Assert authority"], answer: "impose" },
  { id: 134, clues: ["Inside a building", "Not outside", "Sheltered space", "Pool or court", "Opposite outdoor"], answer: "indoor" },
  { id: 135, clues: ["Tell someone", "Share knowledge", "Give details", "Notify a person", "Keep updated"], answer: "inform" },
  { id: 136, clues: ["Put fluid in", "Needle delivery", "Medical procedure", "Add forcefully", "Syringe use"], answer: "inject" },
  { id: 137, clues: ["Six-legged creature", "Bug category", "Small arthropod", "Antenna having", "Fly or ant"], answer: "insect" },
  { id: 138, clues: ["Create something new", "Design original", "Patent worthy", "Edison did this", "Imagine and build"], answer: "invent" },
  { id: 139, clues: ["Land in water", "Surrounded by sea", "Tropical getaway", "Hawaii is one", "Desert type"], answer: "island" },
  { id: 140, clues: ["Outer garment", "Worn over shirt", "Has a zipper", "Life type saves", "Book cover"], answer: "jacket" },
  { id: 141, clues: ["Puzzle type", "Interlocking pieces", "Picture assembly", "Patience needed", "Saw tool type"], answer: "jigsaw" },
  { id: 142, clues: ["Mixed up mess", "Scrambled letters", "Disorganized pile", "Word puzzle", "Tangled items"], answer: "jumble" },
  { id: 143, clues: ["Dense tropical forest", "Tarzan's home", "Wild vegetation", "Animal kingdom", "Concrete type"], answer: "jungle" },
  { id: 144, clues: ["Seed core", "Corn piece", "Nut's inside", "OS component", "Popcorn starts as"], answer: "kernel" },
  { id: 145, clues: ["Dog shelter", "Pet boarding", "Doghouse type", "Breeding facility", "Puppy home"], answer: "kennel" },
  { id: 146, clues: ["Boils water", "Kitchen appliance", "Tea preparation", "Whistles when ready", "Pot calling"], answer: "kettle" },
  { id: 147, clues: ["Baby cat", "Young feline", "Playful pet", "Small and furry", "Mittens wearer"], answer: "kitten" },
  { id: 148, clues: ["Medieval warrior", "Rides a horse", "Wears armor", "Chess piece", "King Arthur's"], answer: "knight" },
  { id: 149, clues: ["Shallow lake", "Coastal water", "Blue type movie", "Reef enclosed", "Tropical pool"], answer: "lagoon" },
  { id: 150, clues: ["Portable computer", "Has a screen", "Folds shut", "Work anywhere", "Keyboard attached"], answer: "laptop" },
  { id: 151, clues: ["Start something", "Rocket liftoff", "Product release", "Send into space", "Begin a venture"], answer: "launch" },
  { id: 152, clues: ["Very luxurious", "Extravagant style", "Generous spending", "Grand display", "Opulent taste"], answer: "lavish" },
  { id: 153, clues: ["Person in charge", "Guides others", "Head of group", "Role model", "Team captain"], answer: "leader" },
  { id: 154, clues: ["Sports group", "Association", "Major or minor", "Of their own", "Justice type"], answer: "league" },
  { id: 155, clues: ["Gives loans", "Bank function", "Money provider", "Mortgage source", "Borrower's partner"], answer: "lender" },
  { id: 156, clues: ["Teaching session", "Class period", "Something learned", "Life teaches these", "Music or dance"], answer: "lesson" },
  { id: 157, clues: ["Written message", "Alphabet unit", "Mailed envelope", "Dear sir type", "Love type"], answer: "letter" },
  { id: 158, clues: ["Illumination", "Turn them on", "City at night", "Northern type", "Traffic signal"], answer: "lights" },
  { id: 159, clues: ["Small pendant", "Holds a photo", "Worn on neck", "Opens and closes", "Sentimental jewelry"], answer: "locket" },
  { id: 160, clues: ["Cuts down trees", "Lumber worker", "Forest industry", "Data recorder", "Flannel wearer"], answer: "logger" },
  { id: 161, clues: ["Relaxation area", "Airport waiting", "Comfortable room", "Sit and rest", "Hotel bar area"], answer: "lounge" },
  { id: 162, clues: ["Wooden hammer", "Croquet tool", "Striking device", "Soft head", "Percussion stick"], answer: "mallet" },
  { id: 163, clues: ["Crush badly", "Severe damage", "Wringing device", "Distort shape", "Mutilate"], answer: "mangle" },
  { id: 164, clues: ["Way of doing", "Behavior style", "Polite conduct", "Table etiquette", "In a certain way"], answer: "manner" },
  { id: 165, clues: ["Instruction book", "By hand", "User guide", "Not automatic", "Reference document"], answer: "manual" },
  { id: 166, clues: ["Polished stone", "Small glass ball", "Countertop material", "Greek sculptures", "Lose your these"], answer: "marble" },
  { id: 167, clues: ["Edge or border", "Profit percentage", "Page white space", "Slim victory", "Error of type"], answer: "margin" },
  { id: 168, clues: ["Buying and selling", "Stock exchange", "Farmer's type", "Shopping place", "Supply and demand"], answer: "market" },
  { id: 169, clues: ["Team symbol", "Costume character", "School spirit", "Sports figure", "Lucky charm"], answer: "mascot" },
  { id: 170, clues: ["Expert level", "Skilled person", "Degree type", "Key copy", "Chess grand"], answer: "master" },
  { id: 171, clues: ["Grassy field", "Wildflowers grow", "Open pasture", "Rolling green", "Peaceful landscape"], answer: "meadow" },
  { id: 172, clues: ["Mixed collection", "Song mashup", "Variety blend", "Swimming event", "Potpourri"], answer: "medley" },
  { id: 173, clues: ["Life story", "Personal account", "Written memories", "Autobiography type", "Published narrative"], answer: "memoir" },
  { id: 174, clues: ["Of the mind", "Psychological", "Brain related", "Health type", "Not physical"], answer: "mental" },
  { id: 175, clues: ["Wise advisor", "Guides learning", "Trusted teacher", "Role model", "Career coach"], answer: "mentor" },
  { id: 176, clues: ["A procedure", "Way of doing", "Systematic approach", "Scientific type", "Acting style"], answer: "method" },
  { id: 177, clues: ["Center point", "Between two ends", "Average position", "Name type", "Ages period"], answer: "middle" },
  { id: 178, clues: ["Mix socially", "Party activity", "Meet new people", "Circulate crowd", "Blend together"], answer: "mingle" },
  { id: 179, clues: ["Reflects image", "Glass surface", "Bathroom fixture", "Check appearance", "Side view type"], answer: "mirror" },
  { id: 180, clues: ["Can be moved", "Phone type", "Hanging art", "On the go", "Alabama city"], answer: "mobile" },
  { id: 181, clues: ["Current era", "Up to date", "Contemporary style", "New approach", "Not traditional"], answer: "modern" },
  { id: 182, clues: ["Humble nature", "Not boastful", "Simple and plain", "Moderate amount", "Unassuming"], answer: "modest" },
  { id: 183, clues: ["Melted by heat", "Liquid metal", "Lava state", "Extremely hot", "Glowing liquid"], answer: "molten" },
  { id: 184, clues: ["Brief instant", "Point in time", "Quick second", "Special occasion", "Captured memory"], answer: "moment" },
  { id: 185, clues: ["Small food bit", "Tiny portion", "Tasty piece", "Bite-sized", "Crumb of food"], answer: "morsel" },
  { id: 186, clues: ["Building paste", "Holds bricks", "Grinding bowl", "Pestle partner", "Cement mixture"], answer: "mortar" },
  { id: 187, clues: ["Baked treat", "Breakfast pastry", "Blueberry type", "Cup-shaped bread", "English type"], answer: "muffin" },
  { id: 188, clues: ["Body tissue", "Flexed arm", "Strength source", "Exercise builds", "Car type"], answer: "muscle" },
  { id: 189, clues: ["Art displays", "Historical exhibits", "Cultural building", "Guided tours", "Night at the"], answer: "museum" },
  { id: 190, clues: ["Sheep meat", "Lamb grown up", "Cooking protein", "Chops or leg", "British roast"], answer: "mutton" },
  { id: 191, clues: ["Animal snout", "Mouth covering", "Dog restraint", "Gun barrel end", "Nose and mouth"], answer: "muzzle" },
  { id: 192, clues: ["Table cloth", "Wipes mouth", "Paper or fabric", "Lap placement", "Dinner essential"], answer: "napkin" },
  { id: 193, clues: ["Not wide", "Tight space", "Slim passage", "Thin opening", "Barely fits"], answer: "narrow" },
  { id: 194, clues: ["The natural world", "Outdoors beauty", "Plants and animals", "Mother type", "Versus nurture"], answer: "nature" },
  { id: 195, clues: ["Five cent coin", "Silver colored", "US currency", "Metal element", "Wooden type"], answer: "nickel" },
  { id: 196, clues: ["Quick and agile", "Light on feet", "Dexterous movement", "Jack was this", "Swift and able"], answer: "nimble" },
  { id: 197, clues: ["Pasta strand", "Asian cuisine", "Ramen component", "Long and thin", "Use your brain"], answer: "noodle" },
  { id: 198, clues: ["See or observe", "Written announcement", "Pay attention", "Warning posted", "Give advance"], answer: "notice" },
  { id: 199, clues: ["A beginner", "New learner", "Inexperienced", "Starting out", "Amateur level"], answer: "novice" },
  { id: 200, clues: ["A digit", "Math concept", "Phone has one", "Count or total", "Lucky type"], answer: "number" },
  { id: 201, clues: ["Warm spice", "Grated on eggnog", "Baking ingredient", "Soccer trick", "Holiday seasoning"], answer: "nutmeg" },
  { id: 202, clues: ["Get or acquire", "Come to possess", "Secure something", "Gain access", "Achieve ownership"], answer: "obtain" },
  { id: 203, clues: ["Work space", "Business room", "Desk location", "Box type hit", "Post type"], answer: "office" },
  { id: 204, clues: ["On the internet", "Connected state", "Web-based", "Virtual presence", "Shopping type"], answer: "online" },
  { id: 205, clues: ["First event", "Bottle tool", "Can device", "Season start", "Eye type"], answer: "opener" },
  { id: 206, clues: ["A choice", "Available selection", "Stock market type", "Alternative plan", "Menu item"], answer: "option" },
  { id: 207, clues: ["Exotic flower", "Tropical bloom", "Many varieties", "Delicate petals", "Elegant plant"], answer: "orchid" },
  { id: 208, clues: ["Starting point", "Where it began", "Source location", "Birth place", "X marks this"], answer: "origin" },
  { id: 209, clues: ["Power socket", "Shopping center", "Electrical point", "Creative release", "Wall plug"], answer: "outlet" },
  { id: 210, clues: ["Shellfish type", "Pearl producer", "Ocean dweller", "Eaten raw", "World is your"], answer: "oyster" },
  { id: 211, clues: ["Rowing tool", "Canoe equipment", "Flat blade", "Table tennis bat", "Water propeller"], answer: "paddle" },
  { id: 212, clues: ["Royal residence", "Grand building", "King's home", "Buckingham type", "Magnificent estate"], answer: "palace" },
  { id: 213, clues: ["Package item", "Wrapped bundle", "Mail delivery", "Tied with string", "Land piece"], answer: "parcel" },
  { id: 214, clues: ["Talking bird", "Colorful plumage", "Mimics speech", "Pirate's pet", "Tropical species"], answer: "parrot" },
  { id: 215, clues: ["Baked dough", "Flaky crust", "Danish or puff", "Bakery item", "Croissant type"], answer: "pastry" },
  { id: 216, clues: ["Guard duty", "Watch an area", "Security round", "Police activity", "Highway type"], answer: "patrol" },
  { id: 217, clues: ["Small stone", "Found on beach", "Smooth and round", "Skip on water", "Tiny rock"], answer: "pebble" },
  { id: 218, clues: ["Writing tool", "Has graphite", "Needs sharpening", "Yellow classic", "Eraser on top"], answer: "pencil" },
  { id: 219, clues: ["Spicy seasoning", "Salt partner", "Bell type veggie", "Black or white", "Grinds in mill"], answer: "pepper" },
  { id: 220, clues: ["A human being", "Individual entity", "Someone specific", "First or third", "In-person contact"], answer: "person" },
  { id: 221, clues: ["Preserved cucumber", "Sour and crunchy", "Jar stored", "Dill flavored", "In a tough spot"], answer: "pickle" },
  { id: 222, clues: ["City bird", "Grey feathers", "Coos softly", "Park dweller", "Carrier type"], answer: "pigeon" },
  { id: 223, clues: ["Head cushion", "Sleep support", "Soft and fluffy", "Fight with these", "Bed essential"], answer: "pillow" },
  { id: 224, clues: ["Celestial body", "Orbits a star", "Earth is one", "Eight in system", "Mars or Venus"], answer: "planet" },
  { id: 225, clues: ["Wall marker", "Dental buildup", "Award display", "Memorial sign", "Commemorative plate"], answer: "plaque" },
  { id: 226, clues: ["A promise", "Solemn vow", "Allegiance type", "Commitment made", "Donate amount"], answer: "pledge" },
  { id: 227, clues: ["Gripping tool", "Metal jaws", "Workshop item", "Pulls nails", "Needle-nose type"], answer: "pliers" },
  { id: 228, clues: ["Dive downward", "Take the leap", "Sudden drop", "Pool entry", "Bold action"], answer: "plunge" },
  { id: 229, clues: ["Clothing pouch", "Holds small items", "Jeans have these", "Watch type", "Pool shot"], answer: "pocket" },
  { id: 230, clues: ["Written verse", "Rhyming words", "Literary art", "Haiku or sonnet", "Romantic expression"], answer: "poetry" },
  { id: 231, clues: ["Make shiny", "Nail coating", "Smooth surface", "Shoe treatment", "Country in Europe"], answer: "polish" },
  { id: 232, clues: ["Rain covering", "Pullover cloak", "No sleeves", "Mexican garment", "Waterproof wrap"], answer: "poncho" },
  { id: 233, clues: ["An entrance", "Gateway through", "Web landing page", "Dimensional door", "Access point"], answer: "portal" },
  { id: 234, clues: ["Wall display", "Advertises event", "Printed image", "Movie promotion", "Classroom decor"], answer: "poster" },
  { id: 235, clues: ["Root vegetable", "Makes french fries", "Brown skin", "Mashed or baked", "Idaho famous for"], answer: "potato" },
  { id: 236, clues: ["Magic liquid", "Brewed mixture", "Witch makes it", "Healing drink", "Love type"], answer: "potion" },
  { id: 237, clues: ["Spiritual talk", "Asking for help", "Religious practice", "Bowed heads", "Before meals"], answer: "prayer" },
  { id: 238, clues: ["Royal son", "King's heir", "Crown wearing", "Fairy tale hero", "The Fresh type"], answer: "prince" },
  { id: 239, clues: ["Holds convicts", "Behind bars", "Locked facility", "Sentence served", "Break from type"], answer: "prison" },
  { id: 240, clues: ["Financial gain", "Revenue minus cost", "Business goal", "Money earned", "Net or gross"], answer: "profit" },
  { id: 241, clues: ["On time", "Quick response", "AI input text", "Stage whisper", "Timely action"], answer: "prompt" },
  { id: 242, clues: ["Open to all", "Not private", "Community shared", "General audience", "Speaking type"], answer: "public" },
  { id: 243, clues: ["Small water pool", "After rain", "Splash in it", "Muddy patch", "Reflects sky"], answer: "puddle" },
  { id: 244, clues: ["Lifting device", "Rope and wheel", "Mechanical advantage", "Simple machine", "Block and tackle"], answer: "pulley" },
  { id: 245, clues: ["Expert commentator", "Opinion giver", "TV analyst", "Subject authority", "Political type"], answer: "pundit" },
  { id: 246, clues: ["Hand-controlled toy", "String attached", "Show performer", "Ventriloquist's", "Master controls"], answer: "puppet" },
  { id: 247, clues: ["Brain teaser", "Jigsaw type", "Problem to solve", "Missing pieces", "Crossword type"], answer: "puzzle" },
  { id: 248, clues: ["Charmingly old", "Pleasantly unusual", "Picturesque look", "Old-fashioned appeal", "Cute little town"], answer: "quaint" },
  { id: 249, clues: ["Stone excavation", "Mining site", "Rock extraction", "Prey or target", "Limestone source"], answer: "quarry" },
  { id: 250, clues: ["Egg-based dish", "French cuisine", "Baked in crust", "Real men eat", "Savory pie"], answer: "quiche" },
  { id: 251, clues: ["Long-eared animal", "Hops around", "Eats carrots", "Easter symbol", "Warren dweller"], answer: "rabbit" },
  { id: 252, clues: ["Loud noise", "Tennis equipment", "Illegal scheme", "Strung frame", "Badminton gear"], answer: "racket" },
  { id: 253, clues: ["Dried grape", "Small and wrinkled", "Bran cereal add", "Sweet snack", "Sun-dried fruit"], answer: "raisin" },
  { id: 254, clues: ["No pattern", "By chance", "Unpredictable", "Acts of kindness", "Number generator"], answer: "random" },
  { id: 255, clues: ["Park protector", "Forest guard", "Lone type hero", "Power type show", "Texas law type"], answer: "ranger" },
  { id: 256, clues: ["Baby's toy", "Shaking sound", "Snake warning", "Noisy shaker", "Nerves get this"], answer: "rattle" },
  { id: 257, clues: ["A logical cause", "Think rationally", "Explanation given", "Purpose behind", "Within good type"], answer: "reason" },
  { id: 258, clues: ["Cooking instructions", "Ingredient list", "Kitchen guide", "Grandmother's secret", "Follow steps"], answer: "recipe" },
  { id: 259, clues: ["Save information", "Music album", "Best achievement", "Written account", "World type"], answer: "record" },
  { id: 260, clues: ["Safe shelter", "Protection place", "Escape danger", "Wildlife type", "Seek this"], answer: "refuge" },
  { id: 261, clues: ["Feel sorry", "Wish undone", "Past mistake", "Remorse felt", "No type policy"], answer: "regret" },
  { id: 262, clues: ["Great enjoyment", "Hot dog topping", "Savory condiment", "Take pleasure in", "Pickle based"], answer: "relish" },
  { id: 263, clues: ["A cure", "Fix a problem", "Medical treatment", "Home type works", "Solution found"], answer: "remedy" },
  { id: 264, clues: ["Far away", "TV controller", "Isolated place", "Work from type", "Distant location"], answer: "remote" },
  { id: 265, clues: ["Temporary use", "Paid borrowing", "Car or house", "Monthly payment", "Property type"], answer: "rental" },
  { id: 266, clues: ["Fix something", "Mend broken item", "Maintenance work", "Restore function", "Auto shop does"], answer: "repair" },
  { id: 267, clues: ["Written account", "News broadcast", "Submit findings", "Book type card", "Annual type"], answer: "report" },
  { id: 268, clues: ["Save from danger", "Emergency help", "Dramatic save", "Search and type", "Animal shelter"], answer: "rescue" },
  { id: 269, clues: ["Fight against", "Refuse to yield", "Oppose force", "Can't type this", "Stand firm"], answer: "resist" },
  { id: 270, clues: ["Outcome achieved", "Final score", "Consequence of", "Test findings", "End product"], answer: "result" },
  { id: 271, clues: ["Show hidden", "Uncover truth", "Make known", "Grand unveiling", "Plot twist"], answer: "reveal" },
  { id: 272, clues: ["Decorative strip", "Gift wrapping", "Hair accessory", "Award rosette", "Cutting ceremony"], answer: "ribbon" },
  { id: 273, clues: ["Mystery question", "Brain teaser", "Puzzling clue", "Sphinx asked one", "Hard to solve"], answer: "riddle" },
  { id: 274, clues: ["Small wave", "Water movement", "Spreading effect", "Pebble causes", "Surface disturbance"], answer: "ripple" },
  { id: 275, clues: ["Regular ceremony", "Sacred practice", "Repeated routine", "Cultural tradition", "Morning type"], answer: "ritual" },
  { id: 276, clues: ["Space vehicle", "Launches upward", "NASA builds", "Firework type", "Science project"], answer: "rocket" },
  { id: 277, clues: ["Horse seat", "Leather riding", "Bicycle part", "Western style", "In the type again"], answer: "saddle" },
  { id: 278, clues: ["Wildlife tour", "African adventure", "Animal watching", "Jeep excursion", "Browser name"], answer: "safari" },
  { id: 279, clues: ["Ship worker", "Navigates seas", "Navy member", "Wears uniform", "Moon type anime"], answer: "sailor" },
  { id: 280, clues: ["Pink fish", "Swims upstream", "Rich in omega", "Spawning season", "Smoked or grilled"], answer: "salmon" },
  { id: 281, clues: ["Small portion", "Test piece", "Try before buy", "Music borrowed", "Free at store"], answer: "sample" },
  { id: 282, clues: ["Open shoe", "Summer footwear", "Strapped sole", "Beach walking", "Roman soldiers wore"], answer: "sandal" },
  { id: 283, clues: ["Closed tight", "Airtight closure", "Envelope type", "Fate is this", "Officially approved"], answer: "sealed" },
  { id: 284, clues: ["Hidden info", "Not shared", "Kept private", "Top type level", "Victoria's brand"], answer: "secret" },
  { id: 285, clues: ["Detection device", "Measures changes", "Motion activated", "Data collector", "Temperature type"], answer: "sensor" },
  { id: 286, clues: ["Religious speech", "Church delivery", "Moral lesson", "Preacher gives", "Mount type"], answer: "sermon" },
  { id: 287, clues: ["Resolve issue", "Make a home", "Calm down", "Agree on terms", "Dust does this"], answer: "settle" },
  { id: 288, clues: ["Dark silhouette", "Cast by light", "Follows you", "Peter Pan lost", "Lurks in type"], answer: "shadow" },
  { id: 289, clues: ["Cutting tool", "Garden equipment", "Two blades", "Hedge trimming", "Like big scissors"], answer: "shears" },
  { id: 290, clues: ["Mountain guide", "Himalayan expert", "Everest helper", "Nepal native", "Carries supplies"], answer: "sherpa" },
  { id: 291, clues: ["Protective cover", "Blocks attacks", "Captain America's", "Defense device", "Coat of arms"], answer: "shield" },
  { id: 292, clues: ["Cold trembling", "Body shaking", "Fear response", "Spine tingling", "Winter reaction"], answer: "shiver" },
  { id: 293, clues: ["Get smaller", "Reduce in size", "Clothes in dryer", "Psychiatrist slang", "Budget cuts"], answer: "shrink" },
  { id: 294, clues: ["Communication sign", "Traffic light", "Radio wave", "Hand gesture", "Turn type car"], answer: "signal" },
  { id: 295, clues: ["Precious metal", "Shiny grey", "Second place", "Jewelry material", "Screen type"], answer: "silver" },
  { id: 296, clues: ["Not complex", "Easy to do", "Basic design", "Uncomplicated", "Plain and clear"], answer: "simple" },
  { id: 297, clues: ["Cooking sound", "Hot pan noise", "Frying food", "Steak on grill", "Marketing buzz"], answer: "sizzle" },
  { id: 298, clues: ["Quick drawing", "Rough outline", "Pencil art", "Comedy show", "Design draft"], answer: "sketch" },
  { id: 299, clues: ["Arm covering", "Shirt part", "Long or short", "Card up this", "Record type"], answer: "sleeve" },
  { id: 300, clues: ["Not rough", "Even surface", "Silky texture", "Jazz type", "Operator type"], answer: "smooth" },
  { id: 301, clues: ["Expert shooter", "Long-range aim", "Hidden position", "Precision marksman", "Military role"], answer: "sniper" },
  { id: 302, clues: ["Football sport", "Kick the ball", "World Cup game", "Goals and saves", "Eleven players"], answer: "soccer" },
  { id: 303, clues: ["Electrical outlet", "Plug goes in", "Eye holder", "Wrench type", "Wall fixture"], answer: "socket" },
  { id: 304, clues: ["Deep sadness", "Grief felt", "Heavy heart", "Mourning emotion", "Tears of type"], answer: "sorrow" },
  { id: 305, clues: ["Origin point", "Information root", "Where it starts", "Open type code", "Energy provider"], answer: "source" },
  { id: 306, clues: ["Thinly scattered", "Not dense", "Few and far", "Minimal amount", "Lacking plenty"], answer: "sparse" },
  { id: 307, clues: ["Coiling shape", "Winding pattern", "Notebook binding", "Staircase type", "Going downward"], answer: "spiral" },
  { id: 308, clues: ["Water spray", "Diving sound", "Pool entry", "Make a type", "Color added"], answer: "splash" },
  { id: 309, clues: ["Said aloud", "Verbal words", "Out loud type", "Not written", "Softly or loudly"], answer: "spoken" },
  { id: 310, clues: ["Absorbs water", "Cleaning tool", "Sea creature", "Kitchen item", "Bob is square"], answer: "sponge" },
  { id: 311, clues: ["Bouncy coil", "Season after winter", "Water source", "Jump upward", "Mattress part"], answer: "spring" },
  { id: 312, clues: ["Sudden storm", "Violent wind", "Brief tempest", "Sea danger", "Heavy rain burst"], answer: "squall" },
  { id: 313, clues: ["Not changing", "Horse shelter", "Steady state", "Barn building", "Firm foundation"], answer: "stable" },
  { id: 314, clues: ["Stone figure", "Monument art", "Liberty type", "Stands still", "Garden decoration"], answer: "statue" },
  { id: 315, clues: ["Firm and stable", "Constant pace", "Not shaking", "Rock type", "Ready and type"], answer: "steady" },
  { id: 316, clues: ["Sewing loop", "Thread work", "Knitting unit", "Side pain", "In time saves nine"], answer: "stitch" },
  { id: 317, clues: ["Taken illegally", "Theft result", "Not rightfully owned", "Base in baseball", "Missing item"], answer: "stolen" },
  { id: 318, clues: ["Flowing water", "Small river", "Online viewing", "Steady flow", "Consciousness type"], answer: "stream" },
  { id: 319, clues: ["Very firm rules", "No exceptions", "Demanding standard", "Disciplined approach", "Parent type"], answer: "strict" },
  { id: 320, clues: ["Hit forcefully", "Worker walkout", "Bowling perfect", "Lightning does", "Three type out"], answer: "strike" },
  { id: 321, clues: ["Thin cord", "Music element", "Tie things up", "Cheese type", "Theory of everything"], answer: "string" },
  { id: 322, clues: ["Leisurely walk", "Casual pace", "Park activity", "Easy going", "Sunday type"], answer: "stroll" },
  { id: 323, clues: ["Creative space", "Art workshop", "Recording room", "Apartment type", "Movie company"], answer: "studio" },
  { id: 324, clues: ["Turn in work", "Send for review", "Yield to authority", "Form button", "Application step"], answer: "submit" },
  { id: 325, clues: ["Very quick", "Without warning", "Unexpected event", "Abrupt change", "Death type"], answer: "sudden" },
  { id: 326, clues: ["Mountain top", "Peak point", "Leaders meeting", "Highest level", "Conference type"], answer: "summit" },
  { id: 327, clues: ["Evening sky", "Day's end", "Orange horizon", "Beautiful view", "Opposite sunrise"], answer: "sunset" },
  { id: 328, clues: ["Provide goods", "Stock available", "Chain management", "Demand partner", "Teacher needs"], answer: "supply" },
  { id: 329, clues: ["Toggle device", "Change over", "Light control", "Nintendo console", "Bait and type"], answer: "switch" },
  { id: 330, clues: ["Represents something", "Icon or sign", "Status marker", "Peace type", "Chemical notation"], answer: "symbol" },
  { id: 331, clues: ["Flat computer", "Stone slab", "Medicine form", "Drawing device", "iPad type"], answer: "tablet" },
  { id: 332, clues: ["Football move", "Deal with issue", "Fishing gear", "Take on task", "Bring down"], answer: "tackle" },
  { id: 333, clues: ["Makes clothes", "Custom fitting", "Alters garments", "Sewing expert", "Swift singer"], answer: "tailor" },
  { id: 334, clues: ["Knotted mess", "Twisted cords", "Hair problem", "Disney movie", "Fishing line"], answer: "tangle" },
  { id: 335, clues: ["Aim at this", "Bullseye center", "Goal or objective", "Retail store", "Practice range"], answer: "target" },
  { id: 336, clues: ["Small drinking vessel", "Holds hot beverage", "Saucer partner", "Porcelain ware", "Storm in a"], answer: "teacup" },
  { id: 337, clues: ["Sacred building", "Worship place", "Side of head", "Ancient ruins", "Indiana Jones"], answer: "temple" },
  { id: 338, clues: ["Soft and gentle", "Loving care", "Meat quality", "Legal type", "Chicken strips"], answer: "tender" },
  { id: 339, clues: ["Racket sport", "Court game", "Love means zero", "Grand Slam", "Ball is fuzzy"], answer: "tennis" },
  { id: 340, clues: ["Need for water", "Dry mouth", "Craving liquid", "Desert feeling", "Knowledge type"], answer: "thirst" },
  { id: 341, clues: ["Sewing strand", "Thin fiber", "Online discussion", "Needle partner", "Hanging by a"], answer: "thread" },
  { id: 342, clues: ["Exciting rush", "Adrenaline surge", "Roller coaster", "Heart racing", "Seeker type"], answer: "thrill" },
  { id: 343, clues: ["Royal seat", "King sits here", "Game of type", "Power symbol", "Heir to the"], answer: "throne" },
  { id: 344, clues: ["Building wood", "Logged trees", "Construction material", "Falling tree warning", "Frame houses"], answer: "timber" },
  { id: 345, clues: ["Thin paper", "Wipes nose", "Body cells", "Soft sheets", "Box on table"], answer: "tissue" },
  { id: 346, clues: ["Switch on off", "Button type", "Alternate state", "Coat fastener", "Settings control"], answer: "toggle" },
  { id: 347, clues: ["Red fruit", "Salad ingredient", "Ketchup source", "Vine growing", "Sauce base"], answer: "tomato" },
  { id: 348, clues: ["Mouth muscle", "Taste organ", "Language spoken", "Sticks out", "Mother type"], answer: "tongue" },
  { id: 349, clues: ["Award prize", "Won in competition", "Gold cup", "Display case", "Participation type"], answer: "trophy" },
  { id: 350, clues: ["Skipping school", "Absent student", "Playing hooky", "Officer checks", "Unexcused absence"], answer: "truant" },
  { id: 351, clues: ["Underground passage", "Dug through mountain", "Train goes through", "Light at end", "Carpal type"], answer: "tunnel" },
  { id: 352, clues: ["Shelled reptile", "Moves slowly", "Lives in water", "Ninja type teen", "Carries its home"], answer: "turtle" },
  { id: 353, clues: ["Open up flat", "Reveal story", "Spread outward", "Events do this", "Map or letter"], answer: "unfold" },
  { id: 354, clues: ["One of a kind", "Unlike any other", "Special quality", "Rare find", "Truly original"], answer: "unique" },
  { id: 355, clues: ["Open a lock", "Gain access", "Phone security", "Key turns", "Achievement type"], answer: "unlock" },
  { id: 356, clues: ["Relax and rest", "Release tension", "End of day", "Coil loosens", "Decompress time"], answer: "unwind" },
  { id: 357, clues: ["Make current", "Software patch", "Latest version", "News bulletin", "Refresh info"], answer: "update" },
  { id: 358, clues: ["Cheerful mood", "Positive attitude", "Happy music", "Optimistic vibe", "Lively tempo"], answer: "upbeat" },
  { id: 359, clues: ["Low land area", "Between mountains", "River runs through", "Silicon type", "Green and lush"], answer: "valley" },
  { id: 360, clues: ["Property destroyer", "Graffiti maker", "Criminal damage", "Ruins things", "Public menace"], answer: "vandal" },
  { id: 361, clues: ["Soft fabric", "Luxurious texture", "Rich material", "Elvis type", "Smooth to touch"], answer: "velvet" },
  { id: 362, clues: ["Seller of goods", "Street merchant", "Market stall", "Software provider", "Food truck"], answer: "vendor" },
  { id: 363, clues: ["Ship or container", "Holds contents", "Blood type body", "Sailing craft", "Drinking type"], answer: "vessel" },
  { id: 364, clues: ["Harmed person", "Crime target", "Unfortunate one", "Needs help", "Circumstance of"], answer: "victim" },
  { id: 365, clues: ["Ability to see", "Future plan", "Eye function", "20/20 type", "Board of type"], answer: "vision" },
];

// Epoch: April 4 2026 midnight local time (Puzzle #1 = April 4, 2026)
const EPOCH = new Date(2026, 3, 4).getTime();

function getDayIndex(): number {
  const now = Date.now();
  const dayMs = 86400000;
  const daysSinceEpoch = Math.floor((now - EPOCH) / dayMs);
  return ((daysSinceEpoch % PUZZLE_POOL.length) + PUZZLE_POOL.length) % PUZZLE_POOL.length;
}

export function getDailyPuzzle(): Puzzle {
  const idx = getDayIndex();
  return { ...PUZZLE_POOL[idx], id: Math.floor((Date.now() - EPOCH) / 86400000) + 1 };
}

/** Get a specific puzzle by its ID (1-based day number) */
export function getPuzzleById(puzzleId: number): Puzzle {
  const idx = ((puzzleId - 1) % PUZZLE_POOL.length + PUZZLE_POOL.length) % PUZZLE_POOL.length;
  return { ...PUZZLE_POOL[idx], id: puzzleId };
}

/** Get all archive puzzles (past daily + sample) */
export function getArchivePuzzles(): Puzzle[] {
  const currentId = getDailyPuzzle().id;
  const puzzles: Puzzle[] = [];

  // Past daily puzzles
  for (let id = 1; id < currentId; id++) {
    puzzles.push(getPuzzleById(id));
  }

  // 5 sample puzzles with negative IDs so they don't conflict
  const samplePuzzles: Puzzle[] = [
    { id: -1, clues: ["Keeps food cold", "Kitchen appliance", "Has shelves", "Door has magnets", "Next to freezer"], answer: "fridge" },
    { id: -2, clues: ["Mythical beast", "Breathes fire", "Has wings", "Scales covered", "Slayed by knights"], answer: "dragon" },
    { id: -3, clues: ["Garden beauty", "Has petals", "Bees visit", "Given as gift", "Bouquet piece"], answer: "flower" },
    { id: -4, clues: ["String instrument", "Six strings", "Played with picks", "Rock and roll", "Acoustic or electric"], answer: "guitar" },
    { id: -5, clues: ["Shelled reptile", "Moves slowly", "Lives in water", "Ninja type teen", "Carries its home"], answer: "turtle" },
  ];

  return [...puzzles, ...samplePuzzles];
}

// Keep for backward compat
export const DAILY_PUZZLE = getDailyPuzzle();

/** Returns ms until the next local midnight */
export function msUntilNextDay(): number {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return tomorrow.getTime() - now.getTime();
}

export interface GameStats {
  gamesPlayed: number;
  wins: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: number[];
}

export function loadStats(): GameStats {
  try {
    const raw = localStorage.getItem("clueday-stats");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.guessDistribution) parsed.guessDistribution = [0, 0, 0, 0, 0, 0];
      while (parsed.guessDistribution.length < 6) parsed.guessDistribution.push(0);
      return parsed;
    }
  } catch {}
  return { gamesPlayed: 0, wins: 0, currentStreak: 0, maxStreak: 0, guessDistribution: [0, 0, 0, 0, 0, 0] };
}

export function saveStats(stats: GameStats) {
  localStorage.setItem("clueday-stats", JSON.stringify(stats));
}

export function hasPlayedToday(): boolean {
  const last = localStorage.getItem("clueday-last-played");
  if (!last) return false;
  return last === getDailyPuzzle().id.toString();
}

export function markPlayedToday() {
  localStorage.setItem("clueday-last-played", getDailyPuzzle().id.toString());
}

export interface GameResult {
  won: boolean;
  cluesUsed: number;
  mistakes: number;
  guesses: { letters: string[]; colors: string[] }[];
  puzzleId: number;
  revealedCount: number;
}

export function saveGameResult(result: GameResult) {
  localStorage.setItem("clueday-last-result", JSON.stringify(result));
}

export function loadGameResult(): GameResult | null {
  try {
    const raw = localStorage.getItem("clueday-last-result");
    if (!raw) return null;
    const result = JSON.parse(raw) as GameResult;
    if (result.puzzleId !== getDailyPuzzle().id) return null;
    return result;
  } catch {}
  return null;
}

export function markPuzzleAttempted(puzzleId: number) {
  try {
    const raw = localStorage.getItem("clueday-attempted");
    const attempted: number[] = raw ? JSON.parse(raw) : [];
    if (!attempted.includes(puzzleId)) {
      attempted.push(puzzleId);
      localStorage.setItem("clueday-attempted", JSON.stringify(attempted));
    }
  } catch {}
}

export function getAttemptedPuzzles(): Set<number> {
  try {
    const raw = localStorage.getItem("clueday-attempted");
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {}
  return new Set();
}

export function getResultMessage(cluesUsed: number, won: boolean): string {
  if (!won) return "Game Over";
  if (cluesUsed <= 2) return "Brilliant!";
  if (cluesUsed <= 4) return "Nice!";
  return "Phew!";
}

export function getClueColor(index: number): string {
  if (index < 2) return "hsl(var(--signal-green))";
  if (index < 4) return "hsl(var(--signal-yellow))";
  return "hsl(var(--signal-purple))";
}

export function getClueEmoji(index: number): string {
  if (index < 2) return "🟦";
  if (index < 4) return "🟧";
  return "🟪";
}
