// Multi-topic Duel question bank (Georgia & Culture, General Knowledge, Mixed Deck Builder)

export const DUEL_TOPICS = [
  {
    id: 'mixed',
    icon: '🎲',
    ka: 'შერეული (ყველა)',
    en: 'Mixed (All Topics)',
    descKa: 'ფოტოები, ფეხბურთი, საქართველო და ზოგადი',
    descEn: 'Photos, Football, Georgia & General',
  },
  {
    id: 'football',
    icon: '⚽',
    ka: 'ფეხბურთი და სპორტი',
    en: 'Football & Sports',
    descKa: '3-ნაწილიანი სახე, კარიერა, დოსიე, ქვიზი',
    descEn: '3-Split faces, Careers, Dossiers & Quiz',
  },
  {
    id: 'photos',
    icon: '📸',
    ka: 'ფოტო-ასოციაციები',
    en: 'Photo Associations',
    descKa: '2 ფოტო → გამოიცანი სიტყვა 4 ვარიანტიდან',
    descEn: '2 Photos → pick the Georgian word from 4',
  },
  {
    id: 'georgia',
    icon: '🇬🇪',
    ka: 'საქართველო და კულტურა',
    en: 'Georgia & Culture',
    descKa: 'ისტორია, გეოგრაფია, მწერლობა, კინო, ღვინო',
    descEn: 'History, Geography, Literature, Cinema, Wine',
  },
  {
    id: 'general',
    icon: '🧠',
    ka: 'ზოგადი ინტელექტი',
    en: 'General Knowledge',
    descKa: 'მეცნიერება, მსოფლიო, კინო, გამოგონებები',
    descEn: 'Science, World History, Cinema, Inventions',
  },
];

export const DUEL_COUNTS = [8, 10, 12];

function q(id, ka, en, optsKa, optsEn, correctIdx) {
  return {
    id,
    type: 'mcq',
    prompt: { ka, en },
    options: optsKa.map((k, i) => ({ id: `${id}_${i}`, ka: k, en: optsEn[i] })),
    answerIdx: correctIdx,
  };
}

export const GEORGIA_CULTURE_QUESTIONS = [
  q('g1', 'რომელი ქართული მდინარე ერთვის კასპიის ზღვას (აზერბაიჯანის გავლით)?', 'Which river flowing through Georgia empties into the Caspian Sea?',
    ['რიონი', 'მტკვარი', 'ენგური', 'ჭოროხი'], ['Rioni', 'Mtkvari (Kura)', 'Enguri', 'Chorokhi'], 1),
  q('g2', 'რომელ წელს გაიმართა დიდგორის ბრძოლა?', 'In what year was the Battle of Didgori fought?',
    ['1089', '1121', '1184', '1225'], ['1089', '1121', '1184', '1225'], 1),
  q('g3', 'ვინ არის კლასიკური ქართული ფილმის „ჯარისკაცის მამა“ მთავარი გმირის შემსრულებელი?', 'Who starred as the lead in the classic Georgian film "Father of a Soldier"?',
    ['სერგო ზაქარიაძე', 'რამაზ ჩხიკვაძე', 'დოდო აბაშიძე', 'ვასო გოძიაშვილი'], ['Sergo Zakariadze', 'Ramaz Chkhikvadze', 'Dodo Abashidze', 'Vaso Godziashvili'], 0),
  q('g4', 'რომელ ისტორიულ მხარეში მდებარეობს უშგულის თემი?', 'In which historical region of Georgia is Ushguli located?',
    ['ხევსურეთი', 'თუშეთი', 'ზემო სვანეთი', 'რაჭა'], ['Khevsureti', 'Tusheti', 'Upper Svaneti', 'Racha'], 2),
  q('g5', 'რომელი ქართული ანბანია ყველაზე ძველი ისტორიულად?', 'Which script is chronologically the oldest Georgian alphabet?',
    ['ნუსხური', 'მხედრული', 'ასომთავრული', 'ხუცური'], ['Nuskhuri', 'Mkhedruli', 'Asomtavruli', 'Khutsuri'], 2),
  q('g6', 'რომელ წელს მოაწერა ხელი ერეკლე II-მ გეორგიევსკის ტრაქტატს?', 'In what year did King Erekle II sign the Treaty of Georgievsk?',
    ['1762', '1783', '1795', '1801'], ['1762', '1783', '1795', '1801'], 1),
  q('g7', 'რომელი ქალაქია საქართველოს ვაზისა და მეღვინეობის მთავარი კახური ცენტრი (სადაც ბატონის ციხეა)?', 'Which Kakhetian town houses the Batonistsikhe Fortress?',
    ['სიღნაღი', 'თელავი', 'ყვარელი', 'გურჯაანი'], ['Sighnaghi', 'Telavi', 'Kvareli', 'Gurjaani'], 1),
  q('g8', 'ვინ დაწერა მოთხრობა „შუშანიკის წამება“ (V საუკუნე)?', 'Who wrote the 5th-century Georgian hagiography "Martyrdom of Shushanik"?',
    ['იოანე საბანისძე', 'იაკობ ცურტაველი', 'გიორგი მერჩულე', 'ბასილ ზარზმელი'], ['Ioane Sabanisdze', 'Iakob Tsurtaveli', 'Giorgi Merchule', 'Basil of Zarzma'], 1),
  q('g9', 'რომელი მწვერვალია საქართველოს უმაღლესი წერტილი (5,193 მ / 5,201 მ)?', 'Which peak is the highest point in Georgia?',
    ['მყინვარწვერი', 'შხარა', 'თეთნულდი', 'უშბა'], ['Mount Kazbek', 'Shkhara', 'Tetnuldi', 'Ushba'], 1),
  q('g10', 'რა ჰქვია იუნესკოს მემკვიდრეობაში შეტანილ ქართულ თიხის ჭურჭელს ღვინის დასაყენებლად?', 'What is the traditional UNESCO-listed Georgian clay vessel used for winemaking?',
    ['დოქი', 'ქვევრი', 'ჭური', 'მარანი'], ['Doki', 'Qvevri', 'Churi', 'Marani'], 1),
  q('g11', 'რომელი მდინარე ქმნის „შავი და თეთრი“ ტოტების შეერთებას ფასანაურში?', 'Which river famously joins as White and Black branches at Pasanauri?',
    ['თერგი', 'არაგვი', 'ალაზანი', 'იორი'], ['Tergi', 'Aragvi', 'Alazani', 'Iori'], 1),
  q('g12', 'ვინ დახატა „მეთევზე წითელ პერანგში“ და „აქტრისა მარგარიტა“?', 'Who painted "Fisherman in a Red Shirt" and "Actress Margarita"?',
    ['ლადო გუდიაშვილი', 'ნიკო ფიროსმანი', 'ელენე ახვლედიანი', 'დავით კაკაბაძე'], ['Lado Gudiashvili', 'Niko Pirosmani', 'Elene Akhvlediani', 'David Kakabadze'], 1),
  q('g13', 'რომელ ნაწარმოებში მოქმედებენ პერსონაჟები კვაჭი, ლუარსაბი და დარეჯანი? — უფრო ზუსტად: ლუარსაბ თათქარიძე რომელი ნაწარმოების გმირია?', 'In which Ilia Chavchavadze novella is Luarsab Tatkaridze the main character?',
    ['მგზავრის წერილები', 'კაცია-ადამიანი?!', 'ოთარაანთ ქვრივი', 'გლახის ნაამბობი'], ['Letters of a Traveler', 'Is a Man a Human?!', "Otar's Widow", 'A Beggar’s Story'], 1),
  q('g14', 'სად მდებარეობს ვარძიის კლდეში ნაკვეთი სამონასტრო კომპლექსი?', 'In which Georgian region is the Vardzia cave monastery located?',
    ['სამცხე-ჯავახეთი', 'შიდა ქართლი', 'იმერეთი', 'მცხეთა-მთიანეთი'], ['Samtskhe-Javakheti', 'Shida Kartli', 'Imereti', 'Mtskheta-Mtianeti'], 0),
  q('g15', 'ვინ არის კომპოზიტორი ოპერისა „აბესალომ და ეთერი“?', 'Who composed the Georgian opera "Abesalom and Eteri"?',
    ['ზაქარია ფალიაშვილი', 'დიმიტრი არაყიშვილი', 'მელიტონ ბალანჩივაძე', 'გია ყანჩელი'], ['Zakaria Paliashvili', 'Dimitri Arakishvili', 'Meliton Balanchivadze', 'Giya Kancheli'], 0),
  q('g16', 'რომელ ქალაქშია მსოფლიოში ერთ-ერთი უმოკლესი რკინიგზა? არა — საქართველოს რომელი ქალაქია „ოქროს საწმისის“ ლეგენდასთან დაკავშირებული (ძვ. ფაზისი)?', 'Which Georgian Black Sea city stands on the ancient Greek colony of Phasis?',
    ['ბათუმი', 'ფოთი', 'ქობულეთი', 'სოხუმი'], ['Batumi', 'Poti', 'Kobuleti', 'Sokhumi'], 1),
  q('g17', 'რომელი წელი აღინიშნება საქართველოს პირველი დემოკრატიული რესპუბლიკის დამოუკიდებლობის გამოცხადებად (26 მაისი)?', 'In what year did the First Democratic Republic of Georgia declare independence on May 26?',
    ['1917', '1918', '1921', '1991'], ['1917', '1918', '1921', '1991'], 1),
  q('g18', 'ვინ არის რომანის „დიდოსტატის კონსტანტინეს მარჯვენა“ ავტორი?', 'Who wrote the historical novel "The Right Hand of the Grand Master"?',
    ['მიხეილ ჯავახიშვილი', 'კონსტანტინე გამსახურდია', 'გრიგოლ რობაქიძე', 'ჭაბუა ამირეჯიბი'], ['Mikheil Javakhishvili', 'Konstantine Gamsakhurdia', 'Grigol Robakidze', 'Chabua Amirejibi'], 1),
  q('g19', 'რომელი ქართული მღვიმე მდებარეობს წყალტუბოსთან (ყოფილი ყუმისთავი)?', 'Which famous karst cave near Tskaltubo is named after a Titan?',
    ['სათაფლია', 'პრომეთეს მღვიმე', 'ნავენახევი', 'ოკაცე'], ['Sataplia', 'Prometheus Cave', 'Navenakhevi', 'Okatse'], 1),
  q('g20', 'რომელ კინორეჟისორს ეკუთვნის „ცისფერი მთები, ანუ დაუჯერებელი ამბავი“?', 'Who directed the satirical Georgian film classic "Blue Mountains"?',
    ['გიორგი დანელია', 'ელდარ შენგელაია', 'ოთარ იოსელიანი', 'თენგიზ აბულაძე'], ['Georgiy Daneliya', 'Eldar Shengelaia', 'Otar Iosseliani', 'Tengiz Abuladze'], 1),
  q('g21', 'საქართველოს მეფე ფარნავაზ I რომელი სამეფოს ფუძემდებლად ითვლება?', 'King Pharnavaz I is credited with founding which ancient Georgian kingdom?',
    ['კოლხეთი', 'ქართლი (იბერია)', 'ეგრისი', 'კახეთი'], ['Colchis', 'Iberia (Kartli)', 'Lazica (Egrisi)', 'Kakheti'], 1),
  q('g22', 'რომელ რეგიონში მდებარეობს გელათის მონასტერი (დაარსებული დავით აღმაშენებლის მიერ)?', 'Near which Georgian city is Gelati Monastery located?',
    ['მცხეთა', 'ქუთაისი', 'გორი', 'ახალციხე'], ['Mtskheta', 'Kutaisi', 'Gori', 'Akhaltsikhe'], 1),
  q('g23', '„სამოსელი პირველი“-ს ავტორი, სადაც მოქმედებს დომენიკო და კამორა:', 'Who wrote the acclaimed Georgian novel "The First Garment" (Samoseli Pirveli)?',
    ['ოთარ ჭილაძე', 'გურამ დოჩანაშვილი', 'ნოდარ დუმბაძე', 'ჯემალ ქარჩხაძე'], ['Otar Chiladze', 'Guram Dochanashvili', 'Nodar Dumbadze', 'Jemal Karchkhadze'], 1),
  q('g24', 'რომელი ტბაა საქართველოში ფართობით ყველაზე დიდი?', 'Which lake in Georgia is the largest by surface area?',
    ['რიწის ტბა', 'ფარავნის ტბა', 'პალიასტომი', 'ტაბაწყური'], ['Lake Ritsa', 'Lake Paravani', 'Lake Paliastomi', 'Lake Tabatskuri'], 1),
  q('g25', 'რომელ კინოფესტივალზე მოიპოვა თენგიზ აბულაძის ფილმმა „მონანიება“ ჟიურის სპეციალური გრან-პრი (1987)?', 'At which festival did Tengiz Abuladze’s "Repentance" win the Grand Prix in 1987?',
    ['ვენეცია', 'კანი', 'ბერლინი', 'ლოკარნო'], ['Venice', 'Cannes', 'Berlin', 'Locarno'], 1),
  q('g26', 'რომელი ქართული კერძის ტრადიციული შიგთავსია ნიგოზი, ნიორი, ქინძი და უცხო სუნელი?', 'What are walnuts, garlic, cilantro, and blue fenugreek the core base of in Georgian cuisine?',
    ['ხარჩო', 'ბაჟე / საცივი', 'მჭადი', 'ჩაქაფული'], ['Kharcho', 'Bazhe / Satsivi', 'Mchadi', 'Chakapuli'], 1),
  q('g27', 'ვინ შექმნა 1918 წელს გახსნილი თბილისის სახელმწიფო უნივერსიტეტის მთავარი დამფუძნებელი ჯგუფი (პირველი რექტორი — პეტრე მელიქიშვილი)?', 'Who was the primary historian-founder behind Tbilisi State University in 1918?',
    ['ივანე ჯავახიშვილი', 'ნიკო ნიკოლაძე', 'ექვთიმე თაყაიშვილი', 'დიმიტრი ყიფიანი'], ['Ivane Javakhishvili', 'Niko Nikoladze', 'Ekvtime Takaishvili', 'Dimitri Kipiani'], 0),
  q('g28', 'რომელი ქართველი მოღვაწე იყო ოქროს საგანძურის მცველი საფრანგეთში (1921–1945)?', 'Which Georgian scholar safeguarded Georgia’s national treasury in France from 1921 to 1945?',
    ['ექვთიმე თაყაიშვილი', 'იაკობ გოგებაშვილი', 'კორნელი კეკელიძე', 'სიმონ ჯანაშია'], ['Ekvtime Takaishvili', 'Iakob Gogebashvili', 'Korneli Kekelidze', 'Simon Janashia'], 0),
  q('g29', 'რა ქვია შოთა რუსთაველის პოემის „ვეფხისტყაოსანი“ ინდოელ გმირს?', 'Who is the Indian prince protagonist of Shota Rustaveli’s "The Knight in the Panther’s Skin"?',
    ['ავთანდილი', 'ტარიელი', 'ფრიდონი', 'როსტევანი'], ['Avtandil', 'Tariel', 'Phridon', 'Rostevan'], 1),
  q('g30', 'რომელ ქართულ ციფრს შეესაბამება ასომთავრული/ქართული ასო „მ“ (მანი) ანბანურ რიგში? — სხვა მარტივი/საინტერესო: რამდენი ასოა თანამედროვე ქართულ მხედრულ ანბანში?', 'How many letters are in the modern Georgian Mkhedruli alphabet?',
    ['30', '33', '35', '38'], ['30', '33', '35', '38'], 1),
];

export const GENERAL_KNOWLEDGE_QUESTIONS = [
  q('k1', 'მენდელეევის პერიოდულ სისტემაში რომელი ქიმიური ელემენტია აღნიშნული სიმბოლოთი „Au“?', 'Which chemical element has the symbol "Au" on the periodic table?',
    ['ვერცხლი', 'ოქრო', 'ალუმინი', 'არგონი'], ['Silver', 'Gold', 'Aluminum', 'Argon'], 1),
  q('k2', 'მზის სისტემის რომელი პლანეტა ბრუნავს ღერძის გარშემო საპირისპიროდ (მზე დასავლეთიდან ამოდის)?', 'Which planet in our solar system rotates backwards (retrograde) so the Sun rises in the west?',
    ['მარსი', 'ვენერა', 'იუპიტერი', 'ნეპტუნი'], ['Mars', 'Venus', 'Jupiter', 'Neptune'], 1),
  q('k3', 'რომელ ქალაქშია მსოფლიოში ცნობილი უძველესი „ჰაგია სოფია“?', 'In which city does the historic Hagia Sophia stand?',
    ['ათენი', 'სტამბოლი', 'რომი', 'ალექსანდრია'], ['Athens', 'Istanbul', 'Rome', 'Alexandria'], 1),
  q('k4', 'რა ჰქვია ხმელთაშუა ზღვისა და ატლანტის ოკეანის დამაკავშირებელ სრუტეს?', 'Which strait connects the Atlantic Ocean to the Mediterranean Sea?',
    ['ბოსფორი', 'გიბრალტარი', 'ჰორმუზი', 'მალაკა'], ['Bosphorus', 'Strait of Gibraltar', 'Strait of Hormuz', 'Strait of Malacca'], 1),
  q('k5', 'ვინ გამოიგონა პენიცილინი (1928 წელს)?', 'Who discovered penicillin in 1928?',
    ['ლუი პასტერი', 'ალექსანდრ ფლემინგი', 'რობერტ კოხი', 'ედვარდ ჯენერი'], ['Louis Pasteur', 'Alexander Fleming', 'Robert Koch', 'Edward Jenner'], 1),
  q('k6', 'რომელი ფილმი გახდა პირველი არაინგლისურენოვანი ფილმი, რომელმაც „ოსკარი“ მოიგო წლის საუკეთესო ფილმისთვის?', 'Which was the first non-English-language film to win the Oscar for Best Picture?',
    ['რომა (Roma)', 'პარაზიტი (Parasite)', 'ამელი', 'ცხოვრება მშვენიერია'], ['Roma', 'Parasite', 'Amélie', 'Life Is Beautiful'], 1),
  q('k7', 'ადამიანის ორგანიზმში რომელი ორგანო გამოიმუშავებს ინსულინს?', 'Which organ in the human body produces insulin?',
    ['ღვიძლი', 'პანკრეასი', 'თირკმელი', 'ელენთა'], ['Liver', 'Pancreas', 'Kidney', 'Spleen'], 1),
  q('k8', 'რომელმა ქვეყანამ აჩუქა ამერიკას თავისუფლების ქანდაკება (Statue of Liberty)?', 'Which country gifted the Statue of Liberty to the United States?',
    ['დიდი ბრიტანეთი', 'საფრანგეთი', 'ესპანეთი', 'ნიდერლანდები'], ['United Kingdom', 'France', 'Spain', 'Netherlands'], 1),
  q('k9', 'დაახლოებით რამდენ წუთში აღწევს მზის სინათლე დედამიწამდე?', 'Roughly how long does sunlight take to travel from the Sun to Earth?',
    ['8 წამში', '8 წუთში', '1 საათში', '24 საათში'], ['8 seconds', '8 minutes', '1 hour', '24 hours'], 1),
  q('k10', 'რომელ ოკეანეში მდებარეობს დედამიწის უღრმესი წერტილი — მარიანას ღარი?', 'In which ocean is the Mariana Trench, Earth’s deepest point, located?',
    ['ატლანტის', 'ინდოეთის', 'წყნარ ოკეანეში', 'ჩრდილოეთ ყინულოვან'], ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'], 2),
  q('k11', 'ვინ დაწერა ანტიუტოპიური რომანი „1984“?', 'Who wrote the dystopian novel "1984"?',
    ['ოლდოს ჰაქსლი', 'ჯორჯ ორუელი', 'რეი ბრედბერი', 'ჰერბერტ უელსი'], ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H.G. Wells'], 1),
  q('k12', 'რომელ წელს გაფრინდა იური გაგარინი კოსმოსში?', 'In what year did Yuri Gagarin become the first human in space?',
    ['1957', '1961', '1965', '1969'], ['1957', '1961', '1965', '1969'], 1),
  q('k13', 'დედამიწის ატმოსფეროში რომელი აირი შეადგენს დაახლოებით 78%-ს?', 'Which gas makes up roughly 78% of Earth’s atmosphere?',
    ['ჟანგბადი', 'აზოტი', 'ნახშირორჟანგი', 'წყალბადი'], ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], 1),
  q('k14', 'რომელი კომპანია დააფუძნა ჯეფ ბეზოსმა 1994 წელს როგორც ონლაინ წიგნების მაღაზია?', 'Which company did Jeff Bezos found in 1994 as an online bookstore?',
    ['eBay', 'Amazon', 'Shopify', 'PayPal'], ['eBay', 'Amazon', 'Shopify', 'PayPal'], 1),
  q('k15', 'რომელი ფილოსოფოსი იყო ალექსანდრე მაკედონელის მასწავლებელი?', 'Which Greek philosopher tutored Alexander the Great?',
    ['სოკრატე', 'პლატონი', 'არისტოტელე', 'პითაგორა'], ['Socrates', 'Plato', 'Aristotle', 'Pythagoras'], 2),
  q('k16', 'რომელი ქვეყნის დედაქალაქია კანბერა (და არა სიდნეი)?', 'Canberra is the capital of which country?',
    ['ახალი ზელანდია', 'ავსტრალია', 'კანადა', 'სამხრეთ აფრიკა'], ['New Zealand', 'Australia', 'Canada', 'South Africa'], 1),
  q('k17', 'რომელ ძველ იმპერიაში აშენდა მაჩუ-პიქჩუ (Machu Picchu)?', 'Which ancient civilization built Machu Picchu?',
    ['მაია', 'აცტეკები', 'ინკები', 'ოლმეკები'], ['Maya', 'Aztecs', 'Incas', 'Olmecs'], 2),
  q('k18', 'რომელი ფიზიკოსის სახელს უკავშირდება ფარდობითობის თეორია (E = mc²)?', 'Which physicist formulated the theory of relativity (E = mc²)?',
    ['ნიუტონი', 'მაქს პლანკი', 'ალბერტ აინშტაინი', 'ნილს ბორი'], ['Isaac Newton', 'Max Planck', 'Albert Einstein', 'Niels Bohr'], 2),
  q('k19', 'რამდენი კლავიში აქვს სტანდარტულ კონცერტულ როიალს / ფორტეპიანოს?', 'How many keys are on a standard full-size piano?',
    ['76', '84', '88', '92'], ['76', '84', '88', '92'], 2),
  q('k20', 'რომელი უდაბნოა ფართობით მსოფლიოში უდიდესი *ცხელი* უდაბნო?', 'Which is the largest hot desert in the world?',
    ['გობი', 'საჰარა', 'კალაჰარი', 'არაბეთის უდაბნო'], ['Gobi', 'Sahara', 'Kalahari', 'Arabian Desert'], 1),
  q('k21', 'ვინ დახატა „ვარსკვლავიანი ღამე“ (The Starry Night)?', 'Who painted "The Starry Night"?',
    ['კლოდ მონე', 'ვინსენტ ვან გოგი', 'პაბლო პიკასო', 'სალვადორ დალი'], ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Salvador Dalí'], 1),
  q('k22', 'HTTP პროტოკოლში რას ნიშნავს შეცდომის კოდი „404“?', 'What does HTTP status code 404 mean?',
    ['სერვერის შეცდომა', 'რესურსი ვერ მოიძებნა (Not Found)', 'აკრძალული წვდომა', 'წარმატებული მოთხოვნა'], ['Server Error', 'Not Found', 'Forbidden', 'Success'], 1),
  q('k23', 'რომელი ცხოველია ყველაზე დიდი ძუძუმწოვარი დედამიწაზე (და ისტორიაში)?', 'What is the largest mammal ever known to have lived on Earth?',
    ['აფრიკული სპილო', 'ლურჯი ვეშაპი', 'კაშალოტი', 'თეთრი ზვიგენი'], ['African Elephant', 'Blue Whale', 'Sperm Whale', 'Great White Shark'], 1),
  q('k24', 'რომელი ქვეყანა მდებარეობს ორ კონტინენტზე და აქვს ყველაზე მეტი კუნძული მსოფლიოში? არა — რომელი ქალაქი დგას ორ კონტინენტზე (ევროპა და აზია)?', 'Which famous city spans both Europe and Asia across a strait?',
    ['ათენი', 'სტამბოლი', 'ბუქარესტი', 'თესალონიკი'], ['Athens', 'Istanbul', 'Bucharest', 'Thessaloniki'], 1),
  q('k25', 'რამდენი კბილი აქვს ზრდასრულ ადამიანს სრულ კომპლექტში (სიბრძნის კბილების ჩათვლით)?', 'How many permanent teeth does a full adult set have (including wisdom teeth)?',
    ['28', '30', '32', '34'], ['28', '30', '32', '34'], 2),
  q('k26', 'ლოგიკა: 1-დან 100-მდე რიცხვების ჩაწერისას რამდენჯერ გვხვდება ციფრი „9“?', 'Logic: How many times does the digit "9" appear when writing integers from 1 to 100?',
    ['10-ჯერ', '11-ჯერ', '19-ჯერ', '20-ჯერ'], ['10 times', '11 times', '19 times', '20 times'], 3),
  q('k27', 'რომელი ლითონი არის თხევადი ოთახის ტემპერატურაზე?', 'Which metal is liquid at standard room temperature?',
    ['გალიუმი', 'ვერცხლისწყალი', 'ტყვია', 'კალა'], ['Gallium', 'Mercury', 'Lead', 'Tin'], 1),
  q('k28', 'კრისტოფერ ნოლანის რომელ ფილმში ეძებენ გმირები ახალ პლანეტას „გარგანტუას“ შავ ხვრელთან?', 'In which Christopher Nolan film do astronauts travel through a wormhole near Gargantua?',
    ['დასაწყისი (Inception)', 'ინტერსტელარი (Interstellar)', 'ტენეტი (Tenet)', 'მემენტო'], ['Inception', 'Interstellar', 'Tenet', 'Memento'], 1),
  q('k29', 'რა ჰქვია ხელსაწყოს, რომელიც ატმოსფერულ წნევას ზომავს?', 'What instrument measures atmospheric pressure?',
    ['ჰიგრომეტრი', 'ბარომეტრი', 'ანემომეტრი', 'თერმომეტრი'], ['Hygrometer', 'Barometer', 'Anemometer', 'Thermometer'], 1),
  q('k30', 'რომელი ქვეყნის ავტომობილის ბრენდია Volvo?', 'Which country originally founded the car brand Volvo?',
    ['გერმანია', 'შვედეთი', 'ნორვეგია', 'ფინეთი'], ['Germany', 'Sweden', 'Norway', 'Finland'], 1),
];

function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function photoLevelToMcq(lvl, allLevels, rng) {
  const pool = allLevels.filter((x) => x.word !== lvl.word);
  const sameTier = pool.filter((x) => x.tier === lvl.tier);
  const distSource = sameTier.length >= 6 ? sameTier : pool;
  const distractors = shuffleWithRng(distSource, rng).slice(0, 3);
  const rawOpts = [
    { id: `w_${lvl.id}`, ka: lvl.word, en: lvl.meaningEn ? `${lvl.word} (${lvl.meaningEn})` : lvl.word, isAns: true },
    ...distractors.map((d) => ({
      id: `w_${d.id}`,
      ka: d.word,
      en: d.meaningEn ? `${d.word} (${d.meaningEn})` : d.word,
      isAns: false,
    })),
  ];
  const opts = shuffleWithRng(rawOpts, rng);
  return {
    id: `photo_${lvl.id}`,
    type: 'photo4',
    prompt: { ka: 'რა სიტყვა აერთიანებს ამ 2 ფოტოს?', en: 'Which Georgian word connects both photos?' },
    photo1: lvl.photo1,
    photo2: lvl.photo2,
    options: opts.map(({ id, ka, en }) => ({ id, ka, en })),
    answerIdx: opts.findIndex((o) => o.isAns),
  };
}

function cloneSportItemForDuel(item, rng) {
  if (item.type === 'split3') {
    return {
      ...item,
      choices: shuffleWithRng(item.choices, rng),
    };
  }
  const tagged = item.options.map((o, idx) => ({ ...o, isAns: idx === item.answerIdx }));
  const shuffled = shuffleWithRng(tagged, rng);
  return {
    ...item,
    options: shuffled.map(({ id, ka, en }) => ({ id, ka, en })),
    answerIdx: shuffled.findIndex((o) => o.isAns),
  };
}

function cloneMcqForDuel(item, rng) {
  const tagged = item.options.map((o, idx) => ({ ...o, isAns: idx === item.answerIdx }));
  const shuffled = shuffleWithRng(tagged, rng);
  return {
    ...item,
    options: shuffled.map(({ id, ka, en }) => ({ id, ka, en })),
    answerIdx: shuffled.findIndex((o) => o.isAns),
  };
}

export function buildDuelDeck(topicId, count, seed, allPhotoLevels, sportsChallenges) {
  const rng = seededRng(Number(seed) || 123456);
  const deck = [];

  if (topicId === 'photos') {
    const picked = shuffleWithRng(allPhotoLevels, rng).slice(0, count);
    return picked.map((lvl) => photoLevelToMcq(lvl, allPhotoLevels, rng));
  }

  if (topicId === 'georgia') {
    const picked = shuffleWithRng(GEORGIA_CULTURE_QUESTIONS, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }

  if (topicId === 'general') {
    const picked = shuffleWithRng(GENERAL_KNOWLEDGE_QUESTIONS, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }

  if (topicId === 'football') {
    const splits = shuffleWithRng(sportsChallenges.filter((c) => c.type === 'split3'), rng).slice(0, 2);
    const others = shuffleWithRng(sportsChallenges.filter((c) => c.type !== 'split3'), rng).slice(0, count - splits.length);
    const merged = shuffleWithRng([...splits, ...others], rng).slice(0, count);
    return merged.map((item) => cloneSportItemForDuel(item, rng));
  }

  // 'mixed': Balanced variety across Photo Associations, Football/Sports, Georgia Culture, General Knowledge
  const pPool = shuffleWithRng(allPhotoLevels, rng);
  const sSplitPool = shuffleWithRng(sportsChallenges.filter((c) => c.type === 'split3'), rng);
  const sOtherPool = shuffleWithRng(sportsChallenges.filter((c) => c.type !== 'split3'), rng);
  const gPool = shuffleWithRng(GEORGIA_CULTURE_QUESTIONS, rng);
  const kPool = shuffleWithRng(GENERAL_KNOWLEDGE_QUESTIONS, rng);

  let pi = 0, ssi = 0, soi = 0, gi = 0, ki = 0;
  // Pattern rotates: Football(non-split) -> Photo -> Georgia -> General -> Football(split3 max 2) -> Photo -> Georgia -> General ...
  for (let slot = 0; slot < count; slot++) {
    const mod = slot % 4;
    if (mod === 0) {
      if ((slot === 4 || slot === 8) && ssi < sSplitPool.length) {
        deck.push(cloneSportItemForDuel(sSplitPool[ssi++], rng));
      } else if (soi < sOtherPool.length) {
        deck.push(cloneSportItemForDuel(sOtherPool[soi++], rng));
      }
    } else if (mod === 1 && pi < pPool.length) {
      deck.push(photoLevelToMcq(pPool[pi++], allPhotoLevels, rng));
    } else if (mod === 2 && gi < gPool.length) {
      deck.push(cloneMcqForDuel(gPool[gi++], rng));
    } else if (ki < kPool.length) {
      deck.push(cloneMcqForDuel(kPool[ki++], rng));
    }
  }
  return deck.slice(0, count);
}
