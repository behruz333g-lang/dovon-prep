import type { MlReadingPart } from "./types.ts";

export const ML_READING_10_12: MlReadingPart[] = [
  // =========================================================================
  // PAPER 10
  // =========================================================================
  {
    passage_group_id: "ml-r-10-p1",
    passage_title: "Urban Bicycle Commuting",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Over the past decade, municipal planners across Europe and Central Asia have redesigned city streets to encourage daily bicycle commuting. Rather than treating cycling as a weekend leisure activity, transport departments now view the bicycle as an efficient [1] to crowded buses and private cars. Dedicated lanes separated from motorized traffic by concrete curbs have proven essential, because riders feel far safer when they do not have to [2] space with heavy trucks. In addition, employers have begun installing secure indoor racks and shower facilities so that staff can arrive at their desks feeling [3] and ready to work. Weather remains a common excuse for avoiding two-wheeled travel, yet waterproof panniers and breathable rain jackets allow commuters to keep laptops and spare clothes completely [4] during sudden downpours. Beyond personal fitness, shifting short trips from cars to bicycles measurably reduces roadside [5] and lowers household spending on fuel and parking. Cities that pair physical infrastructure with affordable bike-share memberships consistently report higher ridership among students, shift workers, and older residents alike. Ultimately, a successful cycling network depends not on expensive technology, but on [6] connections between residential neighborhoods, transit hubs, and commercial districts.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "alternative",
        explanation:
          "The sentence contrasts cycling with crowded buses and private cars, so 'alternative' fits both grammatically ('an efficient alternative to') and semantically.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "share",
        explanation:
          "Separated lanes mean cyclists do not have to 'share' road space with heavy trucks.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "refreshed",
        explanation:
          "Shower facilities help commuters arrive feeling 'refreshed' and ready to work.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "dry",
        explanation:
          "Waterproof panniers and rain jackets keep laptops and clothes completely 'dry' during rain.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "emissions",
        explanation:
          "Replacing car trips with bicycles reduces roadside 'emissions' (or pollution; 'emissions' is standard in transport contexts).",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "direct",
        explanation:
          "A cycling network relies on 'direct' connections between homes, transit hubs, and workplaces.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-10-p2",
    passage_title: "Community Art Studios",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten community art studios (A–J) and match each person (1–8) to the studio that meets all three of their requirements.\n\n" +
      "A. Kestrel Printworks: Located inside a converted railway warehouse with step-free ground-floor access. Specializes in linocut and screen-printing presses. Open Tuesday to Sunday from 10:00 to 20:00. Monthly passes include all inks and paper, though no kiln or darkroom is available.\n" +
      "B. Saffron Clay Collective: A bright third-floor loft (stairs only, no lift) equipped with twelve electric pottery wheels and two gas kilns. Offers Saturday morning family workshops and Wednesday evening open-studio sessions until 21:30. Clay must be purchased on-site.\n" +
      "C. Harborline Frame & Easel: Situated beside the riverfront tram stop with ramp access throughout. Focuses on oil and acrylic painting, providing large north-facing windows and free storage lockers. Closed on Sundays; weekday evening sessions run until 21:00.\n" +
      "D. Meridian Darkroom Guild: Basement studio accessible via a passenger elevator from the main courtyard. Dedicated to black-and-white film development and silver-gelatin enlargement. Open daily 12:00–22:00. Experienced photographers may book solo chemical stations without attending a class.\n" +
      "E. Meadowbrook Textile Loft: Second-floor studio with lift access, housing floor looms, sewing machines, and natural dye vats. Runs beginner weaving courses on Sunday afternoons and drop-in mending nights on Thursdays until 20:30. No paint or solvent use permitted.\n" +
      "F. Foundry Yard Sculpture Lab: Ground-level courtyard workshop with wide double doors for wheelchair entry. Features welding booths, stone-carving benches, and a small bronze-casting furnace. Open Wednesday through Sunday, 09:00–18:00. Safety induction required before first use.\n" +
      "G. Pinehurst Watercolor Room: Quiet garden pavilion with level stone paths. Stocked with heavy cotton rag paper, squirrel-hair brushes, and mineral pigments. Open Monday to Friday 09:00–17:00 only; ideal for daytime retirees and plein-air sketchers.\n" +
      "H. Copperplate & Bookbindery: Narrow heritage townhouse accessible only by steep wooden stairs. Offers etching presses, guillotine paper cutters, and leather-tooling benches. Open Friday to Sunday 11:00–19:00. Tea and coffee included in the day pass.\n" +
      "I. Civic Youth & Family Art Hub: Ground-floor community center next to the central bus station. Provides washable tempera paints, collage tables, and beginner ceramic hand-building (kiln firing included). Open Saturday and Sunday 10:00–16:00 for parents and children under 12.\n" +
      "J. Northgate Digital & Mural Studio: Wheelchair-accessible ground-floor space with large-format scanners, drawing tablets, and tall scaffolding walls for aerosol-free mural mockups. Open Monday to Saturday 11:00–22:00. Hosts critique nights every Tuesday.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Dilnoza uses a wheelchair, wants to work with metal welding equipment, and can only visit on weekends.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Foundry Yard Sculpture Lab (F) has wheelchair-accessible ground-level double doors, welding booths, and is open Wednesday–Sunday (covering weekends).",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Timur works full-time until 18:00 on weekdays, wants to develop black-and-white film independently, and needs step-free access for his heavy camera cart.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Meridian Darkroom Guild (D) is open until 22:00, offers solo black-and-white film development without a class, and has a passenger elevator.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "3. Malika wants to learn weaving on a floor loom, is only free on Sunday afternoons, and prefers a studio with lift access.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Meadowbrook Textile Loft (E) has floor looms, runs beginner weaving courses on Sunday afternoons, and provides lift access.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Rustam paints large oil canvases, needs natural north light and locker storage, and plans to attend after work on weekday evenings.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Harborline Frame & Easel (C) specializes in oil painting, has north-facing windows and free storage lockers, and stays open until 21:00 on weekdays.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "5. Kamola wants an affordable printmaking pass that already includes ink and paper, needs ground-floor access, and prefers Tuesday evening sessions.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Kestrel Printworks (A) has step-free ground-floor access, includes all inks and paper in monthly passes, and is open Tuesday–Sunday until 20:00.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Azizbek is looking for a weekend activity with his eight-year-old daughter, wants ceramic hand-building with firing included, and travels by bus.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Civic Youth & Family Art Hub (I) is next to the central bus station, open weekends for parents and children under 12, and includes ceramic hand-building with kiln firing.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "7. Nargiza wants to use electric pottery wheels, is free on Wednesday nights after 20:00, and does not mind climbing stairs.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Saffron Clay Collective (B) has twelve electric pottery wheels, stays open until 21:30 on Wednesdays, and is on a third-floor loft without a lift.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Sardor designs digital illustrations, needs a large-format scanner, and wants to attend weekly critique nights on Tuesdays.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Northgate Digital & Mural Studio (J) offers drawing tablets and large-format scanners, and hosts critique nights every Tuesday.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-10-p3",
    passage_title: "Ancient Qanat Irrigation",
    part_number: 3,
    difficulty: "hard",
    passage_text:
      "Match each paragraph (I–VI) to the most suitable heading (A–H). Two headings will not be used.\n\n" +
      "Headings:\n" +
      "A. Social rules governing water distribution\n" +
      "B. Why surface canals fail in arid regions\n" +
      "C. Constructing the subterranean slope\n" +
      "D. Modern threats to traditional upkeep\n" +
      "E. Architectural cooling beyond agriculture\n" +
      "F. Origins and early imperial expansion\n" +
      "G. Mechanical pumps replacing gravity flow\n" +
      "H. Ecological limits of aquifer tapping\n\n" +
      "Paragraph I\n" +
      "Across the Iranian plateau and parts of Central Asia, summer temperatures routinely soar past forty degrees Celsius while annual rainfall remains sparse. Under such conditions, open-air ditches lose a substantial fraction of their volume to rapid evaporation and seepage into parched sandy soil before the water ever reaches distant fields. Early engineers realized that carrying snowmelt from mountain foothills to valley oases required shielding the flow from both desert winds and direct solar heat.\n\n" +
      "Paragraph II\n" +
      "Their solution, known as the qanat, relies solely on gravity rather than external power. Diggers first sink a deep mother well into a water-bearing alluvial fan at the base of a mountain range. From the valley floor, crews then excavate a gently inclined underground tunnel—dropping only one or two meters per kilometer—until it intersects the mother well. Vertical shafts spaced every twenty to fifty meters provide ventilation and allow workers to haul excavated gravel to the surface.\n\n" +
      "Paragraph III\n" +
      "Because a single qanat can irrigate dozens of family plots, strict customary law evolved to prevent disputes. An elected water bailiff, or mirab, measures each household's entitlement not by volume alone, but by timed shares calculated with a floating copper bowl that sinks at a predictable rate. Maintenance duties are divided in proportion to those shares, ensuring that wealthier landowners contribute more labor and funds when spring floods damage a shaft.\n\n" +
      "Paragraph IV\n" +
      "In desert towns such as Yazd and Kashan, qanats also functioned as passive air-conditioning networks. Architects routed branch channels beneath residential basements and connected them to tall wind-catchers called badgirs. As warm outdoor air descended the wind-catcher and passed over the cool subterranean stream, evaporation lowered indoor temperatures by more than ten degrees without burning a single gram of fuel.\n\n" +
      "Paragraph V\n" +
      "Unlike motorized deep-well pumps, a qanat cannot extract water faster than natural rainfall and snowmelt replenish the mountain aquifer. When seasonal precipitation declines during a drought, the tunnel's discharge tapers off gradually rather than draining the underground reservoir dry. Consequently, many qanat systems have operated continuously for over two millennia without causing the land subsidence or saltwater intrusion common in over-pumped basins.\n\n" +
      "Paragraph VI\n" +
      "Despite their resilience, thousands of qanats have fallen silent over the past half-century. Young villagers increasingly migrate to cities rather than apprentice in the hazardous trade of tunnel clearing, while subsidized diesel and electric borehole wells have lowered local water tables below the level of ancient channels. Preserving the surviving networks now depends on heritage grants and urban planners who recognize their value as drought-proof infrastructure.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph I explains why open-air surface ditches fail in hot, arid climates due to evaporation and seepage.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II details the engineering steps used to dig the gently inclined underground tunnel and vertical shafts.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph III describes the mirab, timed water shares, and proportional maintenance obligations.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph IV explains how qanats were integrated with wind-catchers to cool buildings passively.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph V contrasts qanats with motorized pumps, showing how qanats respect natural aquifer recharge limits.",
        difficulty: "hard",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph VI outlines current threats to qanat maintenance: rural-to-urban migration and competing borehole wells.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-10-p4",
    passage_title: "The Hidden Economics of E-Commerce Returns",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "When online retailers popularized free return shipping in the early 2010s, the policy was celebrated as a frictionless triumph for consumers. Shoppers who had once hesitated to buy shoes or coats without trying them on suddenly felt comfortable ordering three sizes at once, keeping the best fit, and mailing the rest back at no charge. Yet behind the convenience of a prepaid return label lies a sprawling reverse-logistics industry whose financial and environmental costs are forcing retailers to rethink their most generous promises.\n\n" +
      "Unlike outbound delivery, which moves standardized pallets from a central factory to regional hubs in predictable batches, reverse logistics is inherently chaotic. Every returned parcel arrives individually, often in torn packaging, without the original barcode tags, or bearing subtle signs of wear. Before an item can be resold, warehouse staff must open the box, inspect seams and zippers, steam wrinkles, sanitize footwear, and re-enter the product into inventory software. Industry audits indicate that processing a single returned garment costs between twenty and forty percent of its retail price—an expense that quickly erodes thin online profit margins.\n\n" +
      "Worse still, speed dictates value in seasonal retail. A winter parka mailed back in late January may sit in a sorting queue for three weeks before reaching a fulfillment center. By the time it is cleared for resale, spring collections have already taken over the homepage, forcing the merchant to offload the jacket to a secondary liquidator for pennies on the dollar. When transport, inspection, and markdown losses exceed a product's remaining market value, some major platforms quietly route returned goods—including brand-new electronics and unopened cosmetics—straight to industrial shredders or landfills.\n\n" +
      "To curb this waste without alienating loyal buyers, retailers are experimenting with several targeted interventions. First, several apparel brands have introduced modest return fees—typically three to five dollars—for postal drop-offs while keeping in-store returns completely free. Foot-traffic data from participating chains show that shoppers who bring an item back to a physical counter frequently exchange it for another size or browse additional racks, converting a potential loss into a fresh sale. Second, artificial-intelligence sizing tools now analyze a customer's past purchase history alongside garment measurements to flag likely misfits before checkout.\n\n" +
      "Another quiet shift involves 'returnless refunds' for low-cost, bulky merchandise such as ceramic mugs, pillows, or inexpensive kitchenware. When the cost of shipping and inspecting a fifteen-dollar item exceeds twelve dollars, algorithms automatically credit the buyer's account and invite them to keep or donate the product instead of mailing it back. While critics warn that returnless policies could invite fraudulent claims, merchants mitigate abuse by restricting the offer to accounts with low historical return rates.\n\n" +
      "Ultimately, the era of unconditional free returns appears to be giving way to a more calibrated contract between buyer and seller. Consumers still expect fair remedies when goods arrive damaged or misdescribed, yet transparent sizing guides, modest postal fees, and smarter regional inventory routing are proving essential to keep online commerce both financially sustainable and environmentally defensible in a resource-constrained economy. As logistics networks mature, the most competitive retailers will be those that prevent avoidable returns before checkout rather than quietly absorbing or shredding millions of unwanted parcels.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "Why is reverse logistics more expensive to manage than outbound delivery?",
        options_json: [
          "Outbound trucks are legally required to carry heavier loads.",
          "Returned items arrive individually and require manual inspection and repacking.",
          "Warehouse workers demand higher hourly wages for sorting returned parcels.",
          "Customs agencies impose extra tariffs on goods sent back by shoppers.",
        ],
        correct_answer:
          "Returned items arrive individually and require manual inspection and repacking.",
        explanation:
          "Paragraph 2 explains that unlike standardized outbound pallets, returned items arrive individually, often damaged or untagged, requiring manual inspection, cleaning, and re-entry into inventory.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What happens when a seasonal item takes several weeks to pass through a sorting queue?",
        options_json: [
          "It is automatically donated to local charities by the courier company.",
          "The manufacturer reimburses the online retailer for the full retail price.",
          "It misses its selling window and must be heavily discounted or destroyed.",
          "Shoppers are charged a late fee for delaying the inspection process.",
        ],
        correct_answer:
          "It misses its selling window and must be heavily discounted or destroyed.",
        explanation:
          "Paragraph 3 states that by the time a late-January winter parka is cleared, spring items dominate, forcing liquidation at a steep loss or even destruction.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why do some retail chains keep in-store returns free while charging for postal returns?",
        options_json: [
          "Physical stores lack the software needed to process return fees.",
          "Postal carriers refuse to collect small packages from residential addresses.",
          "Customers visiting a physical store often exchange items or buy something else.",
          "In-store staff have more free time than central warehouse employees.",
        ],
        correct_answer:
          "Customers visiting a physical store often exchange items or buy something else.",
        explanation:
          "Paragraph 4 notes that shoppers returning items to a physical counter frequently exchange them or browse additional racks, turning a loss into a new sale.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "How do merchants reduce the risk of fraud when offering 'returnless refunds'?",
        options_json: [
          "They require buyers to upload a video of themselves destroying the item.",
          "They limit the option to shoppers who rarely return purchases.",
          "They only offer it on luxury electronics and designer clothing.",
          "They deduct a mandatory restocking fee from the refund amount.",
        ],
        correct_answer:
          "They limit the option to shoppers who rarely return purchases.",
        explanation:
          "Paragraph 5 states that merchants restrict returnless refunds to accounts with low historical return rates.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Free return shipping encouraged some shoppers to order multiple sizes of the same item.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 1 explicitly states that shoppers felt comfortable ordering three sizes at once and mailing the rest back.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Processing a returned garment typically costs more than half of its original retail price.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that processing costs between 20 and 40 percent of the retail price, which is less than half.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Unopened cosmetics and new electronics are sometimes destroyed instead of being resold.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 3 confirms that brand-new electronics and unopened cosmetics are sometimes routed straight to shredders or landfills.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Most European governments have banned online retailers from charging return fees.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage makes no mention of European government regulations or bans on return fees.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Artificial-intelligence sizing tools have completely eliminated garment returns for participating brands.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 4 says AI tools flag likely misfits to curb waste, not that they have completely eliminated returns.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-10-p5",
    passage_title: "Kingfishers and High-Speed Rail",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "During the 1990s, Japanese railway engineers faced an unexpected acoustic crisis as their Shinkansen bullet trains pushed past 270 kilometers per hour. Whenever a train entered a narrow concrete tunnel at high speed, it compressed a cushion of air ahead of its blunt nose. That pressure wave raced down the shaft at the speed of sound and erupted from the far portal as a deafening sonic boom, rattling windows in residential neighborhoods up to four hundred meters away. Strict noise ordinances threatened to cap operating speeds unless engineers could redesign the locomotive's aerodynamics.\n\n" +
      "The breakthrough came from Eiji Nakatsu, a senior engineering manager who happened to be an avid birdwatcher. Attending an ornithology lecture, Nakatsu reflected on how the common kingfisher plunges from open air into dense river water without creating a disruptive splash. The bird's secret lies in its long, wedge-shaped beak, which widens steadily from tip to skull and slices cleanly across the boundary between two fluids of vastly different densities. Nakatsu hypothesized that a train entering a confined tunnel experiences an analogous transition—from open atmosphere into compressed, resistance-heavy air.\n\n" +
      "Working with wind-tunnel specialists, Nakatsu's team tested a series of sculpted noses modeled directly on the kingfisher's bill. The resulting 500-Series Shinkansen featured a fifteen-meter tapered nose cone that allowed air pressure to build gradually rather than piling up in front of the cab. Field trials confirmed that the redesigned train eliminated the tunnel boom, cut aerodynamic drag by thirty percent, and reduced overall electricity consumption by fifteen percent while cruising at 300 kilometers per hour.\n\n" +
      "Biomimicry did not stop at the train's front end. Engineers also examined the noisy overhead pantograph—the hinged metal arm connecting the train to live power cables. Inspired by the serrated leading edge of an owl's wing feathers, which break large air vortices into tiny silent ripples during nocturnal hunts, the team carved small grooves along the pantograph's support struts. That single modification lowered wind roar dramatically without weakening the structure.\n\n" +
      "Today, the Shinkansen's kingfisher nose and owl-inspired pantograph stand as textbook examples of biologically informed engineering. Rather than overpowering physical resistance with brute engine force, designers observed how millions of years of natural selection had already solved equivalent fluid-dynamics puzzles. Similar biomimetic principles now guide engineers designing quieter high-speed train bogies, ventilated tunnel portals, and lightweight composite carriages that conserve energy on steep mountain gradients. Even station canopies and overhead acoustic barriers increasingly borrow curved geometries from coastal shells and forest canopies to scatter mechanical noise harmlessly upward. As rail networks worldwide pursue faster, quieter, and lower-carbon corridors, engineers increasingly treat wildlife habitats not merely as scenery along the tracks, but as living laboratories of aerodynamic efficiency whose subtle geometries can transform heavy industrial transport.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: A fast train entering a tunnel pushed a wave of compressed air forward, producing a loud sonic [1] at the exit.",
        options_json: null,
        correct_answer: "boom",
        explanation:
          "Paragraph 1 states the pressure wave erupted from the far portal as a deafening sonic 'boom'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Eiji Nakatsu noticed that a kingfisher enters water without a large [2] because of its tapered beak.",
        options_json: null,
        correct_answer: "splash",
        explanation:
          "Paragraph 2 says the kingfisher plunges into dense river water without creating a disruptive 'splash'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: The 500-Series train's fifteen-meter nose cone lowered aerodynamic [3] by thirty percent.",
        options_json: null,
        correct_answer: "drag",
        explanation:
          "Paragraph 3 reports that the redesigned train cut aerodynamic 'drag' by thirty percent.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: To quiet the overhead pantograph, engineers added small [4] inspired by owl feathers.",
        options_json: null,
        correct_answer: "grooves",
        explanation:
          "Paragraph 4 explains that the team carved small 'grooves' along the pantograph's support struts.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why did strict noise ordinances threaten to slow down the Shinkansen in the 1990s?",
        options_json: [
          "Track vibrations were cracking the concrete walls of mountain tunnels.",
          "Air pressure waves exiting tunnels disturbed nearby residents.",
          "Overhead power cables snapped when trains exceeded 270 kilometers per hour.",
          "Wind-tunnel tests proved that blunt train noses were structurally unsafe.",
        ],
        correct_answer:
          "Air pressure waves exiting tunnels disturbed nearby residents.",
        explanation:
          "Paragraph 1 explains that the sonic boom rattled windows in residential neighborhoods up to 400 meters away, prompting noise concerns.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What broader lesson does the author draw in the final paragraph?",
        options_json: [
          "Natural ecosystems offer proven solutions to complex engineering challenges.",
          "High-speed rail should replace short-haul aviation in all mountainous countries.",
          "Biomimicry is usually too expensive for commercial transport companies.",
          "Future trains will no longer require overhead pantographs or tunnels.",
        ],
        correct_answer:
          "Natural ecosystems offer proven solutions to complex engineering challenges.",
        explanation:
          "Paragraph 5 highlights how natural selection has already solved fluid-dynamics puzzles, making wildlife a living laboratory for engineers.",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // PAPER 11
  // =========================================================================
  {
    passage_group_id: "ml-r-11-p1",
    passage_title: "Preserving Library Archives",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Notice how we can preserve the past: inside the climate-controlled vaults of major national libraries, specialist archivists wage a quiet, continuous battle against time. Paper produced during the nineteenth and early twentieth centuries often contains acidic wood pulp, which causes printed pages to turn yellow and become dangerously [1] within just a few decades. Before visiting researchers can handle such fragile manuscripts, conservationists carefully [2] surface dust from the bindings using soft goat-hair brushes and specialized low-suction vacuum nozzles. Maintaining stable relative humidity is equally critical, because sudden spikes in ambient moisture encourage mold growth while overly dry air makes leather covers [3] and split along the spine. To protect rare volumes from frequent physical handling, many institutions now photograph every page under cool LED lamps and publish the resulting [4] online for scholars worldwide. Even so, digital files require active [5] too: storage formats evolve rapidly, and magnetic drives can fail without warning. For this reason, archivists routinely copy collections onto multiple servers in separate cities, ensuring that irreplaceable historical [6] survive both physical decay and technological obsolescence for future generations.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "brittle",
        explanation:
          "Acidic wood pulp makes aging paper yellow and 'brittle' (easily broken or cracked).",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "remove",
        explanation:
          "Conservationists 'remove' dust from bindings using soft brushes and vacuum nozzles.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "crack",
        explanation:
          "Overly dry air causes leather covers to 'crack' and split along the spine.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "images",
        explanation:
          "Photographing every page produces digital 'images' that can be published online.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "maintenance",
        explanation:
          "Just like paper books, digital files require ongoing 'maintenance' (or care) to prevent loss.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "records",
        explanation:
          "Backing up files ensures irreplaceable historical 'records' survive.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-11-p2",
    passage_title: "Summer Outdoor Camps",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten summer outdoor camps (A–J) and match each participant or parent (1–8) to the camp that meets all three of their requirements.\n\n" +
      "A. Alpine Ridge Trail Camp: Seven-day residential camp for ages 14–17 in the high mountains. Daily activities include map-and-compass navigation and steep ridge hikes. All gear provided except hiking boots. Nut-free kitchen; vegetarian meals available on request.\n" +
      "B. Bluewater Sailing Academy: Five-day coastal day camp (08:30–16:30, no overnight stay) for ages 10–14. Teaches dinghy sailing and knot-tying. Participants must pass a 50-meter swim test on day one. Free shuttle bus from the central train station.\n" +
      "C. Timberline Woodcraft Week: Six-day overnight camp in a pine forest for ages 11–15. Focuses on whittling, shelter building, and campfire cooking. Strictly screen-free—no phones allowed. Siblings receive a 15% discount.\n" +
      "D. Meadowlark Nature Explorers: Three-day day camp for young children aged 6–9. Gentle meadow walks, insect sketching, and pond dipping. Runs 09:00–14:30 Monday to Wednesday. Parents must pack a nut-free lunch.\n" +
      "E. Canyon Rock & Rope: Ten-day residential adventure for experienced climbers aged 15–18. Top-rope belaying, bouldering, and canyon rappelling. Certified mountain guides lead every group of six. Meat-based menu only; special diets cannot be accommodated.\n" +
      "F. Riverbend Kayaking & Ecology: Five-day overnight camp beside a calm river for ages 12–16. Combines flatwater kayaking with water-quality sampling and birdwatching. Vegan and gluten-free menus prepared daily. Free shuttle from the city bus terminal.\n" +
      "G. Starlight Astronomy Camp: Four-night desert camp for teenagers aged 13–17. Features telescope workshops, astrophotography, and late-night constellation walks. Sleeps in air-conditioned cabins rather than tents. No prior science background required.\n" +
      "H. Orchard Farm & Pony Camp: Five-day residential camp for ages 8–12. Morning horseback riding lessons followed by afternoon vegetable gardening and cheese making. Small groups of eight; full dairy and vegetarian options served.\n" +
      "I. Glacier Science Expedition: Twelve-day high-altitude field camp for 16–18-year-olds interested in climate research. Includes ice-core sampling and glacier trekking. Requires a teacher recommendation letter and proof of physical fitness.\n" +
      "J. Lakeside Eco-Art Camp: Four-day day camp (09:00–17:00) for ages 11–14. Uses driftwood, clay, and pressed leaves for outdoor sculptures, plus afternoon canoeing. Packed lunches provided; wheelchair-accessible boardwalks throughout the site.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Farrukh (age 15) wants an overnight mountain camp where he can learn map navigation and eat vegetarian meals.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Alpine Ridge Trail Camp (A) is residential for ages 14–17, teaches map-and-compass navigation, and offers vegetarian meals.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Madina is looking for a daytime-only water camp for her 12-year-old son, who is a strong swimmer and needs transport from the train station.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Bluewater Sailing Academy (B) is a day camp for ages 10–14, requires a 50m swim test, and has a free shuttle from the central train station.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "3. Jasur wants to send his two children (ages 12 and 14) to a screen-free forest camp where they can build shelters and qualify for a sibling discount.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "C",
        explanation:
          "Timberline Woodcraft Week (C) is for ages 11–15, teaches shelter building, bans phones, and offers a 15% sibling discount.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "4. Laylo (age 14) follows a strict vegan diet, loves kayaking on calm water, and needs a bus-terminal shuttle to reach camp.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Riverbend Kayaking & Ecology (F) fits ages 12–16, offers flatwater kayaking, prepares vegan menus, and runs a free shuttle from the city bus terminal.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "5. Otabek (age 16) is fascinated by night skies and photography, prefers sleeping in air-conditioned cabins, and has never taken an astronomy class.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Starlight Astronomy Camp (G) is for ages 13–17, offers astrophotography, uses air-conditioned cabins, and requires no science background.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "6. Sevara is searching for a gentle three-day morning-to-afternoon camp for her seven-year-old daughter who loves drawing insects.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "D",
        explanation:
          "Meadowlark Nature Explorers (D) is a three-day day camp (09:00–14:30) for ages 6–9 featuring insect sketching.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "7. Zafar (age 17) hopes to study climate science at university, is physically fit, and can obtain a reference letter from his school teacher.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Glacier Science Expedition (I) targets 16–18-year-olds interested in climate research and requires a teacher recommendation and proof of fitness.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "8. Gulnora wants a day camp for her 13-year-old daughter that combines outdoor art with canoeing and has wheelchair-accessible paths.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Lakeside Eco-Art Camp (J) is a day camp for ages 11–14 combining outdoor sculptures with canoeing on wheelchair-accessible boardwalks.",
        difficulty: "easy",
      },
    ],
  },
  {
    passage_group_id: "ml-r-11-p3",
    passage_title: "Cold-Chain Logistics",
    part_number: 3,
    difficulty: "hard",
    passage_text:
      "Match each paragraph (I–VI) to the most suitable heading (A–H). Two headings will not be used.\n\n" +
      "Headings:\n" +
      "A. The invisible vulnerability of the final mile\n" +
      "B. Digital sensors guarding temperature integrity\n" +
      "C. Why vaccines demand stricter thresholds than food\n" +
      "D. Historical shift from natural ice to mechanical chilling\n" +
      "E. High energy demand and refrigerant emissions\n" +
      "F. Designing insulated packaging for air freight\n" +
      "G. Financial penalties for late port inspections\n" +
      "H. Solar-powered cooling for rural clinics\n\n" +
      "Paragraph I\n" +
      "For centuries, transporting perishable meat or dairy beyond local markets depended on winter weather and blocks of pond ice packed in sawdust. In the late nineteenth century, steam-powered ammonia compressors aboard ocean freighters transformed global trade, allowing beef from Argentina and lamb from New Zealand to reach European dinner tables intact. That mechanical leap laid the foundation for today's unbroken temperature-controlled supply network.\n\n" +
      "Paragraph II\n" +
      "While frozen berries can tolerate minor temperature fluctuations without losing nutritional value, modern pharmaceuticals are far less forgiving. Many biological vaccines lose potency permanently if they warm above eight degrees Celsius—or, paradoxically, if they accidentally freeze against an uninsulated ice pack. Maintaining a narrow two-to-eight-degree band across continents requires specialized validation protocols at every transfer point.\n\n" +
      "Paragraph III\n" +
      "To catch silent spoilage before a shipment reaches patients, logistics firms embed tiny wireless data loggers inside cartons. These battery-powered devices record temperature and humidity every sixty seconds, transmitting alerts to dispatchers via cellular networks whenever a warehouse door stays open too long. Upon arrival, a single scan reveals whether the cargo remained within safe limits throughout the entire journey.\n\n" +
      "Paragraph IV\n" +
      "Despite sophisticated monitoring on highways and cargo planes, the most frequent temperature failures occur during the final few kilometers of delivery. Local vans make dozens of stops in summer traffic, repeatedly opening rear doors to unload small boxes. Without thermal curtains or multi-zone compartments, cabin heat rushes in faster than the vehicle's compressor can recover.\n\n" +
      "Paragraph V\n" +
      "In remote agricultural regions where grid electricity is unreliable or absent, diesel generators have traditionally kept cold storage running at high cost. Recently, engineers have deployed phase-change solar refrigerators that store thermal energy in frozen water banks during sunny afternoons. Even after three cloudy days, these off-grid units keep rural health clinics supplied with viable medicines and fresh produce.\n\n" +
      "Paragraph VI\n" +
      "Keeping the world's cold chain running carries a substantial environmental price tag. Refrigerated trucks burn significantly more fuel than standard freight vehicles, and older cooling systems rely on synthetic hydrofluorocarbon gases that trap thousands of times more atmospheric heat than carbon dioxide if they leak. Transitioning to natural refrigerants such as carbon dioxide and propane has therefore become a top industry priority.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph I traces the historical transition from natural pond ice to steam-powered mechanical refrigeration.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II contrasts food tolerances with the narrow 2–8°C window required by biological vaccines.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "B",
        explanation:
          "Paragraph III describes wireless data loggers that monitor and transmit temperature integrity.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph IV focuses on temperature failures during the final few kilometers of local van delivery.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "H",
        explanation:
          "Paragraph V explains how solar-powered phase-change refrigerators serve rural off-grid clinics.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph VI discusses the heavy fuel consumption and potent greenhouse-gas leaks of refrigeration systems.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-11-p4",
    passage_title: "The Psychology of Nostalgia",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "For more than two centuries after Swiss physician Johannes Hofer coined the term in 1688, nostalgia was classified as a medical disorder. Derived from the Greek words for 'homecoming' and 'pain,' it was initially diagnosed among Swiss mercenaries stationed far from their alpine valleys, who reportedly suffered from insomnia, loss of appetite, and bouts of weeping. Nineteenth-century psychiatrists later viewed nostalgia as a form of melancholia—a stubborn fixation on an idealized past that prevented individuals from adapting to present realities.\n\n" +
      "Over the past two decades, however, experimental social psychologists have radically overturned that gloomy diagnosis. Rather than treating nostalgia as a symptom of weakness, contemporary researchers describe it as a healthy psychological immune response. When people feel lonely, anxious about the future, or disconnected during major life transitions such as starting university or moving to a new city, the brain spontaneously retrieves warm, self-relevant memories—family holidays, childhood friendships, or familiar songs—to restore emotional equilibrium.\n\n" +
      "Controlled laboratory studies demonstrate that induced nostalgia produces measurable cognitive and social benefits. In one widely replicated experiment, participants who wrote for five minutes about a cherished personal memory subsequently reported higher self-esteem and greater optimism than control groups who wrote about an ordinary recent event. Even more striking, nostalgic reflection appears to strengthen social connectedness: people reminded of meaningful shared experiences become more willing to help strangers and donate to charitable causes.\n\n" +
      "Sensory cues act as particularly potent triggers for this emotional time travel. Because the human olfactory bulb connects directly to brain regions governing emotion and long-term memory, a faint scent of rain on hot pavement, freshly baked bread, or cedarwood can unlock vivid autobiographical scenes in milliseconds. Music works along a similar pathway; melodies heard between the ages of twelve and twenty-two—a period psychologists call the 'reminiscence bump'—tend to remain anchored to identity formation and evoke stronger emotional resonance than songs discovered later in adulthood.\n\n" +
      "Nevertheless, researchers draw a sharp distinction between restorative nostalgia and depressive rumination. Healthy nostalgia is bittersweet: although it acknowledges that a treasured moment has passed, the overarching emotional tone remains warm and motivating, inspiring people to reach out to old friends or pursue meaningful goals. By contrast, unproductive rumination traps a person in regret, repeatedly replaying mistakes or insisting that nothing good can ever happen again.\n\n" +
      "Understanding this mechanism also helps explain why nostalgia has become such a dominant force in modern media and consumer culture. From retro video-game consoles and vinyl record revivals to remakes of 1990s films, entertainment studios deliberately package familiar aesthetics to offer audiences a brief, comforting refuge from rapid technological and economic change. Neuroimaging data even suggest that viewing familiar childhood motifs activates reward pathways associated with social belonging and safety. While commercialized nostalgia can occasionally feel manipulative when used purely to sell merchandise, psychologists emphasize that the underlying impulse is deeply human: by looking backward with affection and gratitude, people gather the emotional confidence, resilience, and sense of continuity needed to step forward into an uncertain future. In an era of constant digital disruption, cherished memories serve not as an escape from reality, but as an anchor.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "How did seventeenth- and nineteenth-century doctors generally view nostalgia?",
        options_json: [
          "As a helpful coping strategy for soldiers stationed abroad",
          "As an illness or mental condition that hindered adaptation",
          "As a harmless side effect of listening to traditional folk music",
          "As a rare genetic trait found mostly in alpine populations",
        ],
        correct_answer:
          "As an illness or mental condition that hindered adaptation",
        explanation:
          "Paragraph 1 explains that nostalgia was classified as a medical disorder and later viewed as melancholia that prevented adapting to the present.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What did laboratory experiments show about participants who wrote about a cherished memory?",
        options_json: [
          "They became more withdrawn and reluctant to speak with strangers.",
          "They struggled to concentrate on problem-solving tasks afterward.",
          "They experienced higher self-esteem, optimism, and generosity.",
          "They forgot details about ordinary events from the previous week.",
        ],
        correct_answer:
          "They experienced higher self-esteem, optimism, and generosity.",
        explanation:
          "Paragraph 3 reports higher self-esteem, greater optimism, and increased willingness to help strangers and donate to charity.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "What is the 'reminiscence bump' mentioned in the fourth paragraph?",
        options_json: [
          "A temporary loss of smell caused by aging",
          "The strong emotional link to music heard during adolescence and early adulthood",
          "A sudden spike in anxiety when moving to a new city",
          "The habit of buying retro products to impress friends",
        ],
        correct_answer:
          "The strong emotional link to music heard during adolescence and early adulthood",
        explanation:
          "Paragraph 4 defines the reminiscence bump as ages 12–22, when melodies remain anchored to identity and evoke stronger emotion.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "According to the fifth paragraph, how does healthy nostalgia differ from depressive rumination?",
        options_json: [
          "Healthy nostalgia lasts only a few seconds, whereas rumination lasts weeks.",
          "Healthy nostalgia focuses on strangers, whereas rumination focuses on family.",
          "Healthy nostalgia feels warm and motivating rather than regretful and hopeless.",
          "Healthy nostalgia requires a sensory cue such as food or music.",
        ],
        correct_answer:
          "Healthy nostalgia feels warm and motivating rather than regretful and hopeless.",
        explanation:
          "Paragraph 5 contrasts bittersweet, motivating nostalgia with rumination that traps a person in regret.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Johannes Hofer coined the term 'nostalgia' while studying Swiss mercenaries.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 1 states that Hofer coined the term in 1688 and it was initially diagnosed among Swiss mercenaries.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "People rarely experience nostalgia during major life transitions such as starting university.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that nostalgia is triggered specifically during major life transitions like starting university or moving.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Smells can trigger vivid memories rapidly because of how the olfactory bulb connects to the brain.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 explains that the olfactory bulb connects directly to emotion and long-term memory regions.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Remakes of 1990s films consistently earn higher box-office profits than original screenplays.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "Paragraph 6 mentions remakes of 1990s films as part of commercialized nostalgia, but gives no box-office profit comparisons.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Psychologists believe commercialized nostalgia is always harmful to audiences.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 6 says it can 'occasionally feel manipulative' but emphasizes that the underlying impulse is deeply human and builds confidence.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-11-p5",
    passage_title: "Silencing the Anthropocene Ocean",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "Because sunlight fades within the top two hundred meters of the sea, marine animals evolved to rely primarily on sound rather than vision. Acoustic waves travel roughly four times faster in seawater than in air, allowing blue whales to communicate across entire ocean basins and snapping shrimp to coordinate reef defense. Over the past seventy years, however, industrial shipping, seismic oil surveys, and coastal pile-driving have transformed the underwater soundscape into a persistent roar.\n\n" +
      "Commercial cargo vessels are the single largest contributor to chronic marine noise. As massive propellers spin rapidly through the water, they create microscopic vapor bubbles that collapse violently—a phenomenon known as cavitation. Each collapsing bubble emits a sharp acoustic pulse, producing a low-frequency drone that overlaps directly with the vocalizations of baleen whales. Because their calls are masked by passing freighters, whales must either sing louder, consuming precious energy reserves, or abandon prime feeding grounds altogether.\n\n" +
      "Smaller species suffer equally serious disruptions. Laboratory tanks exposed to recorded outboard-motor noise show that juvenile damselfish lose their ability to detect the subtle crunching sounds of approaching predators. Similarly, migrating crabs and lobsters use the natural crackling chorus of healthy coral reefs to locate safe settlement habitats; when boat traffic drowns out that biological beacon, larvae drift aimlessly past suitable shelters.\n\n" +
      "Unlike chemical oil spills or floating plastics, underwater noise vanishes the moment its source is modified or switched off. Recognizing this rare reversibility, maritime engineers have begun testing quieter hull profiles and multi-bladed propellers designed to suppress cavitation. Simply slowing a container ship down by ten percent—a practice called slow steaming—not only cuts fuel bills and carbon emissions, but also reduces underwater acoustic output by nearly forty percent.\n\n" +
      "Port authorities are adding financial incentives to accelerate adoption across busy shipping lanes. In Vancouver and Rotterdam, vessels that meet strict acoustic certification standards receive substantial discounts on harbor docking fees, encouraging fleet operators to retrofit older propellers during scheduled dry-dock maintenance. Meanwhile, offshore wind developers now surround underwater pile-driving sites with 'bubble curtains'—perforated hoses laid on the seabed that release rising walls of compressed air, absorbing intense shockwaves before they radiate outward into sensitive dolphin and porpoise corridors. Acoustic monitoring buoys placed outside these curtains confirm steep drops in peak decibel levels during construction. International maritime regulators are also drafting voluntary quiet-ship guidelines for polar routes, where retreating sea ice is opening fragile habitats to commercial traffic for the first time. Together, these pragmatic engineering, financial, and policy measures demonstrate that global maritime trade, offshore renewable energy, and marine biodiversity do not have to compete destructively for the same underwater acoustic space, offering a quieter, healthier, and far more resilient future for marine ecosystems worldwide and migratory whale populations alike.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Because sunlight cannot reach deep water, sea creatures depend mainly on [1] instead of sight.",
        options_json: null,
        correct_answer: "sound",
        explanation:
          "Paragraph 1 states that marine animals evolved to rely primarily on 'sound' rather than vision.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Spinning ship propellers generate tiny vapor [2] whose collapse creates a loud low-frequency drone.",
        options_json: null,
        correct_answer: "bubbles",
        explanation:
          "Paragraph 2 explains that propellers create microscopic vapor 'bubbles' that collapse violently.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Young damselfish exposed to motor noise fail to hear approaching [3].",
        options_json: null,
        correct_answer: "predators",
        explanation:
          "Paragraph 3 notes that juvenile damselfish lose their ability to detect approaching 'predators'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Some major ports reward quieter ships by offering [4] on docking fees.",
        options_json: null,
        correct_answer: "discounts",
        explanation:
          "Paragraph 5 states that certified quiet vessels receive substantial 'discounts' on harbor docking fees.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "What dual benefit does 'slow steaming' provide to shipping companies and the ocean?",
        options_json: [
          "It eliminates the need for port docking fees and bubble curtains.",
          "It lowers both fuel consumption and underwater noise levels.",
          "It prevents coral reefs from cracking under heavy freighters.",
          "It doubles the speed at which acoustic waves travel in seawater.",
        ],
        correct_answer:
          "It lowers both fuel consumption and underwater noise levels.",
        explanation:
          "Paragraph 4 states that slowing down by 10% cuts fuel bills/emissions and reduces underwater noise by nearly 40%.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "How do 'bubble curtains' protect dolphins during offshore construction?",
        options_json: [
          "They guide dolphins away from ports toward deeper ocean basins.",
          "They block shockwaves from spreading through the surrounding water.",
          "They muffle the sound of snapping shrimp near coastal reefs.",
          "They replace pile-driving hammers with silent hydraulic drills.",
        ],
        correct_answer:
          "They block shockwaves from spreading through the surrounding water.",
        explanation:
          "Paragraph 5 explains that rising walls of compressed air absorb shockwaves before they radiate outward into dolphin corridors.",
        difficulty: "medium",
      },
    ],
  },

  // =========================================================================
  // PAPER 12
  // =========================================================================
  {
    passage_group_id: "ml-r-12-p1",
    passage_title: "The Evolution of Postal Systems",
    part_number: 1,
    difficulty: "easy",
    passage_text:
      "Long before electronic messaging, ancient and medieval empires relied on organized relay networks to carry royal decrees across vast territories. Riders mounted on fresh horses waited at roadside post stations so that urgent dispatches could [1] without pause from dawn until dusk across mountain passes and desert plains. For ordinary citizens, however, sending a personal letter remained slow and prohibitively expensive until the mid-nineteenth century, when Britain introduced the adhesive postage [2] in 1840. By charging a flat, affordable rate based on weight rather than distance, the reform encouraged millions of working households to [3] regularly with distant relatives and friends. As national railway lines expanded, postal agencies attached specialized sorting carriages directly to express trains, allowing trained clerks to [4] thousands of envelopes by destination while hurtling through the countryside. Later, the arrival of commercial aviation cut intercontinental delivery times from several weeks to mere days. Even in today's digital era, physical mail remains [5] for delivering legal contracts, official passports, and online shopping parcels. Modern sorting hubs now combine high-speed optical scanners with automated conveyor belts to [6] billions of items accurately each year.",
    questions: [
      {
        question_type: "gap_fill",
        question_text: "Complete gap [1] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "travel",
        explanation:
          "Relay stations allowed urgent dispatches to 'travel' continuously without pause.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [2] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "stamp",
        explanation:
          "In 1840 Britain introduced the adhesive postage 'stamp' (the Penny Black).",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [3] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "correspond",
        explanation:
          "Affordable flat rates encouraged families to 'correspond' (exchange letters) regularly.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [4] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "sort",
        explanation:
          "Sorting carriages allowed clerks to 'sort' envelopes by destination during the train journey.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [5] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "essential",
        explanation:
          "Physical mail remains 'essential' (or vital) for legal contracts, passports, and parcels.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text: "Complete gap [6] in the passage. Write ONE WORD ONLY.",
        options_json: null,
        correct_answer: "process",
        explanation:
          "Optical scanners and conveyor belts help sorting hubs 'process' billions of items accurately.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-12-p2",
    passage_title: "Neighborhood Pottery Clubs",
    part_number: 2,
    difficulty: "medium",
    passage_text:
      "Read the descriptions of ten pottery clubs (A–J) and match each person (1–8) to the club that meets all three of their requirements.\n\n" +
      "A. Riverstone Wheel Club: Focuses exclusively on wheel-throwing for adults (18+). Six-week beginner courses start every Monday at 18:30. Clay and firing included in the tuition. Located two minutes from Oakwood Metro station; no parking available.\n" +
      "B. Terra & Tea Studio: Casual drop-in hand-building club with no fixed course schedule. Open Thursday to Sunday 12:00–20:00. Herbal tea bar on-site. Uses air-dry clay only—no kiln firing offered.\n" +
      "C. Sunburst Glaze Lab: Advanced studio for experienced potters who already own or throw their own bisque ware. Specializes in crystalline glazes and high-fire reduction kilns. Open daily 08:00–22:00. Free basement car park.\n" +
      "D. Willow Creek Ceramics: Quiet rural barn offering weekend retreats and Friday morning classes (09:30–12:30). Teaches traditional coil and slab building with wood-ash glazes. Free outdoor parking; no public transit nearby.\n" +
      "E. Metro Clay Collective: 24-hour keycard access for independent members who have completed a safety test. Equipped with ten wheels, slab rollers, and electric kilns. Strict age minimum of 21. Two blocks from Central Square tram stop.\n" +
      "F. Junior Kiln & Craft: After-school club for teenagers aged 12–16. Meets Tuesdays and Thursdays 16:00–18:00. Covers pinch pots, animal sculpting, and bright underglaze painting. All materials and kiln firing included.\n" +
      "G. Old Mill Porcelain Guild: Specializes in translucent porcelain casting and fine brush decoration. Meets Wednesday evenings 19:00–21:30. Requires at least one year of prior ceramic experience. Limited street parking.\n" +
      "H. Courtyard Family Clay: Sunday morning sessions (10:00–12:30) where parents and children aged 6+ work side by side on simple bowls and tiles. Kiln-fired pieces ready for pickup two weeks later. Free courtyard parking.\n" +
      "I. Foundry Street Raku Club: Outdoor covered patio hosting monthly Saturday raku-firing parties (13:00–17:00). Participants bring bisque-fired pots to glaze and pull glowing-hot from the outdoor kiln. Dramatic smoky finishes; no indoor wheel classes.\n" +
      "J. Harborview Accessible Pottery: Ground-floor studio with height-adjustable wheels for wheelchair users and seated potters. Beginner-friendly Saturday afternoon classes (14:00–17:00). Glazing and electric kiln firing included.",
    questions: [
      {
        question_type: "matching",
        question_text:
          "1. Dilshod is a complete beginner who wants to learn wheel-throwing on Monday evenings and commutes by metro.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "A",
        explanation:
          "Riverstone Wheel Club (A) runs beginner wheel-throwing courses on Monday evenings at 18:30, two minutes from Oakwood Metro.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "2. Nigora wants an afternoon pottery class for her 14-year-old son on Tuesdays, with kiln firing included.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "F",
        explanation:
          "Junior Kiln & Craft (F) is for ages 12–16, meets Tuesdays 16:00–18:00, and includes kiln firing.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "3. Bekzod is 25, already knows how to throw pots safely, and works night shifts so he needs 24-hour studio access near a tram stop.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "E",
        explanation:
          "Metro Clay Collective (E) offers 24-hour keycard access for members 21+ who pass a safety test, two blocks from Central Square tram stop.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "4. Lola wants to learn porcelain decoration on Wednesday nights and has two years of pottery experience.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "G",
        explanation:
          "Old Mill Porcelain Guild (G) teaches porcelain casting and decoration on Wednesday evenings and requires at least one year of experience.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "5. Shakhzod drives his own car, wants to try outdoor raku firing on a Saturday afternoon, and already has bisque-fired pots ready.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "I",
        explanation:
          "Foundry Street Raku Club (I) holds Saturday afternoon raku-firing sessions (13:00–17:00) for participants with bisque-fired pots.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text:
          "6. Aziza wants a relaxed drop-in hand-building session on Friday afternoon with herbal tea, and she does not care about kiln firing.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "B",
        explanation:
          "Terra & Tea Studio (B) is open Thursday–Sunday for drop-in hand-building with an on-site tea bar and air-dry clay.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "7. Timur wants to attend a Sunday morning class together with his eight-year-old daughter and needs free parking.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "H",
        explanation:
          "Courtyard Family Clay (H) runs Sunday morning sessions for parents and children aged 6+ and offers free courtyard parking.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text:
          "8. Malohat uses a wheelchair, has never tried pottery before, and wants a Saturday afternoon class where glazing is included.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        correct_answer: "J",
        explanation:
          "Harborview Accessible Pottery (J) provides height-adjustable wheels on the ground floor, beginner Saturday afternoon classes, and includes glazing and firing.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-12-p3",
    passage_title: "Lighthouse Engineering",
    part_number: 3,
    difficulty: "hard",
    passage_text:
      "Match each paragraph (I–VI) to the most suitable heading (A–H). Two headings will not be used.\n\n" +
      "Headings:\n" +
      "A. Interlocking masonry built to resist breaking waves\n" +
      "B. Why GPS has made coastal towers obsolete\n" +
      "C. Focusing scattered candlelight into a sea beam\n" +
      "D. From open coal braziers to enclosed oil lamps\n" +
      "E. Distinct flash patterns as maritime signatures\n" +
      "F. The solitary routine of nineteenth-century keepers\n" +
      "G. Automation and solar conversion in modern towers\n" +
      "H. Acoustic foghorns replacing visual signals\n\n" +
      "Paragraph I\n" +
      "Early maritime beacons were little more than iron baskets of burning wood or coal hoisted atop coastal cliffs. While visible on clear nights, open braziers flickered unpredictably in gales, consumed tons of fuel, and were easily extinguished by driving rain. By the late eighteenth century, the invention of the Argand hollow-wick oil lamp—paired with a glass chimney—produced a steady, smokeless flame that could burn reliably inside a glazed lantern room.\n\n" +
      "Paragraph II\n" +
      "A steady flame alone, however, wasted most of its light upward into the sky and downward onto the rocks. In 1822, French physicist Augustin-Jean Fresnel unveiled a stepped glass assembly resembling a giant beehive of concentric prisms. By bending and reflecting stray rays horizontally toward the horizon, the Fresnel lens multiplied a single lamp's brightness by more than tenfold, projecting a beam visible thirty kilometers out to sea.\n\n" +
      "Paragraph III\n" +
      "Building a tower on an exposed offshore reef posed an even greater structural challenge than amplifying its light. When John Smeaton reconstructed the Eddystone Lighthouse in 1759, he modeled its curved base on the trunk of an oak tree and carved giant granite blocks with dovetail joints. Each stone locked physically into its neighbors above, below, and beside it, turning the entire tower into a unified rock monolith capable of deflecting Atlantic storm surges.\n\n" +
      "Paragraph IV\n" +
      "Once coastlines became dotted with dozens of beacons, captains needed a way to tell one headland from another in the dark. Clockwork mechanisms rotated segmented Fresnel panels around the lamp, creating unique sequences of flashes and eclipses—such as three quick blinks followed by ten seconds of darkness. Published in Admiralty light lists, these rhythmic signatures functioned like illuminated fingerprints along dangerous shipping lanes.\n\n" +
      "Paragraph V\n" +
      "Before electricity reached remote islands, keeping the clockwork wound and the wicks trimmed demanded relentless vigilance. Keepers lived in cramped stone quarters for months at a time, climbing spiral staircases every few hours to haul heavy brass weights back to the top of the tower and polish soot from the glass panes. During winter storms, supply boats were sometimes delayed for weeks, forcing families to ration flour and salted fish.\n\n" +
      "Paragraph VI\n" +
      "During the late twentieth century, solid-state electronics and satellite navigation transformed lighthouse operations. High-efficiency LED arrays powered by rooftop solar panels and deep-cycle batteries replaced heavy clockwork lenses and resident keepers alike. Although modern ships rely primarily on radar and digital charts, maritime agencies still maintain hundreds of automated towers as fail-safe visual backups in case electronic systems fail.",
    questions: [
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph I.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "D",
        explanation:
          "Paragraph I traces the shift from open coal/wood braziers to enclosed Argand oil lamps.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph II.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "C",
        explanation:
          "Paragraph II explains how Fresnel's stepped glass lens bent scattered light into a horizontal beam.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph III.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "A",
        explanation:
          "Paragraph III describes Smeaton's dovetail granite blocks designed to withstand Atlantic storm waves.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph IV.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "E",
        explanation:
          "Paragraph IV explains how rotating panels created unique flash rhythms so captains could identify headlands.",
        difficulty: "medium",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph V.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "F",
        explanation:
          "Paragraph V portrays the isolated, demanding daily duties of lighthouse keepers.",
        difficulty: "easy",
      },
      {
        question_type: "matching",
        question_text: "Choose the best heading for Paragraph VI.",
        options_json: ["A", "B", "C", "D", "E", "F", "G", "H"],
        correct_answer: "G",
        explanation:
          "Paragraph VI describes modern automation using solar panels, batteries, and LEDs.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-12-p4",
    passage_title: "Closing the Loop in Circular Fashion",
    part_number: 4,
    difficulty: "hard",
    passage_text:
      "Over the past twenty years, global clothing production has roughly doubled while the average number of times a garment is worn before being discarded has fallen by more than a third. Driven by ultra-low prices and rapid micro-seasons, this linear 'take-make-waste' model treats textiles as virtually disposable. In response, environmental engineers and apparel designers are promoting 'circular fashion'—an industrial system in which garments are built for longevity, repaired or resold repeatedly, and eventually broken down into raw fibers to weave new cloth.\n\n" +
      "At first glance, recycling an old cotton T-shirt seems as straightforward as melting down an aluminum soda can. In reality, textile recycling is far more complex. Most contemporary garments are not made from a single pure material; a typical pair of jeans or athletic hoodie blends cotton with polyester, elastane stretch fibers, nylon stitching, and metal rivets. Mechanical shredding—chopping worn fabric into fluff and spinning it into new yarn—shortens fiber length with every cycle, producing weaker cloth that must be blended with virgin cotton to remain durable.\n\n" +
      "Chemical recycling offers a promising alternative by dissolving blended fabrics at the molecular level. Specialized solvents can separate polyester from cotton cellulose, allowing the synthetic polymer to be repolymerized into virgin-grade thread without losing strength. However, chemical plants require massive capital investment, strict solvent-recovery controls, and steady supplies of sorted feedstock. Until automated near-infrared optical scanners can sort thousands of tons of mixed donations by exact fiber composition, chemical recyclers face steep operating costs.\n\n" +
      "Because fiber-to-fiber recycling remains expensive and technically constrained, circular-fashion advocates stress that keeping existing clothes in active use delivers far greater environmental savings than shredding them prematurely. Extending a garment's wearable life by just nine months reduces its carbon, water, and waste footprints by twenty to thirty percent. Leading outdoor-gear brands have therefore established dedicated repair workshops, offering free zipper replacements and patch kits to discourage customers from tossing slightly worn jackets.\n\n" +
      "Digital resale platforms have also reshaped consumer habits, particularly among younger shoppers who view secondhand vintage pieces as unique rather than stigmatized. Yet economists caution that resale alone does not guarantee sustainability if buyers use the cash earned from selling old coats to fund even larger hauls of cheap fast fashion. True circularity requires slowing total production volume alongside improving recovery technology.\n\n" +
      "Ultimately, transforming the apparel industry demands changes at the drawing board long before a garment reaches a store shelf. Designers are now experimenting with 'mono-material' construction—sewing cotton shirts with pure cotton thread, natural corozo-nut buttons, and laser-etched care instructions rather than synthetic polyester labels—so that future recyclers can process them effortlessly without costly manual disassembly. Progressive manufacturers are also embedding scannable digital product passports inside seams to tell sorters the exact fiber blend, dye chemistry, and repair history of each piece. Combined with stronger producer-responsibility laws, only when durability, repairability, and clean end-of-life recovery are designed in from the very start can global fashion finally move beyond its wasteful disposable era and operate sustainably within planetary boundaries for many future generations to come.",
    questions: [
      {
        question_type: "mcq",
        question_text:
          "Why is mechanical textile recycling less effective than recycling aluminum cans?",
        options_json: [
          "Cotton fibers cannot be dyed a second time after shredding.",
          "Shredding shortens fibers and most clothes contain mixed materials.",
          "Recycling machines consume more water than growing new cotton.",
          "Consumers refuse to buy garments made from recycled yarns.",
        ],
        correct_answer:
          "Shredding shortens fibers and most clothes contain mixed materials.",
        explanation:
          "Paragraph 2 explains that clothes blend multiple materials (cotton, polyester, elastane, rivets) and mechanical shredding shortens fibers, weakening the resulting cloth.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What is a major obstacle currently limiting chemical textile recycling?",
        options_json: [
          "Chemically recycled polyester is weaker than mechanically shredded yarn.",
          "The solvents used cannot separate cotton from synthetic fibers.",
          "High setup costs and the need for accurately sorted waste textiles.",
          "Most countries prohibit chemical recycling plants near urban centers.",
        ],
        correct_answer:
          "High setup costs and the need for accurately sorted waste textiles.",
        explanation:
          "Paragraph 3 notes that chemical plants require massive capital investment and steady supplies of sorted feedstock via optical scanners.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "Why do circular-fashion advocates prioritize repair and extended wear over immediate recycling?",
        options_json: [
          "Repair workshops generate higher retail profits than selling new clothes.",
          "Keeping garments in use longer cuts environmental impacts more effectively.",
          "Zippers and buttons cannot be removed from jackets before shredding.",
          "Optical scanners only work on garments that have been repaired first.",
        ],
        correct_answer:
          "Keeping garments in use longer cuts environmental impacts more effectively.",
        explanation:
          "Paragraph 4 states that extending a garment's life by nine months reduces carbon, water, and waste footprints by 20–30%.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What is the goal of 'mono-material' garment design mentioned in the final paragraph?",
        options_json: [
          "To make clothes heavier so they last through winter storms",
          "To use a single fiber type so garments are easy to recycle later",
          "To eliminate buttons and zippers from all formal clothing",
          "To lower factory wages by simplifying sewing patterns",
        ],
        correct_answer:
          "To use a single fiber type so garments are easy to recycle later",
        explanation:
          "Paragraph 6 explains that sewing cotton shirts with cotton thread and removable buttons lets future recyclers process them effortlessly.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Global clothing production has roughly doubled over the last twenty years.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 1 explicitly states that global clothing production has roughly doubled over the past twenty years.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Mechanically recycled cotton can be spun into pure, full-strength fabric without adding any new cotton.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 2 states that mechanically shredded cloth must be blended with virgin cotton to remain durable.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Some outdoor-gear brands repair customers' zippers free of charge.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "True",
        explanation:
          "Paragraph 4 notes that leading outdoor-gear brands offer free zipper replacements and patch kits.",
        difficulty: "easy",
      },
      {
        question_type: "tfni",
        question_text:
          "Government tax breaks for secondhand clothing stores have doubled resale profits in Europe.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "No Information",
        explanation:
          "The passage mentions digital resale platforms, but says nothing about government tax breaks or European resale profits.",
        difficulty: "medium",
      },
      {
        question_type: "tfni",
        question_text:
          "Buying and selling secondhand clothes automatically reduces overall fast-fashion consumption.",
        options_json: ["True", "False", "No Information"],
        correct_answer: "False",
        explanation:
          "Paragraph 5 warns that resale does not guarantee sustainability if sellers use the earned cash to buy even more cheap fast fashion.",
        difficulty: "medium",
      },
    ],
  },
  {
    passage_group_id: "ml-r-12-p5",
    passage_title: "The Science of Placebo Trials",
    part_number: 5,
    difficulty: "hard",
    passage_text:
      "In modern clinical medicine, proving that a new pill genuinely works requires more than showing that patients feel better after swallowing it. Many ailments—from seasonal colds to mild back pain—naturally improve over time, while the simple ritual of visiting a trusted doctor can trigger measurable relief. To separate true pharmacological power from expectation and natural recovery, researchers rely on randomized, double-blind, placebo-controlled trials.\n\n" +
      "In a classic trial, volunteers are randomly assigned to receive either the active drug or an identical-looking sugar pill containing no medicinal ingredients. Crucially, neither the patient nor the clinician recording the symptoms knows who received which capsule until the study concludes. This 'double-blind' safeguard prevents unconscious bias: a doctor who believes a patient took the real medicine might otherwise interpret ambiguous progress more optimistically.\n\n" +
      "Far from being mere psychological trickery, the placebo effect produces concrete biological changes inside the human nervous system. Neuroimaging studies reveal that expecting pain relief prompts the brain to release endorphins—natural opioid peptides that bind to the same receptors targeted by morphine. In Parkinson's disease trials, patients given inert capsules have even demonstrated temporary surges of dopamine in the striatum, briefly easing muscle stiffness.\n\n" +
      "Equally intriguing is the flip side of expectation, known as the nocebo effect. When participants are warned extensively about potential side effects such as headaches or nausea, a significant fraction of those taking dummy pills report experiencing those exact symptoms. Because ethical guidelines require doctors to disclose known risks, clinicians face a delicate communication challenge: informing patients honestly without inadvertently triggering anxiety-driven discomfort.\n\n" +
      "Recently, scientists have tested 'open-label' placebos—telling patients transparently that a pill contains no active medicine while explaining clearly how conditioned healing responses work in the body. Surprisingly, several randomized trials on irritable bowel syndrome, chronic lower-back pain, and cancer-related fatigue found that honest placebos still outperformed no-treatment control groups by a clinically meaningful margin. Researchers suspect that the supportive clinical encounter itself—listening attentively, validating symptoms, and establishing a structured daily routine—reinforces biological self-regulation even without deception. Equally important, placebo arms remain indispensable when evaluating new vaccines, surgical procedures, and digital health apps, where expectation alone can otherwise mimic genuine therapeutic progress. In parallel, medical schools are training future physicians to harness positive framing ethically, recognizing that clear explanations and empathetic reassurance measurably amplify standard pharmacological treatments. Rather than dismissing placebo responses as statistical noise, modern medicine increasingly treats them as a vital window into brain-body communication. As scientists unravel how belief, ritual, and neurochemistry intertwine, the humble sugar pill continues to sharpen both experimental rigor and compassionate, everyday bedside care Across modern clinics and research hospitals worldwide, physicians now recognize that transparent communication and genuine empathy measurably enhance clinical outcomes and long-term patient recovery across diverse medical settings.",
    questions: [
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Researchers use double-blind trials to separate a drug's real effect from natural recovery and patient [1].",
        options_json: null,
        correct_answer: "expectation",
        explanation:
          "Paragraph 1 states that trials separate true pharmacological power from 'expectation' and natural recovery.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Keeping both patients and doctors unaware of capsule assignments prevents unconscious [2].",
        options_json: null,
        correct_answer: "bias",
        explanation:
          "Paragraph 2 explains that the double-blind safeguard prevents unconscious 'bias'.",
        difficulty: "easy",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Expecting relief causes the brain to release natural painkillers called [3].",
        options_json: null,
        correct_answer: "endorphins",
        explanation:
          "Paragraph 3 states that expecting pain relief prompts the brain to release 'endorphins'.",
        difficulty: "medium",
      },
      {
        question_type: "gap_fill",
        question_text:
          "Complete the summary using ONE WORD ONLY from the passage: Warning volunteers about side effects can cause dummy pills to trigger unpleasant symptoms through the [4] effect.",
        options_json: null,
        correct_answer: "nocebo",
        explanation:
          "Paragraph 4 defines this negative expectation phenomenon as the 'nocebo' effect.",
        difficulty: "easy",
      },
      {
        question_type: "mcq",
        question_text:
          "What did neuroimaging and clinical studies reveal about Parkinson's patients given inert capsules?",
        options_json: [
          "They experienced permanent recovery without needing standard medication.",
          "Their brains temporarily released dopamine, briefly easing stiffness.",
          "They could immediately tell the difference between sugar pills and real drugs.",
          "They suffered severe nocebo headaches during brain scans.",
        ],
        correct_answer:
          "Their brains temporarily released dopamine, briefly easing stiffness.",
        explanation:
          "Paragraph 3 notes that Parkinson's patients given inert capsules demonstrated temporary surges of dopamine in the striatum, briefly easing muscle stiffness.",
        difficulty: "medium",
      },
      {
        question_type: "mcq",
        question_text:
          "What surprising result emerged from 'open-label' placebo studies?",
        options_json: [
          "Patients who knew they were taking a dummy pill still improved more than untreated groups.",
          "Honest placebos worked better than morphine for severe surgical pain.",
          "Volunteers refused to swallow capsules once told they contained no medicine.",
          "Doctors were unable to record symptoms accurately without double-blinding.",
        ],
        correct_answer:
          "Patients who knew they were taking a dummy pill still improved more than untreated groups.",
        explanation:
          "Paragraph 5 reports that honest placebos still outperformed no-treatment control groups in trials on irritable bowel syndrome and chronic fatigue.",
        difficulty: "easy",
      },
    ],
  },
];
