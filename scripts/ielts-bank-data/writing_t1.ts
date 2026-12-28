import type { IeltsWritingPrompt } from "./types.ts";

export const WRITING_T1: IeltsWritingPrompt[] = [
  {
    id: "e1010000-0000-4000-8000-000000000001",
    task_type: "ielts_t1",
    title: "Renewable Electricity Generation by Source (2010–2022)",
    prompt_text:
      "The line graph below shows electricity generation from three renewable sources—hydropower, wind, and solar—in a European country between 2010 and 2022. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Renewable Electricity Generation by Source (2010–2022)",
      unit: "TWh",
      series: ["Hydropower", "Wind", "Solar"],
      data: [
        { name: "2010", Hydropower: 48, Wind: 18, Solar: 4 },
        { name: "2013", Hydropower: 50, Wind: 29, Solar: 12 },
        { name: "2016", Hydropower: 49, Wind: 44, Solar: 23 },
        { name: "2019", Hydropower: 52, Wind: 63, Solar: 36 },
        { name: "2022", Hydropower: 51, Wind: 82, Solar: 54 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph illustrates the volume of electricity generated from hydropower, wind, and solar energy in a European nation, measured in terawatt-hours (TWh), over a twelve-year period from 2010 to 2022.\n\nOverall, wind and solar power experienced substantial expansion throughout the timeframe, whereas hydropower output remained comparatively flat. Notably, wind overtook hydropower after 2016 to become the dominant renewable source by the end of the period.\n\nIn 2010, hydropower led by a wide margin at 48 TWh, compared with 18 TWh for wind and just 4 TWh for solar. Hydropower fluctuated only marginally over the ensuing decade, edging up to 50 TWh in 2013, dipping to 49 TWh in 2016, and finishing at 51 TWh in 2022.\n\nBy contrast, wind generation climbed steadily to 44 TWh in 2016 before accelerating to 63 TWh in 2019 and 82 TWh in 2022, more than quadrupling its initial output. Solar power followed a similarly rapid upward trajectory, rising from 12 TWh in 2013 to 36 TWh in 2019 and reaching 54 TWh in 2022, thereby narrowly surpassing hydropower.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Wind power overtook hydropower after 2016 to become the leading renewable source at 82 TWh by 2022.",
        "Solar energy recorded the fastest proportional growth, expanding from 4 TWh in 2010 to 54 TWh in 2022.",
        "Hydropower output stayed largely stable throughout the twelve-year span, hovering between 48 and 52 TWh.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000002",
    task_type: "ielts_t1",
    title: "University Enrollment by Academic Faculty Across Four Countries",
    prompt_text:
      "The bar chart below compares the percentage of undergraduate students enrolled in three academic faculties—Engineering, Business, and Humanities—across four countries in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Undergraduate Enrollment by Faculty (2023)",
      unit: "%",
      series: ["Engineering", "Business", "Humanities"],
      data: [
        { name: "Germany", Engineering: 34, Business: 26, Humanities: 18 },
        { name: "Canada", Engineering: 22, Business: 31, Humanities: 24 },
        { name: "South Korea", Engineering: 39, Business: 24, Humanities: 15 },
        { name: "United Kingdom", Engineering: 19, Business: 29, Humanities: 28 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart presents the proportion of undergraduate students enrolled in Engineering, Business, and Humanities across Germany, Canada, South Korea, and the United Kingdom in 2023.\n\nOverall, Engineering attracted the largest share of undergraduates in South Korea and Germany, whereas Business was the most popular faculty in Canada and the United Kingdom. Humanities consistently recorded the lowest enrollment in every nation except the United Kingdom.\n\nSouth Korea registered the highest Engineering proportion at 39%, followed closely by Germany at 34%. In stark contrast, only 22% of Canadian undergraduates and 19% of British undergraduates pursued Engineering. Conversely, Business enrollment peaked in Canada at 31% and stood at 29% in the United Kingdom, outpacing Germany (26%) and South Korea (24%).\n\nHumanities enrollment varied considerably across the four nations. The United Kingdom had the highest share at 28%, nearly matching its Business figure, while Canada followed at 24%. Meanwhile, Germany and South Korea recorded substantially lower Humanities participation, at 18% and 15% respectively.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Engineering dominated in South Korea (39%) and Germany (34%), far ahead of Canada (22%) and the UK (19%).",
        "Business was the top choice among the three faculties in Canada (31%) and the UK (29%).",
        "Humanities had the lowest share in three countries, but nearly matched Business in the UK at 28%.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000003",
    task_type: "ielts_t1",
    title: "Urban vs. Rural High-Speed Internet Access (2014–2024)",
    prompt_text:
      "The line graph below illustrates the percentage of households with high-speed broadband internet access in urban and rural areas of a developing economy from 2014 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Households with High-Speed Internet Access (2014–2024)",
      unit: "%",
      series: ["Urban Households", "Rural Households"],
      data: [
        { name: "2014", "Urban Households": 42, "Rural Households": 11 },
        { name: "2016", "Urban Households": 54, "Rural Households": 17 },
        { name: "2018", "Urban Households": 67, "Rural Households": 26 },
        { name: "2020", "Urban Households": 78, "Rural Households": 39 },
        { name: "2022", "Urban Households": 86, "Rural Households": 55 },
        { name: "2024", "Urban Households": 91, "Rural Households": 68 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks the proportion of urban and rural households equipped with high-speed broadband internet in a developing economy between 2014 and 2024.\n\nOverall, broadband adoption rose markedly in both settings over the decade. Although urban connectivity remained consistently higher throughout, rural access expanded at a faster pace in the latter half of the period, narrowing the digital divide.\n\nIn 2014, 42% of urban households had high-speed internet, nearly four times the rural rate of 11%. Urban coverage climbed steadily to 54% in 2016 and 67% in 2018, before slowing slightly as it approached saturation, moving from 78% in 2020 to 91% in 2024.\n\nRural adoption, by contrast, started slowly—rising to just 17% in 2016 and 26% in 2018—before accelerating sharply after 2018. Between 2020 and 2024, rural connectivity jumped by 29 percentage points, from 39% to 68%. Consequently, the urban-rural gap shrank from a peak of 41 percentage points in 2018 to 23 points by 2024.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Both urban and rural broadband access increased substantially from 2014 to 2024.",
        "Urban access grew from 42% to 91%, slowing as it neared full coverage.",
        "Rural access surged after 2018 (from 26% to 68% in 2024), narrowing the urban-rural gap from 41 to 23 percentage points.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000004",
    task_type: "ielts_t1",
    title: "Coffee Production in Major Exporting Nations (2018 vs. 2023)",
    prompt_text:
      "The bar chart below compares annual coffee production across four major exporting countries in 2018 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Annual Coffee Production by Country (2018 vs. 2023)",
      unit: "million tonnes",
      series: ["2018", "2023"],
      data: [
        { name: "Brazil", "2018": 3.5, "2023": 3.9 },
        { name: "Vietnam", "2018": 1.8, "2023": 1.9 },
        { name: "Colombia", "2018": 0.85, "2023": 0.72 },
        { name: "Indonesia", "2018": 0.65, "2023": 0.78 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the volume of coffee produced annually in Brazil, Vietnam, Colombia, and Indonesia in 2018 and 2023, measured in million tonnes.\n\nOverall, Brazil remained by far the world's largest coffee producer in both years, generating more than Vietnam, Colombia, and Indonesia combined. While Brazil, Vietnam, and Indonesia expanded output between 2018 and 2023, Colombia was the only nation to experience a decline.\n\nBrazil's harvest rose from 3.5 million tonnes in 2018 to 3.9 million tonnes in 2023, maintaining roughly double the output of second-placed Vietnam. Vietnamese production edged up modestly over the five-year span, moving from 1.8 million tonnes to 1.9 million tonnes.\n\nAmong the smaller producers, rankings reversed. In 2018, Colombia produced 0.85 million tonnes, ahead of Indonesia's 0.65 million tonnes. By 2023, however, Indonesian output had climbed by 0.13 million tonnes to 0.78 million tonnes, whereas Colombian production fell to 0.72 million tonnes, placing Colombia fourth among the four nations.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Brazil dominated in both years (3.5 and 3.9 million tonnes), exceeding the combined output of the other three nations.",
        "Vietnam remained a clear second with slight growth from 1.8 to 1.9 million tonnes.",
        "Indonesia (0.65 to 0.78 million tonnes) overtook Colombia (0.85 to 0.72 million tonnes) by 2023.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000005",
    task_type: "ielts_t1",
    title: "Household Expenditure by Income Bracket",
    prompt_text:
      "The bar chart below shows the percentage of annual household income allocated to three major spending categories—Housing, Food, and Leisure—across four income brackets in a developed country. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Share of Household Income by Spending Category",
      unit: "%",
      series: ["Housing", "Food", "Leisure"],
      data: [
        { name: "Lowest 25%", Housing: 44, Food: 24, Leisure: 5 },
        { name: "Lower-Middle 25%", Housing: 37, Food: 19, Leisure: 8 },
        { name: "Upper-Middle 25%", Housing: 30, Food: 14, Leisure: 13 },
        { name: "Highest 25%", Housing: 23, Food: 9, Leisure: 19 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart illustrates the proportion of annual income spent on Housing, Food, and Leisure across four household income quartiles in a developed nation.\n\nOverall, Housing represented the largest expenditure share across every income group, though its relative weight—along with that of Food—declined steadily as income rose. Conversely, the share devoted to Leisure increased markedly with higher earnings.\n\nHouseholds in the lowest income quartile allocated 44% of their income to Housing and 24% to Food, meaning essential living costs absorbed over two-thirds of their earnings while Leisure accounted for just 5%. In the lower-middle bracket, Housing and Food shares dropped to 37% and 19% respectively, and Leisure rose slightly to 8%.\n\nThis inverse pattern continued in the upper brackets. Upper-middle-income households spent 30% on Housing and nearly equal shares on Food (14%) and Leisure (13%). Among the highest-earning quartile, Housing consumed 23% of income, while Leisure spending reached 19%—more than double the 9% share allocated to Food.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Housing and Food shares decreased consistently from the lowest to the highest income quartile.",
        "Leisure expenditure rose nearly fourfold in percentage terms, from 5% in the lowest bracket to 19% in the highest.",
        "In the highest quartile, Leisure (19%) exceeded Food (9%) by more than a factor of two.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000006",
    task_type: "ielts_t1",
    title: "Public Transit Ridership by Mode (2016–2024)",
    prompt_text:
      "The line graph below displays annual passenger trips on three forms of public transport—metro, bus, and commuter rail—in a metropolitan area from 2016 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Metropolitan Public Transit Ridership (2016–2024)",
      unit: "million trips",
      series: ["Metro", "Bus", "Commuter Rail"],
      data: [
        { name: "2016", Metro: 310, Bus: 260, "Commuter Rail": 120 },
        { name: "2018", Metro: 340, Bus: 250, "Commuter Rail": 135 },
        { name: "2020", Metro: 165, Bus: 140, "Commuter Rail": 62 },
        { name: "2022", Metro: 275, Bus: 205, "Commuter Rail": 105 },
        { name: "2024", Metro: 355, Bus: 230, "Commuter Rail": 148 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks annual ridership across metro, bus, and commuter rail services in a metropolitan area, measured in millions of trips, between 2016 and 2024.\n\nOverall, all three transport modes suffered a sharp contraction in 2020 before rebounding strongly over the next four years. By 2024, metro and commuter rail usage had surpassed pre-2020 levels, whereas bus ridership remained below its 2016 starting point.\n\nBetween 2016 and 2018, metro trips rose from 310 million to 340 million, and commuter rail increased from 120 million to 135 million, while bus journeys dipped slightly from 260 million to 250 million. In 2020, ridership plummeted across the board: metro fell to 165 million, bus to 140 million, and commuter rail to 62 million.\n\nRecovery began promptly by 2022 and continued through 2024. Metro trips climbed back to 355 million and commuter rail reached 148 million, both setting period highs. By contrast, bus usage recovered more sluggishly to 230 million in 2024, remaining 30 million trips shy of its 2016 figure.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "All three transit modes experienced a dramatic trough in 2020, losing roughly half their ridership.",
        "Metro (355 million) and commuter rail (148 million) exceeded their 2016–2018 levels by 2024.",
        "Bus ridership showed a gradual downward drift even before 2020 and did not fully recover to its 2016 peak of 260 million.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000007",
    task_type: "ielts_t1",
    title: "Per Capita CO2 Emissions in Five Economies (2015 vs. 2023)",
    prompt_text:
      "The bar chart below compares per capita carbon dioxide (CO2) emissions in five industrialised and emerging economies in 2015 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Per Capita CO2 Emissions by Country (2015 vs. 2023)",
      unit: "tonnes per person",
      series: ["2015", "2023"],
      data: [
        { name: "United States", "2015": 16.3, "2023": 13.8 },
        { name: "Australia", "2015": 16.8, "2023": 14.2 },
        { name: "Germany", "2015": 9.6, "2023": 7.1 },
        { name: "China", "2015": 7.1, "2023": 8.4 },
        { name: "India", "2015": 1.7, "2023": 2.1 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares annual carbon dioxide emissions per person across the United States, Australia, Germany, China, and India in 2015 and 2023.\n\nOverall, per capita emissions declined in all three Western economies over the eight-year period, whereas they increased in China and India. Despite these reductions, Australia and the United States continued to record far higher per-person emissions than the other nations.\n\nIn 2015, Australia led the group at 16.8 tonnes per person, marginally above the United States at 16.3 tonnes. By 2023, both had cut their figures by roughly 2.5 tonnes, falling to 14.2 and 13.8 tonnes respectively. Germany also achieved a notable reduction, dropping from 9.6 tonnes in 2015 to 7.1 tonnes in 2023.\n\nConversely, China's per capita emissions rose from 7.1 tonnes in 2015 to 8.4 tonnes in 2023, overtaking Germany in the process. India maintained by far the lowest output among the five countries, though its figure crept upward from 1.7 to 2.1 tonnes per person.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Australia and the United States had the highest per capita emissions in both years despite ~2.5-tonne reductions.",
        "China's per capita emissions rose from 7.1 to 8.4 tonnes, surpassing Germany (which fell from 9.6 to 7.1 tonnes).",
        "India remained the lowest emitter per capita, rising slightly from 1.7 to 2.1 tonnes.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000008",
    task_type: "ielts_t1",
    title: "National Museum Attendance by Visitor Group (2017–2023)",
    prompt_text:
      "The line graph below shows annual visitor numbers at a national museum, broken down into domestic adults, international tourists, and school groups, from 2017 to 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "National Museum Visitors by Demographic (2017–2023)",
      unit: "thousands",
      series: ["Domestic Adults", "International Tourists", "School Groups"],
      data: [
        { name: "2017", "Domestic Adults": 420, "International Tourists": 380, "School Groups": 140 },
        { name: "2019", "Domestic Adults": 450, "International Tourists": 460, "School Groups": 155 },
        { name: "2020", "Domestic Adults": 190, "International Tourists": 45, "School Groups": 30 },
        { name: "2021", "Domestic Adults": 280, "International Tourists": 110, "School Groups": 75 },
        { name: "2023", "Domestic Adults": 470, "International Tourists": 430, "School Groups": 165 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph depicts annual attendance at a national museum across three visitor categories—domestic adults, international tourists, and school groups—between 2017 and 2023.\n\nOverall, every group experienced a severe drop in 2020 followed by a steady recovery through 2023. Domestic adults and school groups surpassed their pre-2020 peaks by 2023, whereas international tourist numbers remained slightly below their 2019 high.\n\nPrior to the downturn, international tourists grew rapidly from 380,000 in 2017 to 460,000 in 2019, briefly overtaking domestic adults (420,000 to 450,000). However, in 2020, foreign visitor numbers collapsed to just 45,000, while domestic adults fell less sharply to 190,000 and school groups dropped from 155,000 in 2019 to 30,000.\n\nFrom 2021 onward, attendance rebounded across all segments. By 2023, domestic adult visits reached a period high of 470,000 and school group attendance climbed to 165,000. International tourist arrivals recovered strongly from 110,000 in 2021 to 430,000 in 2023, though still 30,000 short of their 2019 peak.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "International tourists were the hardest hit in 2020, plunging from 460,000 in 2019 to 45,000.",
        "Domestic adults (470,000) and school groups (165,000) reached record highs in 2023.",
        "International tourist numbers rebounded to 430,000 in 2023 but remained slightly below their 2019 peak.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000009",
    task_type: "ielts_t1",
    title: "Freshwater Consumption by Sector Across Four Regions",
    prompt_text:
      "The bar chart below illustrates the percentage of total freshwater withdrawal used by agriculture, industry, and domestic households across four global regions. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Freshwater Withdrawal by Sector and Region",
      unit: "%",
      series: ["Agriculture", "Industry", "Domestic"],
      data: [
        { name: "South Asia", Agriculture: 89, Industry: 3, Domestic: 8 },
        { name: "Sub-Saharan Africa", Agriculture: 81, Industry: 5, Domestic: 14 },
        { name: "North America", Agriculture: 38, Industry: 47, Domestic: 15 },
        { name: "Western Europe", Agriculture: 24, Industry: 54, Domestic: 22 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the distribution of freshwater withdrawal across agricultural, industrial, and domestic sectors in four regions of the world.\n\nOverall, a sharp contrast emerges between developing and industrialised regions: agriculture dominated water use in South Asia and Sub-Saharan Africa, whereas industry accounted for the largest share in Western Europe and North America.\n\nIn South Asia, nearly nine-tenths (89%) of all freshwater went to agriculture, leaving just 8% for domestic consumption and a negligible 3% for industry. Sub-Saharan Africa displayed a similar pattern, with agriculture consuming 81%, domestic use taking 14%, and industry accounting for only 5%.\n\nBy contrast, industrial demand led in both Western Europe and North America. Western Europe allocated 54% of its water to industry—more than double its agricultural share of 24%—while domestic households accounted for 22%, the highest residential proportion among all four regions. North America showed a slightly more balanced split between industry (47%) and agriculture (38%), with domestic use making up the remaining 15%.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Agriculture absorbed over 80% of freshwater in South Asia (89%) and Sub-Saharan Africa (81%).",
        "Industry was the primary consumer in Western Europe (54%) and North America (47%).",
        "Domestic water share was highest in Western Europe (22%) and lowest in South Asia (8%).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000010",
    task_type: "ielts_t1",
    title: "Online Share of Retail Sales by Product Category (2018–2024)",
    prompt_text:
      "The line graph below shows the percentage of total retail sales conducted online across three product categories—Electronics, Apparel, and Groceries—between 2018 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "E-Commerce Share of Total Retail Sales (2018–2024)",
      unit: "%",
      series: ["Electronics", "Apparel", "Groceries"],
      data: [
        { name: "2018", Electronics: 31, Apparel: 19, Groceries: 4 },
        { name: "2020", Electronics: 46, Apparel: 32, Groceries: 11 },
        { name: "2022", Electronics: 49, Apparel: 34, Groceries: 13 },
        { name: "2024", Electronics: 53, Apparel: 38, Groceries: 15 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks the proportion of retail sales made online across three consumer categories—Electronics, Apparel, and Groceries—from 2018 to 2024.\n\nOverall, e-commerce penetration increased across all three sectors over the six-year period, with the steepest surge occurring between 2018 and 2020. Electronics consistently maintained the highest online share, whereas Groceries remained the lowest despite nearly quadrupling its initial rate.\n\nIn 2018, 31% of Electronics purchases took place online, compared with 19% for Apparel and only 4% for Groceries. Over the next two years, all three categories recorded sharp jumps as digital shopping accelerated: Electronics rose by 15 percentage points to 46%, Apparel climbed by 13 points to 32%, and Groceries nearly tripled to reach 11%.\n\nFrom 2020 to 2024, growth continued at a more moderate, steady pace across the board. Electronics crossed the halfway mark, advancing from 49% in 2022 to 53% in 2024, while Apparel increased from 34% to 38% over the same two years. Grocery e-commerce also edged higher, moving from 13% in 2022 to 15% by 2024.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "All three categories experienced their sharpest online growth between 2018 and 2020, followed by steadier gains.",
        "Electronics surpassed 50% online penetration by 2024 (reaching 53%).",
        "Groceries grew nearly fourfold proportionally (4% to 15%) but remained far behind Electronics and Apparel (38%).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000011",
    task_type: "ielts_t1",
    title: "Electric Vehicle Market Share in Major Automotive Markets (2019–2024)",
    prompt_text:
      "The line graph below illustrates electric vehicles as a percentage of new passenger car sales in China, Europe, and the United States from 2019 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Electric Vehicle Share of New Car Sales (2019–2024)",
      unit: "%",
      series: ["China", "Europe", "United States"],
      data: [
        { name: "2019", China: 5, Europe: 3, "United States": 2 },
        { name: "2020", China: 6, Europe: 11, "United States": 2 },
        { name: "2021", China: 15, Europe: 18, "United States": 4 },
        { name: "2022", China: 26, Europe: 21, "United States": 7 },
        { name: "2023", China: 35, Europe: 23, "United States": 9 },
        { name: "2024", China: 44, Europe: 24, "United States": 10 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph compares electric vehicles (EVs) as a share of total new passenger car sales in China, Europe, and the United States between 2019 and 2024.\n\nOverall, EV adoption expanded in all three markets, but growth trajectories diverged sharply after 2021. China surged ahead to dominate the global market, Europe plateaued after an early lead, and the United States trailed behind throughout.\n\nIn 2019, EVs represented a marginal fraction of sales everywhere: 5% in China, 3% in Europe, and 2% in the United States. Europe initially accelerated fastest, jumping to 11% in 2020 and 18% in 2021, while the US remained stagnant at 2% before edging up to 4%.\n\nFrom 2022 onward, however, China's growth outpaced both competitors. Its EV share climbed from 15% in 2021 to 26% in 2022, 35% in 2023, and 44% in 2024. Meanwhile, European adoption slowed noticeably, inching from 21% in 2022 to 24% in 2024, and US market share reached 10% by the end of the period.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Europe led in 2020–2021 (11% to 18%) before slowing to 24% by 2024.",
        "China overtook Europe in 2022 (26%) and climbed steeply to 44% in 2024.",
        "The United States lagged behind throughout, rising gradually from 2% in 2019 to 10% in 2024.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000012",
    task_type: "ielts_t1",
    title: "International Tourist Arrivals by Purpose of Visit",
    prompt_text:
      "The bar chart below compares international tourist arrivals (in millions) to four destination countries, categorised by leisure travel and business travel, in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "International Arrivals by Purpose of Visit (2023)",
      unit: "million visitors",
      series: ["Leisure", "Business"],
      data: [
        { name: "France", Leisure: 78, Business: 14 },
        { name: "Spain", Leisure: 74, Business: 11 },
        { name: "United States", Leisure: 49, Business: 18 },
        { name: "Japan", Leisure: 21, Business: 5 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the number of international visitors arriving for leisure versus business purposes in France, Spain, the United States, and Japan in 2023, measured in millions.\n\nOverall, leisure travel accounted for the vast majority of international arrivals in all four destinations. France and Spain attracted the highest overall visitor volumes, whereas the United States recorded the largest number of business travellers despite ranking third in total arrivals.\n\nFrance led in leisure arrivals with 78 million visitors, closely followed by Spain at 74 million. Business travel played a distinctly secondary role in both European nations, contributing 14 million arrivals in France and 11 million in Spain, bringing their combined totals to 92 million and 85 million respectively.\n\nThe United States drew 49 million leisure tourists—substantially fewer than France or Spain—yet topped the chart for business visits at 18 million, representing over a quarter of its 67 million total arrivals. Japan recorded the smallest figures in both categories, welcoming 21 million leisure visitors and 5 million business travellers.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Leisure travel vastly outnumbered business travel in all four countries.",
        "France (78 million) and Spain (74 million) dominated leisure tourism.",
        "The United States had the highest business visitor count (18 million) despite ranking third in leisure (49 million).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000013",
    task_type: "ielts_t1",
    title: "Municipal Waste Management Methods Across Five Cities",
    prompt_text:
      "The bar chart below shows the percentage of municipal solid waste processed through recycling, incineration, and landfill across five major cities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Municipal Waste Treatment Methods by City",
      unit: "%",
      series: ["Recycling", "Incineration", "Landfill"],
      data: [
        { name: "Munich", Recycling: 58, Incineration: 39, Landfill: 3 },
        { name: "Tokyo", Recycling: 22, Incineration: 73, Landfill: 5 },
        { name: "Toronto", Recycling: 41, Incineration: 6, Landfill: 53 },
        { name: "Sydney", Recycling: 45, Incineration: 2, Landfill: 53 },
        { name: "Chicago", Recycling: 26, Incineration: 11, Landfill: 63 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart illustrates the proportion of municipal solid waste handled via recycling, incineration, and landfill in five major cities: Munich, Tokyo, Toronto, Sydney, and Chicago.\n\nOverall, Munich and Tokyo virtually eliminated landfill disposal through high rates of recycling and incineration respectively, whereas Toronto, Sydney, and Chicago continued to send more than half of their municipal waste to landfills.\n\nMunich achieved the highest recycling rate among the five cities at 58%, alongside 39% incineration, leaving only 3% for landfill. Tokyo relied even more heavily on thermal treatment, incinerating nearly three-quarters (73%) of its waste while recycling 22% and landfilling just 5%.\n\nIn sharp contrast, incineration played a minor role in the remaining three cities, accounting for just 2% in Sydney, 6% in Toronto, and 11% in Chicago. Consequently, landfill remained their primary disposal route: Chicago landfilled 63% of its waste and recycled 26%, while both Toronto and Sydney sent 53% to landfill, with recycling covering 41% and 45% of their waste respectively.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Munich (3%) and Tokyo (5%) sent negligible amounts of waste to landfill.",
        "Munich led in recycling (58%), whereas Tokyo relied predominantly on incineration (73%).",
        "Chicago (63%), Toronto (53%), and Sydney (53%) disposed of more than half their municipal waste in landfills.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000014",
    task_type: "ielts_t1",
    title: "Work Arrangements in the Corporate Sector (2019–2024)",
    prompt_text:
      "The line graph below tracks the percentage of corporate office employees working fully on-site, in hybrid arrangements, or fully remotely between 2019 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Corporate Workforce Arrangements (2019–2024)",
      unit: "%",
      series: ["Fully On-Site", "Hybrid", "Fully Remote"],
      data: [
        { name: "2019", "Fully On-Site": 82, Hybrid: 12, "Fully Remote": 6 },
        { name: "2020", "Fully On-Site": 24, Hybrid: 28, "Fully Remote": 48 },
        { name: "2021", "Fully On-Site": 30, Hybrid: 39, "Fully Remote": 31 },
        { name: "2022", "Fully On-Site": 38, Hybrid: 42, "Fully Remote": 20 },
        { name: "2023", "Fully On-Site": 41, Hybrid: 43, "Fully Remote": 16 },
        { name: "2024", "Fully On-Site": 43, Hybrid: 42, "Fully Remote": 15 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph illustrates shifts in the distribution of corporate office workers across fully on-site, hybrid, and fully remote arrangements from 2019 to 2024.\n\nOverall, traditional on-site work plunged dramatically in 2020 before partially recovering, while hybrid working expanded steadily to rival on-site attendance by the end of the period. Fully remote work peaked sharply in 2020 and gradually receded thereafter, though it remained well above its 2019 baseline.\n\nIn 2019, 82% of corporate employees worked fully on-site, compared with 12% in hybrid roles and just 6% fully remote. In 2020, this distribution inverted abruptly: fully remote work spiked to 48% and hybrid arrangements rose to 28%, while on-site attendance fell by 58 percentage points to 24%.\n\nOver the subsequent four years, fully remote work declined steadily—to 31% in 2021, 20% in 2022, 16% in 2023, and 15% in 2024. Meanwhile, hybrid arrangements grew to 39% in 2021 and plateaued at 42–43% from 2022 onward, nearly matching fully on-site work, which recovered to 43% by 2024.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Fully on-site work dropped from 82% in 2019 to 24% in 2020, recovering only partially to 43% by 2024.",
        "Fully remote work peaked at 48% in 2020 before declining to 15% in 2024 (still more than double its 6% share in 2019).",
        "Hybrid work rose from 12% in 2019 to stabilize at 42–43% from 2022 to 2024.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000015",
    task_type: "ielts_t1",
    title: "Pharmaceutical R&D Expenditure by Therapeutic Area",
    prompt_text:
      "The bar chart below compares annual research and development (R&D) spending (in billion USD) across four therapeutic areas in 2018 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Global Pharmaceutical R&D Spending by Field (2018 vs. 2023)",
      unit: "billion USD",
      series: ["2018", "2023"],
      data: [
        { name: "Oncology", "2018": 46, "2023": 74 },
        { name: "Immunology", "2018": 22, "2023": 38 },
        { name: "Neurology", "2018": 19, "2023": 29 },
        { name: "Cardiology", "2018": 15, "2023": 17 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares global pharmaceutical research and development (R&D) expenditure across four major therapeutic fields—Oncology, Immunology, Neurology, and Cardiology—in 2018 and 2023, measured in billion USD.\n\nOverall, total investment increased in every therapeutic area over the five-year period. Oncology remained by far the largest recipient of R&D funding in both years, while Immunology recorded the fastest proportional growth and Cardiology saw the smallest expansion.\n\nIn 2018, Oncology attracted $46 billion, more than double the $22 billion allocated to Immunology. By 2023, Oncology funding had surged by $28 billion to reach $74 billion, maintaining a commanding lead over all other disciplines combined except Immunology. Immunology also experienced substantial expansion, climbing by $16 billion (or 73%) to $38 billion.\n\nNeurology and Cardiology received smaller budgets in both years, though their trajectories diverged. Neurology R&D climbed by $10 billion from $19 billion in 2018 to $29 billion in 2023, widening its lead over Cardiology, which edged up by only $2 billion from $15 billion to $17 billion.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Oncology dominated R&D spending in both years, growing from $46 billion to $74 billion.",
        "Immunology had the highest proportional increase, rising from $22 billion to $38 billion.",
        "Cardiology saw minimal growth ($15 billion to $17 billion), falling further behind Neurology ($19 billion to $29 billion).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000016",
    task_type: "ielts_t1",
    title: "Global Aquaculture vs. Wild-Capture Fish Production (2005–2023)",
    prompt_text:
      "The line graph below shows global fish production from wild capture and aquaculture (fish farming) in million tonnes between 2005 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Global Fish Production: Wild Capture vs. Aquaculture (2005–2023)",
      unit: "million tonnes",
      series: ["Wild Capture", "Aquaculture"],
      data: [
        { name: "2005", "Wild Capture": 92, Aquaculture: 44 },
        { name: "2010", "Wild Capture": 89, Aquaculture: 59 },
        { name: "2015", "Wild Capture": 91, Aquaculture: 76 },
        { name: "2020", "Wild Capture": 90, Aquaculture: 88 },
        { name: "2023", "Wild Capture": 91, Aquaculture: 96 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph compares global seafood output from wild-capture fisheries and aquaculture, measured in million tonnes, over an eighteen-year period from 2005 to 2023.\n\nOverall, while wild-capture output remained virtually static throughout the timeframe, aquaculture production more than doubled. As a result, farmed fish overtook wild-caught seafood after 2020 to become the primary source of global supply.\n\nIn 2005, wild capture stood at 92 million tonnes, more than double aquaculture's 44 million tonnes. Over the subsequent eighteen years, wild harvests fluctuated within a narrow band, dipping slightly to 89 million tonnes in 2010, edging up to 91 million in 2015, and holding steady at 90 million in 2020 and 91 million in 2023.\n\nBy contrast, aquaculture expanded steadily at roughly 15 to 17 million tonnes every five years. Output rose to 59 million tonnes in 2010 and 76 million tonnes in 2015, nearly drawing level with wild capture at 88 million tonnes in 2020. By 2023, aquaculture reached 96 million tonnes, surpassing wild capture by 5 million tonnes.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Wild-capture production plateaued around 89–92 million tonnes throughout the entire period.",
        "Aquaculture more than doubled from 44 million tonnes in 2005 to 96 million tonnes in 2023.",
        "Aquaculture overtook wild capture between 2020 and 2023.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000017",
    task_type: "ielts_t1",
    title: "Housing Affordability in Six Metropolitan Areas (2015 vs. 2024)",
    prompt_text:
      "The bar chart below compares the median house-price-to-annual-income ratio in six major cities in 2015 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Median House-Price-to-Income Ratio by City (2015 vs. 2024)",
      unit: "ratio (years of income)",
      series: ["2015", "2024"],
      data: [
        { name: "Hong Kong", "2015": 17.0, "2024": 16.7 },
        { name: "Sydney", "2015": 12.2, "2024": 13.8 },
        { name: "Vancouver", "2015": 10.8, "2024": 12.3 },
        { name: "London", "2015": 8.5, "2024": 9.1 },
        { name: "Toronto", "2015": 6.7, "2024": 9.5 },
        { name: "Chicago", "2015": 3.4, "2024": 3.9 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares housing affordability—measured as the ratio of median house prices to median annual household income—across six global cities in 2015 and 2024.\n\nOverall, housing became less affordable in five of the six metropolitan areas over the nine-year period, with Toronto experiencing the sharpest deterioration. Hong Kong remained the least affordable market in both years, while Chicago was consistently the most affordable by a wide margin.\n\nIn 2015, Hong Kong's ratio stood at 17.0 years of income, far above second-placed Sydney (12.2) and Vancouver (10.8). By 2024, Hong Kong edged down slightly to 16.7, whereas Sydney and Vancouver climbed to 13.8 and 12.3 respectively, reinforcing their positions among the world's costliest housing markets.\n\nAmong the remaining cities, Toronto saw the largest relative jump, surging by 2.8 points from 6.7 times annual income in 2015 to 9.5 in 2024 and overtaking London, which rose more modestly from 8.5 to 9.1. Chicago maintained a markedly lower ratio throughout, increasing only marginally from 3.4 to 3.9.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Hong Kong was the least affordable city in both years (17.0 and 16.7), despite a slight decline.",
        "Toronto recorded the steepest affordability decline, rising from 6.7 to 9.5 and surpassing London (9.1).",
        "Chicago remained by far the most affordable market, rising slightly from 3.4 to 3.9.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000018",
    task_type: "ielts_t1",
    title: "Youth Unemployment Rates by Educational Attainment (2016–2024)",
    prompt_text:
      "The line graph below illustrates unemployment rates among young adults (aged 20–29) across three levels of educational attainment—University Degree, Vocational Diploma, and Secondary School Only—between 2016 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Youth Unemployment Rate by Education Level (2016–2024)",
      unit: "%",
      series: ["University Degree", "Vocational Diploma", "Secondary School Only"],
      data: [
        { name: "2016", "University Degree": 6.2, "Vocational Diploma": 9.4, "Secondary School Only": 15.8 },
        { name: "2018", "University Degree": 5.4, "Vocational Diploma": 8.1, "Secondary School Only": 14.2 },
        { name: "2020", "University Degree": 8.9, "Vocational Diploma": 13.5, "Secondary School Only": 21.4 },
        { name: "2022", "University Degree": 5.8, "Vocational Diploma": 8.6, "Secondary School Only": 15.1 },
        { name: "2024", "University Degree": 5.1, "Vocational Diploma": 7.4, "Secondary School Only": 13.6 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks unemployment rates among young adults aged 20 to 29 across three educational tiers—university degree holders, vocational diploma holders, and those with secondary schooling only—from 2016 to 2024.\n\nOverall, higher educational attainment consistently corresponded to lower unemployment throughout the eight-year span. Although all three cohorts suffered a pronounced spike in 2020, rates across every group returned to below their 2016 baselines by 2024.\n\nBetween 2016 and 2018, unemployment eased modestly across every category: university graduates fell from 6.2% to 5.4%, vocational graduates from 9.4% to 8.1%, and secondary-only workers from 15.8% to 14.2%. In 2020, however, joblessness surged sharply across all cohorts, hitting 21.4% among those with only secondary schooling, 13.5% for vocational diploma holders, and 8.9% for university graduates.\n\nFrom 2022 onward, labour market conditions improved steadily. By 2024, university graduate unemployment dropped to 5.1% and vocational unemployment fell to 7.4% (down from 8.6% in 2022), while secondary-only workers saw a decline to 13.6%—still more than double the graduate rate.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Unemployment was consistently highest among secondary-only youth and lowest among university graduates.",
        "All three cohorts experienced a sharp peak in 2020, reaching 21.4% for secondary-only youth.",
        "By 2024, every group recorded lower unemployment than in 2016 (5.1%, 7.4%, and 13.6%).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000019",
    task_type: "ielts_t1",
    title: "Average Daily Screen Time by Age Cohort and Device",
    prompt_text:
      "The bar chart below shows average daily hours spent on smartphones, televisions, and laptops or desktops across four age groups in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Average Daily Screen Time by Age Group and Device (2024)",
      unit: "hours/day",
      series: ["Smartphone", "Television", "Laptop/Desktop"],
      data: [
        { name: "18–24", Smartphone: 4.8, Television: 1.3, "Laptop/Desktop": 2.9 },
        { name: "25–44", Smartphone: 3.9, Television: 2.1, "Laptop/Desktop": 3.8 },
        { name: "45–64", Smartphone: 2.6, Television: 3.4, "Laptop/Desktop": 2.7 },
        { name: "65+", Smartphone: 1.4, Television: 4.6, "Laptop/Desktop": 1.2 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares average daily time spent using smartphones, televisions, and laptops or desktops across four adult age cohorts in 2024, measured in hours per day.\n\nOverall, a clear generational divide is evident: smartphone usage declined steadily with age, whereas television viewing rose sharply among older cohorts. Meanwhile, laptop and desktop use peaked among working-age adults aged 25 to 44.\n\nYounger adults aged 18–24 spent 4.8 hours per day on smartphones—more than triple the 1.4 hours recorded by those aged 65 and over—while watching just 1.3 hours of television and using laptops or desktops for 2.9 hours. In the 25–44 bracket, smartphone use (3.9 hours) and laptop or desktop use (3.8 hours) were nearly identical, alongside 2.1 hours of television.\n\nAmong adults aged 45–64, television became the dominant screen at 3.4 hours daily, ahead of laptops/desktops (2.7 hours) and smartphones (2.6 hours). This pattern intensified in the 65+ cohort, who watched 4.6 hours of television per day compared with 1.4 hours on smartphones and 1.2 hours on computers.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Smartphone usage fell monotonically with age, from 4.8 hours/day (18–24) to 1.4 hours/day (65+).",
        "Television viewing showed the exact opposite trend, rising from 1.3 hours/day (18–24) to 4.6 hours/day (65+).",
        "Laptop/desktop usage peaked in the 25–44 group at 3.8 hours/day.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000020",
    task_type: "ielts_t1",
    title: "Certified Organic Agricultural Land by Region (2012–2022)",
    prompt_text:
      "The line graph below shows the area of certified organic farmland (in million hectares) across Oceania, Europe, and Latin America from 2012 to 2022. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Certified Organic Farmland by Region (2012–2022)",
      unit: "million hectares",
      series: ["Oceania", "Europe", "Latin America"],
      data: [
        { name: "2012", Oceania: 12.1, Europe: 11.2, "Latin America": 6.8 },
        { name: "2014", Oceania: 17.3, Europe: 11.6, "Latin America": 6.7 },
        { name: "2016", Oceania: 27.3, Europe: 13.5, "Latin America": 7.1 },
        { name: "2018", Oceania: 35.9, Europe: 15.6, "Latin America": 8.0 },
        { name: "2020", Oceania: 35.9, Europe: 17.1, "Latin America": 9.9 },
        { name: "2022", Oceania: 53.2, Europe: 18.5, "Latin America": 9.5 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks the expansion of certified organic agricultural land in Oceania, Europe, and Latin America, measured in million hectares, between 2012 and 2022.\n\nOverall, organic farmland expanded across all three regions over the decade. Oceania experienced by far the most dramatic growth, pulling far ahead of Europe and Latin America despite starting almost level with Europe in 2012.\n\nIn 2012, Oceania held 12.1 million hectares of organic land, marginally above Europe's 11.2 million hectares, while Latin America stood at 6.8 million hectares. Oceania then surged rapidly to 27.3 million hectares in 2016 and 35.9 million in 2018; after plateauing in 2020, it jumped again to 53.2 million hectares in 2022.\n\nEurope's growth was steadier, climbing consistently from 11.6 million hectares in 2014 to 15.6 million in 2018 and 18.5 million in 2022. Latin America recorded the slowest expansion, edging up from 6.7 million hectares in 2014 to 9.9 million in 2020 before dipping slightly to 9.5 million in 2022.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Oceania grew more than fourfold from 12.1 million hectares in 2012 to 53.2 million hectares in 2022.",
        "Europe expanded steadily every two years, reaching 18.5 million hectares by 2022.",
        "Latin America saw modest growth to 9.9 million hectares in 2020 before declining slightly to 9.5 million in 2022.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000021",
    task_type: "ielts_t1",
    title: "Global Semiconductor Manufacturing Capacity by Region",
    prompt_text:
      "The bar chart below compares the percentage share of global semiconductor manufacturing capacity across five regions in 2010 and 2025 (projected). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Share of Global Semiconductor Manufacturing Capacity (2010 vs. 2025)",
      unit: "%",
      series: ["2010", "2025 (Projected)"],
      data: [
        { name: "Taiwan", "2010": 21, "2025 (Projected)": 23 },
        { name: "South Korea", "2010": 18, "2025 (Projected)": 19 },
        { name: "China", "2010": 9, "2025 (Projected)": 21 },
        { name: "Japan", "2010": 21, "2025 (Projected)": 12 },
        { name: "North America", "2010": 15, "2025 (Projected)": 14 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the regional distribution of global semiconductor manufacturing capacity across Taiwan, South Korea, China, Japan, and North America in 2010 and projected figures for 2025.\n\nOverall, East Asia strengthened its dominance over the fifteen-year span, driven primarily by China's rapid expansion. Conversely, Japan experienced a sharp contraction in market share, while Taiwan, South Korea, and North America saw relatively modest shifts.\n\nIn 2010, Taiwan and Japan jointly led the world at 21% each, followed by South Korea (18%) and North America (15%), while China accounted for just 9%. By 2025, Taiwan is projected to edge up to 23% and South Korea to 19%, preserving their positions among the top producers.\n\nThe most striking shifts occurred in China and Japan. China's share is forecast to more than double to 21%, placing it second overall, whereas Japan's share is projected to drop by 9 percentage points to 12%. North America's capacity is expected to dip marginally from 15% to 14%.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "China's share is projected to more than double from 9% in 2010 to 21% in 2025.",
        "Japan's capacity share fell sharply from 21% (tied first in 2010) to 12% in 2025.",
        "Taiwan (21% to 23%), South Korea (18% to 19%), and North America (15% to 14%) remained relatively stable.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000022",
    task_type: "ielts_t1",
    title: "Domestic vs. International Aviation Passenger Traffic (2018–2024)",
    prompt_text:
      "The line graph below shows global airline passenger traffic (in billions of passengers) divided into domestic and international flights from 2018 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Global Airline Passengers: Domestic vs. International (2018–2024)",
      unit: "billion passengers",
      series: ["Domestic", "International"],
      data: [
        { name: "2018", Domestic: 2.5, International: 1.8 },
        { name: "2019", Domestic: 2.6, International: 1.9 },
        { name: "2020", Domestic: 1.3, International: 0.5 },
        { name: "2021", Domestic: 1.8, International: 0.6 },
        { name: "2023", Domestic: 2.6, International: 1.6 },
        { name: "2024", Domestic: 2.8, International: 2.0 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph illustrates global air passenger numbers for domestic and international routes, measured in billions of passengers, between 2018 and 2024.\n\nOverall, domestic travel consistently carried more passengers than international travel throughout the period. Both segments suffered an unprecedented collapse in 2020, with domestic traffic recovering earlier, although both had surpassed their 2019 pre-pandemic peaks by 2024.\n\nBetween 2018 and 2019, domestic passengers edged up from 2.5 billion to 2.6 billion, while international travellers rose from 1.8 billion to 1.9 billion. In 2020, global travel restrictions halved domestic volume to 1.3 billion and decimated international traffic, which plunged by nearly three-quarters to just 0.5 billion.\n\nRecovery proceeded unevenly across the two sectors. By 2021, domestic traffic had rebounded to 1.8 billion, whereas international volume languished at 0.6 billion. By 2023, domestic flights had regained their 2019 level of 2.6 billion while international travel reached 1.6 billion. In 2024, both set new records at 2.8 billion domestic and 2.0 billion international passengers.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "International traffic was hit proportionally harder in 2020 (falling from 1.9 to 0.5 billion) and recovered more slowly in 2021 (0.6 billion).",
        "Domestic travel regained its 2019 level (2.6 billion) by 2023.",
        "Both segments reached record highs in 2024 (2.8 billion domestic and 2.0 billion international).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000023",
    task_type: "ielts_t1",
    title: "Healthcare Expenditure as a Percentage of GDP Across Five Countries",
    prompt_text:
      "The bar chart below compares public and private healthcare spending as a percentage of Gross Domestic Product (GDP) in five countries in 2022. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Public vs. Private Healthcare Spending (% of GDP, 2022)",
      unit: "% of GDP",
      series: ["Public Spending", "Private Spending"],
      data: [
        { name: "United States", "Public Spending": 8.6, "Private Spending": 8.0 },
        { name: "Germany", "Public Spending": 10.1, "Private Spending": 2.6 },
        { name: "France", "Public Spending": 9.8, "Private Spending": 2.3 },
        { name: "Japan", "Public Spending": 9.5, "Private Spending": 1.6 },
        { name: "South Korea", "Public Spending": 5.9, "Private Spending": 3.4 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares public and private healthcare expenditure as a proportion of Gross Domestic Product (GDP) across the United States, Germany, France, Japan, and South Korea in 2022.\n\nOverall, public funding exceeded private spending in every country, though the United States stood out for its exceptionally large private healthcare share and highest combined expenditure. Conversely, South Korea recorded both the lowest public spending and the lowest total healthcare outlay.\n\nGermany, France, and Japan exhibited broadly similar funding structures, with public expenditure accounting for between 9.5% and 10.1% of GDP and private spending remaining modest at 2.6%, 2.3%, and 1.6% respectively. Public healthcare spending was highest in Germany at 10.1% of GDP.\n\nBy contrast, the United States allocated 8.6% of GDP to public healthcare—less than Germany, France, or Japan—but spent an additional 8.0% through private channels, bringing its combined total to 16.6% of GDP. South Korea spent the least publicly at 5.9% of GDP, supplemented by 3.4% in private expenditure, for a combined total of 9.3%.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Germany (10.1%), France (9.8%), and Japan (9.5%) relied predominantly on public funding with minimal private spending.",
        "The United States had by far the highest private healthcare share (8.0% of GDP), resulting in the largest total (16.6%).",
        "South Korea recorded the lowest public spending (5.9%) and lowest combined total (9.3%).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000024",
    task_type: "ielts_t1",
    title: "Industrial Energy Projections: Green Hydrogen vs. Natural Gas (2022–2030)",
    prompt_text:
      "The line graph below shows actual and projected industrial consumption of natural gas and green hydrogen in a heavy-manufacturing region (in petajoules) from 2022 to 2030. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Industrial Energy Use: Natural Gas vs. Green Hydrogen (2022–2030)",
      unit: "petajoules",
      series: ["Natural Gas", "Green Hydrogen"],
      data: [
        { name: "2022", "Natural Gas": 480, "Green Hydrogen": 15 },
        { name: "2024", "Natural Gas": 445, "Green Hydrogen": 40 },
        { name: "2026", "Natural Gas": 390, "Green Hydrogen": 95 },
        { name: "2028", "Natural Gas": 310, "Green Hydrogen": 185 },
        { name: "2030", "Natural Gas": 220, "Green Hydrogen": 290 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph illustrates actual and forecast industrial energy consumption from natural gas and green hydrogen, measured in petajoules, in a heavy-manufacturing region between 2022 and 2030.\n\nOverall, the two energy sources are projected to follow opposing trajectories: natural gas usage is set to decline steadily, while green hydrogen consumption is expected to surge, overtaking natural gas between 2028 and 2030.\n\nIn 2022, natural gas dominated industrial supply at 480 petajoules, compared with a negligible 15 petajoules for green hydrogen. By 2024, natural gas had dipped to 445 petajoules while green hydrogen nearly tripled to 40 petajoules.\n\nProjections indicate an accelerating transition during the second half of the decade. Natural gas demand is forecast to fall from 390 petajoules in 2026 to 310 in 2028 and 220 in 2030—less than half its 2022 level. Simultaneously, green hydrogen use is expected to climb steeply from 95 petajoules in 2026 to 185 in 2028, reaching 290 petajoules by 2030.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Natural gas consumption is projected to more than halve, dropping from 480 petajoules in 2022 to 220 in 2030.",
        "Green hydrogen is forecast to grow nearly twentyfold from 15 to 290 petajoules.",
        "Green hydrogen is expected to overtake natural gas between 2028 and 2030.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000025",
    task_type: "ielts_t1",
    title: "Public Library Borrowing by Format (2015–2023)",
    prompt_text:
      "The line graph below shows annual loans (in thousands) from a city's public library network across three formats—print books, e-books, and audiobooks—from 2015 to 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Public Library Annual Loans by Format (2015–2023)",
      unit: "thousands of loans",
      series: ["Print Books", "E-Books", "Audiobooks"],
      data: [
        { name: "2015", "Print Books": 840, "E-Books": 190, Audiobooks: 75 },
        { name: "2017", "Print Books": 780, "E-Books": 260, Audiobooks: 120 },
        { name: "2019", "Print Books": 720, "E-Books": 340, Audiobooks: 185 },
        { name: "2021", "Print Books": 510, "E-Books": 520, Audiobooks: 290 },
        { name: "2023", "Print Books": 610, "E-Books": 560, Audiobooks: 365 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks annual borrowing volumes across print books, e-books, and audiobooks in a city's public library network, measured in thousands of loans, between 2015 and 2023.\n\nOverall, digital formats—both e-books and audiobooks—expanded rapidly throughout the eight-year period, whereas print book loans trended downward despite a partial post-2021 rebound. Notably, e-books briefly overtook print borrowing in 2021 before print reclaimed a narrow lead in 2023.\n\nIn 2015, print books dominated circulation with 840,000 loans, more than four times the 190,000 e-book loans and over ten times the 75,000 audiobook loans. Print circulation declined steadily to 780,000 in 2017 and 720,000 in 2019 before dropping sharply to 510,000 in 2021, recovering partially to 610,000 in 2023.\n\nMeanwhile, e-book loans rose consistently, reaching 260,000 in 2017 and 340,000 in 2019, edging past print at 520,000 in 2021, and climbing to 560,000 in 2023. Audiobooks experienced the fastest proportional growth, expanding nearly fivefold from 75,000 in 2015 to 365,000 in 2023.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Print book loans fell from 840,000 in 2015 to a trough of 510,000 in 2021 before recovering to 610,000 in 2023.",
        "E-books grew steadily from 190,000 to 560,000, briefly surpassing print in 2021 (520,000 vs. 510,000).",
        "Audiobooks nearly quintupled over the period, rising from 75,000 to 365,000.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000026",
    task_type: "ielts_t1",
    title: "Solar Photovoltaic vs. Lithium-Ion Battery Costs (2014–2024)",
    prompt_text:
      "The line graph below compares the global average cost of utility-scale solar photovoltaic (PV) installations (per kilowatt) and lithium-ion battery packs (per kilowatt-hour) from 2014 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "Global Average Solar PV and Battery Storage Costs (2014–2024)",
      unit: "USD",
      series: ["Solar PV (USD/kW)", "Battery Pack (USD/kWh)"],
      data: [
        { name: "2014", "Solar PV (USD/kW)": 1850, "Battery Pack (USD/kWh)": 590 },
        { name: "2016", "Solar PV (USD/kW)": 1390, "Battery Pack (USD/kWh)": 295 },
        { name: "2018", "Solar PV (USD/kW)": 1120, "Battery Pack (USD/kWh)": 185 },
        { name: "2020", "Solar PV (USD/kW)": 880, "Battery Pack (USD/kWh)": 140 },
        { name: "2022", "Solar PV (USD/kW)": 840, "Battery Pack (USD/kWh)": 151 },
        { name: "2024", "Solar PV (USD/kW)": 690, "Battery Pack (USD/kWh)": 115 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks global average capital costs for utility-scale solar photovoltaic (PV) systems (in USD per kilowatt) and lithium-ion battery packs (in USD per kilowatt-hour) over the decade from 2014 to 2024.\n\nOverall, both technologies became dramatically cheaper over the ten-year period, with the steepest cost reductions occurring between 2014 and 2020. Battery prices experienced a slight temporary uptick in 2022 before resuming their downward trajectory through 2024.\n\nIn 2014, utility-scale solar PV averaged $1,850/kW, while lithium-ion battery packs cost $590/kWh. Both fell sharply over the next four years: solar dropped to $1,390/kW in 2016 and $1,120/kW in 2018, whereas battery prices plummeted by half to $295/kWh in 2016 and fell further to $185/kWh in 2018.\n\nBy 2020, solar installation costs had declined to $880/kW and battery packs to $140/kWh. Although battery prices edged up briefly to $151/kWh in 2022, they dropped to a period low of $115/kWh in 2024—an 81% reduction from 2014—while solar PV reached $690/kW.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Both technologies saw massive cost declines, concentrated primarily between 2014 and 2020.",
        "Solar PV fell by 63% over the decade, from $1,850/kW in 2014 to $690/kW in 2024.",
        "Battery packs dropped by 81% overall ($590 to $115/kWh), interrupted only by a minor rise to $151/kWh in 2022.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000027",
    task_type: "ielts_t1",
    title: "Female Representation Among STEM Graduates Across Five Nations",
    prompt_text:
      "The bar chart below compares the percentage of female graduates in two STEM fields—Computer Science and Biological Sciences—across five countries in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Female Share of Graduates by STEM Discipline (2023)",
      unit: "%",
      series: ["Computer Science", "Biological Sciences"],
      data: [
        { name: "India", "Computer Science": 43, "Biological Sciences": 58 },
        { name: "United Kingdom", "Computer Science": 21, "Biological Sciences": 61 },
        { name: "United States", "Computer Science": 22, "Biological Sciences": 64 },
        { name: "Germany", "Computer Science": 19, "Biological Sciences": 62 },
        { name: "Japan", "Computer Science": 16, "Biological Sciences": 48 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the proportion of female university graduates in Computer Science and Biological Sciences across India, the United Kingdom, the United States, Germany, and Japan in 2023.\n\nOverall, women accounted for a substantially larger share of graduates in Biological Sciences than in Computer Science in every country. However, India stood out with far higher female representation in Computer Science than any of the other four nations.\n\nIn Biological Sciences, women formed a clear majority in four of the five countries, led by the United States at 64%, Germany at 62%, the United Kingdom at 61%, and India at 58%. Japan was the sole nation below parity in this discipline, though women still comprised nearly half (48%) of biology graduates.\n\nBy contrast, Computer Science exhibited pronounced gender disparity in most countries. Female shares stood at just 16% in Japan, 19% in Germany, 21% in the United Kingdom, and 22% in the United States. India was a notable exception, with women representing 43% of Computer Science graduates—more than double the rate in any of the Western nations.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Women formed a majority in Biological Sciences in four of the five countries (58%–64%), except Japan (48%).",
        "Female representation in Computer Science was low in Japan (16%), Germany (19%), the UK (21%), and the US (22%).",
        "India recorded 43% female graduates in Computer Science, roughly double the share of the other four nations.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000028",
    task_type: "ielts_t1",
    title: "Urban Green Space per Capita in Six Global Cities",
    prompt_text:
      "The bar chart below compares public green space (parks and gardens) and urban forest area per resident, measured in square metres, across six major global cities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Urban Green Space per Capita by Type in Six Cities",
      unit: "square metres per person",
      series: ["Parks & Gardens", "Urban Forest"],
      data: [
        { name: "Oslo", "Parks & Gardens": 28, "Urban Forest": 44 },
        { name: "Singapore", "Parks & Gardens": 34, "Urban Forest": 32 },
        { name: "Vienna", "Parks & Gardens": 29, "Urban Forest": 26 },
        { name: "London", "Parks & Gardens": 24, "Urban Forest": 11 },
        { name: "New York", "Parks & Gardens": 18, "Urban Forest": 7 },
        { name: "Tokyo", "Parks & Gardens": 8, "Urban Forest": 4 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart compares the amount of public green space per inhabitant—broken down into parks and gardens versus urban forest—across six major cities, measured in square metres per person.\n\nOverall, Oslo and Singapore provided the largest total green space per resident, whereas Tokyo offered the least. Furthermore, while parks and gardens exceeded urban forest in London, New York, and Tokyo, Oslo derived most of its green space from urban woodland.\n\nOslo led overall with 72 square metres per person, comprising 44 square metres of urban forest and 28 square metres of parks and gardens. Singapore ranked second in total provision at 66 square metres, split almost evenly between parks (34) and urban forest (32), while Vienna followed with 29 and 26 square metres respectively.\n\nIn the remaining three cities, urban forest was comparatively scarce. London provided 24 square metres of parks alongside 11 square metres of forest, while New York offered 18 and 7 square metres. Tokyo trailed significantly at just 8 square metres of parks and 4 square metres of urban forest per resident.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Oslo (72 m² total) and Singapore (66 m² total) offered the most green space per capita.",
        "Oslo was the only city where urban forest (44 m²) substantially exceeded parks and gardens (28 m²).",
        "Tokyo had the lowest provision in both categories (8 m² of parks and 4 m² of urban forest).",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000029",
    task_type: "ielts_t1",
    title: "Per Capita Food Waste by Supply Chain Stage Across Four Regions",
    prompt_text:
      "The bar chart below compares annual food waste per person (in kilograms) across three stages—Retail, Food Service, and Households—in four global regions. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "bar",
      title: "Annual Food Waste per Capita by Stage and Region",
      unit: "kg per person",
      series: ["Retail", "Food Service", "Households"],
      data: [
        { name: "North America", Retail: 17, "Food Service": 36, Households: 76 },
        { name: "Western Europe", Retail: 13, "Food Service": 24, Households: 68 },
        { name: "East Asia", Retail: 11, "Food Service": 21, Households: 64 },
        { name: "Sub-Saharan Africa", Retail: 9, "Food Service": 12, Households: 72 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The bar chart illustrates annual per capita food waste generated at the retail, food service, and household stages across North America, Western Europe, East Asia, and Sub-Saharan Africa.\n\nOverall, households were by far the largest source of food waste in every region, generating more than retail and food service combined. North America recorded the highest total waste per person, whereas East Asia and Sub-Saharan Africa generated less in commercial sectors.\n\nAt the household level, figures were remarkably similar across all four regions, ranging from 64 kg per person in East Asia and 68 kg in Western Europe to 72 kg in Sub-Saharan Africa and a high of 76 kg in North America.\n\nGreater regional variation appeared in commercial stages. North America produced 36 kg of food service waste and 17 kg of retail waste per person, considerably above Western Europe (24 kg and 13 kg) and East Asia (21 kg and 11 kg). Sub-Saharan Africa recorded the lowest commercial waste, at 12 kg for food service and 9 kg for retail.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "Households accounted for the majority of food waste in every region (64–76 kg per person).",
        "Commercial waste (food service and retail) was highest in North America (36 kg and 17 kg) and lowest in Sub-Saharan Africa (12 kg and 9 kg).",
        "Household waste was surprisingly consistent across developing and developed regions alike.",
      ],
    },
  },
  {
    id: "e1010000-0000-4000-8000-000000000030",
    task_type: "ielts_t1",
    title: "International Patent Filings in Three High-Tech Sectors (2016–2024)",
    prompt_text:
      "The line graph below shows the number of international patent applications (in thousands) filed in three technology sectors—Artificial Intelligence, Biotechnology, and Clean Energy—from 2016 to 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual_data_json: {
      chartType: "line",
      title: "International Patent Applications by Technology Sector (2016–2024)",
      unit: "thousands of filings",
      series: ["Artificial Intelligence", "Biotechnology", "Clean Energy"],
      data: [
        { name: "2016", "Artificial Intelligence": 18, Biotechnology: 29, "Clean Energy": 24 },
        { name: "2018", "Artificial Intelligence": 31, Biotechnology: 32, "Clean Energy": 26 },
        { name: "2020", "Artificial Intelligence": 48, Biotechnology: 37, "Clean Energy": 29 },
        { name: "2022", "Artificial Intelligence": 69, Biotechnology: 41, "Clean Energy": 35 },
        { name: "2024", "Artificial Intelligence": 94, Biotechnology: 44, "Clean Energy": 42 },
      ],
    },
    min_words: 150,
    sample_answer:
      "The line graph tracks annual international patent filings across Artificial Intelligence (AI), Biotechnology, and Clean Energy, measured in thousands of applications, from 2016 to 2024.\n\nOverall, patent activity increased in all three technology sectors over the eight-year span. While Biotechnology initially held the lead, Artificial Intelligence experienced exponential growth, overtaking both rival fields after 2018 to dominate international filings by 2024.\n\nIn 2016, Biotechnology led with 29,000 applications, ahead of Clean Energy (24,000) and AI (18,000). By 2018, AI had nearly caught up at 31,000 filings against Biotechnology's 32,000, and by 2020 AI had moved decisively into first place at 48,000, compared with 37,000 for Biotechnology and 29,000 for Clean Energy.\n\nFrom 2020 to 2024, AI filings nearly doubled, climbing from 69,000 in 2022 to 94,000 in 2024—more than five times its 2016 level. Over the same period, Biotechnology rose steadily to 44,000 filings, while Clean Energy accelerated after 2020 to reach 42,000 in 2024, nearly matching Biotechnology.",
    rubric_json: {
      band_target: "8.5–9.0",
      key_features: [
        "AI patent filings surged more than fivefold from 18,000 in 2016 to 94,000 in 2024.",
        "AI overtook Biotechnology between 2018 and 2020 to become the leading sector.",
        "Biotechnology (29,000 to 44,000) and Clean Energy (24,000 to 42,000) grew more moderately and nearly converged by 2024.",
      ],
    },
  },
];
