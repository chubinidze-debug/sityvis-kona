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
  }
];
