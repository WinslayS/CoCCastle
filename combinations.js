/* CoCArmy: curated defensive Clan Castle combinations, December 2026.
 * MAIN = recommended candidates; TEST = unproven or situational.
 * minTH is the minimum receiving Town Hall, not the troop's training unlock.
 * Sources and assumptions: README.md. All variants are full and unique.
 */
const TROOPS = {
  "ice_golem": {
    "space": 15,
    "name": "Ice Golem",
    "minTH": 8
  },
  "furnace": {
    "space": 18,
    "name": "Furnace",
    "minTH": 8
  },
  "witch": {
    "space": 12,
    "name": "Witch",
    "minTH": 8
  },
  "headhunter": {
    "space": 6,
    "name": "Headhunter",
    "minTH": 8
  },
  "balloon": {
    "space": 5,
    "name": "Balloon",
    "minTH": 8
  },
  "minion": {
    "space": 2,
    "name": "Minion",
    "minTH": 8
  },
  "goblin": {
    "space": 1,
    "name": "Goblin",
    "minTH": 8
  },
  "archer": {
    "space": 1,
    "name": "Archer",
    "minTH": 8
  },
  "rocket_balloon": {
    "space": 8,
    "name": "Rocket Balloon",
    "minTH": 10
  },
  "super_minion": {
    "space": 12,
    "name": "Super Minion",
    "minTH": 10
  },
  "ice_hound": {
    "space": 40,
    "name": "Ice Hound",
    "minTH": 12
  },
  "inferno_dragon": {
    "space": 15,
    "name": "Inferno Dragon",
    "minTH": 10
  },
  "lava_hound": {
    "space": 30,
    "name": "Lava Hound",
    "minTH": 8
  },
  "super_dragon": {
    "space": 40,
    "name": "Super Dragon",
    "minTH": 12
  },
  "super_witch": {
    "space": 40,
    "name": "Super Witch",
    "minTH": 12
  },
  "valkyrie": {
    "space": 8,
    "name": "Valkyrie",
    "minTH": 8
  },
  "baby_dragon": {
    "space": 10,
    "name": "Baby Dragon",
    "minTH": 8
  },
  "super_miner": {
    "space": 24,
    "name": "Super Miner",
    "minTH": 11
  },
  "electro_titan": {
    "space": 32,
    "name": "Electro Titan",
    "minTH": 10
  },
  "dragon": {
    "space": 20,
    "name": "Dragon",
    "minTH": 8
  },
  "wizard": {
    "space": 4,
    "name": "Wizard",
    "minTH": 8
  }
};
const GUIDES = {
  "25": {
    "label": "TH8",
    "minTH": 8,
    "halls": [
      "town_hall_8"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              [
                [
                  "dragon",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "wizard",
                      1
                    ],
                    [
                      "archer",
                      1
                    ]
                  ],
                  [
                    [
                      "balloon",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 8,
            "blocks": [
              [
                [
                  "baby_dragon",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "wizard",
                      1
                    ],
                    [
                      "archer",
                      11
                    ]
                  ],
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "archer",
                      3
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 4,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "archer",
                  7
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 4,
            "blocks": [
              [
                [
                  "baby_dragon",
                  1
                ],
                [
                  "ice_golem",
                  1
                ]
              ]
            ]
          },
          {
            "id": "02",
            "span": 6,
            "blocks": [
              [
                [
                  "witch",
                  1
                ],
                [
                  "valkyrie",
                  1
                ],
                [
                  "balloon",
                  1
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "archer",
                  10
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 4,
            "blocks": [
              [
                [
                  "witch",
                  2
                ],
                [
                  "archer",
                  1
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "30": {
    "label": "TH9",
    "minTH": 9,
    "halls": [
      "town_hall_9"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "archer",
                      18
                    ]
                  ],
                  [
                    [
                      "witch",
                      2
                    ],
                    [
                      "archer",
                      6
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 6,
            "blocks": [
              [
                [
                  "baby_dragon",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "valkyrie",
                  1
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 4,
            "blocks": [
              [
                [
                  "witch",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 4,
            "blocks": [
              [
                [
                  "archer",
                  30
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 4,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ]
              ]
            ]
          },
          {
            "id": "02",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 4,
            "blocks": [
              [
                [
                  "witch",
                  2
                ],
                [
                  "headhunter",
                  1
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  3
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 4,
            "blocks": [
              [
                [
                  "dragon",
                  1
                ],
                [
                  "baby_dragon",
                  1
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  6
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "35": {
    "label": "TH10–11",
    "minTH": 10,
    "halls": [
      "town_hall_10",
      "town_hall_11"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 6,
            "blocks": [
              [
                [
                  "baby_dragon",
                  1
                ],
                [
                  "valkyrie",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "archer",
                  5
                ]
              ]
            ]
          },
          {
            "id": "02",
            "span": 8,
            "blocks": [
              [
                [
                  "witch",
                  2
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "archer",
                      11
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      5
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "super_minion",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  11
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 8,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "archer",
                      5
                    ]
                  ],
                  [
                    [
                      "rocket_balloon",
                      2
                    ],
                    [
                      "archer",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "archer",
                      5
                    ]
                  ],
                  [
                    [
                      "balloon",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ],
                [
                  "minion",
                  1
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "archer",
                  5
                ]
              ]
            ]
          },
          {
            "id": "02",
            "span": 8,
            "blocks": [
              [
                [
                  "archer",
                  5
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "ice_golem",
                      1
                    ],
                    [
                      "inferno_dragon",
                      1
                    ]
                  ],
                  [
                    [
                      "inferno_dragon",
                      2
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "super_minion",
                  2
                ],
                [
                  "rocket_balloon",
                  1
                ],
                [
                  "archer",
                  3
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "baby_dragon",
                  1
                ],
                [
                  "archer",
                  7
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 4,
            "blocks": [
              [
                [
                  "dragon",
                  1
                ],
                [
                  "ice_golem",
                  1
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 4,
            "blocks": [
              [
                [
                  "electro_titan",
                  1
                ],
                [
                  "archer",
                  3
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "40": {
    "label": "TH12",
    "minTH": 12,
    "halls": [
      "town_hall_12"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 6,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "archer",
                      10
                    ]
                  ],
                  [
                    [
                      "baby_dragon",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 6,
            "blocks": [
              [
                [
                  "super_minion",
                  2
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  4
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "witch",
                  2
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  4
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "headhunter",
                  3
                ],
                [
                  "goblin",
                  7
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "balloon",
                      1
                    ],
                    [
                      "minion",
                      1
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "06",
            "span": 4,
            "blocks": [
              [
                [
                  "super_dragon",
                  1
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  4
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_hound",
                  1
                ]
              ]
            ]
          },
          {
            "id": "02",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "witch",
                  2
                ],
                [
                  "archer",
                  1
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "baby_dragon",
                      1
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      4
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "inferno_dragon",
                  1
                ],
                [
                  "archer",
                  10
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "super_minion",
                  2
                ],
                [
                  "rocket_balloon",
                  1
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  2
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  10
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "super_miner",
                  1
                ],
                [
                  "ice_golem",
                  1
                ],
                [
                  "archer",
                  1
                ]
              ]
            ]
          },
          {
            "id": "08",
            "span": 4,
            "blocks": [
              [
                [
                  "electro_titan",
                  1
                ],
                [
                  "minion",
                  4
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "45": {
    "label": "TH13–14",
    "minTH": 13,
    "halls": [
      "town_hall_13",
      "town_hall_14"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      2
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 12,
            "blocks": [
              [
                [
                  "super_minion",
                  2
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      3
                    ],
                    [
                      "goblin",
                      3
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      2
                    ],
                    [
                      "goblin",
                      9
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "ice_golem",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  3
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  6
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  2
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  3
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  3
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  3
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 6,
            "blocks": [
              [
                [
                  "inferno_dragon",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "ice_golem",
                      2
                    ]
                  ],
                  [
                    [
                      "lava_hound",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 6,
            "blocks": [
              [
                [
                  "super_dragon",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "archer",
                      5
                    ]
                  ],
                  [
                    [
                      "balloon",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "archer",
                  3
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ]
                  ],
                  [
                    [
                      "super_minion",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "04",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "super_minion",
                      3
                    ],
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      3
                    ]
                  ],
                  [
                    [
                      "super_minion",
                      2
                    ],
                    [
                      "rocket_balloon",
                      2
                    ],
                    [
                      "archer",
                      5
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ],
                [
                  "rocket_balloon",
                  1
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  1
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "super_miner",
                  1
                ],
                [
                  "ice_golem",
                  1
                ],
                [
                  "headhunter",
                  1
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "electro_titan",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "archer",
                  1
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "50": {
    "label": "TH15–16",
    "minTH": 15,
    "halls": [
      "town_hall_15",
      "town_hall_16"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "archer",
                      2
                    ]
                  ],
                  [
                    [
                      "minion",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      2
                    ],
                    [
                      "goblin",
                      5
                    ]
                  ],
                  [
                    [
                      "rocket_balloon",
                      2
                    ],
                    [
                      "archer",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 4,
            "blocks": [
              [
                [
                  "furnace",
                  2
                ],
                [
                  "archer",
                  14
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  3
                ],
                [
                  "archer",
                  5
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  8
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "rocket_balloon",
                  1
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 6,
            "blocks": [
              [
                [
                  "baby_dragon",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "ice_hound",
                      1
                    ]
                  ],
                  [
                    [
                      "super_dragon",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 4,
            "blocks": [
              [
                [
                  "witch",
                  4
                ],
                [
                  "archer",
                  2
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "witch",
                  2
                ],
                [
                  "furnace",
                  1
                ],
                [
                  "rocket_balloon",
                  1
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "inferno_dragon",
                      1
                    ],
                    [
                      "witch",
                      1
                    ],
                    [
                      "rocket_balloon",
                      1
                    ]
                  ],
                  [
                    [
                      "inferno_dragon",
                      2
                    ],
                    [
                      "archer",
                      5
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "05",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "archer",
                  20
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "super_miner",
                      1
                    ],
                    [
                      "furnace",
                      1
                    ],
                    [
                      "rocket_balloon",
                      1
                    ]
                  ],
                  [
                    [
                      "super_miner",
                      2
                    ],
                    [
                      "archer",
                      2
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "07",
            "span": 4,
            "blocks": [
              [
                [
                  "super_minion",
                  4
                ],
                [
                  "minion",
                  1
                ]
              ]
            ]
          },
          {
            "id": "08",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "super_minion",
                  2
                ],
                [
                  "archer",
                  8
                ]
              ]
            ]
          },
          {
            "id": "09",
            "span": 6,
            "blocks": [
              [
                [
                  "lava_hound",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  8
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "55": {
    "label": "TH17–18",
    "minTH": 17,
    "halls": [
      "town_hall_17",
      "town_hall_18"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 12,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      1
                    ]
                  ],
                  [
                    [
                      "archer",
                      7
                    ]
                  ],
                  [
                    [
                      "balloon",
                      1
                    ],
                    [
                      "minion",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 12,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "rocket_balloon",
                      2
                    ],
                    [
                      "headhunter",
                      1
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      3
                    ],
                    [
                      "goblin",
                      4
                    ]
                  ],
                  [
                    [
                      "rocket_balloon",
                      2
                    ],
                    [
                      "archer",
                      6
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 12,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      4
                    ],
                    [
                      "goblin",
                      1
                    ]
                  ],
                  [
                    [
                      "witch",
                      2
                    ],
                    [
                      "archer",
                      1
                    ]
                  ],
                  [
                    [
                      "rocket_balloon",
                      3
                    ],
                    [
                      "archer",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "04",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  3
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "balloon",
                      2
                    ]
                  ],
                  [
                    [
                      "baby_dragon",
                      1
                    ]
                  ],
                  [
                    [
                      "archer",
                      10
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "05",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "furnace",
                  1
                ],
                [
                  "rocket_balloon",
                  1
                ],
                [
                  "archer",
                  2
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  2
                ],
                [
                  "archer",
                  4
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "super_dragon",
                  1
                ]
              ]
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_hound",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "inferno_dragon",
                      1
                    ]
                  ],
                  [
                    [
                      "ice_golem",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "archer",
                  25
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "super_minion",
                  2
                ],
                [
                  "archer",
                  1
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "super_minion",
                  1
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  7
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 8,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      2
                    ],
                    [
                      "headhunter",
                      2
                    ],
                    [
                      "goblin",
                      1
                    ]
                  ],
                  [
                    [
                      "witch",
                      3
                    ],
                    [
                      "archer",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "06",
            "span": 6,
            "blocks": [
              [
                [
                  "witch",
                  4
                ],
                [
                  "headhunter",
                  1
                ],
                [
                  "goblin",
                  1
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "super_minion",
                  4
                ],
                [
                  "balloon",
                  1
                ],
                [
                  "minion",
                  1
                ]
              ]
            ]
          },
          {
            "id": "08",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "headhunter",
                  6
                ],
                [
                  "goblin",
                  1
                ]
              ]
            ]
          },
          {
            "id": "09",
            "span": 4,
            "blocks": [
              [
                [
                  "archer",
                  55
                ]
              ]
            ]
          },
          {
            "id": "10",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "ice_golem",
                      2
                    ],
                    [
                      "super_miner",
                      1
                    ],
                    [
                      "archer",
                      1
                    ]
                  ],
                  [
                    [
                      "super_miner",
                      2
                    ],
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "goblin",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "11",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "inferno_dragon",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "headhunter",
                  2
                ],
                [
                  "goblin",
                  1
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  "60": {
    "label": "TH19",
    "minTH": 19,
    "halls": [
      "town_hall_19"
    ],
    "sections": [
      {
        "title": "MAIN",
        "className": "main",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      2
                    ]
                  ],
                  [
                    [
                      "balloon",
                      2
                    ],
                    [
                      "minion",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 8,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "witch",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      5
                    ]
                  ],
                  [
                    [
                      "headhunter",
                      4
                    ],
                    [
                      "goblin",
                      6
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              [
                [
                  "furnace",
                  1
                ],
                [
                  "rocket_balloon",
                  3
                ],
                [
                  "headhunter",
                  3
                ]
              ]
            ]
          },
          {
            "id": "04",
            "span": 12,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "furnace",
                  1
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "headhunter",
                      2
                    ],
                    [
                      "goblin",
                      3
                    ]
                  ],
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "rocket_balloon",
                      1
                    ],
                    [
                      "archer",
                      7
                    ]
                  ],
                  [
                    [
                      "witch",
                      2
                    ],
                    [
                      "archer",
                      3
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "05",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "headhunter",
                      5
                    ]
                  ],
                  [
                    [
                      "witch",
                      2
                    ],
                    [
                      "archer",
                      6
                    ]
                  ],
                  [
                    [
                      "rocket_balloon",
                      3
                    ],
                    [
                      "headhunter",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "06",
            "span": 4,
            "blocks": [
              [
                [
                  "ice_golem",
                  4
                ]
              ]
            ]
          },
          {
            "id": "07",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_golem",
                  3
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      1
                    ],
                    [
                      "minion",
                      1
                    ],
                    [
                      "archer",
                      1
                    ]
                  ],
                  [
                    [
                      "archer",
                      15
                    ]
                  ]
                ]
              }
            ]
          }
        ]
      },
      {
        "title": "TEST",
        "className": "test",
        "groups": [
          {
            "id": "01",
            "span": 8,
            "blocks": [
              [
                [
                  "ice_hound",
                  1
                ],
                [
                  "archer",
                  5
                ]
              ],
              {
                "alternatives": [
                  [
                    [
                      "inferno_dragon",
                      1
                    ]
                  ],
                  [
                    [
                      "ice_golem",
                      1
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "02",
            "span": 4,
            "blocks": [
              [
                [
                  "lava_hound",
                  2
                ]
              ]
            ]
          },
          {
            "id": "03",
            "span": 6,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "witch",
                      5
                    ]
                  ],
                  [
                    [
                      "witch",
                      4
                    ],
                    [
                      "headhunter",
                      2
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "04",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  2
                ],
                [
                  "super_minion",
                  2
                ],
                [
                  "archer",
                  6
                ]
              ]
            ]
          },
          {
            "id": "05",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "super_dragon",
                  1
                ],
                [
                  "archer",
                  5
                ]
              ]
            ]
          },
          {
            "id": "06",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "super_minion",
                      4
                    ],
                    [
                      "headhunter",
                      1
                    ],
                    [
                      "minion",
                      3
                    ]
                  ],
                  [
                    [
                      "super_minion",
                      5
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "07",
            "span": 6,
            "blocks": [
              [
                [
                  "super_witch",
                  1
                ],
                [
                  "witch",
                  1
                ],
                [
                  "valkyrie",
                  1
                ]
              ]
            ]
          },
          {
            "id": "08",
            "span": 4,
            "blocks": [
              [
                [
                  "furnace",
                  3
                ],
                [
                  "archer",
                  6
                ]
              ]
            ]
          },
          {
            "id": "09",
            "span": 8,
            "blocks": [
              {
                "alternatives": [
                  [
                    [
                      "ice_golem",
                      2
                    ],
                    [
                      "super_miner",
                      1
                    ],
                    [
                      "headhunter",
                      1
                    ]
                  ],
                  [
                    [
                      "super_miner",
                      2
                    ],
                    [
                      "headhunter",
                      2
                    ]
                  ]
                ]
              }
            ]
          },
          {
            "id": "10",
            "span": 6,
            "blocks": [
              [
                [
                  "ice_golem",
                  1
                ],
                [
                  "inferno_dragon",
                  1
                ],
                [
                  "witch",
                  2
                ],
                [
                  "headhunter",
                  1
                ]
              ]
            ]
          }
        ]
      }
    ]
  }
};
