-- SAT Full Mocks #1-#4 from the clean question bank. Written by scripts/generate_100_mocks.py; needs migrations 030 and 031. Safe to run twice.
BEGIN;
-- Earlier mocks reuse each other's questions. They stay for students who took them, but leave the catalog.
UPDATE public.mock_exams SET is_published = false,
  title = CASE WHEN title LIKE '%(archived)' THEN title ELSE title || ' (archived)' END
WHERE id::text LIKE '30000000-0000-4000-8000-%';
UPDATE public.questions SET passage = 'The collection of field recordings, together with the notebooks that document each recording, ______ researchers a detailed account of the wetland''s changing soundscape.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '10000000-0000-4000-8000-000000000004' AND passage IS NULL;
UPDATE public.questions SET passage = 'The museum acquired two maps drawn by different explorers. Although the routes differed, both ______ margins contained detailed notes about weather.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '10000000-0000-4000-8000-000000000009' AND passage IS NULL;
UPDATE public.questions SET passage = 'The archive''s earliest maps, many of which omit street names, were once dismissed as unreliable______recent comparisons with tax records have revealed their precision.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '10000000-0000-4000-8000-000000000014' AND passage IS NULL;
UPDATE public.questions SET passage = 'Analyzing core samples drilled from Antarctic ice sheets ______ paleoclimatologists to reconstruct atmospheric carbon dioxide levels across hundreds of millennia.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000005' AND passage IS NULL;
UPDATE public.questions SET passage = 'In 1928, Scottish bacteriologist Alexander Fleming noticed a mold colony inhibiting bacteria on a neglected petri ______ that accidental observation eventually led to the mass production of penicillin.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000006' AND passage IS NULL;
UPDATE public.questions SET passage = 'After the restorers removed centuries of darkened varnish from the sixteenth-century portrait, they discovered that the artist ______ vibrant ultramarine pigment beneath the surface layers.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000013' AND passage IS NULL;
UPDATE public.questions SET passage = 'During the dry season, Sahelian acacia trees shed most of their ______ small leaflets reduce water loss through transpiration while still capturing filtered sunlight.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000014' AND passage IS NULL;
UPDATE public.questions SET passage = 'Known for weaving geometric patterns inspired by river currents, master textile artist Gulnora Karimova recently exhibited twelve tapestries, each of ______ took nearly four months to complete on a wooden loom.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000019' AND passage IS NULL;
UPDATE public.questions SET passage = 'Every morning before the bakery opens, the head pastry chef ______ fresh dough for sixty loaves of sourdough bread.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000025' AND passage IS NULL;
UPDATE public.questions SET passage = 'Before boarding the overnight train, travelers must pack three essential ______ a valid ticket, an identification card, and a bottle of drinking water.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000026' AND passage IS NULL;
UPDATE public.questions SET passage = 'Neither the museum curator nor the visiting photographers ______ certain which archive box contains the earliest glass negatives.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000033' AND passage IS NULL;
UPDATE public.questions SET passage = 'Trained as a classical violinist in Tashkent, ______ performed her first solo concerto with the national orchestra at age nineteen.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000034' AND passage IS NULL;
UPDATE public.questions SET passage = 'The robotics club tested its autonomous rover across gravel, sand, and wet ______ the vehicle maintained traction on every surface.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000039' AND passage IS NULL;
UPDATE public.questions SET passage = 'The composer''s late string quartets—initially dismissed by conservative Viennese critics as structurally ______ have since earned recognition as masterpieces of counterpoint.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000045' AND passage IS NULL;
UPDATE public.questions SET passage = 'Among the manuscripts preserved in the monastery vault ______ a fourteenth-century astronomical treatise containing marginal annotations in three distinct languages.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000046' AND passage IS NULL;
UPDATE public.questions SET passage = 'Dr. Saida Mirzayeva''s team calibrated three acoustic ______ each mounted inside a waterproof titanium housing to endure crushing ocean depths.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000053' AND passage IS NULL;
UPDATE public.questions SET passage = 'Having studied hundreds of fifteenth-century ceramic tiles, conservators concluded that cobalt pigments imported from Persia ______ the intense blue hue characteristic of Timurid domes.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000054' AND passage IS NULL;
UPDATE public.questions SET passage = 'The botanist cataloged two mountain fern species; the first thrives only on shaded limestone ______ thrives on sun-baked granite ledges.', question_text = 'Which choice completes the text so that it conforms to the conventions of Standard English?' WHERE id = '11000000-0000-4000-8000-000000000059' AND passage IS NULL;
UPDATE public.questions SET question_text = 'Which choice best describes the function of the detail about sunlit slopes and shaded ditches ("Rather than bundling... irrigation ditches")?' WHERE id = '00000000-0000-4000-b001-000000000011';
UPDATE public.questions SET question_text = 'Which result from the study best justifies Dr. Cole''s recommendation?' WHERE id = '00000000-0000-4000-b002-000000000009';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 500(1.2)^2 and read 720.' WHERE id = '00000000-0000-4000-e004-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x+7 and y=19; the lines cross at x=12.' WHERE id = '20000000-0000-4000-8000-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Test with numbers: set m=2 and v=3, so K=9. Type each option; only sqrt(2*9/2) returns 3.' WHERE id = '00000000-0000-4000-b005-000000000017' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=12/(x-3) and y=4; they cross at x=6.' WHERE id = '00000000-0000-4000-e004-000000000020' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Set x=2 and y=3 as sliders, type the original expression, then each option. Only 8x^9y^6 gives the same value.' WHERE id = '00000000-0000-4000-e004-000000000037' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 2x+3y=19 and 3x+2y=21. They cross at (5, 3), and 5+3=8.' WHERE id = '20000000-0000-4000-8000-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 58-4 and 58+4. The interval is 54 to 62, and only 61 is inside it.' WHERE id = '00000000-0000-4000-b006-000000000011' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=4x^2-kx+9 with a slider for k. The parabola touches the x-axis at k=12.' WHERE id = '00000000-0000-4000-e004-000000000023' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph both inequalities and plot the four points; only (1, 4) lies in the overlap. Watch the dashed line.' WHERE id = '00000000-0000-4000-e002-000000000024' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Enter the two points in a table and type y1~mx1+b. Desmos returns m=3.5 and b=9.' WHERE id = '00000000-0000-4000-e003-000000000031' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 12.5(2-2)+18. The height equals 18 exactly when d=2.' WHERE id = '00000000-0000-4000-b004-000000000032' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Use x for p and y for q: graph 2x+4y=20 and 6x-8y=20. They cross at (6, 2), and 6+2=8.' WHERE id = '00000000-0000-4000-b004-000000000044' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type sqrt(6^2+8^2) to get the radius 10. The circumference is 2*pi*10.' WHERE id = '00000000-0000-4000-b006-000000000044' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=60+5x-8(x-3) and y=39; the lines cross at x=15.' WHERE id = '00000000-0000-4000-b004-000000000049' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=4^x-c*2^x+16 with a slider for c. The curve just touches the x-axis at c=8.' WHERE id = '00000000-0000-4000-b005-000000000050' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x*tan(60 degrees) and y=(x+100)*tan(30 degrees) in degree mode. They cross at a height of 86.6, which is 50sqrt(3).' WHERE id = '00000000-0000-4000-e001-000000000050' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^2+3-7 and read the y-intercept, (0, -4).' WHERE id = '00000000-0000-4000-e004-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type f(x)=3x^2-5x+2, then f(4), and read 30.' WHERE id = '00000000-0000-4000-b005-000000000005' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (250-200)/250 and read 0.2.' WHERE id = '00000000-0000-4000-b006-000000000007' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type f(x)=7x-11, then f(3), and read 10.' WHERE id = '00000000-0000-4000-e002-000000000007' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Build the inequality from the words. Graphing 6x+7<=85 confirms that at most 13 notebooks fit the budget.' WHERE id = '00000000-0000-4000-e002-000000000011' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 3x+2y=21 and 2x+3y=19. They cross at (5, 3), and 5+3=8.' WHERE id = '00000000-0000-4000-e002-000000000016' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=3^(2x-1) and y=27; they cross at x=2.' WHERE id = '00000000-0000-4000-e004-000000000021' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(x-5)(x+8) and read the x-intercepts, -8 and 5.' WHERE id = '21000000-0000-4000-8000-000000000024' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 180-48-67 and read 65.' WHERE id = '21000000-0000-4000-8000-000000000027' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=3x^2-12x-36 and each option; only 3(x-6)(x+2) lies on the same curve.' WHERE id = '00000000-0000-4000-e004-000000000039' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (20000-16000)/16000 and read 0.25.' WHERE id = '00000000-0000-4000-e003-000000000015' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 3*14+5 and read 47. Tripling the given equation is the whole solution.' WHERE id = '00000000-0000-4000-b004-000000000020' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=sqrt(x+12) and y=x; they cross only at x=4, which shows that -3 is extraneous.' WHERE id = '00000000-0000-4000-e004-000000000025' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 210*pi/180, then compare its decimal, 3.665, with 7pi/6.' WHERE id = '00000000-0000-4000-e001-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y-13=-2.5(x-2) and read the value at x=8, which is -2.' WHERE id = '00000000-0000-4000-e002-000000000034' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 1/sqrt(250) and 1/sqrt(1000). The error shrinks as the sample grows; here it is halved.' WHERE id = '00000000-0000-4000-e003-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^2-6x+13 and y=2x+b with a slider for b. The line touches the parabola at b=-3.' WHERE id = '20000000-0000-4000-8000-000000000013' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 250(1.08)^0 and read 250, the value when t=0.' WHERE id = '00000000-0000-4000-b005-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=-2x^2+12x+5 (c=5 comes from f(1)=15) and click the vertex, (3, 23).' WHERE id = '00000000-0000-4000-e004-000000000009' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Try a small list: compare mean and stdev of L=[1,2,6] with those of L+10. The mean rises by 10 and stdev does not change.' WHERE id = '00000000-0000-4000-e003-000000000023' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph both lines and click the intersection, (4, 5).' WHERE id = '00000000-0000-4000-e002-000000000027' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=-2x+3+4 and click the x-intercept, (3.5, 0).' WHERE id = '00000000-0000-4000-e002-000000000030' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 1.03^(4*0.25) and read 1.03, a 3% increase.' WHERE id = '00000000-0000-4000-b005-000000000032' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 27/(27+15+33) and compare 0.36 with the options.' WHERE id = '00000000-0000-4000-e003-000000000039' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (324/12)^(1/3) to get b=3, then 12/3 to step back from f(2) to f(1).' WHERE id = '00000000-0000-4000-e004-000000000016' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2/6+x(1/6+1/10) and y=1; they cross at x=2.5.' WHERE id = '00000000-0000-4000-b006-000000000023' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type sqrt(10^2-6^2) for the height 8, then (1/3)*12^2*8.' WHERE id = '00000000-0000-4000-e001-000000000037' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the function and count the x-intercepts: -5, 0 and 2.' WHERE id = '00000000-0000-4000-b005-000000000041' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y-4=-2(x-3) and click the intercepts, (5, 0) and (0, 10).' WHERE id = '00000000-0000-4000-e002-000000000041' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(2x-5) and y=9; they cross at -2 and 7, and there are 10 integers from -2 to 7.' WHERE id = '00000000-0000-4000-b004-000000000042' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 1.06^2 and read 1.1236.' WHERE id = '21000000-0000-4000-8000-000000000044' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: No graph is needed: take the largest x, 2, and the smallest y, -1. Type 2*2-(-1).' WHERE id = '00000000-0000-4000-b004-000000000047' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (4/3)*pi*3^3/(pi*5^2) and read 1.44.' WHERE id = '00000000-0000-4000-b006-000000000048' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (7^2-2*9)/9^2 and compare 0.3827 with 31/81.' WHERE id = '00000000-0000-4000-e004-000000000048' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the original sum and each option; only 8x^2+4x+3 gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000001' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=3x+5 and y=26 to get x=7, then type 6*7-2.' WHERE id = '00000000-0000-4000-e002-000000000002' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(x-6)(x+2); the x-intercepts are -2 and 6, and their sum is 4.' WHERE id = '00000000-0000-4000-e004-000000000005' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 31-(3.4*5+12) and read 2.' WHERE id = '00000000-0000-4000-e003-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(3x+15)+(2x+35) and y=180; they cross at x=26.' WHERE id = '00000000-0000-4000-b006-000000000031' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 1-0.85^2 and read 0.2775.' WHERE id = '20000000-0000-4000-8000-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^2-7x-18; the x-intercepts are -2 and 9, and their sum is 7.' WHERE id = '21000000-0000-4000-8000-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 2x+5y=15 and y+3=(5/2)(x-2); the second line meets the y-axis at -8.' WHERE id = '00000000-0000-4000-e002-000000000021' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^(5/3)/x^(2/3) for x>1; it lies on the line y=x.' WHERE id = '00000000-0000-4000-b005-000000000025' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(2x-1)/3+(x+5)/6 and y=4; they cross at x=4.2, which is 21/5.' WHERE id = '00000000-0000-4000-b004-000000000028' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the expression and each option for x>0; only x^(4/3) gives the same curve.' WHERE id = '00000000-0000-4000-e004-000000000040' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 0.75*1.6 and read 1.2, a 20% increase.' WHERE id = '00000000-0000-4000-b006-000000000017' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(2x-9)+5 and y=2x; they cross once, at x=3.5.' WHERE id = '00000000-0000-4000-b004-000000000036' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y-3=-2(x-6), the line through the midpoint (6, 3), and read y=-1 at x=8.' WHERE id = '00000000-0000-4000-b004-000000000043' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 17+14. Adding the two equations gives 7x+y directly, with no graph needed.' WHERE id = '00000000-0000-4000-e002-000000000043' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 2*4-1 and 2*3-7: the center is the midpoint of the diagonal PR.' WHERE id = '00000000-0000-4000-b006-000000000050' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the function and click the vertex, (4, -7).' WHERE id = '00000000-0000-4000-e004-000000000002' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (85-6)/14 and read 5.64, then round down to 5.' WHERE id = '00000000-0000-4000-b004-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^2-64 and each option; only (x-8)(x+8) gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=420-15x: each step of 1 to the right drops the line by 15.' WHERE id = '00000000-0000-4000-b004-000000000008' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 3x+2y=18 and click the y-intercept, (0, 9).' WHERE id = '00000000-0000-4000-e002-000000000008' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=4x and x+y=35; they cross at (7, 28).' WHERE id = '00000000-0000-4000-e002-000000000010' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the parabola and click where it meets the y-axis, (0, 23).' WHERE id = '00000000-0000-4000-b005-000000000014' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=5x-2 and the options; only y=5x+9 is parallel and passes through (0, 9).' WHERE id = '00000000-0000-4000-e002-000000000014' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type median([5,5,6,6,6,6,6,8,8,8,10,10,10,10,10]) and read 8.' WHERE id = '00000000-0000-4000-e003-000000000019' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Set x=2 and y=1 as sliders: the original gives 15, and only (4x-7y)(4x+7y) also gives 15.' WHERE id = '00000000-0000-4000-e004-000000000036' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type pi*((8-2)^2+(5+3)^2) and compare it with 100pi.' WHERE id = '20000000-0000-4000-8000-000000000005' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Define f(x)=(x-3)^2-5 and graph y=f(x+2)+4; the vertex is (1, -1).' WHERE id = '00000000-0000-4000-e004-000000000008' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 15*(40/2.5)^2 and read 3840.' WHERE id = '00000000-0000-4000-b006-000000000016' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph both equations with a slider for k; the lines become one at k=3.' WHERE id = '00000000-0000-4000-e002-000000000019' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type pi*((5-2)^2+(3+1)^2) and compare it with 25pi.' WHERE id = '00000000-0000-4000-e001-000000000024' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type f(x)=x^2+4, g(x)=3x-2 and f(g(2)); read 20.' WHERE id = '00000000-0000-4000-b005-000000000033' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Enter the table and graph y=640(0.75)^(x/4); the curve passes through all four points.' WHERE id = '00000000-0000-4000-e003-000000000033' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=18-1.5x: it starts at 18 and falls to 0 at x=12, as a burning candle should.' WHERE id = '00000000-0000-4000-e002-000000000017' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 5-3x>23; the shaded region is x<-6.' WHERE id = '21000000-0000-4000-8000-000000000009' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 500*2^(12/3) and read 8000.' WHERE id = '21000000-0000-4000-8000-000000000019' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the sum and each option; only (6x-10)/((x-3)(x+1)) gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000031' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (15-7)/4 for the slope 2; the perpendicular slope is -1/2.' WHERE id = '00000000-0000-4000-b004-000000000033' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 2400*(77/80) and read 2310.' WHERE id = '00000000-0000-4000-e003-000000000040' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the original and each option; only 2(x-3)^2+5 gives the same parabola, with vertex (3, 5).' WHERE id = '00000000-0000-4000-e004-000000000044' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(x+2)/(x-1)-(2x-1)/(x+1); the x-intercepts are about -0.162 and 6.162. Multiply them to get -1.' WHERE id = '20000000-0000-4000-8000-000000000012' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2x^2-8x+k with a slider for k in steps of 1. At k=8 it touches the axis; at k=9 it clears it.' WHERE id = '00000000-0000-4000-e004-000000000030' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type -4/(2/3) to get the factor -6, then -6*(1/2)+(-6)*7.' WHERE id = '00000000-0000-4000-e002-000000000037' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(2x-7) and y=x+5; they cross at x=2/3 and x=12. Add the two values.' WHERE id = '21000000-0000-4000-8000-000000000041' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 2^2*(1/2) and read 2.' WHERE id = '00000000-0000-4000-b006-000000000045' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 25000/1.25^3 and read 12800.' WHERE id = '00000000-0000-4000-b005-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 25/5 to get A=5, then graph 5x+By=25 with a slider for B; it is perpendicular to 3x-5y=10 at B=3.' WHERE id = '00000000-0000-4000-e002-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the fraction and y=2x-1-1/(x-2); the curves match, so a=-1 and b=-1.' WHERE id = '21000000-0000-4000-8000-000000000050' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=0.4x+0.15*12 and y=0.25(x+12); they cross at x=8.' WHERE id = '21000000-0000-4000-8000-000000000054' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(3x-5)/(x+2) and y=2; they cross at x=9.' WHERE id = '21000000-0000-4000-8000-000000000058' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 180-42-67 and read 71.' WHERE id = '00000000-0000-4000-e001-000000000001' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type median([74,88,91,65,82,102,79]) and read 82.' WHERE id = '00000000-0000-4000-b006-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=sqrt(3x+1) and y=5; they cross at x=8.' WHERE id = '00000000-0000-4000-b005-000000000007' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type pi*3^2*10 and compare it with 90pi.' WHERE id = '00000000-0000-4000-e001-000000000015' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the difference and each option; only 2x^2-9x+9 gives the same curve.' WHERE id = '00000000-0000-4000-e004-000000000035' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2^(x+3) and y=32^(x-1); they cross at x=2.' WHERE id = '21000000-0000-4000-8000-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 3x+2y=22 and x-y=4. They cross at (6, 2), and 6+2=8.' WHERE id = '21000000-0000-4000-8000-000000000020' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph each option; only 320(0.5)^(x/6) passes through (6, 160).' WHERE id = '00000000-0000-4000-b005-000000000023' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y>4x-3; its dashed boundary passes through (0, -3) and (2, 5), with the region above shaded.' WHERE id = '00000000-0000-4000-b004-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 4(x-2)<2x+7; the region is x<7.5, so the greatest integer is 7.' WHERE id = '00000000-0000-4000-e002-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(2x-7) and y=11; they cross at x=-2 and x=9, and the sum is 7.' WHERE id = '00000000-0000-4000-e002-000000000035' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Use x for k: graph y=(x+2)^2-16x. The x-intercepts are symmetric about x=6, so their sum is 12.' WHERE id = '20000000-0000-4000-8000-000000000011' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 18/9 to get 2, the change in the mean. The middle value does not move.' WHERE id = '00000000-0000-4000-b006-000000000018' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 3x+4y<29 and x>2y+1. The region ends at y=2.6; at y=2 the point (6, 2) works.' WHERE id = '00000000-0000-4000-b004-000000000037' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 2x+y=14 and y=mx+8 with a slider for m. The crossing is in the first quadrant only between -8/7 and 0.' WHERE id = '00000000-0000-4000-b004-000000000040' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(2x+7)/(x-3) and y=5; they cross at x=7.33, which is 22/3.' WHERE id = '00000000-0000-4000-b005-000000000044' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^10/x^2 for x>0; only x^8 gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 54/3*5 and read 90.' WHERE id = '00000000-0000-4000-b006-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the line: moving 4 to the right lowers it by 3.' WHERE id = '00000000-0000-4000-e002-000000000004' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 80*1.15 and read 92.' WHERE id = '00000000-0000-4000-e003-000000000010' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2000(1.06)^x: it starts at 2000 and reaches 2120 after one year, a 6% gain.' WHERE id = '00000000-0000-4000-b005-000000000012' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(x-4)^2 and y=49; they cross at -3 and 11. Keep the negative one.' WHERE id = '00000000-0000-4000-b005-000000000016' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph -3x>18; the shaded region is x<-6.' WHERE id = '00000000-0000-4000-e002-000000000018' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=4x-9 and y=15 to get x=6, then double it.' WHERE id = '21000000-0000-4000-8000-000000000021' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type median([14,6,22,9,11,18]) and read 12.5.' WHERE id = '21000000-0000-4000-8000-000000000030' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x/5+3 and y=9; they cross at x=30.' WHERE id = '21000000-0000-4000-8000-000000000031' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph each option; only 400(3)^(x/6) passes through (6, 1200).' WHERE id = '00000000-0000-4000-e004-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=20+18x: each step of 1 to the right raises the line by 18.' WHERE id = '00000000-0000-4000-e002-000000000020' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(3x+4)+(5x-12) and y=128; they cross at x=17.' WHERE id = '00000000-0000-4000-e001-000000000023' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^4-13x^2+36; the positive x-intercepts are 2 and 3.' WHERE id = '00000000-0000-4000-e004-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph x+y=20 and 4x+7y=104, with x for nails; they cross at (12, 8).' WHERE id = '00000000-0000-4000-e002-000000000033' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^2+10x+19 and click the vertex, (-5, -6).' WHERE id = '00000000-0000-4000-b005-000000000034' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph (x-5)^2+(y+2)^2=25; it touches the y-axis, so the radius is 5 and the area is 25pi.' WHERE id = '00000000-0000-4000-b006-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2(x+6) and y=3x-4; they cross at x=16.' WHERE id = '00000000-0000-4000-e002-000000000015' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=3(2x-5) and y=4x+17; they cross at x=16.' WHERE id = '20000000-0000-4000-8000-000000000001' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Enter the table and type y1~ax1^2+bx1+c. Desmos returns a=2, b=0 and c=5, and c is f(0).' WHERE id = '00000000-0000-4000-e004-000000000012' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(x+3)(x-7), which passes through (1, -24), and click the vertex, (2, -25).' WHERE id = '00000000-0000-4000-b005-000000000021' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=a(x-3)+5 and y=6x-13 with a slider for a; the lines become one at a=6.' WHERE id = '00000000-0000-4000-e002-000000000026' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the parabola; the x-intercepts are 0.764 and 5.236. Compare them with 3-sqrt(5) and 3+sqrt(5).' WHERE id = '00000000-0000-4000-b005-000000000029' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 140/(18+22) and read 3.5.' WHERE id = '00000000-0000-4000-b004-000000000034' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 5*14-(10+10+12+13) and read 25.' WHERE id = '00000000-0000-4000-b006-000000000022' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=sqrt(3x+13)-x and y=3; they cross only at x=1, which shows that -4 is extraneous.' WHERE id = '00000000-0000-4000-e004-000000000032' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2(x-3-sqrt(5))(x-3+sqrt(5)) and y=2x^2-12x+8; the curves match, so b+c=-4.' WHERE id = '00000000-0000-4000-e004-000000000034' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Solve 2x+1=5 to get x=2, then type 6*2+11.' WHERE id = '00000000-0000-4000-e002-000000000040' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 10/2 to get a=5, then 18-3*5 for b.' WHERE id = '21000000-0000-4000-8000-000000000042' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=3x^2-kx+12 with a slider for k in steps of 1. It touches the axis at k=12, so the greatest value is 11.' WHERE id = '21000000-0000-4000-8000-000000000043' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 40/120 and compare it with 1/3.' WHERE id = '21000000-0000-4000-8000-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 10pi/15*180/pi and read 120.' WHERE id = '21000000-0000-4000-8000-000000000048' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 52-3.5 and 48+3. The intervals 48.5 to 55.5 and 45 to 51 overlap.' WHERE id = '00000000-0000-4000-e003-000000000049' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the expression for x>4; it is the horizontal line y=2.' WHERE id = '00000000-0000-4000-e004-000000000049' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=12x+15: it starts at the 15-dollar fee and rises 12 each month.' WHERE id = '00000000-0000-4000-e002-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Set m=1 and n=2 as sliders: the original gives 256, and only 16m^12n^4 also gives 256.' WHERE id = '00000000-0000-4000-b005-000000000008' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (180-36)/2 and read 72.' WHERE id = '00000000-0000-4000-e001-000000000010' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the product and each option; only 6x^2-7x-20 gives the same curve.' WHERE id = '00000000-0000-4000-e004-000000000038' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the original and each option; only (4x+2)(x-3) gives the same curve.' WHERE id = '21000000-0000-4000-8000-000000000039' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the parabola; the x-intercepts are 0.5 and 5, and the sum is 5.5.' WHERE id = '00000000-0000-4000-b005-000000000018' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: In degree mode type 10*sin(60) and compare 8.66 with 5sqrt(3).' WHERE id = '00000000-0000-4000-e001-000000000021' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x^3-4x^2+kx+6 with a slider for k; the curve passes through (3, 0) at k=1.' WHERE id = '00000000-0000-4000-b005-000000000024' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(3x-6) and y=12; they cross at x=-2 and x=6. Multiply to get -12.' WHERE id = '00000000-0000-4000-b004-000000000025' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Enter the two points in a table and type y1~mx1+b. Then type -3*7+7 and read -14.' WHERE id = '00000000-0000-4000-b004-000000000026' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Desmos does not help here. Random assignment supports cause; volunteers limit who the result applies to.' WHERE id = '00000000-0000-4000-e003-000000000047' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Define f(x)=2(x+3)^2-10 and graph y=f(x-5)+6; the vertex is at x=2.' WHERE id = '00000000-0000-4000-e004-000000000017' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=x/(x-3)+6/(x+3)-18/(x^2-9); the only x-intercept is -12, and there is a hole at x=3.' WHERE id = '00000000-0000-4000-e004-000000000033' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(a/2)x+b and y=7x-15 with sliders. At a=14 the lines are parallel, and they never meet unless b=-15.' WHERE id = '00000000-0000-4000-b004-000000000039' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (12-8)*9/5 and read 7.2.' WHERE id = '00000000-0000-4000-b004-000000000045' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y>x+6, y<4x-2 and the line y=3x-4; the line is inside the region only for x>5.' WHERE id = '00000000-0000-4000-e002-000000000047' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Enter the points in a table and type y1~mx1+b. Desmos returns b=1.' WHERE id = '00000000-0000-4000-b004-000000000003' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=54+2x+10 and y=180; they cross at x=58.' WHERE id = '00000000-0000-4000-e001-000000000005' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 15*3600/1000 and read 54.' WHERE id = '00000000-0000-4000-b006-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph 5x+3<=28; the shaded region is x<=5.' WHERE id = '00000000-0000-4000-e002-000000000006' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the product and each option; only 2x^2+7x-15 gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000011' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the fraction and each option; only 3x^2-2x gives the same curve.' WHERE id = '00000000-0000-4000-b005-000000000013' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (17-5)/(4-1) and read 4.' WHERE id = '00000000-0000-4000-e002-000000000013' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=6.5x+52: each step of 1 to the right raises the predicted score by 6.5.' WHERE id = '00000000-0000-4000-e003-000000000027' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=15x+45: it starts at 45 and rises 15 each week.' WHERE id = '21000000-0000-4000-8000-000000000036' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (56+40)/150 and compare 0.64 with 16/25.' WHERE id = '00000000-0000-4000-e003-000000000037' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=2(x-2)^2-8, which passes through (5, 10), and read the y-intercept, (0, 0).' WHERE id = '00000000-0000-4000-e004-000000000011' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=sqrt(2x+7) and y=x+2; they cross only at x=1, which shows that -3 is extraneous.' WHERE id = '00000000-0000-4000-b005-000000000022' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the parabola: its axis of symmetry is x=-2, so the solutions add to -4.' WHERE id = '00000000-0000-4000-e004-000000000024' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph x+y=300 and 55x+35y=13700; they cross at (160, 140), and the difference is 20.' WHERE id = '00000000-0000-4000-b004-000000000027' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(4/3)*pi*x^3 and y=36pi to get r=3, then type 4*pi*3^2.' WHERE id = '00000000-0000-4000-e001-000000000028' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=5x-3(x+c) and y=2x-15 with a slider for c. The lines are parallel except at c=5, where they are the same.' WHERE id = '00000000-0000-4000-b004-000000000031' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: No graph is needed: list the factor pairs of 16, which are 1 and 16, 2 and 8, 4 and 4, each with both signs.' WHERE id = '00000000-0000-4000-b005-000000000039' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the parabola and click the positive x-intercept, 7.' WHERE id = '00000000-0000-4000-e004-000000000018' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the function and click the vertex, (5, -4).' WHERE id = '20000000-0000-4000-8000-000000000002' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 120*0.75*1.08 and read 97.2.' WHERE id = '21000000-0000-4000-8000-000000000005' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the function and click the y-intercept, (0, -2).' WHERE id = '00000000-0000-4000-e004-000000000010' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 24pi*75/360 and compare it with 5pi.' WHERE id = '00000000-0000-4000-e001-000000000016' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 32/70 and compare it with 16/35.' WHERE id = '00000000-0000-4000-e003-000000000038' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the polynomial; the x-intercepts are -3, -2 and 2, which match (x-2)(x+2)(x+3).' WHERE id = '00000000-0000-4000-e004-000000000042' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Define f(x)=(x-3)(x+5) and graph y=f(x-4); the x-intercepts are -1 and 7.' WHERE id = '00000000-0000-4000-e004-000000000014' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=(1+x/100)(1+(x+10)/100) and y=1.56 with a y-window from 1 to 2; for x>0 they cross at x=20.' WHERE id = '20000000-0000-4000-8000-000000000015' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph both sides with a slider for k; the lines are parallel at k=6.' WHERE id = '00000000-0000-4000-e002-000000000038' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Set x=2 and y=3 as sliders: the original gives 4, and only 3x^2/y also gives 4.' WHERE id = '00000000-0000-4000-b005-000000000042' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=abs(3x-5) and y=11; they cross at -2 and 16/3. The integers strictly between are -1 to 5.' WHERE id = '00000000-0000-4000-e002-000000000042' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=-x^2+6x+3 (k=3 comes from the point) and subtract the x-intercepts: 6.93, which is 4sqrt(3).' WHERE id = '00000000-0000-4000-b005-000000000043' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type (460-352)/24 to get 4.5 liters per minute, then (460-172)/4.5 to get 64 minutes.' WHERE id = '00000000-0000-4000-e002-000000000045' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph y=4x+5, the line through (2, 13) with y-intercept 5, and read y=25 at x=5.' WHERE id = '00000000-0000-4000-b004-000000000046' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Graph the equation; the circle runs from x=-2 to x=10, so the radius is 6.' WHERE id = '21000000-0000-4000-8000-000000000047' AND explanation NOT LIKE '%Desmos: %';
UPDATE public.questions SET explanation = explanation || '

Desmos: Type 18*5/6 and read 15.' WHERE id = '21000000-0000-4000-8000-000000000057' AND explanation NOT LIKE '%Desmos: %';
-- Practice would give away the answers of the grid-in copies.
UPDATE public.questions SET mock_only = true WHERE id IN ('00000000-0000-4000-b004-000000000001', '00000000-0000-4000-b004-000000000005', '00000000-0000-4000-b004-000000000012', '00000000-0000-4000-b004-000000000013', '00000000-0000-4000-b004-000000000014', '00000000-0000-4000-b004-000000000015', '00000000-0000-4000-b004-000000000017', '00000000-0000-4000-b004-000000000018', '00000000-0000-4000-b004-000000000019', '00000000-0000-4000-b004-000000000022', '00000000-0000-4000-b004-000000000023', '00000000-0000-4000-b004-000000000024', '00000000-0000-4000-b004-000000000030', '00000000-0000-4000-b004-000000000038', '00000000-0000-4000-b004-000000000041', '00000000-0000-4000-b005-000000000009', '00000000-0000-4000-b005-000000000010', '00000000-0000-4000-b005-000000000015', '00000000-0000-4000-b005-000000000019', '00000000-0000-4000-b005-000000000020', '00000000-0000-4000-b005-000000000026', '00000000-0000-4000-b005-000000000028', '00000000-0000-4000-b005-000000000030', '00000000-0000-4000-b005-000000000035', '00000000-0000-4000-b005-000000000036', '00000000-0000-4000-b005-000000000037', '00000000-0000-4000-b005-000000000038', '00000000-0000-4000-b005-000000000040', '00000000-0000-4000-b005-000000000045', '00000000-0000-4000-b005-000000000047', '00000000-0000-4000-b005-000000000048', '00000000-0000-4000-b006-000000000001', '00000000-0000-4000-b006-000000000005', '00000000-0000-4000-b006-000000000008', '00000000-0000-4000-b006-000000000015', '00000000-0000-4000-b006-000000000026', '00000000-0000-4000-b006-000000000036', '00000000-0000-4000-b006-000000000038', '00000000-0000-4000-b006-000000000042', '00000000-0000-4000-b006-000000000043', '00000000-0000-4000-b006-000000000047', '00000000-0000-4000-e001-000000000002', '00000000-0000-4000-e001-000000000006', '00000000-0000-4000-e001-000000000008', '00000000-0000-4000-e001-000000000026', '00000000-0000-4000-e001-000000000030', '00000000-0000-4000-e001-000000000041', '00000000-0000-4000-e001-000000000042', '00000000-0000-4000-e001-000000000043', '00000000-0000-4000-e002-000000000022', '00000000-0000-4000-e002-000000000028', '00000000-0000-4000-e002-000000000036', '00000000-0000-4000-e002-000000000039', '00000000-0000-4000-e003-000000000004', '00000000-0000-4000-e003-000000000006', '00000000-0000-4000-e003-000000000007', '00000000-0000-4000-e004-000000000015', '00000000-0000-4000-e004-000000000026', '20000000-0000-4000-8000-000000000007', '21000000-0000-4000-8000-000000000015', '21000000-0000-4000-8000-000000000016', '21000000-0000-4000-8000-000000000026', '21000000-0000-4000-8000-000000000045', '21000000-0000-4000-8000-000000000060');
INSERT INTO public.questions (id, section, domain, skill, difficulty, passage, question_text, options_json, correct_option, explanation, is_math, canonical_skill_rank, question_format, accepted_answers, mock_only) VALUES
('f5000000-0000-4000-b005-000000000010', 'math', 'Advanced Math', 'Factoring', 'easy', NULL, 'What is the positive solution to $x^2 - 5x - 24 = 0$?', '{}'::jsonb, NULL, 'Factor: $x^2 - 5x - 24 = (x - 8)(x + 3) = 0$, so $x = 8$ or $x = -3$. The question asks for the positive solution, $8$. A sign slip in the factors gives $3$ instead.

Desmos: Graph y=x^2-5x-24 and click the x-intercepts, -3 and 8. Enter the positive one.', true, 1, 'spr', ARRAY['8']::text[], true),
('f5000000-0000-4000-b004-000000000013', 'math', 'Algebra', 'Linear Equations', 'easy', NULL, 'If $2(x + 4) = 18$, what is the value of $x + 4$?', '{}'::jsonb, NULL, 'Divide both sides of $2(x + 4) = 18$ by $2$: $x + 4 = 9$. The question asks for $x + 4$, not for $x$, which is $5$.

Desmos: Graph y=2(x+4) and y=18. They cross at x=5, so x+4=9. Dividing by 2 is faster.', true, 1, 'spr', ARRAY['9']::text[], true),
('f5000000-0000-4000-b005-000000000019', 'math', 'Advanced Math', 'Exponential Equations', 'medium', NULL, 'If $9^{x - 1} = 27^{2x - 4}$, what is the value of $x$?', '{}'::jsonb, NULL, 'Write both sides with base $3$: $3^{2(x - 1)} = 3^{3(2x - 4)}$. Then $2x - 2 = 6x - 12$, so $4x = 10$ and $x = \frac{5}{2}$. You may enter 5/2 or 2.5.

Desmos: Graph y=9^(x-1) and y=27^(2x-4); the curves cross at x=2.5.', true, 2, 'spr', ARRAY['5/2']::text[], true),
('f5000000-0000-4000-e002-000000000022', 'math', 'Algebra', 'Linear equations in one variable', 'medium', NULL, 'If $\frac{3x - 2}{4} = \frac{2x + 5}{3}$, what is the value of $x$?', '{}'::jsonb, NULL, 'Cross-multiply: $3(3x - 2) = 4(2x + 5)$, so $9x - 6 = 8x + 20$ and $x = 26$. Check: $\frac{76}{4} = 19$ and $\frac{57}{3} = 19$.

Desmos: Graph y=(3x-2)/4 and y=(2x+5)/3; the lines cross at x=26. Zoom out to see it.', true, 2, 'spr', ARRAY['26']::text[], true),
('f5000000-0000-4000-b006-000000000042', 'math', 'Geometry and Trigonometry', 'Completing Square Circles', 'hard', NULL, 'A circle in the $xy$-plane is defined by $x^2 + y^2 + 10x - 6y + k = 0$. If the circle has radius $4$, what is the value of $k$?', '{}'::jsonb, NULL, 'Complete the squares: $(x + 5)^2 + (y - 3)^2 = 25 + 9 - k = 34 - k$. The radius is $4$, so $34 - k = 16$ and $k = 18$. Using $4$ instead of $4^2$ would give $30$.

Desmos: Graph x^2+y^2+10x-6y+k=0 with a slider for k. At k=18 the circle runs from x=-9 to x=-1, so its radius is 4.', true, 3, 'spr', ARRAY['18']::text[], true),
('f5000000-0000-4000-8000-000000000060', 'math', 'Problem-Solving and Data Analysis', 'Average Speed', 'hard', NULL, 'A driver travels $120$ miles from City A to City B at an average speed of $40$ miles per hour and returns along the same route at $60$ miles per hour. What is the driver''s average speed, in miles per hour, for the entire round trip?', '{}'::jsonb, NULL, 'Average speed is total distance divided by total time. The trip out takes $\frac{120}{40} = 3$ hours and the return takes $\frac{120}{60} = 2$ hours, so the average is $\frac{240}{5} = 48$. The mean of the two speeds, $50$, ignores that more time is spent at the slower speed.

Desmos: Type 240/(120/40+120/60) and read 48.', true, 3, 'spr', ARRAY['48']::text[], true),
('f5000000-0000-4000-b004-000000000005', 'math', 'Algebra', 'Systems of Equations', 'easy', NULL, 'In the system of equations $\begin{cases} x + y = 19 \\ x - y = 5 \end{cases}$, what is the value of $y$?', '{}'::jsonb, NULL, 'Subtract the second equation from the first: $2y = 14$, so $y = 7$. Then $x = 12$, and $12 - 7 = 5$ checks.

Desmos: Graph x+y=19 and x-y=5; they cross at (12, 7).', true, 1, 'spr', ARRAY['7']::text[], true),
('f5000000-0000-4000-8000-000000000026', 'math', 'Problem-Solving and Data Analysis', 'Ratios', 'easy', NULL, 'A printer prints $45$ pages in $3$ minutes. At this constant rate, how many pages will it print in $10$ minutes?', '{}'::jsonb, NULL, 'The rate is $\frac{45}{3} = 15$ pages per minute, so in $10$ minutes it prints $15 \cdot 10 = 150$ pages.

Desmos: Type 45/3*10 and read 150.', true, 1, 'spr', ARRAY['150']::text[], true),
('f5000000-0000-4000-b004-000000000019', 'math', 'Algebra', 'Perpendicular Lines', 'medium', NULL, 'Line $p$ passes through $(-2, 5)$ and $(4, 1)$. Line $q$ is perpendicular to line $p$ and passes through $(2, 7)$. What is the $y$-intercept of line $q$?', '{}'::jsonb, NULL, 'The slope of line $p$ is $\frac{1 - 5}{4 - (-2)} = -\frac{2}{3}$, so the slope of line $q$ is $\frac{3}{2}$. Through $(2, 7)$: $7 = \frac{3}{2}(2) + b$, so $b = 4$.

Desmos: Type (1-5)/(4+2) for the slope of p, then graph y-7=1.5(x-2). The y-intercept is 4.', true, 2, 'spr', ARRAY['4']::text[], true),
('f5000000-0000-4000-b006-000000000036', 'math', 'Geometry and Trigonometry', 'Complementary Angles', 'medium', NULL, 'In right triangle $XYZ$, $\angle Z = 90^\circ$. If $\sin X = 0.62$, what is the value of $\cos Y$?', '{}'::jsonb, NULL, 'In a right triangle, angles $X$ and $Y$ are complementary, so $\sin X = \cos Y$. Therefore $\cos Y = 0.62$.

Desmos: In degree mode type cos(90-arcsin(0.62)) and read 0.62.', true, 2, 'spr', ARRAY['0.62']::text[], true),
('f5000000-0000-4000-b005-000000000040', 'math', 'Advanced Math', 'Rational Equations', 'hard', NULL, 'What is the sum of all real solutions to $\frac{x}{x - 3} + \frac{2}{x + 1} = \frac{12}{x^2 - 2x - 3}$?', '{}'::jsonb, NULL, 'Multiply by $(x - 3)(x + 1)$: $x(x + 1) + 2(x - 3) = 12$, so $x^2 + 3x - 18 = 0$ and $(x + 6)(x - 3) = 0$. The value $x = 3$ makes a denominator zero, so it is rejected. The only solution is $-6$, which is therefore the sum.

Desmos: Graph y=x/(x-3)+2/(x+1)-12/(x^2-2x-3). The only x-intercept is -6; at x=3 there is a hole.', true, 3, 'spr', ARRAY['-6']::text[], true),
('f5000000-0000-4000-e001-000000000008', 'math', 'Geometry and Trigonometry', 'Right triangles and trigonometry', 'easy', NULL, 'In right triangle $PQR$, $\angle Q = 90^\circ$, $PQ = 5$, and $QR = 12$. What is $\sin R$?', '{}'::jsonb, NULL, 'The hypotenuse is $PR = \sqrt{5^2 + 12^2} = 13$. The side opposite angle $R$ is $PQ = 5$, so $\sin R = \frac{5}{13}$.

Desmos: Type 5/sqrt(5^2+12^2) and compare it with 5/13.', true, 1, 'spr', ARRAY['5/13']::text[], true),
('f5000000-0000-4000-e003-000000000006', 'math', 'Problem-Solving and Data Analysis', 'Ratios, rates, proportional relationships, and units', 'medium', NULL, 'A rectangular wall mural has an area of $18$ square yards. What is the area of the mural in square feet? ($1$ yard $= 3$ feet)', '{}'::jsonb, NULL, 'One square yard is $3^2 = 9$ square feet, so the area is $18 \cdot 9 = 162$ square feet. Multiplying by $3$ converts length, not area.

Desmos: Type 18*3^2 and read 162.', true, 2, 'spr', ARRAY['162']::text[], true),
('f5000000-0000-4000-e002-000000000036', 'math', 'Algebra', 'Linear inequalities', 'medium', NULL, 'An elevator carries a $170$-pound operator and identical crates weighing $65$ pounds each. If its maximum safe load is $1{,}200$ pounds, what is the maximum number of whole crates it can carry safely?', '{}'::jsonb, NULL, 'The crates may weigh at most $1200 - 170 = 1030$ pounds. Since $\frac{1030}{65} \approx 15.8$ and only whole crates count, the maximum is $15$. Sixteen crates would weigh $1040$ pounds.

Desmos: Type (1200-170)/65 and read 15.8, then round down to 15.', true, 2, 'spr', ARRAY['15']::text[], true),
('f5000000-0000-4000-b004-000000000038', 'math', 'Algebra', 'Linear Functions', 'hard', NULL, 'The linear function $f$ satisfies $f(a + 3) - f(a) = 18$ for all real numbers $a$, and $f(1) = 4$. If $f(k) = 40$, what is the value of $k$?', '{}'::jsonb, NULL, 'An increase of $3$ in the input raises $f$ by $18$, so the slope is $6$. From $f(1) = 4$, $4 + 6(k - 1) = 40$, so $k - 1 = 6$ and $k = 7$.

Desmos: Type 18/3 for the slope 6, then graph y=4+6(x-1) and y=40. They cross at x=7.', true, 3, 'spr', ARRAY['7']::text[], true),
('f5000000-0000-4000-b005-000000000038', 'math', 'Advanced Math', 'Exponential Models', 'hard', NULL, 'A substance decays according to $A(t) = A_0(0.8)^{t/4}$. After how many units of time $t$ will the remaining amount equal $0.512 A_0$?', '{}'::jsonb, NULL, 'Since $0.512 = 0.8^3$, the exponent $\frac{t}{4}$ must equal $3$, so $t = 12$.

Desmos: Graph y=0.8^(x/4) and y=0.512; they cross at x=12.', true, 3, 'spr', ARRAY['12']::text[], true),
('f5000000-0000-4000-b006-000000000005', 'math', 'Problem-Solving and Data Analysis', 'Probability', 'easy', NULL, 'A jar contains $6$ mint candies, $10$ lemon candies, and $4$ cherry candies. If one candy is picked at random, what is the probability that it is lemon?', '{}'::jsonb, NULL, 'There are $6 + 10 + 4 = 20$ candies and $10$ are lemon, so the probability is $\frac{10}{20} = \frac{1}{2}$. You may enter 1/2 or .5.

Desmos: Type 10/(6+10+4) and read 0.5.', true, 1, 'spr', ARRAY['1/2']::text[], true),
('f5000000-0000-4000-b004-000000000015', 'math', 'Algebra', 'Word Problems', 'easy', NULL, 'An electrician charges $\$60$ for a house call plus $\$45$ per hour of labor. If a customer''s total bill before tax is $\$240$, how many hours of labor were billed?', '{}'::jsonb, NULL, 'The hourly part of the bill is $240 - 60 = 180$ dollars, and $\frac{180}{45} = 4$ hours.

Desmos: Graph y=60+45x and y=240; the lines cross at x=4.', true, 1, 'spr', ARRAY['4']::text[], true),
('f5000000-0000-4000-b004-000000000024', 'math', 'Algebra', 'Systems of Equations', 'medium', NULL, 'If $\frac{1}{2}x + \frac{1}{3}y = 7$ and $x - y = 4$, what is the value of $x$?', '{}'::jsonb, NULL, 'From $x - y = 4$, $y = x - 4$. Multiply the first equation by $6$: $3x + 2y = 42$. Then $3x + 2(x - 4) = 42$, so $5x = 50$ and $x = 10$.

Desmos: Graph x/2+y/3=7 and x-y=4; they cross at (10, 6).', true, 2, 'spr', ARRAY['10']::text[], true),
('f5000000-0000-4000-e001-000000000026', 'math', 'Geometry and Trigonometry', 'Right triangles and trigonometry', 'medium', NULL, 'In right triangle $LMN$, $\angle M = 90^\circ$ and $\tan L = \frac{4}{3}$. What is $\cos L$?', '{}'::jsonb, NULL, 'With $\tan L = \frac{4}{3}$, take the opposite side as $4$ and the adjacent side as $3$. The hypotenuse is $5$, so $\cos L = \frac{3}{5}$. You may enter 3/5 or .6.

Desmos: In degree mode type cos(arctan(4/3)) and read 0.6.', true, 2, 'spr', ARRAY['3/5']::text[], true),
('f5000000-0000-4000-e004-000000000015', 'math', 'Advanced Math', 'Nonlinear functions', 'hard', NULL, 'The quadratic function $f$ is defined by $f(x) = x^2 - 8x + k$, where $k$ is a constant. If the minimum value of $f(x)$ is $5$, what is the value of $f(7)$?', '{}'::jsonb, NULL, 'Complete the square: $f(x) = (x - 4)^2 + k - 16$. The minimum is $k - 16 = 5$, so $f(7) = (7 - 4)^2 + 5 = 14$.

Desmos: Graph y=x^2-8x+k with a slider for k. The minimum is 5 at k=21; then type 7^2-8*7+21.', true, 3, 'spr', ARRAY['14']::text[], true),
('f5000000-0000-4000-b005-000000000036', 'math', 'Advanced Math', 'Sum & Product of Roots', 'hard', NULL, 'Let $r$ and $s$ be the two distinct real solutions to $2x^2 - 10x + 7 = 0$. What is the value of $r^2 + s^2$?', '{}'::jsonb, NULL, 'The sum of the solutions is $r + s = \frac{10}{2} = 5$ and the product is $rs = \frac{7}{2}$. Then $r^2 + s^2 = (r + s)^2 - 2rs = 25 - 7 = 18$.

Desmos: Type (10/2)^2-2*(7/2) and read 18.', true, 3, 'spr', ARRAY['18']::text[], true),
('f5000000-0000-4000-b004-000000000001', 'math', 'Algebra', 'Linear Equations', 'easy', NULL, 'If $7x - 12 = 23$, what is the value of $3x + 2$?', '{}'::jsonb, NULL, 'Add $12$ and divide by $7$: $7x = 35$, so $x = 5$. Then $3x + 2 = 17$.

Desmos: Graph y=7x-12 and y=23 to get x=5, then type 3*5+2.', true, 1, 'spr', ARRAY['17']::text[], true),
('f5000000-0000-4000-e001-000000000002', 'math', 'Geometry and Trigonometry', 'Area and volume', 'easy', NULL, 'A rectangular garden has a length of $18$ meters and a width of $7$ meters. What is the perimeter of the garden, in meters?', '{}'::jsonb, NULL, 'The perimeter is $2(18 + 7) = 50$ meters. The product $126$ would be the area.

Desmos: Type 2(18+7) and read 50.', true, 1, 'spr', ARRAY['50']::text[], true),
('f5000000-0000-4000-8000-000000000015', 'math', 'Problem-Solving and Data Analysis', 'Probability', 'medium', NULL, 'A bag contains $5$ red marbles, $7$ blue marbles, and $8$ green marbles. If one marble is chosen at random, what is the probability that it is NOT green?', '{}'::jsonb, NULL, 'There are $20$ marbles, and $5 + 7 = 12$ of them are not green. The probability is $\frac{12}{20} = \frac{3}{5}$. You may enter 3/5 or .6.

Desmos: Type (5+7)/(5+7+8) and read 0.6.', true, 2, 'spr', ARRAY['3/5']::text[], true),
('f5000000-0000-4000-b005-000000000030', 'math', 'Advanced Math', 'Polynomial Operations', 'medium', NULL, 'If $(x + a)(2x - 5) = 2x^2 + bx - 15$ for all real values of $x$, where $a$ and $b$ are constants, what is the value of $b$?', '{}'::jsonb, NULL, 'Expand the left side: $2x^2 + (2a - 5)x - 5a$. Matching constants gives $-5a = -15$, so $a = 3$. Then $b = 2(3) - 5 = 1$.

Desmos: Type 15/5 to get a=3, then 2*3-5 for b.', true, 2, 'spr', ARRAY['1']::text[], true),
('f5000000-0000-4000-b005-000000000045', 'math', 'Advanced Math', 'Completing the Square', 'hard', NULL, 'If $x^2 + y^2 - 6x + 8y + 25 = 0$ for real numbers $x$ and $y$, what is the value of $x + y$?', '{}'::jsonb, NULL, 'Complete the squares: $(x - 3)^2 + (y + 4)^2 = 9 + 16 - 25 = 0$. A sum of two squares is zero only when both are zero, so $x = 3$ and $y = -4$, and $x + y = -1$.

Desmos: Graph the equation; it is the single point (3, -4). Then type 3+(-4).', true, 3, 'spr', ARRAY['-1']::text[], true),
('f5000000-0000-4000-e003-000000000004', 'math', 'Problem-Solving and Data Analysis', 'Ratios, rates, proportional relationships, and units', 'easy', NULL, 'A liquid solution has a density of $1.25$ grams per milliliter. What is the mass, in grams, of $240$ milliliters of this solution?', '{}'::jsonb, NULL, 'Mass equals density times volume: $1.25 \cdot 240 = 300$ grams.

Desmos: Type 1.25*240 and read 300.', true, 1, 'spr', ARRAY['300']::text[], true),
('f5000000-0000-4000-b004-000000000022', 'math', 'Algebra', 'Interpreting Linear Models', 'medium', NULL, 'A landscaper models the cost $C$, in dollars, of planting $s$ shrubs and $t$ trees with $25s + 80t = 1{,}200$. If the landscaper spends the entire $\$1{,}200$ budget and buys $5$ fewer trees, how many more shrubs can be bought?', '{}'::jsonb, NULL, 'Five fewer trees free $5 \cdot 80 = 400$ dollars. Each shrub costs $25$ dollars, so $\frac{400}{25} = 16$ more shrubs can be bought.

Desmos: Type 5*80/25 and read 16.', true, 2, 'spr', ARRAY['16']::text[], true),
('f5000000-0000-4000-e001-000000000030', 'math', 'Geometry and Trigonometry', 'Lines, angles, and triangles', 'medium', NULL, 'What is the length of the line segment in the $xy$-plane connecting $(-4, 7)$ and $(8, 2)$?', '{}'::jsonb, NULL, 'The horizontal change is $12$ and the vertical change is $-5$, so the length is $\sqrt{12^2 + 5^2} = \sqrt{169} = 13$.

Desmos: Type distance((-4,7),(8,2)) and read 13.', true, 2, 'spr', ARRAY['13']::text[], true),
('f5000000-0000-4000-e001-000000000042', 'math', 'Geometry and Trigonometry', 'Right triangles and trigonometry', 'hard', NULL, 'In $\triangle ABC$, $\angle C = 90^\circ$ and $\sin A = \frac{5}{13}$. If the perimeter of $\triangle ABC$ is $90$, what is the length of side $AC$?', '{}'::jsonb, NULL, 'Since $\sin A = \frac{5}{13}$, the sides are $5k$, $12k$ and $13k$, with $AC = 12k$ next to angle $A$. The perimeter is $30k = 90$, so $k = 3$ and $AC = 36$.

Desmos: Type 90/(5+12+13) to get the scale 3, then 12*3.', true, 3, 'spr', ARRAY['36']::text[], true),
('f5000000-0000-4000-b005-000000000048', 'math', 'Advanced Math', 'Radical Equations', 'hard', NULL, 'If $\sqrt{x + 11} - \sqrt{x - 4} = 3$, what is the value of $x$?', '{}'::jsonb, NULL, 'Write $\sqrt{x + 11} = 3 + \sqrt{x - 4}$ and square: $x + 11 = 9 + 6\sqrt{x - 4} + x - 4$. Then $6\sqrt{x - 4} = 6$, so $x - 4 = 1$ and $x = 5$. Check: $4 - 1 = 3$.

Desmos: Graph y=sqrt(x+11)-sqrt(x-4) and y=3; they cross at x=5.', true, 3, 'spr', ARRAY['5']::text[], true),
('f5000000-0000-4000-b006-000000000008', 'math', 'Problem-Solving and Data Analysis', 'Two-Way Tables', 'easy', NULL, 'Among $120$ club members, $70$ play chess and $50$ do not. Of the chess players, $28$ also play Go. If a chess player is selected at random, what is the probability that this student also plays Go?', '{}'::jsonb, NULL, 'The group is the $70$ chess players, and $28$ of them play Go: $\frac{28}{70} = \frac{2}{5}$. Dividing by all $120$ members answers a different question. You may enter 2/5 or .4.

Desmos: Type 28/70 and read 0.4.', true, 1, 'spr', ARRAY['2/5']::text[], true),
('f5000000-0000-4000-b004-000000000014', 'math', 'Algebra', 'Linear Functions', 'easy', NULL, 'For a linear function $g$, $g(0) = 6$ and $g(4) = 18$. What is the value of $g(2)$?', '{}'::jsonb, NULL, 'The slope is $\frac{18 - 6}{4 - 0} = 3$, so $g(x) = 3x + 6$ and $g(2) = 12$.

Desmos: Type (6+18)/2 and read 12, because x=2 is halfway between 0 and 4.', true, 1, 'spr', ARRAY['12']::text[], true),
('f5000000-0000-4000-b005-000000000020', 'math', 'Advanced Math', 'Rational Equations', 'medium', NULL, 'If $\frac{5}{x - 2} = \frac{3}{x + 4}$, what is the value of $x$?', '{}'::jsonb, NULL, 'Cross-multiply: $5(x + 4) = 3(x - 2)$, so $5x + 20 = 3x - 6$, $2x = -26$ and $x = -13$. Neither denominator is zero there.

Desmos: Graph y=5/(x-2) and y=3/(x+4); they cross at x=-13. Zoom out to see it.', true, 2, 'spr', ARRAY['-13']::text[], true),
('f5000000-0000-4000-e004-000000000026', 'math', 'Advanced Math', 'Nonlinear equations', 'medium', NULL, 'In the $xy$-plane, the graphs of $y = x^2 - 3x + 7$ and $y = x + 3$ intersect at one point $(x, y)$. What is the value of $y$?', '{}'::jsonb, NULL, 'Set the expressions equal: $x^2 - 3x + 7 = x + 3$, so $x^2 - 4x + 4 = 0$ and $(x - 2)^2 = 0$. Then $x = 2$ and $y = 2 + 3 = 5$. The question asks for $y$, not $x$.

Desmos: Graph both equations; they touch at (2, 5).', true, 2, 'spr', ARRAY['5']::text[], true),
('f5000000-0000-4000-b004-000000000041', 'math', 'Algebra', 'Word Problems', 'hard', NULL, 'A freight train leaves Station X at $8\text{:00 AM}$ traveling east at $50\text{ km/h}$. At $9\text{:30 AM}$, an express train leaves Station X along a parallel track traveling east at $80\text{ km/h}$. How many kilometers east of Station X will the express train overtake the freight train?', '{}'::jsonb, NULL, 'At 9:30 the freight train is $50 \cdot 1.5 = 75$ kilometers ahead. The express gains $80 - 50 = 30$ kilometers each hour, so it needs $\frac{75}{30} = 2.5$ hours and travels $80 \cdot 2.5 = 200$ kilometers.

Desmos: Graph y=50(x+1.5) and y=80x; they cross at (2.5, 200).', true, 3, 'spr', ARRAY['200']::text[], true),
('f5000000-0000-4000-b006-000000000047', 'math', 'Geometry and Trigonometry', 'Triangles & Trigonometry', 'hard', NULL, 'In triangle $PQR$, $PQ = PR = 13$ and $QR = 10$. What is the value of $\tan Q$?', '{}'::jsonb, NULL, 'The altitude from $P$ cuts $QR$ into two segments of length $5$. Its length is $\sqrt{13^2 - 5^2} = 12$, so $\tan Q = \frac{12}{5}$. You may enter 12/5 or 2.4.

Desmos: Type sqrt(13^2-5^2)/5 and read 2.4.', true, 3, 'spr', ARRAY['12/5']::text[], true),
('f5000000-0000-4000-e001-000000000006', 'math', 'Geometry and Trigonometry', 'Area and volume', 'easy', NULL, 'A right rectangular prism has dimensions $4\text{ cm}$, $5\text{ cm}$, and $11\text{ cm}$. What is its volume, in cubic centimeters?', '{}'::jsonb, NULL, 'The volume is $4 \cdot 5 \cdot 11 = 220$ cubic centimeters.

Desmos: Type 4*5*11 and read 220.', true, 1, 'spr', ARRAY['220']::text[], true),
('f5000000-0000-4000-b004-000000000012', 'math', 'Algebra', 'Systems of Equations', 'easy', NULL, 'A bakery sells muffins for $\$3$ each and croissants for $\$4$ each. Yesterday, the bakery sold $25$ pastries total for $\$87$. How many croissants were sold?', '{}'::jsonb, NULL, 'If all $25$ pastries were muffins, sales would be $75$ dollars. The extra $87 - 75 = 12$ dollars come from croissants, which cost $1$ dollar more each, so $12$ croissants were sold.

Desmos: Graph x+y=25 and 3x+4y=87; they cross at (13, 12), where y is the number of croissants.', true, 1, 'spr', ARRAY['12']::text[], true),
('f5000000-0000-4000-b005-000000000026', 'math', 'Advanced Math', 'Systems (Linear-Quadratic)', 'medium', NULL, 'In the $xy$-plane, the line $y = 2x + 3$ and the parabola $y = x^2 - 5x + 13$ intersect at two points $(x_1, y_1)$ and $(x_2, y_2)$. What is the sum $x_1 + x_2$?', '{}'::jsonb, NULL, 'Set the expressions equal: $x^2 - 5x + 13 = 2x + 3$, so $x^2 - 7x + 10 = 0$. The sum of the solutions is $7$; they are $2$ and $5$.

Desmos: Graph both equations; they cross at x=2 and x=5, and the sum is 7.', true, 2, 'spr', ARRAY['7']::text[], true),
('f5000000-0000-4000-b005-000000000028', 'math', 'Advanced Math', 'Difference of Squares', 'medium', NULL, 'If $x + y = 12$ and $x^2 - y^2 = 48$, what is the value of $x - y$?', '{}'::jsonb, NULL, 'Factor: $x^2 - y^2 = (x + y)(x - y)$, so $48 = 12(x - y)$ and $x - y = 4$.

Desmos: Type 48/12 and read 4.', true, 2, 'spr', ARRAY['4']::text[], true),
('f5000000-0000-4000-8000-000000000045', 'math', 'Problem-Solving and Data Analysis', 'Weighted Mean', 'hard', NULL, 'Class A has $18$ students with a mean test score of $82$. Class B has $12$ students. If the combined mean score of all $30$ students is $86$, what is the mean score of Class B?', '{}'::jsonb, NULL, 'All $30$ students score $30 \cdot 86 = 2580$ points in total. Class A has $18 \cdot 82 = 1476$, so Class B has $1104$ and its mean is $\frac{1104}{12} = 92$. A simple average of the two means would ignore the class sizes.

Desmos: Type (30*86-18*82)/12 and read 92.', true, 3, 'spr', ARRAY['92']::text[], true),
('f5000000-0000-4000-b006-000000000026', 'math', 'Geometry and Trigonometry', 'Angles and Triangles', 'easy', NULL, 'An isosceles triangle has two equal base angles measuring $x^\circ$ each and a vertex angle measuring $44^\circ$. What is the value of $x$?', '{}'::jsonb, NULL, 'The two base angles share $180 - 44 = 136$ degrees equally, so $x = 68$.

Desmos: Type (180-44)/2 and read 68.', true, 1, 'spr', ARRAY['68']::text[], true),
('f5000000-0000-4000-8000-000000000016', 'math', 'Problem-Solving and Data Analysis', 'Rates and Units', 'medium', NULL, 'A train travels at a constant speed of $90$ kilometers per hour. How many meters does the train travel in $40$ seconds?', '{}'::jsonb, NULL, '$90$ kilometers per hour is $\frac{90000}{3600} = 25$ meters per second. In $40$ seconds the train travels $25 \cdot 40 = 1000$ meters.

Desmos: Type 90*1000/3600*40 and read 1000.', true, 2, 'spr', ARRAY['1000']::text[], true),
('f5000000-0000-4000-b004-000000000018', 'math', 'Algebra', 'Systems of Equations', 'medium', NULL, 'In the system $\begin{cases} 6x - 4y = 10 \\ kx + 8y = 15 \end{cases}$, $k$ is a constant. If the system has no solution, what is the value of $k$?', '{}'::jsonb, NULL, 'There is no solution when the lines are parallel, so $\frac{k}{6} = \frac{8}{-4} = -2$ and $k = -12$. The constants are not in the same ratio ($\frac{15}{10} \ne -2$), so the lines are different.

Desmos: Graph both equations with a slider for k; the lines are parallel at k=-12.', true, 2, 'spr', ARRAY['-12']::text[], true),
('f5000000-0000-4000-b005-000000000035', 'math', 'Advanced Math', 'Discriminant', 'hard', NULL, 'In the $xy$-plane, the line $y = 4x + c$ is tangent to the parabola $y = 2x^2 - 8x + 11$, where $c$ is a constant. What is the value of $c$?', '{}'::jsonb, NULL, 'Set the expressions equal: $2x^2 - 12x + 11 - c = 0$. A tangent line gives one solution, so the discriminant is zero: $144 - 8(11 - c) = 0$. Then $11 - c = 18$ and $c = -7$.

Desmos: Graph the parabola and y=4x+c with a slider for c; the line touches it at c=-7.', true, 3, 'spr', ARRAY['-7']::text[], true),
('f5000000-0000-4000-e001-000000000041', 'math', 'Geometry and Trigonometry', 'Area and volume', 'hard', NULL, 'Two similar cylindrical containers have volumes $64\text{ cm}^3$ and $216\text{ cm}^3$. If the smaller container has a total surface area of $48\text{ cm}^2$, what is the total surface area of the larger container, in square centimeters?', '{}'::jsonb, NULL, 'The volume ratio is $\frac{216}{64} = \frac{27}{8}$, so the length ratio is $\frac{3}{2}$ and the area ratio is $\frac{9}{4}$. The larger surface area is $48 \cdot \frac{9}{4} = 108$ square centimeters.

Desmos: Type 48*((216/64)^(1/3))^2 and read 108.', true, 3, 'spr', ARRAY['108']::text[], true),
('f5000000-0000-4000-8000-000000000007', 'math', 'Problem-Solving and Data Analysis', 'Ratios and Proportions', 'easy', NULL, 'A recipe uses flour and cocoa in a ratio of $5:2$ by mass. If a batch uses $6$ ounces of cocoa, how many ounces of flour does it use?', '{}'::jsonb, NULL, 'Each part is $\frac{6}{2} = 3$ ounces, so the flour is $5 \cdot 3 = 15$ ounces.

Desmos: Type 6*5/2 and read 15.', true, 1, 'spr', ARRAY['15']::text[], true),
('f5000000-0000-4000-b005-000000000009', 'math', 'Advanced Math', 'Parabola Vertex', 'easy', NULL, 'What is the minimum value of the function $g(x) = (x + 5)^2 - 11$?', '{}'::jsonb, NULL, 'The square $(x + 5)^2$ is never negative and equals zero at $x = -5$, so the minimum value is $-11$. The question asks for the value of the function, not for $x$.

Desmos: Graph the function and click the vertex, (-5, -11).', true, 1, 'spr', ARRAY['-11']::text[], true),
('f5000000-0000-4000-e003-000000000007', 'math', 'Problem-Solving and Data Analysis', 'Ratios, rates, proportional relationships, and units', 'medium', NULL, 'In a wildlife preserve, the ratio of deer to foxes to hawks is $7:3:2$. If there are $45$ more deer than hawks in the preserve, how many foxes are in the preserve?', '{}'::jsonb, NULL, 'Deer and hawks differ by $7 - 2 = 5$ parts, and $5$ parts equal $45$, so one part is $9$. Foxes are $3 \cdot 9 = 27$.

Desmos: Type 45/(7-2)*3 and read 27.', true, 2, 'spr', ARRAY['27']::text[], true),
('f5000000-0000-4000-b004-000000000023', 'math', 'Algebra', 'Linear Equations', 'medium', NULL, 'For what value of $k$ does the equation $4(x + k) - 2x = 2(x + 6)$ have infinitely many solutions?', '{}'::jsonb, NULL, 'Simplify both sides: $2x + 4k = 2x + 12$. The equation is true for every $x$ when $4k = 12$, so $k = 3$.

Desmos: Graph y=4(x+k)-2x and y=2(x+6) with a slider for k; the lines become one at k=3.', true, 2, 'spr', ARRAY['3']::text[], true),
('f5000000-0000-4000-e002-000000000039', 'math', 'Algebra', 'Systems of two linear equations', 'hard', NULL, 'In the system below, $(x, y)$ is the unique solution. If $a$ is a constant and $x - y = 5$, what is the value of $a$? $$4x + y = 25$$ $$x - ay = 4$$', '{}'::jsonb, NULL, 'Add $4x + y = 25$ and $x - y = 5$: $5x = 30$, so $x = 6$ and $y = 1$. Then $6 - a(1) = 4$, so $a = 2$.

Desmos: Graph 4x+y=25 and x-y=5; they cross at (6, 1). Then solve 6-a=4.', true, 3, 'spr', ARRAY['2']::text[], true),
('f5000000-0000-4000-b006-000000000043', 'math', 'Geometry and Trigonometry', 'Trigonometry', 'hard', NULL, 'In right triangle $ABC$, $\angle B = 90^\circ$ and $\cos A = \frac{12}{13}$. If $AC = 39$, what is the perimeter of triangle $ABC$?', '{}'::jsonb, NULL, '$AB = 39 \cdot \frac{12}{13} = 36$ and $BC = \sqrt{39^2 - 36^2} = 15$. The perimeter is $36 + 15 + 39 = 90$.

Desmos: Type 39*12/13 and 39*5/13 to get 36 and 15, then 36+15+39.', true, 3, 'spr', ARRAY['90']::text[], true),
('f5000000-0000-4000-b005-000000000015', 'math', 'Advanced Math', 'Functions', 'easy', NULL, 'Let $p(x) = x^3 - 2x$. What is the value of $p(-3)$?', '{}'::jsonb, NULL, '$p(-3) = (-3)^3 - 2(-3) = -27 + 6 = -21$. Losing the second minus sign would give $-33$.

Desmos: Type p(x)=x^3-2x, then p(-3), and read -21.', true, 1, 'spr', ARRAY['-21']::text[], true),
('f5000000-0000-4000-b004-000000000017', 'math', 'Algebra', 'Slope', 'easy', NULL, 'What is the slope of the line defined by $6x - 3y = 15$?', '{}'::jsonb, NULL, 'Solve for $y$: $-3y = -6x + 15$, so $y = 2x - 5$. The slope is $2$.

Desmos: Graph 6x-3y=15; the line rises 2 for each step of 1 to the right.', true, 1, 'spr', ARRAY['2']::text[], true),
('f5000000-0000-4000-b006-000000000015', 'math', 'Problem-Solving and Data Analysis', 'Line of Best Fit', 'medium', NULL, 'A scatterplot models the fuel efficiency $E$, in miles per gallon, of a sedan driven at speed $s$, in miles per hour, using $E = 46 - 0.25s$ for $40 \le s \le 80$. At $s = 64\text{ mph}$, the sedan''s observed fuel efficiency is $27\text{ mpg}$. What is the residual (observed minus predicted) at $s = 64$?', '{}'::jsonb, NULL, 'The predicted value is $46 - 0.25(64) = 30$. The residual is observed minus predicted: $27 - 30 = -3$.

Desmos: Type 27-(46-0.25*64) and read -3.', true, 2, 'spr', ARRAY['-3']::text[], true),
('f5000000-0000-4000-b006-000000000038', 'math', 'Geometry and Trigonometry', 'Coordinate Distance', 'medium', NULL, 'Points $A(-3, 2)$ and $B(5, 8)$ are endpoints of a diameter of a circle in the $xy$-plane. What is the radius of the circle?', '{}'::jsonb, NULL, 'The diameter is $\sqrt{(5 + 3)^2 + (8 - 2)^2} = \sqrt{100} = 10$, so the radius is $5$.

Desmos: Type distance((-3,2),(5,8))/2 and read 5.', true, 2, 'spr', ARRAY['5']::text[], true),
('f5000000-0000-4000-b005-000000000037', 'math', 'Advanced Math', 'Polynomial Division', 'hard', NULL, 'When $f(x) = 3x^3 + ax^2 - 5x + b$ is divided by $(x - 2)$, the remainder is $15$, and when $f(x)$ is divided by $(x + 1)$, the remainder is $6$. What is the value of $a$?', '{}'::jsonb, NULL, 'By the remainder theorem, $f(2) = 24 + 4a - 10 + b = 15$ and $f(-1) = -3 + a + 5 + b = 6$. These give $4a + b = 1$ and $a + b = 4$. Subtracting, $3a = -3$ and $a = -1$.

Desmos: Use x for a and y for b: graph 4x+y=1 and x+y=4. They cross at (-1, 5).', true, 3, 'spr', ARRAY['-1']::text[], true),
('f5000000-0000-4000-b006-000000000001', 'math', 'Problem-Solving and Data Analysis', 'Percentages', 'easy', NULL, 'In a school library of $450$ science books, $18\%$ are astronomy titles. How many astronomy books are in the library?', '{}'::jsonb, NULL, '$18\%$ of $450$ is $0.18 \cdot 450 = 81$.

Desmos: Type 0.18*450 and read 81.', true, 1, 'spr', ARRAY['81']::text[], true),
('f5000000-0000-4000-e002-000000000028', 'math', 'Algebra', 'Linear equations in two variables', 'medium', NULL, 'A line with slope $-\frac{2}{3}$ passes through $(k, 4)$ and $(9, 0)$. What is the value of $k$?', '{}'::jsonb, NULL, 'Use the slope: $\frac{0 - 4}{9 - k} = -\frac{2}{3}$, so $2(9 - k) = 12$, $9 - k = 6$ and $k = 3$.

Desmos: Graph y=-(2/3)(x-9) and y=4; they cross at x=3.', true, 2, 'spr', ARRAY['3']::text[], true),
('f5000000-0000-4000-b004-000000000030', 'math', 'Algebra', 'Systems of Equations', 'medium', NULL, 'If $2a + 5b = 31$ and $4a + 3b = 27$, what is the value of $a + b$?', '{}'::jsonb, NULL, 'Double the first equation: $4a + 10b = 62$. Subtract the second: $7b = 35$, so $b = 5$ and $a = 3$. Then $a + b = 8$.

Desmos: Graph 2x+5y=31 and 4x+3y=27. They cross at (3, 5), and 3+5=8.', true, 2, 'spr', ARRAY['8']::text[], true),
('f5000000-0000-4000-e001-000000000043', 'math', 'Geometry and Trigonometry', 'Circles', 'hard', NULL, 'In the $xy$-plane, circle $C$ has equation $x^2 - 6x + y^2 + 4y = 12$. For how many integer values of $m$ does the horizontal line $y = m$ intersect circle $C$ at exactly two points?', '{}'::jsonb, NULL, 'Complete the squares: $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$. The circle runs from $y = -7$ to $y = 3$. A line meets it twice only strictly between these values, so $m$ is one of $-6, -5, \ldots, 2$, which is $9$ integers. At $-7$ and $3$ the line is tangent.

Desmos: Graph the circle: it runs from y=-7 to y=3. Count the integers strictly between, -6 to 2.', true, 3, 'spr', ARRAY['9']::text[], true),
('f5000000-0000-4000-b005-000000000047', 'math', 'Advanced Math', 'Polynomial Identities', 'hard', NULL, 'If $x + \frac{1}{x} = 5$, what is the value of $x^2 + \frac{1}{x^2}$?', '{}'::jsonb, NULL, 'Square both sides: $x^2 + 2 + \frac{1}{x^2} = 25$, so $x^2 + \frac{1}{x^2} = 23$. Forgetting the middle term gives $25$.

Desmos: Type 5^2-2 and read 23.', true, 3, 'spr', ARRAY['23']::text[], true)
ON CONFLICT (id) DO UPDATE SET section = excluded.section, domain = excluded.domain, skill = excluded.skill, difficulty = excluded.difficulty, passage = excluded.passage, question_text = excluded.question_text, options_json = excluded.options_json, correct_option = excluded.correct_option, explanation = excluded.explanation, is_math = excluded.is_math, canonical_skill_rank = excluded.canonical_skill_rank, question_format = excluded.question_format, accepted_answers = excluded.accepted_answers, mock_only = excluded.mock_only;
INSERT INTO public.mock_exams (id, title, description, rw_m1_ids, rw_m2_easy_ids, rw_m2_hard_ids, math_m1_ids, math_m2_easy_ids, math_m2_hard_ids, sort_order, is_published) VALUES
('30000000-0000-4000-8001-000000000101', 'Full Mock #1', 'Full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.', ARRAY['00000000-0000-4000-b001-000000000014', '00000000-0000-4000-d001-000000000018', '00000000-0000-4000-d001-000000000023', '00000000-0000-4000-d001-000000000041', '00000000-0000-4000-d003-000000000035', '00000000-0000-4000-d004-000000000009', '00000000-0000-4000-d004-000000000034', '11000000-0000-4000-8000-000000000010', '00000000-0000-4000-d005-000000000043', '00000000-0000-4000-d006-000000000020', '00000000-0000-4000-b002-000000000005', '00000000-0000-4000-d007-000000000004', '00000000-0000-4000-d007-000000000027', '00000000-0000-4000-d008-000000000049', '00000000-0000-4000-d009-000000000033', '00000000-0000-4000-b002-000000000031', '00000000-0000-4000-d011-000000000004', '00000000-0000-4000-d010-000000000030', '11000000-0000-4000-8000-000000000045', '00000000-0000-4000-b002-000000000033', '00000000-0000-4000-d011-000000000047', '00000000-0000-4000-d012-000000000019', '00000000-0000-4000-d013-000000000049', '00000000-0000-4000-d014-000000000039', '00000000-0000-4000-d015-000000000017', '00000000-0000-4000-d016-000000000006', '00000000-0000-4000-d016-000000000019']::uuid[], ARRAY['00000000-0000-4000-d002-000000000003', '00000000-0000-4000-d002-000000000027', '00000000-0000-4000-d002-000000000030', '00000000-0000-4000-d003-000000000012', '00000000-0000-4000-d004-000000000003', '10000000-0000-4000-8000-000000000002', '00000000-0000-4000-d005-000000000004', '00000000-0000-4000-b002-000000000010', '00000000-0000-4000-d005-000000000031', '00000000-0000-4000-d008-000000000004', '00000000-0000-4000-d008-000000000012', '11000000-0000-4000-8000-000000000043', '00000000-0000-4000-d008-000000000042', '00000000-0000-4000-d009-000000000018', '00000000-0000-4000-d010-000000000005', '00000000-0000-4000-d011-000000000003', '00000000-0000-4000-d010-000000000031', '00000000-0000-4000-d012-000000000027', '00000000-0000-4000-d012-000000000030', '00000000-0000-4000-d013-000000000014', '00000000-0000-4000-d013-000000000031', '00000000-0000-4000-d015-000000000004', '00000000-0000-4000-d013-000000000047', '00000000-0000-4000-d013-000000000048', '00000000-0000-4000-d015-000000000023', '00000000-0000-4000-d015-000000000024', '00000000-0000-4000-d015-000000000026']::uuid[], ARRAY['00000000-0000-4000-d001-000000000002', '00000000-0000-4000-d002-000000000012', '00000000-0000-4000-d001-000000000027', '00000000-0000-4000-d002-000000000029', '00000000-0000-4000-d003-000000000027', '11000000-0000-4000-8000-000000000050', '00000000-0000-4000-b001-000000000036', '00000000-0000-4000-d005-000000000037', '11000000-0000-4000-8000-000000000058', '00000000-0000-4000-d007-000000000013', '00000000-0000-4000-d007-000000000023', '00000000-0000-4000-d008-000000000024', '00000000-0000-4000-d007-000000000043', '00000000-0000-4000-d009-000000000014', '00000000-0000-4000-d010-000000000022', '00000000-0000-4000-d011-000000000028', '00000000-0000-4000-d009-000000000048', '00000000-0000-4000-d010-000000000037', '00000000-0000-4000-d012-000000000026', '00000000-0000-4000-b002-000000000047', '00000000-0000-4000-d013-000000000039', '00000000-0000-4000-d014-000000000044', '00000000-0000-4000-d014-000000000049', '00000000-0000-4000-d014-000000000050', '00000000-0000-4000-b003-000000000040', '00000000-0000-4000-d015-000000000043', '00000000-0000-4000-d016-000000000036']::uuid[], ARRAY['00000000-0000-4000-e004-000000000003', '20000000-0000-4000-8000-000000000006', 'f5000000-0000-4000-b005-000000000010', 'f5000000-0000-4000-b004-000000000013', '00000000-0000-4000-b005-000000000017', '00000000-0000-4000-e004-000000000020', '00000000-0000-4000-e004-000000000037', '20000000-0000-4000-8000-000000000004', '00000000-0000-4000-b006-000000000011', 'f5000000-0000-4000-b005-000000000019', 'f5000000-0000-4000-e002-000000000022', '00000000-0000-4000-e004-000000000023', '00000000-0000-4000-e002-000000000024', '00000000-0000-4000-e003-000000000031', '00000000-0000-4000-b004-000000000032', 'f5000000-0000-4000-b006-000000000042', '00000000-0000-4000-b004-000000000044', '00000000-0000-4000-b006-000000000044', '00000000-0000-4000-b004-000000000049', '00000000-0000-4000-b005-000000000050', '00000000-0000-4000-e001-000000000050', 'f5000000-0000-4000-8000-000000000060']::uuid[], ARRAY['00000000-0000-4000-e004-000000000004', 'f5000000-0000-4000-b004-000000000005', '00000000-0000-4000-b005-000000000005', '00000000-0000-4000-b006-000000000007', '00000000-0000-4000-e002-000000000007', '00000000-0000-4000-e002-000000000011', '00000000-0000-4000-e002-000000000016', '00000000-0000-4000-e004-000000000021', '21000000-0000-4000-8000-000000000024', 'f5000000-0000-4000-8000-000000000026', '21000000-0000-4000-8000-000000000027', '00000000-0000-4000-e004-000000000039', '00000000-0000-4000-e003-000000000015', 'f5000000-0000-4000-b004-000000000019', '00000000-0000-4000-b004-000000000020', '00000000-0000-4000-e004-000000000025', '00000000-0000-4000-e001-000000000029', '00000000-0000-4000-e002-000000000034', 'f5000000-0000-4000-b006-000000000036', '00000000-0000-4000-e003-000000000046', '20000000-0000-4000-8000-000000000013', 'f5000000-0000-4000-b005-000000000040']::uuid[], ARRAY['00000000-0000-4000-b005-000000000004', 'f5000000-0000-4000-e001-000000000008', 'f5000000-0000-4000-e003-000000000006', '00000000-0000-4000-e004-000000000009', '00000000-0000-4000-e003-000000000023', '00000000-0000-4000-e002-000000000027', '00000000-0000-4000-e002-000000000030', '00000000-0000-4000-b005-000000000032', 'f5000000-0000-4000-e002-000000000036', '00000000-0000-4000-e003-000000000039', '00000000-0000-4000-e004-000000000016', '00000000-0000-4000-b006-000000000023', '00000000-0000-4000-e001-000000000037', 'f5000000-0000-4000-b004-000000000038', 'f5000000-0000-4000-b005-000000000038', '00000000-0000-4000-b005-000000000041', '00000000-0000-4000-e002-000000000041', '00000000-0000-4000-b004-000000000042', '21000000-0000-4000-8000-000000000044', '00000000-0000-4000-b004-000000000047', '00000000-0000-4000-b006-000000000048', '00000000-0000-4000-e004-000000000048']::uuid[], 1, true),
('30000000-0000-4000-8002-000000000102', 'Full Mock #2', 'Full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.', ARRAY['00000000-0000-4000-d001-000000000007', '00000000-0000-4000-d001-000000000015', '11000000-0000-4000-8000-000000000021', '00000000-0000-4000-d002-000000000018', '00000000-0000-4000-b001-000000000022', '00000000-0000-4000-b001-000000000027', '00000000-0000-4000-d005-000000000005', '00000000-0000-4000-d005-000000000009', '00000000-0000-4000-b002-000000000014', '00000000-0000-4000-d005-000000000034', '00000000-0000-4000-d008-000000000016', '00000000-0000-4000-d008-000000000018', '00000000-0000-4000-d008-000000000031', '00000000-0000-4000-d009-000000000023', '00000000-0000-4000-d009-000000000032', '00000000-0000-4000-d010-000000000019', '00000000-0000-4000-d010-000000000029', '00000000-0000-4000-d011-000000000033', '00000000-0000-4000-d011-000000000040', '00000000-0000-4000-d012-000000000013', '00000000-0000-4000-d013-000000000007', '11000000-0000-4000-8000-000000000046', '11000000-0000-4000-8000-000000000040', '00000000-0000-4000-d014-000000000035', '00000000-0000-4000-d014-000000000038', '00000000-0000-4000-d016-000000000028', '00000000-0000-4000-d016-000000000044']::uuid[], ARRAY['00000000-0000-4000-d001-000000000005', '00000000-0000-4000-d002-000000000013', '00000000-0000-4000-b001-000000000018', '00000000-0000-4000-d003-000000000009', '10000000-0000-4000-8000-000000000007', '11000000-0000-4000-8000-000000000022', '00000000-0000-4000-d005-000000000012', '00000000-0000-4000-d006-000000000008', '00000000-0000-4000-d006-000000000009', '00000000-0000-4000-d007-000000000047', '00000000-0000-4000-b002-000000000013', '11000000-0000-4000-8000-000000000012', '00000000-0000-4000-d008-000000000043', '00000000-0000-4000-d009-000000000027', '00000000-0000-4000-d010-000000000012', '00000000-0000-4000-d011-000000000007', '00000000-0000-4000-d010-000000000038', '00000000-0000-4000-b003-000000000004', '00000000-0000-4000-d013-000000000005', '00000000-0000-4000-d012-000000000016', '00000000-0000-4000-d013-000000000021', '10000000-0000-4000-8000-000000000010', '00000000-0000-4000-d014-000000000023', '11000000-0000-4000-8000-000000000055', '11000000-0000-4000-8000-000000000036', '00000000-0000-4000-d016-000000000018', '00000000-0000-4000-d016-000000000023']::uuid[], ARRAY['00000000-0000-4000-d001-000000000025', '00000000-0000-4000-d001-000000000033', '00000000-0000-4000-d001-000000000036', '11000000-0000-4000-8000-000000000057', '00000000-0000-4000-d003-000000000037', '00000000-0000-4000-d003-000000000038', '00000000-0000-4000-d005-000000000014', '11000000-0000-4000-8000-000000000031', '00000000-0000-4000-d006-000000000038', '00000000-0000-4000-d008-000000000001', '00000000-0000-4000-b001-000000000044', '00000000-0000-4000-d008-000000000039', '11000000-0000-4000-8000-000000000051', '00000000-0000-4000-b002-000000000016', '00000000-0000-4000-d009-000000000042', '00000000-0000-4000-d011-000000000020', '00000000-0000-4000-d010-000000000041', '00000000-0000-4000-d010-000000000047', '00000000-0000-4000-b002-000000000039', '00000000-0000-4000-d012-000000000037', '00000000-0000-4000-d013-000000000032', '00000000-0000-4000-b003-000000000029', '00000000-0000-4000-b003-000000000045', '00000000-0000-4000-d014-000000000047', '00000000-0000-4000-d016-000000000003', '00000000-0000-4000-d016-000000000026', '00000000-0000-4000-d015-000000000048']::uuid[], ARRAY['00000000-0000-4000-b005-000000000001', '00000000-0000-4000-e002-000000000002', 'f5000000-0000-4000-b006-000000000005', '00000000-0000-4000-e004-000000000005', 'f5000000-0000-4000-b004-000000000015', '00000000-0000-4000-e003-000000000029', '00000000-0000-4000-b006-000000000031', '20000000-0000-4000-8000-000000000003', '21000000-0000-4000-8000-000000000003', '00000000-0000-4000-e002-000000000021', 'f5000000-0000-4000-b004-000000000024', '00000000-0000-4000-b005-000000000025', 'f5000000-0000-4000-e001-000000000026', '00000000-0000-4000-b004-000000000028', '00000000-0000-4000-e004-000000000040', 'f5000000-0000-4000-e004-000000000015', '00000000-0000-4000-b006-000000000017', '00000000-0000-4000-b004-000000000036', 'f5000000-0000-4000-b005-000000000036', '00000000-0000-4000-b004-000000000043', '00000000-0000-4000-e002-000000000043', '00000000-0000-4000-b006-000000000050']::uuid[], ARRAY['f5000000-0000-4000-b004-000000000001', 'f5000000-0000-4000-e001-000000000002', '00000000-0000-4000-e004-000000000002', '00000000-0000-4000-b004-000000000006', '00000000-0000-4000-b005-000000000006', '00000000-0000-4000-b004-000000000008', '00000000-0000-4000-e002-000000000008', '00000000-0000-4000-e002-000000000010', '00000000-0000-4000-b005-000000000014', '00000000-0000-4000-e002-000000000014', '00000000-0000-4000-e003-000000000019', '00000000-0000-4000-e004-000000000036', '20000000-0000-4000-8000-000000000005', '00000000-0000-4000-e004-000000000008', 'f5000000-0000-4000-8000-000000000015', '00000000-0000-4000-b006-000000000016', '00000000-0000-4000-e002-000000000019', '00000000-0000-4000-e001-000000000024', 'f5000000-0000-4000-b005-000000000030', '00000000-0000-4000-b005-000000000033', '00000000-0000-4000-e003-000000000033', 'f5000000-0000-4000-b005-000000000045']::uuid[], ARRAY['f5000000-0000-4000-e003-000000000004', '00000000-0000-4000-e002-000000000017', '21000000-0000-4000-8000-000000000009', '21000000-0000-4000-8000-000000000019', 'f5000000-0000-4000-b004-000000000022', 'f5000000-0000-4000-e001-000000000030', '00000000-0000-4000-b005-000000000031', '00000000-0000-4000-b004-000000000033', '00000000-0000-4000-e003-000000000040', '00000000-0000-4000-e004-000000000044', '20000000-0000-4000-8000-000000000012', '00000000-0000-4000-e004-000000000030', '00000000-0000-4000-e002-000000000037', '21000000-0000-4000-8000-000000000041', 'f5000000-0000-4000-e001-000000000042', '00000000-0000-4000-b006-000000000045', '00000000-0000-4000-b005-000000000046', '00000000-0000-4000-e002-000000000046', 'f5000000-0000-4000-b005-000000000048', '21000000-0000-4000-8000-000000000050', '21000000-0000-4000-8000-000000000054', '21000000-0000-4000-8000-000000000058']::uuid[], 2, true),
('30000000-0000-4000-8003-000000000103', 'Full Mock #3', 'Full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.', ARRAY['00000000-0000-4000-b001-000000000007', '11000000-0000-4000-8000-000000000001', '00000000-0000-4000-b001-000000000030', '00000000-0000-4000-d001-000000000049', '00000000-0000-4000-d003-000000000029', '00000000-0000-4000-d003-000000000040', '00000000-0000-4000-d004-000000000040', '00000000-0000-4000-d005-000000000023', '00000000-0000-4000-d005-000000000038', '00000000-0000-4000-d006-000000000023', '00000000-0000-4000-d007-000000000006', '00000000-0000-4000-d007-000000000029', '00000000-0000-4000-d007-000000000035', '00000000-0000-4000-d008-000000000041', '00000000-0000-4000-b002-000000000020', '11000000-0000-4000-8000-000000000034', '00000000-0000-4000-d010-000000000026', '00000000-0000-4000-d011-000000000021', '00000000-0000-4000-d011-000000000025', '00000000-0000-4000-b003-000000000002', '00000000-0000-4000-d012-000000000021', '00000000-0000-4000-d013-000000000035', '00000000-0000-4000-b003-000000000018', '00000000-0000-4000-d013-000000000042', '00000000-0000-4000-b003-000000000037', '00000000-0000-4000-d015-000000000036', '00000000-0000-4000-d015-000000000046']::uuid[], ARRAY['00000000-0000-4000-b001-000000000013', '00000000-0000-4000-d002-000000000009', '00000000-0000-4000-d002-000000000022', '00000000-0000-4000-d003-000000000011', '00000000-0000-4000-d003-000000000013', '00000000-0000-4000-d004-000000000011', '00000000-0000-4000-d004-000000000042', '00000000-0000-4000-d006-000000000014', '00000000-0000-4000-d006-000000000027', '11000000-0000-4000-8000-000000000024', '00000000-0000-4000-b002-000000000023', '00000000-0000-4000-d007-000000000044', '00000000-0000-4000-d009-000000000006', '11000000-0000-4000-8000-000000000032', '00000000-0000-4000-d010-000000000003', '00000000-0000-4000-b003-000000000010', '00000000-0000-4000-d011-000000000013', '00000000-0000-4000-b002-000000000035', '00000000-0000-4000-d012-000000000001', '11000000-0000-4000-8000-000000000033', '00000000-0000-4000-d013-000000000013', '00000000-0000-4000-b003-000000000022', '00000000-0000-4000-d014-000000000003', '00000000-0000-4000-d014-000000000026', '00000000-0000-4000-b003-000000000025', '00000000-0000-4000-d016-000000000007', '00000000-0000-4000-d016-000000000038']::uuid[], ARRAY['00000000-0000-4000-b001-000000000003', '00000000-0000-4000-d001-000000000024', '00000000-0000-4000-d002-000000000017', '00000000-0000-4000-d001-000000000040', '00000000-0000-4000-d004-000000000010', '00000000-0000-4000-d003-000000000046', '00000000-0000-4000-d004-000000000044', '00000000-0000-4000-d006-000000000012', '00000000-0000-4000-d006-000000000016', '00000000-0000-4000-d008-000000000015', '00000000-0000-4000-b002-000000000028', '00000000-0000-4000-d007-000000000032', '00000000-0000-4000-d008-000000000035', '00000000-0000-4000-d009-000000000031', '00000000-0000-4000-d010-000000000025', '00000000-0000-4000-d011-000000000027', '00000000-0000-4000-b002-000000000046', '00000000-0000-4000-d011-000000000029', '00000000-0000-4000-d013-000000000003', '00000000-0000-4000-d012-000000000046', '00000000-0000-4000-d013-000000000030', '00000000-0000-4000-d014-000000000022', '00000000-0000-4000-d014-000000000036', '00000000-0000-4000-d015-000000000015', '00000000-0000-4000-b003-000000000028', '11000000-0000-4000-8000-000000000008', '00000000-0000-4000-d016-000000000047']::uuid[], ARRAY['00000000-0000-4000-e001-000000000001', '00000000-0000-4000-b006-000000000004', '00000000-0000-4000-b005-000000000007', 'f5000000-0000-4000-b006-000000000008', 'f5000000-0000-4000-b004-000000000014', '00000000-0000-4000-e001-000000000015', '00000000-0000-4000-e004-000000000035', '21000000-0000-4000-8000-000000000004', 'f5000000-0000-4000-b005-000000000020', '21000000-0000-4000-8000-000000000020', '00000000-0000-4000-b005-000000000023', 'f5000000-0000-4000-e004-000000000026', '00000000-0000-4000-b004-000000000029', '00000000-0000-4000-e002-000000000029', '00000000-0000-4000-e002-000000000035', '20000000-0000-4000-8000-000000000011', '00000000-0000-4000-b006-000000000018', '00000000-0000-4000-b004-000000000037', '00000000-0000-4000-b004-000000000040', 'f5000000-0000-4000-b004-000000000041', '00000000-0000-4000-b005-000000000044', 'f5000000-0000-4000-b006-000000000047']::uuid[], ARRAY['00000000-0000-4000-b005-000000000003', '00000000-0000-4000-b006-000000000003', '00000000-0000-4000-e002-000000000004', 'f5000000-0000-4000-e001-000000000006', '00000000-0000-4000-e003-000000000010', 'f5000000-0000-4000-b004-000000000012', '00000000-0000-4000-b005-000000000012', '00000000-0000-4000-b005-000000000016', '00000000-0000-4000-e002-000000000018', '21000000-0000-4000-8000-000000000021', '21000000-0000-4000-8000-000000000030', '21000000-0000-4000-8000-000000000031', '00000000-0000-4000-e004-000000000006', '00000000-0000-4000-e002-000000000020', '00000000-0000-4000-e001-000000000023', 'f5000000-0000-4000-b005-000000000026', 'f5000000-0000-4000-b005-000000000028', '00000000-0000-4000-e004-000000000029', '00000000-0000-4000-e002-000000000033', '00000000-0000-4000-b005-000000000034', 'f5000000-0000-4000-8000-000000000045', '00000000-0000-4000-b006-000000000046']::uuid[], ARRAY['00000000-0000-4000-e002-000000000015', 'f5000000-0000-4000-b006-000000000026', '20000000-0000-4000-8000-000000000001', '00000000-0000-4000-e004-000000000012', 'f5000000-0000-4000-8000-000000000016', 'f5000000-0000-4000-b004-000000000018', '00000000-0000-4000-b005-000000000021', '00000000-0000-4000-e002-000000000026', '00000000-0000-4000-b005-000000000029', '00000000-0000-4000-b004-000000000034', '00000000-0000-4000-b006-000000000022', '00000000-0000-4000-e004-000000000032', '00000000-0000-4000-e004-000000000034', 'f5000000-0000-4000-b005-000000000035', '00000000-0000-4000-e002-000000000040', 'f5000000-0000-4000-e001-000000000041', '21000000-0000-4000-8000-000000000042', '21000000-0000-4000-8000-000000000043', '21000000-0000-4000-8000-000000000046', '21000000-0000-4000-8000-000000000048', '00000000-0000-4000-e003-000000000049', '00000000-0000-4000-e004-000000000049']::uuid[], 3, true),
('30000000-0000-4000-8004-000000000104', 'Full Mock #4', 'Full-length Digital SAT: 54 Reading and Writing and 44 Math questions with grid-ins, in the official order and timing.', ARRAY['00000000-0000-4000-d002-000000000001', '00000000-0000-4000-d002-000000000019', '00000000-0000-4000-d002-000000000023', '00000000-0000-4000-b001-000000000028', '00000000-0000-4000-d003-000000000026', '00000000-0000-4000-d003-000000000043', '00000000-0000-4000-d004-000000000030', '00000000-0000-4000-d005-000000000017', '00000000-0000-4000-d005-000000000026', '00000000-0000-4000-d005-000000000040', '00000000-0000-4000-b002-000000000018', '00000000-0000-4000-d007-000000000049', '00000000-0000-4000-d008-000000000036', '00000000-0000-4000-d009-000000000009', '00000000-0000-4000-b001-000000000049', '00000000-0000-4000-d009-000000000044', '00000000-0000-4000-d010-000000000021', '00000000-0000-4000-d010-000000000035', '00000000-0000-4000-d011-000000000036', '00000000-0000-4000-b003-000000000007', '00000000-0000-4000-d011-000000000045', '00000000-0000-4000-d013-000000000036', '00000000-0000-4000-d014-000000000012', '00000000-0000-4000-d014-000000000013', '00000000-0000-4000-b003-000000000033', '00000000-0000-4000-d016-000000000011', '00000000-0000-4000-d016-000000000041']::uuid[], ARRAY['00000000-0000-4000-b001-000000000004', '00000000-0000-4000-d002-000000000007', '00000000-0000-4000-d001-000000000028', '00000000-0000-4000-b001-000000000010', '00000000-0000-4000-d003-000000000003', '00000000-0000-4000-d004-000000000016', '00000000-0000-4000-d004-000000000026', '00000000-0000-4000-b002-000000000002', '00000000-0000-4000-d006-000000000022', '00000000-0000-4000-d006-000000000042', '00000000-0000-4000-d008-000000000037', '00000000-0000-4000-d008-000000000038', '00000000-0000-4000-d009-000000000004', '00000000-0000-4000-d009-000000000007', '00000000-0000-4000-d011-000000000010', '00000000-0000-4000-d011-000000000022', '00000000-0000-4000-b002-000000000050', '00000000-0000-4000-d012-000000000002', '00000000-0000-4000-d012-000000000007', '00000000-0000-4000-d013-000000000009', '00000000-0000-4000-b002-000000000041', '00000000-0000-4000-d015-000000000006', '00000000-0000-4000-d014-000000000019', '00000000-0000-4000-d014-000000000025', '00000000-0000-4000-d016-000000000015', '00000000-0000-4000-d015-000000000032', '00000000-0000-4000-d015-000000000037']::uuid[], ARRAY['00000000-0000-4000-d001-000000000008', '00000000-0000-4000-d001-000000000037', '00000000-0000-4000-d001-000000000050', '00000000-0000-4000-d002-000000000040', '00000000-0000-4000-d003-000000000021', '00000000-0000-4000-d003-000000000034', '00000000-0000-4000-d005-000000000021', '00000000-0000-4000-d006-000000000021', '00000000-0000-4000-d005-000000000046', '00000000-0000-4000-d006-000000000048', '00000000-0000-4000-d006-000000000050', '00000000-0000-4000-d007-000000000050', '00000000-0000-4000-d008-000000000040', '00000000-0000-4000-d008-000000000045', '00000000-0000-4000-d009-000000000039', '00000000-0000-4000-d009-000000000045', '00000000-0000-4000-d010-000000000034', '00000000-0000-4000-d009-000000000050', '00000000-0000-4000-d012-000000000031', '00000000-0000-4000-d013-000000000017', '00000000-0000-4000-d012-000000000043', '00000000-0000-4000-d013-000000000046', '00000000-0000-4000-d014-000000000041', '00000000-0000-4000-d014-000000000045', '00000000-0000-4000-b003-000000000023', '00000000-0000-4000-d016-000000000017', '00000000-0000-4000-d016-000000000039']::uuid[], ARRAY['00000000-0000-4000-e002-000000000003', 'f5000000-0000-4000-8000-000000000007', '00000000-0000-4000-b005-000000000008', 'f5000000-0000-4000-b005-000000000009', '00000000-0000-4000-e001-000000000010', '00000000-0000-4000-e004-000000000038', '21000000-0000-4000-8000-000000000039', 'f5000000-0000-4000-e003-000000000007', '00000000-0000-4000-b005-000000000018', '00000000-0000-4000-e001-000000000021', 'f5000000-0000-4000-b004-000000000023', '00000000-0000-4000-b005-000000000024', '00000000-0000-4000-b004-000000000025', '00000000-0000-4000-b004-000000000026', '00000000-0000-4000-e003-000000000047', '00000000-0000-4000-e004-000000000017', '00000000-0000-4000-e004-000000000033', '00000000-0000-4000-b004-000000000039', 'f5000000-0000-4000-e002-000000000039', 'f5000000-0000-4000-b006-000000000043', '00000000-0000-4000-b004-000000000045', '00000000-0000-4000-e002-000000000047']::uuid[], ARRAY['00000000-0000-4000-b004-000000000003', '00000000-0000-4000-e001-000000000005', '00000000-0000-4000-b006-000000000006', '00000000-0000-4000-e002-000000000006', '00000000-0000-4000-b005-000000000011', '00000000-0000-4000-b005-000000000013', '00000000-0000-4000-e002-000000000013', 'f5000000-0000-4000-b005-000000000015', 'f5000000-0000-4000-b004-000000000017', '00000000-0000-4000-e003-000000000027', '21000000-0000-4000-8000-000000000036', '00000000-0000-4000-e003-000000000037', '00000000-0000-4000-e004-000000000011', 'f5000000-0000-4000-b006-000000000015', '00000000-0000-4000-b005-000000000022', '00000000-0000-4000-e004-000000000024', '00000000-0000-4000-b004-000000000027', '00000000-0000-4000-e001-000000000028', '00000000-0000-4000-b004-000000000031', 'f5000000-0000-4000-b006-000000000038', 'f5000000-0000-4000-b005-000000000037', '00000000-0000-4000-b005-000000000039']::uuid[], ARRAY['f5000000-0000-4000-b006-000000000001', '00000000-0000-4000-e004-000000000018', '20000000-0000-4000-8000-000000000002', '21000000-0000-4000-8000-000000000005', '00000000-0000-4000-e004-000000000010', '00000000-0000-4000-e001-000000000016', 'f5000000-0000-4000-e002-000000000028', 'f5000000-0000-4000-b004-000000000030', '00000000-0000-4000-e003-000000000038', '00000000-0000-4000-e004-000000000042', '00000000-0000-4000-e004-000000000014', '20000000-0000-4000-8000-000000000015', '00000000-0000-4000-e002-000000000038', '00000000-0000-4000-b005-000000000042', '00000000-0000-4000-e002-000000000042', '00000000-0000-4000-b005-000000000043', 'f5000000-0000-4000-e001-000000000043', '00000000-0000-4000-e002-000000000045', '00000000-0000-4000-b004-000000000046', 'f5000000-0000-4000-b005-000000000047', '21000000-0000-4000-8000-000000000047', '21000000-0000-4000-8000-000000000057']::uuid[], 4, true)
ON CONFLICT (id) DO UPDATE SET title = excluded.title, description = excluded.description, rw_m1_ids = excluded.rw_m1_ids, rw_m2_easy_ids = excluded.rw_m2_easy_ids, rw_m2_hard_ids = excluded.rw_m2_hard_ids, math_m1_ids = excluded.math_m1_ids, math_m2_easy_ids = excluded.math_m2_easy_ids, math_m2_hard_ids = excluded.math_m2_hard_ids, sort_order = excluded.sort_order, is_published = excluded.is_published;
COMMIT;
