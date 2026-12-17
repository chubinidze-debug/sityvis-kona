// Sports Arena challenges (48 medium-hard football-prioritized & varied challenges).
// All faces served from aligned 260x300 local crops in assets/faces/.
export const SPORT_HINT_PRICE = 15;

export const SPORTS_CHALLENGES = [
  {
    "id": 201,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Khvicha_Kvaratskhelia",
        "img": "./assets/faces/khvicha_kvaratskhelia.jpg?v=12",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Lionel_Messi",
        "img": "./assets/faces/lionel_messi.jpg?v=12",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Cristiano_Ronaldo",
        "img": "./assets/faces/cristiano_ronaldo.jpg?v=12",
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
      "en": "Top: Georgian star; middle: Argentina #10; bottom: Portugal #7."
    },
    "fact": {
      "ka": "კვარაცხელია + მესი + რონალდუ!",
      "en": "Kvaratskhelia + Messi + Ronaldo!"
    }
  },
  {
    "id": 202,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ბრეშა",
        "ინტერი",
        "რეჯინა",
        "ბრეშა",
        "მილანი",
        "იუვენტუსი",
        "NYCFC"
      ],
      "en": [
        "Brescia",
        "Inter Milan",
        "Reggina",
        "Brescia",
        "AC Milan",
        "Juventus",
        "NYCFC"
      ]
    },
    "portrait": "./assets/faces/andrea_pirlo.jpg?v=12",
    "options": [
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Clarence_Seedorf",
        "ka": "კლარენს ზეედორფი",
        "en": "Clarence Seedorf"
      },
      {
        "id": "Gennaro_Gattuso",
        "ka": "ჯენარო გატუზო",
        "en": "Gennaro Gattuso"
      },
      {
        "id": "Roberto_Baggio",
        "ka": "რობერტო ბაჯო",
        "en": "Roberto Baggio"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "„მილანში“ ანჩელოტიმ ის ფლეიმეიქერად (Regista) გადაიყვანა.",
      "en": "Ancelotti converted him into a deep-lying playmaker at AC Milan."
    },
    "fact": {
      "ka": "ანდრეა პირლომ ინტერიდან მილანში გადასვლის შემდეგ ორი ჩემპიონთა ლიგა მოიგო.",
      "en": "Andrea Pirlo won two UCL titles at Milan after leaving Inter."
    }
  },
  {
    "id": 203,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 3 სხვადასხვა კლუბთან UCL",
        "🇳🇱 აიაქსი 1995, რეალი 1998",
        "🔴⚫ მილანი 2003, 2007",
        "🎓 ბრაზილიური ბოტაფოგოს ექს-კაპიტანი"
      ],
      "en": [
        "🏆 UCL with 3 different clubs",
        "🇳🇱 Ajax 1995, Real Madrid 1998",
        "🔴⚫ AC Milan 2003 & 2007",
        "🇳🇱 87 caps for Netherlands"
      ]
    },
    "options": [
      {
        "id": "Clarence_Seedorf",
        "ka": "კლარენს ზეედორფი",
        "en": "Clarence Seedorf"
      },
      {
        "id": "Edgar_Davids",
        "ka": "ედგარ დავიდსი",
        "en": "Edgar Davids"
      },
      {
        "id": "Ruud_Gullit",
        "ka": "რუდ გულიტი",
        "en": "Ruud Gullit"
      },
      {
        "id": "Frank_Rijkaard",
        "ka": "ფრანკ რაიკარდი",
        "en": "Frank Rijkaard"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ერთადერთი ფეხბურთელი, ვინც ჩემპიონთა ლიგა 3 სხვადასხვა კლუბთან მოიგო.",
      "en": "The only player to win the Champions League with three different clubs."
    },
    "fact": {
      "ka": "კლარენს ზეედორფმა ჩემპიონთა ლიგა აიაქსთან (1995), რეალთან (1998) და მილანთან (2003, 2007) მოიგო!",
      "en": "Clarence Seedorf lifted the UCL trophy with Ajax, Real Madrid, and AC Milan!"
    }
  },
  {
    "id": 204,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "ვინ ჩააწოდა კუთხური 2014 წლის UCL ფინალში (92:48), საიდანაც სერხიო რამოსმა გაათანაბრა?",
      "en": "Who took the 92:48 corner kick that Sergio Ramos headed in during the 2014 UCL Final?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ანხელ დი მარია",
        "en": "Ángel Di María"
      },
      {
        "id": "opt_1",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "opt_2",
        "ka": "ტონი კროოსი",
        "en": "Toni Kroos"
      },
      {
        "id": "opt_3",
        "ka": "ისკო",
        "en": "Isco"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ხორვატი #19 (იმ სეზონში) ნახევარმცველი, 2018 წლის ოქროს ბურთის მფლობელი.",
      "en": "Croatian midfield maestro who later won the 2018 Ballon d'Or."
    },
    "fact": {
      "ka": "ტონი კროოსი რეალში მხოლოდ 2014 წლის ზაფხულში გადავიდა — ლისაბონის კუთხური მოდრიჩმა მოაწოდა!",
      "en": "Toni Kroos hadn't even joined Real Madrid yet — Luka Modrić swung in the 92:48 corner."
    }
  },
  {
    "id": 205,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Giorgi_Mamardashvili",
        "img": "./assets/faces/giorgi_mamardashvili.jpg?v=12",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Georges_Mikautadze",
        "img": "./assets/faces/georges_mikautadze.jpg?v=12",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Luka_Modrić",
        "img": "./assets/faces/luka_modric.jpg?v=12",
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
      "ka": "პირველი ორი საქართველოს ნაკრების გმირია, მესამე — ხორვატი მაესტრო.",
      "en": "First two are Georgian Euro 2024 heroes; bottom is Croatian Ballon d'Or winner."
    },
    "fact": {
      "ka": "მამარდაშვილი + მიქაუტაძე + მოდრიჩი!",
      "en": "Mamardashvili + Mikautadze + Modrić!"
    }
  },
  {
    "id": 206,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელ კლუბთან ერთად მოიგო ჟოზე მოურინიომ თავისი პირველი ჩემპიონთა ლიგა (2004)?",
      "en": "Which club did José Mourinho win his first UEFA Champions League title with in 2004?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ჩელსი",
        "en": "Chelsea"
      },
      {
        "id": "opt_1",
        "ka": "პორტუ",
        "en": "Porto"
      },
      {
        "id": "opt_2",
        "ka": "ინტერი",
        "en": "Inter Milan"
      },
      {
        "id": "opt_3",
        "ka": "ბენფიკა",
        "en": "Benfica"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ფინალში „მონაკო“ 3:0 დაამარცხეს გელზენკირხენში.",
      "en": "They beat Monaco 3–0 in the final in Gelsenkirchen."
    },
    "fact": {
      "ka": "პორტუში 2003-ში უეფას თასი და 2004-ში ჩემპიონთა ლიგა მოიგო, რის შემდეგაც ჩელსიში გადავიდა.",
      "en": "Mourinho won the 2003 UEFA Cup and 2004 UCL with Porto before moving to Chelsea."
    }
  },
  {
    "id": 207,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "გენკი",
        "ჩელსი",
        "ვერდერი (იჯ.)",
        "ვოლფსბურგი",
        "მანჩესტერ სიტი"
      ],
      "en": [
        "Genk",
        "Chelsea",
        "Werder Bremen (loan)",
        "Wolfsburg",
        "Manchester City"
      ]
    },
    "portrait": "./assets/faces/kevin_de_bruyne.jpg?v=12",
    "options": [
      {
        "id": "Eden_Hazard",
        "ka": "ედენ აზარი",
        "en": "Eden Hazard"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Romelu_Lukaku",
        "ka": "რომელუ ლუკაკუ",
        "en": "Romelu Lukaku"
      },
      {
        "id": "Christian_Pulisic",
        "ka": "კრისტიან პულიშიჩი",
        "en": "Christian Pulisic"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "2014–15 წლებში ბუნდესლიგის წლის ფეხბურთელი გახდა ვოლფსბურგში.",
      "en": "Named Bundesliga Player of the Year in 2014–15 at Wolfsburg."
    },
    "fact": {
      "ka": "კევინ დე ბრუინმა ჩელსიდან წასვლის შემდეგ გერმანიაში გაიბრწყინა და სიტის ლეგენდა გახდა.",
      "en": "Kevin De Bruyne rebuilt in Germany before becoming Man City's assist king."
    }
  },
  {
    "id": 208,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇬🇪 ნაკრების ყველა დროის ბომბარდირი (26)",
        "🇳🇱 აიაქსსა და AZ ალკმაარში თამაშობდა",
        "🏴󠁧󠁢󠁳󠁣󠁴󠁿 რეინჯერსთან სკოტ. ტრებლი (2003)",
        "🇹🇷 ტრაბზონსპორის ლეგენდა"
      ],
      "en": [
        "🇬🇪 Georgia all-time top scorer (26)",
        "🇳🇱 Played for Ajax & AZ Alkmaar",
        "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Rangers 2003 Treble winner",
        "🇹🇷 Trabzonspor club icon"
      ]
    },
    "options": [
      {
        "id": "Temur_Ketsbaia",
        "ka": "თემურ ქეცბაია",
        "en": "Temur Ketsbaia"
      },
      {
        "id": "Shota_Arveladze",
        "ka": "შოთა არველაძე",
        "en": "Shota Arveladze"
      },
      {
        "id": "Giorgi_Demetradze",
        "ka": "გიორგი დემეტრაძე",
        "en": "Giorgi Demetradze"
      },
      {
        "id": "Aleksandre_Iashvili",
        "ka": "ალექსანდრე იაშვილი",
        "en": "Aleksandre Iashvili"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "მისი ტყუპისცალი ძმა აჩი ასევე ნაკრებში თამაშობდა.",
      "en": "His twin brother Archil also played for the Georgia national team."
    },
    "fact": {
      "ka": "შოთა არველაძე 26 გოლით საქართველოს ეროვნული ნაკრების ყველა დროის რეკორდსმენია.",
      "en": "Shota Arveladze remains Georgia's all-time top scorer with 26 international goals."
    }
  },
  {
    "id": 209,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Kylian_Mbappé",
        "img": "./assets/faces/kylian_mbappe.jpg?v=12",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Erling_Haaland",
        "img": "./assets/faces/erling_haaland.jpg?v=12",
        "ka": "ერლინგ ჰაალანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Jude_Bellingham",
        "img": "./assets/faces/jude_bellingham.jpg?v=12",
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
      "ka": "ახალი თაობის სამი ევროპელი სუპერვარსკვლავი (საფრანგეთი, ნორვეგია, ინგლისი).",
      "en": "Three modern European superstars (France, Norway, England)."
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
    "reward": 20,
    "prompt": {
      "ka": "2005 წლის სტამბოლის ფინალში („მილანი“ – „ლივერპული“) ვინ იყო ლივერპულის მეკარე პენალტების სერიაში?",
      "en": "Who was Liverpool's goalkeeper during the famous 2005 Istanbul UCL Final shootout?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "პეპე რეინა",
        "en": "Pepe Reina"
      },
      {
        "id": "opt_1",
        "ka": "იერჟი დუდეკი",
        "en": "Jerzy Dudek"
      },
      {
        "id": "opt_2",
        "ka": "დევიდ ჯეიმსი",
        "en": "David James"
      },
      {
        "id": "opt_3",
        "ka": "სიმონ მინოლე",
        "en": "Simon Mignolet"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "პოლონელი მეკარე, რომელმაც გრობელარის ცნობილი „სპაგეტის ფეხები“ გაიმეორა.",
      "en": "Polish keeper famous for his 'spaghetti legs' distraction on the goal line."
    },
    "fact": {
      "ka": "დუდეკმა ჯერ 119-ე წუთზე შევჩენკოს სასწაული დარტყმა აიღო, შემდეგ კი პენალტები მოიგერია.",
      "en": "Jerzy Dudek denied Shevchenko's double point-blank shot and saved in the shootout."
    }
  },
  {
    "id": 211,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "მან. იუნაიტედი",
        "პრესტონი (იჯ.)",
        "რეალ მადრიდი",
        "ლა გალაქსი",
        "მილანი",
        "პსჟ"
      ],
      "en": [
        "Man United",
        "Preston NE (loan)",
        "Real Madrid",
        "LA Galaxy",
        "AC Milan",
        "PSG"
      ]
    },
    "portrait": "./assets/faces/david_beckham.jpg?v=12",
    "options": [
      {
        "id": "Michael_Owen",
        "ka": "მაიკლ ოუენი",
        "en": "Michael Owen"
      },
      {
        "id": "Steven_Gerrard",
        "ka": "სტივენ ჯერარდი",
        "en": "Steven Gerrard"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Wayne_Rooney",
        "ka": "უეინ რუნი",
        "en": "Wayne Rooney"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "პრემიერ ლიგაში საჯარიმო დარტყმების ყველა დროის რეკორდსმენი (18 გოლი).",
      "en": "All-time Premier League free-kick goal record holder (18)."
    },
    "fact": {
      "ka": "დევიდ ბექჰემმა კარიერა 2013 წელს პსჟ-ში დაასრულა.",
      "en": "David Beckham finished his playing career at PSG in 2013."
    }
  },
  {
    "id": 212,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇩🇪 351 მატჩი ბუნდესლიგაში",
        "🇬🇪 100 მატჩი საქართველოს ნაკრებში",
        "🔵 ფრაიბურგი, შალკე, ჰერტა",
        "📌 უნივერსალური მარცხენა ფლანგელი"
      ],
      "en": [
        "🇩🇪 351 Bundesliga appearances",
        "🇬🇪 First Georgian to reach 100 caps",
        "🔵 Freiburg, Schalke 04, Hertha BSC",
        "📌 Left-back / midfielder"
      ]
    },
    "options": [
      {
        "id": "Kakha_Kaladze",
        "ka": "კახა კალაძე",
        "en": "Kakha Kaladze"
      },
      {
        "id": "Levan_Kobiashvili",
        "ka": "ლევან კობიაშვილი",
        "en": "Levan Kobiashvili"
      },
      {
        "id": "Zurab_Khizanishvili",
        "ka": "ზურაბ ხიზანიშვილი",
        "en": "Zurab Khizanishvili"
      },
      {
        "id": "Jaba_Kankava",
        "ka": "ჯაბა კანკავა",
        "en": "Jaba Kankava"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "გერმანიაში 16 წელზე მეტი გაატარა და ჩემპიონთა ლიგაზე ჰეთ-თრიკი აქვს შესრულებული პსვ-სთან.",
      "en": "Scored a UCL hat-trick for Schalke vs PSV in 2005."
    },
    "fact": {
      "ka": "ლევან კობიაშვილმა 2011 წელს საბერძნეთთან მე-100 სანაკრებო მატჩი ჩაატარა.",
      "en": "Levan Kobiashvili was the first Georgian player to earn 100 international caps."
    }
  },
  {
    "id": 213,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Ronaldinho",
        "img": "./assets/faces/ronaldinho.jpg?v=12",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Zinedine_Zidane",
        "img": "./assets/faces/zinedine_zidane.jpg?v=12",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "David_Beckham",
        "img": "./assets/faces/david_beckham.jpg?v=12",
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
      "ka": "2000-იანი წლების სამი ლეგენდა: ბრაზილიელი, ფრანგი და ინგლისელი.",
      "en": "Three 2000s legends: Brazilian, French, English."
    },
    "fact": {
      "ka": "რონალდინიო + ზიდანი + ბექჰემი!",
      "en": "Ronaldinho + Zidane + Beckham!"
    }
  },
  {
    "id": 214,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "1981 წლის თასების თასის ფინალში („დინამო თბილისი“ 2:1 „კარლ ცაისი“) ვინ გაიტანა გამარჯვების გოლი 87-ე წუთზე?",
      "en": "Who scored Dinamo Tbilisi's 87th-minute winner in the 1981 Cup Winners' Cup Final?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "დავით ყიფიანი",
        "en": "David Kipiani"
      },
      {
        "id": "opt_1",
        "ka": "ვლადიმერ გუცაევი",
        "en": "Vladimer Gutsaev"
      },
      {
        "id": "opt_2",
        "ka": "ვიტალი დარასელია",
        "en": "Vitali Daraselia"
      },
      {
        "id": "opt_3",
        "ka": "რამაზ შენგელია",
        "en": "Ramaz Shengelia"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ყიფიანის პასის შემდეგ 23 წლის ნახევარმცველმა ორი მცველი მოატყუა.",
      "en": "The 23-year-old midfielder dribbled past two defenders after Kipiani's pass."
    },
    "fact": {
      "ka": "პირველი გოლი გუცაევმა გაიტანა 67-ე წუთზე, ხოლო 87-ეზე — ვიტალი დარასელიამ!",
      "en": "Gutsaev equalized in the 67th minute and Vitali Daraselia struck the 87th-minute winner."
    }
  },
  {
    "id": 215,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ლეიტონ ორიენტი",
        "მილუოლი",
        "ნორვიჩი",
        "ლესტერი",
        "ტოტენჰემი",
        "ბაიერნი"
      ],
      "en": [
        "Leyton Orient",
        "Millwall",
        "Norwich",
        "Leicester",
        "Tottenham",
        "Bayern Munich"
      ]
    },
    "portrait": "./assets/faces/harry_kane.jpg?v=12",
    "options": [
      {
        "id": "Jamie_Vardy",
        "ka": "ჯეიმი ვარდი",
        "en": "Jamie Vardy"
      },
      {
        "id": "Bukayo_Saka",
        "ka": "ბუკაიო საკა",
        "en": "Bukayo Saka"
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
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "4 იჯარის შემდეგ 213 გოლი გაიტანა პრემიერ ლიგაში.",
      "en": "After four Championship/League One loans, scored 213 Premier League goals."
    },
    "fact": {
      "ka": "ჰარი კეინი ინგლისის ნაკრების ყველა დროის საუკეთესო ბომბარდირია.",
      "en": "Harry Kane is England's all-time leading goalscorer."
    }
  },
  {
    "id": 216,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "👶 ევრო 2024-ის ყველაზე ახალგაზრდა მეგოლე (16 წ.)",
        "🇪🇸 საფრანგეთთან ნახევარფინალში გოლი",
        "🔵🔴 ლა მასიას აღზრდილი (#19)",
        "🏆 Golden Boy 2024"
      ],
      "en": [
        "👶 Youngest Euro scorer ever (16y 362d)",
        "🇪🇸 Curled winner vs France in SF",
        "🔵🔴 La Masia prodigy",
        "🏆 2024 Golden Boy & Kopa Trophy"
      ]
    },
    "options": [
      {
        "id": "Gavi",
        "ka": "გავი",
        "en": "Gavi"
      },
      {
        "id": "Pedri",
        "ka": "პედრი",
        "en": "Pedri"
      },
      {
        "id": "Lamine_Yamal",
        "ka": "ლამინ იამალი",
        "en": "Lamine Yamal"
      },
      {
        "id": "Pau_Cubarsi",
        "ka": "პაუ კუბარსი",
        "en": "Pau Cubarsí"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ევრო 2024-ის ფინალის წინა დღეს გახდა 17 წლის.",
      "en": "Turned 17 the day before the Euro 2024 Final."
    },
    "fact": {
      "ka": "ლამინ იამალმა პელეს და სხვა ვუნდერკინდების ასაკობრივი რეკორდები მოხსნა.",
      "en": "Lamine Yamal shattered Euro youngest-player and youngest-scorer records."
    }
  },
  {
    "id": 217,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Mohamed_Salah",
        "img": "./assets/faces/mohamed_salah.jpg?v=12",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Kevin_De_Bruyne",
        "img": "./assets/faces/kevin_de_bruyne.jpg?v=12",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Harry_Kane",
        "img": "./assets/faces/harry_kane.jpg?v=12",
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
      "ka": "პრემიერ ლიგის სამი ვარსკვლავი: ეგვიპტელი, ბელგიელი და ინგლისელი.",
      "en": "Three Premier League icons: Egyptian, Belgian, English."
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
    "reward": 20,
    "prompt": {
      "ka": "რომელმა ქართველმა ფეხბურთელმა მოიგო ზედიზედ ორჯერ „მანჩესტერ სიტის“ წლის საუკეთესო მოთამაშის პრიზი (1996, 1997)?",
      "en": "Which Georgian player won Manchester City's Player of the Year twice in a row (1996, 1997)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "გიორგი ქინქლაძე",
        "en": "Giorgi Kinkladze"
      },
      {
        "id": "opt_1",
        "ka": "მიხეილ ყაველაშვილი",
        "en": "Mikheil Kavelashvili"
      },
      {
        "id": "opt_2",
        "ka": "კახა ცხადაძე",
        "en": "Kakha Tskhadadze"
      },
      {
        "id": "opt_3",
        "ka": "არჩილ არველაძე",
        "en": "Archil Arveladze"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "„მეინ როუდის“ გულშემატკივრების კერპი #7, საუთჰემპტონთან სასწაული დრიბლინგით.",
      "en": "Maine Road's #7 cult hero known for his solo dribble goal vs Southampton."
    },
    "fact": {
      "ka": "გიორგი ქინქლაძემ მეორე დივიზიონში გავარდნის შემდეგაც უერთგულა სიტის და ლეგენდად დარჩა.",
      "en": "Giorgi Kinkladze stayed loyal after relegation and remained a Man City cult hero."
    }
  },
  {
    "id": 219,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ზნიჩ პრუშკუვი",
        "ლეხ პოზნანი",
        "დორტმუნდი",
        "ბაიერნი",
        "ბარსელონა"
      ],
      "en": [
        "Znicz Pruszków",
        "Lech Poznań",
        "Borussia Dortmund",
        "Bayern Munich",
        "Barcelona"
      ]
    },
    "portrait": "./assets/faces/robert_lewandowski.jpg?v=12",
    "options": [
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Arkadiusz_Milik",
        "ka": "არკადიუშ მილიკი",
        "en": "Arkadiusz Milik"
      },
      {
        "id": "Piotr_Zielinski",
        "ka": "პიოტრ ზიელინსკი",
        "en": "Piotr Zieliński"
      },
      {
        "id": "Krzysztof_Piatek",
        "ka": "კშიშტოფ პიონტეკი",
        "en": "Krzysztof Piątek"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2013 წელს დორტმუნდის მაისურით რეალ მადრიდს ნახევარფინალში 4 გოლი გაუტანა.",
      "en": "Scored 4 goals in one UCL semi-final match against Real Madrid in 2013."
    },
    "fact": {
      "ka": "პოლონეთის მე-2 ლიგის ბომბარდირობიდან ევროპის ოქროს ბუცამდე!",
      "en": "From Polish third/second tier top scorer to 2× European Golden Shoe!"
    }
  },
  {
    "id": 220,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🛡️ უკანასკნელი მცველი Ballon d'Or-ით (2006)",
        "🇮🇹 მუნდიალ 2006-ის კაპიტანი",
        "⚪ პარმა, ინტერი, იუვენტუსი, რეალი",
        "📏 სიმაღლე: 176 სმ (ცენტრალური მცველი)"
      ],
      "en": [
        "🛡️ Last defender to win Ballon d'Or (2006)",
        "🇮🇹 Captained Italy to 2006 World Cup",
        "⚪ Parma, Inter, Juventus, Real Madrid",
        "📏 Only 1.76m tall center-back"
      ]
    },
    "options": [
      {
        "id": "Paolo_Maldini",
        "ka": "პაოლო მალდინი",
        "en": "Paolo Maldini"
      },
      {
        "id": "Alessandro_Nesta",
        "ka": "ალესანდრო ნესტა",
        "en": "Alessandro Nesta"
      },
      {
        "id": "Fabio_Cannavaro",
        "ka": "ფაბიო კანავარო",
        "en": "Fabio Cannavaro"
      },
      {
        "id": "Franco_Baresi",
        "ka": "ფრანკო ბარეზი",
        "en": "Franco Baresi"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ბუფონსა და ტიერი ანრის აჯობა 2006 წლის ოქროს ბურთზე.",
      "en": "Beat Gianluigi Buffon and Thierry Henry for the 2006 Ballon d'Or."
    },
    "fact": {
      "ka": "ფაბიო კანავარო ერთადერთი ცენტრალური მცველია, ვინც FIFA World Player და ოქროს ბურთი მოიგო.",
      "en": "Fabio Cannavaro was the last defender to claim the Ballon d'Or."
    }
  },
  {
    "id": 221,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Neymar",
        "img": "./assets/faces/neymar.jpg?v=12",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Vinícius_Júnior",
        "img": "./assets/faces/vinicius_junior.jpg?v=12",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Karim_Benzema",
        "img": "./assets/faces/karim_benzema.jpg?v=12",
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
      "ka": "ორი ბრაზილიელი გარემარბი და ფრანგი ოქროს ბურთის მფლობელი ფორვარდი.",
      "en": "Two Brazilian wingers and a French Ballon d'Or striker."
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
    "reward": 20,
    "prompt": {
      "ka": "2024 წლის 26 მარტს საქართველომ საბერძნეთი პენალტების სერიაში დაამარცხა — რა ანგარიშით მოიგო საქართველომ სერია?",
      "en": "Georgia beat Greece on penalties on March 26, 2024 to reach Euro 2024 — what was the shootout score?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "3:2",
        "en": "3–2"
      },
      {
        "id": "opt_1",
        "ka": "4:2",
        "en": "4–2"
      },
      {
        "id": "opt_2",
        "ka": "5:4",
        "en": "5–4"
      },
      {
        "id": "opt_3",
        "ka": "4:3",
        "en": "4–3"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "მამარდაშვილმა ბაკასეტასს აუღო, იაკუმაკისმა ააცილა, გადამწყვეტი კი კვეკვესკირმა გაიტანა.",
      "en": "Mamardashvili saved Bakasetas's kick; Giakoumakis fired wide; Kvekveskiri sealed it."
    },
    "fact": {
      "ka": "ქოჩორაშვილმა, დავითაშვილმა, დვალმა და კვეკვესკირმა გაიტანეს — 4:2 პენალტებში!",
      "en": "Kochorashvili, Davitashvili, Dvali, and Kvekveskiri converted to win 4–2 on penalties."
    }
  },
  {
    "id": 223,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ზრინსკი მოსტარი",
        "ინტერ ზაპრეშიჩი",
        "დინამო ზაგრები",
        "ტოტენჰემი",
        "რეალ მადრიდი"
      ],
      "en": [
        "Zrinjski Mostar",
        "Inter Zaprešić",
        "Dinamo Zagreb",
        "Tottenham",
        "Real Madrid"
      ]
    },
    "portrait": "./assets/faces/luka_modric.jpg?v=12",
    "options": [
      {
        "id": "Ivan_Rakitic",
        "ka": "ივან რაკიტიჩი",
        "en": "Ivan Rakitić"
      },
      {
        "id": "Mateo_Kovacic",
        "ka": "მატეო კოვაჩიჩი",
        "en": "Mateo Kovačić"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Marcelo_Brozovic",
        "ka": "მარცელო ბროზოვიჩი",
        "en": "Marcelo Brozović"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ბოსნიის ლიგაში 18 წლის ასაკში საუკეთესო მოთამაშე გახდა.",
      "en": "Named Bosnian Premier League Player of the Year at just 18."
    },
    "fact": {
      "ka": "ლუკა მოდრიჩი ბავშვობაში ლტოლვილთა ბანაკში ცხოვრობდა, შემდეგ კი 2018-ში ოქროს ბურთი მოიგო.",
      "en": "Luka Modrić won the 2018 Ballon d'Or and 6 UCL titles with Real Madrid."
    }
  },
  {
    "id": 224,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 მოიგო: მუნდიალი + UCL + კოპა ლიბერტადორესი",
        "🏅 ოქროს ბურთი: 2005",
        "👏 ბერნაბეუზე ფეხზე დამდგარი ოვაცია",
        "🇧🇷 პსჟ, ბარსელონა, მილანი, ატლ. მინეირო"
      ],
      "en": [
        "🏆 Won World Cup + UCL + Copa Libertadores",
        "🏅 Ballon d'Or: 2005",
        "👏 Standing ovation at Bernabéu",
        "🇧🇷 PSG, Barcelona, AC Milan"
      ]
    },
    "options": [
      {
        "id": "Rivaldo",
        "ka": "რივალდო",
        "en": "Rivaldo"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Kaka",
        "ka": "კაკა",
        "en": "Kaká"
      },
      {
        "id": "Romario",
        "ka": "რომარიო",
        "en": "Romário"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "2013 წელს ატლეტიკო მინეიროსთან ლიბერტადორესი მოიგო.",
      "en": "Won the 2013 Copa Libertadores with Atlético Mineiro."
    },
    "fact": {
      "ka": "რონალდინიო ფეხბურთის ისტორიაში ერთადერთია, ვისაც მუნდიალი, UCL, ლიბერტადორესი და ოქროს ბურთი აქვს.",
      "en": "Ronaldinho is the only player with World Cup, UCL, Copa Libertadores, and Ballon d'Or."
    },
    "portrait": "./assets/faces/ronaldinho.jpg?v=12"
  },
  {
    "id": 225,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Gianluigi_Buffon",
        "img": "./assets/faces/gianluigi_buffon.jpg?v=12",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Andrea_Pirlo",
        "img": "./assets/faces/andrea_pirlo.jpg?v=12",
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
      "ka": "ორი იტალიელი 2006 წლის ჩემპიონი და ესპანელი კაპიტანი.",
      "en": "Two Italian 2006 world champions and a Spanish captain."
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
    "reward": 20,
    "prompt": {
      "ka": "პრემიერ ლიგის ისტორიაში ერთადერთმა გუნდმა დაასრულა 38-მატჩიანი სეზონი წაუგებლად (2003–04). რომელია?",
      "en": "Which club completed the only unbeaten 38-game Premier League season (2003–04)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "მანჩესტერ იუნაიტედი",
        "en": "Manchester United"
      },
      {
        "id": "opt_1",
        "ka": "არსენალი",
        "en": "Arsenal"
      },
      {
        "id": "opt_2",
        "ka": "ჩელსი",
        "en": "Chelsea"
      },
      {
        "id": "opt_3",
        "ka": "ლივერპული",
        "en": "Liverpool"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "არსენ ვენგერის „დაუმარცხებლები“ (The Invincibles).",
      "en": "Arsène Wenger's 'The Invincibles'."
    },
    "fact": {
      "ka": "არსენალმა 26 მოგებით და 12 ფრით (49-მატჩიანი სერია) ოქროს თასი მიიღო.",
      "en": "Arsenal won 26 and drew 12 to lift the unique gold Premier League trophy."
    }
  },
  {
    "id": 227,
    "type": "career",
    "category": "football",
    "reward": 25,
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
    "portrait": "./assets/faces/mohamed_salah.jpg?v=12",
    "options": [
      {
        "id": "Sadio_Mane",
        "ka": "სადიო მანე",
        "en": "Sadio Mané"
      },
      {
        "id": "Riyad_Mahrez",
        "ka": "რიად მაჰრეზი",
        "en": "Riyad Mahrez"
      },
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Omar_Marmoush",
        "ka": "ომარ მარმუში",
        "en": "Omar Marmoush"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ჩემპიონთა ლიგაზე ბაზელის მაისურით ჩელსის წინააღმდეგ გაბრწყინდა.",
      "en": "Impressed Chelsea by scoring against them twice with Basel in the UCL."
    },
    "fact": {
      "ka": "მოჰამედ სალაჰი ლივერპულის პრემიერ ლიგის ყველა დროის საუკეთესო ბომბარდირია.",
      "en": "Mohamed Salah became Liverpool's all-time top Premier League scorer."
    }
  },
  {
    "id": 228,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🎯 პრემიერ ლიგის რეკორდი: 20 ასისტი 1 სეზონში",
        "🏆 ტრებლი 2022–23",
        "🇧🇪 31 ასისტი ბუნდესლიგაში/სიტიში",
        "🔵 კაპიტანი და #17"
      ],
      "en": [
        "🎯 Tied PL record: 20 assists in a season",
        "🏆 2022–23 Treble Winner",
        "🇧🇪 World Cup 2018 Bronze medalist",
        "🔵 Iconic #17 playmaker"
      ]
    },
    "options": [
      {
        "id": "David_Silva",
        "ka": "დავიდ სილვა",
        "en": "David Silva"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინი",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Mesut_Ozil",
        "ka": "მესუთ იოზილი",
        "en": "Mesut Özil"
      },
      {
        "id": "Cesc_Fabregas",
        "ka": "სესკ ფაბრეგასი",
        "en": "Cesc Fàbregas"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ტიერი ანრის 20-ასისტიანი პრემიერ ლიგის რეკორდი 2019–20 სეზონში გაიმეორა.",
      "en": "Matched Thierry Henry's 20-assist Premier League record in 2019–20."
    },
    "fact": {
      "ka": "კევინ დე ბრუინი პრემიერ ლიგაში 100+ ასისტამდე ყველაზე სწრაფად მივიდა.",
      "en": "De Bruyne reached 100 Premier League assists in fewer games than anyone else."
    },
    "portrait": "./assets/faces/kevin_de_bruyne.jpg?v=12"
  },
  {
    "id": 229,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Zlatan_Ibrahimović",
        "img": "./assets/faces/zlatan_ibrahimovic.jpg?v=12",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Robert_Lewandowski",
        "img": "./assets/faces/robert_lewandowski.jpg?v=12",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Andrés_Iniesta",
        "img": "./assets/faces/andres_iniesta.jpg?v=12",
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
      "ka": "შვედი ფორვარდი, პოლონელი ბომბარდირი და ესპანელი #8.",
      "en": "Swedish striker, Polish goalscorer, and Spanish #8."
    },
    "fact": {
      "ka": "იბრაჰიმოვიჩი + ლევანდოვსკი + ინიესტა!",
      "en": "Ibrahimović + Lewandowski + Iniesta!"
    }
  },
  {
    "id": 230,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "ვინ არის ერთადერთი აფრიკელი ფეხბურთელი, ვისაც „ოქროს ბურთი“ (1995) აქვს მოგებული?",
      "en": "Who is the only African footballer to win the Ballon d'Or (1995)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "დიდიე დროგბა",
        "en": "Didier Drogba"
      },
      {
        "id": "opt_1",
        "ka": "სამუელ ეტო'ო",
        "en": "Samuel Eto'o"
      },
      {
        "id": "opt_2",
        "ka": "ჯორჯ ვეა",
        "en": "George Weah"
      },
      {
        "id": "opt_3",
        "ka": "როჟე მილა",
        "en": "Roger Milla"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ლიბერიელი ფორვარდი (პსჟ / მილანი), რომელიც მოგვიანებით ქვეყნის პრეზიდენტი გახდა.",
      "en": "Liberian striker (PSG / AC Milan) who later became President of Liberia."
    },
    "fact": {
      "ka": "1995 წელს წესები შეიცვალა და არაევროპელებსაც მიეცათ უფლება — პირველსავე წელს ჯორჯ ვეამ მოიგო.",
      "en": "George Weah won in 1995, the first year non-European players became eligible."
    }
  },
  {
    "id": 231,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ბირმინგემ სიტი",
        "დორტმუნდი",
        "რეალ მადრიდი"
      ],
      "en": [
        "Birmingham City",
        "Borussia Dortmund",
        "Real Madrid"
      ]
    },
    "portrait": "./assets/faces/jude_bellingham.jpg?v=12",
    "options": [
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Jadon_Sancho",
        "ka": "ჯეიდონ სანჩო",
        "en": "Jadon Sancho"
      },
      {
        "id": "Declan_Rice",
        "ka": "დეკლან რაისი",
        "en": "Declan Rice"
      },
      {
        "id": "Phil_Foden",
        "ka": "ფილ ფოდენი",
        "en": "Phil Foden"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "17 წლის ასაკში წავიდა ჩემპიონშიპიდან, რის შემდეგაც კლუბმა მისი #22 მაისური უკვდავყო.",
      "en": "Left the Championship at 17; Birmingham City retired his #22 shirt."
    },
    "fact": {
      "ka": "ჯუდ ბელინგემმა რეალში სადებიუტო სეზონში ლა ლიგა და ჩემპიონთა ლიგა მოიგო.",
      "en": "Jude Bellingham won La Liga Player of the Season in his debut Real Madrid year."
    }
  },
  {
    "id": 232,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "⚡ 5 გოლი 9 წუთში",
        "⚽ 41 გოლი 1 ბუნდესლიგის სეზონში",
        "🔥 4 გოლი რეალთან ნახევარფინალში",
        "🇵🇱 80+ გოლი ნაკრებში"
      ],
      "en": [
        "⚡ 5 goals in 8 min 59 sec",
        "⚽ 41 goals in 1 Bundesliga season",
        "🔥 4 goals vs Real Madrid (2013)",
        "🇵🇱 Poland's all-time top scorer"
      ]
    },
    "options": [
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Gerd_Muller",
        "ka": "გერდ მიულერი",
        "en": "Gerd Müller"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Miroslav_Klose",
        "ka": "მიროსლავ კლოზე",
        "en": "Miroslav Klose"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "გერდ მიულერის 40-გოლიანი ბუნდესლიგის რეკორდი 49 წლის შემდეგ მოხსნა (2020–21).",
      "en": "Broke Gerd Müller's 49-year-old Bundesliga goal record in 2020–21."
    },
    "fact": {
      "ka": "რობერტ ლევანდოვსკი ჩემპიონთა ლიგაში 100+ გოლის ავტორია.",
      "en": "Robert Lewandowski is a member of the Champions League 100-goal club."
    },
    "portrait": "./assets/faces/robert_lewandowski.jpg?v=12"
  },
  {
    "id": 233,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Andrea_Pirlo",
        "img": "./assets/faces/andrea_pirlo.jpg?v=12",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Luka_Modrić",
        "img": "./assets/faces/luka_modric.jpg?v=12",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "choices": [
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
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      }
    ],
    "answer": [
      "Andrea_Pirlo",
      "Luka_Modrić",
      "Sergio_Ramos"
    ],
    "hint": {
      "ka": "სამივე ლეგენდამ ჩემპიონთა ლიგა მინიმუმ ორჯერ მოიგო (იტალია, ხორვატია, ესპანეთი).",
      "en": "All three legends won multiple UCL titles (Italy, Croatia, Spain)."
    },
    "fact": {
      "ka": "პირლო + მოდრიჩი + სერხიო რამოსი!",
      "en": "Pirlo + Modrić + Sergio Ramos!"
    }
  },
  {
    "id": 234,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "რომელმა ქვეყანამ უმასპინძლა და მოიგო ისტორიაში პირველი ფიფას მსოფლიო ჩემპიონატი (1930)?",
      "en": "Which country both hosted and won the inaugural FIFA World Cup in 1930?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ბრაზილია",
        "en": "Brazil"
      },
      {
        "id": "opt_1",
        "ka": "იტალია",
        "en": "Italy"
      },
      {
        "id": "opt_2",
        "ka": "ურუგვაი",
        "en": "Uruguay"
      },
      {
        "id": "opt_3",
        "ka": "არგენტინა",
        "en": "Argentina"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ფინალში მონტევიდეოში არგენტინას 4:2 მოუგეს.",
      "en": "They beat Argentina 4–2 in the final in Montevideo."
    },
    "fact": {
      "ka": "ურუგვაიმ მანამდე 1924 და 1928 წლების ოლიმპიადებიც მოიგო (ამიტომ აქვს 4 ვარსკვლავი მაისურზე).",
      "en": "Uruguay defeated Argentina 4–2 in Montevideo to lift the first Jules Rimet Trophy."
    }
  },
  {
    "id": 235,
    "type": "career",
    "category": "football",
    "reward": 25,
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
    "portrait": "./assets/faces/khvicha_kvaratskhelia.jpg?v=12",
    "options": [
      {
        "id": "Zuriko_Davitashvili",
        "ka": "ზურიკო დავითაშვილი",
        "en": "Zuriko Davitashvili"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Giorgi_Chakvetadze",
        "ka": "გიორგი ჩაკვეტაძე",
        "en": "Giorgi Chakvetadze"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "გიორგი მიქაუტაძე",
        "en": "Georges Mikautadze"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "სერია A-ს 2022–23 სეზონის საუკეთესო მოთამაშე (MVP).",
      "en": "Named Serie A Most Valuable Player for 2022–23."
    },
    "fact": {
      "ka": "ხვიჩა კვარაცხელიამ 2023 წელს ნაპოლისთან სკუდეტო მოიგო და 2025-ში პსჟ-ში გადავიდა.",
      "en": "Kvaratskhelia won the Scudetto with Napoli before joining PSG."
    }
  },
  {
    "id": 236,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏅 ოქროს ბურთი: 1998",
        "🧥 ზედიზედ 3 ჩემპიონთა ლიგა მწვრთნელად",
        "⚽ გლაზგო 2002: ჰაეროვანი ვოლეი ფინალში",
        "🇫🇷 კანი, ბორდო, იუვენტუსი, რეალი"
      ],
      "en": [
        "🏅 Ballon d'Or: 1998",
        "🧥 3 consecutive UCL titles as coach",
        "⚽ 2002 Hampden Park left-foot volley",
        "🇫🇷 Cannes, Bordeaux, Juventus, Real"
      ]
    },
    "options": [
      {
        "id": "Michel_Platini",
        "ka": "მიშელ პლატინი",
        "en": "Michel Platini"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Didier_Deschamps",
        "ka": "დიდიე დეშამი",
        "en": "Didier Deschamps"
      },
      {
        "id": "Thierry_Henry",
        "ka": "ტიერი ანრი",
        "en": "Thierry Henry"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "1998 წლის ფინალში ბრაზილიას 2 თავური გოლი გაუტანა.",
      "en": "Scored two headers in the 1998 World Cup Final against Brazil."
    },
    "fact": {
      "ka": "ზინედინ ზიდანი პირველი მწვრთნელია, ვინც ზედიზედ 3 ჩემპიონთა ლიგა მოიგო (2016–2018).",
      "en": "Zinedine Zidane won three UCL titles in a row as Real Madrid head coach."
    },
    "portrait": "./assets/faces/zinedine_zidane.jpg?v=12"
  },
  {
    "id": 237,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Karim_Benzema",
        "img": "./assets/faces/karim_benzema.jpg?v=12",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Mohamed_Salah",
        "img": "./assets/faces/mohamed_salah.jpg?v=12",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Robert_Lewandowski",
        "img": "./assets/faces/robert_lewandowski.jpg?v=12",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      }
    ],
    "choices": [
      {
        "id": "Karim_Benzema",
        "ka": "ქარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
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
    "answer": [
      "Karim_Benzema",
      "Mohamed_Salah",
      "Robert_Lewandowski"
    ],
    "hint": {
      "ka": "სამი სუპერ-ბომბარდირი (საფრანგეთი, ეგვიპტე, პოლონეთი).",
      "en": "Three elite goalscorers (France, Egypt, Poland)."
    },
    "fact": {
      "ka": "ბენზემა + სალაჰი + ლევანდოვსკი!",
      "en": "Benzema + Salah + Lewandowski!"
    }
  },
  {
    "id": 238,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "1986 წლის მუნდიალზე ვის კარში გაიტანა მარადონამ „ღმერთის ხელი“ და „საუკუნის გოლი“ ერთ მატჩში?",
      "en": "Against which opponent did Maradona score both the 'Hand of God' and 'Goal of the Century' in 1986?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "დასავლეთ გერმანია",
        "en": "West Germany"
      },
      {
        "id": "opt_1",
        "ka": "ბელგია",
        "en": "Belgium"
      },
      {
        "id": "opt_2",
        "ka": "ინგლისი",
        "en": "England"
      },
      {
        "id": "opt_3",
        "ka": "იტალია",
        "en": "Italy"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "მეოთხედფინალი აცტეკას სტადიონზე — მეკარე პიტერ შილტონი.",
      "en": "1986 World Cup quarter-final at Estadio Azteca against Peter Shilton."
    },
    "fact": {
      "ka": "მარადონამ ოთხწუთიან ინტერვალში ჯერ ხელით გაიტანა (51'), შემდეგ კი 5 მოთამაშე მოატყუა (55').",
      "en": "In just 4 minutes against England, Maradona scored arguably football's most infamous and greatest goals."
    }
  },
  {
    "id": 239,
    "type": "career",
    "category": "football",
    "reward": 25,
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
        "მან. იუნაიტედი"
      ],
      "en": [
        "Malmö",
        "Ajax",
        "Juventus",
        "Inter Milan",
        "Barcelona",
        "AC Milan",
        "PSG",
        "Man United"
      ]
    },
    "portrait": "./assets/faces/zlatan_ibrahimovic.jpg?v=12",
    "options": [
      {
        "id": "Edinson_Cavani",
        "ka": "ედინსონ კავანი",
        "en": "Edinson Cavani"
      },
      {
        "id": "Henrik_Larsson",
        "ka": "ჰენრიკ ლარსონი",
        "en": "Henrik Larsson"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Olivier_Giroud",
        "ka": "ოლივიე ჟირუ",
        "en": "Olivier Giroud"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ოთხ სხვადასხვა ტოპ-ლიგაში მოიგო ჩემპიონატი (ერედივიზია, სერია A, ლა ლიგა, ლიგა 1).",
      "en": "Won league titles in four top leagues (Netherlands, Italy, Spain, France)."
    },
    "fact": {
      "ka": "ზლატან იბრაჰიმოვიჩმა ოთხ ათწლეულში (1990-იანებიდან 2020-იანებამდე) გაიტანა გოლები.",
      "en": "Zlatan Ibrahimović scored goals across four different decades."
    }
  },
  {
    "id": 240,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🧤 657 მატჩი სერია A-ში (აბსოლუტური რეკორდი)",
        "🏆 1999 უეფას თასი პარმასთან",
        "🇮🇹 176 მატჩი იტალიის ნაკრებში",
        "🥇 2006 მუნდიალზე მხოლოდ 2 გოლი გაუშვა"
      ],
      "en": [
        "🧤 657 Serie A apps (all-time record)",
        "🏆 1999 UEFA Cup with Parma",
        "🇮🇹 176 caps for Italy",
        "🥇 Conceded just 2 goals at 2006 WC"
      ]
    },
    "options": [
      {
        "id": "Dino_Zoff",
        "ka": "დინო ძოფი",
        "en": "Dino Zoff"
      },
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Gianluca_Pagliuca",
        "ka": "ჯანლუკა პალიუკა",
        "en": "Gianluca Pagliuca"
      },
      {
        "id": "Walter_Zenga",
        "ka": "უოლტერ ძენგა",
        "en": "Walter Zenga"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "2006 წლის მუნდიალზე არც ერთი მეტოქის დარტყმა ღია თამაშიდან არ გაუშვია (მხოლოდ ავტოგოლი და პენალტი!).",
      "en": "Didn't concede a single open-play goal at the 2006 World Cup (1 own goal, 1 pen)."
    },
    "fact": {
      "ka": "ჯანლუიჯი ბუფონი 2001 წელს პარმადან იუვენტუსში მაშინდელ სარეკორდო თანხად გადავიდა.",
      "en": "Buffon stayed at Juventus for 19 seasons across two spells."
    },
    "portrait": "./assets/faces/gianluigi_buffon.jpg?v=12"
  },
  {
    "id": 241,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "ვინ წვრთნიდა „ლესტერ სიტის“ 2015–16 წლების სასწაულ საჩემპიონო სეზონში?",
      "en": "Who managed Leicester City during their miraculous 2015–16 Premier League title run?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ბრენდან როჯერსი",
        "en": "Brendan Rodgers"
      },
      {
        "id": "opt_1",
        "ka": "კლაუდიო რანიერი",
        "en": "Claudio Ranieri"
      },
      {
        "id": "opt_2",
        "ka": "ნაიჯელ პირსონი",
        "en": "Nigel Pearson"
      },
      {
        "id": "opt_3",
        "ka": "მაურისიო პოჩეტინო",
        "en": "Mauricio Pochettino"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "იტალიელი სპეციალისტი („Dilly ding, dilly dong!“).",
      "en": "Italian veteran coach famous for 'Dilly ding, dilly dong!'"
    },
    "fact": {
      "ka": "კლაუდიო რანიერიმ 5000/1 შანსის მქონე გუნდს პრემიერ ლიგა მოაგებინა.",
      "en": "Claudio Ranieri guided 5000-to-1 outsiders Leicester to the Premier League title."
    }
  },
  {
    "id": 242,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "ვის ეკუთვნის ერთ მსოფლიო ჩემპიონატზე გატანილი ყველაზე მეტი გოლის რეკორდი (13 გოლი 1958 წელს)?",
      "en": "Who holds the record for most goals in a single World Cup tournament (13 goals in 1958)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "მიულერი",
        "en": "Gerd Müller"
      },
      {
        "id": "opt_1",
        "ka": "ჟიუსტ ფონტენი",
        "en": "Just Fontaine"
      },
      {
        "id": "opt_2",
        "ka": "პელე",
        "en": "Pelé"
      },
      {
        "id": "opt_3",
        "ka": "შანდორ კოჩიში",
        "en": "Sándor Kocsis"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ფრანგი თავდამსხმელი, რომელმაც ეს 13 გოლი სულ 6 მატჩში გაიტანა.",
      "en": "French striker who scored all 13 in just 6 matches in Sweden."
    },
    "fact": {
      "ka": "ჟიუსტ ფონტენის 1958 წლის რეკორდი 65+ წელია ხელუხლებელია.",
      "en": "Just Fontaine's 13 goals in 1958 has stood for over six decades."
    }
  },
  {
    "id": 243,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "1999 წლის UCL ფინალში („ბაიერნი“ 1:2 „მანჩესტერ იუნაიტედი“) ვინ გაიტანა 93-ე წუთზე გამარჯვების გოლი?",
      "en": "Who scored Man United's 93rd-minute winner in the 1999 Champions League Final at Camp Nou?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ტედი შერინგემი",
        "en": "Teddy Sheringham"
      },
      {
        "id": "opt_1",
        "ka": "ულე გუნარ სულშერი",
        "en": "Ole Gunnar Solskjær"
      },
      {
        "id": "opt_2",
        "ka": "ენდი კოული",
        "en": "Andy Cole"
      },
      {
        "id": "opt_3",
        "ka": "დუაიტ იორკი",
        "en": "Dwight Yorke"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "შეცვლაზე შემოსულმა ნორვეგიელმა შერინგემის თავურიდან შეაგდო.",
      "en": "The Norwegian 'super-sub' poked home Sheringham's flick-on."
    },
    "fact": {
      "ka": "შერინგემმა 91-ეზე გაათანაბრა, სულშერმა კი 93-ეზე ტრებლი გაუფორმა იუნაიტედს.",
      "en": "Sheringham equalized at 90+1' and Solskjær struck the winner at 90+3'."
    }
  },
  {
    "id": 244,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "2017 წელს „ბარსელონა“ 6:1 „პსჟ“-ს („ლა რემონტადა“) მე-6 გადამწყვეტი გოლი 95-ე წუთზე ვინ გაიტანა?",
      "en": "Who scored Barcelona's 95th-minute 6th goal in 'La Remontada' (6–1 vs PSG in 2017)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "opt_1",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "opt_2",
        "ka": "სერჟი რობერტო",
        "en": "Sergi Roberto"
      },
      {
        "id": "opt_3",
        "ka": "ლუის სუარესი",
        "en": "Luis Suárez"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "ნეიმარის ჩაწოდებაზე საჯარიმოში შეჭრილმა ესპანელმა #20-მა შეასრულა.",
      "en": "The Spanish #20 met Neymar's floated pass in stoppage time."
    },
    "fact": {
      "ka": "ბარსელონა პირველი გუნდია UCL-ის ისტორიაში, ვინც 0:4 წაგების შემდეგ გავიდა შემდეგ ეტაპზე.",
      "en": "Sergi Roberto's 95th-minute volley completed the 6–1 comeback from 4–0 down."
    }
  },
  {
    "id": 245,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏉 2022 წლის ივლისში ბათუმში საქართველოს მორაგბეთა ნაკრებმა ისტორიაში პირველად რომელი „ექვსი ერის“ გუნდი დაამარცხა?",
      "en": "🏉 Which Six Nations team did Georgia defeat for the first time ever in Batumi in July 2022?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "შოტლანდია",
        "en": "Scotland"
      },
      {
        "id": "opt_1",
        "ka": "იტალია",
        "en": "Italy"
      },
      {
        "id": "opt_2",
        "ka": "უელსი",
        "en": "Wales"
      },
      {
        "id": "opt_3",
        "ka": "საფრანგეთი",
        "en": "France"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ანგარიში იყო 28:19 (იმავე წელს ნოემბერში კარდიფში უელსსაც მოუგეს!).",
      "en": "The score was 28–19 in Batumi (four months before beating Wales too!)."
    },
    "fact": {
      "ka": "„ბორჯღალოსნებმა“ 2022 წლის ივლისში იტალიას 28:19 სძლიეს ბათუმის სტადიონზე.",
      "en": "Georgia beat Italy 28–19 in Batumi before defeating Wales 13–12 in November 2022."
    }
  },
  {
    "id": 246,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🥋 ვინ მოუტანა დამოუკიდებელ საქართველოს პირველი ოლიმპიური ოქროს მედალი (ათენი 2004)?",
      "en": "🥋 Who won independent Georgia's first-ever Olympic gold medal at Athens 2004?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "გიორგი ასანიძე",
        "en": "Giorgi Asanidze"
      },
      {
        "id": "opt_1",
        "ka": "ზურაბ ზვიადაური",
        "en": "Zurab Zviadauri"
      },
      {
        "id": "opt_2",
        "ka": "ლაშა შავდათუაშვილი",
        "en": "Lasha Shavdatuashvili"
      },
      {
        "id": "opt_3",
        "ka": "ირაკლი ცირეკიძე",
        "en": "Irakli Tsirekidze"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ძიუდოისტი (-90 კგ), ფინალში ჰიროში იზუმი დაამარცხა.",
      "en": "Judoka (-90 kg) who pinned Hiroshi Izumi in the final."
    },
    "fact": {
      "ka": "ზურაბ ზვიადაურმა 2004 წლის 18 აგვისტოს ათენში მოიპოვა პირველი ოქრო (რამდენიმე დღეში ასანიძემაც მოიგო).",
      "en": "Zurab Zviadauri captured independent Georgia's historic first Olympic gold."
    }
  },
  {
    "id": 247,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏀 NBA-ს 2019 წლის დრაფტზე მე-18 ნომრად არჩეული ქართველი კალათბურთელი (ინდიანა / ორლანდო):",
      "en": "🏀 Which Georgian NBA center was drafted 18th overall in 2019?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "თორნიკე შენგელია",
        "en": "Tornike Shengelia"
      },
      {
        "id": "opt_1",
        "ka": "გოგა ბითაძე",
        "en": "Goga Bitadze"
      },
      {
        "id": "opt_2",
        "ka": "სანდრო მამუკელაშვილი",
        "en": "Sandro Mamukelashvili"
      },
      {
        "id": "opt_3",
        "ka": "გიორგი ცინცაძე",
        "en": "Giorgi Tsintsadze"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ადრიატიკის ლიგის MVP გახდა დრაფტამდე.",
      "en": "Former Adriatic League MVP drafted by Indiana Pacers before joining Orlando Magic."
    },
    "fact": {
      "ka": "გოგა ბითაძე ერთადერთი ქართველია, ვინც NBA დრაფტის პირველ რაუნდში აირჩიეს.",
      "en": "Goga Bitadze was selected 18th overall in the 2019 NBA Draft."
    }
  },
  {
    "id": 248,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🎾 რამდენჯერ აქვს მოგებული რაფაელ ნადალს „როლან გაროსი“ (საფრანგეთის ღია პირველობა)?",
      "en": "🎾 How many times did Rafael Nadal win the French Open (Roland-Garros)?"
    },
    "options": [
      {
        "id": "opt_0",
        "ka": "10-ჯერ",
        "en": "10 times"
      },
      {
        "id": "opt_1",
        "ka": "12-ჯერ",
        "en": "12 times"
      },
      {
        "id": "opt_2",
        "ka": "14-ჯერ",
        "en": "14 times"
      },
      {
        "id": "opt_3",
        "ka": "16-ჯერ",
        "en": "16 times"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "თიხის საფარზე 2005-დან 2022 წლამდე დომინირებდა.",
      "en": "Dominated Paris clay between 2005 and 2022."
    },
    "fact": {
      "ka": "ნადალმა როლან გაროსზე 112 მატჩი მოიგო და 14 ჩემპიონობა იზეიმა!",
      "en": "Rafael Nadal won 14 Roland-Garros titles with a 112–4 match record."
    }
  },
  {
    "id": 249,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Andrés_Iniesta",
        "img": "./assets/faces/andres_iniesta.jpg?v=12",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Andrea_Pirlo",
        "img": "./assets/faces/andrea_pirlo.jpg?v=12",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Kevin_De_Bruyne",
        "img": "./assets/faces/kevin_de_bruyne.jpg?v=12",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      }
    ],
    "choices": [
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      }
    ],
    "answer": [
      "Andrés_Iniesta",
      "Andrea_Pirlo",
      "Kevin_De_Bruyne"
    ],
    "hint": {
      "ka": "სამი მოედნის მაესტრო: ესპანელი, იტალიელი და ბელგიელი.",
      "en": "Three midfield maestros: Spanish, Italian, and Belgian."
    },
    "fact": {
      "ka": "ანდრეს ინიესტა + ანდრეა პირლო + კევინ დე ბრუინე!",
      "en": "Andrés Iniesta + Andrea Pirlo + Kevin De Bruyne!"
    }
  },
  {
    "id": 250,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Gianluigi_Buffon",
        "img": "./assets/faces/gianluigi_buffon.jpg?v=12",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "img": "./assets/faces/giorgi_mamardashvili.jpg?v=12",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      }
    ],
    "choices": [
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
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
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
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      }
    ],
    "answer": [
      "Gianluigi_Buffon",
      "Sergio_Ramos",
      "Giorgi_Mamardashvili"
    ],
    "hint": {
      "ka": "იტალიელი მეკარე ლეგენდა, ესპანელი მცველი და ქართველი მეკარე.",
      "en": "Italian GK legend, Spanish defender, and Georgian goalkeeper."
    },
    "fact": {
      "ka": "ჯანლუიჯი ბუფონი + სერხიო რამოსი + გიორგი მამარდაშვილი!",
      "en": "Gianluigi Buffon + Sergio Ramos + Giorgi Mamardashvili!"
    }
  },
  {
    "id": 251,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Jude_Bellingham",
        "img": "./assets/faces/jude_bellingham.jpg?v=12",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Vinícius_Júnior",
        "img": "./assets/faces/vinicius_junior.jpg?v=12",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Kylian_Mbappé",
        "img": "./assets/faces/kylian_mbappe.jpg?v=12",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      }
    ],
    "choices": [
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      }
    ],
    "answer": [
      "Jude_Bellingham",
      "Vinícius_Júnior",
      "Kylian_Mbappé"
    ],
    "hint": {
      "ka": "მადრიდის „რეალის“ ახალი თაობის სამეული.",
      "en": "Real Madrid's superstar attacking trio."
    },
    "fact": {
      "ka": "ჯუდ ბელინგემი + ვინისიუს ჟუნიორი + კილიან მბაპე!",
      "en": "Jude Bellingham + Vinícius Júnior + Kylian Mbappé!"
    }
  },
  {
    "id": 252,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Robert_Lewandowski",
        "img": "./assets/faces/robert_lewandowski.jpg?v=12",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Erling_Haaland",
        "img": "./assets/faces/erling_haaland.jpg?v=12",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Karim_Benzema",
        "img": "./assets/faces/karim_benzema.jpg?v=12",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      }
    ],
    "choices": [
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
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      }
    ],
    "answer": [
      "Robert_Lewandowski",
      "Erling_Haaland",
      "Karim_Benzema"
    ],
    "hint": {
      "ka": "სამი ელიტარული ცენტრფორვარდი (#9).",
      "en": "Three lethal center-forwards (#9s)."
    },
    "fact": {
      "ka": "რობერტ ლევანდოვსკი + ერლინგ ჰოლანდი + კარიმ ბენზემა!",
      "en": "Robert Lewandowski + Erling Haaland + Karim Benzema!"
    }
  },
  {
    "id": 253,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Georges_Mikautadze",
        "img": "./assets/faces/georges_mikautadze.jpg?v=12",
        "ka": "ჟორჟ მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "img": "./assets/faces/khvicha_kvaratskhelia.jpg?v=12",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Neymar",
        "img": "./assets/faces/neymar.jpg?v=12",
        "ka": "ნეიმარი",
        "en": "Neymar"
      }
    ],
    "choices": [
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "ჟორჟ მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      }
    ],
    "answer": [
      "Georges_Mikautadze",
      "Khvicha_Kvaratskhelia",
      "Neymar"
    ],
    "hint": {
      "ka": "ორი ქართველი შემტევი და ბრაზილიელი ტექნიკოსი.",
      "en": "Two Georgian attackers plus the Brazilian flair star."
    },
    "fact": {
      "ka": "ჟორჟ მიქაუტაძე + ხვიჩა კვარაცხელია + ნეიმარი!",
      "en": "Georges Mikautadze + Khvicha Kvaratskhelia + Neymar!"
    }
  },
  {
    "id": 254,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Mohamed_Salah",
        "img": "./assets/faces/mohamed_salah.jpg?v=12",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Harry_Kane",
        "img": "./assets/faces/harry_kane.jpg?v=12",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Kevin_De_Bruyne",
        "img": "./assets/faces/kevin_de_bruyne.jpg?v=12",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      }
    ],
    "choices": [
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      }
    ],
    "answer": [
      "Mohamed_Salah",
      "Harry_Kane",
      "Kevin_De_Bruyne"
    ],
    "hint": {
      "ka": "პრემიერლიგის ბომბარდირები და ასისტების მეფე.",
      "en": "Three Premier League icons from Liverpool, Spurs, and Man City."
    },
    "fact": {
      "ka": "მოჰამედ სალაჰი + ჰარი კეინი + კევინ დე ბრუინე!",
      "en": "Mohamed Salah + Harry Kane + Kevin De Bruyne!"
    }
  },
  {
    "id": 255,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Zinedine_Zidane",
        "img": "./assets/faces/zinedine_zidane.jpg?v=12",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Ronaldinho",
        "img": "./assets/faces/ronaldinho.jpg?v=12",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "img": "./assets/faces/zlatan_ibrahimovic.jpg?v=12",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      }
    ],
    "choices": [
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      }
    ],
    "answer": [
      "Zinedine_Zidane",
      "Ronaldinho",
      "Zlatan_Ibrahimović"
    ],
    "hint": {
      "ka": "ფრანგი #5/#10, ბრაზილიელი ჯადოქარი და შვედი გოლიათი.",
      "en": "French maestro, Brazilian magician, and Swedish giant."
    },
    "fact": {
      "ka": "ზინედინ ზიდანი + რონალდინიო + ზლატან იბრაჰიმოვიჩი!",
      "en": "Zinedine Zidane + Ronaldinho + Zlatan Ibrahimović!"
    }
  },
  {
    "id": 256,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Lionel_Messi",
        "img": "./assets/faces/lionel_messi.jpg?v=12",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Neymar",
        "img": "./assets/faces/neymar.jpg?v=12",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Ronaldinho",
        "img": "./assets/faces/ronaldinho.jpg?v=12",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      }
    ],
    "choices": [
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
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
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      }
    ],
    "answer": [
      "Lionel_Messi",
      "Neymar",
      "Ronaldinho"
    ],
    "hint": {
      "ka": "ბარსელონას სამი ლეგენდარული სამხრეთამერიკელი.",
      "en": "Three South American Barcelona legends."
    },
    "fact": {
      "ka": "ლიონელ მესი + ნეიმარი + რონალდინიო!",
      "en": "Lionel Messi + Neymar + Ronaldinho!"
    }
  },
  {
    "id": 257,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "David_Beckham",
        "img": "./assets/faces/david_beckham.jpg?v=12",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Luka_Modrić",
        "img": "./assets/faces/luka_modric.jpg?v=12",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Andrés_Iniesta",
        "img": "./assets/faces/andres_iniesta.jpg?v=12",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      }
    ],
    "choices": [
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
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
      }
    ],
    "answer": [
      "David_Beckham",
      "Luka_Modrić",
      "Andrés_Iniesta"
    ],
    "hint": {
      "ka": "ინგლისელი #7/#23, ხორვატი ოქროს ბურთის მფლობელი და კატალონიელი ლეგენდა.",
      "en": "English set-piece king, Croatian Ballon d'Or winner, and Spanish legend."
    },
    "fact": {
      "ka": "დევიდ ბექჰემი + ლუკა მოდრიჩი + ანდრეს ინიესტა!",
      "en": "David Beckham + Luka Modrić + Andrés Iniesta!"
    }
  },
  {
    "id": 258,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Cristiano_Ronaldo",
        "img": "./assets/faces/cristiano_ronaldo.jpg?v=12",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Karim_Benzema",
        "img": "./assets/faces/karim_benzema.jpg?v=12",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "choices": [
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "answer": [
      "Cristiano_Ronaldo",
      "Karim_Benzema",
      "Sergio_Ramos"
    ],
    "hint": {
      "ka": "ჩემპიონთა ლიგის სამგზის ზედიზედ ჩემპიონი რეალის ბირთვი.",
      "en": "Core trio of Real Madrid's UCL three-peat."
    },
    "fact": {
      "ka": "კრიშტიანუ რონალდუ + კარიმ ბენზემა + სერხიო რამოსი!",
      "en": "Cristiano Ronaldo + Karim Benzema + Sergio Ramos!"
    }
  },
  {
    "id": 259,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "სან-პაულუ",
        "მილანი",
        "რეალ მადრიდი",
        "მილანი",
        "ორლანდო სიტი"
      ],
      "en": [
        "São Paulo",
        "AC Milan",
        "Real Madrid",
        "AC Milan",
        "Orlando City"
      ]
    },
    "options": [
      {
        "id": "Kaka",
        "ka": "კაკა (Kaká)",
        "en": "Kaká"
      },
      {
        "id": "Rivaldo",
        "ka": "რივალდო",
        "en": "Rivaldo"
      },
      {
        "id": "Robinho",
        "ka": "რობინიო",
        "en": "Robinho"
      },
      {
        "id": "Adriano",
        "ka": "ადრიანო",
        "en": "Adriano"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2007 წლის ოქროს ბურთის მფლობელი ბრაზილიელი.",
      "en": "Brazilian 2007 Ballon d'Or winner."
    },
    "fact": {
      "ka": "კაკამ 2007 წელს მილანთან ერთად ჩემპიონთა ლიგა და ოქროს ბურთი მოიგო!",
      "en": "Kaká won the 2007 UCL & Ballon d'Or with AC Milan!"
    }
  },
  {
    "id": 260,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "მონაკო",
        "იუვენტუსი",
        "არსენალი",
        "ბარსელონა",
        "ნიუ იორკ რედ ბულსი"
      ],
      "en": [
        "Monaco",
        "Juventus",
        "Arsenal",
        "Barcelona",
        "New York Red Bulls"
      ]
    },
    "options": [
      {
        "id": "Henry",
        "ka": "ტიერი ანრი",
        "en": "Thierry Henry"
      },
      {
        "id": "Trezeguet",
        "ka": "დავიდ ტრეზეგე",
        "en": "David Trezeguet"
      },
      {
        "id": "Pires",
        "ka": "რობერ პირესი",
        "en": "Robert Pires"
      },
      {
        "id": "Anelka",
        "ka": "ნიკოლა ანელკა",
        "en": "Nicolas Anelka"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ლონდონის „არსენალის“ ყველა დროის საუკეთესო ბომბარდირი.",
      "en": "Arsenal's all-time top scorer and King of Highbury."
    },
    "fact": {
      "ka": "ტიერი ანრიმ არსენალში 228 გოლი გაიტანა და 2004 წელს „დაუმარცხებელი“ სეზონი მოიგო.",
      "en": "Thierry Henry scored 228 goals for Arsenal and led the Invincibles."
    }
  },
  {
    "id": 261,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "რეალ სოსიედადი",
        "ატლეტიკო მადრიდი",
        "ბარსელონა",
        "ატლეტიკო მადრიდი"
      ],
      "en": [
        "Real Sociedad",
        "Atlético Madrid",
        "Barcelona",
        "Atlético Madrid"
      ]
    },
    "options": [
      {
        "id": "Griezmann",
        "ka": "ანტუან გრიზმანი",
        "en": "Antoine Griezmann"
      },
      {
        "id": "Vela",
        "ka": "კარლოს ველა",
        "en": "Carlos Vela"
      },
      {
        "id": "Dembele",
        "ka": "უსმან დემბელე",
        "en": "Ousmane Dembélé"
      },
      {
        "id": "Lemar",
        "ka": "ტომა ლემარი",
        "en": "Thomas Lemar"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ბასკურ „სოსიედადში“ გაიზარდა და ატლეტიკოს ყველა დროის ბომბარდირი გახდა.",
      "en": "Rose through Real Sociedad and became Atlético Madrid's all-time top scorer."
    },
    "fact": {
      "ka": "ანტუან გრიზმანი: რეალ სოსიედადი → ატლეტიკო → ბარსელონა → ატლეტიკო!",
      "en": "Antoine Griezmann went Real Sociedad → Atlético → Barcelona → back to Atlético!"
    }
  },
  {
    "id": 262,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "სპორტინგ გიხონი",
        "სარაგოსა",
        "ვალენსია",
        "ბარსელონა",
        "ატლეტიკო",
        "ვისელ კობე"
      ],
      "en": [
        "Sporting Gijón",
        "Zaragoza",
        "Valencia",
        "Barcelona",
        "Atlético",
        "Vissel Kobe"
      ]
    },
    "options": [
      {
        "id": "Villa",
        "ka": "დავიდ ვილია",
        "en": "David Villa"
      },
      {
        "id": "Torres",
        "ka": "ფერნანდო ტორესი",
        "en": "Fernando Torres"
      },
      {
        "id": "Silva",
        "ka": "დავიდ სილვა",
        "en": "David Silva"
      },
      {
        "id": "Morientes",
        "ka": "ფერნანდო მორიენტესი",
        "en": "Fernando Morientes"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ესპანეთის ნაკრების ყველა დროის საუკეთესო ბომბარდირი (59 გოლი).",
      "en": "Spain's all-time leading goalscorer (59 goals)."
    },
    "fact": {
      "ka": "ელ გუახე — დავიდ ვილია იყო ევრო 2008-სა და 2010 წლის მსოფლიო ჩემპიონატის მთავარი გოლეადორი.",
      "en": "El Guaje David Villa top-scored at Euro 2008 and starred in Spain's 2010 World Cup win."
    }
  },
  {
    "id": 263,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 3× ოქროს ბურთი (1971, 73, 74)",
        "🔴⚪ აიაქსი და ბარსელონა",
        "🧠 „ტოტალური ფეხბურთის“ სიმბოლო",
        "👕 ლეგენდარული #14"
      ],
      "en": [
        "🏆 3× Ballon d'Or",
        "🔴⚪ Ajax & Barcelona icon",
        "🧠 Symbol of Total Football",
        "👕 Famous #14 shirt"
      ]
    },
    "options": [
      {
        "id": "Cruyff",
        "ka": "იოჰან კრუიფი",
        "en": "Johan Cruyff"
      },
      {
        "id": "VanBasten",
        "ka": "მარკო ვან ბასტენი",
        "en": "Marco van Basten"
      },
      {
        "id": "Neeskens",
        "ka": "იოჰან ნეესკენსი",
        "en": "Johan Neeskens"
      },
      {
        "id": "Koeman",
        "ka": "რონალდ კუმანი",
        "en": "Ronald Koeman"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ამსტერდამის არენა მის სახელს ატარებს.",
      "en": "Ajax's stadium is named after him."
    },
    "fact": {
      "ka": "იოჰან კრუიფმა ბარსელონას ისტორიაში ახალი ეპოქა შექმნა როგორც ფეხბურთელმა და მწვრთნელმა.",
      "en": "Johan Cruyff transformed both Ajax and FC Barcelona on the pitch and touchline."
    }
  },
  {
    "id": 264,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🧤 ერთადერთი მეკარე ოქროს ბურთით",
        "🏅 1963 წლის გამარჯვებული",
        "🕷️ მეტსახელი: „შავი ობობა“",
        "🏟️ მთელი კარიერა ერთ კლუბში"
      ],
      "en": [
        "🧤 Only GK to win Ballon d'Or",
        "🏅 Won award in 1963",
        "🕷️ Nickname: The Black Spider",
        "🏟️ One-club legend"
      ]
    },
    "options": [
      {
        "id": "Yashin",
        "ka": "ლევ იაშინი",
        "en": "Lev Yashin"
      },
      {
        "id": "Zoff",
        "ka": "დინო ძოფი",
        "en": "Dino Zoff"
      },
      {
        "id": "Banks",
        "ka": "გორდონ ბენქსი",
        "en": "Gordon Banks"
      },
      {
        "id": "Kahn",
        "ka": "ოლივერ კანი",
        "en": "Oliver Kahn"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "საუკეთესო მეკარის ჯილდო ოქროს ბურთის ცერემონიაზე მისი სახელობისაა.",
      "en": "France Football's Best Goalkeeper trophy carries his name."
    },
    "fact": {
      "ka": "ლევ იაშინი დღემდე ერთადერთი მეკარეა, რომელმაც Ballon d'Or მოიპოვა (1963).",
      "en": "Lev Yashin remains the sole goalkeeper ever to win the Ballon d'Or (1963)."
    }
  },
  {
    "id": 265,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🔴⚫ 902 მატჩი მილანის მაისურით",
        "🏆 5× ჩემპიონთა ლიგა",
        "🛡️ ნომერი #3 ხელშეუხებელია",
        "👨‍👦 25 სეზონი სერია A-ში"
      ],
      "en": [
        "🔴⚫ 902 appearances for AC Milan",
        "🏆 5× European Cup / UCL",
        "🛡️ Retired #3 shirt",
        "⏳ 25 seasons at top flight"
      ]
    },
    "options": [
      {
        "id": "Maldini",
        "ka": "პაოლო მალდინი",
        "en": "Paolo Maldini"
      },
      {
        "id": "Baresi",
        "ka": "ფრანკო ბარეზი",
        "en": "Franco Baresi"
      },
      {
        "id": "Nesta",
        "ka": "ალესანდრო ნესტა",
        "en": "Alessandro Nesta"
      },
      {
        "id": "Costacurta",
        "ka": "ალესანდრო კოსტაკურტა",
        "en": "Alessandro Costacurta"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "მამაც და შვილებიც მილანში თამაშობდნენ, ის კი ილ კაპიტანო იყო.",
      "en": "Il Capitano of AC Milan from 1985 to 2009."
    },
    "fact": {
      "ka": "პაოლო მალდინიმ 5 ევროპული თასი აღმართა და 25 წელი მილანს უერთგულა.",
      "en": "Paolo Maldini won 5 European Cups across 25 seasons with AC Milan."
    }
  },
  {
    "id": 266,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "⚡ სპრინტში მეფე, ბრაზილიელი",
        "⚽ 2002 მუნდიალის ბომბარდირი (8 გოლი)",
        "🏆 2× ოქროს ბურთი (1997, 2002)",
        "🔄 პსვ, ბარსა, ინტერი, რეალი, მილანი"
      ],
      "en": [
        "🇧🇷 El Fenómeno",
        "⚽ 2002 World Cup Golden Boot (8 goals)",
        "🏆 2× Ballon d'Or (1997, 2002)",
        "👕 Played for Barça, Inter, Real, Milan"
      ]
    },
    "options": [
      {
        "id": "R9",
        "ka": "რონალდო (ფენომენო / R9)",
        "en": "Ronaldo Nazário (R9)"
      },
      {
        "id": "Romario",
        "ka": "რომარიო",
        "en": "Romário"
      },
      {
        "id": "Rivaldo",
        "ka": "რივალდო",
        "en": "Rivaldo"
      },
      {
        "id": "Bebeto",
        "ka": "ბებეტო",
        "en": "Bebeto"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "21 წლის ასაკში უკვე ყველაზე ახალგაზრდა ოქროს ბურთის მფლობელი გახდა.",
      "en": "Became the youngest Ballon d'Or winner ever at age 21."
    },
    "fact": {
      "ka": "რონალდო ნაზარიომ 2002 წლის მსოფლიო ჩემპიონატის ფინალში გერმანიას 2 გოლი გაუტანა.",
      "en": "Ronaldo Nazário scored both goals in the 2002 World Cup Final against Germany."
    }
  },
  {
    "id": 267,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "ევრო 2024-ზე პორტუგალიასთან 2:0 მოგებაში რომელი ორი ქართველი ფეხბურთელის ანგარიშზე იყო გოლები?",
      "en": "Which two Georgian players scored in the historic 2–0 win over Portugal at Euro 2024?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "კვარაცხელია და მიქაუტაძე",
        "en": "Kvaratskhelia & Mikautadze"
      },
      {
        "id": "o1",
        "ka": "ჩაკვეტაძე და ზივზივაძე",
        "en": "Chakvetadze & Zivzivadze"
      },
      {
        "id": "o2",
        "ka": "კვარაცხელია და ქოჩორაშვილი",
        "en": "Kvaratskhelia & Kochorashvili"
      },
      {
        "id": "o3",
        "ka": "მიქაუტაძე და კიტეიშვილი",
        "en": "Mikautadze & Kiteishvili"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "პირველი გოლი 92-ე წამზე გავიდა, მეორე კი პენალტით.",
      "en": "One struck after 92 seconds; the second from the penalty spot."
    },
    "fact": {
      "ka": "კვარაცხელიამ მე-2 წუთზე გახსნა ანგარიში, მიქაუტაძემ კი 57-ე წუთზე პენალტით დააგვირგვინა!",
      "en": "Kvaratskhelia scored in the 2nd minute and Mikautadze converted a 57th-minute penalty!"
    }
  },
  {
    "id": 268,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ რომელმა მწვრთნელმა მოიგო ჩემპიონთა ლიგა ჯერ „პორტუსთან“ (2004), ხოლო შემდეგ „ინტერთან“ (2010 ტრიპლეტი)?",
      "en": "⚽ Which manager won the UEFA Champions League with both FC Porto (2004) and Inter Milan (2010 treble)?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ჟოზე მოურინიო",
        "en": "José Mourinho"
      },
      {
        "id": "o1",
        "ka": "კარლო ანჩელოტი",
        "en": "Carlo Ancelotti"
      },
      {
        "id": "o2",
        "ka": "პეპ გვარდიოლა",
        "en": "Pep Guardiola"
      },
      {
        "id": "o3",
        "ka": "იუპ ჰაინკესი",
        "en": "Jupp Heynckes"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "პორტო 2004 და ინტერი 2010!",
      "en": "The Special One who stunned Europe in 2004 & 2010."
    },
    "fact": {
      "ka": "ჟოზე მოურინიომ 2004 წელს პორტუსთან და 2010 წელს ინტერთან მოიგო ჩემპიონთა ლიგა!",
      "en": "José Mourinho lifted the UCL with FC Porto (2004) and Inter Milan (2010)!"
    }
  },
  {
    "id": 269,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🥋 რომელი ქართველი ძიუდოისტი გახდა პირველი, ვინც ოლიმპიური ჩემპიონი ზედიზედ ორჯერ (ტოკიო 2020 & პარიზი 2024) გახდა?",
      "en": "🥋 Which Georgian judoka won back-to-back Olympic gold medals at Tokyo 2020 & Paris 2024?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ლაშა ბექაური",
        "en": "Lasha Bekauri"
      },
      {
        "id": "o1",
        "ka": "ტატო გრიგალაშვილი",
        "en": "Tato Grigalashvili"
      },
      {
        "id": "o2",
        "ka": "ილია სულამანიძე",
        "en": "Ilia Sulamanidze"
      },
      {
        "id": "o3",
        "ka": "გურამ თუშიშვილი",
        "en": "Guram Tushishvili"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "90 კგ წონით კატეგორიაში ასპარეზობს.",
      "en": "Competes in the men's -90 kg weight class."
    },
    "fact": {
      "ka": "ლაშა ბექაურმა 24 წლის ასაკში უკვე ორი ოლიმპიური ოქრო მოიპოვა!",
      "en": "Lasha Bekauri captured consecutive Olympic -90kg golds at just 24!"
    }
  },
  {
    "id": 270,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🥊 რომელი ორი ქართველი მებრძოლი ფლობდა UFC-ის საჩემპიონო ქამარს 2024 წელს?",
      "en": "🥊 Which two Georgian fighters became UFC champions in 2024?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ილია თოფურია და მერაბ დვალიშვილი",
        "en": "Ilia Topuria & Merab Dvalishvili"
      },
      {
        "id": "o1",
        "ka": "გიგა ჭიკაძე და რომან დოლიძე",
        "en": "Giga Chikadze & Roman Dolidze"
      },
      {
        "id": "o2",
        "ka": "მერაბ დვალიშვილი და გურამ ქუთათელაძე",
        "en": "Merab Dvalishvili & Guram Kutateladze"
      },
      {
        "id": "o3",
        "ka": "ილია თოფურია და ალექსანდრე თოფურია",
        "en": "Ilia Topuria & Aleksandre Topuria"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "„ელ მატადორი“ ქვემსუბუქში და „მანქანა“ (The Machine) სუპერმსუბუქში!",
      "en": "El Matador (Featherweight) and The Machine (Bantamweight)!"
    },
    "fact": {
      "ka": "თოფურიამ ვოლკანოვსკი და ჰოლოუეი დაამარცხა, დვალიშვილმა კი შონ ო'მალის აართვა ქამარი!",
      "en": "Ilia Topuria & Merab Dvalishvili both captured UFC belts in historic 2024 wins!"
    }
  },
  {
    "id": 271,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ ჩემპიონთა ლიგის ფინალში („მილანი“ 3:3 „ლივერპული“, 2005 სტამბოლი) რამდენ წუთში გაათანაბრა ლივერპულმა 0:3-დან ანგარიში?",
      "en": "⚽ In the 2005 UCL Miracle of Istanbul, in how many minutes did Liverpool equalize from 0–3 down?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "6 წუთში (54–60 წთ)",
        "en": "6 minutes (54'–60')"
      },
      {
        "id": "o1",
        "ka": "15 წუთში",
        "en": "15 minutes"
      },
      {
        "id": "o2",
        "ka": "25 წუთში",
        "en": "25 minutes"
      },
      {
        "id": "o3",
        "ka": "32 წუთში",
        "en": "32 minutes"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ჯერარდი 54', შმიცერი 56', ჩაბი ალონსო 60'!",
      "en": "Gerrard 54', Šmicer 56', Xabi Alonso 60'!"
    },
    "fact": {
      "ka": "სტამბოლის სასწაული: ლივერპულმა სულ რაღაც 6 წუთში შემოატრიალა ფინალი და პენალტებით მოიგო!",
      "en": "Liverpool scored 3 goals in just 6 second-half minutes before winning on penalties!"
    }
  },
  {
    "id": 272,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏋️‍♂️ რამდენჯერ მოიგო ლაშა ტალახაძემ ოლიმპიური ოქროს მედალი მძიმე წონაში?",
      "en": "🏋️‍♂️ How many Olympic gold medals has Georgian weightlifter Lasha Talakhadze won?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "1-ჯერ",
        "en": "1"
      },
      {
        "id": "o1",
        "ka": "2-ჯერ",
        "en": "2"
      },
      {
        "id": "o2",
        "ka": "3-ჯერ (რიო, ტოკიო, პარიზი)",
        "en": "3 (Rio, Tokyo, Paris)"
      },
      {
        "id": "o3",
        "ka": "4-ჯერ",
        "en": "4"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "2016, 2021 და 2024 წლების ოლიმპიადები!",
      "en": "2016, 2020, and 2024 Summer Olympics!"
    },
    "fact": {
      "ka": "ლაშა ტალახაძე 3-გზის ოლიმპიური, 7-გზის მსოფლიო და 7-გზის ევროპის ჩემპიონია!",
      "en": "Lasha Talakhadze is a 3× Olympic champion and 7× World champion!"
    }
  },
  {
    "id": 273,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Giorgi_Mamardashvili",
        "img": "./assets/faces/giorgi_mamardashvili.jpg?v=12",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Georges_Mikautadze",
        "img": "./assets/faces/georges_mikautadze.jpg?v=12",
        "ka": "ჟორჟ მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "img": "./assets/faces/khvicha_kvaratskhelia.jpg?v=12",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      }
    ],
    "choices": [
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "ჟორჟ მიქაუტაძე",
        "en": "Georges Mikautadze"
      },
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      }
    ],
    "answer": [
      "Giorgi_Mamardashvili",
      "Georges_Mikautadze",
      "Khvicha_Kvaratskhelia"
    ],
    "hint": {
      "ka": "საქართველოს ეროვნული ნაკრების სამი ვარსკვლავი ზემოდან ქვემოთ.",
      "en": "Three Georgian national team stars top to bottom."
    },
    "fact": {
      "ka": "გიორგი მამარდაშვილი + ჟორჟ მიქაუტაძე + ხვიჩა კვარაცხელია!",
      "en": "Giorgi Mamardashvili + Georges Mikautadze + Khvicha Kvaratskhelia!"
    }
  },
  {
    "id": 274,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Kylian_Mbappé",
        "img": "./assets/faces/kylian_mbappe.jpg?v=12",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Neymar",
        "img": "./assets/faces/neymar.jpg?v=12",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Lionel_Messi",
        "img": "./assets/faces/lionel_messi.jpg?v=12",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      }
    ],
    "choices": [
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Neymar",
        "ka": "ნეიმარი",
        "en": "Neymar"
      },
      {
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Lionel_Messi",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Vinícius_Júnior",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      }
    ],
    "answer": [
      "Kylian_Mbappé",
      "Neymar",
      "Lionel_Messi"
    ],
    "hint": {
      "ka": "PSG-ის ლეგენდარული MNM შემტევი ტრიო.",
      "en": "PSG's famous MNM attacking trio."
    },
    "fact": {
      "ka": "კილიან მბაპე + ნეიმარი + ლიონელ მესი!",
      "en": "Kylian Mbappé + Neymar + Lionel Messi!"
    }
  },
  {
    "id": 275,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Andrea_Pirlo",
        "img": "./assets/faces/andrea_pirlo.jpg?v=12",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Gianluigi_Buffon",
        "img": "./assets/faces/gianluigi_buffon.jpg?v=12",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
      },
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "choices": [
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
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
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      }
    ],
    "answer": [
      "Andrea_Pirlo",
      "Gianluigi_Buffon",
      "Sergio_Ramos"
    ],
    "hint": {
      "ka": "იტალიელი მაესტრო, იტალიელი მეკარე და ესპანელი კაპიტანი.",
      "en": "Italian maestro, Italian GK legend, and Spanish captain."
    },
    "fact": {
      "ka": "ანდრეა პირლო + ჯანლუიჯი ბუფონი + სერხიო რამოსი!",
      "en": "Andrea Pirlo + Gianluigi Buffon + Sergio Ramos!"
    }
  },
  {
    "id": 276,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Erling_Haaland",
        "img": "./assets/faces/erling_haaland.jpg?v=12",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Kevin_De_Bruyne",
        "img": "./assets/faces/kevin_de_bruyne.jpg?v=12",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Mohamed_Salah",
        "img": "./assets/faces/mohamed_salah.jpg?v=12",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      }
    ],
    "choices": [
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      }
    ],
    "answer": [
      "Erling_Haaland",
      "Kevin_De_Bruyne",
      "Mohamed_Salah"
    ],
    "hint": {
      "ka": "პრემიერლიგის ტოპ-სუპერვარსკვლავები მანჩესტერიდან და ლივერპულიდან.",
      "en": "Premier League superstars from Man City and Liverpool."
    },
    "fact": {
      "ka": "ერლინგ ჰოლანდი + კევინ დე ბრუინე + მოჰამედ სალაჰი!",
      "en": "Erling Haaland + Kevin De Bruyne + Mohamed Salah!"
    }
  },
  {
    "id": 277,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Karim_Benzema",
        "img": "./assets/faces/karim_benzema.jpg?v=12",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "img": "./assets/faces/zlatan_ibrahimovic.jpg?v=12",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
      },
      {
        "id": "Robert_Lewandowski",
        "img": "./assets/faces/robert_lewandowski.jpg?v=12",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      }
    ],
    "choices": [
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Zlatan_Ibrahimović",
        "ka": "ზლატან იბრაჰიმოვიჩი",
        "en": "Zlatan Ibrahimović"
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
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      }
    ],
    "answer": [
      "Karim_Benzema",
      "Zlatan_Ibrahimović",
      "Robert_Lewandowski"
    ],
    "hint": {
      "ka": "სამი დიდი ცენტრფორვარდი (#9).",
      "en": "Three elite #9 strikers."
    },
    "fact": {
      "ka": "კარიმ ბენზემა + ზლატან იბრაჰიმოვიჩი + რობერტ ლევანდოვსკი!",
      "en": "Karim Benzema + Zlatan Ibrahimović + Robert Lewandowski!"
    }
  },
  {
    "id": 278,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Vinícius_Júnior",
        "img": "./assets/faces/vinicius_junior.jpg?v=12",
        "ka": "ვინისიუს ჟუნიორი",
        "en": "Vinícius Júnior"
      },
      {
        "id": "Ronaldinho",
        "img": "./assets/faces/ronaldinho.jpg?v=12",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      },
      {
        "id": "Neymar",
        "img": "./assets/faces/neymar.jpg?v=12",
        "ka": "ნეიმარი",
        "en": "Neymar"
      }
    ],
    "choices": [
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
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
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
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      }
    ],
    "answer": [
      "Vinícius_Júnior",
      "Ronaldinho",
      "Neymar"
    ],
    "hint": {
      "ka": "სამი ბრაზილიელი ტექნიკის ჯადოქარი.",
      "en": "Three Brazilian flair icons."
    },
    "fact": {
      "ka": "ვინისიუს ჟუნიორი + რონალდინიო + ნეიმარი!",
      "en": "Vinícius Júnior + Ronaldinho + Neymar!"
    }
  },
  {
    "id": 279,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Luka_Modrić",
        "img": "./assets/faces/luka_modric.jpg?v=12",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Jude_Bellingham",
        "img": "./assets/faces/jude_bellingham.jpg?v=12",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "David_Beckham",
        "img": "./assets/faces/david_beckham.jpg?v=12",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      }
    ],
    "choices": [
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Andrés_Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      }
    ],
    "answer": [
      "Luka_Modrić",
      "Jude_Bellingham",
      "David_Beckham"
    ],
    "hint": {
      "ka": "ხორვატი და ორი ინგლისელი ნახევარმცველი.",
      "en": "Croatian Ballon d'Or winner and two English midfield stars."
    },
    "fact": {
      "ka": "ლუკა მოდრიჩი + ჯუდ ბელინგემი + დევიდ ბექჰემი!",
      "en": "Luka Modrić + Jude Bellingham + David Beckham!"
    }
  },
  {
    "id": 280,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Harry_Kane",
        "img": "./assets/faces/harry_kane.jpg?v=12",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Robert_Lewandowski",
        "img": "./assets/faces/robert_lewandowski.jpg?v=12",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "img": "./assets/faces/khvicha_kvaratskhelia.jpg?v=12",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      }
    ],
    "choices": [
      {
        "id": "Harry_Kane",
        "ka": "ჰარი კეინი",
        "en": "Harry Kane"
      },
      {
        "id": "Erling_Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Robert_Lewandowski",
        "ka": "რობერტ ლევანდოვსკი",
        "en": "Robert Lewandowski"
      },
      {
        "id": "Mohamed_Salah",
        "ka": "მოჰამედ სალაჰი",
        "en": "Mohamed Salah"
      },
      {
        "id": "Khvicha_Kvaratskhelia",
        "ka": "ხვიჩა კვარაცხელია",
        "en": "Khvicha Kvaratskhelia"
      },
      {
        "id": "Georges_Mikautadze",
        "ka": "ჟორჟ მიქაუტაძე",
        "en": "Georges Mikautadze"
      }
    ],
    "answer": [
      "Harry_Kane",
      "Robert_Lewandowski",
      "Khvicha_Kvaratskhelia"
    ],
    "hint": {
      "ka": "ბაიერნის ფორვარდი, ბარსელონას ფორვარდი და ქართველი ვინგერი.",
      "en": "Bayern striker, Barcelona striker, and Georgian winger."
    },
    "fact": {
      "ka": "ჰარი კეინი + რობერტ ლევანდოვსკი + ხვიჩა კვარაცხელია!",
      "en": "Harry Kane + Robert Lewandowski + Khvicha Kvaratskhelia!"
    }
  },
  {
    "id": 281,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Andrés_Iniesta",
        "img": "./assets/faces/andres_iniesta.jpg?v=12",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Lionel_Messi",
        "img": "./assets/faces/lionel_messi.jpg?v=12",
        "ka": "ლიონელ მესი",
        "en": "Lionel Messi"
      },
      {
        "id": "Ronaldinho",
        "img": "./assets/faces/ronaldinho.jpg?v=12",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
      }
    ],
    "choices": [
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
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
        "id": "Ronaldinho",
        "ka": "რონალდინიო",
        "en": "Ronaldinho"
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
      "Andrés_Iniesta",
      "Lionel_Messi",
      "Ronaldinho"
    ],
    "hint": {
      "ka": "ბარსელონას ისტორიული ეპოქის სამი გმირი.",
      "en": "Three icons from Barcelona's golden eras."
    },
    "fact": {
      "ka": "ანდრეს ინიესტა + ლიონელ მესი + რონალდინიო!",
      "en": "Andrés Iniesta + Lionel Messi + Ronaldinho!"
    }
  },
  {
    "id": 282,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Cristiano_Ronaldo",
        "img": "./assets/faces/cristiano_ronaldo.jpg?v=12",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Zinedine_Zidane",
        "img": "./assets/faces/zinedine_zidane.jpg?v=12",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Kylian_Mbappé",
        "img": "./assets/faces/kylian_mbappe.jpg?v=12",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      }
    ],
    "choices": [
      {
        "id": "Cristiano_Ronaldo",
        "ka": "კრიშტიანუ რონალდუ",
        "en": "Cristiano Ronaldo"
      },
      {
        "id": "Karim_Benzema",
        "ka": "კარიმ ბენზემა",
        "en": "Karim Benzema"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "Kylian_Mbappé",
        "ka": "კილიან მბაპე",
        "en": "Kylian Mbappé"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      }
    ],
    "answer": [
      "Cristiano_Ronaldo",
      "Zinedine_Zidane",
      "Kylian_Mbappé"
    ],
    "hint": {
      "ka": "პორტუგალიელი #7 და ორი ფრანგი მსოფლიო ვარსკვლავი.",
      "en": "Portuguese #7 and two French icons."
    },
    "fact": {
      "ka": "კრიშტიანუ რონალდუ + ზინედინ ზიდანი + კილიან მბაპე!",
      "en": "Cristiano Ronaldo + Zinedine Zidane + Kylian Mbappé!"
    }
  },
  {
    "id": 283,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Sergio_Ramos",
        "img": "./assets/faces/sergio_ramos.jpg?v=12",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Andrés_Iniesta",
        "img": "./assets/faces/andres_iniesta.jpg?v=12",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Giorgi_Mamardashvili",
        "img": "./assets/faces/giorgi_mamardashvili.jpg?v=12",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      }
    ],
    "choices": [
      {
        "id": "Gianluigi_Buffon",
        "ka": "ჯანლუიჯი ბუფონი",
        "en": "Gianluigi Buffon"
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
        "id": "Giorgi_Mamardashvili",
        "ka": "გიორგი მამარდაშვილი",
        "en": "Giorgi Mamardashvili"
      },
      {
        "id": "Sergio_Ramos",
        "ka": "სერხიო რამოსი",
        "en": "Sergio Ramos"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      }
    ],
    "answer": [
      "Sergio_Ramos",
      "Andrés_Iniesta",
      "Giorgi_Mamardashvili"
    ],
    "hint": {
      "ka": "ორი ესპანელი მსოფლიო ჩემპიონი და ქართველი მეკარე.",
      "en": "Two Spanish World Cup champions and a Georgian goalkeeper."
    },
    "fact": {
      "ka": "სერხიო რამოსი + ანდრეს ინიესტა + გიორგი მამარდაშვილი!",
      "en": "Sergio Ramos + Andrés Iniesta + Giorgi Mamardashvili!"
    }
  },
  {
    "id": 284,
    "type": "split3",
    "category": "football",
    "reward": 35,
    "prompt": {
      "ka": "ამოიცანი 3 ფეხბურთელი (ზემოდან ქვემოთ)",
      "en": "Identify all 3 footballers (top to bottom)"
    },
    "slices": [
      {
        "id": "Kevin_De_Bruyne",
        "img": "./assets/faces/kevin_de_bruyne.jpg?v=12",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Zinedine_Zidane",
        "img": "./assets/faces/zinedine_zidane.jpg?v=12",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "Andrea_Pirlo",
        "img": "./assets/faces/andrea_pirlo.jpg?v=12",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      }
    ],
    "choices": [
      {
        "id": "Kevin_De_Bruyne",
        "ka": "კევინ დე ბრუინე",
        "en": "Kevin De Bruyne"
      },
      {
        "id": "Luka_Modrić",
        "ka": "ლუკა მოდრიჩი",
        "en": "Luka Modrić"
      },
      {
        "id": "Zinedine_Zidane",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "David_Beckham",
        "ka": "დევიდ ბექჰემი",
        "en": "David Beckham"
      },
      {
        "id": "Andrea_Pirlo",
        "ka": "ანდრეა პირლო",
        "en": "Andrea Pirlo"
      },
      {
        "id": "Jude_Bellingham",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      }
    ],
    "answer": [
      "Kevin_De_Bruyne",
      "Zinedine_Zidane",
      "Andrea_Pirlo"
    ],
    "hint": {
      "ka": "პასების სამი დიდოსტატი ბელგიიდან, საფრანგეთიდან და იტალიიდან.",
      "en": "Three midfield pass masters from Belgium, France, and Italy."
    },
    "fact": {
      "ka": "კევინ დე ბრუინე + ზინედინ ზიდანი + ანდრეა პირლო!",
      "en": "Kevin De Bruyne + Zinedine Zidane + Andrea Pirlo!"
    }
  },
  {
    "id": 285,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "რეალ სოსიედადი",
        "ლივერპული",
        "რეალ მადრიდი",
        "ბაიერნი"
      ],
      "en": [
        "Real Sociedad",
        "Liverpool",
        "Real Madrid",
        "Bayern Munich"
      ]
    },
    "options": [
      {
        "id": "XabiAlonso",
        "ka": "ჩაბი ალონსო",
        "en": "Xabi Alonso"
      },
      {
        "id": "Thiago",
        "ka": "ტიაგო ალკანტარა",
        "en": "Thiago Alcântara"
      },
      {
        "id": "Cesc",
        "ka": "სესკ ფაბრეგასი",
        "en": "Cesc Fàbregas"
      },
      {
        "id": "Busquets",
        "ka": "სერხიო ბუსკეტსი",
        "en": "Sergio Busquets"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "მერე ბაიერ ლევერკუზენის ჩემპიონი მწვრთნელი გახდა.",
      "en": "Later coached Bayer Leverkusen to an unbeaten Bundesliga title."
    },
    "fact": {
      "ka": "ჩაბი ალონსომ ჩემპიონთა ლიგა მოიგო ლივერპულთან (2005) და რეალთან (2014)!",
      "en": "Xabi Alonso won the Champions League with both Liverpool and Real Madrid!"
    }
  },
  {
    "id": 286,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ბაიერნი",
        "ბაიერ ლევერკუზენი",
        "ბაიერნი",
        "რეალ მადრიდი"
      ],
      "en": [
        "Bayern Munich",
        "Bayer Leverkusen",
        "Bayern Munich",
        "Real Madrid"
      ]
    },
    "options": [
      {
        "id": "Kroos",
        "ka": "ტონი კროოსი",
        "en": "Toni Kroos"
      },
      {
        "id": "Ballack",
        "ka": "მიხაელ ბალაკი",
        "en": "Michael Ballack"
      },
      {
        "id": "Schweinsteiger",
        "ka": "ბასტიან შვაინშტაიგერი",
        "en": "Bastian Schweinsteiger"
      },
      {
        "id": "Ozil",
        "ka": "მესუთ ოზილი",
        "en": "Mesut Özil"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "6× ჩემპიონთა ლიგის მფლობელი გერმანელი მაესტრო #8.",
      "en": "German #8 maestro with 6 Champions League titles."
    },
    "fact": {
      "ka": "ტონი კროოსმა კარიერა 2024 წელს მე-6 ჩემპიონთა ლიგის მოგებით დაასრულა.",
      "en": "Toni Kroos retired in 2024 after lifting his 6th Champions League trophy."
    }
  },
  {
    "id": 287,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "გრონინგენი",
        "აიაქსი",
        "ლივერპული",
        "ბარსელონა",
        "ატლეტიკო",
        "ინტერ მაიამი"
      ],
      "en": [
        "Groningen",
        "Ajax",
        "Liverpool",
        "Barcelona",
        "Atlético",
        "Inter Miami"
      ]
    },
    "options": [
      {
        "id": "Suarez",
        "ka": "ლუის სუარესი",
        "en": "Luis Suárez"
      },
      {
        "id": "Cavani",
        "ka": "ედინსონ კავანი",
        "en": "Edinson Cavani"
      },
      {
        "id": "Forlan",
        "ka": "დიეგო ფორლანი",
        "en": "Diego Forlán"
      },
      {
        "id": "Aguero",
        "ka": "სერხიო აგუერო",
        "en": "Sergio Agüero"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ურუგვაელი „ელ პისტოლერო“, 2× ევროპის ოქროს ბუცის მფლობელი.",
      "en": "Uruguayan El Pistolero who won two European Golden Shoes."
    },
    "fact": {
      "ka": "ლუის სუარესი 2015–16 წლებში ლა ლიგის ბომბარდირი გახდა 40 გოლით.",
      "en": "Luis Suárez scored 40 La Liga goals in 2015–16 to beat Messi & Ronaldo for the Golden Shoe."
    }
  },
  {
    "id": 288,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ლილი",
        "ჩელსი",
        "რეალ მადრიდი"
      ],
      "en": [
        "Lille",
        "Chelsea",
        "Real Madrid"
      ]
    },
    "options": [
      {
        "id": "Hazard",
        "ka": "ედენ აზარი",
        "en": "Eden Hazard"
      },
      {
        "id": "Courtois",
        "ka": "ტიბო კურტუა",
        "en": "Thibaut Courtois"
      },
      {
        "id": "Giroud",
        "ka": "ოლივიე ჟირუ",
        "en": "Olivier Giroud"
      },
      {
        "id": "Payet",
        "ka": "დიმიტრი პაიე",
        "en": "Dimitri Payet"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ბელგიელი დრიბლიორი #10, ლილი და ჩელსი ჩემპიონი გახადა.",
      "en": "Belgian #10 dribbler who starred for Lille and Chelsea."
    },
    "fact": {
      "ka": "ედენ აზარმა ჩელსიში 352 მატჩი ჩაატარა და 2-ჯერ მოიგო პრემიერლიგა.",
      "en": "Eden Hazard won two Premier League titles and the 2018 World Cup Bronze Medal with Belgium."
    }
  },
  {
    "id": 289,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "გრონინგენი",
        "სელტიკი",
        "საუთჰემპტონი",
        "ლივერპული"
      ],
      "en": [
        "Groningen",
        "Celtic",
        "Southampton",
        "Liverpool"
      ]
    },
    "options": [
      {
        "id": "VVD",
        "ka": "ვირჯილ ვან დეიკი",
        "en": "Virgil van Dijk"
      },
      {
        "id": "DeLigt",
        "ka": "მატეის დე ლიხტი",
        "en": "Matthijs de Ligt"
      },
      {
        "id": "Ake",
        "ka": "ნათან აკე",
        "en": "Nathan Aké"
      },
      {
        "id": "Stam",
        "ka": "იაპ სტამი",
        "en": "Jaap Stam"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ნიდერლანდების და ლივერპულის კაპიტანი #4.",
      "en": "Netherlands and Liverpool #4 defensive rock."
    },
    "fact": {
      "ka": "ვირჯილ ვან დეიკი 2019 წელს UEFA-ს წლის საუკეთესო ფეხბურთელად დასახელდა.",
      "en": "Virgil van Dijk was named 2018–19 UEFA Men's Player of the Year."
    }
  },
  {
    "id": 290,
    "type": "career",
    "category": "football",
    "reward": 25,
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
    "portrait": "./assets/faces/erling_haaland.jpg?v=12",
    "options": [
      {
        "id": "Haaland",
        "ka": "ერლინგ ჰოლანდი",
        "en": "Erling Haaland"
      },
      {
        "id": "Sorloth",
        "ka": "ალექსანდერ სორლოთი",
        "en": "Alexander Sørloth"
      },
      {
        "id": "Isak",
        "ka": "ალექსანდერ ისაკი",
        "en": "Alexander Isak"
      },
      {
        "id": "Hojlund",
        "ka": "რასმუს ჰოილუნდი",
        "en": "Rasmus Højlund"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "პრემიერლიგის სეზონში 36 გოლით რეკორდსმენი ნორვეგიელი.",
      "en": "Norwegian striker who hit 36 PL goals in his debut season."
    },
    "fact": {
      "ka": "ერლინგ ჰოლანდმა 2022–23 სეზონში სიტისთან ერთად ტრიპლეტი მოიგო!",
      "en": "Erling Haaland fired Manchester City to the 2022–23 Treble!"
    }
  },
  {
    "id": 291,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "მეცი",
        "ზალცბურგი",
        "საუთჰემპტონი",
        "ლივერპული",
        "ბაიერნი",
        "ალ-ნასრი"
      ],
      "en": [
        "Metz",
        "RB Salzburg",
        "Southampton",
        "Liverpool",
        "Bayern Munich",
        "Al-Nassr"
      ]
    },
    "options": [
      {
        "id": "Mane",
        "ka": "სადიო მანე",
        "en": "Sadio Mané"
      },
      {
        "id": "Firmino",
        "ka": "რობერტო ფირმინო",
        "en": "Roberto Firmino"
      },
      {
        "id": "Diaz",
        "ka": "ლუის დიასი",
        "en": "Luis Díaz"
      },
      {
        "id": "Aubameyang",
        "ka": "პიერ-ემერიკ ობამეიანგი",
        "en": "Pierre-Emerick Aubameyang"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "სენეგალის კაპიტანი, 2021 AFCON-ის გამარჯვებული.",
      "en": "Senegal captain who lifted the 2021 AFCON trophy."
    },
    "fact": {
      "ka": "სადიო მანემ 2015 წელს პრემიერლიგის ყველაზე სწრაფი ჰეთ-თრიკი შეასრულა (2 წთ 56 წმ)!",
      "en": "Sadio Mané scored the fastest Premier League hat-trick ever in 2 min 56 sec!"
    }
  },
  {
    "id": 292,
    "type": "career",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "რომელი ფეხბურთელის კარიერის გზაა?",
      "en": "Whose club career path is this?"
    },
    "clubs": {
      "ka": [
        "ვილიარეალი",
        "ატლეტიკო მადრიდი",
        "მანჩესტერ სიტი"
      ],
      "en": [
        "Villarreal",
        "Atlético Madrid",
        "Manchester City"
      ]
    },
    "options": [
      {
        "id": "Rodri",
        "ka": "როდრი",
        "en": "Rodri"
      },
      {
        "id": "Koke",
        "ka": "კოკე",
        "en": "Koke"
      },
      {
        "id": "Pedri",
        "ka": "პედრი",
        "en": "Pedri"
      },
      {
        "id": "Parejo",
        "ka": "დანი პარეხო",
        "en": "Dani Parejo"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2024 წლის ოქროს ბურთის მფლობელი ესპანელი საყრდენი.",
      "en": "Spanish anchor who won the 2024 Ballon d'Or."
    },
    "fact": {
      "ka": "როდრიმ 2023 წლის ჩემპიონთა ლიგის ფინალში ინტერის კარში გამარჯვების გოლი გაიტანა.",
      "en": "Rodri scored the decisive winner in the 2023 Champions League Final."
    }
  },
  {
    "id": 293,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 3× მსოფლიო ჩემპიონი (ერთადერთი!)",
        "🇧🇷 სანტოსის #10",
        "⚽ 17 წლისამ გაიტანა ფინალში (1958)",
        "👑 „ფეხბურთის მეფე“"
      ],
      "en": [
        "🏆 3× FIFA World Cup Winner (only player!)",
        "🇧🇷 Santos FC #10",
        "⚽ Scored in 1958 Final at age 17",
        "👑 The King of Football"
      ]
    },
    "options": [
      {
        "id": "Pele",
        "ka": "პელე",
        "en": "Pelé"
      },
      {
        "id": "Garrincha",
        "ka": "გარინჩა",
        "en": "Garrincha"
      },
      {
        "id": "Zico",
        "ka": "ზიკო",
        "en": "Zico"
      },
      {
        "id": "Socrates",
        "ka": "სოკრატესი",
        "en": "Sócrates"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "1958, 1962 და 1970 წლების მუნდიალების ტრიუმფატორი.",
      "en": "Brazilian legend of 1958, 1962, and 1970."
    },
    "fact": {
      "ka": "პელე დღემდე ერთადერთი ფეხბურთელია, რომელმაც სამჯერ მოიგო მსოფლიო ჩემპიონატი!",
      "en": "Pelé remains the only player in history to win three FIFA World Cups!"
    }
  },
  {
    "id": 294,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇦🇷 1986 წლის მუნდიალის კაპიტანი",
        "🩵 ნაპოლის ლეგენდარული #10",
        "⚽ „საუკუნის გოლის“ ავტორი",
        "🏟️ ნეაპოლის სტადიონს მისი სახელი ჰქვია"
      ],
      "en": [
        "🇦🇷 1986 World Cup Champion",
        "🩵 Napoli's immortal #10",
        "⚽ Scored 'Goal of the Century'",
        "🏟️ Napoli's stadium is named after him"
      ]
    },
    "options": [
      {
        "id": "Maradona",
        "ka": "დიეგო მარადონა",
        "en": "Diego Maradona"
      },
      {
        "id": "Kempes",
        "ka": "მარიო კემპესი",
        "en": "Mario Kempes"
      },
      {
        "id": "Batistuta",
        "ka": "გაბრიელ ბატისტუტა",
        "en": "Gabriel Batistuta"
      },
      {
        "id": "Riquelme",
        "ka": "ხუან რომან რიკელმე",
        "en": "Juan Román Riquelme"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "1986-ში ინგლისთან მეოთხედფინალში ერთ მატჩში ისტორიული დუბლი შეასრულა.",
      "en": "Netted two unforgettable goals vs England in 1986."
    },
    "fact": {
      "ka": "მარადონამ ნაპოლის ისტორიაში პირველი სკუდეტოები მოაგებინა (1987, 1990).",
      "en": "Maradona led Napoli to their first two Serie A titles in 1987 and 1990."
    }
  },
  {
    "id": 295,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇬🇪 დინამო თბილისი → დინამო კიევი → მილანი",
        "🏆 2× ჩემპიონთა ლიგის მფლობელი (2003, 2007)",
        "🛡️ 83 მატჩი საქართველოს ნაკრებში",
        "🔴⚫ მილანში 9 წელი #4 მაისურით"
      ],
      "en": [
        "🇬🇪 Dinamo Tbilisi → Dynamo Kyiv → AC Milan",
        "🏆 2× UCL Winner (2003, 2007)",
        "🛡️ 83 caps for Georgia",
        "🔴⚫ 9 seasons in Milan's #4"
      ]
    },
    "options": [
      {
        "id": "Kaladze",
        "ka": "კახა კალაძე",
        "en": "Kakha Kaladze"
      },
      {
        "id": "Khizanishvili",
        "ka": "ზურაბ ხიზანიშვილი",
        "en": "Zurab Khizanishvili"
      },
      {
        "id": "Tskhadadze",
        "ka": "კახაბერ ცხადაძე",
        "en": "Kakhaber Tskhadadze"
      },
      {
        "id": "Amisulashvili",
        "ka": "ალექსანდრე ამისულაშვილი",
        "en": "Aleksandre Amisulashvili"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ერთადერთი ქართველი, ვინც ორჯერ აღმართა ჩემპიონთა ლიგის თასი.",
      "en": "The only Georgian player to win two UEFA Champions League trophies."
    },
    "fact": {
      "ka": "კახა კალაძემ მილანთან ერთად 2003 და 2007 წლებში ჩემპიონთა ლიგა მოიგო!",
      "en": "Kakha Kaladze lifted the Champions League twice with AC Milan in 2003 & 2007!"
    }
  },
  {
    "id": 296,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇩🇪 მეტსახელი: „დერ კაიზერი“",
        "🏆 მუნდიალი მოიგო ფეხბურთელადაც (1974) და მწვრთნელადაც (1990)",
        "🏅 2× ოქროს ბურთი (1972, 1976)",
        "🔴⚪ ბაიერნის 3× ევროპული თასი"
      ],
      "en": [
        "🇩🇪 Nickname: Der Kaiser",
        "🏆 Won World Cup as Captain (1974) & Coach (1990)",
        "🏅 2× Ballon d'Or",
        "🔴⚪ Led Bayern to 3 straight European Cups"
      ]
    },
    "options": [
      {
        "id": "Beckenbauer",
        "ka": "ფრანც ბეკენბაუერი",
        "en": "Franz Beckenbauer"
      },
      {
        "id": "Matthaus",
        "ka": "ლოთარ მათეუსი",
        "en": "Lothar Matthäus"
      },
      {
        "id": "Breitner",
        "ka": "პაულ ბრაიტნერი",
        "en": "Paul Breitner"
      },
      {
        "id": "Sammer",
        "ka": "მათიას ზამერი",
        "en": "Matthias Sammer"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "თანამედროვე ლიბეროს (sweeper) პოზიციის შემქმნელი.",
      "en": "Inventor of the modern attacking sweeper (libero)."
    },
    "fact": {
      "ka": "ბეკენბაუერის გარდა მსოფლიო ჩემპიონატი ფეხბურთელადაც და მწვრთნელადაც მხოლოდ ზაგალომ და დეშამმა მოიგეს.",
      "en": "Beckenbauer, Zagallo, and Deschamps are the only three to win the World Cup as player & manager."
    }
  },
  {
    "id": 297,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🧤 „სვიპერ-მეკარის“ ეტალონი",
        "🏆 2014 მუნდიალის ოქროს ხელთათმანი",
        "⚽ შალკე 04 → ბაიერნი",
        "🏆 2× ტრიპლეტი ბაიერნთან (2013, 2020)"
      ],
      "en": [
        "🧤 Prototype Sweeper-Keeper",
        "🏆 2014 World Cup Golden Glove",
        "⚽ Schalke 04 → Bayern Munich",
        "🏆 2× Treble winner with Bayern"
      ]
    },
    "options": [
      {
        "id": "Neuer",
        "ka": "მანუელ ნოიერი",
        "en": "Manuel Neuer"
      },
      {
        "id": "TerStegen",
        "ka": "მარკ-ანდრე ტერ შტეგენი",
        "en": "Marc-André ter Stegen"
      },
      {
        "id": "Lehmann",
        "ka": "იენს ლემანი",
        "en": "Jens Lehmann"
      },
      {
        "id": "Kahn",
        "ka": "ოლივერ კანი",
        "en": "Oliver Kahn"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2014 წელს ოქროს ბურთის სამეულში მესისთან და რონალდუსთან ერთად გავიდა.",
      "en": "Finished 3rd in the 2014 Ballon d'Or voting."
    },
    "fact": {
      "ka": "მანუელ ნოიერმა 2020 წლის UCL ფინალში PSG-ს წინააღმდეგ ლეგენდარული სეივები შეასრულა.",
      "en": "Manuel Neuer anchored Bayern's unbeaten 2019–20 Champions League campaign."
    }
  },
  {
    "id": 298,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🇪🇸 2010 მუნდიალის ფინალის გოლის ავტორი (116')",
        "🔵🔴 ბარსელონას #8",
        "🏆 4× ჩემპიონთა ლიგა, 2× ევრო, 1× მუნდიალი",
        "✨ მეტსახელი: „ილუზიონისტი“"
      ],
      "en": [
        "🇪🇸 2010 World Cup Final 116' scorer",
        "🔵🔴 Barcelona's #8",
        "🏆 4× UCL, 2× Euro, 1× World Cup",
        "✨ Nickname: El Ilusionista"
      ]
    },
    "portrait": "./assets/faces/andres_iniesta.jpg?v=12",
    "options": [
      {
        "id": "Iniesta",
        "ka": "ანდრეს ინიესტა",
        "en": "Andrés Iniesta"
      },
      {
        "id": "Xavi",
        "ka": "ჩავი ერნანდესი",
        "en": "Xavi Hernández"
      },
      {
        "id": "Silva",
        "ka": "დავიდ სილვა",
        "en": "David Silva"
      },
      {
        "id": "Alonso",
        "ka": "ჩაბი ალონსო",
        "en": "Xabi Alonso"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "იოჰანესბურგში ნიდერლანდებს დამატებით დროში გაუტანა.",
      "en": "Scored the extra-time World Cup winner in Johannesburg."
    },
    "fact": {
      "ka": "ანდრეს ინიესტა კარიერის განმავლობაში ესპანეთის თითქმის ყველა მეტოქის სტადიონზე ტაშით გააცილეს.",
      "en": "Andrés Iniesta received standing ovations across Spain for his 2010 World Cup Final winner."
    }
  },
  {
    "id": 299,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "💣 მეტსახელი: „დერ ბომბერი“",
        "⚽ 365 გოლი ბუნდესლიგაში",
        "🏆 1974 წლის მსოფლიო ჩემპიონატის ფინალის გამარჯვების გოლი",
        "🏅 1970 ოქროს ბურთი"
      ],
      "en": [
        "💣 Nickname: Der Bomber",
        "⚽ 365 Bundesliga goals",
        "🏆 1974 World Cup Final winning goal",
        "🏅 1970 Ballon d'Or"
      ]
    },
    "options": [
      {
        "id": "GerdMuller",
        "ka": "გერდ მიულერი",
        "en": "Gerd Müller"
      },
      {
        "id": "Rummenigge",
        "ka": "კარლ-ჰაინც რუმენიგე",
        "en": "Karl-Heinz Rummenigge"
      },
      {
        "id": "Klose",
        "ka": "მიროსლავ კლოზე",
        "en": "Miroslav Klose"
      },
      {
        "id": "Seeler",
        "ka": "უვე ზეელერი",
        "en": "Uwe Seeler"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "გფრ-ს ნაკრებში 62 მატჩში 68 გოლი გაიტანა.",
      "en": "Scored 68 goals in just 62 matches for West Germany."
    },
    "fact": {
      "ka": "ბუნდესლიგაში სეზონში 40 გოლის რეკორდი გერდ მიულერს 49 წელი ეკუთვნოდა (1972–2021).",
      "en": "Gerd Müller's 40-goal single Bundesliga season record stood for 49 years until Lewandowski hit 41."
    }
  },
  {
    "id": 300,
    "type": "stat",
    "category": "football",
    "reward": 25,
    "prompt": {
      "ka": "გამოიცანი ფეხბურთელი საიდუმლო დოსიეთი",
      "en": "Guess the player from the secret dossier"
    },
    "stats": {
      "ka": [
        "🏆 მსოფლიო ჩემპიონატების ყველა დროის ბომბარდირი (16 გოლი)",
        "🇵🇱/🇩🇪 დაიბადა ოპოლეში, ითამაშა გერმანიაში",
        "⚽ ვერდერი → ბაიერნი → ლაციო",
        "🤸‍♂️ საფირმო აღნიშვნა: წინა სალტო"
      ],
      "en": [
        "🏆 All-time FIFA World Cup top scorer (16 goals)",
        "🇩🇪 Werder Bremen → Bayern → Lazio",
        "⚽ Played at 4 consecutive World Cups (2002–2014)",
        "🤸‍♂️ Signature front-flip celebration"
      ]
    },
    "options": [
      {
        "id": "Klose",
        "ka": "მიროსლავ კლოზე",
        "en": "Miroslav Klose"
      },
      {
        "id": "Podolski",
        "ka": "ლუკას პოდოლსკი",
        "en": "Lukas Podolski"
      },
      {
        "id": "Gomez",
        "ka": "მარიო გომესი",
        "en": "Mario Gómez"
      },
      {
        "id": "Bierhoff",
        "ka": "ოლივერ ბირჰოფი",
        "en": "Oliver Bierhoff"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "2014 წელს ბრაზილიასთან 7:1 მატჩში გატანილი გოლით რონალდოს (R9) გაასწრო.",
      "en": "Passed Ronaldo R9's 15 World Cup goals in the 2014 semifinal."
    },
    "fact": {
      "ka": "მიროსლავ კლოზემ 4 მსოფლიო ჩემპიონატზე სულ 16 გოლი გაიტანა — ყველა საჯარიმოდან!",
      "en": "Miroslav Klose scored a record 16 FIFA World Cup goals across four tournaments."
    }
  },
  {
    "id": 301,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ 2024 წლის 26 მარტს დინამო არენაზე საქართველომ საბერძნეთი პენალტებში დაამარცხა. ვინ გაიტანა გადამწყვეტი მე-5 პენალტი?",
      "en": "⚽ Who scored Georgia's decisive shootout penalty vs Greece on March 26, 2024 to qualify for Euro 2024?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ნიკა კვეკვესკირი",
        "en": "Nika Kvekveskiri"
      },
      {
        "id": "o1",
        "ka": "გიორგი ქოჩორაშვილი",
        "en": "Giorgi Kochorashvili"
      },
      {
        "id": "o2",
        "ka": "ბუდუ ზივზივაძე",
        "en": "Budu Zivzivadze"
      },
      {
        "id": "o3",
        "ka": "ლაშა დვალი",
        "en": "Lasha Dvali"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "მამარდაშვილისა და ბერძნების აცილებების შემდეგ ბოლო დარტყმა შეასრულა.",
      "en": "Stepped up cleanly for the 4th Georgia make / 5th round kick."
    },
    "fact": {
      "ka": "ნიკა კვეკვესკირის ზუსტმა პენალტმა საქართველო ისტორიაში პირველად გაიყვანა ევროპის ჩემპიონატზე!",
      "en": "Kvekveskiri's shootout strike sealed Georgia's historic first major tournament qualification!"
    }
  },
  {
    "id": 302,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ რომელმა ეროვნულმა ნაკრებმა მოიგო ევროპის ჩემპიონატი რეკორდულად 4-ჯერ (1964, 2008, 2012, 2024)?",
      "en": "⚽ Which national team holds the all-time record with 4 UEFA Euro titles?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "გერმანია",
        "en": "Germany"
      },
      {
        "id": "o1",
        "ka": "ესპანეთი",
        "en": "Spain"
      },
      {
        "id": "o2",
        "ka": "იტალია",
        "en": "Italy"
      },
      {
        "id": "o3",
        "ka": "საფრანგეთი",
        "en": "France"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ბერლინის 2024 წლის ფინალში ინგლისი 2:1 დაამარცხა.",
      "en": "Beat England 2–1 in the Euro 2024 Berlin final."
    },
    "fact": {
      "ka": "ესპანეთი გახდა პირველი ნაკრები 4 ევროთი (გერმანიას 3 აქვს)!",
      "en": "Spain became the first country to lift four European Championships!"
    }
  },
  {
    "id": 303,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ 2024 წლის UCL ფინალში (უემბლიზე „რეალი“ 2:0 „დორტმუნდი“) ვინ გახსნა ანგარიში თავურით 74-ე წუთზე?",
      "en": "⚽ Who headed in the 74th-minute opener for Real Madrid in the 2024 UCL Final at Wembley?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "დანი კარვახალი",
        "en": "Dani Carvajal"
      },
      {
        "id": "o1",
        "ka": "ჯუდ ბელინგემი",
        "en": "Jude Bellingham"
      },
      {
        "id": "o2",
        "ka": "როდრიგო",
        "en": "Rodrygo"
      },
      {
        "id": "o3",
        "ka": "ანტონიო რუდიგერი",
        "en": "Antonio Rüdiger"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "ტონი კროოსის კუთხურიდან მარჯვენა მცველმა გაიტანა.",
      "en": "The veteran right-back nodded home Kroos's corner."
    },
    "fact": {
      "ka": "კარვახალისა და ვინისიუსის გოლებით რეალმა მე-15 ჩემპიონთა ლიგა მოიგო!",
      "en": "Goals from Carvajal and Vinícius Jr. sealed Real Madrid's 15th European Cup."
    }
  },
  {
    "id": 304,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ 2002 წლის ჩემპიონთა ლიგის ფინალში გლაზგოში ვინ გაიტანა ლეგენდარული ჰაეროვანი ვოლეი მარცხენა ფეხით „ბაიერ ლევერკუზენის“ კარში?",
      "en": "⚽ Who scored the iconic left-footed volley in the 2002 UCL Final at Hampden Park?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "რაულ გონსალესი",
        "en": "Raúl"
      },
      {
        "id": "o1",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      },
      {
        "id": "o2",
        "ka": "ლუიშ ფიგუ",
        "en": "Luís Figo"
      },
      {
        "id": "o3",
        "ka": "რობერტო კარლოსი",
        "en": "Roberto Carlos"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "რობერტო კარლოსის მაღალი ჩაწოდების შემდეგ ფრანგმა #5-მა გაისროლა.",
      "en": "France's #5 met Roberto Carlos's lofted cross cleanly in mid-air."
    },
    "fact": {
      "ka": "ზიდანის ვოლეი ჩემპიონთა ლიგის ფინალების ისტორიაში ერთ-ერთ საუკეთესო გოლად ითვლება.",
      "en": "Zidane's 2002 strike remains one of the greatest goals in Champions League Final history."
    }
  },
  {
    "id": 305,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏀 რომელი ქართველი კალათბურთელი გახდა 2× NBA-ს ჩემპიონი „Golden State Warriors“-თან ერთად (2017, 2018)?",
      "en": "🏀 Which Georgian center won two NBA Championships with the Golden State Warriors (2017, 2018)?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ზაზა ფაჩულია",
        "en": "Zaza Pachulia"
      },
      {
        "id": "o1",
        "ka": "თორნიკე შენგელია",
        "en": "Tornike Shengelia"
      },
      {
        "id": "o2",
        "ka": "ნიკოლოზ ცქიტიშვილი",
        "en": "Nikoloz Tskitishvili"
      },
      {
        "id": "o3",
        "ka": "ვლადიმერ სტეფანია",
        "en": "Vladimer Stepania"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "სტეფ კარისა და კევინ დურანტის გუნდში სასტარტო ცენტრი იყო.",
      "en": "Starting center alongside Stephen Curry and Kevin Durant."
    },
    "fact": {
      "ka": "ზაზა ფაჩულია 2017 და 2018 წლებში პირველი ქართველი NBA ჩემპიონი გახდა!",
      "en": "Zaza Pachulia became the first Georgian player to win NBA championship rings!"
    }
  },
  {
    "id": 306,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🤼‍♂️ რომელი ქართველი თავისუფალი სტილის მოჭიდავე გახდა პარიზის 2024 წლის ოლიმპიური ჩემპიონი (125 კგ მძიმე წონაში)?",
      "en": "🤼‍♂️ Which Georgian freestyle wrestler won Olympic gold in the 125 kg heavyweight class at Paris 2024?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "გენო პეტრიაშვილი",
        "en": "Geno Petriashvili"
      },
      {
        "id": "o1",
        "ka": "გივი მაჭარაშვილი",
        "en": "Givi Matcharashvili"
      },
      {
        "id": "o2",
        "ka": "ვლადიმერ ხინჩეგაშვილი",
        "en": "Vladimer Khinchegashvili"
      },
      {
        "id": "o3",
        "ka": "გიორგი კეტოევი",
        "en": "Giorgi Ketoev"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "რიოს ბრინჯაოს და ტოკიოს ვერცხლის შემდეგ პარიზში ოქრო მოიპოვა!",
      "en": "Completed his Olympic medal set (Rio bronze, Tokyo silver, Paris gold)!"
    },
    "fact": {
      "ka": "გენო პეტრიაშვილმა 2024 წლის ფინალში ამირ ჰოსეინ ზარე 10:9 დაამარცხა!",
      "en": "Geno Petriashvili defeated Amir Hossein Zare 10–9 to claim Paris 2024 Olympic gold!"
    }
  },
  {
    "id": 307,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ მსოფლიო ჩემპიონატების ისტორიაში ყველაზე სწრაფი გოლი (მე-11 წამზე, 2002 წ.) ვინ გაიტანა?",
      "en": "⚽ Who scored the fastest goal in FIFA World Cup history after just 11 seconds in 2002?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ჰაქან შუქური",
        "en": "Hakan Şükür"
      },
      {
        "id": "o1",
        "ka": "კლინტ დემპსი",
        "en": "Clint Dempsey"
      },
      {
        "id": "o2",
        "ka": "ტიმ კეჰილი",
        "en": "Tim Cahill"
      },
      {
        "id": "o3",
        "ka": "ვაცლავ მაშეკი",
        "en": "Václav Mašek"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "თურქეთი – სამხრეთ კორეა (მე-3 ადგილის მატჩში 2002-ში).",
      "en": "Turkey vs South Korea in the 2002 third-place playoff."
    },
    "fact": {
      "ka": "თურქეთის ნაკრების თავდამსხმელმა ჰაქან შუქურმა 10.89 წამში გახსნა ანგარიში!",
      "en": "Hakan Şükür struck after 10.89 seconds in Daegu in 2002."
    }
  },
  {
    "id": 308,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🎾 მამაკაცთა ჩოგბურთში ვის ეკუთვნის აბსოლუტური რეკორდი მოგებული „დიდი სლემის“ (Grand Slam) ტიტულებით (24)?",
      "en": "🎾 Who holds the men's tennis record with 24 Grand Slam singles titles?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "როჯერ ფედერერი",
        "en": "Roger Federer"
      },
      {
        "id": "o1",
        "ka": "რაფაელ ნადალი",
        "en": "Rafael Nadal"
      },
      {
        "id": "o2",
        "ka": "ნოვაკ ჯოკოვიჩი",
        "en": "Novak Djokovic"
      },
      {
        "id": "o3",
        "ka": "პიტ სამპრასი",
        "en": "Pete Sampras"
      }
    ],
    "answerIdx": 2,
    "hint": {
      "ka": "პარიზის 2024 ოლიმპიადაზე ოქროც დაუმატა კარიერულ სლემს.",
      "en": "Serbian legend who also won 2024 Olympic singles gold."
    },
    "fact": {
      "ka": "ნოვაკ ჯოკოვიჩს 24 დიდი სლემი აქვს, ნადალს 22, ფედერერს კი 20.",
      "en": "Novak Djokovic leads men's tennis with 24 Slams ahead of Nadal (22) and Federer (20)."
    }
  },
  {
    "id": 309,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏎️ ფორმულა 1-ის ისტორიაში რომელი ორი პილოტი იყოფს რეკორდს მსოფლიო ჩემპიონობის რაოდენობით (7–7 ტიტული)?",
      "en": "🏎️ Which two drivers share the Formula 1 record with 7 World Championships each?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "აირტონ სენა და ალენ პროსტი",
        "en": "Ayrton Senna & Alain Prost"
      },
      {
        "id": "o1",
        "ka": "მიხაელ შუმახერი და ლუის ჰემილტონი",
        "en": "Michael Schumacher & Lewis Hamilton"
      },
      {
        "id": "o2",
        "ka": "მაქს ფერსტაპენი და სებასტიან ფეტელი",
        "en": "Max Verstappen & Sebastian Vettel"
      },
      {
        "id": "o3",
        "ka": "ნიკი ლაუდა და ჯეკი სტიუარტი",
        "en": "Niki Lauda & Jackie Stewart"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "ერთი ფერარის ლეგენდაა, მეორე მერსედესთან ერთად გახდა 6-ჯერ ჩემპიონი (1-ხელ მაკლარენთან).",
      "en": "Ferrari's 2000s legend and Mercedes's 2010s icon."
    },
    "fact": {
      "ka": "მიხაელ შუმახერს (7) და ლუის ჰემილტონს (7) ყველაზე მეტი F1 ტიტული აქვთ.",
      "en": "Michael Schumacher and Lewis Hamilton both hold seven F1 World Drivers' titles."
    }
  },
  {
    "id": 310,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ ვინ არის ჩემპიონთა ლიგის ისტორიაში ერთადერთი მწვრთნელი, ვინც ტურნირი 5-ჯერ მოიგო (მილანი 2×, რეალი 3×)?",
      "en": "⚽ Who is the only manager in history to win 5 UEFA Champions League titles?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "პეპ გვარდიოლა",
        "en": "Pep Guardiola"
      },
      {
        "id": "o1",
        "ka": "კარლო ანჩელოტი",
        "en": "Carlo Ancelotti"
      },
      {
        "id": "o2",
        "ka": "ალექს ფერგიუსონი",
        "en": "Alex Ferguson"
      },
      {
        "id": "o3",
        "ka": "ზინედინ ზიდანი",
        "en": "Zinedine Zidane"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "„დონ კარლო“ — მილანი (2003, 2007) და რეალი (2014, 2022, 2024).",
      "en": "Don Carlo won twice with AC Milan and thrice with Real Madrid."
    },
    "fact": {
      "ka": "კარლო ანჩელოტი ასევე ერთადერთი მწვრთნელია, ვინც ევროპის ტოპ-5 ლიგაში ყველგან ჩემპიონი გახდა!",
      "en": "Carlo Ancelotti is also the only manager to win league titles in all top 5 European leagues!"
    }
  },
  {
    "id": 311,
    "type": "trivia",
    "category": "sport",
    "reward": 20,
    "prompt": {
      "ka": "🏉 რა მეტსახელით არის ცნობილი საქართველოს მორაგბეთა ეროვნული ნაკრები?",
      "en": "🏉 What is the traditional Georgian nickname of Georgia's national rugby union team?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "ბორჯღალოსნები (The Lelos)",
        "en": "Borjgalosnebi (The Lelos)"
      },
      {
        "id": "o1",
        "ka": "ჯვაროსნები",
        "en": "Crusaders"
      },
      {
        "id": "o2",
        "ka": "არწივები",
        "en": "The Eagles"
      },
      {
        "id": "o3",
        "ka": "მგლები",
        "en": "The Wolves"
      }
    ],
    "answerIdx": 0,
    "hint": {
      "ka": "უძველესი ქართული მზის სიმბოლოს — ბორჯღალოს სახელიდან მოდის.",
      "en": "Named after the traditional Georgian solar symbol Borjgali and Lelo burti."
    },
    "fact": {
      "ka": "ბორჯღალოსნებმა Rugby Europe Championship-ის ტიტული 15-ზე მეტჯერ მოიგეს!",
      "en": "Georgia's Lelos dominate Rugby Europe Championship with over 15 titles."
    }
  },
  {
    "id": 312,
    "type": "trivia",
    "category": "football",
    "reward": 20,
    "prompt": {
      "ka": "⚽ რომელი ქვეყნის ნაკრებმა მოიგო პირველი FIFA მსოფლიო ჩემპიონატი 1930 წელს (და ვინ იყო მასპინძელი)?",
      "en": "⚽ Which country both hosted and won the inaugural 1930 FIFA World Cup?"
    },
    "options": [
      {
        "id": "o0",
        "ka": "არგენტინა",
        "en": "Argentina"
      },
      {
        "id": "o1",
        "ka": "ურუგვაი",
        "en": "Uruguay"
      },
      {
        "id": "o2",
        "ka": "ბრაზილია",
        "en": "Brazil"
      },
      {
        "id": "o3",
        "ka": "იტალია",
        "en": "Italy"
      }
    ],
    "answerIdx": 1,
    "hint": {
      "ka": "მონტევიდეოს ფინალში არგენტინას 4:2 მოუგეს.",
      "en": "Beat Argentina 4–2 in the Montevideo final."
    },
    "fact": {
      "ka": "1930 წელს მონტევიდეოში ურუგვაი გახდა ისტორიაში პირველი მსოფლიო ჩემპიონი!",
      "en": "Uruguay hosted and won the very first FIFA World Cup in 1930."
    }
  }
];
