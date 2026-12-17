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
  // [TEMP_TURKISH_START]
  {
    id: 'turkish',
    icon: '🧿',
    ka: 'თურქული სერიალები',
    en: 'Turkish TV Series',
    descKa: 'დიდებული საუკუნე, შავი სიყვარული, ეზელი, ჩუკური და სხვა',
    descEn: 'Magnificent Century, Endless Love, Ezel, Çukur & more',
  },
  // [TEMP_TURKISH_END]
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
  q('g31', 'რომელ საუკუნეში დაიწერა შოთა რუსთაველის პოემა „ვეფხისტყაოსანი“?', 'In which century was Shota Rustaveli’s "The Knight in the Panther’s Skin" written?',
    ['X საუკუნე', 'XII საუკუნე', 'XIV საუკუნე', 'XVI საუკუნე'], ['10th century', '12th century', '14th century', '16th century'], 1),
  q('g32', 'რომელი ქართული მონასტერი აშენდა VI საუკუნეში მცხეთის თავზე (მტკვრისა და არაგვის შესართავის ხედით)?', 'Which 6th-century Georgian monastery overlooks Mtskheta and the river confluence?',
    ['გელათი', 'ჯვრის მონასტერი', 'ალავერდი', 'შიომღვიმე'], ['Gelati', 'Jvari Monastery', 'Alaverdi', 'Shiomghvime'], 1),
  q('g33', 'რომელ ქართულ მთიან რეგიონს უკავშირდება ცეკვა „ხორუმი“ წარმოშობით?', 'Which Georgian historical region is the war dance "Khorumi" originally from?',
    ['კახეთი', 'აჭარა / გურია', 'ქართლი', 'რაჭა'], ['Kakheti', 'Adjara / Guria', 'Kartli', 'Racha'], 1),
  q('g34', 'რომელი ქართველი პოეტი დაიბადა ჩარგალში (ფშავში) და დაწერა „ალუდა ქეთელაური“?', 'Which Georgian poet born in Chargali wrote "Aluda Ketelauri" and "Host and Guest"?',
    ['აკაკი წერეთელი', 'ვაჟა-ფშაველა', 'გალაკტიონ ტაბიძე', 'ნიკოლოზ ბარათაშვილი'], ['Akaki Tsereteli', 'Vazha-Pshavela', 'Galaktion Tabidze', 'Nikoloz Baratashvili'], 1),
  q('g35', 'რომელ წელს გადავიდა დედაქალაქი მცხეთიდან თბილისში (დასრულდა დაჩის მეფობისას)?', 'Which king initiated moving Georgia’s capital from Mtskheta to Tbilisi?',
    ['ფარნავაზ I', 'ვახტანგ გორგასალი', 'დავით აღმაშენებელი', 'გიორგი ბრწყინვალე'], ['Pharnavaz I', 'Vakhtang Gorgasali', 'David the Builder', 'George V the Brilliant'], 1),
  q('g36', 'რომელი წითელი ყურძნის ჯიშია კახეთის მთავარი და უძველესი სავიზიტო ბარათი?', 'Which indigenous red grape variety is Kakheti’s signature dry wine grape?',
    ['უსახელოური', 'საფერავი', 'ალექსანდროული', 'ცოლიკოური'], ['Usakhelauri', 'Saperavi', 'Aleksandrouli', 'Tsolikouri'], 1),
  q('g37', 'ვინ დაწერა რომანი „დათა თუთაშხია“?', 'Who authored the epic Georgian novel "Data Tutashkhia"?',
    ['ნოდარ დუმბაძე', 'ჭაბუა ამირეჯიბი', 'კონსტანტინე გამსახურდია', 'რევაზ ინანიშვილი'], ['Nodar Dumbadze', 'Chabua Amirejibi', 'Konstantine Gamsakhurdia', 'Revaz Inanishvili'], 1),
  q('g38', 'რომელ ისტორიულ მხარეში მდებარეობს შატილი და მუცო?', 'In which highland Georgian region are the stone fortress-villages Shatili and Mutso located?',
    ['სვანეთი', 'ხევსურეთი', 'თუშეთი', 'ხევი'], ['Svaneti', 'Khevsureti', 'Tusheti', 'Khevi'], 1),
  q('g39', 'რა ჰქვია თბილისის ძველ აბანოთუბნის მიმდებარე კანიონში არსებულ ჩანჩქერს?', 'What is the canyon waterfall behind Tbilisi’s Abanotubani sulfur baths called?',
    ['მარტვილის ჩანჩქერი', 'ლეღვთახევის ჩანჩქერი', 'მახუნცეთი', 'დაშბაში'], ['Martvili Falls', 'Leghvtakhevi Waterfall', 'Makhuntseti', 'Dashbashi'], 1),
  q('g40', 'რომელმა ქართველმა მხატვარმა შექმნა თბილისის ოპერისა და ბალეტის თეატრის ცნობილი ფარდა (1977)?', 'Which Georgian artist designed famous stage works and painted nostalgic Old Tbilisi scenes?',
    ['სერგო ქობულაძე', 'ლადო გუდიაშვილი', 'ელენე ახვლედიანი', 'ირაკლი თოიძე'], ['Sergo Kobuladze', 'Lado Gudiashvili', 'Elene Akhvlediani', 'Irakli Toidze'], 0),
  q('g41', 'რომელი კომპოზიტორი არის საქართველოს ეროვნული ჰიმნის „თავისუფლება“ მუსიკის ავტორი (ფალიაშვილის მოტივებზე)?', 'Which composer adapted Zakaria Paliashvili’s themes for Georgia’s national anthem "Tavisupleba"?',
    ['გია ყანჩელი', 'იოსებ კეჭაყმაძე', 'ბიძინა კვერნაძე', 'სულხან ცინცაძე'], ['Giya Kancheli', 'Ioseb Kechakmadze', 'Bidzina Kvernadze', 'Sulkhan Tsintsadze'], 1),
  q('g42', 'რომელ ქართულ მღვიმეშია აღმოჩენილი დინოზავრის გაქვავებული ნაკვალევი?', 'In which Georgian reserve near Kutaisi are preserved dinosaur footprints found?',
    ['პრომეთეს მღვიმე', 'სათაფლია', 'ოკაცეს კანიონი', 'ბოდორნა'], ['Prometheus Cave', 'Sataplia Nature Reserve', 'Okatse Canyon', 'Bodorna'], 1),
  q('g43', 'რა ეწოდება კახურ „სნიკერსს“ — ყურძნის წვენის ფელამუშში ამოვლებულ ნიგვზის ასხმას იმერეთში?', 'What is walnut-threaded grape sweet Churchkhela traditionally called in Imereti and Western Georgia?',
    ['ფელამუში', 'ჯანჯუხა', 'გოზინაყი', 'ტყლაპი'], ['Pelamushi', 'Janjukha', 'Gozinaki', 'Tklapi'], 1),
  q('g44', 'რომელი ქართველი მეფე ატარებდა წოდებას „მეფეთ მეფე“ და გააერთიანა საქართველო XI საუკუნის დასაწყისში?', 'Who was the first king of a unified Kingdom of Georgia around 1008?',
    ['დავით III კურაპალატი', 'ბაგრატ III', 'გიორგი I', 'ბაგრატ IV'], ['David III Kuropalates', 'Bagrat III', 'George I', 'Bagrat IV'], 1),
  q('g45', 'რომელ ქართულ სიმღერას გაგზავნა ნასამ კოსმოსში „ვოიაჯერის“ ოქროს ფირფიტაზე (1977)?', 'Which Georgian polyphonic song was included on NASA’s Voyager Golden Record in 1977?',
    ['სულიკო', 'ჩაკრულო', 'მრავალჟამიერი', 'შენ ხარ ვენახი'], ['Suliko', 'Chakrulo', 'Mravalzhamieri', 'Shen Khar Venakhi'], 1),
  q('g46', 'რა ქვია ნოდარ დუმბაძის რომანს, სადაც ბებია ოლღა, ილიკო და ილარიონი მოქმედებენ?', 'What is Nodar Dumbadze’s beloved novel featuring Zurikela, Olga, Iliko, and Ilarion?',
    ['მზიანი ღამე', 'მე, ბებია, ილიკო და ილარიონი', 'თეთრი ბაირაღები', 'კუკარაჩა'], ['Sunny Night', 'Me, Grandma, Iliko and Ilarion', 'The White Flags', 'Kukaracha'], 1),
  q('g47', 'რომელ ქალაქში დგას XI საუკუნის ბაგრატის ტაძარი?', 'In which Georgian city does the 11th-century Bagrati Cathedral overlook the Rioni River?',
    ['გორი', 'ქუთაისი', 'ზუგდიდი', 'ბათუმი'], ['Gori', 'Kutaisi', 'Zugdidi', 'Batumi'], 1),
  q('g48', 'ვინ შექმნა ცნობილი ტილო „შავი ზღვა“? არა, არამედ ქართველი პოეტი, რომელმაც დაწერა „მთაწმინდის მთვარე“ და „ლურჯა ცხენები“?', 'Which Georgian poet wrote "Mtatsminda Moon" and "Blue Horses" (Lurja Tskhenebi)?',
    ['ტიციან ტაბიძე', 'გალაკტიონ ტაბიძე', 'პაოლო იაშვილი', 'გოგლა ლეონიძე'], ['Titsian Tabidze', 'Galaktion Tabidze', 'Paolo Iashvili', 'Giorgi Leonidze'], 1),
  q('g49', 'რომელი ისტორიული კომპლექსი მდებარეობს უფლისწულთა აზნაურთა ძველ კლდეში ნაკვეთ ქალაქად გორის მახლობლად?', 'Which ancient rock-hewn town stands near Gori along the Mtkvari River?',
    ['ვარძია', 'უფლისციხე', 'დავით გარეჯა', 'ვანის ქვაბები'], ['Vardzia', 'Uplistsikhe', 'David Gareja', 'Vanis Kvabebi'], 1),
  q('g50', 'რა სახელით არის ცნობილი რაჭული ლეგენდარული ნახევრადტკბილი წითელი ღვინო?', 'Which famous semi-sweet red wine originates from Georgia’s Racha region?',
    ['ქინძმარაული', 'ხვანჭკარა', 'მუკუზანი', 'ტვიში'], ['Kindzmarauli', 'Khvanchkara', 'Mukuzani', 'Tvishi'], 1),
  q('g51', 'ვინ იყო საქართველოს ეროვნული გმირი და 1918–1921 წლების დამფუძნებელი კრების ერთ-ერთი პირველი ქალი დეპუტატი / ქველმოქმედი?', 'Which 19th-century Georgian educator authored the legendary primer "Deda Ena" (Mother Tongue)?',
    ['დიმიტრი უზნაძე', 'იაკობ გოგებაშვილი', 'ნიკო ნიკოლაძე', 'სერგი მესხი'], ['Dimitri Uznadze', 'Iakob Gogebashvili', 'Niko Nikoladze', 'Sergi Meskhi'], 1),
  q('g52', 'რომელ ქართულ ფილმში გალობს ცნობილი სიმღერა „ყვავილების ქვეყანა“ და ციხის ეზოში ცხოვრობს პოეტი მექვაბე?', 'Which iconic 1966 Georgian musical comedy features "Flowers Country" and old Tbilisi street life?',
    ['ქეთო და კოტე', 'ვერის უბნის მელოდიები', 'ცისფერი მთები', 'ნატვრის ხე'], ['Keto and Kote', 'Melodies of Vera Quarter', 'Blue Mountains', 'The Wishing Tree'], 1),
  q('g53', 'რომელი კუთხის ტრადიციული კერძია „ელარჯი“?', 'Which western Georgian region is famous for cornmeal-and-sulguni dish "Elarji"?',
    ['გურია', 'სამეგრელო', 'იმერეთი', 'რაჭა'], ['Guria', 'Samegrelo', 'Imereti', 'Racha'], 1),
  q('g54', 'თბილისში მდებარე რომელი ცნობილი ნაგებობა დააპროექტა იტალიელმა არქიტექტორმა მიკელე დე ლუკიმ 2010 წელს?', 'Which modern glass landmark in Tbilisi was designed by Italian architect Michele De Lucchi?',
    ['სპორტის სასახლე', 'მშვიდობის ხიდი', 'ფუნიკულიორი', 'თბილისის ანძა'], ['Sports Palace', 'Bridge of Peace', 'Mtatsminda Funicular', 'Tbilisi TV Tower'], 1),
  q('g55', 'რომელ საუკუნეში ააშენა გიორგი ბრწყინვალემ და დაამშვენა საქართველო მონღოლთა ბატონობისგან განთავისუფლებით?', 'Which Georgian king is known as "the Brilliant" (Brtsqinvale) for ending Mongol rule in the 14th century?',
    ['გიორგი III', 'გიორგი V', 'ბაგრატ V', 'ალექსანდრე I'], ['George III', 'George V', 'Bagrat V', 'Alexander I'], 1),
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
  q('k31', 'რომელი პლანეტა არის ზომით ყველაზე დიდი მზის სისტემაში?', 'Which planet is the largest in our solar system?',
    ['სატურნი', 'იუპიტერი', 'ურანი', 'ნეპტუნი'], ['Saturn', 'Jupiter', 'Uranus', 'Neptune'], 1),
  q('k32', 'ქიმიაში რა სიმბოლოთი აღინიშნება რკინა (Ferrum)?', 'What is the chemical symbol for Iron?',
    ['Ir', 'Fe', 'Fr', 'Rn'], ['Ir', 'Fe', 'Fr', 'Rn'], 1),
  q('k33', 'მსოფლიოში რომელი მდინარეა სიგრძით ყველაზე გრძელი (ან ნილოსთან ერთად მთავარი კონკურენტი) სამხრეთ ამერიკაში?', 'Which South American river carries the largest volume of water on Earth?',
    ['ორინოკო', 'ამაზონი', 'პარანა', 'მადეირა'], ['Orinoco', 'Amazon River', 'Paraná', 'Madeira'], 1),
  q('k34', 'რომელმა მეცნიერმა ჩამოაყალიბა საყოველთაო მიზიდულობის კანონი და მოძრაობის 3 კანონი?', 'Which scientist formulated the three laws of motion and universal gravitation?',
    ['გალილეო გალილეი', 'ისააკ ნიუტონი', 'იოჰანეს კეპლერი', 'მაიკლ ფარადეი'], ['Galileo Galilei', 'Isaac Newton', 'Johannes Kepler', 'Michael Faraday'], 1),
  q('k35', 'რომელ ქვეყანაში მდებარეობს უძველესი ქალაქი პეტრა (კლდეში ნაკვეთი „ვარდისფერი ქალაქი“)?', 'In which country is the rock-cut ancient city of Petra located?',
    ['ეგვიპტე', 'იორდანია', 'მაროკო', 'ომანი'], ['Egypt', 'Jordan', 'Morocco', 'Oman'], 1),
  q('k36', 'სითბოსა და ტემპერატურის რომელი ერთეული იწყება აბსოლუტურ ნულზე (-273.15°C)?', 'Which SI temperature scale starts at absolute zero (-273.15°C)?',
    ['ფარენჰაიტი', 'კელვინი', 'რენკინი', 'ცელსიუსი'], ['Fahrenheit', 'Kelvin', 'Rankine', 'Celsius'], 1),
  q('k37', 'ვინ შექმნა მსოფლიოში პირველი პროგრამული ალგორითმი (XIX საუკუნეში ბებიჯის ანალიტიკური მანქანისთვის)?', 'Who is widely regarded as the world’s first computer programmer for her notes on Babbage’s Analytical Engine?',
    ['მარი კიური', 'ადა ლავლეისი', 'გრეის ჰოპერი', 'როზალინდ ფრანკლინი'], ['Marie Curie', 'Ada Lovelace', 'Grace Hopper', 'Rosalind Franklin'], 1),
  q('k38', 'რომელი კონტინენტის გავლით არ გადის ეკვატორი?', 'Which of these continents does the Equator cross directly through?',
    ['ევროპა', 'სამხრეთ ამერიკა', 'ანტარქტიდა', 'ავსტრალია (მატერიკი)'], ['Europe', 'South America', 'Antarctica', 'Mainland Australia'], 1),
  q('k39', 'ჭადრაკში რამდენი უჯრაა სტანდარტულ სათამაშო დაფაზე?', 'How many total squares are on a standard chessboard?',
    ['48', '64', '72', '81'], ['48', '64', '72', '81'], 1),
  q('k40', 'რა ჰქვია დნმ-ის მოლეკულის ცნობილ ორმაგ სპირალურ სტრუქტურას ინგლისურად?', 'What geometric structure forms the backbone shape of DNA?',
    ['ერთჯერადი რკალი', 'ორმაგი სპირალი (Double helix)', 'კუბური მესერი', 'ბრტყელი რგოლი'], ['Single loop', 'Double helix', 'Cubic lattice', 'Flat ring'], 1),
  q('k41', 'რომელი ქვეყანა არის ყავის ყველაზე მსხვილი მწარმოებელი მსოფლიოში?', 'Which country is the world’s largest producer of coffee beans?',
    ['კოლუმბია', 'ბრაზილია', 'ეთიოპია', 'ვიეტნამი'], ['Colombia', 'Brazil', 'Ethiopia', 'Vietnam'], 1),
  q('k42', 'ვინ გამოიგონა ბერძნული სიტყვა „ევრიკა“ (ვიპოვე!) სირაკუზაში აბაზანაში წყლის გამოდევნის აღმოჩენისას?', 'Which ancient Greek mathematician exclaimed "Eureka!" upon discovering buoyancy principles?',
    ['ევკლიდე', 'არქიმედე', 'თალესი', 'პითაგორა'], ['Euclid', 'Archimedes', 'Thales', 'Pythagoras'], 1),
  q('k43', 'დაახლოებით რამდენი კილომეტრია მანძილი მთვარიდან დედამიწამდე?', 'Roughly how far away is the Moon from Earth on average?',
    ['38,400 კმ', '384,400 კმ', '3,840,000 კმ', '150,000,000 კმ'], ['38,400 km', '384,400 km', '3,840,000 km', '150,000,000 km'], 1),
  q('k44', 'რომელი ქალაქი იყო იაპონიის იმპერიის დედაქალაქი ტოკიომდე (1868 წლამდე)?', 'Which city served as the imperial capital of Japan prior to Tokyo in 1868?',
    ['ოსაკა', 'კიოტო', 'საპორო', 'ნაგასაკი'], ['Osaka', 'Kyoto', 'Sapporo', 'Nagasaki'], 1),
  q('k45', 'რომელი ვიტამინი გამომუშავდება ადამიანის კანში მზის ულტრაიისფერი სხივების ზემოქმედებით?', 'Which vitamin is primarily synthesized in human skin upon sunlight exposure?',
    ['ვიტამინი C', 'ვიტამინი D', 'ვიტამინი B12', 'ვიტამინი K'], ['Vitamin C', 'Vitamin D', 'Vitamin B12', 'Vitamin K'], 1),
  q('k46', 'რომელ კუნძულოვან ქვეყანას აქვს მსოფლიოში ერთადერთი არამართკუთხა (ორსამკუთხედიანი) სახელმწიფო დროშა?', 'Which country is the only sovereign nation with a non-rectangular national flag?',
    ['შვეიცარია', 'ნეპალი', 'ვატიკანი', 'ბჰუტანი'], ['Switzerland', 'Nepal', 'Vatican City', 'Bhutan'], 1),
  q('k47', 'ცნობილ ნახატში „ყვირილი“ (The Scream) ვინ არის ნორვეგიელი მხატვარი-ავტორი?', 'Who painted the famous Expressionist masterpiece "The Scream"?',
    ['გუსტავ კლიმტი', 'ედვარდ მუნკი', 'ეგონ შილე', 'ვასილი კანდინსკი'], ['Gustav Klimt', 'Edvard Munch', 'Egon Schiele', 'Wassily Kandinsky'], 1),
  q('k48', 'მთვარეზე პირველი დაჯდომისას (Apollo 11, 1969) ვინ იყვნენ ის ორი ასტრონავტი, ვინც მთვარის ზედაპირზე გაიარა (მაიკლ კოლინზი ორბიტაზე დარჩა)?', 'Who walked alongside Neil Armstrong on the Moon during Apollo 11 in 1969?',
    ['ჯონ გლენი', 'ბაზ ოლდრინი', 'ალან შეპარდი', 'ჯიმ ლოველი'], ['John Glenn', 'Buzz Aldrin', 'Alan Shepard', 'Jim Lovell'], 1),
  q('k49', 'მინერალების სიმაგრის მოოსის შკალაზე რა ნომერი (მაქსიმალური) აქვს მინიჭებული ალმასს?', 'What is the highest hardness number assigned to Diamond on the Mohs scale?',
    ['8', '10', '12', '100'], ['8', '10', '12', '100'], 1),
  q('k50', 'ლოგიკა: ოთახში 3 კუთხეში 1-1 კატა ზის, და თითოეული კატის წინ 2 კატაა. სულ რამდენი კატაა ოთახში?', 'Logic: In a triangular room, 1 cat sits in each corner facing two other cats. How many cats are in the room total?',
    ['6 კატა', '3 კატა', '9 კატა', '4 კატა'], ['6 cats', '3 cats', '9 cats', '4 cats'], 1),
  q('k51', 'რომელი ფენომენია ბგერის არეკვლა მთებიდან ან კედლიდან?', 'What acoustic phenomenon causes sound waves to bounce back off walls or cliffs?',
    ['რეფრაქცია', 'ექო (არეკვლა)', 'დიფრაქცია', 'რეზონანსი'], ['Refraction', 'Echo (Reflection)', 'Diffraction', 'Resonance'], 1),
  q('k52', 'რომელი ცნობილი კომპოზიტორი დაყრუვდა სიცოცხლის მეორე ნახევარში, თუმცა მაინც დაწერა მე-9 სიმფონია?', 'Which composer wrote his monumental 9th Symphony while almost completely deaf?',
    ['ვოლფგანგ ამადეუს მოცარტი', 'ლუდვიგ ვან ბეთჰოვენი', 'იოჰან სებასტიან ბახი', 'ფრედერიკ შოპენი'], ['Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Johann Sebastian Bach', 'Frédéric Chopin'], 1),
  q('k53', 'რომელი ზღვა არის დედამიწაზე ყველაზე მარილიანი დიდი ტბა / წყალსატევი ისრაელსა და იორდანიას შორის?', 'Which hypersaline lake between Israel and Jordan prevents swimmers from sinking easily?',
    ['კასპიის ზღვა', 'მკვდარი ზღვა', 'წითელი ზღვა', 'არალის ზღვა'], ['Caspian Sea', 'Dead Sea', 'Red Sea', 'Aral Sea'], 1),
  q('k54', 'კომპიუტერულ ტექნოლოგიებში რამდენი ბიტი (bit) შეადგენს ერთ ბაიტს (Byte)?', 'How many bits make up one standard Byte in computing?',
    ['4 ბიტი', '8 ბიტი', '16 ბიტი', '1024 ბიტი'], ['4 bits', '8 bits', '16 bits', '1024 bits'], 1),
  q('k55', 'რომელი საბერძნეთის მთის წვერი ითვლებოდა ძველ მითოლოგიაში ოლიმპიური ღმერთების სამყოფელად?', 'Which Greek mountain peak was revered as the mythological home of the twelve major gods?',
    ['პარნასი', 'ოლიმპო', 'ათონი', 'პელიონი'], ['Mount Parnassus', 'Mount Olympus', 'Mount Athos', 'Mount Pelion'], 1),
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
  q('m41', '🎬 „მებრძოლთა კლუბში“ (Fight Club) რა არის კლუბის პირველი და მეორე წესი?', '🎬 In "Fight Club", what are the first and second rules of Fight Club?',
    ['არ დაარტყა თავში', 'არ ილაპარაკო მებრძოლთა კლუბზე', 'არ მოიყვანო უცხოები', 'ბრძოლა გრძელდება 5 წუთი'], ['No head hits', 'You do not talk about Fight Club', 'No outsiders allowed', 'Fights last 5 minutes'], 1),
  q('m42', '🎬 „მატრიცაში“ (The Matrix) რომელი ფერის აბს ირჩევს ნეო სიმართლის გასაგებად?', '🎬 In "The Matrix", which pill color does Neo take from Morpheus to learn the truth?',
    ['ლურჯი აბი', 'წითელი აბი', 'მწვანე აბი', 'თეთრი აბი'], ['Blue pill', 'Red pill', 'Green pill', 'White pill'], 1),
  q('m43', '🎬 კვენტინ ტარანტინოს „მაკულატურაში“ (Pulp Fiction) რა დევს საიდუმლო ბრიფკეისში — უფრო სწორად რა ფერის შუქი ანათებს მისი გახსნისას?', '🎬 In Quentin Tarantino’s "Pulp Fiction", what emits from Marsellus Wallace’s mysterious briefcase?',
    ['ლურჯი ნეონი', 'ოქროსფერი ნათება', 'მწვანე კვამლი', 'არაფერი — შიგნით ბარათია'], ['Blue neon glow', 'A golden glowing light', 'Green smoke', 'A single playing card'], 1),
  q('m44', '🎬 „გლადიატორში“ (2000) ვინ თამაშობს რომაელი სარდლის — მაქსიმუს დეციმუს მერიდიუსის როლს?', '🎬 Who stars as Maximus Decimus Meridius in Ridley Scott’s "Gladiator" (2000)?',
    ['ხოაკინ ფენიქსი', 'რასელ კროუ', 'მელ გიბსონი', 'კრისტიან ბეილი'], ['Joaquin Phoenix', 'Russell Crowe', 'Mel Gibson', 'Christian Bale'], 1),
  q('m45', '🎬 „ტრუმენის შოუში“ (The Truman Show) რას აღმოაჩენს ტრუმენ ბურბანკი საკუთარ ცხოვრებაზე?', '🎬 In "The Truman Show", what shocking truth does Truman Burbank uncover about his life?',
    ['ის მარსზე ცხოვრობს', 'მისი მთელი ცხოვრება 24-საათიანი რეალითი ტელეშოუა', 'ის დროში მოგზაურია', 'მას მეხსიერება წაუშალეს'], ['He lives on Mars', 'His entire life is a 24/7 scripted TV show', 'He is a time traveler', 'His memory was erased'], 1),
  q('m46', '🎬 „შეპყრობილში“ (Whiplash) რა მუსიკალურ ინსტრუმენტზე უკრავს ენდრიუ ნიიმანი მკაცრ პედაგოგ ფლეთჩერთან?', '🎬 In Damien Chazelle’s "Whiplash", what instrument does Andrew Neiman obsessively play?',
    ['საქსოფონი', 'დასარტყამი (დრამი)', 'კონტრაბასი', 'საყვირი'], ['Saxophone', 'Jazz drums', 'Double bass', 'Trumpet'], 1),
  q('m47', '🎬 „პარაზიტში“ (Parasite, 2019) სად იმალება ყოფილი მოსამსახურის ქმარი წლების განმავლობაში?', '🎬 In Bong Joon-ho’s "Parasite", where has the former housekeeper’s husband secretly lived for years?',
    ['სხვენში', 'ფარულ მიწისქვეშა ბუნკერში', 'სტუმრების ოთახში', 'ბაღის ფარდულში'], ['In the attic', 'In a hidden underground bunker', 'In the guest wing', 'In a garden shed'], 1),
  q('m48', '🎬 „პრესტიჟში“ (The Prestige) რომელი ისტორიული მეცნიერი უმზადებს რობერტ ენჯიერს ელექტრულ მანქანას?', '🎬 In Christopher Nolan’s "The Prestige", which historical inventor builds Angier’s machine?',
    ['თომას ედისონი', 'ნიკოლა ტესლა', 'ალექსანდრ ბელი', 'გულიელმო მარკონი'], ['Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell', 'Guglielmo Marconi'], 1),
  q('m49', '🎬 „დიუნაში“ (Dune) რა ქვია უდაბნოს პლანეტა არაკისზე მოპოვებულ ძვირფას ნივთიერებას?', '🎬 In "Dune", what precious substance is exclusively harvested on the desert planet Arrakis?',
    ['ვიბრანიუმი', 'სუნელი (Melange / Spice)', 'კრიპტონიტი', 'ადამანტიუმი'], ['Vibranium', 'Spice (Melange)', 'Kryptonite', 'Adamantium'], 1),
  q('m50', '🎬 „ოპენჰაიმერში“ (2023) ვინ შეასრულა ჯ. რობერტ ოპენჰაიმერის როლი (და აიღო ოსკარი)?', '🎬 Who won the Best Actor Oscar playing J. Robert Oppenheimer in Christopher Nolan’s 2023 film?',
    ['რობერტ დაუნი უმცროსი', 'კილიან მერფი', 'მეტ დეიმონი', 'რაიან გოსლინგი'], ['Robert Downey Jr.', 'Cillian Murphy', 'Matt Damon', 'Ryan Gosling'], 1),
  q('m51', '🎬 „ტიტანიკში“ (1997) რა ქვია ჯეკ დოუსონის მიერ დახატულ ლურჯ ბრილიანტს, რომელსაც როუზი ატარებს?', '🎬 In "Titanic" (1997), what is the name of the giant blue diamond necklace worn by Rose?',
    ['ცისფერი მთვარე', 'ოკეანის გული (Heart of the Ocean)', 'ზღვის ვარსკვლავი', 'ატლანტის ცრემლი'], ['Blue Moon', 'Heart of the Ocean', 'Star of the Sea', 'Tear of Atlantis'], 1),
  q('m52', '🎬 „მემენტოში“ (Memento) როგორ ინახავს ამნეზიით დაავადებული ლეონარდი მთავარ მინიშნებებს?', '🎬 In "Memento", how does Leonard Shelby remember key facts despite his short-term memory loss?',
    ['ხმოვან ჩანაწერებში', 'საკუთარ სხეულზე ტატუებით და პოლაროიდის ფოტოებით', 'გაზეთის ამონაჭრებით', 'დღიურით ტელეფონში'], ['Voice cassettes', 'Body tattoos & Polaroid photos', 'Newspaper clippings', 'Phone notes'], 1),
  q('m53', '🎬 „მოჩვენებების მიერ გატაცებულნი“ (Spirited Away) — რომელი ლეგენდარული იაპონური სტუდიის ოსკაროსანი ანიმეა?', '🎬 Which famed Japanese animation studio created "Spirited Away"?',
    ['Toei Animation', 'Studio Ghibli', 'Kyoto Animation', 'MAPPA'], ['Toei Animation', 'Studio Ghibli', 'Kyoto Animation', 'MAPPA'], 1),
  q('m54', '📺 HBO-ს სერიალ „Succession“-ში რომელი მედია-იმპერიის მემკვიდრეობაზე იბრძვიან ლოგან როის შვილები?', '📺 In HBO’s "Succession", what is the name of the Roy family’s global media conglomerate?',
    ['Wayne Enterprises', 'Waystar Royco', 'Pierce Global', 'Stark Industries'], ['Wayne Enterprises', 'Waystar Royco', 'Pierce Global', 'Stark Industries'], 1),
  q('m55', '📺 Netflix-ის სერიალ „ლაზიერის გამბიტში“ (The Queen’s Gambit) ბეთ ჰარმონი რომელი თამაშის გენიოსია?', '📺 In "The Queen’s Gambit", Beth Harmon becomes a prodigy at which board game?',
    ['გო (Go)', 'ჭადრაკი', 'ბრიჯი', 'შაში'], ['Go', 'Chess', 'Bridge', 'Checkers'], 1),
  q('m56', '📺 „The Last of Us“-ში რა სახეობის სოკოვანი ინფექცია ანადგურებს ცივილიზაციას?', '📺 In HBO’s "The Last of Us", which real-world parasitic fungus triggers the pandemic?',
    ['კანდიდა', 'კორდიცეპსი (Cordyceps)', 'ასპერგილუსი', 'პენიცილიუმი'], ['Candida', 'Cordyceps', 'Aspergillus', 'Penicillium'], 1),
  q('m57', '📺 Netflix-ის სერიალ „Wednesday“-ში რომელ აკადემიაში აგზავნიან უენსდეი ადამსს?', '📺 In "Wednesday", what boarding school for outcasts does Wednesday Addams attend?',
    ['ჰოგვარტსი', 'ნევერმორის აკადემია (Nevermore)', 'ბრაუნტონი', 'ბიქონ ჰილსი'], ['Hogwarts', 'Nevermore Academy', 'Braxton', 'Beacon Hills'], 1),
  q('m58', '📺 „The Boys“-ში რა ქვია სუპერგმირების კორპორაციას, რომელსაც ჰოუმლენდერი წარმოადგენს?', '📺 In Amazon’s "The Boys", what mega-corporation manages Homelander and The Seven?',
    ['ოსკორპი', 'Vought International', 'ლექსკორპი', 'ჰამერ ინდუსტრიზი'], ['Oscorp', 'Vought International', 'LexCorp', 'Hammer Industries'], 1),
  q('m59', '📺 ანიმაციურ სერიალ „Arcane“-ში რომელი ორი და ცენტრალური გმირია პილტოვერსა და ზაუნს შორის?', '📺 In Netflix’s "Arcane", who are the two sisters torn apart between Piltover and Zaun?',
    ['ჯინქსი და ლუქსი', 'ვაი (Vi) და ჯინქსი (Powder)', 'კეიტლინი და მელი', 'მორგანა და კაილი'], ['Jinx & Lux', 'Vi & Jinx (Powder)', 'Caitlyn & Mel', 'Morgana & Kayle'], 1),
  q('m60', '📺 „მანდალორიანში“ (The Mandalorian) რა არის პატარა „ბეიბი იოდას“ ნამდვილი სახელი?', '📺 In "The Mandalorian", what is "Baby Yoda’s" real name?',
    ['კუილი', 'გროგუ (Grogu)', 'აჰსოკა', 'ბობა'], ['Kuiil', 'Grogu', 'Ahsoka', 'Boba'], 1),
  q('m61', '📺 „შოგუნში“ (Shōgun, 2024) რომელმა ემის რეკორდსმენმა მსახიობმა ითამაშა ლორდ იოშიი ტორანაგას როლი?', '📺 Who starred as Lord Yoshii Toranaga in the Emmy-sweeping series "Shōgun" (2024)?',
    ['კენ ვატანაბე', 'ჰიროიუკი სანადა', 'ტაკეში კიტანო', 'კეისუკე ჰონდა'], ['Ken Watanabe', 'Hiroyuki Sanada', 'Takeshi Kitano', 'Keisuke Honda'], 1),
  q('m62', '📺 სერიალ „ოზარკში“ (Ozark) რას აკეთებს მარტი ბირდი (ჯეისონ ბეიტმანი) ფარულად კარტელისთვის?', '📺 In Netflix’s "Ozark", what criminal service does financial planner Marty Byrde run for a cartel?',
    ['იარაღით ვაჭრობა', 'ფულის გათეთრება', 'საბანკო ძარცვა', 'კიბერთაღლითობა'], ['Arms smuggling', 'Money laundering', 'Bank heists', 'Cyber fraud'], 1),
  q('m63', '📺 „True Detective“-ის პირველ სეზონში (2014) ვინ თამაშობენ დეტექტივ რასტ კოულისა და მარტი ჰარტის დუეტს?', '📺 Who star as detectives Rust Cohle and Marty Hart in Season 1 of HBO’s "True Detective"?',
    ['ბრედ პიტი და მორგან ფრიმენი', 'მეთიუ მაკკონაჰი და ვუდი ჰარელსონი', 'ჯეიკ ჯილენჰოლი და ჰიუ ჯეკმანი', 'კოლინ ფარელი და ვინს ვონი'], ['Brad Pitt & Morgan Freeman', 'Matthew McConaughey & Woody Harrelson', 'Jake Gyllenhaal & Hugh Jackman', 'Colin Farrell & Vince Vaughn'], 1),
  q('m64', '📺 „ავატარი: ლეგენდა აანგზე“ — რომელი ოთხი სტიქიიდან რომელს ვერ ფლობს აანგი დაბადებით (ერთადერთი უკანასკნელი მფლობელია)?', '📺 In "Avatar: The Last Airbender", of which element is Aang the very last living bender at the start?',
    ['წყლის', 'ჰაერის (Airbending)', 'მიწის', 'ცეცხლის'], ['Water', 'Air (Airbending)', 'Earth', 'Fire'], 1),
  q('m65', '📺 Netflix-ის სერიალ „შავ სარკეში“ (Black Mirror) რა თემას იკვლევს თითოეული დამოუკიდებელი ეპიზოდი?', '📺 What central theme connects the standalone anthology episodes of "Black Mirror"?',
    ['შუა საუკუნეების მაგია', 'თანამედროვე ტექნოლოგიებისა და ციფრული საზოგადოების ბნელი მხარე', 'სპორტული სკანდალები', 'კოსმოსური ომები'], ['Medieval magic', 'Dark consequences of modern technology & media', 'Sports scandals', 'Galactic wars'], 1),
];

// [TEMP_TURKISH_START]
export const TURKISH_SERIES_QUESTIONS = [
  q('tr1', '🧿 „დიდებულ საუკუნეში“ (Muhteşem Yüzyıl) რა იყო ჰიურემ სულთნის ნამდვილი სახელი ჰარემში მოხვედრამდე?', '🧿 In "Magnificent Century", what was Hürrem Sultan’s birth name before entering the harem?',
    ['ანასტასია / ალექსანდრა (როქსოლანა)', 'მარიამი (გულფემი)', 'ვიქტორია (სადიქა)', 'იზაბელა ფორტუნა'], ['Anastasia / Alexandra (Roxelana)', 'Meryem (Gülfem)', 'Victoria (Sadıka)', 'Isabella Fortuna'], 0),
  q('tr2', '🧿 „დიდებულ საუკუნეში“ ვინ ასრულებდა ჰიურემ სულთნის როლს პირველი სამი სეზონის განმავლობაში?', '🧿 Who portrayed Hürrem Sultan during the first three seasons of "Magnificent Century"?',
    ['ვაჰიდე პერჩინი', 'მერიემ უზერლი', 'ნურ ფეთაჰოღლუ', 'სელმა ერგეჩი'], ['Vahide Perçin', 'Meryem Uzerli', 'Nur Fettahoğlu', 'Selma Ergeç'], 1),
  q('tr3', '🧿 „დიდებულ საუკუნეში“ ვინ იყო სულთან სულეიმანის უახლოესი მეგობარი და დიდი ვეზირი ფარგადან?', '🧿 In "Magnificent Century", who was Sultan Suleiman’s childhood friend and Grand Vizier from Parga?',
    ['რუსტემ ფაშა', 'პარგალი იბრაჰიმ ფაშა', 'ლუთფი ფაშა', 'სოკოლუ მეჰმედ ფაშა'], ['Rüstem Pasha', 'Pargalı İbrahim Pasha', 'Lütfi Pasha', 'Sokollu Mehmed Pasha'], 1),
  q('tr4', '🧿 „შავ სიყვარულში“ (Kara Sevda) რა ქვია მთავარ შეყვარებულ წყვილს?', '🧿 What are the names of the central star-crossed lovers in "Kara Sevda" (Endless Love)?',
    ['ემირი და ფერიჰა', 'ქემალ სოიდერე და ნიჰან სეზინი', 'ქუზეი და ჯემრე', 'სერქანი და ედა'], ['Emir & Feriha', 'Kemal Soydere & Nihan Sezin', 'Kuzey & Cemre', 'Serkan & Eda'], 1),
  q('tr5', '🧿 რა ისტორიული ჯილდო მოიპოვა „შავმა სიყვარულმა“ (Kara Sevda) 2017 წელს, პირველად თურქულ ტელევიზიაში?', '🧿 Which historic award did "Kara Sevda" win in 2017, a first for Turkish television?',
    ['ოქროს გლობუსი', 'საერთაშორისო Emmy (საუკეთესო ტელენოველა)', 'კანის ოქროს პალმის რტო', 'BAFTA'], ['Golden Globe', 'International Emmy Award', 'Palme d’Or', 'BAFTA'], 1),
  q('tr6', '🧿 „შავ სიყვარულში“ ვინ არის სერიალის მთავარი ანტაგონისტი, ნიჰანის ქმარი?', '🧿 Who is Nihan’s obsessive husband and Kemal’s main rival in "Kara Sevda"?',
    ['თარიქ სოიდერე', 'ემირ ქოზჯუოღლუ', 'ასუ ალაჯაჰანი', 'ოზან სეზინი'], ['Tarık Soydere', 'Emir Kozcuoğlu', 'Asu Alacahan', 'Ozan Sezin'], 1),
  q('tr7', '🧿 სერიალ „ეზელში“ (Ezel) რა ერქვა მთავარ გმირს მეგობრების ღალატამდე და სახის შეცვლამდე?', '🧿 In "Ezel", what was Ezel Bayraktar’s original name before being framed and altering his face?',
    ['ჯენგიზ ათაი', 'ომერ უჩარი', 'ალი ყირგიზი', 'მერთ უჩარი'], ['Cengiz Atay', 'Ömer Uçar', 'Ali Kırgız', 'Mert Uçar'], 1),
  q('tr8', '🧿 „ეზელში“ (Ezel) ვინ ასრულებს ეზელის ძველი სიყვარულის, ეიშანის როლს?', '🧿 Who plays Eyşan, Ezel’s former love and key conspirator, in "Ezel"?',
    ['თუბა ბუიუქიუსთუნი', 'ჯანსუ დერე', 'ბერენ საათი', 'ბერგიუზარ კორელი'], ['Tuba Büyüküstün', 'Cansu Dere', 'Beren Saat', 'Bergüzar Korel'], 1),
  q('tr9', '🧿 „ეზელში“ რა პატივსაცემი მეტსახელით მიმართავენ ციხის ლეგენდასა და ეზელის მენტორს, რამიზ ყარაესქის?', '🧿 In "Ezel", what nickname does everyone use for Ezel’s prison mentor Ramiz Karaeski?',
    ['ბაბა (მამა)', 'დაია (ბიძა / Dayı)', 'უფროსი (Ağa)', 'მასწავლებელი'], ['Baba', 'Dayı (Uncle)', 'Ağa', 'Hoca'], 1),
  q('tr10', '🧿 „აკრძალულ სიყვარულში“ (Aşk-ı Memnu) რომელი ორი გმირი ჩაებმება საბედისწერო ფარულ რომანში?', '🧿 In "Aşk-ı Memnu" (Forbidden Love), which two characters fall into a secret affair?',
    ['ნიჰალი და ბეშარი', 'ბიჰთერ იორეოღლუ და ბეჰლულ ჰაზნედარი', 'ფირდევსი და ადნანი', 'ფეიქერი და ნიჰათი'], ['Nihal & Beşir', 'Bihter Yöreoğlu & Behlül Haznedar', 'Firdevs & Adnan', 'Peyker & Nihat'], 1),
  q('tr11', '🧿 „აკრძალულ სიყვარულში“ ვინ ასრულებენ ბიჰთერისა და ბეჰლულის როლებს?', '🧿 Which two mega-stars play Bihter and Behlül in "Aşk-ı Memnu"?',
    ['ნესლიჰან ათაგიული და ბურაქ ოზჩივითი', 'ბერენ საათი და ქივანჩ თათლითუღი', 'ჰანდე ერჩელი და ქერემ ბურსინი', 'ფაჰრიე ევჯენი და ბურაქი'], ['Neslihan Atagül & Burak Özçivit', 'Beren Saat & Kıvanç Tatlıtuğ', 'Hande Erçel & Kerem Bürsin', 'Fahriye Evcen & Burak'], 1),
  q('tr12', '🧿 „კარზე აკაკუნებს სიყვარულში“ (Sen Çal Kapımı) რაზე დებენ ხელშეკრულებას ედა და სერქან ბოლათი?', '🧿 In "Sen Çal Kapımı" (Love Is in the Air), what agreement do Eda and Serkan Bolat sign at first?',
    ['ფარული ქორწინება 1 წლით', '2-თვიანი ფიქტიური ნიშნობა სტიპენდიის სანაცვლოდ', 'საერთო რესტორნის გახსნა', 'წარსულის დამალვა'], ['Secret 1-year marriage', 'A 2-month fake engagement for her scholarship', 'Opening a café', 'Swapping identities'], 1),
  q('tr13', '🧿 „კარზე აკაკუნებს სიყვარულში“ ვინ ასრულებს არქიტექტორ სერქან ბოლათის როლს?', '🧿 Who stars as architect Serkan Bolat in "Sen Çal Kapımı"?',
    ['ჯან იამანი', 'ქერემ ბურსინი', 'ბარის არდუჩი', 'ქაღლარ ერთუღრული'], ['Can Yaman', 'Kerem Bürsin', 'Barış Arduç', 'Çağlar Ertuğrul'], 1),
  q('tr14', '🧿 „ადრეულ ფრინველში“ (Erkenci Kuş) რა მეტსახელით ეძებს სანემი თავის იდუმალ შეყვარებულს სიბნელეში კოცნის შემდეგ?', '🧿 In "Erkenci Kuş" (Daydreamer), what codename does Sanem give the mystery man she kissed in the dark?',
    ['ფენიქსი', 'ალბატროსი', 'არწივი', 'ბულბული'], ['Phoenix', 'Albatross', 'Eagle', 'Nightingale'], 1),
  q('tr15', '🧿 სერიალ „ორმოში / ჩუკურში“ (Çukur) რომელი ოჯახი მართავს სტამბოლის ამ უბანს?', '🧿 In the hit crime drama "Çukur" (The Pit), which family rules the Çukur neighborhood?',
    ['ალემდარები', 'ქოჩოვალების ოჯახი', 'ქარაესქები', 'კორჰანები'], ['The Alemdars', 'The Koçovalı family', 'The Karaeskis', 'The Korhans'], 1),
  q('tr16', '🧿 „ჩუკურში“ (Çukur) ვინ ასრულებს როკ-მუსიკოსის და შემდეგ ოჯახის ლიდერის — იამაჩ ქოჩოვალის როლს?', '🧿 Who portrays Yamaç Koçovalı in "Çukur"?',
    ['ჩაღათაი ულუსოი', 'არას ბულუთ ინემლი', 'ქენან იმირზალიოღლუ', 'ენგინ აქიურექი'], ['Çağatay Ulusoy', 'Aras Bulut İynemli', 'Kenan İmirzalıoğlu', 'Engin Akyürek'], 1),
  q('tr17', '🧿 „მგლების ხეობაში“ (Kurtlar Vadisi) რა სახელს იღებს საიდუმლო აგენტი ალი ჯანდანი პლასტიკური ოპერაციის შემდეგ?', '🧿 In "Valley of the Wolves" (Kurtlar Vadisi), what alias does Ali Candan take after facial reconstruction?',
    ['ეზელ ბაირაქთარი', 'ფოლატ ალემდარი', 'იამაჩ ქოჩოვალი', 'სარფ ილმაზი'], ['Ezel Bayraktar', 'Polat Alemdar', 'Yamaç Koçovalı', 'Sarp Yılmaz'], 1),
  q('tr18', '🧿 „1001 ღამეში“ (Binbir Gece) რატომ სჭირდება შეჰერაზადას 150,000 დოლარი სასწრაფოდ სერიალის დასაწყისში?', '🧿 In "1001 Nights" (Binbir Gece), why does Şehrazat desperately need $150,000 at the start?',
    ['ბინის შესანარჩუნებლად', 'შვილის (ქაანის) მკურნალობისა და ოპერაციისთვის', 'კომპანიის ვალების გადასახდელად', 'სასწავლებელში ჩასაბარებლად'], ['To save her apartment', 'For her son Kaan’s medical treatment', 'To pay company debt', 'For university tuition'], 1),
  q('tr19', '🧿 „ფერიჰაში“ (Adını Feriha Koydum) რა საიდუმლოს მალავს ფერიჰა ელიტარულ უნივერსიტეტში?', '🧿 In "Adını Feriha Koydum", what background secret does Feriha hide at her elite university?',
    ['ის სხვა ქვეყნიდანაა', 'ის ძვირფასი კორპუსის მეკარის ქალიშვილია', 'ის პოლიციის აგენტია', 'ის ადრე უკვე გათხოვილი იყო'], ['She is from abroad', 'She is the daughter of a luxury apartment doorkeeper', 'She is undercover', 'She was previously married'], 1),
  q('tr20', '🧿 „სასწაულ ექიმში“ (Mucize Doktor) რა განსაკუთრებული მდგომარეობა აქვს ნიჭიერ ქირურგ ალი ვეფას?', '🧿 What condition does brilliant surgical resident Ali Vefa live with in "Mucize Doktor"?',
    ['დროებითი ამნეზია', 'აუტისტური სპექტრი და სავანტის სინდრომი', 'სმენის დაქვეითება', 'ფერთა სიბრმავე'], ['Temporary amnesia', 'Autism spectrum & Savant syndrome', 'Hearing loss', 'Color blindness'], 1),
  q('tr21', '🧿 „შავ ფულსა და სიყვარულში“ (Kara Para Aşk) რა პროფესიისაა ომერ დემირი (ენგინ აქიურექი)?', '🧿 What is Ömer Demir’s profession in "Kara Para Aşk" (Black Money Love)?',
    ['ძვირფასეულობის დიზაინერი', 'პოლიციის კომისარი', 'პროკურორი', 'ადვოკატი'], ['Jewelry designer', 'Police commissioner', 'Prosecutor', 'Defense lawyer'], 1),
  q('tr22', '🧿 ისტორიულ სერიალ „აღდგომა: ერტუღრულში“ (Diriliş: Ertuğrul) რომელი იმპერიის დამაარსებლის — ოსმან I-ის მამაა მთავარი გმირი?', '🧿 In "Diriliş: Ertuğrul", Ertuğrul Gazi is the father of Osman I, founder of which empire?',
    ['სელჩუკთა იმპერია', 'ოსმალეთის იმპერია', 'სპარსეთის იმპერია', 'ბიზანტია'], ['Seljuk Empire', 'Ottoman Empire', 'Persian Empire', 'Byzantine Empire'], 1),
  q('tr23', '🧿 „ფათმაგულში“ (Fatmagül’ün Suçu Ne?) ვინ ხდება ფათმაგულის ქმარი და ყველაზე ერთგული დამცველი?', '🧿 Who marries Fatmagül and becomes her loyal defender in "Fatmagül’ün Suçu Ne?"?',
    ['მუსტაფა ნალჩალი', 'ქერიმ ილგაზი', 'ვურალ ნამლი', 'ერდოღან იაშარანი'], ['Mustafa Nalçalı', 'Kerim Ilgaz', 'Vural Namlı', 'Erdoğan Yaşaran'], 1),
  q('tr24', '🧿 სერიალ „ოქროს ბიჭში / იალი ჩაფქინიში“ (Yalı Çapkını) რომელი ქალაქიდან ჩამოჰყავთ სეირანი ფერიტის ცოლად?', '🧿 In "Yalı Çapkını" (Golden Boy), from which Turkish city is Seyran brought to marry Ferit?',
    ['იზმირი', 'გაზიანთეფი (ანთეფი)', 'ანტალია', 'ტრაპიზონი'], ['İzmir', 'Gaziantep', 'Antalya', 'Trabzon'], 1),
  q('tr25', '🧿 „ფოთოლცვენაში“ (Yaprak Dökümü) რა პროფესია ჰქონდა ოჯახის უფროსს, ალი რიზა თექინს სტამბოლში გადმოსვლამდე?', '🧿 In "Yaprak Dökümü" (The Fall of Leaves), what former post did patriarch Ali Rıza Tekin hold?',
    ['სასამართლოს მოსამართლე', 'რაიონის გამგებელი (ქაიმაქამი)', 'არქიტექტორი', 'საზღვაო კაპიტანი'], ['Circuit judge', 'District governor (Kaymakam)', 'Architect', 'Sea captain'], 1),
];
// [TEMP_TURKISH_END]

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
    { id: `w_${lvl.id}`, ka: lvl.word, en: (lvl.en || lvl.meaningEn) ? `${lvl.word} (${lvl.en || lvl.meaningEn})` : lvl.word, isAns: true },
    ...distractors.map((d) => ({
      id: `w_${d.id}`,
      ka: d.word,
      en: (d.en || d.meaningEn) ? `${d.word} (${d.en || d.meaningEn})` : d.word,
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
      deckId: `sport_${item.id}`,
      choices: shuffleWithRng(item.choices, rng),
    };
  }
  const tagged = item.options.map((o, idx) => ({ ...o, isAns: idx === item.answerIdx }));
  const shuffled = shuffleWithRng(tagged, rng);
  return {
    ...item,
    deckId: `sport_${item.id}`,
    options: shuffled.map(({ id, ka, en }) => ({ id, ka, en })),
    answerIdx: shuffled.findIndex((o) => o.isAns),
  };
}

function cloneMcqForDuel(item, rng) {
  const tagged = item.options.map((o, idx) => ({ ...o, isAns: idx === item.answerIdx }));
  const shuffled = shuffleWithRng(tagged, rng);
  return {
    ...item,
    deckId: item.id,
    options: shuffled.map(({ id, ka, en }) => ({ id, ka, en })),
    answerIdx: shuffled.findIndex((o) => o.isAns),
  };
}

function prioritizeUnseen(list, getKey, excludeSet, rng) {
  if (!excludeSet || excludeSet.size === 0) return shuffleWithRng(list, rng);
  const unseen = [];
  const seen = [];
  for (const item of list) {
    if (excludeSet.has(getKey(item))) seen.push(item);
    else unseen.push(item);
  }
  return [...shuffleWithRng(unseen, rng), ...shuffleWithRng(seen, rng)];
}

export function buildDuelDeck(topicId, count, seed, allPhotoLevels, sportsChallenges, excludeIds = []) {
  const rng = seededRng(Number(seed) || 123456);
  const excludeSet = new Set(excludeIds || []);
  const deck = [];

  if (topicId === 'photos') {
    const picked = prioritizeUnseen(allPhotoLevels, (lvl) => `photo_${lvl.id}`, excludeSet, rng).slice(0, count);
    return picked.map((lvl) => photoLevelToMcq(lvl, allPhotoLevels, rng));
  }

  if (topicId === 'georgia') {
    const picked = prioritizeUnseen(GEORGIA_CULTURE_QUESTIONS, (x) => x.id, excludeSet, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }

  if (topicId === 'movies') {
    const picked = prioritizeUnseen(MOVIES_SERIES_QUESTIONS, (x) => x.id, excludeSet, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }

  if (topicId === 'general') {
    const picked = prioritizeUnseen(GENERAL_KNOWLEDGE_QUESTIONS, (x) => x.id, excludeSet, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }

  // [TEMP_TURKISH_START]
  if (topicId === 'turkish') {
    const picked = prioritizeUnseen(TURKISH_SERIES_QUESTIONS, (x) => x.id, excludeSet, rng).slice(0, count);
    return picked.map((item) => cloneMcqForDuel(item, rng));
  }
  // [TEMP_TURKISH_END]

  if (topicId === 'football') {
    const splits = prioritizeUnseen(
      sportsChallenges.filter((c) => c.type === 'split3'),
      (x) => `sport_${x.id}`,
      excludeSet,
      rng
    ).slice(0, 2);
    const others = prioritizeUnseen(
      sportsChallenges.filter((c) => c.type !== 'split3'),
      (x) => `sport_${x.id}`,
      excludeSet,
      rng
    ).slice(0, count - splits.length);
    const merged = shuffleWithRng([...splits, ...others], rng).slice(0, count);
    return merged.map((item) => cloneSportItemForDuel(item, rng));
  }

  // 'mixed': Balanced variety across Football, Movies & Series, Photo Associations, Georgia Culture, General Knowledge
  const pPool = prioritizeUnseen(allPhotoLevels, (lvl) => `photo_${lvl.id}`, excludeSet, rng);
  const mPool = prioritizeUnseen(MOVIES_SERIES_QUESTIONS, (x) => x.id, excludeSet, rng);
  const sSplitPool = prioritizeUnseen(sportsChallenges.filter((c) => c.type === 'split3'), (x) => `sport_${x.id}`, excludeSet, rng);
  const sOtherPool = prioritizeUnseen(sportsChallenges.filter((c) => c.type !== 'split3'), (x) => `sport_${x.id}`, excludeSet, rng);
  const gPool = prioritizeUnseen(GEORGIA_CULTURE_QUESTIONS, (x) => x.id, excludeSet, rng);
  const kPool = prioritizeUnseen(GENERAL_KNOWLEDGE_QUESTIONS, (x) => x.id, excludeSet, rng);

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
