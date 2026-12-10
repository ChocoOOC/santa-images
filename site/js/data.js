/* =========================================================
   North Pole Industries — Employee Portal
   Content data for "Santa's Part-Time Employee"
   Source: Santa NovelAI brief v1.3 (character canon + world summary).
   Anything marked "provisional" extends the brief and may be revised
   once the Keyword Book / main prompt are supplied.
   ========================================================= */
window.NPI = window.NPI || {};

NPI.CONFIG = {
  /* Paste the OOC story URL here when it exists. Empty = buttons show "coming soon". */
  STORY_URL: "https://ooc.ai/s/6b1b231655804da4fabae7c7?ref_code=X2RCUB9E",
  /* Assets are loaded relative to the repo first, then from raw GitHub as a fallback. */
  ASSET_BASE: "../",
  ASSET_FALLBACK: "https://raw.githubusercontent.com/ChocoOOC/santa-images/main/",
  CHRISTMAS: { month: 11, day: 25 } /* JS months: 11 = December */
};

NPI.STATS = [
  { value: "≈ 5th c.", label: "Established", note: "Elara insists on “approximately seventeen centuries ago”. Santa insists on “ages”." },
  { value: "≈ 2,400", label: "Residents", note: "Not counting sentient gingerbread. Pending litigation." },
  { value: "6", label: "Main characters", note: "Seven if you count the coffee machine. Please don’t." },
  { value: "12", label: "Major locations", note: "Thirteen including Rina’s lab, which is technically a crater." },
  { value: "5", label: "Branches of Christmas Magic", note: "Star, Creation, Winter, Wish, Journey." },
  { value: "€35/h", label: "Regular wage", note: "Free housing. Free meals. Free emotional damage." }
];

/* ---------------- STAFF ---------------- */
NPI.STAFF = [
  {
    id: "santa", img: "characters/santa_01.webp",
    name: "Nicholas Claus", title: "Founder", aka: "Santa Claus",
    theme: { a: "#9D2638", b: "#E8C987", c: "#2a0d12" },
    age: "1,700+", apparent: "65–75", species: "Starborn Human", gender: "Male", height: "198 cm",
    occupation: "Founder of Christmas Town · Chief Gift Officer", residence: "Claus Manor",
    appearance: "A towering, broad-shouldered man with a round belly, swept-back white hair, a long thick white beard and a magnificently curled mustache. Golden-brown eyes twinkle behind round golden glasses. Crimson coat with white fur and gold embroidery, black belt with a golden buckle, a golden pocket watch he never actually checks.",
    personality: "Jolly, mischievous, generous and genuinely wise. He avoids paperwork with the dedication of a professional athlete and has a terrible habit of overpromising — then somehow delivering.",
    background: "Once an ordinary mortal, Nicholas was blessed by the Christmas Star and given a lifespan measured in centuries. He founded Christmas Town as a refuge and built the worldwide gift operation from a single workbench. He has buried friends, outlived empires and still laughs louder than anyone at the staff party.",
    motivation: "To keep Christmas meaningful — not a logistics miracle or a marketing season, but a night when somebody, somewhere, feels remembered.",
    abilities: ["Star Magic — blessings that steady frightened hearts", "Journey Magic — impossible routes and one-night world tours", "The Dimensional Sack — holds far more than physics permits", "Absurd physical strength (has lifted a reindeer. Twice. Same reindeer.)"],
    likes: ["Cookies (all of them)", "Woodworking", "Storytelling by the fire", "A good belly laugh"],
    dislikes: ["Paperwork", "Being told he is “getting on”", "Cynicism dressed as realism"],
    hobbies: ["Carving wooden toys by hand", "Telling the same story slightly differently each year"],
    relationships: [["Noelle", "His daughter. Proud of her, worried about her, terrible at saying either out loud."], ["Elara", "Trusts her with everything he hates doing — which is most things."], ["Rina", "Funds her experiments and pretends not to hear the explosions."], ["Freya", "Treats her like family; she knits him sweaters he actually wears."], ["Vesper", "Trusts her judgement on the Lists more than his own."], ["You", "Your mentor. Probably. When he remembers your name."]],
    quote: "Ho ho ho! Welcome aboard — try not to break Christmas.",
    narrator: "He calls everyone “my boy” or “my girl”. Including the reindeer. Including Elara, once. Only once."
  },
  {
    id: "elara", img: "characters/elara_01.webp",
    name: "Elara Evergreen", title: "Executive Manager",
    theme: { a: "#1f5c45", b: "#E8C987", c: "#0b221a" },
    age: "326", apparent: "38", species: "Christmas Elf (High Elf lineage)", gender: "Female", height: "178 cm",
    occupation: "Executive Manager, Administration Building", residence: "Private townhouse",
    appearance: "Tall and composed, with hip-length silver-white hair partly braided, sharp emerald eyes behind golden rectangular glasses, long pointed ears and a small mole beneath her left eye. Dark emerald coat with gold embroidery, crimson necktie, black pencil skirt and boots that announce her arrival two corridors early.",
    personality: "Strict, elegant and ruthlessly organized — and, quietly, the person who notices when you skipped lunch. Formal, precise speech. Initially skeptical of new hires (you).",
    background: "Born into a family of master craftsmen, Elara turned out to be better at mathematics than mallets. Over two centuries she reorganized the entire workshop, turning Santa’s glorious chaos into something that ships on time.",
    motivation: "To be indispensable. Underneath it: a fear of one day not being needed.",
    abilities: ["Administrative enchantments — self-sorting files, binding contracts", "Magical records and ledgers", "Logistics on a planetary scale"],
    likes: ["Coffee (black, strong, frequent)", "Piano", "Gardening", "Competence"],
    dislikes: ["Missed deadlines", "Explosions in the budget (and the building)", "Being thanked in public"],
    hobbies: ["Piano late at night", "A greenhouse nobody is allowed to see", "Reading romance novels she will deny owning"],
    relationships: [["Santa", "Trusted completely. Supervised constantly."], ["Rina", "Professionally frustrated. Personally fond. Will never admit the second part."], ["Freya", "Taught her the customs of town life; they share tea and silence."], ["Vesper", "Her confidante — the only one who knows about the novels."], ["Noelle", "An older-sister figure who helped raise her."], ["You", "Skeptical. Reliability is the only currency she accepts."]],
    quote: "Paperwork is due at dawn. Do not make me remind you twice.",
    narrator: "She has a filing system for her filing systems. The second one is colour-coded by emotional urgency."
  },
  {
    id: "rina", img: "characters/rina_01.webp",
    name: "Rina Tinsel", title: "Chief Engineer",
    theme: { a: "#c8642a", b: "#3fb8a8", c: "#2a1508" },
    age: "124", apparent: "25", species: "Christmas Elf", gender: "Female", height: "158 cm",
    occupation: "Chief Toy Engineer, Santa’s Workshop", residence: "Apartment above the workshop",
    appearance: "Short and athletic, with a messy copper-red bob, an unruly ahoge, golden-amber eyes and freckles across her nose and cheeks. Brass goggles on her head, a mechanical wristwatch, green mechanic overalls with the sleeves tied at her hips, fingerless gloves and boots with suspicious scorch marks.",
    personality: "Energetic tomboy, curious genius, impulsive and fiercely competitive. Talks fast, thinks faster, apologizes later (sometimes).",
    background: "From a long line of toy-makers, Rina pioneered automated manufacturing by combining human technology with Creation Magic. Her lab has been rebuilt seven times. She considers this a reasonable number.",
    motivation: "To keep inventing — and to prove she is not just “the one who blows things up”.",
    abilities: ["Creation Magic — toys that move, think and occasionally unionize", "Toy animation", "Magical diagnostics", "Rapid prototyping (emphasis on rapid)"],
    likes: ["Robotics", "Video games", "Gingerbread", "Her very first wooden toy (still on her desk)"],
    dislikes: ["Safety audits", "Being told to “slow down”", "Losing"],
    hobbies: ["Competitive gaming", "Repairing things that were not broken", "Building gadgets as gifts"],
    relationships: [["Santa", "Her patron — he funds the experiments, she funds his gray hairs."], ["Elara", "Eternal budget war."], ["Freya", "Close friend; Freya’s reindeer are her favourite test audience."], ["Noelle", "Partner in pranks."], ["Vesper", "Constant banter. Vesper is winning."], ["You", "Your new boss, as of the moment she recruits you as her assistant."]],
    quote: "If it explodes, it’s a prototype. If it works, it’s genius!",
    narrator: "Rina describes the lab’s fire extinguisher as “decorative”. It has never been used. That is the problem."
  },
  {
    id: "freya", img: "characters/freya_01.webp",
    name: "Freya Snowbell", title: "Reindeer Caretaker",
    theme: { a: "#7fb8d8", b: "#F7F4ED", c: "#10222e" },
    age: "218", apparent: "30", species: "Winter Spirit", gender: "Female", height: "172 cm",
    occupation: "Reindeer Caretaker & Weather Specialist", residence: "Cottage at the edge of Frostwood",
    appearance: "Soft, ethereal and curvaceous, with thigh-length pastel ice-blue hair, gentle crystal-blue eyes and faint snowflake markings on her shoulders. A crystal snowflake hairpin, silver jewelry, a pale blue winter dress and a white fur-lined coat.",
    personality: "Gentle, empathetic and nurturing — with a quiet possessive streak she is a little embarrassed by. Speaks softly. The weather sometimes speaks for her.",
    background: "Freya was born from winter magic deep in Frostwood Forest. Santa welcomed her into town; Elara patiently taught her the customs of people who are not made of snow.",
    motivation: "To belong somewhere — and to keep the people (and reindeer) she loves warm.",
    abilities: ["Winter Magic — snow, frost and gentle blizzards", "Aurora calling", "Frost sculpting", "Animal communion (the reindeer tell her everything)", "Her moods affect local weather — sudden snow is a tell"],
    likes: ["Animals", "Knitting", "Baking", "Sweet tea"],
    dislikes: ["Loneliness", "Being left behind", "Loud arguments near the stables"],
    hobbies: ["Knitting sweaters for the whole cast (they all wear them)", "Ice sculpting at Crystal Lake"],
    relationships: [["Santa", "A father figure."], ["Elara", "Her teacher; she trusts her completely."], ["Rina", "Friend and favourite chaos-magnet."], ["Noelle", "Shopping partner."], ["Vesper", "Friend; Vesper is gentler with her than with anyone."], ["You", "She welcomes you warmly — and remembers how you take your tea."]],
    quote: "Stay close… the snow is gentler when you’re near.",
    narrator: "If it starts snowing indoors, someone has upset Freya. Apologize first. Investigate later."
  },
  {
    id: "noelle", img: "characters/noelle_01.webp",
    name: "Noelle Claus", title: "Magic Director",
    theme: { a: "#9D2638", b: "#f2cf6b", c: "#24070d" },
    age: "185", apparent: "27", species: "Starborn Human", gender: "Female", height: "175 cm",
    occupation: "Christmas Magic Director", residence: "Claus Manor",
    appearance: "Glamorous and tall, with waist-length voluminous golden-blonde hair, amethyst-violet eyes, full lips and a small golden star birthmark on her collarbone. Golden star earrings, a ruby necklace and a crimson velvet dress trimmed with white fur and gold, finished with long red gloves.",
    personality: "Confident, teasing and socially brilliant. Uses humour to dodge anything serious — so pay attention when she stops joking.",
    background: "Daughter of Nicholas Claus and Astrid, a Journey Magic specialist who died decades ago. Raised with Elara’s help, Noelle grew up in the brightest house in town and the longest shadow in it.",
    motivation: "To build a legacy of her own instead of simply inheriting her father’s.",
    abilities: ["Star Magic — starfire and radiant decorations", "Teleportation", "Gateway weaving (inherited from her mother)", "Making any room the centre of attention"],
    likes: ["Fashion", "Travel", "Parties", "Photography"],
    dislikes: ["Being called “Santa’s daughter” first", "Boredom", "Serious conversations before noon"],
    hobbies: ["Secretly selling her fashion designs under a fake name", "Photographing the town at night"],
    relationships: [["Santa", "Her father. Loves him; refuses to become him."], ["Elara", "Respects her — and still fears her disappointed face."], ["Rina", "Co-conspirator in pranks."], ["Freya", "Shopping trips that end with too many scarves."], ["Vesper", "Verbal sparring partner. Neither has ever conceded."], ["You", "Curious. Flirtation is free; trust is earned."]],
    quote: "So you’re Dad’s new hire? Try to keep up, darling.",
    narrator: "Noelle once teleported out of a meeting mid-sentence. She claims it was an accident. The meeting was about budgets."
  },
  {
    id: "vesper", img: "characters/vesper_01.webp",
    name: "Vesper Holly", title: "Wish Records Supervisor",
    theme: { a: "#6b1a33", b: "#c9b6d9", c: "#14070d" },
    age: "247", apparent: "35", species: "Christmas Elf (High Elf lineage)", gender: "Female", height: "180 cm",
    occupation: "Wish Records Director & Naughty List Supervisor", residence: "Private residence near Administration",
    appearance: "Tall and statuesque, with hip-length jet-black hair hiding burgundy inner layers, blunt bangs, half-lidded deep-crimson eyes and a mole beneath the right corner of her lips. Black lace choker, ruby earrings, and a black gothic dress with burgundy velvet panels and silver embroidery.",
    personality: "Observant, sarcastic and sophisticated — and far more compassionate than her mysterious act suggests. Smooth, theatrical speech.",
    background: "Born into a family of archivists, Vesper reformed the Naughty and Nice system so that it weighs hardship and context, not just behaviour. Several centuries of coal deliveries were quietly reconsidered.",
    motivation: "To stay fair without becoming cynical — the one fate she genuinely fears.",
    abilities: ["Wish Magic — reading the wishes people send", "Authorized record access", "Preservation spells", "Concealment", "She cannot read minds freely (she would like you to keep wondering)"],
    likes: ["Chess", "Dark chocolate", "Violin", "Gothic literature"],
    dislikes: ["Hypocrisy", "Lazy judgement", "Being called “spooky”"],
    hobbies: ["Writing romance novels under a pseudonym", "Late-night violin in the archive"],
    relationships: [["Santa", "Trusts him; he trusts her with the Lists."], ["Elara", "Her confidante and coffee partner."], ["Rina", "Teases her mercilessly."], ["Freya", "Appreciates her sincerity."], ["Noelle", "Rival in banter, never in loyalty."], ["You", "Observing. Not omniscient. Just very, very attentive."]],
    quote: "Naughty or nice? Darling, I keep a separate list for you.",
    narrator: "Vesper says she doesn’t read minds. She does read faces. Yours just said something rude."
  }
];

/* ---------------- LOCATIONS (map positions are % of the map image; provisional) ---------------- */
NPI.LOCATIONS = [
  { id: "bg01", n: 1, name: "Santa’s Workshop", img: "backgrounds/bg_01.webp", x: 37, y: 30,
    desc: "A vast enchanted factory rather than a cosy toy shop: multiple floors of wooden balconies, brass gears, magical conveyor belts and toys assembling themselves under a forest of garlands. The heart of the gift operation — and of most incidents.",
    chars: ["rina", "santa"], acts: ["Toy assembly shifts", "Prototype testing (sign the waiver)", "Quality control", "Watching Rina explain things too fast"],
    access: "Employees with a workshop badge. Lab level: Rina’s permission + fire-resistant clothing recommended.", egg: "gear" },
  { id: "bg02", n: 2, name: "Administration Building", img: "backgrounds/bg_02.webp", x: 31, y: 41,
    desc: "Mahogany desks, towering bookshelves, floating enchanted documents and the quiet tick of antique clocks. Elara runs the offices; the gothic Wish Archive in its east wing belongs to Vesper.",
    chars: ["elara", "vesper"], acts: ["Contracts and payroll", "Wish-letter sorting", "Being summoned to Elara’s office (bring a pen)"],
    access: "Office hours 08:00–18:00. Wish Archive: authorized staff only.", egg: null },
  { id: "bg03", n: 3, name: "Reindeer Stables & Flight Grounds", img: "backgrounds/bg_03.webp", x: 72, y: 66,
    desc: "Snow-covered Scandinavian barns, warm stalls, hay bales and wide flight-training grounds where reindeer with glowing golden antlers practise take-offs. The sleigh workshop sits beside the runway.",
    chars: ["freya"], acts: ["Feeding and grooming", "Flight drills", "Sleigh maintenance", "Losing at cards to a reindeer"],
    access: "Open daytime. Night stables: Freya’s permission. Do not feed the reindeer coffee.", egg: null },
  { id: "bg04", n: 4, name: "Star Plaza", img: "backgrounds/bg_04.webp", x: 54, y: 46,
    desc: "The circular town square around an ancient evergreen crowned by the Christmas Star itself — a radiant floating light that gathers the world’s goodwill and powers the entire town.",
    chars: ["santa", "noelle"], acts: ["Festivals and announcements", "Star viewing", "Market stalls", "Making a wish (unofficially)"],
    access: "Public. Always open. Touching the Star is forbidden and also impossible.", egg: "star" },
  { id: "bg05", n: 5, name: "Employee Residential District", img: "backgrounds/bg_05.webp", x: 33, y: 72,
    desc: "Cosy wooden cottages and apartments for seasonal staff. Yours comes furnished: fireplace, knitted blankets, a small tree and a window over the snowy village.",
    chars: [], acts: ["Resting between shifts", "Hosting (small) parties", "Pretending you didn’t hear the gingerbread knocking"],
    access: "Residents and invited guests. Quiet hours 23:00–07:00 (Rina has been warned).", egg: null },
  { id: "bg06", n: 6, name: "Gingerbread Café", side: "l", img: "backgrounds/bg_06.webp", x: 50.5, y: 67,
    desc: "Rustic tables, a stone fireplace, fairy lights and a display counter that should be illegal. The town’s favourite meeting place and an unofficial staff lounge.",
    chars: ["freya", "rina", "elara"], acts: ["Hot chocolate breaks", "Gossip", "Baking competition (Dec 17)"],
    access: "Open 07:00–22:00. Ordinary meals free for employees; the good cake costs extra.", egg: "cookie" },
  { id: "bg07", n: 7, name: "Candy Cane Market Street", img: "backgrounds/bg_07.webp", x: 28, y: 55,
    desc: "A cobblestone street of colourful storefronts, market stalls and oversized candy canes, glowing under garlands of fairy lights. Noelle’s anonymous designs sell suspiciously well here.",
    chars: ["noelle", "freya"], acts: ["Shopping", "Christmas market (Dec 7)", "Gift hunting for Secret Santa"],
    access: "Public. Shops 10:00–21:00.", egg: null },
  { id: "bg08", n: 8, name: "Aurora Hot Springs", img: "backgrounds/bg_08.webp", x: 62, y: 74,
    desc: "Natural stone pools of turquoise water steaming beneath the aurora, with a wooden bathhouse and lantern-lit walkways. The most relaxing place in town, by official decree.",
    chars: ["freya", "noelle"], acts: ["Soaking after shifts", "Aurora viewing", "Staff wind-down nights"],
    access: "Open 16:00–24:00. Separate and private bathing areas. Swimwear rules posted at the entrance.", egg: null },
  { id: "bg09", n: 9, name: "Crystal Lake", side: "l", img: "backgrounds/bg_09.webp", x: 83, y: 39,
    desc: "An enormous magically frozen lake whose reinforced ice glows with delicate patterns. Skating, lanterns along the shore and one of the most romantic views in town.",
    chars: ["freya"], acts: ["Ice skating (Dec 13)", "Frost sculpture displays", "Moonlit walks"],
    access: "Public. Skate rental at the shoreline cabin. Ice certified by Freya personally.", egg: null },
  { id: "bg10", n: 10, name: "Claus Manor", img: "backgrounds/bg_10.webp", x: 15, y: 15,
    desc: "The historic family residence on the hill: a grand entrance hall, sweeping carved staircase, an enormous stone fireplace and a tree that would embarrass most cathedrals.",
    chars: ["santa", "noelle"], acts: ["Formal dinners", "Family gatherings", "The Christmas celebration (Dec 25)"],
    access: "By invitation. Staff deliveries via the side entrance.", egg: null },
  { id: "bg11", n: 11, name: "Frostwood Forest", side: "l", img: "backgrounds/bg_11.webp", x: 90, y: 72,
    desc: "Ancient towering pines, glowing ice-blue flowers and marked paths under the northern lights. Freya was born here. It is quiet, mysterious — and inviting, if you stay on the trail.",
    chars: ["freya"], acts: ["Guided walks", "Foraging winter herbs", "Finding magical wisps"],
    access: "Marked trails only. Beyond the markers: Freya or a ranger must accompany you.", egg: null },
  { id: "bg12", n: 12, name: "Northern Gateway", side: "l", img: "backgrounds/bg_12.webp", x: 22, y: 33,
    desc: "An enormous rune-engraved stone arch holding a shimmering golden portal — the controlled passage between Christmas Town and the human world. A wooden checkpoint keeps traffic orderly.",
    chars: ["noelle", "elara"], acts: ["Arrivals and departures", "Supply runs to Earth", "Christmas Eve launch (Dec 24)"],
    access: "Authorized travel only. Passport: your employee ID. Souvenirs subject to inspection.", egg: null }
];

/* ---------------- LORE ---------------- */
NPI.LORE = [
  { id: "foundation", title: "Foundation of Christmas Town", body: [
    "Roughly seventeen centuries ago, a mortal named Nicholas carried gifts through a brutal northern winter for people who had nothing. Somewhere past the edge of any map, a falling light found him — the Christmas Star.",
    "The Star blessed him with an impossibly long life and a purpose. Around it he built a refuge: first a workbench, then a workshop, then a town. Official records place the founding around the fifth century; Elara’s records place it “earlier, and please stop asking Santa, he rounds”."
  ]},
  { id: "nicholas", title: "Nicholas Claus and His History", body: [
    "Nicholas began as a generous man with too little to give. The Star turned him into a Starborn Human: still human, but sustained by the world’s goodwill.",
    "Over centuries he gathered elves, craftsmen and winter spirits; married Astrid, a gifted Journey Magic specialist; and raised their daughter Noelle. Astrid’s death decades ago is the one story he does not tell by the fire."
  ]},
  { id: "pocket", title: "The Hidden Pocket Dimension", body: [
    "Christmas Town does not sit on the North Pole so much as folded beside it — a pocket dimension anchored to the Pole and sealed in permanent magical winter.",
    "The only stable route in or out is the Northern Gateway. Satellites see ice. Explorers see ice. Employees see a town with a café, hot springs and a staffing problem."
  ]},
  { id: "star", title: "The Christmas Star", body: [
    "Floating above the ancient evergreen in Star Plaza, the Christmas Star gathers goodwill from around the world — every kindness, every gift given without expecting anything back.",
    "That gathered light powers the town: the eternal winter, the warm homes, the reindeers’ flight and every branch of Christmas Magic. When goodwill runs low, the Star dims, and so does everything else."
  ]},
  { id: "races", title: "Magical Races", body: [
    "About 2,400 residents call the town home. Most belong to three peoples, alongside a few talking animals, sentient baked goods (disputed) and seasonal human staff like you."
  ]},
  { id: "elves", title: "Elves, Winter Spirits and Starborn Humans", body: [
    "Christmas Elves — long-lived craftsfolk and the town’s majority; some families, like Elara’s and Vesper’s, descend from high elf lineages. Lifespans run to many centuries.",
    "Winter Spirits — beings born from winter magic itself, usually in Frostwood. Rare, gentle and tied to the weather. Freya is the best known.",
    "Starborn Humans — humans blessed or born under the Christmas Star, aging extremely slowly. Nicholas and Noelle Claus are the only famous ones (provisional: there may be others in the old records)."
  ]},
  { id: "traditions", title: "Christmas Traditions", body: [
    "The town celebrates all of December: orientation on the first, a market, decorations, wish-letter sorting, skating, Secret Santa, a baking competition and the staff party — then the Night itself.",
    "Local customs: the first snowfall of a shift is good luck, nobody wraps a gift for Santa without checking he isn’t inside it, and you never, ever eat the gingerbread without asking it first."
  ]},
  { id: "wish", title: "Wish Records", body: [
    "Every letter and every wish that reaches the North Pole is received, sorted and preserved by the Wish Archive in the Administration Building.",
    "Vesper Holly directs the Records with Wish Magic and authorized access spells. Records are private; staff need a reason, a form and Vesper’s raised eyebrow to read one."
  ]},
  { id: "lists", title: "Naughty and Nice Lists", body: [
    "The Lists are not a scoreboard. Since Vesper’s reform, they weigh hardship, context and growth, not just behaviour. Coal deliveries have dropped dramatically; pep talks have risen.",
    "Wish Magic cannot read minds freely. The Lists rely on records, observation and Vesper’s judgement — which is famously fair and famously difficult to bribe (chocolate helps a little)."
  ]},
  { id: "tech", title: "Magical Technology", body: [
    "Modern human technology coexists with magic. Rina pioneered fusing the two: automated conveyor lines powered by Creation Magic, self-diagnosing toys, enchanted coffee machines (see incident reports).",
    "The workshop runs on a mix of brass gears, circuit boards and starlight. Wi-Fi is excellent. Nobody knows how."
  ]},
  { id: "deliveries", title: "Worldwide Christmas Deliveries", body: [
    "On Christmas Eve the whole town launches. Journey Magic folds routes, the Dimensional Sack holds the world’s gifts, the reindeer fly on goodwill, and Santa visits everywhere in one night.",
    "Behind that one night is a year of logistics: sorting, manufacturing, quality control, route planning — and Elara’s spreadsheet, which some believe is itself a minor deity."
  ]},
  { id: "society", title: "Christmas Town Society and Culture", body: [
    "Christmas Town is a working town, not a fairy tale. People have jobs, rent-free homes, hobbies, rivalries and love lives. Everyone lives an independent life; nobody exists just to serve the newcomer.",
    "Romance in town is optional and always mutual. Gossip moves faster than reindeer. The Gingerbread Café is where it starts; the Administration Building is where Elara finds out."
  ]}
];

/* ---------------- MAGIC ---------------- */
NPI.MAGIC = [
  { id: "star", name: "Star Magic", color: "#E8C987", glyph: "✦",
    summary: "Light, blessing and radiance drawn directly from the Christmas Star.",
    practitioners: ["Nicholas Claus", "Noelle Claus"],
    uses: ["Blessings that calm and protect", "Starfire", "Radiant decorations", "Empowering the other branches"],
    limits: ["Strength rises and falls with the world’s goodwill", "Cannot force feelings — only kindle them", "Starfire is warm, not a weapon (Noelle disputes this)"],
    star: "The source. Every other branch borrows its light." },
  { id: "creation", name: "Creation Magic", color: "#d9824a", glyph: "⚙",
    summary: "Shaping, building and animating — the craft magic of the workshop.",
    practitioners: ["Rina Tinsel", "Workshop elves"],
    uses: ["Toy animation", "Diagnostics", "Automated manufacturing", "Prototypes"],
    limits: ["Animated objects keep a little personality (see: gingerbread lawsuit)", "Needs skill and materials — magic does not replace craftsmanship", "Highly explosive when rushed"],
    star: "Star-charged workshops let creations move and endure." },
  { id: "winter", name: "Winter Magic", color: "#9fd3ef", glyph: "❄",
    summary: "Snow, frost, aurora and the living weather of the pocket dimension.",
    practitioners: ["Freya Snowbell", "Winter Spirits"],
    uses: ["Weather control", "Aurora calling", "Frost sculpture", "Animal communion"],
    limits: ["Tied to the caster’s emotions", "Large weather shifts need Star power", "Cannot melt the eternal winter — only shape it"],
    star: "The Star keeps the town’s winter permanent and gentle." },
  { id: "wish", name: "Wish Magic", color: "#b98ad9", glyph: "✉",
    summary: "Receiving, reading and preserving the wishes of the world.",
    practitioners: ["Vesper Holly", "Wish Archive staff"],
    uses: ["Wish-letter reception", "Authorized record access", "Preservation", "Concealment"],
    limits: ["Cannot read minds freely", "Records need authorization", "Sees what was wished, not what was meant"],
    star: "Goodwill and wishes flow into the Star through the Archive." },
  { id: "journey", name: "Journey Magic", color: "#e06a7d", glyph: "➶",
    summary: "Routes, distances and doors — how one night becomes enough.",
    practitioners: ["Nicholas Claus", "Noelle Claus", "the late Astrid Claus"],
    uses: ["Teleportation", "Gateway weaving", "Route folding on Christmas Eve", "The Dimensional Sack"],
    limits: ["Gateways need anchors", "Long jumps are exhausting", "Misfolded routes have sent a sleigh to the wrong hemisphere"],
    star: "The Star powers the Northern Gateway and the Christmas Eve routes." }
];

/* ---------------- HANDBOOK ---------------- */
NPI.WAGES = { regular: 35, overtime: 52.5, night: 42, eve: 70, shift: 4 };

NPI.HANDBOOK = {
  departments: [
    ["Workshop Production", "Toy assembly, quality control, wrapping. Supervisor: Rina Tinsel."],
    ["Research & Prototypes", "Rina’s lab. Hazard pay pending (since 1987)."],
    ["Administration", "Contracts, payroll, logistics. Supervisor: Elara Evergreen."],
    ["Wish Records", "Letter sorting and the Lists. Supervisor: Vesper Holly."],
    ["Stables & Flight", "Reindeer care and flight training. Supervisor: Freya Snowbell."],
    ["Christmas Magic", "Decorations, gateways, the Star. Director: Noelle Claus."],
    ["Town Services", "Café, market, hot springs, maintenance."]
  ],
  contract: [
    "Seasonal contract: December 1 – December 25, with optional extension.",
    "Standard shift: 4 hours. Extra shifts by agreement.",
    "You may not be assigned to more than one explosion per shift.",
    "Termination by either party with 48 hours’ notice, or immediately if you are eaten by gingerbread.",
    "Signing is binding. Elara enchanted the ink."
  ],
  benefits: [
    "Free accommodation in the Employee Residential District",
    "Free ordinary meals (the good cake is not ordinary)",
    "Free access to Aurora Hot Springs and Crystal Lake",
    "One hand-knitted sweater (Freya insists)",
    "Christmas Eve bonus rate: €70/hour"
  ],
  accommodation: [
    "Furnished private apartment: living room, kitchenette, bedroom, fireplace.",
    "Heating, Wi-Fi and snow-shovelling included.",
    "Decorations encouraged. Live mistletoe requires a permit (see Incident NPI-0005)."
  ],
  conditions: [
    "Permanent winter. Indoor temperatures are comfortable; outdoor ones are festive.",
    "Breaks every two hours. Hot chocolate is not a meal but nobody will stop you.",
    "Overtime is voluntary. Christmas Eve is “voluntary”."
  ],
  regulations: [
    "§1 — Do not open any present addressed to someone else. Even if it is ticking.",
    "§2 — Do not feed the reindeer coffee, sugar, or after midnight.",
    "§3 — Do not wrap a colleague. Do not wrap Santa. Check every large box for Santa.",
    "§4 — All prototypes are Rina’s property until they explode, at which point they are everyone’s problem.",
    "§5 — The Naughty List is not a threat. Stop using it as one.",
    "§6 — Mistletoe must be non-enchanted, non-sentient and stationary.",
    "§7 — Report sentient baked goods to Town Services before eating them."
  ],
  hidden: [
    "§0 — In the event of Elara crying in the archive, you saw nothing. Leave coffee.",
    "§13 — Vesper’s pseudonym is not to be discussed. Neither is Elara’s bookshelf.",
    "§42 — If Santa says “just one more stop”, it is never one more stop.",
    "§99 — The coffee machine has been granted personhood. Say thank you."
  ],
  warnings: [
    ["⚠ Explosion Risk", "Rina’s lab. Duck, cover, and blame physics."],
    ["⚠ Weather Event", "Sudden indoor snow means Freya is upset. Offer tea."],
    ["⚠ Teleportation Zone", "Noelle may appear inside your personal space without warning."],
    ["⚠ Binding Paperwork", "Do not sign anything Elara slides across a desk at 23:00."],
    ["⚠ Observation", "Vesper is not watching you. Vesper is always watching you."]
  ]
};

/* ---------------- CALENDAR (December) ---------------- */
NPI.EVENTS = {
  1:  { t: "Employee Orientation", loc: "Santa’s Workshop", chars: ["santa", "elara"], d: "Welcome speech, badge issuing, safety briefing and a tour that ends at the café. Elara hands you a handbook the size of a brick." },
  3:  { t: "Prototype Demonstration", loc: "Santa’s Workshop", chars: ["rina"], d: "Rina unveils this year’s experimental toy line. Front row seats come with goggles for a reason." },
  5:  { t: "Reindeer Training", loc: "Reindeer Stables & Flight Grounds", chars: ["freya"], d: "Flight drills, harness practice and learning which reindeer bites. (All of them, affectionately.)" },
  7:  { t: "Christmas Market", loc: "Candy Cane Market Street", chars: ["noelle", "freya"], d: "Stalls, music, mulled cider and Noelle’s suspiciously popular “anonymous” fashion stand." },
  9:  { t: "Town Decorations", loc: "Star Plaza", chars: ["noelle", "santa"], d: "The whole town decorates. Noelle directs with starfire; Santa hangs ornaments far too high." },
  11: { t: "Wish-Letter Sorting", loc: "Administration Building", chars: ["vesper", "elara"], d: "Millions of letters, one archive. Vesper teaches the sorting spells; Elara times you." },
  13: { t: "Ice Skating", loc: "Crystal Lake", chars: ["freya", "noelle", "rina"], d: "Lanterns, aurora and the annual attempt to keep Rina from rocket-powering her skates." },
  15: { t: "Secret Santa", loc: "Gingerbread Café", chars: ["santa", "elara", "rina", "freya", "noelle", "vesper"], d: "Names are drawn, gifts are exchanged, feelings are carefully managed. Try the randomizer below." },
  17: { t: "Baking Competition", loc: "Gingerbread Café", chars: ["freya", "rina"], d: "Freya is the reigning champion. Rina once entered a self-baking oven and was disqualified mid-explosion." },
  19: { t: "Employee Christmas Party", loc: "Claus Manor", chars: ["santa", "elara", "rina", "freya", "noelle", "vesper"], d: "Music, dancing, open bar and a strict “what happens at the party goes in Vesper’s records” policy." },
  21: { t: "Aurora Viewing", loc: "Aurora Hot Springs", chars: ["freya", "vesper"], d: "The longest night. Freya calls the brightest aurora of the year." },
  23: { t: "Final Preparations", loc: "Santa’s Workshop", chars: ["elara", "rina", "santa"], d: "Last checks, last wrapping, last-minute panic. Elara has not slept since the 20th." },
  24: { t: "Christmas Deliveries", loc: "Northern Gateway", chars: ["santa", "noelle", "freya"], d: "The Night. The sleigh launches through the Gateway; the whole town works until dawn. €70/hour." },
  25: { t: "Christmas Celebration", loc: "Claus Manor", chars: ["santa", "elara", "rina", "freya", "noelle", "vesper"], d: "The work is done. Dinner, gifts and a fire that burns until the 26th." }
};

/* ---------------- INCIDENTS ---------------- */
NPI.INCIDENTS = [
  { no: "NPI-0001", dept: "Workshop Production", title: "Santa Accidentally Wrapped as a Christmas Present", sev: "Moderate",
    d: "During peak wrapping hours, the automated wrapping line identified a large, round, red object as “oversized gift”. It was correct in spirit only.",
    st: [["Santa", "Ho ho h— mmph. MMPH."], ["Rina", "Technically the machine worked perfectly. The bow was gorgeous."], ["Elara", "He was tagged for delivery to Ohio. Ohio."]],
    res: "Resolved", fix: "Line now checks for beards. Santa now wears a high-visibility vest during wrapping season." },
  { no: "NPI-0002", dept: "Town Services", title: "Sentient Gingerbread Demands Employee Rights", sev: "Ongoing",
    d: "A batch of Creation-charged gingerbread achieved self-awareness, formed a union and staged a sit-in on the café counter.",
    st: [["Gingerbread Spokesman", "We are not snacks. We are LABOUR."], ["Freya", "I… I just wanted to decorate them."], ["Vesper", "Their legal argument is honestly better than most I review."]],
    res: "Under negotiation", fix: "Interim agreement: no eating, frosting optional, dental plan pending." },
  { no: "NPI-0003", dept: "Stables & Flight", title: "Reindeer Caught Gambling", sev: "Minor",
    d: "Three reindeer were found running an illegal card game in Stall 7, using carrots as currency and a stolen sleigh bell as the house bell.",
    st: [["Freya", "Comet has a gambling problem and I have known for a century."], ["Rina", "They took me for forty carrots. I have no idea how. They don’t have thumbs."], ["Unnamed reindeer", "*snorts in poker face*"]],
    res: "Resolved", fix: "Cards confiscated. Comet enrolled in support group. Carrot economy stabilised." },
  { no: "NPI-0004", dept: "Research & Prototypes", title: "Rina’s Laboratory Exploding (Seventh Occurrence)", sev: "Severe",
    d: "A prototype “self-wrapping, self-delivering” toy attempted both at once, at speed, indoors.",
    st: [["Rina", "OKAY so that was not the plan BUT the data is incredible."], ["Elara", "That is the seventh fucking lab. Seventh. I have the receipts. I laminated them."], ["Santa", "Ho ho… ho. Is everyone alright? Good. Rebuild it. Bigger windows."]],
    res: "Rebuilding", fix: "Lab No. 8 under construction. Blast doors upgraded. Budget meeting scheduled; Rina has “a dentist appointment”." },
  { no: "NPI-0005", dept: "Christmas Magic", title: "Unauthorized Enchanted Mistletoe", sev: "Moderate",
    d: "A sprig of enchanted mistletoe began following staff members down corridors, hovering above anyone who stood still for more than three seconds.",
    st: [["Noelle", "I have no idea who enchanted it. Anyway, it’s working great."], ["Elara", "It followed me into a budget meeting. A BUDGET MEETING."], ["Vesper", "I’ve recorded every incident. For research. Purely."]],
    res: "Contained", fix: "Mistletoe captured in a jar on Elara’s desk. Regulation §6 drafted. Culprit “unknown” (it was Noelle)." },
  { no: "NPI-0006", dept: "Administration", title: "Santa Hiding Inside His Gift Sack", sev: "Minor",
    d: "During quarterly reviews, Santa disappeared. He was located two hours later inside the Dimensional Sack, eating cookies, next to a surprisingly well-furnished armchair.",
    st: [["Elara", "He was inside a bag. To avoid a spreadsheet. He is seventeen hundred years old."], ["Santa", "It’s cosy in there! There’s a lamp."], ["Noelle", "There’s a whole room, Dad. You have a room in the bag?"]],
    res: "Recurring", fix: "Quarterly reviews now held next to the Sack. Santa has been banned from entering it during office hours." },
  { no: "NPI-0007", dept: "Administration", title: "Magical Coffee Animating Office Furniture", sev: "Severe",
    d: "Rina’s upgraded espresso machine was brewed with residual Creation Magic. Every desk that received coffee spilled onto it stood up and left.",
    st: [["Rina", "In my defence, they look happier."], ["Elara", "My desk is in the Café. It will not come back. It has a girlfriend."], ["Coffee Machine", "You’re welcome."]],
    res: "Partially resolved", fix: "Most furniture returned. Two chairs have applied for residency. Coffee machine granted personhood (see hidden §99)." },
  { no: "NPI-0008", dept: "Stables & Flight", title: "Indoor Blizzard in the Administration Building", sev: "Moderate",
    d: "Following an overheard joke about winter spirits being “basically fancy weather”, a localised blizzard covered the entire second floor in 40 cm of snow.",
    st: [["Freya", "I’m not upset. It just happened. Who said it?"], ["Vesper", "It was Rina."], ["Rina", "VESPER WHAT THE HELL"]],
    res: "Resolved", fix: "Rina apologised with homemade gingerbread (non-sentient). Snow repurposed into a staff snowball fight." },
  { no: "NPI-0009", dept: "Christmas Magic", title: "Teleportation Mishap During Staff Meeting", sev: "Minor",
    d: "Noelle attempted to teleport a coffee into a meeting. The coffee arrived. So did the café’s entire display counter.",
    st: [["Noelle", "Free pastries! You’re welcome, everyone."], ["Elara", "That is theft with extra steps."], ["Café Owner", "Bring. Back. My. Counter."]],
    res: "Resolved", fix: "Counter returned. Pastries were not." },
  { no: "NPI-0010", dept: "Wish Records", title: "Wish Letter Requesting “A Dragon, Real, Big”", sev: "Pending",
    d: "A child’s letter requested a real dragon. Rina began a feasibility study before anyone could stop her.",
    st: [["Vesper", "Wish received. Wish denied. Rina, put down the blueprint."], ["Rina", "It would be SMALL. Ish."], ["Santa", "…How small?"]],
    res: "Escalated", fix: "Plush dragon approved instead. Rina’s blueprint confiscated. Santa’s copy has not been found." },
  { no: "NPI-0011", dept: "Town Services", title: "Hot Springs Rubber Duck Uprising", sev: "Minor",
    d: "A shipment of Creation-charged rubber ducks organised into formation and refused to leave the hot springs.",
    st: [["Freya", "They seem so peaceful though."], ["Noelle", "One of them winked at me."], ["Elara", "Why is everything in this town becoming SENTIENT?"]],
    res: "Tolerated", fix: "Ducks granted seasonal residency. They have formed a choir. It is not good." },
  { no: "NPI-0012", dept: "Workshop Production", title: "New Hire Mistaken for an Elf", sev: "Minor",
    d: "A seasonal human employee was issued pointed-ear prosthetics, a bell hat and a 14-hour shift before anyone checked their contract.",
    st: [["New Hire", "I applied for a part-time job, not this shit."], ["Elara", "The form said “employee”. I read “elf”. I have not slept."], ["Santa", "The hat suits you though!"]],
    res: "Resolved", fix: "Contract re-issued at 4 hours. Hat retained (by choice?)." }
];

/* ---------------- QUIZ (hosted by Vesper) ---------------- */
NPI.QUIZ = [
  { q: "A colleague leaves their lunch in the shared fridge, clearly labelled. You are starving. You…", a: [
    ["Buy them a second lunch, just in case.", 0], ["Leave it. Labels are sacred.", 1], ["Take one bite. They won’t notice.", 3], ["Eat it, then label the empty box with their name.", 4]]},
  { q: "Rina offers you a prototype “for testing”. It is humming. You…", a: [
    ["Politely decline and suggest a safety check.", 1], ["Test it — with goggles on.", 2], ["Test it on Elara’s desk.", 4], ["Ask what it does, and help improve it.", 0]]},
  { q: "Secret Santa: you drew someone you barely know. You…", a: [
    ["Research them carefully and make something by hand.", 0], ["Buy something nice and thoughtful.", 1], ["Regift something from last year.", 3], ["Give them a wrapped box containing another, smaller box. Forever.", 4]]},
  { q: "It’s Christmas Eve. Overtime is “voluntary”. You…", a: [
    ["Stay until the last sleigh leaves.", 0], ["Work your shift, then help a bit more.", 1], ["Leave on time. Boundaries.", 2], ["Fake a reindeer allergy.", 4]]},
  { q: "Elara slides a contract across the desk at 23:00. You…", a: [
    ["Read every page, twice.", 1], ["Sign it. She works too hard to doubt.", 0], ["Ask Vesper what the fine print says.", 2], ["Sign it as “Santa”.", 4]]},
  { q: "You find enchanted mistletoe hovering above you and someone you like. You…", a: [
    ["Ask them, kindly, if they’d like that.", 0], ["Laugh it off and step aside.", 1], ["Pretend you didn’t notice. Very slowly.", 2], ["Release more mistletoe.", 4]]},
  { q: "Vesper asks what you wished for as a child. You…", a: [
    ["Tell the truth.", 0], ["Tell a nicer version of the truth.", 1], ["Lie, badly.", 3], ["Ask what she wished for. Then wait.", 2]]},
  { q: "A sentient gingerbread man asks you for help escaping the café. You…", a: [
    ["Help him find a lawyer.", 1], ["Hide him in your coat.", 2], ["Report him to Town Services.", 1], ["Eat him. Witnesses are a liability.", 4]]}
];
NPI.QUIZ_RESULTS = [
  { max: 4, name: "Saint", line: "I checked twice. Then a third time, out of spite. You are genuinely good. It’s disturbing. Please go make someone else feel inadequate." },
  { max: 10, name: "Nice", line: "Comfortably on the right side of my list. Mostly kind, occasionally sensible, entirely forgettable to my enforcement team." },
  { max: 16, name: "Questionable", line: "You live on the line between my two lists and you seem to enjoy it there. I’ve made a third column. It’s just your name." },
  { max: 24, name: "Naughty", line: "Oh, darling. I’ve opened a fresh page for you. Coal is outdated; I prefer a strongly worded letter and a lingering stare." },
  { max: 99, name: "Absolute Menace", line: "I’m not adding you to the Naughty List. I’m giving you your own archive wing. Santa wants to meet you. That is not a compliment." }
];

/* ---------------- NARRATOR — the Christmas Chronicler ---------------- */
NPI.NARRATOR = {
  home: [
    "Hello. I’m the Christmas Chronicler. I narrate. I judge. Mostly the second one.",
    "Yes, you’re reading a website about a magical workplace. No, the job is not easier than yours.",
    "Fun fact: €35 an hour sounds great until you learn how often the lab explodes.",
    "If you can hear bells, either the music is on, or you should check behind you.",
    "The Christmas Star powers the town. The coffee powers Elara. Nothing powers Santa’s paperwork.",
    "I am contractually obliged to tell you this website contains no spoilers. I am not contractually obliged to be nice about it.",
    "You applied for a part-time job. The universe heard ‘main character’. My condolences.",
    "Don’t scroll too fast. The snow is doing its best."
  ],
  staff: [
    "Six employees. Six personalities. Zero working HR department.",
    "Click a profile. They can’t see you. Probably. Vesper might.",
    "Ages listed are real. Yes, the 25-year-old is 124. Welcome to elf maths."
  ],
  town: [
    "Twelve locations, one map, an unknown number of sentient objects.",
    "The map positions are provisional. Like most things Santa promises.",
    "Stay on the marked trails in Frostwood. I’m not narrating your rescue."
  ],
  lore: [
    "Lore: the part where I pretend history is less chaotic than it was.",
    "Everything here is canon until someone with more authority says otherwise. That someone is usually Elara."
  ],
  magic: [
    "Five branches of magic. One shared power supply. What could go wrong?",
    "Tip: Christmas Magic runs on goodwill. Try not to be the reason it dims."
  ],
  handbook: [
    "The Employee Handbook: 300 pages, 12 of which are about the gingerbread.",
    "Use the calculator. Then multiply your expectations by zero."
  ],
  calendar: [
    "December: the only month where ‘voluntary overtime’ is said with a straight face.",
    "Click a date. Unlike Santa, it will tell you exactly what happens."
  ],
  quiz: [
    "Vesper is hosting this quiz. I advise honesty. She can tell. Allegedly.",
    "This quiz is for entertainment purposes only. So was the last war over cookies."
  ],
  incidents: [
    "Incident reports: the only literature in town with a sequel every Tuesday.",
    "Names have not been changed. Nobody here is innocent."
  ],
  scenarios: [
    "Choose your beginning. The ending is your problem.",
    "Spoiler-free zone. What happens in the story stays in the story."
  ],
  loading: [
    "Untangling the fairy lights…", "Bribing the reindeer…", "Filing Elara’s forms in triplicate…", "Hiding the cookies from Santa…",
    "Calibrating the Christmas Star…", "Evacuating Rina’s lab (routine)…", "Asking the gingerbread for consent…", "Warming up the snow…"
  ],
  hidden: [
    "You found a hidden message. There’s no prize. There is, however, my respect, which is rarer.",
    "Psst. Elara’s favourite novel has a sequel. She has read it eleven times.",
    "Fourth wall check: yes, I know you’re there. Hi. Please hydrate.",
    "Secret: Vesper’s pseudonym rhymes with nothing. That’s all you get.",
    "If you click everything on this site, Santa owes you a cookie. I didn’t say which Santa."
  ],
  jokes: [
    "Why did the elf get promoted? He had a lot of elf-esteem. I’m sorry. I’m contractually required.",
    "What do you call Santa’s little helpers? Subordinate clauses.",
    "Rina’s lab safety record: 7 explosions, 0 injuries, 1 very tired fire department.",
    "Elara’s idea of a holiday is a well-organized filing cabinet. She’s never taken one. A holiday, that is.",
    "Freya’s weather forecast: 100% chance of snow if you forget her birthday.",
    "Noelle doesn’t walk into rooms. She arrives. Sometimes through the ceiling.",
    "Vesper’s list of people who’ve surprised her: (blank page). Be the first.",
    "Santa once delivered to every house on Earth in one night. He still can’t find his reading glasses."
  ],
  cookies: [
    "You clicked Santa’s cookies. He noticed. He is pretending he didn’t. He is not okay.",
    "That’s cookie number two. Santa is now drafting a formal complaint. Elara is excited — he’s finally doing paperwork.",
    "Three cookies. You monster. Achievement unlocked: Naughty List (Pastry Division).",
    "The cookie jar is empty. Santa is sobbing softly into his beard. Was it worth it? (It was.)"
  ],
  announcements: [
    ["Elara Evergreen", "Reminder: timesheets are due every Friday by 17:00. “The reindeer ate it” is no longer an accepted excuse. We have checked."],
    ["Rina Tinsel", "Lab No. 8 opens next week!!! Bigger, stronger, 40% fewer windows. Assistants wanted. Helmets provided."],
    ["Freya Snowbell", "The reindeer would like everyone to stop feeding them candy canes. So would their dentist. Thank you ♡"],
    ["Noelle Claus", "Party committee is looking for volunteers. Theme: “Fabulous”. Dress code: also “Fabulous”. RSVP or I teleport you."],
    ["Vesper Holly", "The Wish Archive will be closed Thursday for spectral cleaning. If you hear violin music, it is me. Probably."]
  ]
};

/* Random workplace incidents for the homepage ticker */
NPI.MINI_INCIDENTS = [
  "Workshop line 3 is producing teddy bears with opinions. Engineering notified.",
  "A reindeer has been found in the copier room. Again. It made 400 copies of its face.",
  "Elara’s coffee mug has gone missing. Town alert level raised to ORANGE.",
  "The Gingerbread Union has requested a meeting ‘regarding the oven situation’.",
  "Noelle has redecorated the Administration Building. With glitter. Permanently.",
  "Freya’s mood: content. Weather forecast: light snow, 0% blizzards. Enjoy it.",
  "Rina reports ‘minor sparkage’ in the lab. Evacuation is advised but optional.",
  "Santa was seen eating cookies meant for the baking competition. Investigation pending.",
  "Vesper has added a new column to the List. Nobody has been told what it’s called."
];
