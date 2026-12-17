// Sports Arena challenges — medium difficulty, football-prioritized & varied formats.
// Generated and portrait-verified against Wikimedia API.
export const SPORT_HINT_PRICE = 15;

export const SPORTS_CHALLENGES = [
  {
    "id": 201,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Khvicha_Kvaratskhelia",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Kvaratskhelia_asse_psg_2425.png/500px-Kvaratskhelia_asse_psg_2425.png",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Lionel_Messi",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Cristiano_Ronaldo",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      }
    ],
    "choices": [
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      }
    ],
    "answer": [
      "Khvicha_Kvaratskhelia",
      "Lionel_Messi",
      "Cristiano_Ronaldo"
    ],
    "hint": {
      "ka": "ზედა ქართველი ვარსკვლავია, შუა — არგენტინელი #10, ქვედა — პორტუგალიელი #7.",
      "en": "Top is Georgian star, middle is Argentina #10, bottom is Portugal #7."
    },
    "fact": {
      "ka": "კვარაცხელია + მესი + რონალდუ — სამი თაობის სუპერვარსკვლავები!",
      "en": "Kvaratskhelia + Messi + Ronaldo — three iconic superstars!"
    }
  },
  {
    "id": 202,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "დინამო თბილისი",
        "რუსთავი",
        "ლოკომოტივი",
        "რუბინი",
        "დინამო ბათუმი",
        "ნაპოლი",
        "პსჟ"
      ],
      "en": [
        "Dinamo Tbilisi",
        "Rustavi",
        "Lokomotiv Moscow",
        "Rubin Kazan",
        "Dinamo Batumi",
        "Napoli",
        "PSG"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Kvaratskhelia_asse_psg_2425.png/500px-Kvaratskhelia_asse_psg_2425.png",
    "options": [
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2022–23 წლებში სერია A-ს MVP გახდა ნაპოლისთან ერთად.",
      "en": "Named 2022–23 Serie A MVP after winning the Scudetto with Napoli."
    },
    "fact": {
      "ka": "ხვიჩა კვარაცხელიამ 2023 წელს ნაპოლისთან სკუდეტო მოიგო, ხოლო 2025-ში პსჟ-ში გადავიდა.",
      "en": "Khvicha Kvaratskhelia won Serie A MVP in 2023 with Napoli before joining PSG."
    }
  },
  {
    "id": 203,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რომელი ნაკრები დაამარცხა საქართველომ ევრო 2024-ზე 2:0, რის შემდეგაც მერვედფინალში გავიდა?",
      "en": "Which national team did Georgia defeat 2–0 at Euro 2024 to reach the Round of 16?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ესპანეთი",
        "en": "Spain"
      },
      {
        "id": "opt_1",
        "ka": "პორტუგალია",
        "en": "Portugal"
      },
      {
        "id": "opt_2",
        "ka": "ჩეხეთი",
        "en": "Czechia"
      },
      {
        "id": "opt_3",
        "ka": "თურქეთი",
        "en": "Turkey"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ამ ნაკრების კაპიტანი კრიშტიანუ რონალდუა.",
      "en": "That team's captain is Cristiano Ronaldo."
    },
    "fact": {
      "ka": "2024 წლის 26 ივნისს საქართველომ პორტუგალია 2:0 დაამარცხა კვარაცხელიას და მიქაუტაძის გოლებით!",
      "en": "On June 26, 2024, Georgia beat Portugal 2–0 with goals from Kvaratskhelia and Mikautadze!"
    }
  },
  {
    "id": 204,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏅 ოქროს ბურთი: 8×",
        "🇦🇷 მსოფლიო ჩემპიონი: 2022",
        "🏆 ჩემპიონთა ლიგა: 4×",
        "⚽ 672 გოლი ბარსელონაში"
      ],
      "en": [
        "🏅 Ballon d'Or: 8×",
        "🇦🇷 World Cup Winner: 2022",
        "🏆 Champions League: 4×",
        "⚽ 672 goals for Barcelona"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
    "options": [
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ფეხბურთის ისტორიაში ყველაზე მეტი ტიტულის მფლობელი.",
      "en": "The most decorated footballer in history."
    },
    "fact": {
      "ka": "ლიონელ მესი ერთადერთი ფეხბურთელია, ვისაც 8 ოქროს ბურთი აქვს.",
      "en": "Lionel Messi is the only player in history with 8 Ballon d'Or awards."
    }
  },
  {
    "id": 205,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Giorgi_Mamardashvili",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg/500px-Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Georges_Mikautadze",
        "img": "https://upload.wikimedia.org/wikipedia/commons/6/60/Mikautadze_asse_ol_2425.png",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Luka_Modrić",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      }
    ],
    "choices": [
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      }
    ],
    "answer": [
      "Giorgi_Mamardashvili",
      "Georges_Mikautadze",
      "Luka_Modrić"
    ],
    "hint": {
      "ka": "პირველი ორი საქართველოს ნაკრების გმირები არიან, მესამე — ხორვატი ოქროს ბურთის მფლობელი.",
      "en": "First two are Georgian Euro 2024 heroes; third is a Croatian Ballon d'Or winner."
    },
    "fact": {
      "ka": "მამარდაშვილი, მიქაუტაძე და ლუკა მოდრიჩი!",
      "en": "Mamardashvili, Mikautadze, and Luka Modrić!"
    }
  },
  {
    "id": 206,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რომელ გუნდს მოუგო „დინამო თბილისმა“ 1981 წლის თასების მფლობელთა თასის ფინალში (2:1)?",
      "en": "Which club did Dinamo Tbilisi defeat 2–1 in the 1981 European Cup Winners' Cup final?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ლივერპული",
        "en": "Liverpool"
      },
      {
        "id": "opt_1",
        "ka": "ფეიენორდი",
        "en": "Feyenoord"
      },
      {
        "id": "opt_2",
        "ka": "კარლ ცაის იენა",
        "en": "Carl Zeiss Jena"
      },
      {
        "id": "opt_3",
        "ka": "ბაიერნი",
        "en": "Bayern Munich"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ეს კლუბი აღმოსავლეთ გერმანიას წარმოადგენდა.",
      "en": "This club was from East Germany."
    },
    "fact": {
      "ka": "1981 წლის 13 მაისს დიუსელდორფში გუცაევისა და დარასელიას გოლებით დინამომ 2:1 გაიმარჯვა.",
      "en": "Dinamo Tbilisi won 2–1 in Düsseldorf on May 13, 1981 via Gutsaev and Daraselia."
    }
  },
  {
    "id": 207,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "სანტოსი",
        "ბარსელონა",
        "პსჟ",
        "ალ-ჰილალი",
        "სანტოსი"
      ],
      "en": [
        "Santos",
        "Barcelona",
        "PSG",
        "Al-Hilal",
        "Santos"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg",
    "options": [
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "მესისთან და სუარესთან ერთად „MSN“ ტრიოს წევრი იყო.",
      "en": "Formed the famous 'MSN' trio alongside Messi and Suárez."
    },
    "fact": {
      "ka": "ნეიმარი 2017 წელს 222 მილიონ ევროდ გადავიდა პსჟ-ში — ფეხბურთის ისტორიის რეკორდი.",
      "en": "Neymar joined PSG in 2017 for a world-record €222 million fee."
    }
  },
  {
    "id": 208,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇬🇪 ნაკრების ნომერი: #22",
        "⚽ ევრო 2024: 3 გოლი",
        "🇫🇷 კლუბები: მეცი, აიაქსი, ლიონი",
        "📍 ცენტრალური თავდამსხმელი"
      ],
      "en": [
        "🇬🇪 Georgia Shirt: #22",
        "⚽ Euro 2024: 3 goals",
        "🇫🇷 Clubs: Metz, Ajax, Lyon",
        "📍 Center Forward"
      ]
    },
    "portrait": "https://upload.wikimedia.org/wikipedia/commons/6/60/Mikautadze_asse_ol_2425.png",
    "options": [
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "დაიბადა საფრანგეთში, ლიონში და საქართველოს ნაკრებში თამაშობს.",
      "en": "Born in Lyon, France, and plays for Georgia."
    },
    "fact": {
      "ka": "გიორგი მიქაუტაძე ევრო 2024-ის ერთ-ერთი თანაბომბარდირი გახდა 3 გოლით!",
      "en": "Georges Mikautadze finished Euro 2024 as joint top scorer with 3 goals!"
    }
  },
  {
    "id": 209,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Kylian_Mbappé",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Erling_Haaland",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Jude_Bellingham",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/500px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      }
    ],
    "choices": [
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      }
    ],
    "answer": [
      "Kylian_Mbappé",
      "Erling_Haaland",
      "Jude_Bellingham"
    ],
    "hint": {
      "ka": "სამივე თანამედროვე ევროპული ფეხბურთის მთავარი ახალგაზრდა სუპერვარსკვლავია (საფრანგეთი, ნორვეგია, ინგლისი).",
      "en": "All three lead the modern generation (France, Norway, England)."
    },
    "fact": {
      "ka": "მბაპე + ჰაალანდი + ბელინგემი!",
      "en": "Mbappé + Haaland + Bellingham!"
    }
  },
  {
    "id": 210,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "2014 წლის ჩემპიონთა ლიგის ფინალში ვინ გაიტანა რეალისთვის გადამწყვეტი თავური 92:48 წუთზე?",
      "en": "Who scored Real Madrid's 92:48 equalizer header in the 2014 UCL Final?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "პეპე",
        "en": "Pepe"
      },
      {
        "id": "opt_1",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "opt_2",
        "ka": "გარეთ ბეილი",
        "en": "Gareth Bale"
      },
      {
        "id": "opt_3",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "რეალის 4-ნომრიანი კაპიტანი.",
      "en": "Real Madrid's iconic #4 center-back."
    },
    "fact": {
      "ka": "სერხიო რამოსის თავურმა მოდრიჩის კუთხურიდან თამაში დამატებით დროში გადაიყვანა.",
      "en": "Sergio Ramos headed Modrić's corner at 92:48 before Real won 4–1 in extra time."
    }
  },
  {
    "id": 211,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ბრიუნი",
        "მოლდე",
        "ზალცბურგი",
        "დორტმუნდი",
        "მანჩესტერ სიტი"
      ],
      "en": [
        "Bryne",
        "Molde",
        "RB Salzburg",
        "Borussia Dortmund",
        "Manchester City"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg",
    "options": [
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "პრემიერ ლიგის სადებიუტო სეზონში 36 გოლი გაიტანა.",
      "en": "Scored 36 goals in his debut Premier League season."
    },
    "fact": {
      "ka": "ერლინგ ჰაალანდმა 2022–23 სეზონში სიტისთან ერთად ტრებლი მოიგო.",
      "en": "Erling Haaland won the treble with Manchester City in 2022–23."
    }
  },
  {
    "id": 212,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რომელი ერთადერთი მეკარეა ისტორიაში, ვისაც „ოქროს ბურთი“ (Ballon d'Or) აქვს მოგებული?",
      "en": "Who is the only goalkeeper in history to win the Ballon d'Or?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "opt_1",
        "ka": "ოლივერ კანი",
        "en": "Oliver Kahn"
      },
      {
        "id": "opt_2",
        "ka": "ლევ იაშინი",
        "en": "Lev Yashin"
      },
      {
        "id": "opt_3",
        "ka": "მანუელ ნოიერი",
        "en": "Manuel Neuer"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "1963 წელს მოიგო — დღეს მისი სახელობის პრიზი საუკეთესო მეკარეს გადაეცემა.",
      "en": "Won it in 1963 — today's Best Goalkeeper trophy bears his name."
    },
    "fact": {
      "ka": "ლევ იაშინმა 1963 წელს მოიგო ოქროს ბურთი.",
      "en": "Lev Yashin won the Ballon d'Or in 1963."
    }
  },
  {
    "id": 213,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Ronaldinho",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Zinedine_Zidane",
        "img": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "David_Beckham",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/David_Beckham_UNICEF_%28cropped2%29.jpg/500px-David_Beckham_UNICEF_%28cropped2%29.jpg",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      }
    ],
    "choices": [
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      }
    ],
    "answer": [
      "Ronaldinho",
      "Zinedine_Zidane",
      "David_Beckham"
    ],
    "hint": {
      "ka": "2000-იანი წლების სამი ლეგენდა: ბრაზილიელი ჯადოქარი, ფრანგი მაესტრო და ინგლისელი ჯარიმების ოსტატი.",
      "en": "Three 2000s icons: Brazilian magician, French maestro, English free-kick king."
    },
    "fact": {
      "ka": "რონალდინიო + ზიდანი + ბექჰემი — ფეხბურთის ოქროს ეპოქა.",
      "en": "Ronaldinho + Zidane + Beckham — a golden football era."
    }
  },
  {
    "id": 214,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 მსოფლიო ჩემპიონი: 2018",
        "🎩 ფინალის ჰეთ-თრიკი: 2022",
        "⚽ პსჟ-ს ყველა დროის ბომბარდირი",
        "🤍 რეალ მადრიდი 2024-დან"
      ],
      "en": [
        "🏆 World Cup Winner: 2018",
        "🎩 2022 WC Final Hat-trick",
        "⚽ PSG all-time top scorer",
        "🤍 Real Madrid since 2024"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
    "options": [
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ფრანგი სუპერსპრინტერი, რომელიც ბავშვობიდან რეალზე ოცნებობდა.",
      "en": "French speedster who dreamed of Real Madrid since childhood."
    },
    "fact": {
      "ka": "კილიან მბაპე ჯეფ ჰერსტის შემდეგ პირველია, ვინც მუნდიალის ფინალში ჰეთ-თრიკი შეასრულა.",
      "en": "Kylian Mbappé scored a hat-trick in the 2022 World Cup Final."
    }
  },
  {
    "id": 215,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რამდენ წუთში გაიტანა რობერტ ლევანდოვსკიმ 5 გოლი „ვოლფსბურგის“ კარში 2015 წელს?",
      "en": "How many minutes did Robert Lewandowski take to score 5 goals vs Wolfsburg in 2015?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "5 წუთში",
        "en": "5 minutes"
      },
      {
        "id": "opt_1",
        "ka": "9 წუთში",
        "en": "9 minutes"
      },
      {
        "id": "opt_2",
        "ka": "15 წუთში",
        "en": "15 minutes"
      },
      {
        "id": "opt_3",
        "ka": "22 წუთში",
        "en": "22 minutes"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "10 წუთზე ნაკლებ დროში!",
      "en": "Under 10 minutes!"
    },
    "fact": {
      "ka": "შეცვლაზე გამოსულმა ლევანდოვსკიმ 51-დან მე-60 წუთამდე 5 გოლი გაიტანა (8 წთ 59 წმ).",
      "en": "Coming off the bench, Lewandowski scored 5 goals in 8 minutes 59 seconds."
    }
  },
  {
    "id": 216,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "სპორტინგი",
        "მანჩესტერ იუნაიტედი",
        "რეალ მადრიდი",
        "იუვენტუსი",
        "მანჩესტერ იუნაიტედი",
        "ალ-ნასრი"
      ],
      "en": [
        "Sporting CP",
        "Manchester United",
        "Real Madrid",
        "Juventus",
        "Manchester United",
        "Al-Nassr"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg",
    "options": [
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "5 ოქროს ბურთი და 450 გოლი რეალ მადრიდის მაისურით.",
      "en": "5 Ballon d'Ors and 450 goals for Real Madrid."
    },
    "fact": {
      "ka": "კრიშტიანუ რონალდუ ჩემპიონთა ლიგის ყველა დროის საუკეთესო ბომბარდირია.",
      "en": "Cristiano Ronaldo is the UEFA Champions League all-time top scorer."
    }
  },
  {
    "id": 217,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Mohamed_Salah",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Kevin_De_Bruyne",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Harry_Kane",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      }
    ],
    "choices": [
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      }
    ],
    "answer": [
      "Mohamed_Salah",
      "Kevin_De_Bruyne",
      "Harry_Kane"
    ],
    "hint": {
      "ka": "სამივემ პრემიერ ლიგაში დატოვა უდიდესი კვალი: ეგვიპტელი, ბელგიელი და ინგლისელი.",
      "en": "All three became Premier League icons: Egyptian, Belgian, and English."
    },
    "fact": {
      "ka": "სალაჰი + დე ბრუინი + კეინი!",
      "en": "Salah + De Bruyne + Kane!"
    }
  },
  {
    "id": 218,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რომელ კლუბთან ერთად მოიგო კახა კალაძემ ჩემპიონთა ლიგა ორჯერ (2003 და 2007)?",
      "en": "With which club did Kakha Kaladze win the Champions League twice (2003 & 2007)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ინტერი",
        "en": "Inter Milan"
      },
      {
        "id": "opt_1",
        "ka": "მილანი",
        "en": "AC Milan"
      },
      {
        "id": "opt_2",
        "ka": "იუვენტუსი",
        "en": "Juventus"
      },
      {
        "id": "opt_3",
        "ka": "დინამო კიევი",
        "en": "Dynamo Kyiv"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "იტალიური „როსონერი“.",
      "en": "The Italian 'Rossoneri'."
    },
    "fact": {
      "ka": "კახა კალაძემ მილანში 9 წელი გაატარა და ორჯერ აწია ჩემპიონთა თასი.",
      "en": "Kakha Kaladze played 9 years at AC Milan and won two UCL trophies."
    }
  },
  {
    "id": 219,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🧤 პოზიცია: მეკარე",
        "🇮🇹 მსოფლიო ჩემპიონი: 2006",
        "🏆 სერია A: 10× ჩემპიონი",
        "⬛⬜ 19 წელი იუვენტუსში"
      ],
      "en": [
        "🧤 Position: Goalkeeper",
        "🇮🇹 World Cup Winner: 2006",
        "🏆 Serie A: 10× Winner",
        "⬛⬜ 19 years at Juventus"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg/500px-Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg",
    "options": [
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "იტალიური ფეხბურთის სიმბოლო — „ჯიჯი“.",
      "en": "Italian goalkeeping icon nicknamed 'Gigi'."
    },
    "fact": {
      "ka": "ჯანლუიჯი ბუფონს სერია A-ში ყველაზე მეტი მატჩი აქვს ჩატარებული (657).",
      "en": "Gianluigi Buffon holds the Serie A appearance record (657 matches)."
    }
  },
  {
    "id": 220,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "მალმიო",
        "აიაქსი",
        "იუვენტუსი",
        "ინტერი",
        "ბარსელონა",
        "მილანი",
        "პსჟ",
        "მანჩესტერ იუნაიტედი",
        "მილანი"
      ],
      "en": [
        "Malmö",
        "Ajax",
        "Juventus",
        "Inter Milan",
        "Barcelona",
        "AC Milan",
        "PSG",
        "Manchester United",
        "AC Milan"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg",
    "options": [
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "შვედი ფორვარდი, რომელმაც თითქმის ყველა ევროპულ გრანდში ითამაშა.",
      "en": "Swedish striker who starred across Europe's biggest giants."
    },
    "fact": {
      "ka": "ზლატან იბრაჰიმოვიჩმა კარიერაში 570-ზე მეტი გოლი გაიტანა.",
      "en": "Zlatan Ibrahimović scored over 570 career goals."
    }
  },
  {
    "id": 221,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Neymar",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Vinícius_Júnior",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/500px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Karim_Benzema",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg/500px-Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      }
    ],
    "choices": [
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      }
    ],
    "answer": [
      "Neymar",
      "Vinícius_Júnior",
      "Karim_Benzema"
    ],
    "hint": {
      "ka": "ორი ბრაზილიელი ვინგერი და ფრანგი ცენტრფორვარდი რეალ მადრიდის ლეგენდიდან.",
      "en": "Two Brazilian wingers plus a French Real Madrid Ballon d'Or striker."
    },
    "fact": {
      "ka": "ნეიმარი + ვინისიუსი + ბენზემა!",
      "en": "Neymar + Vinícius Júnior + Benzema!"
    }
  },
  {
    "id": 222,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რა ჰქვია საფეხბურთო ტერმინს, როცა ერთ მატჩში ფეხბურთელი 3 გოლს იტანს?",
      "en": "What is the football term for scoring 3 goals in a single match?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "დუბლი",
        "en": "Brace"
      },
      {
        "id": "opt_1",
        "ka": "პოკერი",
        "en": "Four-goal haul"
      },
      {
        "id": "opt_2",
        "ka": "ჰეთ-თრიკი",
        "en": "Hat-trick"
      },
      {
        "id": "opt_3",
        "ka": "პენტა-ტრიკი",
        "en": "Five-goal haul"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ინგლისურად ნიშნავს „ქუდის ტრიუკს“.",
      "en": "Literally means a 'trick with a hat'."
    },
    "fact": {
      "ka": "3 გოლი = ჰეთ-თრიკი, 4 გოლი = პოკერი, 2 გოლი = დუბლი.",
      "en": "3 goals = Hat-trick, 2 = Brace."
    }
  },
  {
    "id": 223,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ელ მოკავლუნი",
        "ბაზელი",
        "ჩელსი",
        "ფიორენტინა",
        "რომა",
        "ლივერპული"
      ],
      "en": [
        "Al Mokawloon",
        "Basel",
        "Chelsea",
        "Fiorentina",
        "Roma",
        "Liverpool"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg",
    "options": [
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "„ეგვიპტელი მეფე“ ენფილდზე.",
      "en": "Known as the 'Egyptian King' at Anfield."
    },
    "fact": {
      "ka": "მოჰამედ სალაჰმა ლივერპულთან ერთად ჩემპიონთა ლიგა (2019) და პრემიერ ლიგა მოიგო.",
      "en": "Mohamed Salah won the UCL (2019) and Premier League with Liverpool."
    }
  },
  {
    "id": 224,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏅 ოქროს ბურთი: 2022",
        "🏆 ჩემპიონთა ლიგა: 5×",
        "⚽ 354 გოლი რეალში",
        "🇫🇷 14 სეზონი მადრიდში"
      ],
      "en": [
        "🏅 Ballon d'Or: 2022",
        "🏆 Champions League: 5×",
        "⚽ 354 goals for Real Madrid",
        "🇫🇷 14 seasons in Madrid"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg/500px-Karim_Benzema_vs._FC_Schalke_04_%2816647992937%29.jpg",
    "options": [
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ლიონის აღზრდილი ფრანგი ფორვარდი (#9).",
      "en": "Lyon academy graduate who wore #9 in Madrid."
    },
    "fact": {
      "ka": "ქარიმ ბენზემამ 2021–22 სეზონში ჩემპიონთა ლიგის ფლეი-ოფში დაუვიწყარი ქამბექები მოაწყო.",
      "en": "Karim Benzema led Real Madrid's dramatic 2022 UCL knockout comebacks."
    }
  },
  {
    "id": 225,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Gianluigi_Buffon",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg/500px-Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Sergio_Ramos",
        "img": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Andrea_Pirlo",
        "img": "https://upload.wikimedia.org/wikipedia/commons/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      }
    ],
    "choices": [
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      }
    ],
    "answer": [
      "Gianluigi_Buffon",
      "Sergio_Ramos",
      "Andrea_Pirlo"
    ],
    "hint": {
      "ka": "ორი იტალიელი 2006 წლის მსოფლიო ჩემპიონი და ესპანელი კაპიტანი.",
      "en": "Two Italian 2006 World Cup winners and a legendary Spanish captain."
    },
    "fact": {
      "ka": "ბუფონი + სერხიო რამოსი + პირლო!",
      "en": "Buffon + Sergio Ramos + Pirlo!"
    }
  },
  {
    "id": 226,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "რომელ ქვეყანაში გაიმართა 2022 წლის ფიფას მსოფლიო ჩემპიონატი?",
      "en": "Which country hosted the 2022 FIFA World Cup?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ბრაზილია",
        "en": "Brazil"
      },
      {
        "id": "opt_1",
        "ka": "კატარი",
        "en": "Qatar"
      },
      {
        "id": "opt_2",
        "ka": "რუსეთი",
        "en": "Russia"
      },
      {
        "id": "opt_3",
        "ka": "არაბთა გაერთ. საამიროები",
        "en": "UAE"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ისტორიაში პირველი მუნდიალი ახლო აღმოსავლეთში (ზამთარში ჩატარდა).",
      "en": "First World Cup ever held in the Middle East, played in Nov–Dec."
    },
    "fact": {
      "ka": "2022 წლის მუნდიალი კატარში ჩატარდა და არგენტინის გამარჯვებით დასრულდა.",
      "en": "Qatar 2022 ended with Argentina lifting the trophy."
    }
  },
  {
    "id": 227,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "დინამო თბილისი",
        "ლოკომოტივი თბ.",
        "ვალენსია",
        "ლივერპული"
      ],
      "en": [
        "Dinamo Tbilisi",
        "Lokomotivi Tbilisi",
        "Valencia",
        "Liverpool"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg/500px-Liverpool_Players_04012026_%285%29_-_Mamardashvili.jpg",
    "options": [
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ჩეხეთთან ევრო 2024-ის მატჩში 11 სეივი შეასრულა.",
      "en": "Made 11 saves in a single Euro 2024 match against Czechia."
    },
    "fact": {
      "ka": "გიორგი მამარდაშვილი ვალენსიაში ბრწყინავდა და ლივერპულმა შეიძინა.",
      "en": "Giorgi Mamardashvili starred at Valencia before sealing a move to Liverpool."
    }
  },
  {
    "id": 228,
    "type": "trivia",
    "category": "football",
    "reward": 18,
    "prompt": {
      "ka": "ვინ გაიტანა 2010 წლის მსოფლიო ჩემპიონატის ფინალში გამარჯვების გოლი ესპანეთისთვის (116')?",
      "en": "Who scored Spain's 116th-minute winner in the 2010 World Cup Final?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "დავიდ ვილია",
        "en": "David Villa"
      },
      {
        "id": "opt_1",
        "ka": "ჩავი ერნანდესი",
        "en": "Xavi"
      },
      {
        "id": "opt_2",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "opt_3",
        "ka": "ფერნანდო ტორესი",
        "en": "Fernando Torres"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ბარსელონას #8 ნახევარმცველი.",
      "en": "Barcelona's legendary #8 midfielder."
    },
    "fact": {
      "ka": "ინიესტას გოლმა ნიდერლანდებთან (1:0) ესპანეთს პირველი მსოფლიო ჩემპიონობა მოუტანა.",
      "en": "Iniesta's volley against the Netherlands gave Spain its first World Cup."
    }
  },
  {
    "id": 229,
    "type": "split3",
    "category": "football",
    "reward": 30,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Zlatan_Ibrahimović",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Robert_Lewandowski",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Andrés_Iniesta",
        "img": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      }
    ],
    "choices": [
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      }
    ],
    "answer": [
      "Zlatan_Ibrahimović",
      "Robert_Lewandowski",
      "Andrés_Iniesta"
    ],
    "hint": {
      "ka": "შვედი გიგანტი თავდამსხმელი, პოლონელი გოლების მანქანა და ბარსას #8.",
      "en": "Swedish giant striker, Polish goal machine, and Barça's #8."
    },
    "fact": {
      "ka": "იბრაჰიმოვიჩი + ლევანდოვსკი + ინიესტა!",
      "en": "Ibrahimović + Lewandowski + Iniesta!"
    }
  },
  {
    "id": 230,
    "type": "stat",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the footballer from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇵🇱 ეროვნება: პოლონეთი",
        "⚡ 5 გოლი 9 წუთში",
        "🏆 ჩემპიონთა ლიგა: 2020",
        "🔵🔴 ბარსელონას ცხრიანი"
      ],
      "en": [
        "🇵🇱 Nation: Poland",
        "⚡ 5 goals in 9 minutes",
        "🏆 Champions League: 2020",
        "🔵🔴 Barcelona #9"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg",
    "options": [
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ბუნდესლიგაში ერთ სეზონში 41 გოლით რეკორდი მოხსნა.",
      "en": "Broke the Bundesliga single-season goal record with 41 goals."
    },
    "fact": {
      "ka": "რობერტ ლევანდოვსკი ბუნდესლიგის ისტორიაში მეორე საუკეთესო ბომბარდირია.",
      "en": "Robert Lewandowski is the 2nd highest scorer in Bundesliga history."
    }
  },
  {
    "id": 231,
    "type": "career",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "დინამო ზაგრები",
        "ტოტენჰემი",
        "რეალ მადრიდი"
      ],
      "en": [
        "Dinamo Zagreb",
        "Tottenham Hotspur",
        "Real Madrid"
      ]
    },
    "portrait": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg",
    "options": [
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "2018 წელს ოქროს ბურთი მოიგო და მესი-რონალდუს ეპოქა შეწყვიტა.",
      "en": "Won the 2018 Ballon d'Or, breaking the Messi-Ronaldo streak."
    },
    "fact": {
      "ka": "ლუკა მოდრიჩმა რეალ მადრიდთან ერთად 6 ჩემპიონთა ლიგა მოიგო.",
      "en": "Luka Modrić won 6 Champions League titles with Real Madrid."
    }
  },
  {
    "id": 232,
    "type": "trivia",
    "category": "sport",
    "reward": 18,
    "prompt": {
      "ka": "🏀 NBA-ს რომელი გუნდის შემადგენლობაში გახდა ზაზა ფაჩულია ორჯერ ჩემპიონი (2017, 2018)?",
      "en": "🏀 With which NBA team did Zaza Pachulia win two championships (2017, 2018)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ატლანტა ჰოქსი",
        "en": "Atlanta Hawks"
      },
      {
        "id": "opt_1",
        "ka": "გოლდენ სტეიტ უორიორსი",
        "en": "Golden State Warriors"
      },
      {
        "id": "opt_2",
        "ka": "მილუოკი ბაქსი",
        "en": "Milwaukee Bucks"
      },
      {
        "id": "opt_3",
        "ka": "დალას მავერიქსი",
        "en": "Dallas Mavericks"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "სტეფ კარისა და კევინ დურანტის გუნდი.",
      "en": "The team of Stephen Curry and Kevin Durant."
    },
    "fact": {
      "ka": "ზაზა ფაჩულია ორივე საჩემპიონო სეზონში უორიორსის სასტარტო ცენტრი იყო!",
      "en": "Zaza Pachulia was the Warriors' starting center for back-to-back NBA titles."
    }
  },
  {
    "id": 233,
    "type": "trivia",
    "category": "sport",
    "reward": 18,
    "prompt": {
      "ka": "🏋️ რამდენი ოლიმპიური ოქროს მედალი აქვს მოპოვებული ძალოსან ლაშა ტალახაძეს?",
      "en": "🏋️ How many Olympic gold medals has weightlifter Lasha Talakhadze won?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "1 ოქრო",
        "en": "1 gold"
      },
      {
        "id": "opt_1",
        "ka": "2 ოქრო",
        "en": "2 golds"
      },
      {
        "id": "opt_2",
        "ka": "3 ოქრო",
        "en": "3 golds"
      },
      {
        "id": "opt_3",
        "ka": "4 ოქრო",
        "en": "4 golds"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "რიო 2016, ტოკიო 2020 და პარიზი 2024!",
      "en": "Rio 2016, Tokyo 2020, and Paris 2024!"
    },
    "fact": {
      "ka": "ლაშა ტალახაძე დამოუკიდებელი საქართველოს ისტორიაში ერთადერთი 3-გზის ოლიმპიური ჩემპიონია!",
      "en": "Lasha Talakhadze is Georgia's first three-time Olympic gold medalist!"
    }
  },
  {
    "id": 234,
    "type": "trivia",
    "category": "sport",
    "reward": 18,
    "prompt": {
      "ka": "🎾 რომელი „დიდი სლემის“ საჩოგბურთო ტურნირი იმართება ბალახის საფარზე?",
      "en": "🎾 Which tennis Grand Slam tournament is played on grass courts?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "როლან გაროსი",
        "en": "French Open"
      },
      {
        "id": "opt_1",
        "ka": "US Open",
        "en": "US Open"
      },
      {
        "id": "opt_2",
        "ka": "უიმბლდონი",
        "en": "Wimbledon"
      },
      {
        "id": "opt_3",
        "ka": "Australian Open",
        "en": "Australian Open"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ტარდება ლონდონში და გამოირჩევა მკაცრი თეთრი დრეს-კოდით.",
      "en": "Held in London and famous for its all-white dress code."
    },
    "fact": {
      "ka": "უიმბლდონი მსოფლიოს უძველესი საჩოგბურთო ტურნირია (1877 წლიდან).",
      "en": "Wimbledon is the oldest tennis tournament in the world, founded in 1877."
    }
  }
];
