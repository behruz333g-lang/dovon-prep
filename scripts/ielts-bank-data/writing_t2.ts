import type { IeltsWritingPrompt } from "./types.ts";

export const WRITING_T2: IeltsWritingPrompt[] = [
  {
    id: "e1020000-0000-4000-8000-000000000001",
    task_type: "ielts_t2",
    title: "Compulsory Coding vs. Humanities in Secondary Schools",
    prompt_text: `Some educators argue that secondary schools should replace traditional humanities subjects such as history and literature with computer programming and data literacy to prepare students for the modern workforce. To what extent do you agree or disagree with this view?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `As digital technologies increasingly permeate every sector of the global economy, curriculum designers face growing pressure to prioritise technical competencies. While integrating computational thinking into secondary education is undeniably valuable, I strongly disagree with the proposal to displace humanities subjects in order to achieve this goal.

Admittedly, equipping adolescents with programming fundamentals and data literacy confers tangible vocational advantages. Modern labour markets reward graduates who can interpret statistical outputs, automate routine workflows, and understand the architecture of software systems. Familiarity with algorithmic logic also demystifies everyday digital tools, empowering young citizens to navigate an automated world critically rather than passively. From a purely economic standpoint, expanding access to computer science appears both pragmatic and forward-looking, particularly as industries from logistics to healthcare increasingly depend on algorithmic optimisation.

Nevertheless, marginalising history and literature would inflict a profound intellectual deficit on future generations. Humanities disciplines cultivate ethical reasoning, historical perspective, and nuanced empathy—capacities that cannot be derived from syntax or quantitative modelling alone. When software engineers design facial recognition platforms or predictive financial algorithms, their decisions carry far-reaching social consequences that demand moral judgement and cultural awareness. Furthermore, as generative artificial intelligence increasingly automates routine coding tasks, uniquely human strengths such as persuasive communication, contextual interpretation, and critical synthesis are becoming more, rather than less, indispensable.

In conclusion, secondary curricula should treat digital fluency and humanistic inquiry as complementary pillars rather than competing priorities. By embedding computational skills alongside literature and history, schools can prepare students not merely to build new technologies, but to govern their use wisely.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Clear, sustained thesis rejecting the replacement of humanities while acknowledging coding's value",
        "Well-developed concession paragraph on vocational and analytical benefits of technical literacy",
        "Cohesive counter-argument linking humanities to ethical judgement and AI-era resilience",
        "Natural Band 9 academic lexis (permeate, vocational, demystify, marginalise, complementary pillars)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000002",
    task_type: "ielts_t2",
    title: "Universal Basic Income for Automation-Displaced Workers",
    prompt_text: `With artificial intelligence and robotics eliminating many routine jobs, some economists propose that governments should introduce a universal basic income (UBI) paid to every adult citizen regardless of employment status. To what extent do you agree or disagree that UBI is the best response to automation?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Rapid advances in robotics and machine learning have ignited fierce debate over how societies should safeguard livelihoods when human labour is superseded by automated systems. Although a universal basic income offers an appealingly simple safety net, I disagree that it represents the optimal primary response, as targeted retraining and contributory social insurance are far more sustainable.

Proponents of universal basic income rightly observe that unconditional cash transfers eliminate the bureaucratic stigma and administrative friction associated with means-tested welfare. For workers abruptly displaced by warehouse robotics or automated customer-service platforms, guaranteed monthly payments could prevent acute poverty and sustain local consumer demand during economic transitions. Moreover, financial security might encourage individuals to pursue entrepreneurial ventures, caregiving, or civic volunteering that conventional markets undervalue, thereby strengthening social cohesion across neighbourhoods.

However, funding an unconditional stipend for every adult citizen—including affluent households that require no assistance—would impose an extraordinary fiscal burden on public budgets. Diverting trillions in tax revenue toward blanket payments risks crowding out essential investments in healthcare, green infrastructure, and public education. Equally concerning is the psychological dimension of work: employment provides social belonging, routine, and personal dignity, none of which a passive cheque can replicate. A more effective strategy pairs robust unemployment insurance with subsidised lifelong learning, enabling displaced workers to transition into emerging sectors such as elder care, renewable energy installation, and advanced maintenance.

In summary, while unconditional income pilots merit careful study, universal basic income is neither fiscally prudent nor socially sufficient as a standalone remedy. Governments would serve citizens better by investing in adaptive education and targeted income protection.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Decisive position favouring targeted retraining and social insurance over blanket UBI",
        "Balanced evaluation of administrative simplicity and economic security under UBI",
        "Strong fiscal and psychosocial critique supported by concrete alternative policies",
        "Sophisticated cohesion and nominalisation throughout"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000003",
    task_type: "ielts_t2",
    title: "Consumer Carbon Taxes vs. Direct Industrial Regulation",
    prompt_text: `Some policymakers believe that taxing individual consumers heavily on fossil fuels and high-emission products is the most effective way to combat climate change, while others argue that strict regulations on corporations are far more impactful. Do you agree that consumer carbon taxes are the best approach?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Decarbonising modern economies requires policy instruments capable of altering entrenched behaviour across both households and industry. While carbon pricing directed at consumers can nudge everyday choices, I disagree that it constitutes the most effective primary mechanism, since binding corporate regulation drives structural transformation far more equitably and decisively.

In theory, raising the retail price of petrol, domestic heating gas, and emission-intensive goods creates an immediate financial incentive for individuals to conserve energy. Households confronted with higher utility bills may insulate their homes, adopt public transit, or reduce meat consumption. Nevertheless, this mechanism suffers from a glaring regressive flaw: low-income families spend a disproportionate share of their earnings on essential energy and transport, meaning steep consumer levies penalise those least able to afford electric vehicles or heat pumps. Without viable low-carbon alternatives already in place, such as affordable regional rail or subsidised heat-pump installations, taxation merely inflicts financial hardship without delivering proportionate emissions cuts.

Conversely, stringent regulatory mandates placed directly on energy producers, manufacturers, and property developers tackle emissions at their systemic source. Enforcing legally binding phase-out dates for coal-fired power stations, tightening industrial efficiency standards, and requiring zero-emission building codes compel corporations to reallocate capital toward clean innovation at scale. Because manufacturers and utilities possess the engineering capacity and financial leverage to redesign supply chains, upstream regulation achieves rapid, predictable reductions without shifting the compliance burden onto vulnerable households.

To conclude, consumer-facing carbon taxes play only a secondary, supplementary role in climate mitigation. Lasting decarbonisation depends primarily on uncompromising corporate regulation paired with public investment in accessible green infrastructure.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Clear disagreement explaining why consumer taxes are regressive without infrastructure",
        "Detailed contrast between downstream price signals and upstream industrial mandates",
        "Precise environmental economics vocabulary (regressive flaw, upstream regulation, phase-out)",
        "Four-paragraph structure with tight logical progression"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000004",
    task_type: "ielts_t2",
    title: "Taxation of Sugar and Ultra-Processed Foods",
    prompt_text: `In many countries, obesity and diet-related illnesses have reached epidemic proportions. Some health experts insist that governments should impose heavy taxes on sugary drinks and ultra-processed foods to deter consumption. To what extent do you agree or disagree with this policy?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Escalating rates of type 2 diabetes, cardiovascular disease, and childhood obesity have placed immense strain on public healthcare systems worldwide. In response, fiscal interventions targeting unhealthy products have gained momentum. I largely agree that taxing sugary beverages and ultra-processed foods is a justified and effective public health measure, provided the resulting revenue is reinvested in nutritional access.

Evidence from nations that have introduced tiered sugar levies demonstrates that price signals meaningfully alter both consumer habits and corporate behaviour. When manufacturers face steep surcharges above a specific sugar threshold, many voluntarily reformulate recipes to preserve profit margins, thereby lowering population-wide calorie intake without requiring conscious effort from shoppers. Simultaneously, higher shelf prices deter impulsive purchases among adolescents and price-sensitive consumers, mirroring the proven success of tobacco excise duties in curbing smoking rates.

Critics contend that food taxes unfairly burden lower-income households, who frequently rely on calorie-dense processed items because fresh produce is comparatively expensive or scarce in underserved neighbourhoods. While this concern is valid, it argues for pairing taxation with targeted subsidies rather than abandoning fiscal disincentives altogether. If governments ring-fence proceeds from junk-food levies to subsidise fruit, vegetables, and free nutritious school meals, low-income families experience a net improvement in dietary quality rather than pure financial loss. Furthermore, mandatory front-of-pack warning labels and restrictions on marketing unhealthy snacks to children reinforce the behavioural impact of pricing.

Overall, taxing ultra-processed foods and sweetened drinks represents a pragmatic, evidence-based tool for curbing diet-related disease. Integrated within a broader strategy of subsidies and clear labelling, it protects both public health and healthcare budgets.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Nuanced agreement ('largely agree... provided') demonstrating Band 9 task response",
        "Explains both demand-side price elasticity and supply-side product reformulation",
        "Addresses the regressivity counter-argument with ring-fenced subsidies",
        "Cohesive transitions and accurate public-health terminology"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000005",
    task_type: "ielts_t2",
    title: "Car-Free Historic City Centres",
    prompt_text: `Many major cities are considering banning private cars from their historic centres to reduce air pollution and encourage walking and cycling. Do you agree or disagree that the benefits of such bans outweigh the potential drawbacks for residents and businesses?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Urban congestion and toxic vehicle emissions have prompted municipal authorities across the globe to reconsider the dominance of private automobiles in dense historic districts. I firmly agree that prohibiting private cars in city centres yields overwhelming environmental, economic, and social benefits that far exceed any transitional inconvenience.

Opponents frequently warn that restricting vehicular access will starve independent retailers and restaurants of customers while isolating elderly or mobility-impaired residents. However, empirical evidence from pedestrianised European capitals consistently refutes this commercial pessimism. When narrow medieval streets are reclaimed from parked and idling cars, footfall rises substantially as residents and tourists linger in safer, quieter, and more aesthetically inviting public spaces. Moreover, well-designed pedestrian zones do not exclude essential access: exemptions for delivery vans during off-peak hours, emergency vehicles, and electric shuttle buses ensure that commerce and accessibility remain fully intact.

From an environmental and public-health standpoint, the advantages are transformative. Eliminating private traffic slashes local concentrations of nitrogen dioxide and fine particulate matter, directly reducing respiratory and cardiovascular illnesses among urban dwellers. In addition, reallocating road space to dedicated cycle lanes, shaded walkways, and outdoor seating fosters active lifestyles, supports local hospitality venues, and strengthens community cohesion, turning transit corridors into vibrant civic squares. Over time, reduced vibration and exhaust soot also slow the structural erosion of irreplaceable historic facades, sparing municipalities millions in recurring restoration expenditure.

In conclusion, although car-free policies require parallel investment in reliable public transit, accessible shuttles, and peripheral parking, their long-term dividends for air quality, local commerce, and urban liveability are undeniable.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Unambiguous stance backed by urban planning logic and empirical outcomes",
        "Directly refutes retail decline and accessibility concerns with practical exemptions",
        "Connects emission reduction to both human health and architectural preservation",
        "Rich collocations (pedestrianised capitals, fine particulate matter, urban liveability)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000006",
    task_type: "ielts_t2",
    title: "Rehabilitation vs. Punitive Sentencing for Non-Violent Offenders",
    prompt_text: `Some people believe that prison sentences are the most effective way to deter crime, whereas others argue that non-violent offenders should receive community service, education, and rehabilitation instead of incarceration. To what extent do you agree or disagree that rehabilitation should replace prison for non-violent crimes?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Debates over criminal justice reform frequently hinge on whether punishment or rehabilitation better protects society from reoffending. While custodial sentences remain indispensable for violent criminals who pose an immediate physical threat, I strongly agree that non-violent offenders should primarily be directed toward structured rehabilitation and community restitution rather than imprisonment.

Supporters of strict incarceration contend that the prospect of losing one's liberty acts as a powerful deterrent and satisfies public expectations of retribution. Yet criminological data repeatedly demonstrate that short-term prison sentences fail to curb recidivism among non-violent offenders such as petty thieves or individuals convicted of substance-related offences. Far from reforming behaviour, overcrowded correctional facilities often function as informal networks where first-time offenders acquire criminal contacts, lose legitimate employment, and suffer psychological deterioration. Upon release, a criminal record severely restricts housing and job prospects, trapping individuals in a cycle of marginalisation and repeat offending that ultimately imposes higher policing and welfare costs on taxpayers.

By contrast, community-based sentences combined with targeted rehabilitation address the underlying drivers of non-violent crime. Mandatory vocational training, addiction counselling, and restorative justice programmes—such as repairing public property or compensating victims—hold offenders accountable while preserving their ties to family and lawful employment. Countries that prioritise diversionary programmes consistently record lower reoffending rates and substantially reduced prison expenditure, allowing justice budgets to be redirected toward policing and victim support.

In conclusion, reserving incarceration for serious, violent threats while treating non-violent offences through rehabilitation is both more humane and more pragmatic. Such an approach reduces reoffending, lowers fiscal costs, and builds safer communities.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "opinion",
      key_features: [
        "Clear scope distinction between violent and non-violent offenders",
        "Strong critique of prison as a driver of recidivism and social marginalisation",
        "Concrete rehabilitative alternatives (vocational training, restorative justice)",
        "Accurate legal and criminological vocabulary (custodial sentences, recidivism, diversionary)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000007",
    task_type: "ielts_t2",
    title: "Multinational Corporations and Local Economies",
    prompt_text: `In many developing and developed nations, multinational corporations have expanded rapidly, sometimes displacing smaller local businesses. Some people view this trend as beneficial for national economies, while others believe it undermines local communities. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `The proliferation of multinational corporations across retail, technology, and manufacturing has reshaped domestic markets worldwide. While critics lament the erosion of independent local enterprises, supporters point to substantial macroeconomic and technological gains. Both perspectives carry considerable merit, though I believe multinational investment is broadly beneficial provided governments enforce fair competition and labour standards.

Advocates of global corporations emphasise their capacity to inject capital, create formal employment, and transfer advanced managerial and technological expertise into host economies. Large international firms typically establish rigorous supply-chain logistics, offer structured employee training, and drive down consumer prices through economies of scale. For developing nations in particular, foreign direct investment can accelerate industrial modernisation and integrate domestic suppliers into lucrative global export networks, raising aggregate productivity, formal wages, and national tax revenues.

Conversely, detractors argue that unchecked corporate expansion creates an uneven playing field in which family-owned shops and regional producers cannot match the predatory pricing or marketing budgets of global conglomerates. When independent businesses collapse, profits that once circulated within local neighbourhoods are often repatriated to overseas shareholders or channelled through low-tax jurisdictions. Furthermore, excessive reliance on a handful of dominant employers can leave entire towns economically vulnerable if a multinational decides to relocate operations abruptly in pursuit of cheaper labour or tax incentives elsewhere.

In my view, the economic dynamism brought by multinational firms outweighs these risks only when balanced by robust domestic policy. By enforcing anti-monopoly laws, closing corporate tax loopholes, and offering targeted low-interest credit to small local enterprises, governments can harness global investment without sacrificing community resilience.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Even-handed exploration of FDI/economies of scale versus local displacement/profit repatriation",
        "Explicit personal opinion synthesising corporate regulation with SME support",
        "Well-structured topic sentences guiding each body paragraph",
        "Precise economic terminology (economies of scale, repatriated, anti-monopoly laws)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000008",
    task_type: "ielts_t2",
    title: "Algorithmic News Feeds vs. Traditional Editorial Journalism",
    prompt_text: `Today, most people consume news through social media algorithms tailored to their personal interests rather than through traditional newspapers or broadcast editors. Some argue this shift democratises information, while others warn it fragments public debate. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `The transition from curated print and broadcast journalism to algorithmically personalised social media feeds has fundamentally altered how citizens encounter current affairs. While some celebrate this evolution as a triumph of democratic access, others contend that it erodes shared civic understanding. Although algorithmic distribution widens participation, I believe its commercial incentives pose a serious threat to informed public discourse.

Proponents of algorithmic news feeds highlight the dismantling of traditional gatekeeping. Previously, a narrow elite of newspaper proprietors and broadcast editors decided which stories warranted national attention, often marginalising minority perspectives or grassroots issues. Digital platforms, by contrast, enable independent journalists, regional reporters, and ordinary citizens to publish breaking developments instantaneously and reach global audiences at minimal cost. Tailored feeds also allow readers to follow specialised topics—from local municipal policy to niche scientific breakthroughs—that mainstream outlets frequently overlook.

Nevertheless, critics rightly observe that recommendation algorithms are engineered to maximise user engagement rather than civic enlightenment. Because outrage, fear, and partisan confirmation generate higher click-through rates than nuanced analysis, automated feeds systematically amplify sensationalism and trap users inside ideological echo chambers. Over time, citizens exposed to entirely divergent sets of headlines lose a common factual baseline, making democratic compromise and constructive debate markedly more difficult. Meanwhile, the collapse of traditional advertising revenue has forced many investigative newsrooms to downsize or close, weakening institutional accountability at both local and national levels.

In conclusion, while digital platforms have lowered barriers to expression, algorithmic curation cannot substitute for professional editorial judgement. Strengthening public-interest journalism and requiring greater transparency in platform algorithms are essential to preserve a healthy information ecosystem.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Balances dismantling of editorial gatekeeping against engagement-driven polarisation",
        "Clear authorial stance articulated in both introduction and conclusion",
        "Strong causal reasoning linking revenue shifts to investigative journalism decline",
        "High-level lexical range (gatekeeping, grassroots, ideological echo chambers, factual baseline)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000009",
    task_type: "ielts_t2",
    title: "Preserving Minority Languages vs. Adopting a Global Lingua Franca",
    prompt_text: `Every year, dozens of minority languages fall out of use as younger generations adopt dominant national or global languages. Some people think governments should spend substantial public funds to preserve dying languages, while others believe resources would be better spent promoting a single global language. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Linguistic diversity is declining at an unprecedented rate as globalisation and urbanisation draw younger speakers toward dominant international tongues. This trend has divided opinion over whether states should invest heavily in language revitalisation or prioritise universal fluency in a global lingua franca. In my view, both objectives are compatible, and preserving endangered languages remains a vital cultural responsibility.

Those who favour concentrating resources on a single global language—most notably English—advance a compelling pragmatic case. Shared linguistic fluency lowers barriers to international trade, scientific collaboration, and cross-border higher education. For citizens in developing regions, mastering a widely spoken language can unlock lucrative employment in multinational industries and digital services. From an administrative perspective, operating schools, courts, and public health campaigns in one standardised tongue also reduces translation expenses, prevents legal ambiguity, and streamlines civic integration.

However, equating linguistic efficiency with cultural progress overlooks what is irreversibly lost when a language vanishes. Every indigenous or minority tongue encodes centuries of local ecological knowledge, oral history, and unique grammatical ways of conceptualising human relationships and the natural world. When children are discouraged from speaking their ancestral language, communities frequently experience intergenerational alienation and a diminished sense of identity. Encouragingly, bilingual education models in countries such as New Zealand and Wales demonstrate that young people can attain full proficiency in a global language without abandoning their heritage tongue.

In conclusion, language policy need not be framed as a zero-sum choice. Governments should facilitate global communication skills while dedicating targeted funding to bilingual schooling and digital archiving to safeguard humanity's linguistic heritage.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Examines pragmatic economic benefits of a lingua franca alongside cultural/ecological loss",
        "Resolves the dichotomy by citing successful bilingual education models",
        "Maintains formal academic tone and balanced paragraph weighting",
        "Natural vocabulary (lingua franca, revitalisation, intergenerational alienation, zero-sum)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000010",
    task_type: "ielts_t2",
    title: "Public Funding for Space Exploration vs. Domestic Welfare",
    prompt_text: `Some people argue that governments should stop spending billions of dollars on space exploration and redirect that money toward solving urgent problems on Earth, such as poverty and healthcare. Others contend that space programmes are essential for humanity's long-term future. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `High-profile lunar missions and deep-space telescopes regularly prompt public debate over national spending priorities. Critics question the morality of financing orbital hardware while millions face inadequate healthcare or housing, whereas advocates view space research as an indispensable driver of scientific progress. Although domestic social needs must always remain a priority, I believe sustained public investment in space exploration yields vital terrestrial benefits.

Opponents of space expenditure raise an understandable ethical objection: finite tax revenues carry an opportunity cost. When hospitals suffer staffing shortages or rural communities lack clean water infrastructure, allocating billions to rocket launches or planetary rovers can appear detached from everyday human suffering. From this viewpoint, solving immediate crises—eradicating preventable diseases, upgrading public schools, expanding rural sanitation, and mitigating local poverty—should take absolute precedence over speculative off-world ambitions.

Yet framing space exploration as money literally launched into the void misrepresents how aerospace budgets actually function. Every euro or dollar invested in space agencies is spent on Earth, sustaining high-skilled engineering jobs, university laboratories, and advanced manufacturing supply chains. Moreover, orbital technologies now underpin modern environmental governance and disaster relief: meteorological satellites provide early warnings for cyclones and droughts, while earth-observation sensors monitor deforestation, glacial melt, and agricultural yields in real time. Historically, aerospace research has also generated transformative spin-offs, from miniaturised medical imaging to water-purification systems.

In conclusion, space programmes typically represent a tiny fraction of national budgets and actively equip humanity to manage terrestrial challenges more effectively. Rather than halting exploration, governments should maintain measured funding while ensuring welfare systems remain robustly supported.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Articulates the opportunity-cost argument fairly before reframing space spending",
        "Provides concrete terrestrial applications (earth observation, medical spin-offs)",
        "Clear personal stance advocating balanced, proportional public funding",
        "Cohesive discourse markers and complex sentence structures"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000011",
    task_type: "ielts_t2",
    title: "Standardised National Examinations vs. Continuous Assessment",
    prompt_text: `Some educationalists believe that high-stakes standardised examinations at the end of secondary school are the fairest way to evaluate students, while others argue that continuous assessment throughout the academic year is a better measure of ability. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `How schools should measure academic achievement remains a central question in education policy. While defenders of national end-of-year examinations praise their objectivity and comparability, advocates of continuous coursework argue that ongoing evaluation reflects genuine learning more accurately. In my opinion, a hybrid model weighted toward moderated continuous assessment offers the fairest and most reliable picture of student capability.

Supporters of standardised final exams emphasise impartiality. Because every candidate sits identical papers under strictly invigilated conditions, results are insulated from teacher favouritism, grade inflation, or unequal parental assistance at home. For university admissions boards and employers, a uniform national score provides a transparent benchmark across disparate regions and school types, ensuring that talented students from underfunded institutions can compete on equal terms with privileged peers.

On the other hand, relying exclusively on a few hours of timed examination places disproportionate weight on rote memorisation and stress tolerance rather than sustained intellectual growth. Illness, acute anxiety, or a single misread question can derail years of diligent study, penalising thoughtful learners who process complex ideas methodically rather than rapidly. Continuous assessment—encompassing laboratory projects, research essays, seminar presentations, and portfolios—captures critical thinking, collaboration, and iterative improvement over time. Moreover, regular formative feedback helps teachers identify conceptual gaps early rather than merely certifying failure at the end of a course.

In conclusion, neither method is flawless in isolation: pure coursework invites inconsistency, whereas high-stakes testing narrows classroom instruction to exam technique. Combining externally moderated continuous assessment with concise summative examinations preserves national comparability while rewarding deeper, sustained academic scholarship across diverse subjects.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Contrasts exam impartiality and comparability against coursework depth and stress reduction",
        "Proposes a reasoned hybrid solution as the author's personal opinion",
        "Uses precise pedagogical terminology (invigilated, grade inflation, formative feedback, summative)",
        "Balanced four-paragraph essay with clear topic progression"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000012",
    task_type: "ielts_t2",
    title: "AI-Assisted Medical Diagnostics vs. Human Clinical Judgement",
    prompt_text: `Artificial intelligence systems are increasingly capable of diagnosing diseases from medical scans and patient data more rapidly than human doctors. Some people believe AI will soon replace physicians in diagnostic roles, while others argue that human doctors remain irreplaceable. Discuss both views and give your own opinion.`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Machine learning tools have demonstrated remarkable accuracy in detecting tumours, retinal abnormalities, and cardiovascular anomalies from clinical imaging. This rapid progress has sparked debate over whether automated systems should assume primary responsibility for medical diagnosis or remain subordinate to human physicians. While AI excels at pattern recognition, I firmly believe it should function strictly as a clinical decision-support tool rather than a replacement for doctors.

Those who envision AI-led diagnostics point to speed, consistency, and diagnostic reach. Unlike overworked clinicians, algorithms do not suffer from cognitive fatigue during twelve-hour hospital shifts and can cross-reference millions of anonymised case histories within seconds. In rural clinics or low-income regions facing severe shortages of radiologists and specialists, automated screening software can flag high-risk patients early, dramatically expanding access to timely, life-saving triage and preventive intervention.

Nevertheless, clinical diagnosis extends far beyond matching pixels on a scan to statistical probabilities. Experienced physicians integrate subtle, unrecorded cues—such as a patient's tone of voice, anxiety, lifestyle context, and unspoken symptoms—that structured datasets frequently omit. Furthermore, algorithmic models trained on skewed historical records can perpetuate diagnostic bias against underrepresented demographic groups. Equally vital is moral and legal accountability: when a diagnosis carries life-altering implications or leads to an error, patients require an empathetic human professional who can explain uncertainty, discuss treatment trade-offs, and bear ethical responsibility.

In summary, artificial intelligence is transforming diagnostic medicine by augmenting speed and reducing oversight errors, yet it lacks contextual empathy and moral agency. The safest healthcare model pairs algorithmic precision with final human clinical judgement and transparent patient communication.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "discussion",
      key_features: [
        "Explores AI speed/triage benefits alongside human contextual judgement and accountability",
        "Identifies algorithmic bias and unrecorded clinical cues as key limitations",
        "Clear stance advocating human-in-the-loop decision support",
        "High-band medical and technical lexis (anomalies, triage, skewed datasets, moral agency)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000013",
    task_type: "ielts_t2",
    title: "Rapid Freshwater Depletion in Agricultural Regions",
    prompt_text: `Many agricultural regions around the world are experiencing severe depletion of groundwater and freshwater rivers, threatening both food production and ecosystems. What are the primary causes of this crisis, and what measures can governments and farmers take to address it?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Freshwater scarcity has emerged as one of the most pressing ecological and economic threats of the twenty-first century, particularly in major food-producing basins. This depletion stems largely from inefficient irrigation practices and misaligned water subsidies, yet it can be meaningfully reversed through precision agriculture and reformed water governance.

Two interrelated factors drive unsustainable freshwater extraction. First, conventional flood and furrow irrigation—still widespread across arid and semi-arid farmlands—loses vast volumes of water to evaporation and deep percolation before crops can absorb it. Compounding this technical inefficiency, many governments heavily subsidise agricultural electricity and water tariffs, inadvertently encouraging farmers to cultivate water-intensive cash crops such as rice, cotton, or almonds in regions naturally unsuited to them. As climate change intensifies prolonged droughts and reduces mountain snowpack replenishment, underground aquifers are pumped far faster than seasonal rainfall can naturally recharge them.

Addressing this crisis requires both technological modernisation and regulatory reform. On farms, transitioning to pressurised drip irrigation, soil-moisture sensors, and drought-tolerant crop varieties can cut water consumption by up to half while maintaining yields. However, farmers rarely adopt costly equipment without financial incentives; therefore, governments must redirect distortionary pumping subsidies toward low-interest grants for water-saving infrastructure. Simultaneously, establishing metered groundwater quotas and seasonal water pricing ensures that extraction remains within ecologically sustainable limits, while urban wastewater recycling can supply treated non-potable water to peri-urban farms.

In conclusion, agricultural water depletion is driven by wasteful irrigation methods and perverse economic incentives. By pairing drip-technology subsidies with enforceable extraction caps, societies can safeguard both long-term food security and freshwater ecosystems.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Identifies both technical causes (flood irrigation) and policy causes (perverse subsidies)",
        "Proposes actionable, matched solutions (drip irrigation grants, metered quotas, wastewater reuse)",
        "Strong cause-and-effect cohesion without repetitive phrasing",
        "Accurate environmental lexis (aquifers, percolation, distortionary subsidies, non-potable)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000014",
    task_type: "ielts_t2",
    title: "Sedentary Lifestyles and Chronic Illness in Office Workers",
    prompt_text: `In modern cities, an increasing proportion of the workforce spends eight or more hours a day seated in front of computer screens, leading to rising rates of chronic illness. Why has this sedentary work culture become so entrenched, and what can employers and individuals do to mitigate its health risks?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `The shift from manual labour to knowledge-based office employment has dramatically reduced daily physical exertion for millions of urban workers. Prolonged sitting—combined with screen-intensive schedules—has been linked to musculoskeletal disorders, metabolic syndrome, and cardiovascular decline. Understanding why this sedentary norm persists points toward practical interventions for both workplaces and employees.

Several structural trends explain the entrenchment of desk-bound routines. Digital communication tools allow colleagues to collaborate across continents without ever leaving their chairs, eliminating incidental walking between offices or meeting rooms. Simultaneously, competitive corporate cultures often equate visible screen presence with productivity, discouraging staff from taking regular movement breaks or stepping outside for midday daylight. Outside working hours, long car or rail commutes leave workers physically exhausted, prompting them to unwind passively on sofas rather than engaging in structured exercise or outdoor recreation.

Reversing this trend demands coordinated changes to workplace design and personal habits. Employers can redesign office environments by providing height-adjustable standing desks, scheduling mandatory screen-free intervals, and normalising walking meetings for informal discussions. Offering subsidised gym memberships or secure indoor bicycle storage alongside shower facilities further lowers practical barriers to active daily commuting. On an individual level, workers can adopt micro-habits such as setting hourly posture reminders, taking stairs instead of lifts, and alighting from public transport one stop early to incorporate brisk walking into daily routines.

In conclusion, sedentary office culture is the product of digital workflows, commute pressures, and presenteeism. When employers embed movement into workplace architecture and individuals cultivate consistent daily activity, chronic health risks can be substantially curtailed.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Explains structural causes (digital workflows, presenteeism, exhausting commutes)",
        "Distinguishes clearly between employer-level and individual-level solutions",
        "Natural Band 9 vocabulary (incidental walking, musculoskeletal, presenteeism, curtailed)",
        "Clear four-paragraph structure directly answering both parts of the prompt"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000015",
    task_type: "ielts_t2",
    title: "Housing Affordability Crisis in Major Megacities",
    prompt_text: `In many major cities, housing costs have risen far faster than average wages, pricing essential workers and young families out of urban centres. What are the main causes of this affordability crisis, and what solutions should municipal and national governments pursue?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Skyrocketing rents and unattainable property prices have transformed housing affordability into a defining socio-economic crisis across global metropolises. As nurses, teachers, and young professionals are pushed into distant suburbs, cities face labour shortages and widening inequality. Tackling this imbalance requires diagnosing both supply bottlenecks and speculative demand, followed by decisive public intervention.

The affordability gap is driven by two converging forces. On the supply side, restrictive zoning regulations—particularly rules reserving vast urban tracts exclusively for detached single-family homes—prevent developers from building medium-density apartments near transit hubs and employment centres. Lengthy permitting delays further inflate construction costs. On the demand side, ultra-low borrowing rates over recent decades and the proliferation of short-term tourist rentals have turned urban residences into speculative financial assets. When institutional investors and absentee landlords outbid local wage earners, housing stock shifts away from long-term residential use, deepening generational wealth divides.

To restore affordability, governments must act simultaneously on construction supply and market regulation. Municipally, upzoning corridors around railway and metro stations to allow mid-rise apartment blocks—while streamlining environmental and planning approvals—can substantially expand housing stock. Nationally, authorities should curb speculative hoarding by levying higher property taxes on vacant dwellings and capping short-term holiday lets in residential zones. Crucially, private development alone rarely serves low-income households; therefore, states must also invest directly in mixed-income social housing and co-operative land trusts permanently insulated from market speculation.

In summary, urban housing crises stem from constrained construction and unchecked financialisation. Combining zoning reform, anti-speculation taxes, and public social housing offers the most durable path toward liveable, inclusive cities.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Balances supply-side causes (restrictive zoning) with demand-side financialisation",
        "Proposes concrete municipal and national policy levers",
        "Sophisticated urban-economics lexis (upzoning, speculative hoarding, co-operative land trusts)",
        "Cohesive paragraph transitions and authoritative tone"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000016",
    task_type: "ielts_t2",
    title: "Misinformation and Deepfakes on Social Media Platforms",
    prompt_text: `The rapid spread of fabricated news stories and AI-generated deepfake videos on social media has undermined public trust in elections, science, and institutions. Why does false information spread so effectively online, and what steps can be taken to combat it?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Synthetic media and coordinated disinformation campaigns now circulate at unprecedented speed across digital networks, eroding civic trust and distorting public health and electoral debates. This phenomenon persists because human cognitive biases align closely with commercial platform incentives, yet a combination of media literacy, technical verification, and regulatory accountability can curb its impact.

Falsehoods consistently outperform verified journalism online for both psychological and algorithmic reasons. Psychological research shows that novel, emotionally charged claims—particularly those evoking moral outrage or fear—trigger rapid sharing before users pause to verify sources. Social media recommendation engines exploit this tendency by prioritising high-engagement posts, inadvertently rewarding fabricated clickbait and hyper-realistic deepfake clips with viral reach. Moreover, generative AI tools have lowered the cost of producing convincing audio and video impersonations to near zero, allowing malicious actors to flood platforms faster than human fact-checkers can respond.

Combating online disinformation requires multi-layered intervention rather than heavy-handed state censorship. First, technology platforms should be legally required to embed cryptographic provenance watermarks on AI-generated media and adjust ranking algorithms to demote demonstrably false content rather than amplifying it. Independent fact-checking partnerships can attach clear contextual labels to disputed posts, while transparent algorithmic audits allow researchers to identify coordinated bot networks early. Second, education ministries must integrate digital source verification into secondary school curricula, training citizens to cross-check claims, inspect URLs, evaluate primary evidence, and recognise manipulative emotional framing.

In conclusion, misinformation thrives where emotional provocation meets engagement-maximising algorithms. Through mandatory content provenance standards, algorithmic transparency, and widespread media literacy, societies can rebuild epistemic trust without sacrificing free expression.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Explains psychological and algorithmic mechanisms behind viral falsehoods",
        "Proposes balanced solutions avoiding state censorship (provenance watermarks, literacy)",
        "High-level academic vocabulary (epistemic trust, cryptographic provenance, clickbait)",
        "Clear 4-paragraph organisation"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000017",
    task_type: "ielts_t2",
    title: "Escalating Cybercrime Targeting Elderly Citizens",
    prompt_text: `As banking, healthcare, and government services move increasingly online, elderly citizens have become frequent targets of sophisticated financial scams and cybercrime. What factors make older adults particularly vulnerable to these crimes, and how can society better protect them?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `The rapid digitisation of essential banking, medical, and municipal services has delivered convenience for many, yet it has also exposed older populations to predatory online fraud. Elderly citizens suffer disproportionately severe financial and emotional losses from phishing, impersonation scams, and remote-access fraud. Addressing this vulnerability requires understanding both technological gaps and social isolation, alongside stronger institutional safeguards.

Older adults face heightened risk for several interconnected reasons. Many grew up in an era of face-to-face transactions and may be less familiar with subtle digital deception cues, such as spoofed bank domains, urgent two-factor authentication prompts, or AI-cloned voice calls pretending to be distressed relatives. Compounding this technical unfamiliarity, social isolation among retirees makes them more receptive to unsolicited phone calls or online companionship schemes. Furthermore, because retirees typically hold accumulated life savings or pension lump sums, they represent lucrative targets for organised transnational syndicates, while embarrassment often deters victims from reporting losses promptly.

Protecting senior citizens demands proactive defence from financial institutions, governments, and communities rather than placing the burden solely on individuals. Banks should implement mandatory cooling-off periods for unusually large or first-time transfers initiated by vulnerable account holders, alongside real-time biometric or trusted-contact verification. Concurrently, telecommunications providers must deploy network-level filtering to block spoofed caller IDs before fraudulent calls reach handsets. At the community level, libraries and local councils can run accessible, jargon-free digital safety workshops, while maintaining non-digital telephone and in-person banking alternatives for those who prefer them.

In conclusion, elderly vulnerability to cybercrime stems from rapid service digitisation paired with social isolation. Combining banking friction safeguards, telecom filtering, and community education can substantially shield older citizens from financial exploitation.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Identifies technical, social, and economic drivers of elder fraud vulnerability",
        "Provides layered institutional solutions (banking cooling-off periods, telecom filtering, workshops)",
        "Precise cybersecurity and social-policy vocabulary (spoofed domains, transnational syndicates)",
        "Cohesive, empathetic yet formal academic register"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000018",
    task_type: "ielts_t2",
    title: "Graduate Unemployment Despite Rising University Enrolment",
    prompt_text: `In many countries, record numbers of young people are graduating from university, yet youth unemployment and underemployment remain stubbornly high. What are the causes of this mismatch between higher education and the labour market, and what solutions can governments and universities implement?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Over the past two decades, higher education has expanded dramatically, yet a university degree no longer guarantees stable professional employment. Across both industrialised and emerging economies, thousands of graduates find themselves jobless or working in low-skilled service roles unrelated to their studies. This paradox reflects a structural misalignment between academic curricula and evolving labour demand, which can be remedied through vocational diversification and closer industry collaboration.

Two main factors explain graduate underemployment. First, many universities design degree programmes around traditional theoretical scholarship rather than applied workplace competencies, leaving students proficient in exam-taking but underprepared for project management, client communication, or industry-standard software. Second, societal prestige strongly favours academic degrees over technical trades, funneling excessive cohorts into saturated fields such as business administration or law while manufacturing, healthcare support, and green-energy engineering suffer acute skill shortages. When employers encounter an oversupply of similarly credentialled graduates, they frequently raise entry barriers or demand prior experience that recent leavers lack.

Resolving this mismatch requires coordinated reform across education and industry. Universities should embed mandatory paid internships, cooperative work-study placements, and employer-advised curriculum reviews into undergraduate degrees so students graduate with practical experience. Equally important, governments must elevate the status and funding of polytechnics and apprenticeships—modelling dual-track systems where classroom instruction alternates with paid company training. Providing transparent regional labour-market data to secondary students before they select majors would also steer young people toward high-demand sectors rather than saturated degree tracks.

In conclusion, graduate unemployment stems from theoretical curricula and cultural bias against vocational pathways. Integrating work-based learning into universities and revitalising apprenticeships can align higher education with genuine economic needs.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "problem_solution",
      key_features: [
        "Explains both curricular lag and credential inflation / vocational stigma",
        "Proposes concrete solutions (paid internships, dual-track apprenticeships, labour-market transparency)",
        "Natural academic phrasing (structural misalignment, saturated cohorts, credentialled)",
        "Logical paragraph flow and strong conclusion"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000019",
    task_type: "ielts_t2",
    title: "Mass Cultural Tourism at UNESCO Heritage Sites",
    prompt_text: `International tourism to historic monuments and UNESCO World Heritage sites has grown rapidly, bringing substantial revenue to local economies while placing unprecedented pressure on fragile environments and communities. Do the advantages of mass cultural tourism outweigh the disadvantages?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Historic landmarks and ancient city centres attract tens of millions of international visitors annually, transforming cultural heritage into a major pillar of global commerce. While this influx generates indispensable funding for conservation and local livelihoods, I believe that unmanaged mass tourism currently produces disadvantages—ecological degradation and community displacement—that outweigh its benefits unless strict visitor caps are enforced.

On the positive side, cultural tourism provides a vital economic lifeline for regions with limited industrial alternatives. Ticket sales, hotel levies, and heritage-related hospitality generate employment for guides, artisans, and restaurateurs, incentivising municipal authorities to preserve historic architecture rather than demolishing it for commercial redevelopment. Moreover, direct engagement with foreign monuments fosters cross-cultural appreciation, deepening global awareness of shared human history and encouraging international donations toward specialised conservation and restoration projects.

Nevertheless, when visitor numbers exceed a site's physical carrying capacity, the resulting damage is frequently irreversible. Foot traffic, camera humidity, and coach exhaust accelerate the erosion of delicate stonework, frescoes, and surrounding ecosystems. Equally destructive is the socio-economic transformation of heritage districts: landlords convert residential apartments into short-term tourist accommodation, driving up rents and forcing long-term residents out. Once bakeries, schools, and hardware shops are replaced by uniform souvenir stalls, historic neighbourhoods lose the living cultural authenticity and civic vitality that originally attracted discerning travellers.

In conclusion, although cultural tourism delivers valuable revenue and cross-cultural exchange, its unchecked expansion threatens both physical monuments and local communities. Only through timed-entry quotas, congestion pricing, and resident-protection policies can the benefits of heritage tourism consistently outweigh its long-term social and ecological costs.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Clear evaluative stance ('disadvantages outweigh... unless strict visitor caps are enforced')",
        "Covers economic/conservation gains alongside physical erosion and 'museumification' of neighbourhoods",
        "Proposes practical management mechanisms within the conclusion",
        "Rich vocabulary (carrying capacity, frescoes, cultural authenticity, congestion pricing)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000020",
    task_type: "ielts_t2",
    title: "Mandatory National Community Service for Young Adults",
    prompt_text: `Some governments are considering introducing a mandatory year of paid community or environmental service for all young adults after finishing secondary school. What are the advantages and disadvantages of such a policy, and do the benefits outweigh the drawbacks?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Proposals to require eighteen-year-olds to complete a year of civic, healthcare, or environmental service have gained renewed attention as nations seek to strengthen social cohesion. Although compulsory service entails significant fiscal costs and delays entry into higher education, I believe its long-term benefits for civic solidarity and personal maturity decisively outweigh these drawbacks.

The principal advantages of universal civic service are social and developmental. Modern societies are increasingly stratified by income, geography, and digital echo chambers, leaving young people with few opportunities to collaborate across class lines. Working side by side on coastal restoration, elder-care support, or literacy tutoring fosters mutual empathy and shared national purpose. For school leavers uncertain about career paths, a structured, paid gap year builds practical teamwork, resilience, and workplace habits—attributes that subsequently improve university retention, civic engagement, and long-term employability.

Critics raise valid concerns regarding personal autonomy and economic efficiency. Compelling young adults to defer university degrees or full-time apprenticeships by twelve months could temporarily tighten skilled labour supply and impose substantial administrative, stipend, and supervision expenses on the state. Additionally, poorly managed placements risk turning into menial make-work that breeds cynicism and resentment among conscripted youth rather than genuine civic pride or transferable professional skills.

However, these drawbacks can be mitigated by offering diverse, accredited service tracks—from coding for rural schools to disaster-relief training—and granting participants tuition credits or recognised vocational certificates upon completion. In conclusion, when thoughtfully structured and fairly compensated, mandatory community service yields lasting civic unity and workforce readiness that far surpass its transitional fiscal costs.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Weighs social cohesion and personal maturity against autonomy, fiscal cost, and delayed entry",
        "Explicit judgement on whether benefits outweigh drawbacks",
        "Mitigates disadvantages with practical design improvements (accredited tracks, tuition credits)",
        "Cohesive transitions and formal academic tone"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000021",
    task_type: "ielts_t2",
    title: "Remote and Hybrid University Degree Programmes",
    prompt_text: `Following rapid advances in video conferencing and digital learning platforms, many universities now offer full undergraduate and postgraduate degrees entirely online. What are the advantages and disadvantages of this development for students and higher education institutions?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Digital learning platforms have transformed higher education from an exclusively campus-bound experience into a flexible, borderless service. While online degree programmes dramatically expand educational access and reduce living expenses, they also introduce significant drawbacks regarding social isolation, practical skill acquisition, and academic integrity.

The primary advantage of remote degrees lies in inclusivity and cost efficiency. Students residing in rural regions, full-time carers, and working professionals can enrol in accredited courses from leading universities without relocating or sacrificing household income. By eliminating dormitory accommodation, daily commuting, and physical classroom overheads, institutions can lower tuition fees and accommodate larger cohorts. Recorded lectures and asynchronous discussion boards further allow learners—particularly non-native English speakers—to pause, review complex theoretical material, and study at their optimal cognitive pace.

Nevertheless, purely virtual education strips away crucial dimensions of university life. Intellectual development thrives on spontaneous seminar debates, informal hallway conversations with peers, and direct mentorship in laboratories or studios—interactions that structured video calls struggle to replicate. For disciplines requiring hands-on experimentation, clinical practice, or specialised laboratory equipment, remote instruction remains inherently inadequate and cannot build professional confidence. Moreover, prolonged screen-based study can erode motivation and mental well-being, contributing to higher dropout rates, while remote assessments remain more vulnerable to unauthorised AI assistance, identity substitution, and contract cheating.

In conclusion, online degrees represent a powerful vehicle for widening participation and lifelong learning, yet they cannot fully substitute for campus immersion. For most students, a hybrid model—combining flexible digital lectures with periodic in-person laboratory workshops, peer seminars, and supervised examinations—offers the most effective balance.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Examines both inclusivity/cost benefits and social/practical/integrity drawbacks",
        "Evaluates impact on both students and institutions as requested",
        "Synthesises a balanced conclusion favouring hybrid models",
        "Accurate academic lexis (asynchronous, accredited, cognitive pace, contract cheating)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000022",
    task_type: "ielts_t2",
    title: "Autonomous Freight and Delivery Vehicles",
    prompt_text: `Logistics companies are investing heavily in self-driving trucks and autonomous delivery robots to transport goods across highways and city streets. Do the advantages of automating freight and delivery outweigh the disadvantages?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Automated logistics—ranging from long-haul autonomous lorries to pavement delivery robots—promises to overhaul global supply chains. Although this transition poses serious employment risks for commercial drivers and raises complex liability questions, I believe its long-term advantages in road safety, fuel efficiency, and supply-chain reliability outweigh the disadvantages, provided workforce transitions are actively managed.

The strongest case for autonomous freight rests on safety and operational efficiency. Human fatigue, distraction, and speeding account for the overwhelming majority of fatal highway collisions involving heavy goods vehicles. Self-driving systems never tire, maintain precise following distances, and react to hazards in milliseconds. Economically, autonomous trucks can operate continuously overnight when passenger traffic is light, reducing motorway congestion while using platooning aerodynamics and optimised braking to cut diesel consumption and carbon emissions. For ageing societies already experiencing acute shortages of long-distance hauliers, automation also prevents costly supply bottlenecks across essential retail and medical distribution networks.

On the negative side, widespread deployment threatens the livelihoods of millions of truck, van, and courier drivers—many of whom possess region-specific skills that do not transfer easily to software engineering. Rapid job losses in logistics could destabilise working-class communities unless governments fund retraining programmes and portable benefits. Furthermore, autonomous vehicles still struggle with severe weather, unmapped roadworks, and ambiguous urban pedestrian behaviour, creating unresolved legal disputes over whether manufacturers, software developers, or fleet operators bear liability after an accident.

In conclusion, automating freight transport offers compelling safety, environmental, and productivity gains that surpass its transitional risks. Paired with clear liability laws and proactive worker retraining, autonomous logistics will make supply chains markedly safer and cleaner.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Clear evaluative judgement backed by safety, emissions, and labour-shortage arguments",
        "Addresses driver displacement, edge-case weather limits, and legal liability",
        "Specific logistics vocabulary (platooning aerodynamics, hauliers, supply bottlenecks)",
        "Cohesive four-paragraph structure"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000023",
    task_type: "ielts_t2",
    title: "Vertical High-Rise Living in Densely Populated Cities",
    prompt_text: `As urban populations swell, many cities are replacing low-rise neighbourhoods with high-rise apartment towers to house residents more compactly. What are the advantages and disadvantages of high-rise living, and do the benefits outweigh the drawbacks?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Rapid urbanisation has forced metropolitan planners to build upward rather than outward. While high-rise apartment towers offer undeniable ecological and infrastructural efficiencies compared with sprawling suburbs, poorly designed vertical housing can undermine community cohesion and mental well-being. Overall, I believe the advantages outweigh the disadvantages when towers are integrated into walkable, mixed-use neighbourhoods.

Compact vertical development delivers substantial environmental and civic benefits. Concentrating thousands of residents on a small footprint preserves surrounding farmland, forests, and wetlands from suburban sprawl. High-density corridors also make frequent underground rail, bus rapid transit, and district heating economically viable, dramatically lowering per-capita carbon emissions from commuting and home energy use. Additionally, modern residential towers can incorporate rooftop solar arrays, greywater recycling, and ground-floor amenities—such as clinics, nurseries, and supermarkets—within a five-minute walk.

Conversely, living in towering concrete blocks carries notable social and psychological drawbacks. Without thoughtfully designed communal spaces, high-rise corridors can feel anonymous and isolating, particularly for elderly residents or parents raising young children far from ground-level parks. Over-reliance on lifts and enclosed lobbies reduces casual neighbourly interactions, while high-density buildings constructed with cheap materials often suffer from poor acoustic insulation, summer overheating, and elevated service-charge maintenance fees. Moreover, steel-and-concrete skyscrapers carry a substantial embodied carbon footprint during construction and require energy-intensive mechanical ventilation throughout their operational lifespan.

In conclusion, vertical living is an indispensable tool for accommodating urban growth without consuming natural habitats. Provided planners mandate effective soundproofing, abundant green courtyards, and mixed-income residential layouts, the sustainability and transit benefits of high-rise housing clearly outweigh its social risks.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Contrasts anti-sprawl ecological gains and transit viability against social isolation and embodied carbon",
        "Clear conditional conclusion favouring well-designed mixed-use density",
        "Rich architectural and urban-planning lexis (suburban sprawl, embodied carbon, acoustic insulation)",
        "Smooth transitions and balanced paragraph development"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000024",
    task_type: "ielts_t2",
    title: "Transitioning to a Cashless Digital Payment Society",
    prompt_text: `In several countries, physical banknotes and coins are rapidly disappearing as consumers and businesses shift almost entirely to mobile wallets and contactless cards. Do the advantages of a cashless society outweigh the disadvantages?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Digital payment ecosystems have accelerated commerce across much of the world, relegating physical currency to a marginal role in everyday transactions. Although a fully cashless economy streamlines retail operations and deters illicit finance, I believe its disadvantages—specifically financial exclusion, privacy erosion, and systemic fragility—outweigh the benefits unless physical cash remains legally protected as a fallback.

Admittedly, electronic payments offer remarkable convenience and transparency. Consumers no longer need to carry bulky wallets or visit automated teller machines, while merchants save substantial time and security costs associated with counting, storing, and transporting banknotes. At the macroeconomic level, digital trails make tax evasion, money laundering, and informal bribery significantly harder to conceal, expanding public tax revenues and improving financial record-keeping for small businesses seeking formal credit.

Yet eliminating physical cash altogether creates severe vulnerabilities. Unbanked citizens, low-income elderly residents, undocumented migrants, and people experiencing homelessness often lack smartphones, stable internet access, or bank accounts, risking total exclusion from basic necessities such as groceries and transit. Equally troubling is the loss of transactional privacy: every purchase routed through commercial payment processors generates granular behavioural data vulnerable to corporate profiling, data breaches, or arbitrary account freezes. Furthermore, power blackouts, telecommunications failures, or coordinated cyberattacks can instantaneously paralyse an exclusively digital payment grid, leaving entire cities temporarily unable to purchase essential food, medicine, or fuel.

In conclusion, while contactless and mobile payments enhance everyday efficiency, a society that abandons physical currency sacrifices resilience, privacy, and universal inclusion. Preserving legal-tender cash alongside modern digital wallets ensures innovation does not leave vulnerable citizens behind.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "advantages_disadvantages",
      key_features: [
        "Decisive judgement arguing disadvantages outweigh benefits if cash is eliminated completely",
        "Balances convenience and anti-tax-evasion gains against exclusion, surveillance, and grid fragility",
        "Precise fintech and policy vocabulary (unbanked, granular behavioural data, legal-tender cash)",
        "Cohesive 4-paragraph structure"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000025",
    task_type: "ielts_t2",
    title: "Fast Fashion Consumption and Textile Waste",
    prompt_text: `The global fashion industry produces billions of inexpensive garments each year, most of which are discarded after only a few wears, causing severe environmental damage. Why do consumers continue to buy fast fashion so frequently, and how can this throwaway culture be changed?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Ultra-cheap clothing chains and online retail platforms have compressed fashion cycles from seasonal collections into weekly micro-trends. As a result, millions of tonnes of synthetic textiles end up in landfills or incinerators annually, leaking microplastics and chemical dyes into waterways. Examining the psychological and commercial drivers of this habit reveals how regulation and cultural shifts can foster sustainable consumption.

Consumers gravitate toward fast fashion due to a combination of aggressive pricing, social media pressure, and deliberate product obsolescence. Because garments are often priced lower than a restaurant meal, shoppers experience minimal financial hesitation when making impulse purchases. Simultaneously, influencer culture and algorithm-driven shopping feeds cultivate a perceived social penalty for wearing the same outfit repeatedly in photographs. To keep prices artificially low, manufacturers rely on fragile synthetic blends and poor stitching, ensuring items lose shape or tear after a handful of washes and prompting rapid replacement.

Reversing throwaway fashion requires both corporate accountability and shifts in consumer habits. Governments should enforce extended producer responsibility laws, obliging apparel brands to finance textile recycling infrastructure and meet strict durability and repairability standards. Banning the destruction of unsold inventory and taxing virgin polyester relative to recycled fibres would further disincentivise overproduction. On the cultural side, promoting garment-rental platforms, community repair cafés, and transparent environmental impact labels empowers shoppers to value longevity over novelty and invest in fewer, higher-quality timeless pieces.

In conclusion, fast fashion thrives on artificially low prices, social-media novelty, and shoddy manufacturing. Combining producer-responsibility regulations with repair-oriented consumer culture can transform clothing from disposable waste into durable goods.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Directly answers both questions: causes of frequent purchasing and mechanisms for cultural/structural change",
        "Connects social media pressure and planned obsolescence to regulatory solutions",
        "High-band environmental lexis (micro-trends, extended producer responsibility, virgin polyester)",
        "Clear four-paragraph structure"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000026",
    task_type: "ielts_t2",
    title: "Decline in Childhood Outdoor Play and Mental Well-Being",
    prompt_text: `In many urbanised societies, children spend far less time playing outdoors unsupervised than previous generations did, instead spending hours indoors on digital devices. What are the main reasons for this shift, and what impact does it have on children's physical and mental development?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Unstructured outdoor play—once a universal cornerstone of childhood—has declined sharply across modern cities. Today's children increasingly navigate tightly scheduled afternoons and screen-filled bedrooms rather than neighbourhood parks or quiet residential streets. Understanding the root causes of this transformation clarifies its far-reaching consequences for young people's physical health and psychological resilience.

This shift stems from urban design changes, heightened parental anxiety, and the magnetic appeal of digital entertainment. Expanding vehicular traffic and the conversion of vacant lots into commercial developments have eroded safe, accessible play spaces within walking distance of homes. Meanwhile, sensationalised media coverage of rare crimes has fostered a risk-averse parenting culture in which unsupervised outdoor exploration is widely viewed as irresponsible or negligent. Indoors, smartphones, video games, and streaming algorithms—engineered specifically to capture juvenile attention—offer instant social connection and stimulation without physical effort.

The developmental consequences of replacing outdoor play with sedentary screen time are profound. Physically, reduced exposure to natural daylight and vigorous movement contributes to rising childhood obesity, weakened motor coordination, and an epidemic of myopia among school-aged children. Psychologically, unsupervised play is where youngsters learn to negotiate social rules, resolve peer conflicts, assess manageable physical risks, and tolerate boredom constructively without constant adult intervention. Deprived of these autonomous experiences, children often exhibit heightened anxiety, shorter attention spans, and diminished emotional self-regulation when confronting unexpected academic or interpersonal setbacks.

In conclusion, traffic-dominated cities, parental overprotection, and persuasive digital platforms have steadily curtailed children's outdoor freedom. Reclaiming safe neighbourhood play streets and encouraging balanced screen habits are vital for raising resilient, healthy generations.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Thoroughly addresses both causes (urban traffic, risk-averse parenting, persuasive tech) and impacts",
        "Distinguishes physical impacts (myopia, motor coordination) from psychological ones (risk assessment, self-regulation)",
        "Precise developmental vocabulary (unstructured play, risk-averse, myopia, self-regulation)",
        "Cohesive progression across four paragraphs"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000027",
    task_type: "ielts_t2",
    title: "Rise of Short-Form Video and Attention Spans",
    prompt_text: `Short-form vertical videos lasting under sixty seconds have become the dominant form of media consumption among young people worldwide. Why is this format so appealing, and what effects might it have on education and intellectual habits?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Within just a few years, algorithmic feeds of rapid-fire, sixty-second video clips have overtaken long-form television, blogs, and print magazines in youth media consumption. This format's extraordinary popularity reflects how precisely it aligns with human neurology and mobile habits, yet its dominance raises serious concerns for sustained concentration and deep academic reading.

Short-form video owes its magnetic appeal to frictionless design and variable reward psychology. Because clips auto-play instantaneously and algorithms adapt within minutes to subtle viewing cues, users exert zero effort selecting content. Each swipe delivers an unpredictable burst of humour, music, or novelty—triggering dopamine responses similar to slot machines and making it remarkably difficult to stop scrolling. Furthermore, bite-sized videos fit effortlessly into fragmented daily intervals, such as waiting for a bus or taking a brief study break, creating the illusion of minimal time commitment even when sessions stretch into hours.

This constant exposure to rapid sensory stimulation carries troubling implications for education and intellectual habits. Academic mastery—whether comprehending a dense historical monograph, debugging complex code, or following a multi-step mathematical proof—requires sustained cognitive patience and tolerance for temporary confusion. Students accustomed to receiving a payoff every fifteen seconds frequently struggle to read extended texts without checking their phones, experiencing mental restlessness during traditional lectures. While short clips can spark initial curiosity or illustrate concise science experiments, relying on them as a primary learning medium risks replacing analytical depth with superficial familiarity.

In conclusion, short-form video captivates audiences through effortless, dopamine-driven novelty. Educators and learners must deliberately cultivate distraction-free reading and long-form study routines to preserve deep cognitive focus.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Explains neurological/design appeal (variable reward, frictionless swipe) in Body 1",
        "Evaluates educational impact on deep reading and cognitive patience in Body 2",
        "Nuanced acknowledgement that short clips can spark curiosity without replacing depth",
        "Sophisticated vocabulary (frictionless, variable reward, monograph, superficial familiarity)"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000028",
    task_type: "ielts_t2",
    title: "Repatriation of Historical Artefacts to Countries of Origin",
    prompt_text: `Many major museums in Western capitals house priceless historical artefacts acquired from other countries during past centuries. Why has the debate over returning these objects intensified in recent years, and what criteria should govern whether artefacts are repatriated?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `The question of whether encyclopaedic museums should return sculptures, manuscripts, and ceremonial treasures to their countries of origin has moved from academic circles to the forefront of international diplomacy. Rising cultural confidence among formerly colonised nations explains why demands have intensified, and resolving these disputes fairly requires transparent, provenance-based criteria.

Several developments have sharpened calls for restitution. Newly independent and economically vibrant nations increasingly view the recovery of looted heritage as essential to restoring historical dignity and educating their own citizens firsthand, rather than requiring them to travel abroad to view ancestral masterpieces. Simultaneously, digital archiving and investigative provenance research have exposed clear documentary evidence of military looting, coercive treaties, and illicit excavation behind many celebrated museum acquisitions, undermining earlier claims that Western institutions merely safeguarded neglected relics.

Determining which objects should be returned demands principled legal and ethical standards rather than blanket confiscation or blanket refusal. First, provenance must be decisive: artefacts demonstrably seized through armed plunder, colonial violence, or documented theft should be unconditionally repatriated. Second, sacred or ancestral items—including human remains and objects still central to living indigenous rituals—warrant priority return regardless of technical legal loopholes. Conversely, objects legitimately purchased or exchanged through transparent diplomatic gifts may reasonably remain in international collections, provided museums share digital scans and participate in rotating loan partnerships with source countries.

In conclusion, restitution debates have intensified because historical injustices are now thoroughly documented and source nations possess the resources to curate their own heritage. Applying clear provenance and cultural-significance criteria enables museums to transition from colonial repositories into ethical global partners.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Explains why debate intensified (provenance research, cultural dignity, source-nation capacity)",
        "Establishes clear, actionable criteria (unlawful plunder, sacred status, legitimate exchange + loans)",
        "High-level diplomatic and museum lexis (encyclopaedic museums, restitution, provenance, coercive)",
        "Balanced, authoritative tone across 4 paragraphs"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000029",
    task_type: "ielts_t2",
    title: "Predictive Policing and Public Surveillance Technologies",
    prompt_text: `Police forces in several cities are deploying facial-recognition cameras and predictive-policing algorithms to anticipate where crimes may occur and identify suspects rapidly. Why are law enforcement agencies adopting these technologies, and what risks do they pose to civil liberties?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `Automated surveillance networks and data-driven crime forecasting have rapidly entered urban policing. Municipal authorities increasingly turn to facial-recognition cameras and algorithmic heat maps in pursuit of faster investigations and leaner budgets, yet these tools introduce profound threats to privacy, due process, and racial equality.

Law enforcement agencies adopt predictive and biometric technologies primarily to stretch finite personnel across sprawling urban jurisdictions. Confronted with staffing shortages and pressure to curb violent and property crime, police departments use machine-learning models to analyse historical incident logs, dispatch times, and seasonal patterns, directing patrols toward high-risk neighbourhoods before offences occur. Similarly, live facial recognition promises to locate wanted fugitives or missing persons in crowded transit hubs within seconds—tasks that would otherwise consume thousands of hours of manual footage review.

Despite these operational attractions, algorithmic policing carries severe civil-liberty hazards. Predictive models trained on decades of historical arrest data inevitably inherit past policing biases: if minority neighbourhoods were historically patrolled more heavily, algorithms dispatch even more officers there, creating a self-reinforcing feedback loop of over-policing. Moreover, biometric facial-recognition systems exhibit higher false-positive error rates for women and darker-skinned individuals, risking wrongful street stops, mistaken identity, or false arrests. At a broader societal level, ubiquitous public tracking chills lawful political protest, journalistic source protection, and everyday anonymity in open democratic spaces.

In conclusion, predictive policing and facial recognition appeal to authorities seeking efficient resource allocation and rapid suspect identification. However, without strict judicial warrants, independent algorithmic audits, and statutory bans on mass biometric tracking, these technologies threaten to erode fundamental democratic freedoms.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Explains institutional drivers (resource allocation, rapid fugitive identification) in Body 1",
        "Analyses civil-liberty risks (feedback loops, biometric false positives, chilling effect) in Body 2",
        "Precise legal-tech vocabulary (due process, feedback loop, false-positive, judicial warrants)",
        "Clear 4-paragraph structure"
      ]
    }
  },
  {
    id: "e1020000-0000-4000-8000-000000000030",
    task_type: "ielts_t2",
    title: "Four-Day Working Week Trials in Public and Private Sectors",
    prompt_text: `A growing number of companies and government agencies are trialling a four-day working week without reducing employee salaries. What factors have motivated these trials, and how might a shorter standard workweek affect overall economic productivity and employee well-being?`,
    visual_data_json: null,
    min_words: 250,
    sample_answer: `For nearly a century, the five-day, forty-hour workweek has defined full-time employment, yet recent large-scale trials of a four-day schedule with full pay have yielded striking results. Driven by acute burnout and technological efficiency gains, this shift has the potential to elevate both worker well-being and hourly productivity, though its feasibility varies across industries.

Two primary forces motivate employers and policymakers to experiment with shorter weeks. First, chronic workplace stress, rising mental-health absenteeism, and high staff turnover—especially following the pandemic—have convinced many executives that longer hours no longer equate to higher output. Offering an extra day of rest serves as a powerful recruitment and retention tool in competitive labour markets. Second, digital collaboration software and automation have substantially increased output per hour, prompting economists to question why productivity gains have not translated into reduced working time.

Evidence from multi-country pilots indicates largely positive effects on both health and efficiency, alongside notable sectoral caveats. Employees granted a three-day weekend report significantly lower burnout, improved sleep, and greater time for caregiving and civic life, resulting in sharp drops in sick leave. Surprisingly, many participating firms maintained or increased revenue because staff eliminated superfluous meetings, minimised digital distractions, and worked with sharper focus during four condensed days. Nevertheless, continuous-service sectors such as hospitals, schools, and emergency response cannot simply close on Fridays without hiring additional shift staff, meaning wider adoption requires careful workforce planning and public funding.

In conclusion, four-day workweek trials are fuelled by retention pressures and digital productivity gains. While service-sector staffing models require adaptation, reducing standard hours promises healthier workers and leaner, more focused organisations.`,
    rubric_json: {
      band_target: "8.5 - 9.0",
      essay_type: "two_part",
      key_features: [
        "Identifies motivations (burnout/retention and digital productivity gains) clearly",
        "Evaluates both well-being and productivity impacts, including service-sector constraints",
        "Natural business and economic lexis (absenteeism, retention, superfluous meetings, shift staff)",
        "Cohesive 4-paragraph Band 9 structure"
      ]
    }
  },
];
