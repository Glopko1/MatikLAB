const topics = [
  {
    "id": "fractions",
    "e": "🍰",
    "n": "Zlomky",
    "d": "Od základů až po složitější počítání",
    "subs": [
      "Všechny druhy",
      "Rozšiřování",
      "Zkracování",
      "Porovnávání",
      "Převod na smíšené číslo",
      "Převod na nepravý zlomek",
      "Sčítání",
      "Odčítání",
      "Násobení",
      "Dělení",
      "Část z celku",
      "Doplňování"
    ],
    "grades": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "id": "decimals",
    "e": "🔢",
    "n": "Desetinná čísla",
    "d": "Počítání, zaokrouhlování a převody",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Násobení",
      "Dělení",
      "Zaokrouhlování"
    ],
    "grades": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "id": "percent",
    "e": "💯",
    "n": "Procenta",
    "d": "Základ, procentová část a počet procent",
    "subs": [
      "Procentová část",
      "Základ",
      "Počet procent",
      "Slevy a navýšení"
    ],
    "grades": [
      7,
      8,
      9
    ]
  },
  {
    "id": "integers",
    "e": "➖",
    "n": "Celá čísla",
    "d": "Kladná a záporná čísla",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Násobení",
      "Dělení"
    ],
    "grades": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "id": "equations",
    "e": "🧩",
    "n": "Rovnice",
    "d": "Najdi neznámou a ověř výsledek",
    "subs": [
      "Jednoduché",
      "Se závorkami",
      "S neznámou na obou stranách"
    ],
    "grades": [
      7,
      8,
      9
    ]
  },
  {
    "id": "geometry",
    "e": "📐",
    "n": "Geometrie",
    "d": "Obvody, obsahy a prostor",
    "subs": [
      "Obdélník a čtverec",
      "Trojúhelník",
      "Kruh",
      "Objem"
    ],
    "grades": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "id": "powers",
    "e": "⚡",
    "n": "Mocniny",
    "d": "Mocniny a odmocniny",
    "subs": [
      "Mocniny",
      "Odmocniny",
      "Pravidla mocnin"
    ],
    "grades": [
      7,
      8,
      9
    ]
  },
  {
    "id": "ratio",
    "e": "⚖️",
    "n": "Poměr",
    "d": "Poměr, měřítko a přímá úměrnost",
    "subs": [
      "Základní poměr",
      "Krácení poměru",
      "Měřítko mapy"
    ],
    "grades": [
      7,
      8,
      9
    ]
  },
  {
    "id": "units",
    "e": "📦",
    "n": "Jednotky",
    "d": "Délka, obsah, objem a čas",
    "subs": [
      "Délka",
      "Obsah",
      "Objem",
      "Hmotnost"
    ],
    "grades": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "id": "extra_1_add",
    "e": "➕",
    "n": "Sčítání a odčítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Chybějící číslo"
    ],
    "grades": [
      1
    ],
    "kind": "add"
  },
  {
    "id": "extra_1_compare",
    "e": "🔢",
    "n": "Čísla a jejich pořadí",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Porovnávání",
      "Číselná osa"
    ],
    "grades": [
      1
    ],
    "kind": "compare"
  },
  {
    "id": "extra_1_sequence",
    "e": "🧩",
    "n": "Číselné vzory",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň řadu"
    ],
    "grades": [
      1
    ],
    "kind": "sequence"
  },
  {
    "id": "extra_1_money",
    "e": "🪙",
    "n": "Počítáme s penězi",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Nákup",
      "Vrácení peněz"
    ],
    "grades": [
      1
    ],
    "kind": "money"
  },
  {
    "id": "extra_1_clock",
    "e": "🕒",
    "n": "Čas a hodiny",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Ručičkové hodiny",
      "Časový rozdíl"
    ],
    "grades": [
      1
    ],
    "kind": "clock"
  },
  {
    "id": "extra_1_shapes",
    "e": "🔷",
    "n": "Tvary kolem nás",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Poznávání tvarů",
      "Počet stran"
    ],
    "grades": [
      1
    ],
    "kind": "shapes"
  },
  {
    "id": "extra_2_add",
    "e": "➕",
    "n": "Sčítání a odčítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Chybějící číslo"
    ],
    "grades": [
      2
    ],
    "kind": "add"
  },
  {
    "id": "extra_2_compare",
    "e": "🔢",
    "n": "Čísla a jejich pořadí",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Porovnávání",
      "Číselná osa"
    ],
    "grades": [
      2
    ],
    "kind": "compare"
  },
  {
    "id": "extra_2_sequence",
    "e": "🧩",
    "n": "Číselné vzory",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň řadu"
    ],
    "grades": [
      2
    ],
    "kind": "sequence"
  },
  {
    "id": "extra_2_money",
    "e": "🪙",
    "n": "Počítáme s penězi",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Nákup",
      "Vrácení peněz"
    ],
    "grades": [
      2
    ],
    "kind": "money"
  },
  {
    "id": "extra_2_clock",
    "e": "🕒",
    "n": "Čas a hodiny",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Ručičkové hodiny",
      "Časový rozdíl"
    ],
    "grades": [
      2
    ],
    "kind": "clock"
  },
  {
    "id": "extra_2_shapes",
    "e": "🔷",
    "n": "Tvary kolem nás",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Poznávání tvarů",
      "Počet stran"
    ],
    "grades": [
      2
    ],
    "kind": "shapes"
  },
  {
    "id": "extra_2_multiply",
    "e": "✖️",
    "n": "Násobilka",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení"
    ],
    "grades": [
      2
    ],
    "kind": "multiply"
  },
  {
    "id": "extra_2_symmetry",
    "e": "🦋",
    "n": "Souměrnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Osy souměrnosti"
    ],
    "grades": [
      2
    ],
    "kind": "symmetry"
  },
  {
    "id": "extra_2_blocks",
    "e": "🧊",
    "n": "Stavby z kostek",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Počet kostek"
    ],
    "grades": [
      2
    ],
    "kind": "blocks"
  },
  {
    "id": "extra_3_add",
    "e": "➕",
    "n": "Sčítání a odčítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Chybějící číslo"
    ],
    "grades": [
      3
    ],
    "kind": "add"
  },
  {
    "id": "extra_3_compare",
    "e": "🔢",
    "n": "Čísla a jejich pořadí",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Porovnávání",
      "Číselná osa"
    ],
    "grades": [
      3
    ],
    "kind": "compare"
  },
  {
    "id": "extra_3_sequence",
    "e": "🧩",
    "n": "Číselné vzory",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň řadu"
    ],
    "grades": [
      3
    ],
    "kind": "sequence"
  },
  {
    "id": "extra_3_money",
    "e": "🪙",
    "n": "Počítáme s penězi",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Nákup",
      "Vrácení peněz"
    ],
    "grades": [
      3
    ],
    "kind": "money"
  },
  {
    "id": "extra_3_clock",
    "e": "🕒",
    "n": "Čas a hodiny",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Ručičkové hodiny",
      "Časový rozdíl"
    ],
    "grades": [
      3
    ],
    "kind": "clock"
  },
  {
    "id": "extra_3_shapes",
    "e": "🔷",
    "n": "Tvary kolem nás",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Poznávání tvarů",
      "Počet stran"
    ],
    "grades": [
      3
    ],
    "kind": "shapes"
  },
  {
    "id": "extra_3_multiply",
    "e": "✖️",
    "n": "Násobilka",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení"
    ],
    "grades": [
      3
    ],
    "kind": "multiply"
  },
  {
    "id": "extra_3_symmetry",
    "e": "🦋",
    "n": "Souměrnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Osy souměrnosti"
    ],
    "grades": [
      3
    ],
    "kind": "symmetry"
  },
  {
    "id": "extra_3_blocks",
    "e": "🧊",
    "n": "Stavby z kostek",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Počet kostek"
    ],
    "grades": [
      3
    ],
    "kind": "blocks"
  },
  {
    "id": "extra_3_order",
    "e": "🧮",
    "n": "Pořadí výpočtů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Závorky",
      "Násobení deseti a stem"
    ],
    "grades": [
      3
    ],
    "kind": "order"
  },
  {
    "id": "extra_3_round",
    "e": "🎯",
    "n": "Zaokrouhlování",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Desítky",
      "Stovky"
    ],
    "grades": [
      3
    ],
    "kind": "round"
  },
  {
    "id": "extra_3_measure",
    "e": "📏",
    "n": "Měření a jednotky",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Délka",
      "Hmotnost",
      "Čas"
    ],
    "grades": [
      3
    ],
    "kind": "measure"
  },
  {
    "id": "extra_3_parts",
    "e": "🍕",
    "n": "Části celku",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Zlomky obrázkem"
    ],
    "grades": [
      3
    ],
    "kind": "parts"
  },
  {
    "id": "extra_3_graph",
    "e": "📊",
    "n": "Čtení grafů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sloupcový graf"
    ],
    "grades": [
      3
    ],
    "kind": "graph"
  },
  {
    "id": "extra_3_word",
    "e": "💬",
    "n": "Matematika v příbězích",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Slovní úlohy"
    ],
    "grades": [
      3
    ],
    "kind": "word"
  },
  {
    "id": "extra_4_add",
    "e": "➕",
    "n": "Sčítání a odčítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Chybějící číslo"
    ],
    "grades": [
      4
    ],
    "kind": "add"
  },
  {
    "id": "extra_4_compare",
    "e": "🔢",
    "n": "Čísla a jejich pořadí",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Porovnávání",
      "Číselná osa"
    ],
    "grades": [
      4
    ],
    "kind": "compare"
  },
  {
    "id": "extra_4_sequence",
    "e": "🧩",
    "n": "Číselné vzory",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň řadu"
    ],
    "grades": [
      4
    ],
    "kind": "sequence"
  },
  {
    "id": "extra_4_money",
    "e": "🪙",
    "n": "Počítáme s penězi",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Nákup",
      "Vrácení peněz"
    ],
    "grades": [
      4
    ],
    "kind": "money"
  },
  {
    "id": "extra_4_clock",
    "e": "🕒",
    "n": "Čas a hodiny",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Ručičkové hodiny",
      "Časový rozdíl"
    ],
    "grades": [
      4
    ],
    "kind": "clock"
  },
  {
    "id": "extra_4_shapes",
    "e": "🔷",
    "n": "Tvary kolem nás",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Poznávání tvarů",
      "Počet stran"
    ],
    "grades": [
      4
    ],
    "kind": "shapes"
  },
  {
    "id": "extra_4_multiply",
    "e": "✖️",
    "n": "Násobilka",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení"
    ],
    "grades": [
      4
    ],
    "kind": "multiply"
  },
  {
    "id": "extra_4_symmetry",
    "e": "🦋",
    "n": "Souměrnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Osy souměrnosti"
    ],
    "grades": [
      4
    ],
    "kind": "symmetry"
  },
  {
    "id": "extra_4_blocks",
    "e": "🧊",
    "n": "Stavby z kostek",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Počet kostek"
    ],
    "grades": [
      4
    ],
    "kind": "blocks"
  },
  {
    "id": "extra_4_order",
    "e": "🧮",
    "n": "Pořadí výpočtů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Závorky",
      "Násobení deseti a stem"
    ],
    "grades": [
      4
    ],
    "kind": "order"
  },
  {
    "id": "extra_4_round",
    "e": "🎯",
    "n": "Zaokrouhlování",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Desítky",
      "Stovky"
    ],
    "grades": [
      4
    ],
    "kind": "round"
  },
  {
    "id": "extra_4_measure",
    "e": "📏",
    "n": "Měření a jednotky",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Délka",
      "Hmotnost",
      "Čas"
    ],
    "grades": [
      4
    ],
    "kind": "measure"
  },
  {
    "id": "extra_4_parts",
    "e": "🍕",
    "n": "Části celku",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Zlomky obrázkem"
    ],
    "grades": [
      4
    ],
    "kind": "parts"
  },
  {
    "id": "extra_4_graph",
    "e": "📊",
    "n": "Čtení grafů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sloupcový graf"
    ],
    "grades": [
      4
    ],
    "kind": "graph"
  },
  {
    "id": "extra_4_word",
    "e": "💬",
    "n": "Matematika v příbězích",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Slovní úlohy"
    ],
    "grades": [
      4
    ],
    "kind": "word"
  },
  {
    "id": "extra_4_area",
    "e": "📐",
    "n": "Obvod a obsah",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Obvod",
      "Obsah"
    ],
    "grades": [
      4
    ],
    "kind": "area"
  },
  {
    "id": "extra_4_written",
    "e": "📝",
    "n": "Písemné počítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení",
      "Sčítání",
      "Odčítání"
    ],
    "grades": [
      4
    ],
    "kind": "written"
  },
  {
    "id": "extra_4_roman",
    "e": "🏛️",
    "n": "Římské číslice",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Převod na číslo"
    ],
    "grades": [
      4
    ],
    "kind": "roman"
  },
  {
    "id": "extra_4_average",
    "e": "📈",
    "n": "Průměr a možnosti",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Průměr",
      "Kombinace"
    ],
    "grades": [
      4
    ],
    "kind": "average"
  },
  {
    "id": "extra_5_add",
    "e": "➕",
    "n": "Sčítání a odčítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sčítání",
      "Odčítání",
      "Chybějící číslo"
    ],
    "grades": [
      5
    ],
    "kind": "add"
  },
  {
    "id": "extra_5_compare",
    "e": "🔢",
    "n": "Čísla a jejich pořadí",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Porovnávání",
      "Číselná osa"
    ],
    "grades": [
      5
    ],
    "kind": "compare"
  },
  {
    "id": "extra_5_sequence",
    "e": "🧩",
    "n": "Číselné vzory",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň řadu"
    ],
    "grades": [
      5
    ],
    "kind": "sequence"
  },
  {
    "id": "extra_5_money",
    "e": "🪙",
    "n": "Počítáme s penězi",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Nákup",
      "Vrácení peněz"
    ],
    "grades": [
      5
    ],
    "kind": "money"
  },
  {
    "id": "extra_5_clock",
    "e": "🕒",
    "n": "Čas a hodiny",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Ručičkové hodiny",
      "Časový rozdíl"
    ],
    "grades": [
      5
    ],
    "kind": "clock"
  },
  {
    "id": "extra_5_shapes",
    "e": "🔷",
    "n": "Tvary kolem nás",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Poznávání tvarů",
      "Počet stran"
    ],
    "grades": [
      5
    ],
    "kind": "shapes"
  },
  {
    "id": "extra_5_multiply",
    "e": "✖️",
    "n": "Násobilka",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení"
    ],
    "grades": [
      5
    ],
    "kind": "multiply"
  },
  {
    "id": "extra_5_symmetry",
    "e": "🦋",
    "n": "Souměrnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Osy souměrnosti"
    ],
    "grades": [
      5
    ],
    "kind": "symmetry"
  },
  {
    "id": "extra_5_blocks",
    "e": "🧊",
    "n": "Stavby z kostek",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Počet kostek"
    ],
    "grades": [
      5
    ],
    "kind": "blocks"
  },
  {
    "id": "extra_5_order",
    "e": "🧮",
    "n": "Pořadí výpočtů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Závorky",
      "Násobení deseti a stem"
    ],
    "grades": [
      5
    ],
    "kind": "order"
  },
  {
    "id": "extra_5_round",
    "e": "🎯",
    "n": "Zaokrouhlování",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Desítky",
      "Stovky"
    ],
    "grades": [
      5
    ],
    "kind": "round"
  },
  {
    "id": "extra_5_measure",
    "e": "📏",
    "n": "Měření a jednotky",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Délka",
      "Hmotnost",
      "Čas"
    ],
    "grades": [
      5
    ],
    "kind": "measure"
  },
  {
    "id": "extra_5_parts",
    "e": "🍕",
    "n": "Části celku",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Zlomky obrázkem"
    ],
    "grades": [
      5
    ],
    "kind": "parts"
  },
  {
    "id": "extra_5_graph",
    "e": "📊",
    "n": "Čtení grafů",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sloupcový graf"
    ],
    "grades": [
      5
    ],
    "kind": "graph"
  },
  {
    "id": "extra_5_word",
    "e": "💬",
    "n": "Matematika v příbězích",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Slovní úlohy"
    ],
    "grades": [
      5
    ],
    "kind": "word"
  },
  {
    "id": "extra_5_area",
    "e": "📐",
    "n": "Obvod a obsah",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Obvod",
      "Obsah"
    ],
    "grades": [
      5
    ],
    "kind": "area"
  },
  {
    "id": "extra_5_written",
    "e": "📝",
    "n": "Písemné počítání",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Násobení",
      "Dělení",
      "Sčítání",
      "Odčítání"
    ],
    "grades": [
      5
    ],
    "kind": "written"
  },
  {
    "id": "extra_5_roman",
    "e": "🏛️",
    "n": "Římské číslice",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Převod na číslo"
    ],
    "grades": [
      5
    ],
    "kind": "roman"
  },
  {
    "id": "extra_5_average",
    "e": "📈",
    "n": "Průměr a možnosti",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Průměr",
      "Kombinace"
    ],
    "grades": [
      5
    ],
    "kind": "average"
  },
  {
    "id": "extra_5_areaunit",
    "e": "📏",
    "n": "Jednotky plochy",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Převody obsahu"
    ],
    "grades": [
      5
    ],
    "kind": "areaunit"
  },
  {
    "id": "extra_6_divisible",
    "e": "🔢",
    "n": "Dělitelnost a prvočísla",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Dělitelnost",
      "Prvočísla",
      "NSD"
    ],
    "grades": [
      6
    ],
    "kind": "divisible"
  },
  {
    "id": "extra_6_angles",
    "e": "📐",
    "n": "Úhly a trojúhelníky",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Doplň úhel"
    ],
    "grades": [
      6
    ],
    "kind": "angles"
  },
  {
    "id": "extra_6_symmetry",
    "e": "🦋",
    "n": "Osová a středová souměrnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Osy souměrnosti",
      "Středová souměrnost"
    ],
    "grades": [
      6
    ],
    "kind": "symmetry"
  },
  {
    "id": "extra_6_blocks",
    "e": "🧊",
    "n": "Krychle a kvádry",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Počet kostek",
      "Objem"
    ],
    "grades": [
      6
    ],
    "kind": "blocks"
  },
  {
    "id": "extra_7_similar",
    "e": "🔷",
    "n": "Shodnost a měřítko",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Shodnost"
    ],
    "grades": [
      7
    ],
    "kind": "similar"
  },
  {
    "id": "extra_7_word",
    "e": "💬",
    "n": "Slovní úlohy",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Slovní úlohy"
    ],
    "grades": [
      7
    ],
    "kind": "word"
  },
  {
    "id": "extra_8_pyth",
    "e": "📐",
    "n": "Pythagorova věta",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Přepona",
      "Odvěsna"
    ],
    "grades": [
      8
    ],
    "kind": "pyth"
  },
  {
    "id": "extra_8_algebra",
    "e": "𝑥",
    "n": "Výrazy s proměnnou",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Dosazování",
      "Slučování členů"
    ],
    "grades": [
      8
    ],
    "kind": "algebra"
  },
  {
    "id": "extra_8_average",
    "e": "📊",
    "n": "Statistika",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Průměr",
      "Medián"
    ],
    "grades": [
      8
    ],
    "kind": "average"
  },
  {
    "id": "extra_8_circle",
    "e": "◯",
    "n": "Kružnice a válec",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Obvod",
      "Obsah",
      "Objem",
      "Tečna"
    ],
    "grades": [
      8
    ],
    "kind": "circle"
  },
  {
    "id": "extra_9_systems",
    "e": "🧩",
    "n": "Soustavy rovnic",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Dosazování",
      "Grafický průsečík"
    ],
    "grades": [
      9
    ],
    "kind": "systems"
  },
  {
    "id": "extra_9_functions",
    "e": "📈",
    "n": "Funkce",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Hodnota funkce",
      "Nulový bod"
    ],
    "grades": [
      9
    ],
    "kind": "functions"
  },
  {
    "id": "extra_9_rational",
    "e": "➗",
    "n": "Lomené výrazy",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Dosazování",
      "Podmínka"
    ],
    "grades": [
      9
    ],
    "kind": "rational"
  },
  {
    "id": "extra_9_similar",
    "e": "🔺",
    "n": "Podobnost",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Měřítko"
    ],
    "grades": [
      9
    ],
    "kind": "similar"
  },
  {
    "id": "extra_9_trig",
    "e": "📐",
    "n": "Goniometrie",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Sinus",
      "Kosinus",
      "Tangens"
    ],
    "grades": [
      9
    ],
    "kind": "trig"
  },
  {
    "id": "extra_9_finance",
    "e": "🪙",
    "n": "Finanční matematika",
    "d": "Objevuj a procvičuj krok za krokem",
    "subs": [
      "Jednoduchý úrok"
    ],
    "grades": [
      9
    ],
    "kind": "finance"
  }
];

const skillMarks = {
  "Všechny druhy": "⊞",
  "Rozšiřování": "×n",
  "Zkracování": "÷n",
  "Porovnávání": "≶",
  "Převod na smíšené číslo": "2 ½",
  "Převod na nepravý zlomek": "⁵⁄₂",
  "Sčítání": "+",
  "Odčítání": "−",
  "Násobení": "×",
  "Dělení": "÷",
  "Část z celku": "¼",
  "Doplňování": "?",
  "Zaokrouhlování": "≈",
  "Procentová část": "%",
  "Základ": "100%",
  "Počet procent": "%",
  "Slevy a navýšení": "±%",
  "Jednoduché": "x =",
  "Se závorkami": "( )",
  "S neznámou na obou stranách": "x = x",
  "Obdélník a čtverec": "▭",
  "Trojúhelník": "△",
  "Kruh": "◯",
  "Objem": "cm³",
  "Mocniny": "x²",
  "Odmocniny": "√",
  "Pravidla mocnin": "aⁿ",
  "Základní poměr": "a:b",
  "Krácení poměru": "2:1",
  "Měřítko mapy": "1:n",
  "Délka": "cm",
  "Obsah": "cm²",
  "Hmotnost": "kg",
  "Chybějící číslo": "?",
  "Číselná osa": "−|+",
  "Doplň řadu": "⋯",
  "Nákup": "Kč",
  "Vrácení peněz": "−Kč",
  "Ručičkové hodiny": "◷",
  "Časový rozdíl": "Δt",
  "Poznávání tvarů": "◇",
  "Počet stran": "⬡",
  "Osy souměrnosti": "◐",
  "Počet kostek": "▦",
  "Závorky": "( )",
  "Násobení deseti a stem": "×10",
  "Desítky": "10",
  "Stovky": "100",
  "Čas": "t",
  "Zlomky obrázkem": "½",
  "Sloupcový graf": "▥",
  "Slovní úlohy": "?",
  "Obvod": "O",
  "Převod na číslo": "IV",
  "Průměr": "x̄",
  "Kombinace": "n!",
  "Převody obsahu": "m²",
  "Dělitelnost": "÷",
  "Prvočísla": "ℙ",
  "NSD": "NSD",
  "Doplň úhel": "∠",
  "Středová souměrnost": "⊙",
  "Shodnost": "≅",
  "Přepona": "c²",
  "Odvěsna": "a²",
  "Dosazování": "x",
  "Slučování členů": "2x",
  "Medián": "M",
  "Tečna": "⊥",
  "Grafický průsečík": "(x,y)",
  "Hodnota funkce": "f(x)",
  "Nulový bod": "f=0",
  "Podmínka": "≠0",
  "Měřítko": "1:n",
  "Sinus": "sin",
  "Kosinus": "cos",
  "Tangens": "tan",
  "Jednoduchý úrok": "%"
};

const descriptions = {
  "Všechny druhy": "Mix různých typů příkladů pro procvičení celé oblasti.",
  "Rozšiřování": "Vynásob čitatele i jmenovatele stejným číslem.",
  "Zkracování": "Zjednoduš zlomek na základní tvar.",
  "Porovnávání": "Rozhodni, který zlomek je větší nebo zda jsou stejné.",
  "Sčítání": "Sečti zlomky a výsledek zkrať.",
  "Odčítání": "Odečti zlomky a výsledek zkrať.",
  "Násobení": "Vynásob čitatele a jmenovatele.",
  "Dělení": "Převrať druhý zlomek a násob.",
  "Část z celku": "Vypočítej, jakou část čísla zlomek představuje.",
  "Procentová část": "Vypočítej část celku podle procent.",
  "Základ": "Najdi celek, ze kterého znáš procentovou část.",
  "Počet procent": "Zjisti, kolik procent tvoří jedna hodnota z druhé."
};

const feedbackPhrases = {
  "retry": [
    "Zkus to znovu.",
    "Zkus to ještě jednou.",
    "Zkontroluj výpočet.",
    "Přepočítej výsledek."
  ],
  "correct": [
    "Správně!",
    "Výborně!",
    "Přesně tak!",
    "Perfektní!",
    "Skvělá práce!",
    "Výsledek sedí!"
  ]
};

const lessonData = [
  {
    "title": "Co je zlomek?",
    "simple": "Zlomek říká, na kolik stejných dílů jsme celek rozdělili a kolik dílů máme.",
    "steps": [
      "Číslo dole říká, na kolik dílů je celek rozdělený.",
      "Číslo nahoře říká, kolik dílů počítáme."
    ],
    "example": "3/4 = tři díly ze čtyř",
    "tip": "Představ si pizzu rozdělenou na 4 stejné kousky. Tři kousky jsou 3/4 pizzy."
  },
  {
    "title": "Zkracování zlomků",
    "simple": "Zlomek zkrátíš tak, že obě čísla vydělíš stejným číslem.",
    "steps": [
      "Najdi číslo, kterým lze dělit horní i dolní číslo.",
      "Vyděl obě čísla.",
      "Pokračuj, dokud už to nejde."
    ],
    "example": "12/18 → obě čísla vydělíme 6 → 2/3",
    "tip": "Hodnota zlomku se nezmění. Jen ho zapíšeme jednodušeji."
  },
  {
    "title": "Rozšiřování zlomků",
    "simple": "Rozšiřování je opak zkracování. Obě čísla násobíš stejným číslem.",
    "steps": [
      "Vyber číslo, kterým chceš rozšířit.",
      "Vynásob jím horní číslo.",
      "Stejným číslem vynásob i dolní číslo."
    ],
    "example": "2/3 → krát 4 → 8/12",
    "tip": "Nikdy nenásob jen jednu část zlomku. Vždy obě."
  },
  {
    "title": "Porovnávání zlomků",
    "simple": "Chceš zjistit, který zlomek je větší.",
    "steps": [
      "Když mají zlomky stejný dolní počet, porovnej horní čísla.",
      "Když ho stejný nemají, převeď je na společného jmenovatele."
    ],
    "example": "2/3 = 4/6, takže 2/3 > 3/6",
    "tip": "Při stejném jmenovateli je větší ten zlomek, který má větší čitatel."
  },
  {
    "title": "Sčítání a odčítání",
    "simple": "Nejdřív musí mít zlomky stejný jmenovatel (číslo dole).",
    "steps": [
      "Najdi společného jmenovatele.",
      "Převeď oba zlomky na tento jmenovatel.",
      "Sečti nebo odečti horní čísla.",
      "Výsledek případně zkrať."
    ],
    "example": "1/4 + 2/4 = 3/4",
    "tip": "Když už je dolní číslo stejné, spodní čísla nesčítáš."
  },
  {
    "title": "Násobení zlomků",
    "simple": "Tady je to jednodušší: násobíš horní s horním a dolní s dolním.",
    "steps": [
      "Vynásob čitatele mezi sebou.",
      "Vynásob jmenovatele mezi sebou.",
      "Výsledek zkrať, pokud to jde."
    ],
    "example": "2/3 × 3/5 = 6/15 = 2/5",
    "tip": "U násobení nepotřebuješ společného jmenovatele."
  },
  {
    "title": "Dělení zlomků",
    "simple": "Při dělení druhý zlomek otočíš a potom násobíš.",
    "steps": [
      "První zlomek nech tak, jak je.",
      "Druhý zlomek převrať (horní a dolní číslo vyměň).",
      "Zlomky vynásob."
    ],
    "example": "2/3 ÷ 4/5 → 2/3 × 5/4 = 10/12 = 5/6",
    "tip": "Otočíš jen druhý zlomek, ne oba."
  },
  {
    "title": "Smíšené číslo",
    "simple": "Smíšené číslo má celou část a k ní ještě zlomek.",
    "steps": [
      "Vyděl horní číslo dolním.",
      "Výsledek dělení je celá část.",
      "Zbytek napiš nahoru do zlomku."
    ],
    "example": "7/3 = 2 a zbytek 1, tedy 2 1/3",
    "tip": "Zbytek musí být menší než jmenovatel."
  },
  {
    "title": "Procenta",
    "simple": "Procento znamená jednu setinu. 100 % je celý celek.",
    "steps": [
      "10 % znamená 10 ze 100.",
      "50 % je polovina.",
      "25 % je čtvrtina."
    ],
    "example": "25 % z 80 = 80 ÷ 4 = 20",
    "tip": "U jednoduchých procent si pomoz polovinou, čtvrtinou nebo desetinou."
  }
];

const gradeLessonInfo = {
  "add": [
    "Sčítání a odčítání",
    "Sčítáním přidáváš, odčítáním ubíráš.",
    "Začni prvním číslem.|Přidej nebo uber druhé číslo.",
    "8 + 4 = 12; 12 − 4 = 8",
    "Odčítání ověř sčítáním."
  ],
  "compare": [
    "Porovnávání čísel",
    "Větší číslo leží na ose více vpravo.",
    "Porovnej čísla.|Použij znak <, > nebo =.",
    "7 > 3",
    "Otevřená strana znaku míří k většímu číslu."
  ],
  "sequence": [
    "Číselné řady",
    "Řada se řídí pravidlem.",
    "Zjisti rozdíl sousedních čísel.|Použij stejné pravidlo.",
    "2, 4, 6, 8, 10",
    "Zkontroluj všechny kroky."
  ],
  "money": [
    "Peníze",
    "Ceny sčítáme a útratu odčítáme.",
    "Sečti ceny.|Odečti útratu od částky, kterou máš.",
    "20 − 12 = 8 Kč",
    "Nezapomeň na koruny."
  ],
  "clock": [
    "Hodiny",
    "Krátká ručička ukazuje hodiny, dlouhá minuty.",
    "Přečti hodinu.|Přečti minuty.",
    "3:30 = půl čtvrté",
    "Hodina má 60 minut."
  ],
  "shapes": [
    "Geometrické tvary",
    "Tvary poznáš podle stran a vrcholů.",
    "Spočítej strany.|Porovnej jejich délky.",
    "Trojúhelník má 3 strany.",
    "Kruh nemá vrcholy."
  ],
  "multiply": [
    "Násobilka",
    "Násobení je opakované sčítání.",
    "Urči počet skupin.|Vynásob počtem v jedné skupině.",
    "4 × 3 = 12; 12 ÷ 3 = 4",
    "Dělení ověř násobením."
  ],
  "symmetry": [
    "Souměrnost",
    "Souměrné body odpovídají podle osy nebo středu.",
    "Najdi osu nebo střed.|Zachovej vzdálenost odpovídajících bodů.",
    "Čtverec má 4 osy souměrnosti.",
    "Při osové souměrnosti si představ zrcadlo."
  ],
  "blocks": [
    "Kostky a vrstvy",
    "Počet kostek zjistíš podle vrstev.",
    "Spočítej kostky v jedné vrstvě.|Vynásob počtem vrstev.",
    "6 × 3 = 18 kostek",
    "Nezapomeň na skryté kostky."
  ],
  "order": [
    "Pořadí výpočtů",
    "Závorky mají přednost.",
    "Vypočítej závorky.|Potom násob a děl, nakonec sčítej a odčítej.",
    "(3 + 2) × 4 = 20",
    "Bez závorek má násobení přednost."
  ],
  "round": [
    "Zaokrouhlování",
    "Číslo nahradíš nejbližším násobkem daného řádu.",
    "Podívej se na číslici vpravo od řádu.|Při 5 až 9 zaokrouhli nahoru.",
    "47 ≈ 50 (na desítky)",
    "Při 0 až 4 zaokrouhli dolů."
  ],
  "measure": [
    "Jednotky",
    "Jednu veličinu lze vyjádřit různými jednotkami.",
    "Zjisti převodní vztah.|Vynásob nebo vyděl.",
    "3 m = 300 cm",
    "1 kg = 1000 g; 1 h = 60 min."
  ],
  "parts": [
    "Části celku",
    "Zlomek vyjadřuje část rozděleného celku.",
    "Spočítej všechny stejné díly.|Spočítej vybrané díly.",
    "1/4 je jeden díl ze čtyř.",
    "Díly musí být stejně velké."
  ],
  "graph": [
    "Čtení grafů",
    "Výška sloupce ukazuje hodnotu.",
    "Přečti stupnici.|Porovnej hodnoty sloupců.",
    "A = 9, B = 4; rozdíl = 5",
    "Sleduj jednotky na ose."
  ],
  "word": [
    "Slovní úlohy",
    "Převeď příběh na výpočet.",
    "Najdi důležité údaje.|Vyber operaci a napiš odpověď.",
    "3 krabice po 4 = 12 kusů",
    "Ověř, že odpovídáš na otázku."
  ],
  "area": [
    "Obvod a obsah",
    "Obvod měří okraj, obsah plochu.",
    "Sečti délky stran pro obvod.|U obdélníku vynásob délku šířkou pro obsah.",
    "4 × 3 = 12 cm²; obvod 14 cm",
    "Obsah má čtvereční jednotky."
  ],
  "written": [
    "Písemné počítání",
    "Číslice zapisuj podle řádů.",
    "Zarovnej jednotky pod jednotky.|Při sčítání postupuj zprava a přenášej desítky.",
    "128 + 247 = 375",
    "Výsledek ověř odhadem."
  ],
  "roman": [
    "Římské číslice",
    "Čísla se zapisují pomocí písmen.",
    "I = 1, V = 5, X = 10, L = 50, C = 100.|Menší číslice před větší se odečítá.",
    "XIV = 14",
    "IX = 9, XI = 11."
  ],
  "average": [
    "Průměr a medián",
    "Průměr popisuje typickou hodnotu souboru.",
    "Sečti hodnoty.|Vyděl jejich počtem.",
    "(4 + 6 + 8) ÷ 3 = 6",
    "Medián je prostřední hodnota seřazených dat (nebo průměr dvou prostředních)."
  ],
  "areaunit": [
    "Jednotky plochy",
    "Plošné jednotky převádíme po druhých mocninách.",
    "Zjisti převod délky.|Převodní číslo umocni na druhou.",
    "2 m² = 200 dm²",
    "1 dm² = 100 cm²."
  ],
  "divisible": [
    "Dělitelnost",
    "Dělitel dělí číslo beze zbytku.",
    "Vyzkoušej dělení.|Prvočíslo má právě dva kladné dělitele.",
    "NSD(12, 18) = 6",
    "Sudá čísla jsou dělitelná dvěma."
  ],
  "angles": [
    "Úhly trojúhelníku",
    "Součet vnitřních úhlů je 180°.",
    "Sečti známé úhly.|Odečti součet od 180°.",
    "180° − 60° − 40° = 80°",
    "Pravý úhel má 90°."
  ],
  "similar": [
    "Shodnost a podobnost",
    "Shodné útvary mají stejný tvar i velikost, podobné stejný tvar.",
    "Najdi odpovídající strany.|U podobnosti použij stejný poměr délek.",
    "3 cm × 2 = 6 cm",
    "U shodnosti je poměr 1:1."
  ],
  "pyth": [
    "Pythagorova věta",
    "V pravoúhlém trojúhelníku platí a² + b² = c².",
    "Umocni odvěsny.|Sečti a odmocni.",
    "√(9 + 16) = 5",
    "c je přepona."
  ],
  "algebra": [
    "Výrazy s proměnnou",
    "Písmeno zastupuje číslo.",
    "Dosaď hodnotu za proměnnou.|Dodrž pořadí operací.",
    "2x + 3 pro x = 4 je 11",
    "2x + 3x = 5x."
  ],
  "circle": [
    "Kruh a válec",
    "Poloměr určuje velikost kruhu.",
    "Obvod vypočítej 2πr.|Obsah vypočítej πr², objem válce πr²v.",
    "r = 3: S = 9π cm²",
    "Tečna je kolmá na poloměr v bodě dotyku."
  ],
  "systems": [
    "Soustavy rovnic",
    "Hledáš hodnoty splňující obě rovnice.",
    "Sečti vhodně upravené rovnice.|Dosaď nalezenou hodnotu zpět.",
    "x + y = 8, x − y = 2 → x = 5, y = 3",
    "Ověř obě rovnice."
  ],
  "functions": [
    "Funkce",
    "Funkce přiřazuje každému vstupu právě jeden výstup.",
    "Dosaď x do předpisu.|Vypočítej y.",
    "y = 2x + 1; x = 3 → y = 7",
    "Nulový bod má y = 0."
  ],
  "rational": [
    "Lomené výrazy",
    "Výraz ve jmenovateli nesmí být nula.",
    "Urči zakázané hodnoty.|Dosaď povolenou hodnotu.",
    "6/x pro x = 2 je 3",
    "x = 0 zde není dovoleno."
  ],
  "trig": [
    "Goniometrie",
    "Poměry stran pravoúhlého trojúhelníku závisejí na úhlu.",
    "Urči protilehlou a přilehlou odvěsnu.|Vyber sinus, kosinus nebo tangens.",
    "sin α = 3/5 = 0,6",
    "Tangens = protilehlá / přilehlá."
  ],
  "finance": [
    "Jednoduchý úrok",
    "Úrok je částka vypočtená z jistiny.",
    "Převeď procenta na desetinné číslo.|Vynásob jistinou a dobou v letech.",
    "1000 × 0,05 × 1 = 50 Kč",
    "U jednoduchého úroku se úroky nepřičítají k jistině."
  ],
  "integers": [
    "Celá čísla",
    "Čísla na ose mohou být kladná, nulová i záporná.",
    "Při sčítání kladného čísla postupuj doprava.|Při odčítání kladného čísla postupuj doleva.",
    "8 − 3 = 5",
    "Nula není kladná ani záporná."
  ],
  "equations": [
    "Rovnice",
    "Obě strany rovnice musí mít stejnou hodnotu.",
    "Proveď stejnou úpravu na obou stranách.|Osamostatni neznámou.",
    "2x + 4 = 12 → x = 4",
    "Výsledek dosaď zpět."
  ],
  "geometry": [
    "Geometrie",
    "Obvod, obsah a objem měří různé vlastnosti útvarů.",
    "Vyber vzorec podle útvaru.|Dosaď délky ve stejných jednotkách.",
    "Obdélník 5 × 4 cm: S = 20 cm²",
    "Objem má krychlové jednotky."
  ],
  "powers": [
    "Mocniny a odmocniny",
    "Mocnina znamená opakované násobení.",
    "Vynásob základ tolikrát, kolik určuje exponent.|Odmocnina hledá nezáporný základ druhé mocniny.",
    "5² = 25; √25 = 5",
    "5² není 5 × 2."
  ],
  "ratio": [
    "Poměr",
    "Poměr porovnává dvě hodnoty.",
    "Zapiš hodnoty ve stejných jednotkách.|Vyděl obě stejným číslem.",
    "12:8 = 3:2",
    "Měřítko 1:100 znamená 1 cm ku 100 cm."
  ],
  "units": [
    "Převody jednotek",
    "Převod mění zápis, nikoli skutečnou velikost.",
    "Zjisti převodní vztah.|Násob při převodu na menší jednotku.",
    "2 m = 200 cm; 2 m² = 200 dm²",
    "U objemu je 1 dm³ = 1000 cm³."
  ],
  "decimals": [
    "Desetinná čísla",
    "Desetinná čárka odděluje celé části a desetiny.",
    "Zarovnej desetinné čárky.|Sečti číslice podle řádů.",
    "2,5 + 1,25 = 3,75",
    "Nuly na konci desetinné části hodnotu nemění."
  ]
};

const sketches = {
  "shapes": [
    [
      "Spoj tři body do trojúhelníku.",
      "<path d=\"M18 111L56 40L94 111Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.17\"/><circle cx=\"18\" cy=\"111\" r=\"3\" fill=\"#ffda91\"/><circle cx=\"56\" cy=\"40\" r=\"3\" fill=\"#ffda91\"/><circle cx=\"94\" cy=\"111\" r=\"3\" fill=\"#ffda91\"/><text x=\"56\" y=\"140\" fill=\"white\">3 strany</text>"
    ],
    [
      "Čtverec má čtyři stejně dlouhé strany.",
      "<path d=\"M124 39h72v72h-72Z\" stroke=\"var(--a)\" fill=\"var(--a)\" fill-opacity=\"0.17\"/><text x=\"160\" y=\"140\" fill=\"white\">4 strany</text>"
    ],
    [
      "Kruh nemá žádné vrcholy.",
      "<circle cx=\"264\" cy=\"75\" r=\"36\" stroke=\"#ffda91\" fill=\"#ffda9120\"/><text x=\"264\" y=\"140\" fill=\"white\">0 vrcholů</text>"
    ]
  ],
  "symmetry": [
    [
      "Narýsuj čtverec.",
      "<path d=\"M100 21h120v120H100Z\" stroke=\"var(--a)\" fill=\"var(--a)\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Spoj středy protějších stran.",
      "<path d=\"M160 8V154M87 81H233\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Přidej obě úhlopříčky. Celkem máš čtyři osy.",
      "<path d=\"M93 14L227 148M93 148L227 14\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/><circle cx=\"160\" cy=\"81\" r=\"3\" fill=\"#ffda91\"/>"
    ]
  ],
  "blocks": [
    [
      "1. vrstva · 6 kostek celkem",
      "<g transform=\"matrix(1 0 .45 -.55 74 144)\"><path d=\"M0 0h138v74H0Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><path d=\"M0 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M46 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M138 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 0h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 37h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 74h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/></g><text x=\"270\" y=\"131\" fill=\"#ffda91\">6</text>"
    ],
    [
      "2. vrstva · 12 kostek celkem",
      "<g transform=\"matrix(1 0 .45 -.55 74 95)\"><path d=\"M0 0h138v74H0Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><path d=\"M0 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M46 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M138 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 0h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 37h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 74h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/></g><text x=\"270\" y=\"82\" fill=\"#ffda91\">+ 6</text>"
    ],
    [
      "3. vrstva · 18 kostek celkem",
      "<g transform=\"matrix(1 0 .45 -.55 74 46)\"><path d=\"M0 0h138v74H0Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><path d=\"M0 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M46 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M138 0v74\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 0h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 37h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M0 74h138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/></g><text x=\"270\" y=\"33\" fill=\"#ffda91\">+ 6</text>"
    ]
  ],
  "area": [
    [
      "Narýsuj základnu dlouhou 4 cm.",
      "<path d=\"M104 122h112\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"160\" y=\"140\" fill=\"white\">4 cm</text>"
    ],
    [
      "Na obou koncích vztyč kolmice délky 3 cm.",
      "<path d=\"M104 38v84M216 38v84\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"78\" y=\"83\" fill=\"var(--a)\">3 cm</text>"
    ],
    [
      "Spoj horní konce. Obvod je 14 cm.",
      "<path d=\"M104 38h112\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Každé políčko má obsah 1 cm². Celkem je to 12 cm².",
      "<path d=\"M104 38v84\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M132 38v84\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M160 38v84\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M188 38v84\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M216 38v84\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M104 38h112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M104 66h112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M104 94h112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M104 122h112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M104 38h112v84h-112Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.17\"/>"
    ]
  ],
  "geometry": [
    [
      "Narýsuj základnu dlouhou 5 cm.",
      "<path d=\"M90 136h140\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"160\" y=\"154\" fill=\"white\">5 cm</text>"
    ],
    [
      "Na obou koncích vztyč kolmice délky 4 cm.",
      "<path d=\"M90 24v112M230 24v112\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"64\" y=\"83\" fill=\"var(--a)\">4 cm</text>"
    ],
    [
      "Spoj horní konce. Obvod je 18 cm.",
      "<path d=\"M90 24h140\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Každé políčko má obsah 1 cm². Celkem je to 20 cm².",
      "<path d=\"M90 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M118 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M146 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M174 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M202 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M230 24v112\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 24h140\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 52h140\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 80h140\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 108h140\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 136h140\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M90 24h140v112h-140Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.17\"/>"
    ]
  ],
  "units": [
    [
      "1 m² = 100 dm²",
      "<path d=\"M42 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M53 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M64 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M75 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M86 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M97 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M108 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M119 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M130 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M141 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M152 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 20h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 31h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 42h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 53h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 64h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 75h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 86h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 97h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 108h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 119h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 130h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"97\" y=\"150\" fill=\"var(--b)\">100 dm²</text>"
    ],
    [
      "2 m² = 200 dm²",
      "<path d=\"M166 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M177 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M188 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M199 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M210 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M221 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M243 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M254 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M265 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M276 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 20h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 31h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 42h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 53h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 64h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 75h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 86h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 97h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 108h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 119h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 130h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"221\" y=\"150\" fill=\"var(--b)\">100 dm²</text>"
    ]
  ],
  "areaunit": [
    [
      "1 m² = 100 dm²",
      "<path d=\"M42 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M53 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M64 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M75 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M86 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M97 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M108 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M119 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M130 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M141 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M152 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 20h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 31h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 42h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 53h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 64h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 75h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 86h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 97h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 108h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 119h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M42 130h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"97\" y=\"150\" fill=\"var(--b)\">100 dm²</text>"
    ],
    [
      "2 m² = 200 dm²",
      "<path d=\"M166 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M177 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M188 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M199 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M210 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M221 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M243 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M254 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M265 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M276 20v110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 20h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 31h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 42h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 53h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 64h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 75h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 86h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 97h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 108h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 119h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M166 130h110\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"221\" y=\"150\" fill=\"var(--b)\">100 dm²</text>"
    ]
  ],
  "angles": [
    [
      "Začni úsečkou AB.",
      "<path d=\"M60 140H260\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"47\" y=\"146\" fill=\"white\">A</text><text x=\"273\" y=\"146\" fill=\"white\">B</text>"
    ],
    [
      "V bodě A narýsuj úhel 60°.",
      "<path d=\"M60 140L125.27 26.95M88 140A28 28 0 0 0 74 115.75\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"104\" y=\"120\" fill=\"var(--a)\">60°</text>"
    ],
    [
      "V bodě B narýsuj úhel 40°. Průsečík označ C.",
      "<path d=\"M260 140L125.27 26.95M228 140A32 32 0 0 1 235.49 119.43\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"202\" y=\"126\" fill=\"var(--b)\">40°</text><text x=\"125\" y=\"17\" fill=\"white\">C</text>"
    ],
    [
      "Od 180° odečti 60° a 40°. Zbývá 80°.",
      "<path d=\"M112.27 49.47A26 26 0 0 0 145.19 43.66\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"135\" y=\"72\" fill=\"#ffda91\">80°</text>"
    ]
  ],
  "similar": [
    [
      "Kratší základna měří 3 cm.",
      "<path d=\"M35 126h75l-75 -50Z\" stroke=\"var(--a)\" fill=\"var(--a)\" fill-opacity=\"0.17\"/><text x=\"72\" y=\"147\" fill=\"white\">3 cm</text>"
    ],
    [
      "Zdvojnásob délky všech stran. Úhly se nezmění.",
      "<path d=\"M140 126h150l-150 -100Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.17\"/><text x=\"215\" y=\"147\" fill=\"white\">6 cm</text>"
    ]
  ],
  "pyth": [
    [
      "Narýsuj dvě kolmé odvěsny o délkách 3 a 4.",
      "<path d=\"M88 26V134H232M88 121h13v13\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"70\" y=\"84\" fill=\"var(--b)\">3</text><text x=\"160\" y=\"152\" fill=\"var(--b)\">4</text>"
    ],
    [
      "Spoj konce odvěsen. Přepona leží proti pravému úhlu.",
      "<path d=\"M88 26L232 134\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "3² + 4² = 25. Přepona měří √25 = 5.",
      "<text x=\"174\" y=\"74\" fill=\"#ffda91\">5</text>"
    ]
  ],
  "trig": [
    [
      "Narýsuj dvě kolmé odvěsny o délkách 3 a 4.",
      "<path d=\"M88 26V134H232M88 121h13v13\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"70\" y=\"84\" fill=\"var(--b)\">3</text><text x=\"160\" y=\"152\" fill=\"var(--b)\">4</text>"
    ],
    [
      "Spoj konce odvěsen. Přepona leží proti pravému úhlu.",
      "<path d=\"M88 26L232 134\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Proti úhlu α leží odvěsna 3. Sinus je 3/5.",
      "<text x=\"174\" y=\"74\" fill=\"#ffda91\">5</text><path d=\"M198 134A34 34 0 0 1 204.8 113.6\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"179\" y=\"122\" fill=\"var(--a)\">α</text>"
    ]
  ],
  "circle": [
    [
      "Označ střed S a nastav kružítko na 3 cm.",
      "<circle cx=\"84\" cy=\"80\" r=\"3\" fill=\"#ffda91\"/><text x=\"75\" y=\"98\" fill=\"white\">S</text><path d=\"M84 80h56\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"112\" y=\"70\" fill=\"white\">3 cm</text>"
    ],
    [
      "Opiš kružnici. Kruh uvnitř má obsah 9π cm².",
      "<path d=\"M140 80a56 56 0 1 1 -112 0a56 56 0 1 1 112 0\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Válec má dvě stejné kruhové podstavy. Objem je obsah podstavy krát výška v.",
      "<path d=\"M184 39a52 16 0 1 0 104 0a52 16 0 1 0 -104 0M184 39v82a52 16 0 0 0 104 0V39\" stroke=\"var(--a)\" fill=\"var(--a)\" fill-opacity=\"0.17\"/><path d=\"M236 39V121\" stroke=\"#ffda91\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"248\" y=\"89\" fill=\"#ffda91\">v</text>"
    ]
  ],
  "parts": [
    [
      "Rozděl celek na 4 stejné díly.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 1/4.",
      "<path d=\"M22 40h52.5v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">1/4</text>"
    ]
  ],
  "f0": [
    [
      "Rozděl celek na 4 stejné díly.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 3/4.",
      "<path d=\"M22 40h157.5v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">3/4</text>"
    ]
  ],
  "f1": [
    [
      "Počet stejných dílů je 18.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M33.666666666666664 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M45.33333333333333 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M57.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M68.66666666666666 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80.33333333333333 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M103.66666666666666 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M115.33333333333333 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M138.66666666666666 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M150.33333333333331 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M173.66666666666666 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M185.33333333333331 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M197.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M208.66666666666666 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M220.33333333333331 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 12/18.",
      "<path d=\"M22 40h140.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">12/18</text>"
    ],
    [
      "Rozděl celek na 3 stejné díly.",
      "<path d=\"M22.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 98h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 128h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 2/3.",
      "<path d=\"M22 98h140.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"118\" fill=\"var(--b)\">2/3</text>"
    ]
  ],
  "f2": [
    [
      "Rozděl celek na 3 stejné díly.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 2/3.",
      "<path d=\"M22 40h140.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">2/3</text>"
    ],
    [
      "Počet stejných dílů je 12.",
      "<path d=\"M22.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M39.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M57.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M109.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M144.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M197.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M214.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 98h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 128h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 8/12.",
      "<path d=\"M22 98h140.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"118\" fill=\"var(--b)\">8/12</text>"
    ]
  ],
  "f3": [
    [
      "Počet stejných dílů je 6.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M57.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M197.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 4/6.",
      "<path d=\"M22 40h140.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">4/6</text>"
    ],
    [
      "Počet stejných dílů je 6.",
      "<path d=\"M22.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M57.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M92.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M162.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M197.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 98h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 128h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 3/6.",
      "<path d=\"M22 98h105.0v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"118\" fill=\"var(--b)\">3/6</text>"
    ]
  ],
  "f4": [
    [
      "Rozděl celek na 4 stejné díly.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Vybarvená část je 1/4.",
      "<path d=\"M22 40h52.5v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">1/4</text>"
    ],
    [
      "Rozděl celek na 4 stejné díly.",
      "<path d=\"M22.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 98v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 98h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 128h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Přidej dvě čtvrtiny k první.",
      "<path d=\"M22 98h157.5v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"118\" fill=\"var(--b)\">3/4</text>"
    ]
  ],
  "f8": [
    [
      "Rozděl celek na 4 stejné díly.",
      "<path d=\"M22.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M74.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M127.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M179.5 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232.0 40v30\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 40h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M22 70h210.0\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "25 % je čtvrtina celku.",
      "<path d=\"M22 40h52.5v30H22Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.4\"/><text x=\"270\" y=\"60\" fill=\"var(--b)\">25 %</text>"
    ]
  ],
  "graph": [
    [
      "Sloupec A sahá k hodnotě 9.",
      "<path d=\"M55 14V133H278\" stroke=\"#fff\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M96 133v-108h42v108Z\" stroke=\"var(--a)\" fill=\"var(--a)\" fill-opacity=\"0.5\"/><text x=\"117\" y=\"151\" fill=\"white\">A</text><text x=\"40\" y=\"30\" fill=\"white\">9</text>"
    ],
    [
      "Sloupec B má hodnotu 4. Rozdíl je 5.",
      "<path d=\"M190 133v-48h42v48Z\" stroke=\"var(--b)\" fill=\"var(--b)\" fill-opacity=\"0.5\"/><text x=\"211\" y=\"151\" fill=\"white\">B</text><text x=\"40\" y=\"90\" fill=\"white\">4</text><path d=\"M55 85H232M55 25H138\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ]
  ],
  "functions": [
    [
      "Na vodorovné ose čti x, na svislé y.",
      "<path d=\"M80 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M99 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M118 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M137 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M156 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M175 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M194 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M213 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 16h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 32h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 48h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 64h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 80h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 96h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 112h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 128h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 144h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 10V144H245\" stroke=\"#fff\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"69\" y=\"16\" fill=\"white\">y</text><text x=\"255\" y=\"149\" fill=\"white\">x</text><text x=\"68\" y=\"151\" fill=\"white\">0</text>"
    ],
    [
      "Přímka y = 2x + 1 začíná na ose y v bodě (0, 1).",
      "<path d=\"M80 128L146.5 16\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Pro x = 3 vychází y = 7.",
      "<path d=\"M80 32H137V144\" stroke=\"#ffffff70\" fill=\"none\" fill-opacity=\"0.17\"/><circle cx=\"137\" cy=\"32\" r=\"3\" fill=\"#ffda91\"/><text x=\"137\" y=\"159\" fill=\"white\">3</text><text x=\"66\" y=\"37\" fill=\"white\">7</text>"
    ]
  ],
  "systems": [
    [
      "Na vodorovné ose čti x, na svislé y.",
      "<path d=\"M80 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M99 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M118 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M137 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M156 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M175 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M194 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M213 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M232 16v128\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 16h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 32h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 48h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 64h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 80h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 96h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 112h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 128h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 144h152\" stroke=\"#ffffff60\" fill=\"none\" fill-opacity=\"0.17\"/><path d=\"M80 10V144H245\" stroke=\"#fff\" fill=\"none\" fill-opacity=\"0.17\"/><text x=\"69\" y=\"16\" fill=\"white\">y</text><text x=\"255\" y=\"149\" fill=\"white\">x</text><text x=\"68\" y=\"151\" fill=\"white\">0</text>"
    ],
    [
      "První rovnici přepiš na y = 8 − x.",
      "<path d=\"M80 16L232 144\" stroke=\"var(--a)\" fill=\"none\" fill-opacity=\"0.17\"/>"
    ],
    [
      "Přidej y = x − 2. Průsečík je (5, 3).",
      "<path d=\"M118 144L232 48\" stroke=\"var(--b)\" fill=\"none\" fill-opacity=\"0.17\"/><circle cx=\"175\" cy=\"96\" r=\"3\" fill=\"#ffda91\"/><text x=\"175\" y=\"78\" fill=\"#ffda91\">(5, 3)</text>"
    ]
  ]
};

const geometryTools = {
  "point": [
    "• Bod",
    "Klikni na místo bodu."
  ],
  "segment": [
    "↔ Úsečka",
    "Klikni na oba koncové body."
  ],
  "line": [
    "⟷ Přímka",
    "Zvol dva body přímky."
  ],
  "ray": [
    "→ Polopřímka",
    "Zvol počátek a směr."
  ],
  "circle": [
    "◯ Kružítko",
    "Zvol střed a potom poloměr."
  ],
  "ruler": [
    "▱ Pravítko",
    "Zvol začátek a konec; pravítko ukáže délku a narýsuje úsečku."
  ],
  "angle": [
    "∠ Úhloměr",
    "Klikni na první rameno, vrchol a druhé rameno."
  ],
  "pencil": [
    "✎ Tužka",
    "Táhni po papíře."
  ],
  "erase": [
    "⌫ Guma",
    "Klikni na narýsovaný objekt."
  ]
};

const geometryTasks = {
  "1": [
    [
      "Dva body",
      "Vyznač dva různé body.",
      "Použij nástroj Bod.",
      "points",
      2
    ],
    [
      "Úsečka",
      "Narýsuj úsečku dlouhou 3 cm.",
      "Použij pravítko.",
      "segment",
      3
    ],
    [
      "Kružnice",
      "Narýsuj kružnici s poloměrem 2 cm.",
      "Zvol střed a vzdálenost 2 cm.",
      "circle",
      2
    ]
  ],
  "2": [
    [
      "Délka",
      "Narýsuj úsečku 5 cm.",
      "Počítej velké čtverce.",
      "segment",
      5
    ],
    [
      "Body",
      "Vyznač tři různé body.",
      "Použij nástroj Bod.",
      "points",
      3
    ],
    [
      "Kružnice",
      "Narýsuj kružnici s poloměrem 3 cm.",
      "Použij kružítko.",
      "circle",
      3
    ]
  ],
  "3": [
    [
      "Milimetry",
      "Narýsuj úsečku 4,5 cm.",
      "45 mm je 4,5 cm.",
      "segment",
      4.5
    ],
    [
      "Kružnice",
      "Narýsuj kružnici o průměru 8 cm.",
      "Poloměr je polovina průměru.",
      "circle",
      4
    ],
    [
      "Pravý úhel",
      "Narýsuj úhel 90°.",
      "Vrchol je druhý bod.",
      "angle",
      90
    ]
  ],
  "4": [
    [
      "Úsečka",
      "Narýsuj úsečku 6,5 cm.",
      "Použij pravítko.",
      "segment",
      6.5
    ],
    [
      "Pravý úhel",
      "Narýsuj úhel 90°.",
      "Ramena jsou kolmá.",
      "angle",
      90
    ],
    [
      "Kruh",
      "Narýsuj kružnici s poloměrem 3,5 cm.",
      "Použij kružítko.",
      "circle",
      3.5
    ]
  ],
  "5": [
    [
      "Ostrý úhel",
      "Narýsuj úhel 45°.",
      "Použij úhloměr.",
      "angle",
      45
    ],
    [
      "Průměr",
      "Narýsuj kružnici o průměru 10 cm.",
      "Poloměr je 5 cm.",
      "circle",
      5
    ],
    [
      "Délka",
      "Narýsuj úsečku 7,2 cm.",
      "72 mm.",
      "segment",
      7.2
    ]
  ],
  "6": [
    [
      "Tupý úhel",
      "Narýsuj úhel 120°.",
      "Je větší než pravý úhel.",
      "angle",
      120
    ],
    [
      "Ostrý úhel",
      "Narýsuj úhel 35°.",
      "Sleduj stupnici.",
      "angle",
      35
    ],
    [
      "Poloměr",
      "Narýsuj kružnici o průměru 7 cm.",
      "Vyděl průměr dvěma.",
      "circle",
      3.5
    ]
  ],
  "7": [
    [
      "Úhel",
      "Narýsuj úhel 65°.",
      "Vrchol je B.",
      "angle",
      65
    ],
    [
      "Kružnice",
      "Narýsuj kružnici s poloměrem 4,2 cm.",
      "42 mm.",
      "circle",
      4.2
    ],
    [
      "Měřítko",
      "Narýsuj úsečku odpovídající 12 cm v měřítku 1:2.",
      "Délku vyděl dvěma.",
      "segment",
      6
    ]
  ],
  "8": [
    [
      "Vedlejší úhel",
      "Narýsuj vedlejší úhel k úhlu 115°.",
      "Součet je 180°.",
      "angle",
      65
    ],
    [
      "Pythagorova věta",
      "Narýsuj úsečku délky přepony trojúhelníku s odvěsnami 3 a 4 cm.",
      "Použij Pythagorovu větu.",
      "segment",
      5
    ],
    [
      "Kružnice",
      "Narýsuj kružnici o obvodu 10π cm.",
      "Obvod je 2πr.",
      "circle",
      5
    ]
  ],
  "9": [
    [
      "Podobnost",
      "Narýsuj obraz úsečky 4 cm v poměru 3:2.",
      "Vynásob 1,5.",
      "segment",
      6
    ],
    [
      "Trigonometrie",
      "Narýsuj úhel, jehož tangens je 1.",
      "Stejně dlouhé odvěsny.",
      "angle",
      45
    ],
    [
      "Obsah",
      "Narýsuj kružnici o obsahu 16π cm².",
      "Obsah je πr².",
      "circle",
      4
    ]
  ]
};

const exerciseTexts = {
  "written_hint_1": "Vynásob čísla.",
  "written_hint_2": "Najdi počet stejných skupin.",
  "written_hint_3": "Odeber druhé číslo.",
  "written_hint_4": "Odečti známý sčítanec od součtu.",
  "written_hint_5": "Sečti obě čísla.",
  "compare_hint_1": "Každý krok je o jedna větší.",
  "compare_question_1": "{0} __ {1} (napiš &lt;, &gt; nebo =)",
  "compare_hint_2": "Porovnej velikost čísel.",
  "sequence_hint_1": "Sleduj rozdíl {0} mezi sousedními čísly.",
  "money_question_1": "Sešit stojí {0} Kč a tužka {1} Kč. Kolik Kč zaplatíš?",
  "money_question_2": "Máš {0} Kč. Utratíš {1} Kč. Kolik Kč zbývá?",
  "money_hint_1": "Použij sčítání nebo odčítání podle otázky.",
  "clock_question_1": "Je {0}:00. Kolik minut uplyne do {1}:{2}?",
  "clock_hint_1": "Jedna hodina má 60 minut.",
  "clock_question_2": "Kolik je hodin? Napiš H:MM.",
  "clock_hint_2": "Krátká ručička ukazuje hodiny, dlouhá minuty.",
  "shapes_question_1": "Kolik ",
  "shapes_question_2": "stran",
  "shapes_question_3": "vrcholů",
  "shapes_question_4": " má tento mnohoúhelník?",
  "shapes_hint_1": "Spočítej úsečky na okraji.",
  "multiply_hint_1": "Násobení a dělení jsou opačné operace.",
  "symmetry_question_1": "Bod má souřadnici {0} na ose. Jaká je souřadnice jeho obrazu podle středu 0?",
  "symmetry_hint_1": "Obraz má opačnou souřadnici.",
  "symmetry_question_2": "Kolik os souměrnosti má pravidelný {0}úhelník?",
  "symmetry_hint_2": "Pravidelný mnohoúhelník má tolik os jako stran.",
  "blocks_question_1": "Stavba má {0} kostek v každé vrstvě a {1} vrstev. Kolik kostek obsahuje?",
  "blocks_hint_1": "Vynásob počet vrstev a kostek v jedné vrstvě.",
  "order_hint_1": "Nejdřív závorky, potom násobení.",
  "round_question_1": "Zaokrouhli {0} na {1}.",
  "round_hint_1": "Pět a více zaokrouhluj nahoru.",
  "areaunit_question_1": "Převeď {0} {1} na {2}.",
  "parts_question_1": "Kolik dílů z celku je vybarveno? Napiš zlomek 1/n.",
  "parts_hint_1": "Jeden vybarvený díl z celkového počtu.",
  "graph_question_1": "O kolik je sloupec A vyšší než B?",
  "graph_hint_1": "Odečti hodnotu B od A.",
  "word_question_1": "V {0} krabicích je po {1} pastel­kách. Kolik pastelek je celkem?",
  "word_hint_1": "Vynásob počet krabic a obsah jedné.",
  "area_question_1": "Obdélník má strany {0} cm a {1} cm. Vypočítej {2} (bez jednotky).",
  "area_hint_1": "Obvod = 2(a+b), obsah = a×b.",
  "roman_question_1": "Převeď {0} na běžné číslo.",
  "roman_hint_1": "I=1, V=5, X=10, L=50, C=100. Menší před větším odečti.",
  "average_question_1": "Máš {0} triček a {1} kalhot. Kolik různých dvojic můžeš vytvořit?",
  "average_hint_1": "Vynásob počty možností.",
  "average_question_2": "{0} čísel {1}, {2}, {3}",
  "average_hint_2": "Průměr je součet dělený počtem; medián je prostřední hodnota.",
  "divisible_question_1": "NSD({0}, {1})",
  "divisible_hint_1": "Hledej největší společný dělitel.",
  "divisible_question_2": "Je {0} prvočíslo? (ano/ne)",
  "divisible_hint_2": "Prvočíslo má právě dva kladné dělitele.",
  "divisible_question_3": "Je {0} dělitelné {1}? (ano/ne)",
  "divisible_hint_3": "Zbytek po dělení musí být nula.",
  "angles_question_1": "Trojúhelník má úhly {0}° a {1}°. Kolik stupňů má třetí?",
  "angles_hint_1": "Součet úhlů je 180°.",
  "similar_question_1": "Shodný trojúhelník má odpovídající stranu délky {0} cm. Jak dlouhá je druhá odpovídající strana?",
  "similar_question_2": "Strana {0} cm se zvětší v poměru {1}:1. Nová délka v cm?",
  "similar_hint_1": "Shodnost zachovává délky, podobnost je násobí měřítkem.",
  "pyth_question_1": "Odvěsny jsou {0} a {1}. Přepona?",
  "pyth_question_2": "Přepona je {0}, odvěsna {1}. Druhá odvěsna?",
  "algebra_question_1": "Vypočítej {0}x + {1} pro x = {2}.",
  "algebra_question_2": "Kolik je koeficient u x ve výrazu {0}x + {1}x?",
  "algebra_hint_1": "Dosaď hodnotu nebo sečti koeficienty.",
  "circle_question_1": "Jaký úhel ve stupních svírá tečna s poloměrem v bodě dotyku?",
  "circle_hint_1": "Tečna je kolmá na poloměr.",
  "circle_question_2": "Poloměr je {0} cm{1}. Vypočítej {2} jako koeficient před π.",
  "systems_question_1": "x + y = {0}, x − y = {1}. Urči x.",
  "systems_hint_1": "Sečti obě rovnice a vyděl dvěma.",
  "functions_question_1": "Pro které x je y = {0}x − {1} rovno nule?",
  "functions_question_2": "y = {0}x + {1}. Urči y pro x = {2}.",
  "functions_hint_1": "Dosaď x nebo vyřeš rovnici y=0.",
  "rational_question_1": "Které x nesmí být ve výrazu 1/(x − {0})?",
  "rational_question_2": "Vypočítej {0}/(x+1) pro x={1}.",
  "rational_hint_1": "Jmenovatel nesmí být nula.",
  "trig_question_1": "V pravoúhlém trojúhelníku jsou odvěsny {0} a {1}, přepona {2}. Urči {3} úhlu proti kratší odvěsně (desetinně).",
  "trig_hint_1": "sin=protilehlá/přepona, cos=přilehlá/přepona, tan=protilehlá/přilehlá.",
  "finance_question_1": "Vklad {0} Kč má jednoduchý roční úrok {1} %. Kolik Kč činí úrok za rok bez daně?",
  "finance_hint_1": "Vklad krát sazba dělená stem.",
  "fractionQuestion_question_1": "Rozšiř zlomek {0} číslem {1}.",
  "fractionQuestion_hint_1": "Vynásob čitatele i jmenovatele stejným číslem.",
  "fractionQuestion_question_2": "Zkrať zlomek {0} na základní tvar.",
  "fractionQuestion_hint_2": "Najdi největšího společného dělitele čitatele a jmenovatele.",
  "fractionQuestion_question_3": "Doplň správné znaménko: {0}  ?  {1}",
  "fractionQuestion_hint_3": "Převeď zlomky na společného jmenovatele, nebo porovnej křížem.",
  "fractionQuestion_question_4": "Převeď {0} na smíšené číslo.",
  "fractionQuestion_hint_4": "Vyděl čitatele jmenovatelem. Zbytek bude nový čitatel.",
  "fractionQuestion_question_5": "Převeď {0} {1} na nepravý zlomek.",
  "fractionQuestion_hint_5": "Celé číslo vynásob jmenovatelem a přičti čitatele.",
  "fractionQuestion_question_6": "Doplň číslo: {0} = {1}",
  "fractionQuestion_hint_6": "Obě části zlomku rozšiř stejným číslem.",
  "fractionQuestion_question_7": "Kolik je {0} z čísla {1}?",
  "fractionQuestion_hint_7": "Vyděl číslo jmenovatelem a výsledek vynásob čitatelem.",
  "fractionQuestion_hint_8": "Nejdřív najdi společného jmenovatele.",
  "fractionQuestion_hint_9": "Vynásob čitatele mezi sebou a jmenovatele mezi sebou.",
  "fractionQuestion_hint_10": "Druhý zlomek převrať a násob.",
  "generateBase_hint_1": "Zarovnej desetinné čárky. U násobení a dělení si hlídej počet desetinných míst.",
  "generateBase_question_1": "Zaokrouhli {0} na desetiny.",
  "generateBase_hint_2": "Podívej se na číslici na místě setin.",
  "generateBase_question_2": "{0} je {1} % z jakého čísla?",
  "generateBase_hint_3": "Základ = procentová část × 100 / počet procent.",
  "generateBase_question_3": "Kolik procent je {0} z {1}? Zaokrouhli na desetiny.",
  "generateBase_hint_4": "Vyděl část základem a vynásob stem.",
  "generateBase_question_4": "Cena {0} Kč se {1} o {2} %. Jaká je nová cena v Kč?",
  "generateBase_hint_5": "Vypočítej procentovou část a přičti ji nebo odečti od původní ceny.",
  "generateBase_question_5": "Kolik je {0} % z čísla {1}?",
  "generateBase_hint_6": "Vynásob základ počtem procent a vyděl stem.",
  "generateBase_hint_7": "Stejná znaménka při násobení a dělení dávají kladný výsledek, různá záporný.",
  "generateBase_question_6": "{0}(x + {1}) = {2}. Vypočítej x.",
  "generateBase_hint_8": "Nejdřív vyděl obě strany číslem před závorkou.",
  "generateBase_hint_9": "Převeď členy s x na jednu stranu a čísla na druhou.",
  "generateBase_question_7": "{0}x + {1} = {2}. Vypočítej x.",
  "generateBase_hint_10": "Nejdřív odečti konstantu, potom vyděl koeficientem.",
  "generateBase_hint_11": "Hledej číslo, které po vynásobení samo sebou dá výraz pod odmocninou.",
  "generateBase_hint_12": "Při násobení mocnin se stejným základem sečti exponenty.",
  "generateBase_question_8": "Kolik je {0}²?",
  "generateBase_hint_13": "Umocnění na druhou znamená vynásobit číslo samo sebou.",
  "generateBase_question_9": "Obsah trojúhelníku: základna {0} cm, výška {1} cm. Výsledek v cm².",
  "generateBase_hint_14": "Obsah = (základna × výška) / 2.",
  "generateBase_question_10": "Obvod kruhu s poloměrem {0} cm. Zaokrouhli na 1 desetinné místo.",
  "generateBase_hint_15": "Obvod kruhu = 2 × π × poloměr.",
  "generateBase_question_11": "Kvádr má rozměry {0} cm, {1} cm a {2} cm. Vypočítej objem.",
  "generateBase_hint_16": "Objem kvádru = délka × šířka × výška.",
  "generateBase_question_12": "Obsah obdélníku {0} cm × {1} cm. Výsledek v cm².",
  "generateBase_hint_17": "Obsah obdélníku = délka × šířka.",
  "generateBase_question_13": "Obvod obdélníku {0} cm × {1} cm.",
  "generateBase_hint_18": "Sečti všechny čtyři strany: 2 × (a + b).",
  "generateBase_question_14": "Na mapě s měřítkem 1 : {0} je vzdálenost {1} cm. Kolik km je to ve skutečnosti?",
  "generateBase_hint_19": "Vynásob vzdálenost měřítkem a převeď centimetry na kilometry.",
  "generateBase_question_15": "Rozšiř poměr {0}:{1} číslem {2}.",
  "generateBase_hint_20": "Vynásob obě části poměru stejným číslem.",
  "generateBase_question_16": "Zkrať poměr {0}:{1} na základní tvar.",
  "generateBase_hint_21": "Vyděl obě čísla jejich společným dělitelem.",
  "generateBase_question_17": "Převeď {0} m na centimetry.",
  "generateBase_hint_22": "Jeden metr má 100 centimetrů.",
  "generateBase_question_18": "Převeď {0} m² na cm².",
  "generateBase_hint_23": "Jeden metr čtvereční má 10 000 centimetrů čtverečních.",
  "generateBase_question_19": "Převeď {0} l na ml.",
  "generateBase_hint_24": "Jeden litr má 1 000 mililitrů.",
  "generateBase_question_20": "Převeď {0} kg na gramy.",
  "generateBase_hint_25": "Jeden kilogram má 1 000 gramů.",
  "generate_question_1": "Kolik je 2 + 3?"
};
