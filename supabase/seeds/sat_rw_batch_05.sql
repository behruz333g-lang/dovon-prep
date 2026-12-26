-- =============================================================================
-- Dovon Prep Sprint 2 Batch: sat_rw_batch_05.sql (50 questions)
-- =============================================================================

INSERT INTO public.questions (
  id, section, domain, skill, difficulty, passage, question_text,
  options_json, correct_option, explanation, is_math, created_by
) VALUES
  (
    '00000000-0000-4000-d005-000000000001'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Marine biologist Dr. Elena Brooks proposes that giant manta rays leap high above ocean waves mainly to dislodge parasitic copepods clinging to their skin through sheer splash impact.

Text 2
Oceanographer Dr. Marcus Reid tracked manta rays in the Revillagigedo Islands and noted that leaping occurs most frequently at dusk when large schools gather near underwater seamounts—even among rays visibly free of parasites. Because each belly-flop sends thunderous acoustic booms underwater, Reid suggests the jumps serve primarily as social signals rallying distant rays.$qs$,
    $qs$Based on the texts, how would Marcus Reid (Text 2) most likely respond to Elena Brooks's hypothesis (Text 1)?$qs$,
    $qs${"A":"By claiming that parasitic copepods live exclusively near underwater seamounts","B":"By agreeing that dislodging parasites is the sole reason manta rays gather in schools","C":"By asserting that manta rays jump only during daylight hours to avoid predators","D":"By arguing that acoustic signaling during social gatherings better explains why parasite-free rays leap"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Reid observes parasite-free rays leaping in social dusk gatherings and proposes underwater acoustic signaling as the primary function. Option A is the strongest distractor, inventing a habitat claim about copepods not found in either text.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000002'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Archaeologist Samuel Osei argues that seventeenth-century West African brass plaques from Benin City were crafted solely as commemorative portraits honoring deceased kings inside royal palace courtyards.

Text 2
Art historian Amara Diallo examined dozens of Benin plaques alongside Portuguese ship manifests and oral chronicles. She notes that many plaques depict Portuguese sailors carrying coral beads and manilla bracelets, suggesting the artworks also served as visual archives documenting diplomatic alliances and Atlantic trade wealth.$qs$,
    $qs$Based on the texts, how does Amara Diallo's view (Text 2) differ from Samuel Osei's view (Text 1)?$qs$,
    $qs${"A":"Diallo suggests that the plaques were created centuries earlier than Osei estimates.","B":"Diallo argues that Portuguese sailors rather than Benin artisans cast the original brass plaques.","C":"Diallo claims that Benin City plaques were displayed in coastal harbors instead of palace courtyards.","D":"Diallo contends that the plaques recorded foreign trade and diplomacy in addition to royal prestige."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Osei narrows the plaques' purpose to honoring deceased kings, whereas Diallo argues they 'also served as visual archives documenting diplomatic alliances and Atlantic trade wealth.' Option B is the strongest distractor, falsely attributing craftsmanship to Portuguese sailors.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000003'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Agricultural economist Priya Sharma recommends replacing open irrigation canals with buried drip-irrigation pipes across arid river basins, noting that underground delivery eliminates surface evaporation and cuts farm water withdrawals by nearly half.

Text 2
Hydrologist Thomas Alvarez cautions that while buried drip pipes reduce immediate water loss on individual farms, open earthen canals steadily leak moisture downward into underground aquifers. Switching an entire valley to sealed pipes can inadvertently starve nearby wells and wetlands that depend on canal seepage.$qs$,
    $qs$Based on the texts, what concern does Thomas Alvarez (Text 2) raise about Priya Sharma's recommendation (Text 1)?$qs$,
    $qs${"A":"Buried drip pipes cost far more to repair than open earthen canals.","B":"Surface evaporation actually increases when farms switch to underground pipes.","C":"Preventing canal seepage can unintentionally deprive aquifers and wetlands of water.","D":"Arid river basins lack enough groundwater to support agricultural wells."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Alvarez warns that eliminating canal leakage deprives underground aquifers, nearby wells, and wetlands of needed recharge. Option A is the strongest distractor, introducing repair costs not mentioned in either passage.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000004'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Musicologist Clara Jensen maintains that Wolfgang Amadeus Mozart composed his late symphonies rapidly in solitary bursts, rarely revising melodic themes once he inked them onto score paper.

Text 2
Manuscript specialist Peter Hoffmann used multispectral imaging to inspect erased pencil sketches beneath Mozart's ink manuscripts. He uncovered crossed-out transitional bars and revoiced horn passages, showing that Mozart's apparent ease concealed deliberate editing and structural experimentation.$qs$,
    $qs$Based on the texts, how do Peter Hoffmann's findings (Text 2) relate to Clara Jensen's claim (Text 1)?$qs$,
    $qs${"A":"They confirm Jensen's assertion that Mozart preferred writing horn passages without preliminary sketches.","B":"They demonstrate that multispectral imaging cannot detect ink revisions on eighteenth-century paper.","C":"They prove that Mozart's assistants completed most of the erased pencil sketches.","D":"They suggest Jensen underestimated how much Mozart revised his scores before finalizing them."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Hoffmann's discovery of erased pencil sketches, crossed-out bars, and revoiced passages contradicts Jensen's claim that Mozart rarely revised his themes. Option C is the strongest distractor, inventing assistants not mentioned in Text 2.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000005'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Urban ecologist Hannah Patel argues that turning abandoned elevated freight railways into narrow linear parks—like New York's High Line—benefits cities by cooling summer pavement temperatures and drawing pedestrians outdoors.

Text 2
Sociologist Jamal Brooks acknowledges that elevated rail parks attract visitors and greenery, yet his interviews with longtime neighborhood renters reveal a downside: luxury apartment towers quickly cluster beside the new walkways, driving up rents and pricing out working families.$qs$,
    $qs$Based on the texts, both Hannah Patel and Jamal Brooks would most likely agree that elevated rail parks$qs$,
    $qs${"A":"cool summer street temperatures more effectively than ground-level city parks.","B":"prevent luxury apartment developers from building near industrial neighborhoods.","C":"lower surrounding housing rents for longtime neighborhood residents.","D":"bring greenery and foot traffic to formerly abandoned urban corridors."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Patel notes the parks draw pedestrians outdoors and Brooks explicitly 'acknowledges that elevated rail parks attract visitors and greenery.' Option A is the strongest distractor, inventing a comparison with ground-level parks not found in either text.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000006'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Paleontologist David Park concludes that the long, slender claws of the dinosaur Therizinosaurus evolved primarily as defensive spears to fend off giant carnivores stalking Cretaceous floodplains.

Text 2
Biomechanist Susan Lee modeled stress fractures on digital scans of Therizinosaurus claws and found they were surprisingly brittle when struck sideways against bone. Instead, her simulations show the three-foot claws excelled at hooking and pulling high tree branches downward toward the herbivore's beak.$qs$,
    $qs$Based on the texts, why would Susan Lee (Text 2) question David Park's conclusion (Text 1)?$qs$,
    $qs${"A":"Therizinosaurus lived exclusively in treeless deserts without large carnivores.","B":"Giant Cretaceous carnivores possessed thicker skin than dinosaur claws could pierce.","C":"Herbivores with beaks rarely needed to reach high tree branches for food.","D":"Mechanical modeling indicates the claws were too fragile under lateral impact to serve reliably as combat weapons."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Lee's stress modeling showed the claws were brittle when striking bone sideways, favoring branch-pulling over combat defense. Option B is the strongest distractor, inventing claims about carnivore skin thickness.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000007'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'easy',
    $qs$Text 1
Behavioral economist Laura Gomez contends that displaying calorie counts beside café pastries reliably nudges customers toward lighter snacks by making nutritional trade-offs visible at the counter.

Text 2
Public health researcher Kenji Sato tracked receipts at twelve campus coffee shops before and after calorie labels appeared. While pastry sales dipped slightly during the first two weeks, purchases rebounded completely by month three, as regular commuters stopped reading familiar menu boards.$qs$,
    $qs$Based on the texts, how would Kenji Sato (Text 2) most likely respond to Laura Gomez's claim (Text 1)?$qs$,
    $qs${"A":"By proposing that cafés replace calorie labels with higher pastry prices","B":"By arguing that customers deliberately choose higher-calorie pastries after seeing nutritional labels","C":"By asserting that campus coffee shops sell fewer pastries than neighborhood cafés","D":"By noting that any behavioral shift from calorie labels may fade quickly once customers stop noticing the signs"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Sato observed only a brief two-week dip before sales rebounded completely as regulars tuned out familiar menus. Option B is the strongest distractor, misreading a rebound to baseline as an active preference for higher-calorie items.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000008'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Literary critic Nora Alvarez praises twentieth-century minimalist short stories for stripping away ornate adjectives and authorial commentary, arguing that sparse prose trusts readers to infer characters' quiet heartbreak from everyday objects.

Text 2
Novelist Victor Mensah admires the restraint of minimalist fiction, yet he contends that relentless understatement can flatten cultural voices rooted in oral storytelling. In traditions where vivid hyperbole and rhythmic digression carry communal history, trimming every sentence to bare nouns risks muting emotional urgency.$qs$,
    $qs$Based on the texts, what point would Victor Mensah (Text 2) most likely make in response to Nora Alvarez (Text 1)?$qs$,
    $qs${"A":"Readers generally fail to infer emotional meaning from everyday objects in short stories.","B":"Ornate adjectives always distract audiences from communal history in oral traditions.","C":"Sparse, understated prose is ill-suited to every cultural storytelling tradition and can diminish expressive vitality.","D":"Twentieth-century minimalist writers borrowed their sentence structures from oral folk tales."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Mensah grants admiration for minimalist restraint while warning that trimming away hyperbole and rhythmic digression can flatten oral-rooted voices. Option A is the strongest distractor, exaggerating Mensah's cultural critique into a blanket claim about reader comprehension.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000009'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Robotics engineer Mei-Ling Zhou advocates deploying swarms of tiny, inexpensive autonomous drones to pollinate commercial orchards whenever honeybee colonies decline, arguing that synchronized micro-drones can hover precisely beside delicate blossoms.

Text 2
Botanist Alan Mercer tested prototype micro-drones in pear orchards and found that spinning rotor blades generated downward air gusts strong enough to bruise fragile petals and scatter pollen away from stigmas. He concludes that orchardists gain far more by planting wildflower strips that sustain native mason bees.$qs$,
    $qs$Based on the texts, how does Alan Mercer's test (Text 2) challenge Mei-Ling Zhou's proposal (Text 1)?$qs$,
    $qs${"A":"It indicates that wildflower strips eliminate the need for commercial irrigation in pear orchards.","B":"It proves that micro-drones cannot locate pear blossoms without human pilots.","C":"It demonstrates that native mason bees outnumber honeybees in all commercial orchards.","D":"It shows that drone airflow can physically damage blossoms and hinder the pollen transfer Zhou expects them to perform."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Mercer's field test found rotor gusts bruised petals and blew pollen away from stigmas, directly undercutting Zhou's claim of delicate precision. Option B is the strongest distractor, inventing a navigation limitation not present in Text 2.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000010'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Astronomer Dr. Liam O'Connor argues that the mysterious dark streaks occasionally photographed on steep Martian slopes are briny liquid water trickling briefly down sunlit craters during warm afternoons.

Text 2
Planetary geologist Dr. Tessa Kim analyzed thermal imaging and slope angles of those same Martian streaks and discovered they occur only on slopes steeper than 27 degrees—the exact threshold where dry dust avalanches slide downhill—and show no moisture signature in infrared spectra.$qs$,
    $qs$Based on the texts, how do Tessa Kim's observations (Text 2) affect Liam O'Connor's argument (Text 1)?$qs$,
    $qs${"A":"They confirm that warm Martian afternoons melt subsurface ice on gentle slopes.","B":"They show that Martian dust avalanches occur only during winter nights.","C":"They prove that infrared spectra cannot detect salt water inside steep craters.","D":"They suggest the streaks are caused by dry granular slides rather than flowing liquid brine."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because the 27-degree slope cutoff matches dry dust avalanches and the absence of infrared water signatures undercuts O'Connor's briny water hypothesis. Option C is the strongest distractor, distorting a lack of water signal into a claim that the instruments cannot detect brine.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000011'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Historian of science Rebecca Lane credits seventeenth-century royal academies with launching modern chemistry by publishing standardized Latin treatises that allowed European scholars to verify experiments across borders.

Text 2
Archivist Daniel Cho points out that decades before royal academies printed Latin journals, vernacular workshop manuals written by glassmakers, dyers, and apothecaries circulated practical recipes for acids, salts, and distillation furnaces, laying the empirical groundwork upon which academy chemists later built.$qs$,
    $qs$Based on the texts, how would Daniel Cho (Text 2) most likely qualify Rebecca Lane's account (Text 1)?$qs$,
    $qs${"A":"By arguing that royal academies discouraged glassmakers and dyers from publishing experiments","B":"By claiming that seventeenth-century Latin treatises contained fewer accurate recipes than modern textbooks","C":"By asserting that practical craft manuals had already established key experimental foundations prior to formal academy publications","D":"By denying that standardized Latin treatises helped European scholars communicate across borders"}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Cho traces chemistry's empirical groundwork back to vernacular workshop manuals predating the royal academies' Latin journals. Option D is the strongest distractor, claiming Cho denies cross-border communication when he simply adds earlier craft origins.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000012'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Linguist Paulina Novak argues that endangered indigenous languages can best be preserved by compiling comprehensive dictionaries and grammatical textbooks before the last fluent elders pass away.

Text 2
Anthropologist Mateo Silva values written dictionaries as reference tools, yet he observes that shelves of grammar books rarely produce new speakers. Real revitalization, he argues, happens in immersion preschools and family kitchens where young children hear and speak the language during daily play and cooking.$qs$,
    $qs$Based on the texts, both Paulina Novak and Mateo Silva would most likely agree that$qs$,
    $qs${"A":"grammar textbooks alone are sufficient to create fluent young speakers.","B":"dictionaries are more useful to linguists than daily conversations in family kitchens.","C":"immersion preschools are ineffective unless children already know basic grammar rules.","D":"written reference materials have a role to play in documenting endangered languages."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Novak advocates compiling dictionaries and Silva explicitly 'values written dictionaries as reference tools' even while stressing immersion for revitalization. Option A is the strongest distractor, directly contradicting Silva's central claim.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000013'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Architect Maya Lin argues that memorial landscapes should avoid towering marble statues and instead carve subtle incisions into natural stone and grass, inviting visitors to walk down into quiet reflection.

Text 2
Art historian Owen Carter admires understated minimalist memorials for evoking personal contemplation, yet he notes that abstract stone walls can leave visitors unfamiliar with a historical event uncertain about what occurred there. Pairing minimalist forms with modest narrative inscriptions, he suggests, preserves serenity while educating future generations.$qs$,
    $qs$Based on the texts, what adjustment to Maya Lin's approach (Text 1) does Owen Carter (Text 2) suggest?$qs$,
    $qs${"A":"Replacing quiet stone landscapes with towering marble statues of historical figures","B":"Closing minimalist memorials to visitors who lack prior knowledge of the historical event","C":"Avoiding natural grass and stone materials in favor of bronze plaques","D":"Including brief explanatory text alongside understated forms so visitors understand the history commemorated"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Carter recommends 'pairing minimalist forms with modest narrative inscriptions' to inform visitors unfamiliar with the event without sacrificing serenity. Option A is the strongest distractor, completely misstating Carter's admiration for minimalist memorials.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000014'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Neurobiologist Claire Foster argues that birds migrating thousands of miles navigate primarily by reading Earth's magnetic field through light-sensitive cryptochrome proteins inside their retinas.

Text 2
Ethologist Henrik Lind tested homing pigeons fitted with gentle olfactory blocks that temporarily dulled their sense of smell. Even under clear skies with intact vision, odor-deprived pigeons flew far off course from unfamiliar release sites, indicating that airborne scent maps play a decisive role alongside or even ahead of magnetic cues.$qs$,
    $qs$Based on the texts, how do Henrik Lind's results (Text 2) relate to Claire Foster's claim (Text 1)?$qs$,
    $qs${"A":"They show that magnetic fields disrupt a bird's sense of smell near unfamiliar release sites.","B":"They prove that cryptochrome proteins inside bird retinas respond primarily to airborne scents.","C":"They confirm that homing pigeons navigate exclusively by watching landmarks under clear skies.","D":"They indicate that magnetic sensing in the retina may not be sufficient on its own for accurate long-distance navigation."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because pigeons with intact retinas still got lost when their sense of smell was blocked, implying magnetic vision alone isn't enough. Option B is the strongest distractor, conflating retinal proteins with olfaction.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000015'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Sociologist Anita Rao finds that teenagers who join volunteer neighborhood cleanups report stronger civic pride and higher trust in local officials six months later, suggesting community service naturally cultivates lifelong democratic engagement.

Text 2
Political scientist Kevin Patel analyzed longitudinal youth surveys and noticed that teens who signed up for volunteer cleanups already scored much higher in civic trust before the events began. When researchers compared participants to equally enthusiastic peers placed on a waitlist, the cleanup group showed virtually no extra gain in political trust.$qs$,
    $qs$Based on the texts, how would Kevin Patel (Text 2) most likely interpret Anita Rao's findings (Text 1)?$qs$,
    $qs${"A":"As evidence that waitlist delays frustrate teenagers and reduce their trust in local officials","B":"As demonstrating that longitudinal surveys are less accurate than six-month follow-up interviews","C":"As proving that neighborhood cleanups last too briefly to build lasting friendships","D":"As reflecting self-selection by already civic-minded youth rather than a causal effect of volunteering itself"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Patel's waitlist comparison shows participants already had high civic trust beforehand and gained no extra boost relative to equally eager waitlisted peers. Option A is the strongest distractor, inventing frustration over waitlists.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000016'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Classicist Dr. Julian Vance maintains that ancient Greek tragic playwrights like Sophocles wrote primarily for live civic performance in open-air amphitheaters, viewing written scripts merely as rehearsal aids.

Text 2
Papyrus scholar Dr. Nadia Haddad notes that fifth-century Athenian bookstalls were already briskly selling copies of Euripides' tragedies to private readers, and playwrights began weaving intricate verbal allusions that readers could savor on a second pass—details easily missed amid a noisy festival crowd.$qs$,
    $qs$Based on the texts, what evidence does Nadia Haddad (Text 2) offer against Julian Vance's view (Text 1)?$qs$,
    $qs${"A":"Open-air amphitheaters were too small to accommodate Athenian festival crowds.","B":"Fifth-century playwrights refused to let actors use written scripts during rehearsals.","C":"Commercial book sales and subtle literary layering show playwrights also crafted tragedies for private reading.","D":"Sophocles and Euripides disagreed publicly about whether plays should be sold as papyrus scrolls."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Haddad cites Athenian bookstall sales and layered verbal allusions suited to rereading to counter Vance's claim that scripts were mere rehearsal aids. Option D is the strongest distractor, fabricating a dispute between Sophocles and Euripides.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000017'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'medium',
    $qs$Text 1
Economist David Wu argues that raising minimum wages in small hospitality businesses inevitably forces café owners to lay off part-time cashiers to balance higher payroll expenses.

Text 2
Labor researcher Sofia Alvarez tracked county employment records across neighboring states after minimum-wage hikes and found virtually identical hiring rates among cafés on both sides of the border. Owners absorbed higher hourly pay primarily through slightly faster customer table turnover and reduced staff quitting, which slashed costly retraining.$qs$,
    $qs$Based on the texts, how would Sofia Alvarez (Text 2) most likely respond to David Wu's argument (Text 1)?$qs$,
    $qs${"A":"By agreeing that cafés on state borders face uniquely high retraining expenses","B":"By asserting that higher minimum wages motivate café owners to fire full-time managers instead of cashiers","C":"By claiming that café customers stop tipping when hourly wages increase","D":"By pointing out that lower employee turnover and operational adjustments can offset higher wage costs without job cuts"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Alvarez found no employment drop and identified lower turnover (saving retraining costs) plus faster table turnover as how owners absorbed higher pay. Option B is the strongest distractor, inventing layoffs of managers.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000018'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Environmental engineer Dr. Leo Martin promotes large-scale coastal seawalls as the most dependable defense against rising storm surges, pointing to Rotterdam's monumental movable storm barriers as proof that concrete engineering can safeguard dense port cities.

Text 2
Coastal geomorphologist Dr. Hannah Sato warns that rigid seawalls deflect wave energy downward, scouring away protective sandbars and salt marshes just outside the wall. Once natural buffers erode, storm waves crash directly against aging concrete at full height—meaning seawalls can unintentionally heighten long-term catastrophe risk unless paired with restored coastal wetlands.$qs$,
    $qs$Based on the texts, how would Hannah Sato (Text 2) most likely characterize Leo Martin's reliance on seawalls (Text 1)?$qs$,
    $qs${"A":"As an approach that ignores how hard barriers erode natural wave-absorbing ecosystems and leave cities more exposed if walls age or fail","B":"As flawed because Rotterdam's movable storm barriers failed during recent coastal storms","C":"As impractical because salt marshes cannot survive alongside dense concrete port cities","D":"As overly expensive compared to relocating entire port cities inland"}$qs$::jsonb,
    'A',
    $qs$Option A is correct because Sato argues rigid seawalls scour away sandbars and marshes that absorb wave energy, raising long-term risk unless paired with wetlands. Option B is the strongest distractor, claiming Rotterdam's barriers failed when Text 2 never mentions Rotterdam failing.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000019'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Cognitive psychologist Mark Chen asserts that reading long-form print novels cultivates deeper empathy than watching film adaptations, because prose forces readers to imagine characters' unspoken thoughts rather than passively observing actors' faces.

Text 2
Media scholar Grace Okafor measured viewers' emotional inference after experiencing either a short story or its faithful film version. Both groups scored similarly on empathy scales, though film viewers noticed subtle spatial isolation and lingering background glances that prose readers skipped over, suggesting different media engage empathetic attention through distinct cues.$qs$,
    $qs$Based on the texts, how does Grace Okafor's study (Text 2) challenge Mark Chen's assertion (Text 1)?$qs$,
    $qs${"A":"It shows that film adaptations eliminate the need for readers to pay attention to spoken dialogue.","B":"It demonstrates that actors' facial expressions confuse viewers trying to interpret unspoken thoughts.","C":"It proves that short stories foster less empathy than long-form print novels.","D":"It finds comparable empathy scores across media and suggests visual storytelling supplies its own active emotional cues rather than inducing passive viewing."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Okafor found similar empathy scores and observed viewers actively picking up visual cues (spatial isolation, lingering glances), countering Chen's claim of passive film viewing and print superiority. Option C is the strongest distractor, inventing a comparison between short stories and novels.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000020'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Paleoanthropologist Dr. Arthur Vance argues that early Homo sapiens outcompeted Neanderthals in Ice Age Europe largely because humans possessed superior throwing spears that let hunters strike prey safely from a distance.

Text 2
Zooarchaeologist Dr. Miriam Solis analyzed thousands of fossilized reindeer and horse bones from contemporaneous Neanderthal and early human caves in southern France. Both groups hunted the exact same prime-age adult prey at identical seasonal sites and suffered comparable rates of hunting fractures, undermining claims of a decisive human technological hunting edge.$qs$,
    $qs$Based on the texts, why does Miriam Solis's bone analysis (Text 2) weaken Arthur Vance's explanation (Text 1)?$qs$,
    $qs${"A":"It reveals that Neanderthals hunted smaller animals that did not require throwing spears.","B":"It proves that early Homo sapiens lived in southern France long after Neanderthals vanished.","C":"It shows virtually identical prey choices and injury patterns, offering no sign that one group hunted more safely or effectively.","D":"It demonstrates that throwing spears leave no recognizable marks on fossilized reindeer bones."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because matching prey profiles and comparable hunting-fracture rates contradict Vance's hypothesis that humans hunted more safely and effectively via superior distance weapons. Option D is the strongest distractor, inventing an argument about spear marks on bones.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000021'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Software theorist Daniel Kim contends that open-source programs achieve higher security than proprietary software because thousands of independent volunteers continuously inspect public source code and spot vulnerabilities rapidly.

Text 2
Cybersecurity auditor Elena Novak audited fifty widely used open-source libraries that power major corporate servers. She discovered that critical encryption utilities were maintained by just one or two unpaid hobbyists in their spare time, leaving obscure bugs unpatched for years despite the code sitting completely open to public view.$qs$,
    $qs$Based on the texts, what flaw in Daniel Kim's reasoning (Text 1) does Elena Novak's audit (Text 2) expose?$qs$,
    $qs${"A":"Public visibility of source code does not guarantee that large numbers of qualified reviewers actually inspect it.","B":"Unpaid hobbyists routinely insert intentional security vulnerabilities into corporate server software.","C":"Proprietary software companies employ fewer auditors than open-source projects.","D":"Encryption utilities cannot be tested effectively unless their source code remains secret."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because Novak shows that merely making code public does not mean thousands of eyes inspect it—critical libraries were maintained by one or two overstretched volunteers with bugs unpatched for years. Option D is the strongest distractor, fabricating an argument in favor of secrecy.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000022'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Botanist Dr. Carlos Mendez maintains that forest fires in dry western pinewoods are almost uniformly destructive, scorching mature canopies and turning thriving habitats into sterile ash beds for decades.

Text 2
Fire ecologist Dr. Rachel Foster studied ponderosa pine stands across Arizona and found that low-intensity ground fires sweeping through every five to ten years clear dead brush without harming thick-barked adult pines. Decades of total fire suppression, she notes, actually let underbrush pile into dense fuel ladders that transform manageable sparks into catastrophic crown blazes.$qs$,
    $qs$Based on the texts, how would Rachel Foster (Text 2) most likely respond to Carlos Mendez's characterization (Text 1)?$qs$,
    $qs${"A":"By agreeing that all forest fires in dry pinewoods destroy thick-barked mature trees within days","B":"By recommending that Arizona land managers remove all underbrush manually instead of allowing any fires","C":"By arguing that ponderosa pine stands recover faster after catastrophic crown blazes than after ground fires","D":"By distinguishing frequent low-intensity burns that sustain pinewoods from severe crown fires worsened by fire suppression"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Foster distinguishes helpful periodic ground fires from devastating crown fires caused by fuel buildup during total suppression, pushing back against Mendez's blanket 'uniformly destructive' view. Option B is the strongest distractor, inventing a manual-clearing recommendation.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000023'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Historian Arthur Bennett argues that the rapid spread of mechanical clocks across fourteenth-century European town squares transformed ordinary citizens into punctual wage laborers accustomed to measuring work by abstract hours rather than sunlight.

Text 2
Medievalist Claire Dubois examined municipal guild ordinances from Flanders and northern Italy and found that town bells already regulated shift changes, curfews, and market openings long before mechanical dials appeared. Early tower clocks, she contends, were erected primarily as civic status symbols displaying astronomical marvels rather than tools invented to discipline factory schedules.$qs$,
    $qs$Based on the texts, how does Claire Dubois's evidence (Text 2) challenge Arthur Bennett's thesis (Text 1)?$qs$,
    $qs${"A":"It shows that Flemish guilds banned mechanical clocks from town squares until the sixteenth century.","B":"It proves that medieval wage laborers ignored town bells and worked exclusively by sunlight.","C":"It suggests that bell-timed labor regulation preceded mechanical clocks, which initially functioned more as civic spectacles than work timers.","D":"It demonstrates that fourteenth-century astronomical clocks kept less accurate time than sundials."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Dubois notes bells already regulated work hours earlier and characterizes early mechanical clocks as civic prestige displays rather than drivers of labor punctuality. Option B is the strongest distractor, reversing Dubois's point about guild bells regulating shifts.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000024'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Astrophysicist Dr. Victor Lin contends that searching exoplanets for atmospheric oxygen offers the cleanest shortcut for detecting alien photosynthesis, because on Earth living organisms generate virtually all free oxygen.

Text 2
Geochemist Dr. Amara Osei modeled rocky planets orbiting dim red dwarf stars and found that intense early ultraviolet radiation can split ocean water vapor into hydrogen and oxygen. While lightweight hydrogen escapes into space, massive amounts of abiotic oxygen can linger in the air for billions of years—mimicking a living biosphere on a completely sterile world.$qs$,
    $qs$Based on the texts, what warning does Amara Osei's modeling (Text 2) carry for Victor Lin's search strategy (Text 1)?$qs$,
    $qs${"A":"Photochemical reactions on sterile worlds around red dwarfs can produce false-positive oxygen signatures.","B":"Photosynthetic organisms on red dwarf planets produce hydrogen gas instead of free oxygen.","C":"Ultraviolet radiation destroys all atmospheric oxygen before telescopes can detect it.","D":"Earth's atmosphere originally gained its oxygen from escaping ocean hydrogen rather than microbes."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because Osei's models show abiotic oxygen can accumulate on lifeless red-dwarf planets, creating a false biosignature if astronomers rely solely on oxygen as Lin suggests. Option C is the strongest distractor, contradicting Osei's finding that abiotic oxygen can linger for billions of years.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000025'::uuid,
    'reading_writing',
    $qs$Craft and Structure$qs$,
    $qs$Cross-Text Connections$qs$,
    'hard',
    $qs$Text 1
Urban planner Thomas Reed advocates converting downtown office districts into walkable '15-minute neighborhoods' where groceries, clinics, and schools lie a short stroll from every apartment, arguing this cuts household carbon emissions dramatically.

Text 2
Geographer Priya Nair agrees that compact neighborhoods reduce short car errands, yet she emphasizes that urban density does not automatically shrink total household emissions. Affluent residents of walkable city centers frequently spend saved commuting time and money on long-haul air travel and imported goods, generating carbon footprints exceeding those of suburban drivers.$qs$,
    $qs$Based on the texts, how would Priya Nair (Text 2) most likely qualify Thomas Reed's argument (Text 1)?$qs$,
    $qs${"A":"By claiming that suburban drivers emit less carbon from daily commuting than city apartment dwellers","B":"By asserting that 15-minute neighborhoods fail to reduce short household car trips","C":"By arguing that placing clinics and schools within walking distance increases local car traffic","D":"By noting that reduced local driving can be offset by higher consumption and air travel in wealthy walkable districts"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because Nair concedes walkable layouts cut short car errands ('agrees that compact neighborhoods reduce short car errands') while pointing out that flights and consumption can outweigh those local savings. Option B is the strongest distractor, contradicting Nair's explicit agreement on car errands.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000026'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$During the 1920s, African American aviator Bessie Coleman struggled to find flight instructors in the United States who would train a Black woman. Rather than abandon her goal, she learned French in evening classes, saved money from a Chicago restaurant job, and sailed to France in 1920. Within seven months, she earned an international pilot's license from the Fédération Aéronautique Internationale—becoming the first Black woman in the world to hold one.$qs$,
    $qs$According to the text, why did Bessie Coleman travel to France in 1920?$qs$,
    $qs${"A":"To open a Chicago-style restaurant near a French airfield","B":"To compete in an international air race sponsored by the Fédération Aéronautique Internationale","C":"To teach French evening classes to American aviators stationed abroad","D":"To pursue flight training after encountering racial and gender barriers in the United States"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because the passage explicitly links Coleman's trip to France to her inability to find US instructors willing to train a Black woman. Option B is the strongest distractor, confusing the organization that issued her license with an air race.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000027'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$Unlike most flowering plants, which rely on wind or winged insects to spread pollen, the underwater eelgrass Zostera marina produces threadlike pollen grains that drift through coastal currents. Scientists once assumed all underwater pollination happened passively by chance, yet marine botanists filming eelgrass meadows off Sweden noticed tiny crustaceans called idoteas crawling between flowers and carrying sticky pollen clumps directly onto receptive stigmas, much like bees on land.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Underwater eelgrass depends exclusively on Swedish ocean currents to reproduce.","B":"Winged insects occasionally dive beneath coastal waters to pollinate eelgrass flowers.","C":"Researchers discovered that small marine crustaceans actively assist in pollinating underwater eelgrass.","D":"Idoteas feed primarily on sticky eelgrass pollen rather than on coastal algae."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the text contrasts the old assumption of passive underwater pollination with the discovery that idotea crustaceans actively transfer pollen between eelgrass flowers. Option A is the strongest distractor, directly contradicting the new finding.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000028'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$In the high Andes of Peru, stone aqueducts known as amunas built over a thousand years ago still replenish village springs during dry months. Instead of storing mountain snowmelt behind towering dams, ancient engineers carved shallow channels that diverted rainy-season streams onto porous rocky hillsides. Water slowly seeped underground through fractured bedrock and reemerged months later in lowland springs just when farmers needed irrigation.$qs$,
    $qs$Based on the text, what is true about the ancient amunas in Peru?$qs$,
    $qs${"A":"They store rainy-season water underground in fractured rock so it emerges later during dry periods.","B":"They rely on towering stone dams to hold back mountain snowmelt above lowland farms.","C":"They stopped functioning several centuries ago because porous hillsides collapsed.","D":"They pump water uphill from lowland springs onto steep Andean slopes."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because the passage states amunas divert rainy-season water onto porous hillsides where it seeps underground and reemerges months later in dry seasons. Option B is the strongest distractor, reversing the explicit statement 'Instead of storing mountain snowmelt behind towering dams.'$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000029'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$When engineers built the first electric streetcars in the 1880s, horse-drawn carriage companies predicted passengers would refuse to ride in noisy, sparking vehicles. Early models did occasionally stall when wet leaves coated the iron rails, breaking the electrical circuit. Yet commuters quickly embraced electric trolleys because they climbed steep hills at twice the speed of horses and operated reliably through winter snowstorms that halted animal teams.$qs$,
    $qs$According to the text, why did commuters quickly adopt electric streetcars?$qs$,
    $qs${"A":"Electric streetcars ran more quietly than horse-drawn carriages.","B":"Wet leaves helped electric streetcars grip steep iron rails better.","C":"Electric streetcars traveled faster uphill and stayed reliable during snowy winters.","D":"Carriage companies lowered fares on electric trolleys during winter storms."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the final sentence explicitly states commuters embraced trolleys for climbing steep hills at twice the speed of horses and operating reliably in winter snowstorms. Option B is the strongest distractor, reversing the passage's detail that wet leaves caused stalls.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000030'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$In 1961, chemist Stephanie Kwolek set out to create a lightweight synthetic fiber strong enough to reinforce automobile tires and improve fuel efficiency. While testing rigid polymer molecules in her Delaware laboratory, she noticed an unusually cloudy, watery solution that colleagues initially considered unusable because it did not resemble thick, syrupy nylon melts. When Kwolek persuaded a technician to spin the liquid anyway, the resulting golden threads proved five times stronger than steel by weight—a material soon named Kevlar.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Kwolek abandoned tire research after discovering that nylon melts were stronger than steel.","B":"By testing an unusual polymer solution that others might have discarded, Kwolek produced an extraordinarily strong synthetic fiber.","C":"Laboratory technicians in Delaware refused to spin cloudy chemical solutions during the 1960s.","D":"Kevlar was originally designed as protective armor before tire manufacturers adopted it."}$qs$::jsonb,
    'B',
    $qs$Option B is correct because the text highlights how Kwolek's persistence in spinning an unexpectedly cloudy solution led to Kevlar, five times stronger than steel by weight. Option D is the strongest distractor, introducing protective armor not mentioned in the passage.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000031'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$For centuries, mapmakers drew large blank spaces labeled 'terra incognita' across interior Africa and South America, yet surviving portolan charts from fourteenth-century Mallorca show remarkably detailed outlines of Mediterranean harbors and Saharan caravan cities. Catalan cartographer Abraham Cresques gathered up-to-date distances, lighthouse warnings, and gold-trade routes directly from returning sailors and North African merchants rather than copying outdated medieval encyclopedias.$qs$,
    $qs$According to the text, how did Abraham Cresques achieve such detail on fourteenth-century portolan charts?$qs$,
    $qs${"A":"By sailing personally to every Saharan caravan city on the Mediterranean coast","B":"By copying measurements from earlier medieval encyclopedias","C":"By collecting current geographic reports from sailors and merchants","D":"By leaving interior regions blank whenever travelers disputed trade routes"}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the text explains Cresques gathered current distances, warnings, and routes directly from returning sailors and North African merchants. Option B is the strongest distractor, stating the exact practice Cresques avoided.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000032'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$Although arctic ground squirrels spend up to eight months hibernating in frozen Alaskan burrows, they do not sleep straight through the winter in a uniform state. Every two or three weeks, their body temperature abruptly rises from below freezing back up to 98 degrees Fahrenheit for about fifteen hours before dropping once more. Biologists believe these costly periodic warm-ups allow the squirrels' brains to clear metabolic waste and repair cellular connections.$qs$,
    $qs$Based on the text, what is true about arctic ground squirrels during winter hibernation?$qs$,
    $qs${"A":"They periodically warm up to normal body temperature for short intervals before cooling again.","B":"They leave their burrows every two weeks to forage for frozen seeds.","C":"They maintain a constant subfreezing body temperature for eight uninterrupted months.","D":"They lose cellular connections whenever their body temperature rises to 98 degrees Fahrenheit."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because the passage describes squirrels warming up to 98 degrees Fahrenheit for fifteen hours every two to three weeks before cooling down again. Option C is the strongest distractor, directly contradicting the opening sentence.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000033'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'easy',
    $qs$In traditional Japanese kintsugi pottery repair, artisans mend shattered tea bowls using tree-sap lacquer dusted with powdered gold. Rather than disguising cracks with invisible glue, kintsugi highlights every seam as a shimmering golden vein. Museums and ceramicists often cite the practice as a visual philosophy that honors an object's history of breakage and survival rather than treating damage as shameful.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Powdered gold provides stronger adhesive support than modern invisible glues.","B":"Kintsugi repairs broken ceramics by accentuating fractures with gold, celebrating the vessel's history instead of hiding its damage.","C":"Japanese tea bowls were historically made from fragile clay so artisans could practice kintsugi.","D":"Museums prefer displaying repaired kintsugi bowls over intact antique ceramics."}$qs$::jsonb,
    'B',
    $qs$Option B is correct because it captures both the physical technique (mending with gold-dusted lacquer to highlight seams) and the cultural meaning (honoring breakage and survival). Option A is the strongest distractor, inventing a structural claim about adhesive strength.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000034'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$Because deep-sea hydrothermal vents lie miles beneath sunlit ocean surface waters, no photosynthesis can occur around them. Yet dense colonies of giant tube worms, blind shrimp, and clams cluster around these scalding mineral chimneys. Biochemist Colleen Cavanaugh demonstrated in 1981 that giant tube worms survive without mouths or stomachs by housing billions of sulfur-oxidizing bacteria inside a specialized organ; the microbes convert toxic hydrogen sulfide from the vents into sugars that nourish the worm.$qs$,
    $qs$According to the text, how do giant tube worms obtain nutrition around hydrothermal vents?$qs$,
    $qs${"A":"They filter sunken photosynthetic algae drifting down from surface waters.","B":"They swallow mineral-rich water through small mouths and digest it internally.","C":"They rely on internal bacteria that transform chemical compounds from the vents into usable sugars.","D":"They prey on blind shrimp and small clams living near scalding chimneys."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Cavanaugh showed tube worms lack mouths and stomachs and instead house sulfur-oxidizing bacteria that convert hydrogen sulfide into sugars. Option A is the strongest distractor, contradicting the opening point about dense vent life thriving independently of sunlight.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000035'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$During the 1930s Great Depression, photographer Dorothea Lange was hired by a federal agency to document rural poverty across California migrant camps. While her portraits of weathered farmworkers became iconic emblems of economic hardship, Lange deliberately recorded detailed captions—noting family sizes, hometowns lost to dust storms, and daily pea-picking wages—so viewers would see the people in her frames as specific individuals navigating systemic collapse rather than anonymous symbols of pity.$qs$,
    $qs$According to the text, why did Dorothea Lange include detailed biographical captions with her photographs?$qs$,
    $qs${"A":"To prove to federal editors that she had visited California migrant camps in person","B":"To argue that pea-picking wages were fairer than wages in urban factories","C":"To help migrant workers locate separated family members across dust-storm states","D":"To preserve her subjects' individuality and ground their hardship in concrete economic circumstances"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because the text states Lange added captions with family sizes, lost hometowns, and wages 'so viewers would see the people in her frames as specific individuals navigating systemic collapse rather than anonymous symbols.' Option C is the strongest distractor, inventing a family-reunion motive.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000036'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$When European astronomers first pointed early telescopes at Saturn in 1610, Galileo Galilei mistook the planet's rings for two large moons flanking a central sphere; two years later, when the rings tilted edge-on to Earth, they appeared to vanish entirely, baffling him. It was not until 1655 that Dutch physicist Christiaan Huygens, using sharper lenses he ground himself, recognized that a thin, flat ring encircled Saturn without touching it—and correctly predicted when Earth's shifting angle would make the ring disappear again.$qs$,
    $qs$Based on the text, why did Saturn's rings appear to vanish in 1612?$qs$,
    $qs${"A":"Galileo's telescope lenses degraded and could no longer resolve faint moons.","B":"The rings were hidden temporarily behind two large moons flanking Saturn.","C":"The flat ring structure turned edge-on toward Earth's line of sight.","D":"Dust storms on Saturn obscured the ring until Christiaan Huygens observed it in 1655."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the text explicitly notes that 'when the rings tilted edge-on to Earth, they appeared to vanish entirely,' a viewing geometry Huygens later explained. Option A is the strongest distractor, misattributing the optical disappearance to lens quality.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000037'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$Classical violin makers in seventeenth-century Cremona, such as Antonio Stradivari, produced instruments prized today for their warm projection. Researchers have long wondered whether Stradivari's secret lay in secret varnish recipes or aging wood. Yet recent acoustic scans and chemical tests reveal that Cremonese luthiers treated spruce soundboards with mineral salts—including borax and copper—to deter woodworm larvae; inadvertently, those preservatives stiffened cell walls and subtly damped harsh high-frequency overtones.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Chemical wood preservatives originally applied to protect violins from pests may help explain the prized acoustics of Cremonese instruments.","B":"Antonio Stradivari invented borax varnish specifically to boost high-frequency violin overtones.","C":"Modern acoustic scans show that seventeenth-century spruce soundboards have weakened significantly from woodworm damage.","D":"Secret varnish formulas remain the only verified explanation for the warm sound of Stradivari violins."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because the passage explains that mineral treatments meant to repel woodworms inadvertently altered wood stiffness and overtone damping, contributing to the violins' acoustic character. Option B is the strongest distractor, turning an accidental byproduct ('inadvertently') into an intentional acoustic invention.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000038'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$In many coastal mangrove forests, mudskippers—amphibious fish that scramble across exposed mudflats at low tide—perform a crucial engineering task during breeding season. Males dig vertical U-shaped burrows nearly three feet deep into oxygen-poor sediment and repeatedly gulp mouthfuls of surface air, releasing bubbles inside underground egg chambers. Without those oxygen deliveries, developing mudskipper embryos would suffocate before the next high tide could flush the mud.$qs$,
    $qs$According to the text, why do male mudskippers release gulped air inside their burrows?$qs$,
    $qs${"A":"To push muddy water out of the U-shaped tunnels before low tide arrives","B":"To keep high tides from collapsing the vertical walls of the egg chamber","C":"To create loud bubbling sounds that attract female mudskippers across mudflats","D":"To supply developing embryos with oxygen inside otherwise airless sediment"}$qs$::jsonb,
    'D',
    $qs$Option D is correct because the text explains the sediment is oxygen-poor and the embryos would suffocate without the fathers' air bubbles. Option C is the strongest distractor, inventing a mating-call purpose absent from the passage.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000039'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$The following text is adapted from a 1908 essay on urban architecture. A grand stone railroad terminal does more than shelter ticket booths and iron locomotives; it serves as a city's front doorway. When travelers step off an express train into a vaulted hall bathed in daylight from tall clerestory windows, the confusion of luggage and streetcars gives way to a momentary civic pride—a sense that arrival itself has been granted dignity.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Express trains require larger vaulted halls than local streetcars do.","B":"Well-designed railroad terminals elevate practical travel into a dignified civic welcome.","C":"Clerestory windows provide better lighting for ticket booths than electric lamps.","D":"Travelers frequently become confused inside crowded stone railroad stations."}$qs$::jsonb,
    'B',
    $qs$Option B is correct because the essay argues that grand terminals go beyond shelter for trains and tickets to act as a city's front doorway, turning arrival into dignified civic pride. Option D is the strongest distractor, isolating the mention of confusion ('confusion of luggage') while missing that the architecture overcomes it.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000040'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$Archaeologists excavating Pompeii frequently uncover bright red mineral pigment along banquet-hall walls, often assumed to be imported cinnabar reserved for Rome's wealthiest elites. However, X-ray fluorescence testing of dozens of neighborhood tavern walls revealed that many painters achieved nearly identical crimson tones at a fraction of the cost by roasting abundant yellow ochre clay in kilns until iron oxides turned deep scarlet.$qs$,
    $qs$Based on the text, what is true about the crimson paint found on Pompeii tavern walls?$qs$,
    $qs${"A":"It faded rapidly unless mixed with expensive imported cinnabar.","B":"It could only be distinguished from yellow ochre after X-ray testing discovered iron traces.","C":"It was banned from neighborhood taverns and restricted to elite banquet halls.","D":"It was produced locally by heating yellow ochre clay rather than using costly imported cinnabar."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because X-ray fluorescence showed painters produced the crimson cheaply by kiln-roasting abundant yellow ochre clay rather than buying imported cinnabar. Option A is the strongest distractor, inventing a claim about fading.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000041'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$When roboticists design prosthetic hands, matching the human thumb's strength is only half the challenge; gripping a grape without crushing it requires instantaneous slip detection. Researcher Kenji Takahashi embedded microscopic silicone ridges—modeled on human fingerprints—across a robotic fingertip. As an object begins to slide, tiny vibrations ripple across the ridges and trigger pressure sensors milliseconds faster than smooth rubber tips, allowing the hand to tighten its hold gently.$qs$,
    $qs$According to the text, how do artificial fingerprint ridges improve a robotic prosthetic hand?$qs$,
    $qs${"A":"They increase friction enough that pressure sensors are no longer needed.","B":"They strengthen the robotic thumb so it can lift heavier objects than smooth rubber.","C":"They amplify micro-vibrations caused by slipping, enabling faster, gentler grip adjustments.","D":"They prevent fragile fruit skins from tearing against hard silicone joints."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the passage explains that sliding objects vibrate across the silicone ridges, alerting sensors milliseconds faster so the hand adjusts gently. Option A is the strongest distractor, wrongly claiming pressure sensors become unnecessary.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000042'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$Historically, economists assumed that whenever a city widens congested highways, rush-hour commute times permanently drop. Yet traffic datasets collected across US metropolitan areas over fifty years demonstrate a stubborn pattern called induced demand: newly added lanes temporarily speed up driving, which encourages distant suburban builders to expand and persuades transit riders to switch back to solo driving, filling the wider road back to gridlock within a few years.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Widening highways typically fails to provide lasting traffic relief because faster speeds attract additional drivers and development.","B":"Suburban housing construction slows down whenever cities invest in new transit lines.","C":"Rush-hour commute times in US cities have remained completely unchanged over the past fifty years.","D":"Solo drivers switch to public transit only when highway lanes fall into disrepair."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because the passage defines induced demand as the cycle where extra highway lanes briefly speed traffic, draw more commuters and suburban growth, and restore gridlock. Option C is the strongest distractor, exaggerating a 50-year dataset pattern into 'completely unchanged' commutes.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000043'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'medium',
    $qs$In the eleventh century, Polymath Ibn al-Haytham challenged ancient Greek theories claiming that human eyes see objects by shooting invisible light beams outward. Working inside a darkened chamber with a pinhole aperture in Cairo, he demonstrated that candles placed outside projected inverted images onto the opposite wall only when unobstructed straight rays entered the opening. Vision, he concluded, occurs because external light enters the eye—a foundational insight of modern optics.$qs$,
    $qs$According to the text, what did Ibn al-Haytham's darkened-chamber experiment demonstrate?$qs$,
    $qs${"A":"Candle flames emit invisible beams that travel faster inside darkened rooms.","B":"Human eyes project stronger light rays during nighttime experiments than during the day.","C":"Ancient Greek optics accurately described how pinhole apertures invert candlelight.","D":"Images form when straight rays of external light pass into an opening rather than radiating out from the eye."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because the experiment proved inverted images result from straight rays of external light entering an opening, refuting the eye-beam theory. Option C is the strongest distractor, reversing Ibn al-Haytham's challenge to Greek theory.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000044'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$Across temperate forests, deciduous trees shed autumn leaves before winter freezes sap inside delicate vessels. Yet a few species—most notably young American beeches and certain oaks—cling stubbornly to dead, papery brown leaves until spring buds push them off. Ecologist Dr. Nora Lind suggests this trait, marcescence, acts as an unpalatable shield: deer browsing snowy woods must chew through dry, nutrient-poor leaves to reach tender protein-rich buds tucked inside.$qs$,
    $qs$According to Nora Lind's hypothesis, why do young beeches and oaks retain dead leaves through winter?$qs$,
    $qs${"A":"To trap melting snow around tender spring buds so they do not dry out","B":"To continue photosynthesizing weakly during sunny winter afternoons","C":"To deter hungry deer from eating nutritious winter buds by surrounding them with dry roughage","D":"To prevent winter frost from freezing sap inside the trunk's lower vessels"}$qs$::jsonb,
    'C',
    $qs$Option C is correct because Lind proposes that dry, nutrient-poor leaves make browsing deer work through unpalatable material before reaching tender buds. Option D is the strongest distractor, mixing up the general reason trees drop leaves in sentence 1 with marcescence.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000045'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$When nineteenth-century composer Fanny Mendelssohn Hensel wrote hundreds of lyrical piano pieces and orchestral overtures in Berlin, her father and brother urged her not to publish under her own name, insisting domestic privacy suited women of her social rank. Hensel complied publicly for years—even letting several of her songs appear under Felix Mendelssohn's name—yet she turned her family's Sunday salon into a disciplined concert venue where she conducted complex choral premieres before Europe's leading musicians.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Fanny Mendelssohn Hensel preferred composing quiet domestic songs rather than conducting orchestral premieres.","B":"Felix Mendelssohn took credit for his sister's orchestral overtures against her wishes.","C":"Despite family pressure barring her from public publishing, Hensel cultivated a serious musical career through her salon performances.","D":"Nineteenth-century Berlin audiences refused to attend concerts led by female conductors."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because the passage balances Hensel's outward compliance with family restrictions against her serious leadership of Sunday salon premieres before prominent musicians. Option B is the strongest distractor, overstating 'letting several of her songs appear' as stolen orchestral credit.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000046'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$In 2019, geneticists comparing ancient human DNA from Pacific island burials uncovered a surprising migration puzzle. Lapita pottery makers who settled Vanuatu and Tonga around 3,000 years ago initially carried almost exclusively East Asian ancestry, seemingly bypassing densely populated New Guinea without mixing. Yet skeletons buried just a few centuries later on those same remote islands show substantial Papuan ancestry—indicating a second wave of voyagers followed closely along established sea lanes.$qs$,
    $qs$Based on the text, what is true about the early settlement of Vanuatu and Tonga?$qs$,
    $qs${"A":"Lapita settlers brought Papuan pottery traditions directly from inland New Guinea during their first voyage.","B":"Genetic testing cannot distinguish between Lapita and Papuan skeletons buried 3,000 years ago.","C":"East Asian voyagers abandoned Vanuatu and Tonga completely within a few centuries of arriving.","D":"Initial settlers with East Asian ancestry were later joined by a subsequent migration carrying Papuan ancestry."}$qs$::jsonb,
    'D',
    $qs$Option D is correct because early burials show almost exclusively East Asian ancestry, whereas skeletons a few centuries later show substantial Papuan ancestry from a second wave along the same routes. Option C is the strongest distractor, inventing complete abandonment.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000047'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$Economists studying nineteenth-century whaling logs noticed a curious contrast in ship efficiency: captains sailing out of New Bedford routinely harvested fewer barrels of oil per voyage than rivals from Nantucket, even when commanding identical wooden brigs across the same Pacific hunting grounds. Archival payroll ledgers revealed the cause: Nantucket crews signed contracts awarding a larger share of voyage profits to common sailors, motivating deckhands to spot distant spouts faster and repair damaged sails promptly.$qs$,
    $qs$According to the text, what accounted for the higher productivity of Nantucket whaling ships?$qs$,
    $qs${"A":"Superior wooden brig designs that handled rough Pacific seas better than New Bedford vessels","B":"Secret Pacific hunting grounds unknown to New Bedford captains","C":"Profit-sharing pay contracts that gave ordinary crew members a direct stake in voyage success","D":"Longer voyages that allowed Nantucket crews extra months to repair damaged sails"}$qs$::jsonb,
    'C',
    $qs$Option C is correct because payroll ledgers showed Nantucket gave common sailors a larger profit share, encouraging vigilance and swift repairs. Option A is the strongest distractor, directly contradicting the phrase 'identical wooden brigs.'$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000048'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$Deep-earth geophysicists mapping seismic waves from major earthquakes discovered two continent-sized blobs of unusually dense rock resting 1,800 miles down along Earth's core-mantle boundary beneath Africa and the Pacific. Because seismic waves slow down markedly when passing through these structures, researchers infer the blobs are both hotter and chemically distinct from surrounding mantle rock—possibly remnants of primordial planetary crust or ancient sunken ocean slabs that resist mixing for billions of years.$qs$,
    $qs$Based on the text, what do slowed seismic waves tell geophysicists about the two deep-mantle structures?$qs$,
    $qs${"A":"They differ in temperature and composition from the rock around them.","B":"They consist of liquid iron leaking upward from Earth's outer core.","C":"They trigger major earthquakes beneath Africa and the Pacific Ocean.","D":"They are gradually dissolving into surrounding mantle rock every few million years."}$qs$::jsonb,
    'A',
    $qs$Option A is correct because the text explicitly links slowed seismic waves to the inference that 'the blobs are both hotter and chemically distinct from surrounding mantle rock.' Option D is the strongest distractor, contradicting the statement that they 'resist mixing for billions of years.'$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000049'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$Literary translators often debate whether classical poetry should be rendered into smooth contemporary English or retain unfamiliar foreign syntax that reminds readers of the original's distance. Translation theorist Lawrence Venuti contends that overly seamless translations—though praised by reviewers as 'natural'—quietly erase cultural difference by making an ancient Roman or Tang-dynasty poet sound as if they lived in modern London. Keeping slight rhythmic friction, he argues, respects the source text's distinct world.$qs$,
    $qs$Which choice best states the main idea of the text?$qs$,
    $qs${"A":"Contemporary English reviewers unfairly criticize translations of ancient Roman and Tang-dynasty poetry.","B":"Classical poets are impossible to translate accurately unless readers already know the original language.","C":"Venuti argues that preserving subtle stylistic unfamiliarity in translation honors a work's cultural origins better than erasing it for fluency.","D":"Translators should preserve foreign vocabulary unchanged so English readers must consult footnotes."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because it summarizes Venuti's critique of overly seamless domestication and his defense of retaining 'slight rhythmic friction' to respect the original culture. Option D is the strongest distractor, exaggerating 'slight rhythmic friction' into leaving foreign words untranslated with footnotes.$qs$,
    false,
    NULL
  ),
  (
    '00000000-0000-4000-d005-000000000050'::uuid,
    'reading_writing',
    $qs$Information and Ideas$qs$,
    $qs$Central Ideas and Details$qs$,
    'hard',
    $qs$For decades, wildlife managers baffled by declining Atlantic salmon runs focused repairs on hydroelectric dams blocking upstream spawning rivers. Yet tagging young smolts with acoustic transmitters revealed an unexpected bottleneck far downstream: even when ladders guided fish safely past concrete dams, warm, sluggish reservoirs behind those dams slowed juvenile migrations and exposed disoriented young salmon to non-native bass and ospreys before they could ever reach the open sea.$qs$,
    $qs$According to the text, why did building fish ladders around dams fail to solve Atlantic salmon declines on its own?$qs$,
    $qs${"A":"Adult salmon refused to swim through concrete ladders when returning upstream from the ocean.","B":"Acoustic transmitters weighed down young smolts and slowed their migration toward the sea.","C":"Slow, warm reservoir waters behind dams delayed juvenile salmon and heightened predation risk.","D":"Non-native bass migrated above the dams and occupied the salmon's upstream spawning beds."}$qs$::jsonb,
    'C',
    $qs$Option C is correct because acoustic tagging showed that even when ladders worked, warm, slow reservoirs delayed smolts and exposed them to predators like bass and ospreys. Option B is the strongest distractor, misattributing the migration delay to the transmitters rather than the reservoirs.$qs$,
    false,
    NULL
  )
ON CONFLICT (id) DO NOTHING;
