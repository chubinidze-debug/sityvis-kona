// Multi-topic Duel question bank (Georgia & Culture, General Knowledge, Mixed Deck Builder)

export const DUEL_TOPICS = [
  {
    id: 'mixed',
    icon: '🎲',
    ka: 'შერეული (ყველა)',
    en: 'Mixed (All Topics)',
    descKa: 'ფოტოები, ფეხბურთი, ფილმები, საქართველო და ზოგადი',
    descEn: 'Photos, Football, Movies, Georgia & General',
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
    id: 'movies',
    icon: '🎬',
    ka: 'ფილმები და სერიალები',
    en: 'Movies & TV Series',
    descKa: 'ოსკარები, ლეგენდარული კინო, ჰიტ-სერიალები და გმირები',
    descEn: 'Oscars, Iconic Cinema, Hit TV Series & Characters',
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
    descKa: 'მეცნიერება, მსოფლიო, გამოგონებები, ლოგიკა',
    descEn: 'Science, World History, Inventions, Logic',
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
  q('g13', 'ილია ჭავჭავაძის რომელ ნაწარმოებშია მთავარი გმირი ლუარსაბ თათქარიძე?', 'In which Ilia Chavchavadze novella is Luarsab Tatkaridze the main character?',
    ['მგზავრის წერილები', 'კაცია-ადამიანი?!', 'ოთარაანთ ქვრივი', 'გლახის ნაამბობი'], ['Letters of a Traveler', 'Is a Man a Human?!', "Otar's Widow", 'A Beggar’s Story'], 1),
  q('g14', 'სად მდებარეობს ვარძიის კლდეში ნაკვეთი სამონასტრო კომპლექსი?', 'In which Georgian region is the Vardzia cave monastery located?',
    ['სამცხე-ჯავახეთი', 'შიდა ქართლი', 'იმერეთი', 'მცხეთა-მთიანეთი'], ['Samtskhe-Javakheti', 'Shida Kartli', 'Imereti', 'Mtskheta-Mtianeti'], 0),
  q('g15', 'ვინ არის კომპოზიტორი ოპერისა „აბესალომ და ეთერი“?', 'Who composed the Georgian opera "Abesalom and Eteri"?',
    ['ზაქარია ფალიაშვილი', 'დიმიტრი არაყიშვილი', 'მელიტონ ბალანჩივაძე', 'გია ყანჩელი'], ['Zakaria Paliashvili', 'Dimitri Arakishvili', 'Meliton Balanchivadze', 'Giya Kancheli'], 0),
  q('g16', 'საქართველოს შავიზღვისპირა რომელი ქალაქია აგებული უძველესი კოლხური ფაზისის ადგილზე?', 'Which Georgian Black Sea city stands on the ancient Greek colony of Phasis?',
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
  q('g30', 'რამდენი ასოა თანამედროვე ქართულ მხედრულ ანბანში?', 'How many letters are in the modern Georgian Mkhedruli alphabet?',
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
  q('k24', 'რომელი ცნობილი მეგაპოლისი მდებარეობს ერთდროულად ორ კონტინენტზე — ევროპასა და აზიაში?', 'Which famous city spans both Europe and Asia across a strait?',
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

export const MOVIES_SERIES_QUESTIONS = [
  q('m1', '🎬 „ნათლიაში“ (The Godfather) ვის ეკუთვნის ცნობილი ფრაზა: „შემოთავაზებას გავუკეთებ, რომელზეც უარს ვერ იტყვის“?', '🎬 In "The Godfather", who says "I’m gonna make him an offer he can’t refuse"?',
    ['მაიკლ კორლეონე', 'ვიტო კორლეონე', 'სონი კორლეონე', 'ტომ ჰეიგენი'], ['Michael Corleone', 'Vito Corleone', 'Sonny Corleone', 'Tom Hagen'], 1),
  q('m2', '🎬 ფილმ „დასაწყისში“ (Inception) რა ნივთია დომ კობის (დიკაპრიოს) ტოტემი?', '🎬 In "Inception", what object is Dom Cobb’s personal totem?',
    ['ოქროს საათი', 'მეტალის ბზრიალა', 'სათამაშო კამათელი', 'ჭადრაკის ფიგურა'], ['Gold pocket watch', 'Metal spinning top', 'Loaded die', 'Chess piece'], 1),
  q('m3', '🎬 „მატრიცაში“ (The Matrix) მორფეუსი ნეოს სიმართლის გასაგებად რომელი ფერის აბს სთავაზობს?', '🎬 In "The Matrix", which pill does Morpheus offer Neo to show him the truth?',
    ['ლურჯი აბი', 'წითელი აბი', 'მწვანე აბი', 'თეთრი აბი'], ['Blue pill', 'Red pill', 'Green pill', 'White pill'], 1),
  q('m4', '🎬 რა არის ფილმ „მებრძოლთა კლუბის“ (Fight Club) პირველი და მეორე წესი?', '🎬 What are the first and second rules of "Fight Club"?',
    ['იბრძოლე ფეხსაცმლის გარეშე', 'არავის უთხრა მებრძოლთა კლუბზე', 'მხოლოდ ორი კაცი რინგზე', 'არ წააგო ღამით'], ['Fight without shoes', 'Do not talk about Fight Club', 'Only two guys to a fight', 'Never quit early'], 1),
  q('m5', '🎬 „გაქცევა შოუშენკიდან“-ში სად მალავს ენდი დიუფრეინი კედლის გასათხრელ ჩაქუჩს?', '🎬 In "The Shawshank Redemption", where does Andy Dufresne hide his rock hammer?',
    ['ლეიბის ქვეშ', 'ბიბლიის ფურცლებში', 'ჭადრაკის დაფაში', 'ფეხსაცმლის ყუთში'], ['Under his mattress', 'Inside a hollowed-out Bible', 'Inside a chess board', 'In a shoe box'], 1),
  q('m6', '🎬 „ბნელ რაინდში“ (The Dark Knight) ვის მოუტანა ჯოკერის როლმა სიკვდილის შემდგომი ოსკარი?', '🎬 Who won a posthumous Oscar for playing the Joker in "The Dark Knight"?',
    ['ხოაკინ ფენიქსი', 'ჰით ლეჯერი', 'ჯარედ ლეტო', 'ჯეკ ნიკოლსონი'], ['Joaquin Phoenix', 'Heath Ledger', 'Jared Leto', 'Jack Nicholson'], 1),
  q('m7', '🎬 კვენტინ ტარანტინოს „მაკულატურაში“ (Pulp Fiction) რა დევს საიდუმლო ჩემოდანში ეკრანზე?', '🎬 In "Pulp Fiction", how is the inside of Marsellus Wallace’s mysterious briefcase shown?',
    ['ბრილიანტები ჩანს', 'მხოლოდ ოქროსფერი ნათება', 'ფულის დასტები', 'ძველი საათი'], ['Diamonds visible', 'Only a golden glow', 'Stacks of cash', 'An antique watch'], 1),
  q('m8', '🎬 რომელი რეჟისორის ფილმმა „პარაზიტი“ მოიგო 4 ოსკარი 2020 წელს?', '🎬 Who directed "Parasite", winner of 4 Academy Awards including Best Picture?',
    ['პარკ ჩან-ვუკი', 'ბონგ ჯუნ-ჰო', 'ჰაიაო მიაძაკი', 'ვონგ კარ-ვაი'], ['Park Chan-wook', 'Bong Joon-ho', 'Hayao Miyazaki', 'Wong Kar-wai'], 1),
  q('m9', '🎬 „ინტერსტელარში“ (Interstellar) რომელ პლანეტაზე უდრის 1 საათი დედამიწის 7 წელს?', '🎬 In "Interstellar", on which planet does 1 hour equal 7 Earth years?',
    ['მანის პლანეტა', 'მილერის წყლის პლანეტა', 'ედმუნდსის პლანეტა', 'კუპერის სადგური'], ['Mann’s planet', 'Miller’s ocean planet', 'Edmunds’ planet', 'Cooper Station'], 1),
  q('m10', '🎬 „ოპენჰაიმერში“ (2023) ვინ შეასრულა ჯ. რობერტ ოპენჰაიმერის მთავარი როლი?', '🎬 Who starred as J. Robert Oppenheimer in Christopher Nolan’s "Oppenheimer"?',
    ['რობერტ დაუნი უმცროსი', 'კილიან მერფი', 'მეტ დეიმონი', 'რამი მალეკი'], ['Robert Downey Jr.', 'Cillian Murphy', 'Matt Damon', 'Rami Malek'], 1),
  q('m11', '🎬 „ბეჭდების მბრძანებლის“ რომელ ნაწილმა მოიგო 11-დან 11-ვე ნომინირებული ოსკარი?', '🎬 Which "Lord of the Rings" film swept all 11 Oscars it was nominated for?',
    ['ბეჭდის საძმო', 'ორი ციხე-კოშკი', 'მეფის დაბრუნება', 'ჰობიტი'], ['Fellowship of the Ring', 'The Two Towers', 'The Return of the King', 'The Hobbit'], 2),
  q('m12', '🎬 „გლადიატორში“ რა ჰქვია რასელ ქროუს პერსონაჟს („მე მქვია ...“)?', '🎬 In "Gladiator", what is Russell Crowe’s general named?',
    ['ტრაიანე', 'მაქსიმუს დეციმუს მერიდიუსი', 'კომოდუსი', 'პროქსიმო'], ['Trajan', 'Maximus Decimus Meridius', 'Commodus', 'Proximo'], 1),
  q('m13', '🎬 „კრავთა დუმილში“ სულ რამდენი წუთი ჩანს ეკრანზე ოსკაროსანი ჰანიბალ ლექტერი (ენტონი ჰოპკინსი)?', '🎬 Roughly how much screentime did Anthony Hopkins have to win Best Actor in "The Silence of the Lambs"?',
    ['დაახლ. 16 წუთი', 'დაახლ. 45 წუთი', 'დაახლ. 70 წუთი', 'დაახლ. 95 წუთი'], ['Around 16 minutes', 'Around 45 minutes', 'Around 70 minutes', 'Around 95 minutes'], 0),
  q('m14', '🎬 ფილმ „ფორესტ გამპში“ რა ქვია ფორესტის კრევეტების გემს?', '🎬 In "Forrest Gump", what does Forrest name his shrimp boat?',
    ['ბაბა (Bubba)', 'ჯენი (Jenny)', 'ალაბამა', 'დანი (Dan)'], ['Bubba', 'Jenny', 'Alabama', 'Dan'], 1),
  q('m15', '🎬 „ტიტანიკში“ (1997) რამდენი ოსკარი მოიპოვა ფილმმა (რეკორდი გაიმეორა)?', '🎬 How many Oscars did James Cameron’s "Titanic" (1997) win?',
    ['8', '9', '11', '13'], ['8', '9', '11', '13'], 2),
  q('m16', '🎬 „ჰარი პოტერში“ რომელი ბაქნიდან გადის ჰოგვორტს-ექსპრესი ლონდონში?', '🎬 In "Harry Potter", from which platform does the Hogwarts Express depart?',
    ['ბაქანი 7 ½', 'ბაქანი 9 ¾', 'ბაქანი 10 ¼', 'ბაქანი 13'], ['Platform 7 ½', 'Platform 9 ¾', 'Platform 10 ¼', 'Platform 13'], 1),
  q('m17', '🎬 „კარიბის ზღვის მეკობრეებში“ რა ჰქვია კაპიტან ჯეკ ბეღურას ლეგენდარულ გემს?', '🎬 In "Pirates of the Caribbean", what is Captain Jack Sparrow’s ship called?',
    ['მფრინავი ჰოლანდიელი', 'შავი მარგალიტი', 'დედოფალ ანას შურისძიება', 'ინტერსეპტორი'], ['Flying Dutchman', 'The Black Pearl', 'Queen Anne’s Revenge', 'The Interceptor'], 1),
  q('m18', '🎬 ფილმ „დიუნში“ (Dune) რომელი უდაბნოს პლანეტიდან მოიპოვებენ „სანელებელს“ (Spice)?', '🎬 In "Dune", on which desert planet is the precious Spice Melange harvested?',
    ['კალადანი', 'არაკისი', 'გიდი პრაიმი', 'ტატუინი'], ['Caladan', 'Arrakis', 'Giedi Prime', 'Tatooine'], 1),
  q('m19', '🎬 „ავატარში“ (2009) რა ჰქვია პლანეტას/მთვარეს, სადაც ნავის ტომი ცხოვრობს?', '🎬 In James Cameron’s "Avatar", what is the habitable moon home to the Na’vi called?',
    ['ელისიუმი', 'პანდორა', 'არაკისი', 'კრიპტონი'], ['Elysium', 'Pandora', 'Arrakis', 'Krypton'], 1),
  q('m20', '🎬 „ჯოკერში“ (2019) რა პროფესიით მუშაობს ართურ ფლეკი ფილმის დასაწყისში?', '🎬 In "Joker" (2019), what is Arthur Fleck’s day job at the start of the film?',
    ['ტაქსის მძღოლი', 'დაქირავებული კლოუნი', 'ბიბლიოთეკარი', 'საგაზეთო ჟურნალისტი'], ['Taxi driver', 'Party & sign-spinning clown', 'Librarian', 'Newspaper reporter'], 1),
  q('m21', '🎬 ლეგენდარულ ქართულ ფილმში „შერეკილები“ ვის ეკუთვნის ფრაზა: „სიყვარული ვერტიკალურია და თანაც ბრუნვადი!“?', '🎬 Who directed the cult Georgian sci-fi comedy "The Eccentrics" (Sherekilebi)?',
    ['გიორგი დანელია', 'ელდარ შენგელაია', 'ოთარ იოსელიანი', 'თენგიზ აბულაძე'], ['Georgiy Daneliya', 'Eldar Shengelaia', 'Otar Iosseliani', 'Tengiz Abuladze'], 1),
  q('m22', '🎬 ქართულ ფილმ „მიმინოში“ რა ვერტმფრენზე და თვითმფრინავზე მუშაობს ვალიკო მიზანდარი?', '🎬 In "Mimino", what is the nickname & profession of Vakhtang Kikabidze’s hero?',
    ['მეზღვაური (კაპიტანი)', 'მფრინავი („მიმინო“)', 'მეღვინე', 'მხატვარი'], ['Sea captain', 'Helicopter & airline pilot', 'Winemaker', 'Painter'], 1),

  // TV Series (m23..m40)
  q('m23', '📺 სერიალ „Breaking Bad“-ში რა მეტსახელს ირქმევს უოლტერ უაიტი?', '📺 In "Breaking Bad", what alias does Walter White adopt?',
    ['აინშტაინი', 'ჰაიზენბერგი', 'პლანკი', 'კაპონე'], ['Einstein', 'Heisenberg', 'Planck', 'Capone'], 1),
  q('m24', '📺 „სამეფო კარის თამაშებში“ (Game of Thrones) რომელი საგვარეულოს დევიზია „ზამთარი მოდის“ (Winter Is Coming)?', '📺 In "Game of Thrones", which House’s words are "Winter Is Coming"?',
    ['ლანისტერები', 'სტარკები', 'ტარგარიენები', 'ბარათეონები'], ['House Lannister', 'House Stark', 'House Targaryen', 'House Baratheon'], 1),
  q('m25', '📺 „Stranger Things“-ში რა ჰქვია პატარა ქალაქს, სადაც უცნაური მოვლენები ხდება?', '📺 In "Stranger Things", what is the name of the Indiana town where events unfold?',
    ['დერი (Derry)', 'ჰოკინსი (Hawkins)', 'ტვინ პიქსი', 'კასლ როკი'], ['Derry', 'Hawkins', 'Twin Peaks', 'Castle Rock'], 1),
  q('m26', '📺 „Peaky Blinders“-ში რომელ ბრიტანულ ქალაქში მოქმედებს ტომას შელბის ბანდა?', '📺 In "Peaky Blinders", which English city is the Shelby family’s stronghold?',
    ['მანჩესტერი', 'ლივერპული', 'ბირმინგემი', 'ლონდონი'], ['Manchester', 'Liverpool', 'Birmingham', 'London'], 2),
  q('m27', '📺 „ქაღალდის სახლში“ (Money Heist) ვის საპატივსაცემოდ არიან შერჩეული მძარცველების სახელები?', '📺 In "Money Heist" (La Casa de Papel), what do the robbers use as codenames?',
    ['ცნობილი მხატვრების', 'მსოფლიოს ქალაქების', 'ქიმიური ელემენტების', 'საფეხბურთო კლუბების'], ['Famous painters', 'World cities', 'Chemical elements', 'Football clubs'], 1),
  q('m28', '📺 „Squid Game“-ში რამდენი მოთამაშე ერთვება თამაშში თავიდანვე?', '📺 In "Squid Game" (Season 1), how many players start the deadly competition?',
    ['100', '256', '456', '500'], ['100', '256', '456', '500'], 2),
  q('m29', '📺 სერიალ „Friends“-ში რა ქვია მთავარი გმირების საყვარელ კაფეს?', '📺 In "Friends", what is the name of the gang’s favorite Manhattan coffee house?',
    ['MacLaren’s', 'Central Perk', 'Luke’s Diner', 'Monk’s Café'], ['MacLaren’s', 'Central Perk', 'Luke’s Diner', 'Monk’s Café'], 1),
  q('m30', '📺 BBC-ის სერიალ „Sherlock“-ში ვინ ასრულებს შერლოკ ჰოლმსის როლს?', '📺 Who stars as Sherlock Holmes in the BBC series "Sherlock"?',
    ['ტომ ჰიდლსტონი', 'ბენედიქტ კამბერბეჩი', 'მარტინ ფრიმენი', 'დევიდ ტენანტი'], ['Tom Hiddleston', 'Benedict Cumberbatch', 'Martin Freeman', 'David Tennant'], 1),
  q('m31', '📺 HBO-ს მინისერიალ „ჩერნობილში“ (2019) რომელი მეცნიერი იძიებს კატასტროფას ბორის შჩერბინასთან ერთად?', '📺 In HBO’s "Chernobyl", which Soviet scientist investigates the disaster alongside Boris Shcherbina?',
    ['ანდრეი სახაროვი', 'ვალერი ლეგასოვი', 'იგორ კურჩატოვი', 'ანატოლი დიატლოვი'], ['Andrei Sakharov', 'Valery Legasov', 'Igor Kurchatov', 'Anatoly Dyatlov'], 1),
  q('m32', '📺 „სოპრანოს კლანში“ (The Sopranos) რა ქვია ტონი სოპრანოს ფსიქიატრს?', '📺 In "The Sopranos", what is Tony Soprano’s psychiatrist named?',
    ['დოქტორი ჯენიფერ მელფი', 'კარმელა სოპრანო', 'ადრიანა ლა სერვა', 'ჯანის სოპრანო'], ['Dr. Jennifer Melfi', 'Carmela Soprano', 'Adriana La Cerva', 'Janice Soprano'], 0),
  q('m33', '📺 „Prison Break“-ში სად იხატავს მაიკლ სკოფილდი ფოქს-რივერის ციხის გეგმას?', '📺 In "Prison Break", how does Michael Scofield smuggle the Fox River prison blueprints inside?',
    ['წიგნის ყდაში', 'საკუთარ სხეულზე ტატუში', 'საათის მექანიზმში', 'წერილების კოდში'], ['Inside a book cover', 'Tattooed across his body', 'Inside a wristwatch', 'Coded in letters'], 1),
  q('m34', '📺 „Better Call Saul“-ში რა არის სოლ გუდმანის ნამდვილი სახელი და გვარი?', '📺 In "Better Call Saul", what is Saul Goodman’s real birth name?',
    ['ჰოვარდ ჰემლინი', 'ჯიმი მაკგილი', 'ჩაკ მაკვილი', 'გას ფრინგი'], ['Howard Hamlin', 'Jimmy McGill', 'Chuck McGill', 'Gus Fring'], 1),
  q('m35', '📺 გერმანულ sci-fi სერიალ „Dark“-ში რამდენ წელიწადში ერთხელ მეორდება დროის ციკლი ვინდენში?', '📺 In the German Netflix series "Dark", how many years apart is each time cycle?',
    ['11 წელი', '25 წელი', '33 წელი', '50 წელი'], ['11 years', '25 years', '33 years', '50 years'], 2),
  q('m36', '📺 „ვიკინგებში“ (Vikings) რა ქვია მთავარ გმირს, რომელიც პირველ სეზონებში დასავლეთით ინგლისში მიცურავს?', '📺 In "Vikings", who is the Norse farmer-turned-king leading the first raids west to England?',
    ['ბიორნ აირონსაიდი', 'რაგნარ ლოდბროკი', 'აივარ უძვლო', 'როლო'], ['Bjorn Ironside', 'Ragnar Lothbrok', 'Ivar the Boneless', 'Rollo'], 1),
  q('m37', '📺 „ექიმ ჰაუსში“ (House M.D.) რა არის გრეგორი ჰაუსის მთავარი ცხოვრებისეული წესი?', '📺 What is Dr. Gregory House’s famous catchphrase in "House M.D."?',
    ['„დრო ყველაფერს კურნავს“', '„ყველა იტყუება“ (Everybody lies)', '„არასოდეს დანებდე“', '„ანალიზი არ ცდება“'], ['Time heals all', 'Everybody lies', 'Never surrender', 'Labs don’t err'], 1),
  q('m38', '📺 „დაკარგულებში“ (Lost) რომელი რეისის თვითმფრინავი ვარდება იდუმალ კუნძულზე?', '📺 In "Lost", which Oceanic Airlines flight crashes on the mysterious island?',
    ['Flight 370', 'Flight 815', 'Flight 108', 'Flight 404'], ['Flight 370', 'Flight 815', 'Flight 108', 'Flight 404'], 1),
  q('m39', '📺 ამერიკულ „The Office“-ში რა პროდუქტს ყიდის კომპანია Dunder Mifflin?', '📺 What product does Dunder Mifflin sell in "The Office" (US)?',
    ['პრინტერებს', 'ქაღალდს', 'საკანცელარიო ავეჯს', 'ყავას'], ['Printers', 'Paper', 'Office furniture', 'Coffee'], 1),
  q('m40', '📺 „მხედვარში“ (The Witcher) რა მასალის ხმალს იყენებს გერალტი მონსტრების წინააღმდეგ?', '📺 In "The Witcher", what type of sword does Geralt of Rivia specifically draw for monsters?',
    ['მეტეორიტის ფოლადს', 'ვერცხლის ხმალს', 'ოქროს ხმალს', 'ობსიდიანის ხანჯალს'], ['Meteorite steel', 'Silver sword', 'Gold sword', 'Obsidian blade'], 1),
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

  if (topicId === 'movies') {
    const picked = shuffleWithRng(MOVIES_SERIES_QUESTIONS, rng).slice(0, count);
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

  // 'mixed': Balanced variety across Football, Movies & Series, Photo Associations, Georgia Culture, General Knowledge
  const pPool = shuffleWithRng(allPhotoLevels, rng);
  const mPool = shuffleWithRng(MOVIES_SERIES_QUESTIONS, rng);
  const sSplitPool = shuffleWithRng(sportsChallenges.filter((c) => c.type === 'split3'), rng);
  const sOtherPool = shuffleWithRng(sportsChallenges.filter((c) => c.type !== 'split3'), rng);
  const gPool = shuffleWithRng(GEORGIA_CULTURE_QUESTIONS, rng);
  const kPool = shuffleWithRng(GENERAL_KNOWLEDGE_QUESTIONS, rng);

  let pi = 0, mi = 0, ssi = 0, soi = 0, gi = 0, ki = 0;
  for (let slot = 0; slot < count; slot++) {
    const mod = slot % 5;
    if (mod === 0) {
      if ((slot === 5 || slot === 10) && ssi < sSplitPool.length) {
        deck.push(cloneSportItemForDuel(sSplitPool[ssi++], rng));
      } else if (soi < sOtherPool.length) {
        deck.push(cloneSportItemForDuel(sOtherPool[soi++], rng));
      }
    } else if (mod === 1 && mi < mPool.length) {
      deck.push(cloneMcqForDuel(mPool[mi++], rng));
    } else if (mod === 2 && pi < pPool.length) {
      deck.push(photoLevelToMcq(pPool[pi++], allPhotoLevels, rng));
    } else if (mod === 3 && gi < gPool.length) {
      deck.push(cloneMcqForDuel(gPool[gi++], rng));
    } else if (ki < kPool.length) {
      deck.push(cloneMcqForDuel(kPool[ki++], rng));
    }
  }
  return deck.slice(0, count);
}
