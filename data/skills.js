window.QUINFALL_DATA.skills = [
 {
  "id": "sword-shield-iron-warden-fortitude",
  "name": "Fortitude",
  "weapon": "sword-shield",
  "category": "passive",
  "subclass": "Iron-Warden",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "For every 3% missing HP, you gain 1% Physical and Magical Defense. Monsters you hit build up threat equal to 10 times the damage dealt for every 10,000 Max HP you have, so they keep attacking you. All attack damage scales with Physical AP."
   },
   "25": {
    "tooltip": "For every 3% missing HP, you gain 1% Physical and Magical Defense. Monsters you hit build up threat equal to 10 times the damage dealt for every 10,000 Max HP you have, so they keep attacking you. All attack damage scales with Physical AP."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   },
   {
    "type": "patch",
    "label": "Patch v1.6.0.1",
    "url": "https://store.steampowered.com/news/app/2294660/view/654873763323576958",
    "date": "2026-12-12"
   }
  ],
  "icon": "icons/skill-sword-shield-iron-warden-fortitude.png",
  "history": [
   {
    "patch": "v1.6.0.1",
    "date": "2026-12-12",
    "text": "Aggro 5x to 10x the damage dealt."
   }
  ],
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-reckoning",
  "name": "Reckoning",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Iron-Warden",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You strike the enemy 3 times in succession, each hit dealing 50% Physical Damage and weakening the target so that it deals 15.4% less damage for 4 seconds. This skill deals 60% bonus damage in PvE.\n\nEach added point increases the weakening by 0.4%.",
    "cooldown": 9,
    "mana": 36,
    "values": {
     "damage": "50%",
     "hits": [
      "50%"
     ]
    }
   },
   "25": {
    "tooltip": "You strike the enemy 3 times in succession, each hit dealing 50% Physical Damage and weakening the target so that it deals 25% less damage for 4 seconds. This skill deals 60% bonus damage in PvE.\n\nEach added point increases the weakening by 0.4%.",
    "cooldown": 9,
    "mana": 36,
    "values": {
     "damage": "50%",
     "hits": [
      "50%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You strike the enemy 3 times in succession, each hit dealing 50% Physical Damage and weakening the target so that it deals 15% less damage for 4 seconds. This skill deals 60% bonus damage in PvE.\n\nEach added point increases the weakening by 0.4%.",
   "cooldown": 9,
   "mana": 36,
   "values": {
    "damage": "50%",
    "hits": [
     "50%"
    ]
   }
  },
  "perPointText": "Each added point increases the weakening by 0.4%.",
  "scaling": {
   "values": [
    {
     "base": 15,
     "perPoint": 0.4
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You strike the enemy 3 times in succession, each hit dealing 50% Physical Damage and weakening the target so that it deals [[15|0.4]]% less damage for 4 seconds. This skill deals 60% bonus damage in PvE.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-reckoning.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-ricochet-shield",
  "name": "Ricochet Shield",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Iron-Warden",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Throw your shield; it explodes on impact, stunning targets for 1 second and dealing 90% Physical Damage. Gain +5.1% Physical and +5.1% Magic Defense per target hit (up to 5 targets).\n\nEach added point increases the defense gained per target by 0.1%.",
    "cooldown": 9,
    "mana": 41,
    "values": {
     "damage": "90%",
     "hits": [
      "90%"
     ]
    }
   },
   "25": {
    "tooltip": "Throw your shield; it explodes on impact, stunning targets for 1 second and dealing 90% Physical Damage. Gain +7.5% Physical and +7.5% Magic Defense per target hit (up to 5 targets).\n\nEach added point increases the defense gained per target by 0.1%.",
    "cooldown": 9,
    "mana": 41,
    "values": {
     "damage": "90%",
     "hits": [
      "90%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Throw your shield; it explodes on impact, stunning targets for 1 second and dealing 90% Physical Damage. Gain +5% Physical and +5% Magic Defense per target hit (up to 5 targets).\n\nEach added point increases the defense gained per target by 0.1%.",
   "cooldown": 9,
   "mana": 41,
   "values": {
    "damage": "90%",
    "hits": [
     "90%"
    ]
   }
  },
  "perPointText": "Each added point increases the defense gained per target by 0.1%.",
  "scaling": {
   "values": [
    {
     "base": 5,
     "perPoint": 0.1
    },
    {
     "base": 5,
     "perPoint": 0.1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Throw your shield; it explodes on impact, stunning targets for 1 second and dealing 90% Physical Damage. Gain +[[5|0.1]]% Physical and +[[5|0.1]]% Magic Defense per target hit (up to 5 targets).",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-ricochet-shield.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-relentless-charge",
  "name": "Relentless Charge",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Iron-Warden",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Charge forward with your shield raised (immune to negative effects), dealing 120% Physical Damage to all enemies in your path and stunning them for 1.5 seconds. Gain +3% Physical and +3% Magic Defense per enemy hit (up to 15%).\n\nEach added point reduces cooldown by 0.4 seconds.",
    "cooldown": 18.6,
    "mana": 36,
    "values": {
     "damage": "120%",
     "hits": [
      "120%"
     ]
    }
   },
   "25": {
    "tooltip": "Charge forward with your shield raised (immune to negative effects), dealing 120% Physical Damage to all enemies in your path and stunning them for 1.5 seconds. Gain +3% Physical and +3% Magic Defense per enemy hit (up to 15%).\n\nEach added point reduces cooldown by 0.4 seconds.",
    "cooldown": 9,
    "mana": 36,
    "values": {
     "damage": "120%",
     "hits": [
      "120%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Charge forward with your shield raised (immune to negative effects), dealing 120% Physical Damage to all enemies in your path and stunning them for 1.5 seconds. Gain +3% Physical and +3% Magic Defense per enemy hit (up to 15%).\n\nEach added point reduces cooldown by 0.4 seconds.",
   "cooldown": 19,
   "mana": 36,
   "values": {
    "damage": "120%",
    "hits": [
     "120%"
    ]
   }
  },
  "perPointText": "Each added point reduces cooldown by 0.4 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.4
  },
  "template": "Charge forward with your shield raised (immune to negative effects), dealing 120% Physical Damage to all enemies in your path and stunning them for 1.5 seconds. Gain +3% Physical and +3% Magic Defense per enemy hit (up to 15%).",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-relentless-charge.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-rampart",
  "name": "Rampart",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Iron-Warden",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Raise your shield for 2.5 seconds, blocking projectiles from the front and becoming immune to all damage. For 6 seconds you also take 20.2% less damage and gain +16% Physical and +16% Magic Defense.\n\nEach added point increases the damage reduction by 0.2% and the defense bonus by 1%.",
    "cooldown": 15,
    "mana": 50,
    "values": {}
   },
   "25": {
    "tooltip": "Raise your shield for 2.5 seconds, blocking projectiles from the front and becoming immune to all damage. For 6 seconds you also take 25% less damage and gain +40% Physical and +40% Magic Defense.\n\nEach added point increases the damage reduction by 0.2% and the defense bonus by 1%.",
    "cooldown": 15,
    "mana": 50,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Raise your shield for 2.5 seconds, blocking projectiles from the front and becoming immune to all damage. For 6 seconds you also take 20% less damage and gain +15% Physical and +15% Magic Defense.\n\nEach added point increases the damage reduction by 0.2% and the defense bonus by 1%.",
   "cooldown": 15,
   "mana": 50,
   "values": {}
  },
  "perPointText": "Each added point increases the damage reduction by 0.2% and the defense bonus by 1%.",
  "scaling": {
   "values": [
    {
     "base": 20,
     "perPoint": 0.2
    },
    {
     "base": 15,
     "perPoint": 1
    },
    {
     "base": 15,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Raise your shield for 2.5 seconds, blocking projectiles from the front and becoming immune to all damage. For 6 seconds you also take [[20|0.2]]% less damage and gain +[[15|1]]% Physical and +[[15|1]]% Magic Defense.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-rampart.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-rallying-cry",
  "name": "Rallying Cry",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Iron-Warden",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You unleash a powerful battle roar, dealing 80% Physical Damage to nearby enemies; afterward, you and nearby party members gain 20.2% Physical and 20.2% Magic Defense for 5 seconds, and you gain 10% Max HP.\n\nEach added point increases the defense bonus by 0.2% and reduces the skill's cooldown by 0.2 seconds.",
    "cooldown": 13.8,
    "mana": 86,
    "values": {
     "damage": "80%",
     "hits": [
      "80%"
     ]
    }
   },
   "25": {
    "tooltip": "You unleash a powerful battle roar, dealing 80% Physical Damage to nearby enemies; afterward, you and nearby party members gain 25% Physical and 25% Magic Defense for 5 seconds, and you gain 10% Max HP.\n\nEach added point increases the defense bonus by 0.2% and reduces the skill's cooldown by 0.2 seconds.",
    "cooldown": 9,
    "mana": 86,
    "values": {
     "damage": "80%",
     "hits": [
      "80%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You unleash a powerful battle roar, dealing 80% Physical Damage to nearby enemies; afterward, you and nearby party members gain 20% Physical and 20% Magic Defense for 5 seconds, and you gain 10% Max HP.\n\nEach added point increases the defense bonus by 0.2% and reduces the skill's cooldown by 0.2 seconds.",
   "cooldown": 14,
   "mana": 86,
   "values": {
    "damage": "80%",
    "hits": [
     "80%"
    ]
   }
  },
  "perPointText": "Each added point increases the defense bonus by 0.2% and reduces the skill's cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 20,
     "perPoint": 0.2
    },
    {
     "base": 20,
     "perPoint": 0.2
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "You unleash a powerful battle roar, dealing 80% Physical Damage to nearby enemies; afterward, you and nearby party members gain [[20|0.2]]% Physical and [[20|0.2]]% Magic Defense for 5 seconds, and you gain 10% Max HP.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-rallying-cry.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-unending-vow",
  "name": "Unending Vow",
  "weapon": "sword-shield",
  "category": "ultimate",
  "subclass": "Iron-Warden",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You create a protective aura around you that lasts 6 seconds; all allies within the aura gain 40% damage reduction. While inside this area, you and allied players are immune to negative effects and are cleansed of existing ones.\n\nEach additional point reduces the skill's cooldown by 1 second.",
    "cooldown": 89,
    "mana": 136,
    "values": {}
   },
   "25": {
    "tooltip": "You create a protective aura around you that lasts 6 seconds; all allies within the aura gain 40% damage reduction. While inside this area, you and allied players are immune to negative effects and are cleansed of existing ones.\n\nEach additional point reduces the skill's cooldown by 1 second.",
    "cooldown": 65,
    "mana": 136,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "You create a protective aura around you that lasts 6 seconds; all allies within the aura gain 40% damage reduction. While inside this area, you and allied players are immune to negative effects and are cleansed of existing ones.\n\nEach additional point reduces the skill's cooldown by 1 second.",
   "cooldown": 90,
   "mana": 136,
   "values": {}
  },
  "perPointText": "Each additional point reduces the skill's cooldown by 1 second.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -1
  },
  "template": "You create a protective aura around you that lasts 6 seconds; all allies within the aura gain 40% damage reduction. While inside this area, you and allied players are immune to negative effects and are cleansed of existing ones.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-unending-vow.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-vanguard-combo-breaker",
  "name": "Combo-Breaker",
  "weapon": "sword-shield",
  "category": "passive",
  "subclass": "Vanguard",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each time your skills or basic attacks hit, you gain 1 Intensity stack; upon reaching 5 stacks, the first incoming attack is blocked and the attacker is stunned for 1 second. All attack damage scales with Physical AP."
   },
   "25": {
    "tooltip": "Each time your skills or basic attacks hit, you gain 1 Intensity stack; upon reaching 5 stacks, the first incoming attack is blocked and the attacker is stunned for 1 second. All attack damage scales with Physical AP."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-vanguard-combo-breaker.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-shield-bash",
  "name": "Shield Bash",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Vanguard",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Dash quickly toward your target, dealing 180% Physical Damage to the first enemy hit and stunning them for 1 second. Then gain +10% Physical Damage and +25% Movement Speed for 3 seconds.\n\nEach added point grants +20% extra physical damage to the enemy.",
    "cooldown": 8,
    "mana": 41,
    "values": {
     "damage": "180% + 10%",
     "hits": [
      "180%",
      "10%"
     ]
    }
   },
   "25": {
    "tooltip": "Dash quickly toward your target, dealing 660% Physical Damage to the first enemy hit and stunning them for 1 second. Then gain +10% Physical Damage and +25% Movement Speed for 3 seconds.\n\nEach added point grants +20% extra physical damage to the enemy.",
    "cooldown": 8,
    "mana": 41,
    "values": {
     "damage": "660% + 10%",
     "hits": [
      "660%",
      "10%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Dash quickly toward your target, dealing 160% Physical Damage to the first enemy hit and stunning them for 1 second. Then gain +10% Physical Damage and +25% Movement Speed for 3 seconds.\n\nEach added point grants +20% extra physical damage to the enemy.",
   "cooldown": 8,
   "mana": 41,
   "values": {
    "damage": "160% + 10%",
    "hits": [
     "160%",
     "10%"
    ]
   }
  },
  "perPointText": "Each added point grants +20% extra physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 160,
     "perPoint": 20
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Dash quickly toward your target, dealing [[160|20]]% Physical Damage to the first enemy hit and stunning them for 1 second. Then gain +10% Physical Damage and +25% Movement Speed for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-shield-bash.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-heroic-drop",
  "name": "Heroic Drop",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Vanguard",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Leap into the air and crash down on the targeted area, pulling nearby enemies and dealing 198% Physical Damage. Stuns for 1 second and slows by 20% for 2 seconds.\n\nEach added point grants +18% extra physical damage to the enemy.",
    "cooldown": 10,
    "mana": 36,
    "values": {
     "damage": "198%",
     "hits": [
      "198%"
     ]
    }
   },
   "25": {
    "tooltip": "Leap into the air and crash down on the targeted area, pulling nearby enemies and dealing 630% Physical Damage. Stuns for 1 second and slows by 20% for 2 seconds.\n\nEach added point grants +18% extra physical damage to the enemy.",
    "cooldown": 10,
    "mana": 36,
    "values": {
     "damage": "630%",
     "hits": [
      "630%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Leap into the air and crash down on the targeted area, pulling nearby enemies and dealing 180% Physical Damage. Stuns for 1 second and slows by 20% for 2 seconds.\n\nEach added point grants +18% extra physical damage to the enemy.",
   "cooldown": 10,
   "mana": 36,
   "values": {
    "damage": "180%",
    "hits": [
     "180%"
    ]
   }
  },
  "perPointText": "Each added point grants +18% extra physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 180,
     "perPoint": 18
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Leap into the air and crash down on the targeted area, pulling nearby enemies and dealing [[180|18]]% Physical Damage. Stuns for 1 second and slows by 20% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-heroic-drop.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-dread-chain",
  "name": "Dread Chain",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Vanguard",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Throw a chain forward, pulling enemies hit toward you and slowing them by 90% for 1.5 seconds, dealing 250% Physical Damage and reducing their Physical and Magic Defense by 30% for 3 seconds.\n\nEach added point reduces cooldown by 0.2 seconds.",
    "cooldown": 13.8,
    "mana": 41,
    "values": {
     "damage": "250%",
     "hits": [
      "250%"
     ]
    }
   },
   "25": {
    "tooltip": "Throw a chain forward, pulling enemies hit toward you and slowing them by 90% for 1.5 seconds, dealing 250% Physical Damage and reducing their Physical and Magic Defense by 30% for 3 seconds.\n\nEach added point reduces cooldown by 0.2 seconds.",
    "cooldown": 9,
    "mana": 41,
    "values": {
     "damage": "250%",
     "hits": [
      "250%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Throw a chain forward, pulling enemies hit toward you and slowing them by 90% for 1.5 seconds, dealing 250% Physical Damage and reducing their Physical and Magic Defense by 30% for 3 seconds.\n\nEach added point reduces cooldown by 0.2 seconds.",
   "cooldown": 14,
   "mana": 41,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each added point reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.2
  },
  "template": "Throw a chain forward, pulling enemies hit toward you and slowing them by 90% for 1.5 seconds, dealing 250% Physical Damage and reducing their Physical and Magic Defense by 30% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-dread-chain.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-valiant-slash",
  "name": "Valiant Slash",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Vanguard",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Swing your sword in a 360° arc, hitting all nearby enemies for 190% Physical Damage.\n\nEach added point grants +20% extra physical damage to the enemy.",
    "cooldown": 5,
    "mana": 46,
    "values": {
     "damage": "190%",
     "hits": [
      "190%"
     ]
    }
   },
   "25": {
    "tooltip": "Swing your sword in a 360° arc, hitting all nearby enemies for 670% Physical Damage.\n\nEach added point grants +20% extra physical damage to the enemy.",
    "cooldown": 5,
    "mana": 46,
    "values": {
     "damage": "670%",
     "hits": [
      "670%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Swing your sword in a 360° arc, hitting all nearby enemies for 170% Physical Damage.\n\nEach added point grants +20% extra physical damage to the enemy.",
   "cooldown": 5,
   "mana": 46,
   "values": {
    "damage": "170%",
    "hits": [
     "170%"
    ]
   }
  },
  "perPointText": "Each added point grants +20% extra physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 170,
     "perPoint": 20
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Swing your sword in a 360° arc, hitting all nearby enemies for [[170|20]]% Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-valiant-slash.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-battle-frenzy",
  "name": "Battle Frenzy",
  "weapon": "sword-shield",
  "category": "active",
  "subclass": "Vanguard",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Enter a battle frenzy for 6 seconds, gaining +20.8% Physical Damage and 10% Life Steal.\n\nEach added point increases the damage bonus by 0.8%.",
    "cooldown": 15,
    "mana": 75,
    "values": {
     "damage": "20.8%",
     "hits": [
      "20.8%"
     ]
    }
   },
   "25": {
    "tooltip": "Enter a battle frenzy for 6 seconds, gaining +40% Physical Damage and 10% Life Steal.\n\nEach added point increases the damage bonus by 0.8%.",
    "cooldown": 15,
    "mana": 75,
    "values": {
     "damage": "40%",
     "hits": [
      "40%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Enter a battle frenzy for 6 seconds, gaining +20% Physical Damage and 10% Life Steal.\n\nEach added point increases the damage bonus by 0.8%.",
   "cooldown": 15,
   "mana": 75,
   "values": {
    "damage": "20%",
    "hits": [
     "20%"
    ]
   }
  },
  "perPointText": "Each added point increases the damage bonus by 0.8%.",
  "scaling": {
   "values": [
    {
     "base": 20,
     "perPoint": 0.8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Enter a battle frenzy for 6 seconds, gaining +[[20|0.8]]% Physical Damage and 10% Life Steal.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-battle-frenzy.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "sword-shield-break-the-line",
  "name": "Break the Line",
  "weapon": "sword-shield",
  "category": "ultimate",
  "subclass": "Vanguard",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Slash forward in a straight line, dealing 220% Physical Damage and reducing Physical and Magic Defense of enemies by 13% for 5 seconds.\n\nEach added point grants +20% extra physical damage and reduces enemy defense by 0.5% more.",
    "cooldown": 75,
    "mana": 141,
    "values": {
     "damage": "220%",
     "hits": [
      "220%"
     ]
    }
   },
   "25": {
    "tooltip": "Slash forward in a straight line, dealing 700% Physical Damage and reducing Physical and Magic Defense of enemies by 25% for 5 seconds.\n\nEach added point grants +20% extra physical damage and reduces enemy defense by 0.5% more.",
    "cooldown": 75,
    "mana": 141,
    "values": {
     "damage": "700%",
     "hits": [
      "700%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Slash forward in a straight line, dealing 200% Physical Damage and reducing Physical and Magic Defense of enemies by 12.5% for 5 seconds.\n\nEach added point grants +20% extra physical damage and reduces enemy defense by 0.5% more.",
   "cooldown": 75,
   "mana": 141,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point grants +20% extra physical damage and reduces enemy defense by 0.5% more.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 20
    },
    {
     "base": 12.5,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Slash forward in a straight line, dealing [[200|20]]% Physical Damage and reducing Physical and Magic Defense of enemies by [[12.5|0.5]]% for 5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-sword-shield-break-the-line.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-hellknight-bloodthirster",
  "name": "Bloodthirster",
  "weapon": "two-handed-sword",
  "category": "passive",
  "subclass": "Hellknight",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Your successful basic attacks and abilities grant 5% Physical Defense and 5% Magical Defense per target; this effect stacks up to 25%. The gained defense bonus lasts for 3 seconds and is refreshed with new hits. Additionally, for every 5% missing health, you gain 2% increased Physical Damage."
   },
   "25": {
    "tooltip": "Your successful basic attacks and abilities grant 5% Physical Defense and 5% Magical Defense per target; this effect stacks up to 25%. The gained defense bonus lasts for 3 seconds and is refreshed with new hits. Additionally, for every 5% missing health, you gain 2% increased Physical Damage."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-hellknight-bloodthirster.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-cyclone-slash",
  "name": "Cyclone Slash",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Hellknight",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You spin forward, slashing your sword in a whirlwind, dealing 300% Physical Damage to all enemies you pass through or near.\n\nEach added point reduces the skill cooldown by 0.4 seconds.",
    "cooldown": 15.6,
    "mana": 56,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   },
   "25": {
    "tooltip": "You spin forward, slashing your sword in a whirlwind, dealing 300% Physical Damage to all enemies you pass through or near.\n\nEach added point reduces the skill cooldown by 0.4 seconds.",
    "cooldown": 6,
    "mana": 56,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You spin forward, slashing your sword in a whirlwind, dealing 300% Physical Damage to all enemies you pass through or near.\n\nEach added point reduces the skill cooldown by 0.4 seconds.",
   "cooldown": 16,
   "mana": 56,
   "values": {
    "damage": "300%",
    "hits": [
     "300%"
    ]
   }
  },
  "perPointText": "Each added point reduces the skill cooldown by 0.4 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.4
  },
  "template": "You spin forward, slashing your sword in a whirlwind, dealing 300% Physical Damage to all enemies you pass through or near.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-cyclone-slash.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-doomfall",
  "name": "Doomfall",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Hellknight",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You leap into the air and slam the ground, releasing 3 energy waves, each dealing 204% Physical Damage, and slowing enemies by 30% for 3 seconds.\n\nEach added point grants +4% additional Physical Damage to enemies.",
    "cooldown": 10,
    "mana": 65,
    "values": {
     "damage": "204%",
     "hits": [
      "204%"
     ]
    }
   },
   "25": {
    "tooltip": "You leap into the air and slam the ground, releasing 3 energy waves, each dealing 300% Physical Damage, and slowing enemies by 30% for 3 seconds.\n\nEach added point grants +4% additional Physical Damage to enemies.",
    "cooldown": 10,
    "mana": 65,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You leap into the air and slam the ground, releasing 3 energy waves, each dealing 200% Physical Damage, and slowing enemies by 30% for 3 seconds.\n\nEach added point grants +4% additional Physical Damage to enemies.",
   "cooldown": 10,
   "mana": 65,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point grants +4% additional Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 4
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You leap into the air and slam the ground, releasing 3 energy waves, each dealing [[200|4]]% Physical Damage, and slowing enemies by 30% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-doomfall.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-hellbringer",
  "name": "Hellbringer",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Hellknight",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You raise your greatsword high and strike the ground, unleashing a massive shockwave that knocks down enemies and deals 214% Physical Damage.\n\nEach added point grants +14% additional Physical Damage to enemies.",
    "cooldown": 13,
    "mana": 56,
    "values": {
     "damage": "214%",
     "hits": [
      "214%"
     ]
    }
   },
   "25": {
    "tooltip": "You raise your greatsword high and strike the ground, unleashing a massive shockwave that knocks down enemies and deals 550% Physical Damage.\n\nEach added point grants +14% additional Physical Damage to enemies.",
    "cooldown": 13,
    "mana": 56,
    "values": {
     "damage": "550%",
     "hits": [
      "550%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You raise your greatsword high and strike the ground, unleashing a massive shockwave that knocks down enemies and deals 200% Physical Damage.\n\nEach added point grants +14% additional Physical Damage to enemies.",
   "cooldown": 13,
   "mana": 56,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point grants +14% additional Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 14
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You raise your greatsword high and strike the ground, unleashing a massive shockwave that knocks down enemies and deals [[200|14]]% Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.9",
    "url": "https://store.steampowered.com/news/app/2294660/view/498346952550777580",
    "date": "2026-02-19"
   }
  ],
  "icon": "icons/skill-two-handed-sword-hellbringer.png",
  "history": [
   {
    "patch": "v1.0.0.9",
    "date": "2026-02-19",
    "text": "Knockdown moved to the first hit."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-frenzy",
  "name": "Frenzy",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Hellknight",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "For 7 seconds, you increase Life Steal, Physical Attack, Movement Speed, and Attack Speed by 10.6%; however, while in this mode, your Physical and Magic Defense are reduced by 15%.\n\nEach added point increases the positive effects by an additional 0.6%.",
    "cooldown": 15,
    "mana": 49,
    "values": {}
   },
   "25": {
    "tooltip": "For 7 seconds, you increase Life Steal, Physical Attack, Movement Speed, and Attack Speed by 25%; however, while in this mode, your Physical and Magic Defense are reduced by 15%.\n\nEach added point increases the positive effects by an additional 0.6%.",
    "cooldown": 15,
    "mana": 49,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "For 7 seconds, you increase Life Steal, Physical Attack, Movement Speed, and Attack Speed by 10%; however, while in this mode, your Physical and Magic Defense are reduced by 15%.\n\nEach added point increases the positive effects by an additional 0.6%.",
   "cooldown": 15,
   "mana": 49,
   "values": {}
  },
  "perPointText": "Each added point increases the positive effects by an additional 0.6%.",
  "scaling": {
   "values": [
    {
     "base": 10,
     "perPoint": 0.6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "For 7 seconds, you increase Life Steal, Physical Attack, Movement Speed, and Attack Speed by [[10|0.6]]%; however, while in this mode, your Physical and Magic Defense are reduced by 15%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch notes 2026-01-26",
    "url": "https://store.steampowered.com/news/app/2294660/view/525366013426928653",
    "date": "2026-01-26"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.30",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104781",
    "date": "2026-05-26"
   }
  ],
  "icon": "icons/skill-two-handed-sword-frenzy.png",
  "history": [
   {
    "patch": "notes 2026-01-26",
    "date": "2026-01-26",
    "text": "Fixed its damage, and the effect lasting less than 5 seconds."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Damage part removed. Can be used while moving."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Fixed cooldown sometimes not starting."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Crit chance removed. Cooldown 15 s. Scaling 0.8% to 0.6% per point."
   },
   {
    "patch": "v1.0.0.30",
    "date": "2026-05-26",
    "text": "Now +10% AP. Defense loss 20% to 15%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-fury-impact",
  "name": "Fury Impact",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Hellknight",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You strike the ground with your sword, creating an area explosion that deals 168% Physical Damage and inflicts Burn for 3 seconds, dealing 2.5% of enemies' Max HP per second.\n\nEach added point grants +8% additional Physical Damage to enemies.",
    "cooldown": 10,
    "mana": 70,
    "values": {
     "damage": "168%",
     "hits": [
      "168%"
     ]
    }
   },
   "25": {
    "tooltip": "You strike the ground with your sword, creating an area explosion that deals 360% Physical Damage and inflicts Burn for 3 seconds, dealing 2.5% of enemies' Max HP per second.\n\nEach added point grants +8% additional Physical Damage to enemies.",
    "cooldown": 10,
    "mana": 70,
    "values": {
     "damage": "360%",
     "hits": [
      "360%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You strike the ground with your sword, creating an area explosion that deals 160% Physical Damage and inflicts Burn for 3 seconds, dealing 2.5% of enemies' Max HP per second.\n\nEach added point grants +8% additional Physical Damage to enemies.",
   "cooldown": 10,
   "mana": 70,
   "values": {
    "damage": "160%",
    "hits": [
     "160%"
    ]
   }
  },
  "perPointText": "Each added point grants +8% additional Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 160,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You strike the ground with your sword, creating an area explosion that deals [[160|8]]% Physical Damage and inflicts Burn for 3 seconds, dealing 2.5% of enemies' Max HP per second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-two-handed-sword-fury-impact.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Bleed damage on creatures reduced (amount not published)."
   }
  ],
  "issues": [
   {
    "text": "Its damage over time is weaker on creatures since v1.0.0.29. The tooltip shows only one value (2.5% Max HP per second) and no PvE reduction. The patch calls it bleed, the tooltip calls it burn.",
    "source": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "kind": "official",
    "date": "2026-05-25"
   }
  ],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-last-stand",
  "name": "Last Stand",
  "weapon": "two-handed-sword",
  "category": "ultimate",
  "subclass": "Hellknight",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "When activated, gain a shield equal to 0.5% of your missing HP for every 1% missing. Then release destructive energy chains that pull nearby enemies toward you, dealing 213% Physical Damage and stunning for 2 second.\n\nEach added point grants +13% extra Physical Damage to enemies.",
    "cooldown": 40,
    "mana": 156,
    "values": {
     "damage": "213%",
     "hits": [
      "213%"
     ]
    }
   },
   "25": {
    "tooltip": "When activated, gain a shield equal to 0.5% of your missing HP for every 1% missing. Then release destructive energy chains that pull nearby enemies toward you, dealing 525% Physical Damage and stunning for 2 second.\n\nEach added point grants +13% extra Physical Damage to enemies.",
    "cooldown": 40,
    "mana": 156,
    "values": {
     "damage": "525%",
     "hits": [
      "525%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "When activated, gain a shield equal to 0.5% of your missing HP for every 1% missing. Then release destructive energy chains that pull nearby enemies toward you, dealing 200% Physical Damage and stunning for 2 second.\n\nEach added point grants +13% extra Physical Damage to enemies.",
   "cooldown": 40,
   "mana": 156,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point grants +13% extra Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 13
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "When activated, gain a shield equal to 0.5% of your missing HP for every 1% missing. Then release destructive energy chains that pull nearby enemies toward you, dealing [[200|13]]% Physical Damage and stunning for 2 second.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "conflicts": [
   {
    "field": "shield per 1% missing HP",
    "values": [
     {
      "value": 0.5,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 0.25,
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible."
   }
  ],
  "icon": "icons/skill-two-handed-sword-last-stand.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Shield 0.5% to 0.25%. Cooldown 40 s. Damage per point 25% to 13%."
   }
  ],
  "issues": []
 },
 {
  "id": "two-handed-sword-duelist-sword-discipline",
  "name": "Sword Discipline",
  "weapon": "two-handed-sword",
  "category": "passive",
  "subclass": "Duelist",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each skill use grants 1 stack, up to a maximum of 6 stacks; when performing a basic attack, you consume 1 stack to gain a shield equal to 30% of your Physical AP. Stacks expire if unused for 10 seconds."
   },
   "25": {
    "tooltip": "Each skill use grants 1 stack, up to a maximum of 6 stacks; when performing a basic attack, you consume 1 stack to gain a shield equal to 30% of your Physical AP. Stacks expire if unused for 10 seconds."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-duelist-sword-discipline.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-razor-echo",
  "name": "Razor Echo",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Duelist",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You dash quickly toward the target direction; if this skill hits an enemy, it deals 220% Physical Damage and can be used repeatedly for 4 seconds (at most once per second). If it misses, it goes on normal cooldown. Each successful hit grants +5% Critical Chance (up to +25%).\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 16.7,
    "mana": 54,
    "values": {
     "damage": "220%",
     "hits": [
      "220%"
     ]
    }
   },
   "25": {
    "tooltip": "You dash quickly toward the target direction; if this skill hits an enemy, it deals 220% Physical Damage and can be used repeatedly for 4 seconds (at most once per second). If it misses, it goes on normal cooldown. Each successful hit grants +5% Critical Chance (up to +25%).\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 9.5,
    "mana": 54,
    "values": {
     "damage": "220%",
     "hits": [
      "220%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You dash quickly toward the target direction; if this skill hits an enemy, it deals 220% Physical Damage and can be used repeatedly for 4 seconds (at most once per second). If it misses, it goes on normal cooldown. Each successful hit grants +5% Critical Chance (up to +25%).\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
   "cooldown": 17,
   "mana": 54,
   "values": {
    "damage": "220%",
    "hits": [
     "220%"
    ]
   }
  },
  "perPointText": "Each added point reduces the skill cooldown by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "You dash quickly toward the target direction; if this skill hits an enemy, it deals 220% Physical Damage and can be used repeatedly for 4 seconds (at most once per second). If it misses, it goes on normal cooldown. Each successful hit grants +5% Critical Chance (up to +25%).",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.3",
    "url": "https://store.steampowered.com/news/app/2294660/view/533248581509841692",
    "date": "2026-02-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-two-handed-sword-razor-echo.png",
  "history": [
   {
    "patch": "v1.0.0.3",
    "date": "2026-02-08",
    "text": "Fixed cooldown not triggering correctly."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Cooldown +7 s."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Cooldown -5 s."
   }
  ],
  "issues": [
   {
    "text": "A player claimed it dealt 1100% Physical Damage instantly (v1.0.0.24 comments, April 2026). Five hits of 220% add up to 1100%, so this fits the repeat use and not a wrong number. Cooldown has changed twice since.",
    "source": "https://steamcommunity.com/app/2294660/eventcomments/803470629752903800/",
    "kind": "player",
    "date": "2026-04"
   }
  ],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-sword-dance",
  "name": "Sword Dance",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Duelist",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Performs three consecutive strikes dealing 130% / 130% / 169% Physical Damage.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 14.7,
    "mana": 54,
    "values": {
     "damage": "169%",
     "hits": [
      "169%"
     ]
    }
   },
   "25": {
    "tooltip": "Performs three consecutive strikes dealing 130% / 130% / 169% Physical Damage.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 7.5,
    "mana": 54,
    "values": {
     "damage": "169%",
     "hits": [
      "169%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Performs three consecutive strikes dealing 130% / 130% / 169% Physical Damage.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
   "cooldown": 15,
   "mana": 54,
   "values": {
    "damage": "169%",
    "hits": [
     "169%"
    ]
   }
  },
  "perPointText": "Each added point reduces the skill cooldown by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "Performs three consecutive strikes dealing 130% / 130% / 169% Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-two-handed-sword-sword-dance.png",
  "history": [
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Damage +30%."
   }
  ],
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "two-handed-sword-retaliation",
  "name": "Retaliation",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Duelist",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You brace yourself and sense an incoming attack. If you successfully counter the first strike, gain +11% Physical Attack, +11% Movement Speed, and +11% Attack Speed for 5 seconds.\n\nEach added point increases these bonuses by +1%.",
    "cooldown": 17,
    "mana": 48,
    "values": {}
   },
   "25": {
    "tooltip": "You brace yourself and sense an incoming attack. If you successfully counter the first strike, gain +35% Physical Attack, +35% Movement Speed, and +35% Attack Speed for 5 seconds.\n\nEach added point increases these bonuses by +1%.",
    "cooldown": 17,
    "mana": 48,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "You brace yourself and sense an incoming attack. If you successfully counter the first strike, gain +10% Physical Attack, +10% Movement Speed, and +10% Attack Speed for 5 seconds.\n\nEach added point increases these bonuses by +1%.",
   "cooldown": 17,
   "mana": 48,
   "values": {}
  },
  "perPointText": "Each added point increases these bonuses by +1%.",
  "scaling": {
   "values": [
    {
     "base": 10,
     "perPoint": 1
    },
    {
     "base": 10,
     "perPoint": 1
    },
    {
     "base": 10,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You brace yourself and sense an incoming attack. If you successfully counter the first strike, gain +[[10|1]]% Physical Attack, +[[10|1]]% Movement Speed, and +[[10|1]]% Attack Speed for 5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-retaliation.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-light-burst",
  "name": "Light Burst",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Duelist",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You raise your sword into the air, creating an energy blast. It deals 156% Physical Damage to all enemies in the area and stuns them for 2 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "156%",
     "hits": [
      "156%"
     ]
    }
   },
   "25": {
    "tooltip": "You raise your sword into the air, creating an energy blast. It deals 300% Physical Damage to all enemies in the area and stuns them for 2 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You raise your sword into the air, creating an energy blast. It deals 150% Physical Damage to all enemies in the area and stuns them for 2 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies.",
   "cooldown": 11,
   "mana": 50,
   "values": {
    "damage": "150%",
    "hits": [
     "150%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 6% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You raise your sword into the air, creating an energy blast. It deals [[150|6]]% Physical Damage to all enemies in the area and stuns them for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-light-burst.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-brave-dash",
  "name": "Brave Dash",
  "weapon": "two-handed-sword",
  "category": "active",
  "subclass": "Duelist",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dash a short distance forward and gain a shield equal to 100% of your Physical Attack.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 12.7,
    "mana": 65,
    "values": {}
   },
   "25": {
    "tooltip": "Dash a short distance forward and gain a shield equal to 100% of your Physical Attack.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
    "cooldown": 5.5,
    "mana": 65,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Dash a short distance forward and gain a shield equal to 100% of your Physical Attack.\n\nEach added point reduces the skill cooldown by 0.3 seconds.",
   "cooldown": 13,
   "mana": 65,
   "values": {}
  },
  "perPointText": "Each added point reduces the skill cooldown by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "Dash a short distance forward and gain a shield equal to 100% of your Physical Attack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-brave-dash.png",
  "issues": []
 },
 {
  "id": "two-handed-sword-final-verdict",
  "name": "Final Verdict",
  "weapon": "two-handed-sword",
  "category": "ultimate",
  "subclass": "Duelist",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "A massive sword descends from the sky, striking the target area. Deals 220% Physical Damage to enemies at the center and instantly executes enemy players below 20% HP. Others take 120% Physical Damage. Restores +5% HP per second to you and nearby allies.\n\nEach added point grants +20% extra Physical Damage to enemies.",
    "cooldown": 75,
    "mana": 136,
    "values": {
     "damage": "220% + 120%",
     "hits": [
      "220%",
      "120%"
     ]
    }
   },
   "25": {
    "tooltip": "A massive sword descends from the sky, striking the target area. Deals 700% Physical Damage to enemies at the center and instantly executes enemy players below 20% HP. Others take 120% Physical Damage. Restores +5% HP per second to you and nearby allies.\n\nEach added point grants +20% extra Physical Damage to enemies.",
    "cooldown": 75,
    "mana": 136,
    "values": {
     "damage": "700% + 120%",
     "hits": [
      "700%",
      "120%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "A massive sword descends from the sky, striking the target area. Deals 200% Physical Damage to enemies at the center and instantly executes enemy players below 20% HP. Others take 120% Physical Damage. Restores +5% HP per second to you and nearby allies.\n\nEach added point grants +20% extra Physical Damage to enemies.",
   "cooldown": 75,
   "mana": 136,
   "values": {
    "damage": "200% + 120%",
    "hits": [
     "200%",
     "120%"
    ]
   }
  },
  "perPointText": "Each added point grants +20% extra Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 20
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "A massive sword descends from the sky, striking the target area. Deals [[200|20]]% Physical Damage to enemies at the center and instantly executes enemy players below 20% HP. Others take 120% Physical Damage. Restores +5% HP per second to you and nearby allies.",
  "computed": true,
  "notes": [
   "The tooltip does not say whether the extra 20% per point also applies to the 120% outer hit. Only the centre hit is scaled here."
  ],
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-two-handed-sword-final-verdict.png",
  "issues": []
 },
 {
  "id": "spear-lance-master-battle-rhythm",
  "name": "Battle Rhythm",
  "weapon": "spear",
  "category": "passive",
  "subclass": "Lance Master",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each of your basic attacks reduces the cooldown of your abilities by 1 second."
   },
   "25": {
    "tooltip": "Each of your basic attacks reduces the cooldown of your abilities by 1 second."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-spear-lance-master-battle-rhythm.png",
  "issues": []
 },
 {
  "id": "spear-rule",
  "name": "Rule",
  "weapon": "spear",
  "category": "active",
  "subclass": "Lance Master",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You throw your spear into the sky and then teleport to it, landing with devastating force. Upon impact, you deal 256% Physical Damage to nearby enemies, slowing them by 90% for 3 seconds and reducing their Defense by 8% for 4 seconds.\n\nEach added point deals an additional 6% Physical Damage and further reduces enemy Defense by 0.5%.",
    "cooldown": 12,
    "mana": 45,
    "values": {
     "damage": "256%",
     "hits": [
      "256%"
     ]
    }
   },
   "25": {
    "tooltip": "You throw your spear into the sky and then teleport to it, landing with devastating force. Upon impact, you deal 400% Physical Damage to nearby enemies, slowing them by 90% for 3 seconds and reducing their Defense by 20% for 4 seconds.\n\nEach added point deals an additional 6% Physical Damage and further reduces enemy Defense by 0.5%.",
    "cooldown": 12,
    "mana": 45,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You throw your spear into the sky and then teleport to it, landing with devastating force. Upon impact, you deal 250% Physical Damage to nearby enemies, slowing them by 90% for 3 seconds and reducing their Defense by 7.5% for 4 seconds.\n\nEach added point deals an additional 6% Physical Damage and further reduces enemy Defense by 0.5%.",
   "cooldown": 12,
   "mana": 45,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 6% Physical Damage and further reduces enemy Defense by 0.5%.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 6
    },
    {
     "base": 7.5,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You throw your spear into the sky and then teleport to it, landing with devastating force. Upon impact, you deal [[250|6]]% Physical Damage to nearby enemies, slowing them by 90% for 3 seconds and reducing their Defense by [[7.5|0.5]]% for 4 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.12",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396502",
    "date": "2026-02-27"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-spear-rule.png",
  "history": [
   {
    "patch": "v1.0.0.12",
    "date": "2026-02-27",
    "text": "Cooldown timing on cancel adjusted."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Fixed getting stuck on the target."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base damage 200% to 250%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-spearfall",
  "name": "Spearfall",
  "weapon": "spear",
  "category": "active",
  "subclass": "Lance Master",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You summon a spear from the sky; upon impact, the shockwave deals 256% Physical Damage to enemies in the area, slowing them by 50% for 3 seconds and applying Heavy Wound, reducing healing received by 50%.\n\nEach added point deals an additional 6% Physical Damage.",
    "cooldown": 10,
    "mana": 45,
    "values": {
     "damage": "256%",
     "hits": [
      "256%"
     ]
    }
   },
   "25": {
    "tooltip": "You summon a spear from the sky; upon impact, the shockwave deals 400% Physical Damage to enemies in the area, slowing them by 50% for 3 seconds and applying Heavy Wound, reducing healing received by 50%.\n\nEach added point deals an additional 6% Physical Damage.",
    "cooldown": 10,
    "mana": 45,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You summon a spear from the sky; upon impact, the shockwave deals 250% Physical Damage to enemies in the area, slowing them by 50% for 3 seconds and applying Heavy Wound, reducing healing received by 50%.\n\nEach added point deals an additional 6% Physical Damage.",
   "cooldown": 10,
   "mana": 45,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 6% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You summon a spear from the sky; upon impact, the shockwave deals [[250|6]]% Physical Damage to enemies in the area, slowing them by 50% for 3 seconds and applying Heavy Wound, reducing healing received by 50%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-spear-spearfall.png",
  "history": [
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Area +20%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base damage 200% to 250%."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Slow 30% to 50%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-mirage",
  "name": "Mirage",
  "weapon": "spear",
  "category": "active",
  "subclass": "Lance Master",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You leave a clone at your current location and leap backward; the clone rapidly spins its spear, blocking incoming abilities, dealing 230% Physical Damage and applying a Bleed stack to enemies. When activated, your character also gains 21.6% movement speed for 3 seconds and immunity to negative effects for 1 second.\n\nEach added point reduces the skill's cooldown by 0.4 seconds and increases movement speed by 1.6%.",
    "cooldown": 16.6,
    "mana": 55,
    "values": {
     "damage": "230%",
     "hits": [
      "230%"
     ]
    }
   },
   "25": {
    "tooltip": "You leave a clone at your current location and leap backward; the clone rapidly spins its spear, blocking incoming abilities, dealing 230% Physical Damage and applying a Bleed stack to enemies. When activated, your character also gains 60% movement speed for 3 seconds and immunity to negative effects for 1 second.\n\nEach added point reduces the skill's cooldown by 0.4 seconds and increases movement speed by 1.6%.",
    "cooldown": 7,
    "mana": 55,
    "values": {
     "damage": "230%",
     "hits": [
      "230%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You leave a clone at your current location and leap backward; the clone rapidly spins its spear, blocking incoming abilities, dealing 230% Physical Damage and applying a Bleed stack to enemies. When activated, your character also gains 20% movement speed for 3 seconds and immunity to negative effects for 1 second.\n\nEach added point reduces the skill's cooldown by 0.4 seconds and increases movement speed by 1.6%.",
   "cooldown": 17,
   "mana": 55,
   "values": {
    "damage": "230%",
    "hits": [
     "230%"
    ]
   }
  },
  "perPointText": "Each added point reduces the skill's cooldown by 0.4 seconds and increases movement speed by 1.6%.",
  "scaling": {
   "values": [
    {
     "base": 20,
     "perPoint": 1.6
    }
   ],
   "cooldownPerPoint": -0.4
  },
  "template": "You leave a clone at your current location and leap backward; the clone rapidly spins its spear, blocking incoming abilities, dealing 230% Physical Damage and applying a Bleed stack to enemies. When activated, your character also gains [[20|1.6]]% movement speed for 3 seconds and immunity to negative effects for 1 second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-spear-mirage.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Bleed now applies. Move speed per point 0.4% to 1.6%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "1 s immunity to negative effects."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base damage 200% to 230%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-aerial-onslaught",
  "name": "Aerial Onslaught",
  "weapon": "spear",
  "category": "active",
  "subclass": "Lance Master",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You spin midair and slam into the ground, dealing 308% Physical Damage and ignoring 20.4% of enemy armor.\n\nEach point deals an additional 8% Physical Damage and ignores an extra 0.4% armor.",
    "cooldown": 13,
    "mana": 63,
    "values": {
     "damage": "308%",
     "hits": [
      "308%"
     ]
    }
   },
   "25": {
    "tooltip": "You spin midair and slam into the ground, dealing 500% Physical Damage and ignoring 30% of enemy armor.\n\nEach point deals an additional 8% Physical Damage and ignores an extra 0.4% armor.",
    "cooldown": 13,
    "mana": 63,
    "values": {
     "damage": "500%",
     "hits": [
      "500%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You spin midair and slam into the ground, dealing 300% Physical Damage and ignoring 20% of enemy armor.\n\nEach point deals an additional 8% Physical Damage and ignores an extra 0.4% armor.",
   "cooldown": 13,
   "mana": 63,
   "values": {
    "damage": "300%",
    "hits": [
     "300%"
    ]
   }
  },
  "perPointText": "Each point deals an additional 8% Physical Damage and ignores an extra 0.4% armor.",
  "scaling": {
   "values": [
    {
     "base": 300,
     "perPoint": 8
    },
    {
     "base": 20,
     "perPoint": 0.4
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You spin midair and slam into the ground, dealing [[300|8]]% Physical Damage and ignoring [[20|0.4]]% of enemy armor.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.27",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231077844812521",
    "date": "2026-05-02"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-spear-aerial-onslaught.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Speed +40%."
   },
   {
    "patch": "v1.0.0.27",
    "date": "2026-05-02",
    "text": "Fixed the final hit sometimes dealing no damage."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Armor penetration 10% to 20%. Damage 200% to 300%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-face-off",
  "name": "Face-Off",
  "weapon": "spear",
  "category": "active",
  "subclass": "Lance Master",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Charge forward and strike in a wide area, dealing 256% Physical Damage and gaining a shield equal to 200% of your Physical Attack.\n\nEach added point deals an additional 6% Physical Damage.",
    "cooldown": 12,
    "mana": 53,
    "values": {
     "damage": "256%",
     "hits": [
      "256%"
     ]
    }
   },
   "25": {
    "tooltip": "Charge forward and strike in a wide area, dealing 400% Physical Damage and gaining a shield equal to 200% of your Physical Attack.\n\nEach added point deals an additional 6% Physical Damage.",
    "cooldown": 12,
    "mana": 53,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Charge forward and strike in a wide area, dealing 250% Physical Damage and gaining a shield equal to 200% of your Physical Attack.\n\nEach added point deals an additional 6% Physical Damage.",
   "cooldown": 12,
   "mana": 53,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 6% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Charge forward and strike in a wide area, dealing [[250|6]]% Physical Damage and gaining a shield equal to 200% of your Physical Attack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-spear-face-off.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Throw distance +25%, area +20%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Fixed getting stuck on the target."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base damage 200% to 250%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-dragons-fury",
  "name": "Dragon's Fury",
  "weapon": "spear",
  "category": "ultimate",
  "subclass": "Lance Master",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Swing your spear widely, dealing 320% Physical Damage to all enemies hit and applying Heavy Wound, reducing healing by 50%. Ignores 25% of enemy armor.\n\nEach added point deals an additional 20% Physical Damage.",
    "cooldown": 70,
    "mana": 156,
    "values": {
     "damage": "320%",
     "hits": [
      "320%"
     ]
    }
   },
   "25": {
    "tooltip": "Swing your spear widely, dealing 800% Physical Damage to all enemies hit and applying Heavy Wound, reducing healing by 50%. Ignores 25% of enemy armor.\n\nEach added point deals an additional 20% Physical Damage.",
    "cooldown": 70,
    "mana": 156,
    "values": {
     "damage": "800%",
     "hits": [
      "800%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Swing your spear widely, dealing 300% Physical Damage to all enemies hit and applying Heavy Wound, reducing healing by 50%. Ignores 25% of enemy armor.\n\nEach added point deals an additional 20% Physical Damage.",
   "cooldown": 70,
   "mana": 156,
   "values": {
    "damage": "300%",
    "hits": [
     "300%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 20% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 300,
     "perPoint": 20
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Swing your spear widely, dealing [[300|20]]% Physical Damage to all enemies hit and applying Heavy Wound, reducing healing by 50%. Ignores 25% of enemy armor.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-spear-dragons-fury.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Cooldown 85 s to 70 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-legionnaire-equilibrium",
  "name": "Equilibrium",
  "weapon": "spear",
  "category": "passive",
  "subclass": "Legionnaire",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "While your health is above 60%, the damage you deal is increased by 20%; while your health is below 60%, the damage you take is reduced by 20%."
   },
   "25": {
    "tooltip": "While your health is above 60%, the damage you deal is increased by 20%; while your health is below 60%, the damage you take is reduced by 20%."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.7",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994159",
    "date": "2026-02-15"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-spear-legionnaire-equilibrium.png",
  "history": [
   {
    "patch": "v1.0.0.7",
    "date": "2026-02-15",
    "text": "Fixed working inconsistently."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "HP threshold 40% to 60%."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Damage increase and damage reduction 30% to 20%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-spear-shot",
  "name": "Spear Shot",
  "weapon": "spear",
  "category": "active",
  "subclass": "Legionnaire",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Aim and throw your spear; it deals 207% Physical Damage to the target and slows them by 90% for 2 second. If the target's HP is below 25%, this attack is a guaranteed critical hit.\n\nEach added point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 11.8,
    "mana": 55,
    "values": {
     "damage": "207%",
     "hits": [
      "207%"
     ]
    }
   },
   "25": {
    "tooltip": "Aim and throw your spear; it deals 375% Physical Damage to the target and slows them by 90% for 2 second. If the target's HP is below 25%, this attack is a guaranteed critical hit.\n\nEach added point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 7,
    "mana": 55,
    "values": {
     "damage": "375%",
     "hits": [
      "375%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Aim and throw your spear; it deals 200% Physical Damage to the target and slows them by 90% for 2 second. If the target's HP is below 25%, this attack is a guaranteed critical hit.\n\nEach added point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
   "cooldown": 12,
   "mana": 55,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Aim and throw your spear; it deals [[200|7]]% Physical Damage to the target and slows them by 90% for 2 second. If the target's HP is below 25%, this attack is a guaranteed critical hit.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-spear-spear-shot.png",
  "issues": []
 },
 {
  "id": "spear-no-quarter",
  "name": "No Quarter",
  "weapon": "spear",
  "category": "active",
  "subclass": "Legionnaire",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You step back and deliver a powerful kick to your target, dealing 196% Physical Damage to enemies in a cone and knocking down the frontmost one. Reduces affected enemies' Physical Defense by 20.4%.\n\nEach point adds +6% Physical Damage, reduces cooldown by 0.2s, and lowers enemy Defense by an extra 0.4%.",
    "cooldown": 14.8,
    "mana": 65,
    "values": {
     "damage": "196%",
     "hits": [
      "196%"
     ]
    }
   },
   "25": {
    "tooltip": "You step back and deliver a powerful kick to your target, dealing 340% Physical Damage to enemies in a cone and knocking down the frontmost one. Reduces affected enemies' Physical Defense by 30%.\n\nEach point adds +6% Physical Damage, reduces cooldown by 0.2s, and lowers enemy Defense by an extra 0.4%.",
    "cooldown": 10,
    "mana": 65,
    "values": {
     "damage": "340%",
     "hits": [
      "340%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You step back and deliver a powerful kick to your target, dealing 190% Physical Damage to enemies in a cone and knocking down the frontmost one. Reduces affected enemies' Physical Defense by 20%.\n\nEach point adds +6% Physical Damage, reduces cooldown by 0.2s, and lowers enemy Defense by an extra 0.4%.",
   "cooldown": 15,
   "mana": 65,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each point adds +6% Physical Damage, reduces cooldown by 0.2s, and lowers enemy Defense by an extra 0.4%.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 6
    },
    {
     "base": 20,
     "perPoint": 0.4
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "You step back and deliver a powerful kick to your target, dealing [[190|6]]% Physical Damage to enemies in a cone and knocking down the frontmost one. Reduces affected enemies' Physical Defense by [[20|0.4]]%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.12",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396502",
    "date": "2026-02-27"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   }
  ],
  "icon": "icons/skill-spear-no-quarter.png",
  "history": [
   {
    "patch": "v1.0.0.12",
    "date": "2026-02-27",
    "text": "Fixed the knockdown sometimes failing."
   },
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Speed +40%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-ruthless-dive",
  "name": "Ruthless Dive",
  "weapon": "spear",
  "category": "active",
  "subclass": "Legionnaire",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You leap forward and strike the ground with your spear, creating a shockwave that deals 196% Physical Damage.\n\nEach added point deals an additional 6% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 13.8,
    "mana": 62,
    "values": {
     "damage": "196%",
     "hits": [
      "196%"
     ]
    }
   },
   "25": {
    "tooltip": "You leap forward and strike the ground with your spear, creating a shockwave that deals 340% Physical Damage.\n\nEach added point deals an additional 6% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 9,
    "mana": 62,
    "values": {
     "damage": "340%",
     "hits": [
      "340%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You leap forward and strike the ground with your spear, creating a shockwave that deals 190% Physical Damage.\n\nEach added point deals an additional 6% Physical Damage and reduces cooldown by 0.2 seconds.",
   "cooldown": 14,
   "mana": 62,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 6% Physical Damage and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "You leap forward and strike the ground with your spear, creating a shockwave that deals [[190|6]]% Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-spear-ruthless-dive.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Range +25%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Crowd control 2 s to 1.25 s."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "No longer stuns."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-supreme-force",
  "name": "Supreme Force",
  "weapon": "spear",
  "category": "active",
  "subclass": "Legionnaire",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Strike the ground with your spear, dealing 197% Physical Damage and gaining +25% Defense for 7 seconds.\n\nEach point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 13.8,
    "mana": 72,
    "values": {
     "damage": "197%",
     "hits": [
      "197%"
     ]
    }
   },
   "25": {
    "tooltip": "Strike the ground with your spear, dealing 365% Physical Damage and gaining +25% Defense for 7 seconds.\n\nEach point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
    "cooldown": 9,
    "mana": 72,
    "values": {
     "damage": "365%",
     "hits": [
      "365%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Strike the ground with your spear, dealing 190% Physical Damage and gaining +25% Defense for 7 seconds.\n\nEach point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
   "cooldown": 14,
   "mana": 72,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each point deals an additional 7% Physical Damage and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Strike the ground with your spear, dealing [[190|7]]% Physical Damage and gaining +25% Defense for 7 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   }
  ],
  "icon": "icons/skill-spear-supreme-force.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Speed +40%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-lance-cyclone",
  "name": "Lance Cyclone",
  "weapon": "spear",
  "category": "active",
  "subclass": "Legionnaire",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You spin your spear, pulling nearby enemies toward you and slowing them by 30% for 3 seconds, then slam your spear into the ground to deal 196% Physical Damage to everyone around you. Additionally, you reduce the targets' Physical Defense by 10.4% for 4 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies, reduces the skill's cooldown by 0.3 seconds, and further reduces Physical Defense by 0.4%.",
    "cooldown": 17.7,
    "mana": 72,
    "values": {
     "damage": "196%",
     "hits": [
      "196%"
     ]
    }
   },
   "25": {
    "tooltip": "You spin your spear, pulling nearby enemies toward you and slowing them by 30% for 3 seconds, then slam your spear into the ground to deal 340% Physical Damage to everyone around you. Additionally, you reduce the targets' Physical Defense by 20% for 4 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies, reduces the skill's cooldown by 0.3 seconds, and further reduces Physical Defense by 0.4%.",
    "cooldown": 10.5,
    "mana": 72,
    "values": {
     "damage": "340%",
     "hits": [
      "340%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You spin your spear, pulling nearby enemies toward you and slowing them by 30% for 3 seconds, then slam your spear into the ground to deal 190% Physical Damage to everyone around you. Additionally, you reduce the targets' Physical Defense by 10% for 4 seconds.\n\nEach added point grants an additional 6% Physical Damage to enemies, reduces the skill's cooldown by 0.3 seconds, and further reduces Physical Defense by 0.4%.",
   "cooldown": 18,
   "mana": 72,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 6% Physical Damage to enemies, reduces the skill's cooldown by 0.3 seconds, and further reduces Physical Defense by 0.4%.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 6
    },
    {
     "base": 10,
     "perPoint": 0.4
    }
   ],
   "cooldownPerPoint": -0.3
  },
  "template": "You spin your spear, pulling nearby enemies toward you and slowing them by 30% for 3 seconds, then slam your spear into the ground to deal [[190|6]]% Physical Damage to everyone around you. Additionally, you reduce the targets' Physical Defense by [[10|0.4]]% for 4 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-spear-lance-cyclone.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Speed +35%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Area +20%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "spear-pollice-verso",
  "name": "Pollice Verso",
  "weapon": "spear",
  "category": "ultimate",
  "subclass": "Legionnaire",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summon a massive spear from the ground, dealing 320% Physical Damage to all enemies in the area and executing enemy players with HP below 15%.\n\nEach added point deals an additional 20% Physical Damage.",
    "cooldown": 80,
    "mana": 163,
    "values": {
     "damage": "320%",
     "hits": [
      "320%"
     ]
    }
   },
   "25": {
    "tooltip": "Summon a massive spear from the ground, dealing 800% Physical Damage to all enemies in the area and executing enemy players with HP below 15%.\n\nEach added point deals an additional 20% Physical Damage.",
    "cooldown": 80,
    "mana": 163,
    "values": {
     "damage": "800%",
     "hits": [
      "800%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summon a massive spear from the ground, dealing 300% Physical Damage to all enemies in the area and executing enemy players with HP below 15%.\n\nEach added point deals an additional 20% Physical Damage.",
   "cooldown": 80,
   "mana": 163,
   "values": {
    "damage": "300%",
    "hits": [
     "300%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 20% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 300,
     "perPoint": 20
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summon a massive spear from the ground, dealing [[300|20]]% Physical Damage to all enemies in the area and executing enemy players with HP below 15%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-spear-pollice-verso.png",
  "issues": []
 },
 {
  "id": "dual-axe-berserker-fury",
  "name": "Fury",
  "weapon": "dual-axe",
  "category": "passive",
  "subclass": "Berserker",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Your dealt damage increases by 0.5% for each 1% of missing HP."
   },
   "25": {
    "tooltip": "Your dealt damage increases by 0.5% for each 1% of missing HP."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-axe-berserker-fury.png",
  "issues": []
 },
 {
  "id": "dual-axe-axe-throw",
  "name": "Axe Throw",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Berserker",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Throw your axe forward, dealing 108% Physical Damage to the target hit and slowing them by 30% for 3 seconds. Also reduces the target's Physical Defense by 10% for 5 seconds. If the axe hits, the cooldown of this skill is reduced by 50%.\n\nEach added point deals +8% additional physical damage to the enemy.",
    "cooldown": 10,
    "mana": 76,
    "values": {
     "damage": "108%",
     "hits": [
      "108%"
     ]
    }
   },
   "25": {
    "tooltip": "Throw your axe forward, dealing 300% Physical Damage to the target hit and slowing them by 30% for 3 seconds. Also reduces the target's Physical Defense by 10% for 5 seconds. If the axe hits, the cooldown of this skill is reduced by 50%.\n\nEach added point deals +8% additional physical damage to the enemy.",
    "cooldown": 10,
    "mana": 76,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Throw your axe forward, dealing 100% Physical Damage to the target hit and slowing them by 30% for 3 seconds. Also reduces the target's Physical Defense by 10% for 5 seconds. If the axe hits, the cooldown of this skill is reduced by 50%.\n\nEach added point deals +8% additional physical damage to the enemy.",
   "cooldown": 10,
   "mana": 76,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each added point deals +8% additional physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Throw your axe forward, dealing [[100|8]]% Physical Damage to the target hit and slowing them by 30% for 3 seconds. Also reduces the target's Physical Defense by 10% for 5 seconds. If the axe hits, the cooldown of this skill is reduced by 50%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-axe-axe-throw.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Throw speed +50%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-berserk",
  "name": "Berserk",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Berserker",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "When you block a direct attack or skill hit, gain 40% movement speed for 5 seconds and immunity to negative effects.\n\nEach added point reduces the cooldown of this skill by 0.3 seconds.",
    "cooldown": 21.7,
    "mana": 63,
    "values": {}
   },
   "25": {
    "tooltip": "When you block a direct attack or skill hit, gain 40% movement speed for 5 seconds and immunity to negative effects.\n\nEach added point reduces the cooldown of this skill by 0.3 seconds.",
    "cooldown": 14.5,
    "mana": 63,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "When you block a direct attack or skill hit, gain 40% movement speed for 5 seconds and immunity to negative effects.\n\nEach added point reduces the cooldown of this skill by 0.3 seconds.",
   "cooldown": 22,
   "mana": 63,
   "values": {}
  },
  "perPointText": "Each added point reduces the cooldown of this skill by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "When you block a direct attack or skill hit, gain 40% movement speed for 5 seconds and immunity to negative effects.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-axe-berserk.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Stance +1 s. Move speed 30% to 50%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown 22 s. Duration 7 s to 5 s. Move speed 50% to 40%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-slaughter",
  "name": "Slaughter",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Berserker",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You leap into the air and spin, dealing 108% physical damage to enemies. Slows enemies by 30% for 2 seconds.\n\nEach added point grants an additional 8% physical damage to the enemy.",
    "cooldown": 10,
    "mana": 70,
    "values": {
     "damage": "108%",
     "hits": [
      "108%"
     ]
    }
   },
   "25": {
    "tooltip": "You leap into the air and spin, dealing 300% physical damage to enemies. Slows enemies by 30% for 2 seconds.\n\nEach added point grants an additional 8% physical damage to the enemy.",
    "cooldown": 10,
    "mana": 70,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You leap into the air and spin, dealing 100% physical damage to enemies. Slows enemies by 30% for 2 seconds.\n\nEach added point grants an additional 8% physical damage to the enemy.",
   "cooldown": 10,
   "mana": 70,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 8% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You leap into the air and spin, dealing [[100|8]]% physical damage to enemies. Slows enemies by 30% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-axe-slaughter.png",
  "history": [
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Slows by 30% for 2 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-battle-roar",
  "name": "Battle Roar",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Berserker",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You deal 50% physical damage to nearby targets. For 8 seconds, you gain 11% attack speed and a shield equal to 11% of your maximum health; during this time, you gain 3% critical chance and 3% critical damage per second (max 24%), but your physical and magical defense are reduced by 15%.\n\nEach added point grants an additional 1% attack speed and a shield equal to 1% of your maximum health.",
    "cooldown": 6,
    "mana": 63,
    "values": {
     "damage": "50%",
     "hits": [
      "50%"
     ]
    }
   },
   "25": {
    "tooltip": "You deal 50% physical damage to nearby targets. For 8 seconds, you gain 35% attack speed and a shield equal to 35% of your maximum health; during this time, you gain 3% critical chance and 3% critical damage per second (max 24%), but your physical and magical defense are reduced by 15%.\n\nEach added point grants an additional 1% attack speed and a shield equal to 1% of your maximum health.",
    "cooldown": 6,
    "mana": 63,
    "values": {
     "damage": "50%",
     "hits": [
      "50%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You deal 50% physical damage to nearby targets. For 8 seconds, you gain 10% attack speed and a shield equal to 10% of your maximum health; during this time, you gain 3% critical chance and 3% critical damage per second (max 24%), but your physical and magical defense are reduced by 15%.\n\nEach added point grants an additional 1% attack speed and a shield equal to 1% of your maximum health.",
   "cooldown": 6,
   "mana": 63,
   "values": {
    "damage": "50%",
    "hits": [
     "50%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 1% attack speed and a shield equal to 1% of your maximum health.",
  "scaling": {
   "values": [
    {
     "base": 10,
     "perPoint": 1
    },
    {
     "base": 10,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You deal 50% physical damage to nearby targets. For 8 seconds, you gain [[10|1]]% attack speed and a shield equal to [[10|1]]% of your maximum health; during this time, you gain 3% critical chance and 3% critical damage per second (max 24%), but your physical and magical defense are reduced by 15%.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "conflicts": [
   {
    "field": "shield (% of max HP, base)",
    "values": [
     {
      "value": 10,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 5,
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible."
   }
  ],
  "icon": "icons/skill-dual-axe-battle-roar.png",
  "history": [
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "HP loss on use removed."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Shield 10% to 5%."
   }
  ],
  "issues": [
   {
    "text": "Measured on training dummies on the current patch: 8% crit chance and 30% crit damage. The tooltip says 3% and 3% per second, up to 24%.",
    "source": "Official Quinfall Discord, player, 2026-12-29",
    "kind": "player",
    "date": "2026-12-29"
   },
   {
    "text": "The attack speed bonus reportedly does not work while moving. Older patch, not confirmed.",
    "source": "Official Quinfall Discord, player, 2026-06-19",
    "kind": "player",
    "date": "2026-06-19"
   }
  ]
 },
 {
  "id": "dual-axe-rage-burst",
  "name": "Rage Burst",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Berserker",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You deal 208% physical damage to enemies.\n\nEach added point grants an additional 8% physical damage to the enemy.",
    "cooldown": 6,
    "mana": 76,
    "values": {
     "damage": "208%",
     "hits": [
      "208%"
     ]
    }
   },
   "25": {
    "tooltip": "You deal 400% physical damage to enemies.\n\nEach added point grants an additional 8% physical damage to the enemy.",
    "cooldown": 6,
    "mana": 76,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You deal 200% physical damage to enemies.\n\nEach added point grants an additional 8% physical damage to the enemy.",
   "cooldown": 6,
   "mana": 76,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 8% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You deal [[200|8]]% physical damage to enemies.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-axe-rage-burst.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Speed +50%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "HP loss on use removed."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Explosion area +50%. Cooldown +2 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-execution",
  "name": "Execution",
  "weapon": "dual-axe",
  "category": "ultimate",
  "subclass": "Berserker",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Teleport to the last enemy in a line, dealing 210% Physical Damage and stunning them for 1 second; other enemies in the path take 120% Physical Damage. For each 1% missing HP, your damage increases by 1%.\n\nEach added point deals +10% more physical damage to the last enemy and reduces cooldown by 0.2 seconds.",
    "cooldown": 74.8,
    "mana": 172,
    "values": {
     "damage": "210% + 120%",
     "hits": [
      "210%",
      "120%"
     ]
    }
   },
   "25": {
    "tooltip": "Teleport to the last enemy in a line, dealing 450% Physical Damage and stunning them for 1 second; other enemies in the path take 120% Physical Damage. For each 1% missing HP, your damage increases by 1%.\n\nEach added point deals +10% more physical damage to the last enemy and reduces cooldown by 0.2 seconds.",
    "cooldown": 70,
    "mana": 172,
    "values": {
     "damage": "450% + 120%",
     "hits": [
      "450%",
      "120%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Teleport to the last enemy in a line, dealing 200% Physical Damage and stunning them for 1 second; other enemies in the path take 120% Physical Damage. For each 1% missing HP, your damage increases by 1%.\n\nEach added point deals +10% more physical damage to the last enemy and reduces cooldown by 0.2 seconds.",
   "cooldown": 75,
   "mana": 172,
   "values": {
    "damage": "200% + 120%",
    "hits": [
     "200%",
     "120%"
    ]
   }
  },
  "perPointText": "Each added point deals +10% more physical damage to the last enemy and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Teleport to the last enemy in a line, dealing [[200|10]]% Physical Damage and stunning them for 1 second; other enemies in the path take 120% Physical Damage. For each 1% missing HP, your damage increases by 1%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   }
  ],
  "icon": "icons/skill-dual-axe-execution.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Stun +1 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-savage-bloodlust",
  "name": "Bloodlust",
  "weapon": "dual-axe",
  "category": "passive",
  "subclass": "Savage",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each successful basic attack grants 2 stacks, and each skill hit grants 4 stacks; you gain 1% Life Steal per stack (max. 25%). If you remain out of combat for 8 seconds, all stacks are lost."
   },
   "25": {
    "tooltip": "Each successful basic attack grants 2 stacks, and each skill hit grants 4 stacks; you gain 1% Life Steal per stack (max. 25%). If you remain out of combat for 8 seconds, all stacks are lost."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-dual-axe-savage-bloodlust.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Dual Axe passive: maximum stacks 50 to 35. The note does not name the passive."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Effect 35% to 25%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-savage-cleave",
  "name": "Savage Cleave",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Savage",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Swing your twin axes, dealing 95% Physical Damage to all enemies in range.\n\nEach added point deals +5% additional physical damage to the enemy.",
    "cooldown": 10,
    "mana": 63,
    "values": {
     "damage": "95%",
     "hits": [
      "95%"
     ]
    }
   },
   "25": {
    "tooltip": "Swing your twin axes, dealing 215% Physical Damage to all enemies in range.\n\nEach added point deals +5% additional physical damage to the enemy.",
    "cooldown": 10,
    "mana": 63,
    "values": {
     "damage": "215%",
     "hits": [
      "215%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Swing your twin axes, dealing 90% Physical Damage to all enemies in range.\n\nEach added point deals +5% additional physical damage to the enemy.",
   "cooldown": 10,
   "mana": 63,
   "values": {
    "damage": "90%",
    "hits": [
     "90%"
    ]
   }
  },
  "perPointText": "Each added point deals +5% additional physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 90,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Swing your twin axes, dealing [[90|5]]% Physical Damage to all enemies in range.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-axe-savage-cleave.png",
  "issues": []
 },
 {
  "id": "dual-axe-guillotine",
  "name": "Guillotine",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Savage",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You leap to the target location and perform a powerful spinning strike with your axe mid-air, dealing 80% physical damage to enemies you hit; upon landing, you create a shockwave that deals an additional 158% physical damage to all targets in a wide area.\n\nEach added point grants an additional 8% physical damage to enemies from the shockwave.",
    "cooldown": 11,
    "mana": 63,
    "values": {
     "damage": "80% + 158%",
     "hits": [
      "80%",
      "158%"
     ]
    }
   },
   "25": {
    "tooltip": "You leap to the target location and perform a powerful spinning strike with your axe mid-air, dealing 80% physical damage to enemies you hit; upon landing, you create a shockwave that deals an additional 350% physical damage to all targets in a wide area.\n\nEach added point grants an additional 8% physical damage to enemies from the shockwave.",
    "cooldown": 11,
    "mana": 63,
    "values": {
     "damage": "80% + 350%",
     "hits": [
      "80%",
      "350%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You leap to the target location and perform a powerful spinning strike with your axe mid-air, dealing 80% physical damage to enemies you hit; upon landing, you create a shockwave that deals an additional 150% physical damage to all targets in a wide area.\n\nEach added point grants an additional 8% physical damage to enemies from the shockwave.",
   "cooldown": 11,
   "mana": 63,
   "values": {
    "damage": "80% + 150%",
    "hits": [
     "80%",
     "150%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 8% physical damage to enemies from the shockwave.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You leap to the target location and perform a powerful spinning strike with your axe mid-air, dealing 80% physical damage to enemies you hit; upon landing, you create a shockwave that deals an additional [[150|8]]% physical damage to all targets in a wide area.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-axe-guillotine.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Move range doubled."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Animation +40%, range 2x."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-rift-maker",
  "name": "Rift Maker",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Savage",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You slam both axes into the ground simultaneously, tearing the earth in a straight line ahead and dealing 195% physical damage to enemies while slowing them by 50% for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
    "cooldown": 11,
    "mana": 76,
    "values": {
     "damage": "195%",
     "hits": [
      "195%"
     ]
    }
   },
   "25": {
    "tooltip": "You slam both axes into the ground simultaneously, tearing the earth in a straight line ahead and dealing 315% physical damage to enemies while slowing them by 50% for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
    "cooldown": 11,
    "mana": 76,
    "values": {
     "damage": "315%",
     "hits": [
      "315%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You slam both axes into the ground simultaneously, tearing the earth in a straight line ahead and dealing 190% physical damage to enemies while slowing them by 50% for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
   "cooldown": 11,
   "mana": 76,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 5% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You slam both axes into the ground simultaneously, tearing the earth in a straight line ahead and dealing [[190|5]]% physical damage to enemies while slowing them by 50% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "icon": "icons/skill-dual-axe-rift-maker.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Speed +50%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-deathroll",
  "name": "Deathroll",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Savage",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Spin with your axes, dealing 129% Physical Damage to nearby enemies and causing them to bleed for 3 seconds, taking 10% of the damage dealt per second.\n\nEach added point deals +9% additional physical damage to the enemy.",
    "cooldown": 8,
    "mana": 76,
    "values": {
     "damage": "129%",
     "hits": [
      "129%"
     ]
    }
   },
   "25": {
    "tooltip": "Spin with your axes, dealing 345% Physical Damage to nearby enemies and causing them to bleed for 3 seconds, taking 10% of the damage dealt per second.\n\nEach added point deals +9% additional physical damage to the enemy.",
    "cooldown": 8,
    "mana": 76,
    "values": {
     "damage": "345%",
     "hits": [
      "345%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Spin with your axes, dealing 120% Physical Damage to nearby enemies and causing them to bleed for 3 seconds, taking 10% of the damage dealt per second.\n\nEach added point deals +9% additional physical damage to the enemy.",
   "cooldown": 8,
   "mana": 76,
   "values": {
    "damage": "120%",
    "hits": [
     "120%"
    ]
   }
  },
  "perPointText": "Each added point deals +9% additional physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 120,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Spin with your axes, dealing [[120|9]]% Physical Damage to nearby enemies and causing them to bleed for 3 seconds, taking 10% of the damage dealt per second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-axe-deathroll.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Base 100% to 120%. Per point 8% to 9%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Area +20%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-cruel-authority",
  "name": "Cruel Authority",
  "weapon": "dual-axe",
  "category": "active",
  "subclass": "Savage",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Throw your axes forward, dealing 114% Physical Damage and applying Bleed, slowing enemies by 50% for 3 second; when the axes return, they pull enemies along the path toward you and deal an additional 104% Physical Damage.\n\nEach added point deals +4% more physical damage on both attacks and reduces cooldown by 0.2 seconds.",
    "cooldown": 11.8,
    "mana": 90,
    "values": {
     "damage": "114% + 104%",
     "hits": [
      "114%",
      "104%"
     ]
    }
   },
   "25": {
    "tooltip": "Throw your axes forward, dealing 210% Physical Damage and applying Bleed, slowing enemies by 50% for 3 second; when the axes return, they pull enemies along the path toward you and deal an additional 200% Physical Damage.\n\nEach added point deals +4% more physical damage on both attacks and reduces cooldown by 0.2 seconds.",
    "cooldown": 7,
    "mana": 90,
    "values": {
     "damage": "210% + 200%",
     "hits": [
      "210%",
      "200%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Throw your axes forward, dealing 110% Physical Damage and applying Bleed, slowing enemies by 50% for 3 second; when the axes return, they pull enemies along the path toward you and deal an additional 100% Physical Damage.\n\nEach added point deals +4% more physical damage on both attacks and reduces cooldown by 0.2 seconds.",
   "cooldown": 12,
   "mana": 90,
   "values": {
    "damage": "110% + 100%",
    "hits": [
     "110%",
     "100%"
    ]
   }
  },
  "perPointText": "Each added point deals +4% more physical damage on both attacks and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 110,
     "perPoint": 4
    },
    {
     "base": 100,
     "perPoint": 4
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Throw your axes forward, dealing [[110|4]]% Physical Damage and applying Bleed, slowing enemies by 50% for 3 second; when the axes return, they pull enemies along the path toward you and deal an additional [[100|4]]% Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-axe-cruel-authority.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Speed +50%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Effect range +40%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-axe-apocalyptic-might",
  "name": "Apocalyptic Might",
  "weapon": "dual-axe",
  "category": "ultimate",
  "subclass": "Savage",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Unleash your full power in a devastating attack, dealing 216% Physical Damage to nearby enemies. For every 1% missing HP, this damage increases by 1%.\n\nEach added point deals +16% additional physical damage to the enemy.",
    "cooldown": 75,
    "mana": 158,
    "values": {
     "damage": "216%",
     "hits": [
      "216%"
     ]
    }
   },
   "25": {
    "tooltip": "Unleash your full power in a devastating attack, dealing 600% Physical Damage to nearby enemies. For every 1% missing HP, this damage increases by 1%.\n\nEach added point deals +16% additional physical damage to the enemy.",
    "cooldown": 75,
    "mana": 158,
    "values": {
     "damage": "600%",
     "hits": [
      "600%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Unleash your full power in a devastating attack, dealing 200% Physical Damage to nearby enemies. For every 1% missing HP, this damage increases by 1%.\n\nEach added point deals +16% additional physical damage to the enemy.",
   "cooldown": 75,
   "mana": 158,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each added point deals +16% additional physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 16
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Unleash your full power in a devastating attack, dealing [[200|16]]% Physical Damage to nearby enemies. For every 1% missing HP, this damage increases by 1%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-axe-apocalyptic-might.png",
  "issues": []
 },
 {
  "id": "dual-dagger-viper-toxin",
  "name": "Toxin",
  "weapon": "dual-dagger",
  "category": "passive",
  "subclass": "Viper",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each of your basic attacks and abilities applies a Poison stack to the enemy. Each new hit refreshes the duration of existing Poison stacks."
   },
   "25": {
    "tooltip": "Each of your basic attacks and abilities applies a Poison stack to the enemy. Each new hit refreshes the duration of existing Poison stacks."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v0.9.9.72",
    "url": "https://store.steampowered.com/news/app/2294660/view/542255146485154973",
    "date": "2026-02-01"
   }
  ],
  "icon": "icons/skill-dual-dagger-viper-toxin.png",
  "history": [
   {
    "patch": "v0.9.9.72",
    "date": "2026-02-01",
    "text": "Fixed not applying to bosses."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-ambush",
  "name": "Ambush",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Viper",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Dash forward and become invisible for 5 seconds, gaining +50% movement speed. Your first attack deals +50% more damage, reveals you, stuns the target for 1 second, and applies a poison stack.\n\nEach point reduces the cooldown by 0.3 seconds.",
    "cooldown": 19.7,
    "mana": 61,
    "values": {}
   },
   "25": {
    "tooltip": "Dash forward and become invisible for 5 seconds, gaining +50% movement speed. Your first attack deals +50% more damage, reveals you, stuns the target for 1 second, and applies a poison stack.\n\nEach point reduces the cooldown by 0.3 seconds.",
    "cooldown": 12.5,
    "mana": 61,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Dash forward and become invisible for 5 seconds, gaining +50% movement speed. Your first attack deals +50% more damage, reveals you, stuns the target for 1 second, and applies a poison stack.\n\nEach point reduces the cooldown by 0.3 seconds.",
   "cooldown": 20,
   "mana": 61,
   "values": {}
  },
  "perPointText": "Each point reduces the cooldown by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "Dash forward and become invisible for 5 seconds, gaining +50% movement speed. Your first attack deals +50% more damage, reveals you, stuns the target for 1 second, and applies a poison stack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-dual-dagger-ambush.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Cooldown +6 s. Invisibility 5 s."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Cooldown 27 s to 24 s."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Cooldown 24 s to 20 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-razor-spin",
  "name": "Razor Spin",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Viper",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Spin rapidly with your dual daggers, dealing 261% physical damage to nearby enemies and applying a poison stack.\n\nEach point increases damage by +11% physical damage.",
    "cooldown": 9,
    "mana": 48,
    "values": {
     "damage": "261%",
     "hits": [
      "261%"
     ]
    }
   },
   "25": {
    "tooltip": "Spin rapidly with your dual daggers, dealing 525% physical damage to nearby enemies and applying a poison stack.\n\nEach point increases damage by +11% physical damage.",
    "cooldown": 9,
    "mana": 48,
    "values": {
     "damage": "525%",
     "hits": [
      "525%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Spin rapidly with your dual daggers, dealing 250% physical damage to nearby enemies and applying a poison stack.\n\nEach point increases damage by +11% physical damage.",
   "cooldown": 9,
   "mana": 48,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each point increases damage by +11% physical damage.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 11
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Spin rapidly with your dual daggers, dealing [[250|11]]% physical damage to nearby enemies and applying a poison stack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-dagger-razor-spin.png",
  "issues": []
 },
 {
  "id": "dual-dagger-poison-shroud",
  "name": "Poison Shroud",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Viper",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Detonate a poison bomb at your position, dealing 145% physical damage, applying poison stacks, and jumping backward to become invisible for 2 seconds. You also gain +35% movement speed for 2 seconds.\n\nEach point increases physical damage by +5%.",
    "cooldown": 14,
    "mana": 50,
    "values": {
     "damage": "145%",
     "hits": [
      "145%"
     ]
    }
   },
   "25": {
    "tooltip": "Detonate a poison bomb at your position, dealing 265% physical damage, applying poison stacks, and jumping backward to become invisible for 2 seconds. You also gain +35% movement speed for 2 seconds.\n\nEach point increases physical damage by +5%.",
    "cooldown": 14,
    "mana": 50,
    "values": {
     "damage": "265%",
     "hits": [
      "265%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Detonate a poison bomb at your position, dealing 140% physical damage, applying poison stacks, and jumping backward to become invisible for 2 seconds. You also gain +35% movement speed for 2 seconds.\n\nEach point increases physical damage by +5%.",
   "cooldown": 14,
   "mana": 50,
   "values": {
    "damage": "140%",
    "hits": [
     "140%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +5%.",
  "scaling": {
   "values": [
    {
     "base": 140,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Detonate a poison bomb at your position, dealing [[140|5]]% physical damage, applying poison stacks, and jumping backward to become invisible for 2 seconds. You also gain +35% movement speed for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   }
  ],
  "icon": "icons/skill-dual-dagger-poison-shroud.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Invisibility 2 s."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Retreat distance +25%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-thousand-cut",
  "name": "Thousand Cut",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Viper",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dash forward through enemies, leaving behind slashes that deal 273% physical damage to enemies in the area and apply poison stacks. Heal yourself for +100% of the damage dealt.\n\nEach point increases physical damage by +13%.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "273%",
     "hits": [
      "273%"
     ]
    }
   },
   "25": {
    "tooltip": "Dash forward through enemies, leaving behind slashes that deal 585% physical damage to enemies in the area and apply poison stacks. Heal yourself for +100% of the damage dealt.\n\nEach point increases physical damage by +13%.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "585%",
     "hits": [
      "585%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Dash forward through enemies, leaving behind slashes that deal 260% physical damage to enemies in the area and apply poison stacks. Heal yourself for +100% of the damage dealt.\n\nEach point increases physical damage by +13%.",
   "cooldown": 11,
   "mana": 50,
   "values": {
    "damage": "260%",
    "hits": [
     "260%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +13%.",
  "scaling": {
   "values": [
    {
     "base": 260,
     "perPoint": 13
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Dash forward through enemies, leaving behind slashes that deal [[260|13]]% physical damage to enemies in the area and apply poison stacks. Heal yourself for +100% of the damage dealt.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-dual-dagger-thousand-cut.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Cooldown 14 s to 11 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-venom-burst",
  "name": "Venom Burst",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Viper",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Create a venom field that reduces enemy movement speed by 60% for 2 seconds and deals 140% physical damage. Detonate existing poison stacks on enemies, dealing 110% physical damage per stack. Killing an enemy resets the cooldown of Skill 3.\n\nEach point increases physical damage by +5%.",
    "cooldown": 9,
    "mana": 65,
    "values": {
     "damage": "140% + 110%",
     "hits": [
      "140%",
      "110%"
     ]
    }
   },
   "25": {
    "tooltip": "Create a venom field that reduces enemy movement speed by 60% for 2 seconds and deals 260% physical damage. Detonate existing poison stacks on enemies, dealing 110% physical damage per stack. Killing an enemy resets the cooldown of Skill 3.\n\nEach point increases physical damage by +5%.",
    "cooldown": 9,
    "mana": 65,
    "values": {
     "damage": "260% + 110%",
     "hits": [
      "260%",
      "110%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Create a venom field that reduces enemy movement speed by 60% for 2 seconds and deals 135% physical damage. Detonate existing poison stacks on enemies, dealing 110% physical damage per stack. Killing an enemy resets the cooldown of Skill 3.\n\nEach point increases physical damage by +5%.",
   "cooldown": 9,
   "mana": 65,
   "values": {
    "damage": "135% + 110%",
    "hits": [
     "135%",
     "110%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +5%.",
  "scaling": {
   "values": [
    {
     "base": 135,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Create a venom field that reduces enemy movement speed by 60% for 2 seconds and deals [[135|5]]% physical damage. Detonate existing poison stacks on enemies, dealing 110% physical damage per stack. Killing an enemy resets the cooldown of Skill 3.",
  "computed": true,
  "notes": [
   "The tooltip does not say whether the extra 5% per point also applies to the 110% per-stack detonation. Only the 135% hit is scaled here."
  ],
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-dual-dagger-venom-burst.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Damage per stack 120% to 100%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Damage per level 6% to 5%."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Damage per stack 100% to 110%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-assassination",
  "name": "Assassination",
  "weapon": "dual-dagger",
  "category": "ultimate",
  "subclass": "Viper",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Upon activation, become invisible for 4 seconds. Recast within the duration to dash toward a direction, dealing 158% physical damage and applying a poison stack.\n\nEach point increases physical damage by +8%.",
    "cooldown": 90,
    "mana": 150,
    "values": {
     "damage": "158%",
     "hits": [
      "158%"
     ]
    }
   },
   "25": {
    "tooltip": "Upon activation, become invisible for 4 seconds. Recast within the duration to dash toward a direction, dealing 350% physical damage and applying a poison stack.\n\nEach point increases physical damage by +8%.",
    "cooldown": 90,
    "mana": 150,
    "values": {
     "damage": "350%",
     "hits": [
      "350%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Upon activation, become invisible for 4 seconds. Recast within the duration to dash toward a direction, dealing 150% physical damage and applying a poison stack.\n\nEach point increases physical damage by +8%.",
   "cooldown": 90,
   "mana": 150,
   "values": {
    "damage": "150%",
    "hits": [
     "150%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +8%.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Upon activation, become invisible for 4 seconds. Recast within the duration to dash toward a direction, dealing [[150|8]]% physical damage and applying a poison stack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-dagger-assassination.png",
  "issues": []
 },
 {
  "id": "dual-dagger-bloodshade-bleed",
  "name": "Bleed",
  "weapon": "dual-dagger",
  "category": "passive",
  "subclass": "Bloodshade",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Your basic attacks and abilities apply a Bleed stack to the target; each stack deals 25% Physical Damage for 3 seconds and up to 5 stacks can be accumulated."
   },
   "25": {
    "tooltip": "Your basic attacks and abilities apply a Bleed stack to the target; each stack deals 25% Physical Damage for 3 seconds and up to 5 stacks can be accumulated."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-dual-dagger-bloodshade-bleed.png",
  "issues": []
 },
 {
  "id": "dual-dagger-razor-shuriken",
  "name": "Razor Shuriken",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Bloodshade",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You throw 3 shurikens that spread out in a cone shape; each hit deals 115% physical damage and applies 1 Bleed stack. Additionally, the target is slowed by 30% for 2 seconds, while after using the skill your character gains 30% movement speed for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
    "cooldown": 7,
    "mana": 65,
    "values": {
     "damage": "115%",
     "hits": [
      "115%"
     ]
    }
   },
   "25": {
    "tooltip": "You throw 3 shurikens that spread out in a cone shape; each hit deals 235% physical damage and applies 1 Bleed stack. Additionally, the target is slowed by 30% for 2 seconds, while after using the skill your character gains 30% movement speed for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
    "cooldown": 7,
    "mana": 65,
    "values": {
     "damage": "235%",
     "hits": [
      "235%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You throw 3 shurikens that spread out in a cone shape; each hit deals 110% physical damage and applies 1 Bleed stack. Additionally, the target is slowed by 30% for 2 seconds, while after using the skill your character gains 30% movement speed for 3 seconds.\n\nEach added point grants an additional 5% physical damage to the enemy.",
   "cooldown": 7,
   "mana": 65,
   "values": {
    "damage": "110%",
    "hits": [
     "110%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 5% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 110,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You throw 3 shurikens that spread out in a cone shape; each hit deals [[110|5]]% physical damage and applies 1 Bleed stack. Additionally, the target is slowed by 30% for 2 seconds, while after using the skill your character gains 30% movement speed for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v0.9.9.72",
    "url": "https://store.steampowered.com/news/app/2294660/view/542255146485154973",
    "date": "2026-02-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-dagger-razor-shuriken.png",
  "history": [
   {
    "patch": "v0.9.9.72",
    "date": "2026-02-01",
    "text": "Can be aimed up and down."
   },
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Range +40%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "+30% move speed for 3 s. Slows by 30% for 2 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-blindside",
  "name": "Blindside",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Bloodshade",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Take a defensive stance; if you parry an attack with perfect timing, teleport behind the target, dealing 109% physical damage, knocking them down, slowing them by 70% for 2 seconds, and applying a bleed stack.\n\nEach point increases damage by +9% and reduces cooldown by 0.2 seconds.",
    "cooldown": 12.8,
    "mana": 50,
    "values": {
     "damage": "109%",
     "hits": [
      "109%"
     ]
    }
   },
   "25": {
    "tooltip": "Take a defensive stance; if you parry an attack with perfect timing, teleport behind the target, dealing 325% physical damage, knocking them down, slowing them by 70% for 2 seconds, and applying a bleed stack.\n\nEach point increases damage by +9% and reduces cooldown by 0.2 seconds.",
    "cooldown": 8,
    "mana": 50,
    "values": {
     "damage": "325%",
     "hits": [
      "325%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Take a defensive stance; if you parry an attack with perfect timing, teleport behind the target, dealing 100% physical damage, knocking them down, slowing them by 70% for 2 seconds, and applying a bleed stack.\n\nEach point increases damage by +9% and reduces cooldown by 0.2 seconds.",
   "cooldown": 13,
   "mana": 50,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each point increases damage by +9% and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Take a defensive stance; if you parry an attack with perfect timing, teleport behind the target, dealing [[100|9]]% physical damage, knocking them down, slowing them by 70% for 2 seconds, and applying a bleed stack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.21",
    "url": "https://store.steampowered.com/news/app/2294660/view/506230784633341368",
    "date": "2026-03-23"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   }
  ],
  "icon": "icons/skill-dual-dagger-blindside.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Defense increase +1 s."
   },
   {
    "patch": "v1.0.0.21",
    "date": "2026-03-23",
    "text": "Did not deal the stated damage. Fixed by dealing it through a bleed."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Takes no damage during use."
   }
  ],
  "issues": [
   {
    "text": "Did not deal its stated damage until v1.0.0.21, which fixed it through a bleed. v1.0.0.25 also made it take no damage during use. The tooltip mentions neither.",
    "source": "https://store.steampowered.com/news/app/2294660/view/506230784633341368",
    "kind": "official",
    "date": "2026-03-23"
   }
  ],
  "conflicts": []
 },
 {
  "id": "dual-dagger-fade-to-black",
  "name": "Fade to Black",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Bloodshade",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dash rapidly to your target, dealing 188% physical damage. If the target's HP is below 10%, execute it instantly. Each bleed stack raises the execute threshold by 3% (up to 25%) and all stacks are consumed on hit. If the target is slain, cooldown resets.\n\nEach point increases physical damage by +8% and reduces cooldown by 0.4 seconds.",
    "cooldown": 17.6,
    "mana": 65,
    "values": {
     "damage": "188%",
     "hits": [
      "188%"
     ]
    }
   },
   "25": {
    "tooltip": "Dash rapidly to your target, dealing 380% physical damage. If the target's HP is below 10%, execute it instantly. Each bleed stack raises the execute threshold by 3% (up to 25%) and all stacks are consumed on hit. If the target is slain, cooldown resets.\n\nEach point increases physical damage by +8% and reduces cooldown by 0.4 seconds.",
    "cooldown": 8,
    "mana": 65,
    "values": {
     "damage": "380%",
     "hits": [
      "380%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Dash rapidly to your target, dealing 180% physical damage. If the target's HP is below 10%, execute it instantly. Each bleed stack raises the execute threshold by 3% (up to 25%) and all stacks are consumed on hit. If the target is slain, cooldown resets.\n\nEach point increases physical damage by +8% and reduces cooldown by 0.4 seconds.",
   "cooldown": 18,
   "mana": 65,
   "values": {
    "damage": "180%",
    "hits": [
     "180%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +8% and reduces cooldown by 0.4 seconds.",
  "scaling": {
   "values": [
    {
     "base": 180,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": -0.4
  },
  "template": "Dash rapidly to your target, dealing [[180|8]]% physical damage. If the target's HP is below 10%, execute it instantly. Each bleed stack raises the execute threshold by 3% (up to 25%) and all stacks are consumed on hit. If the target is slain, cooldown resets.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.6",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994112",
    "date": "2026-02-14"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "icon": "icons/skill-dual-dagger-fade-to-black.png",
  "history": [
   {
    "patch": "v1.0.0.6",
    "date": "2026-02-14",
    "text": "Execute-type skills disabled against creatures."
   },
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Passes through friendly players."
   }
  ],
  "issues": [
   {
    "text": "The tooltip says it executes targets below the HP threshold. Since v1.0.0.6 execute-type skills do not work on creatures. The tooltip does not say so.",
    "source": "https://store.steampowered.com/news/app/2294660/view/603055190765994112",
    "kind": "official",
    "date": "2026-02-14"
   }
  ],
  "conflicts": []
 },
 {
  "id": "dual-dagger-death-bloom",
  "name": "Death Bloom",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Bloodshade",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Spin 360°, slashing around you for 270% physical damage, then deliver another 270% physical damage in front of you. Affected enemies receive a bleed stack.\n\nEach point reduces cooldown by 0.2 seconds.",
    "cooldown": 13.8,
    "mana": 63,
    "values": {
     "damage": "270% + 270%",
     "hits": [
      "270%",
      "270%"
     ]
    }
   },
   "25": {
    "tooltip": "Spin 360°, slashing around you for 270% physical damage, then deliver another 270% physical damage in front of you. Affected enemies receive a bleed stack.\n\nEach point reduces cooldown by 0.2 seconds.",
    "cooldown": 9,
    "mana": 63,
    "values": {
     "damage": "270% + 270%",
     "hits": [
      "270%",
      "270%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Spin 360°, slashing around you for 270% physical damage, then deliver another 270% physical damage in front of you. Affected enemies receive a bleed stack.\n\nEach point reduces cooldown by 0.2 seconds.",
   "cooldown": 14,
   "mana": 63,
   "values": {
    "damage": "270% + 270%",
    "hits": [
     "270%",
     "270%"
    ]
   }
  },
  "perPointText": "Each point reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.2
  },
  "template": "Spin 360°, slashing around you for 270% physical damage, then deliver another 270% physical damage in front of you. Affected enemies receive a bleed stack.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "icon": "icons/skill-dual-dagger-death-bloom.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Speed +30%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-dagger-blood-harvest",
  "name": "Blood Harvest",
  "weapon": "dual-dagger",
  "category": "active",
  "subclass": "Bloodshade",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You dash forward in a zigzag pattern, dealing 220% physical damage to enemies in your path and becoming invisible for 3 seconds. Additionally, you apply a bleed stack to enemies hit.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 15.6,
    "mana": 61,
    "values": {
     "damage": "220%",
     "hits": [
      "220%"
     ]
    }
   },
   "25": {
    "tooltip": "You dash forward in a zigzag pattern, dealing 220% physical damage to enemies in your path and becoming invisible for 3 seconds. Additionally, you apply a bleed stack to enemies hit.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 6,
    "mana": 61,
    "values": {
     "damage": "220%",
     "hits": [
      "220%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You dash forward in a zigzag pattern, dealing 220% physical damage to enemies in your path and becoming invisible for 3 seconds. Additionally, you apply a bleed stack to enemies hit.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
   "cooldown": 16,
   "mana": 61,
   "values": {
    "damage": "220%",
    "hits": [
     "220%"
    ]
   }
  },
  "perPointText": "Each additional point reduces the skill's cooldown by 0.4 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.4
  },
  "template": "You dash forward in a zigzag pattern, dealing 220% physical damage to enemies in your path and becoming invisible for 3 seconds. Additionally, you apply a bleed stack to enemies hit.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "conflicts": [
   {
    "field": "invisibility (s)",
    "values": [
     {
      "value": 3,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 2,
      "source": "Patch v1.0.0.16 (2026-03-08)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible. Read twice in game."
   }
  ],
  "icon": "icons/skill-dual-dagger-blood-harvest.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Grants invisibility for 2 s, ends on dealing damage."
   }
  ],
  "issues": []
 },
 {
  "id": "dual-dagger-death-waltz",
  "name": "Death Waltz",
  "weapon": "dual-dagger",
  "category": "ultimate",
  "subclass": "Bloodshade",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "After a short focus, perform a Blood Waltz, dealing 302% physical damage over 2.5 seconds to nearby enemies. Each strike applies a bleed stack, and you heal for +100% of the damage dealt.\n\nEach point increases physical damage by +22%.",
    "cooldown": 75,
    "mana": 156,
    "values": {
     "damage": "302%",
     "hits": [
      "302%"
     ]
    }
   },
   "25": {
    "tooltip": "After a short focus, perform a Blood Waltz, dealing 830% physical damage over 2.5 seconds to nearby enemies. Each strike applies a bleed stack, and you heal for +100% of the damage dealt.\n\nEach point increases physical damage by +22%.",
    "cooldown": 75,
    "mana": 156,
    "values": {
     "damage": "830%",
     "hits": [
      "830%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "After a short focus, perform a Blood Waltz, dealing 280% physical damage over 2.5 seconds to nearby enemies. Each strike applies a bleed stack, and you heal for +100% of the damage dealt.\n\nEach point increases physical damage by +22%.",
   "cooldown": 75,
   "mana": 156,
   "values": {
    "damage": "280%",
    "hits": [
     "280%"
    ]
   }
  },
  "perPointText": "Each point increases physical damage by +22%.",
  "scaling": {
   "values": [
    {
     "base": 280,
     "perPoint": 22
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "After a short focus, perform a Blood Waltz, dealing [[280|22]]% physical damage over 2.5 seconds to nearby enemies. Each strike applies a bleed stack, and you heal for +100% of the damage dealt.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.23",
    "url": "https://store.steampowered.com/news/app/2294660/view/502854353360521321",
    "date": "2026-04-06"
   }
  ],
  "icon": "icons/skill-dual-dagger-death-waltz.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Immune to negative effects during use. Damage per point 17% to 22%. Healing 80% to 100%."
   },
   {
    "patch": "v1.0.0.23",
    "date": "2026-04-06",
    "text": "Attack animation +80%."
   }
  ],
  "issues": [
   {
    "text": "Gives immunity to negative effects during use since v1.0.0.16. The tooltip does not mention it.",
    "source": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "kind": "official",
    "date": "2026-03-08"
   }
  ],
  "conflicts": []
 },
 {
  "id": "war-hammer-demolisher-wrecker",
  "name": "Wrecker",
  "weapon": "war-hammer",
  "category": "passive",
  "subclass": "Demolisher",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each of your skills and basic attacks reduces the enemy's Defense by 5%, stacking up to 25%. These stacks remain on the target for 5 seconds."
   },
   "25": {
    "tooltip": "Each of your skills and basic attacks reduces the enemy's Defense by 5%, stacking up to 25%. These stacks remain on the target for 5 seconds."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-war-hammer-demolisher-wrecker.png",
  "issues": []
 },
 {
  "id": "war-hammer-stonewall",
  "name": "Stonewall",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Demolisher",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Strike the ground with immense force, raising a stone wall at the targeted location. As it rises, enemies around it take 96% Physical Damage. The wall blocks ranged attacks and prevents player passage.\n\nEach additional point grants +6% Physical Damage to enemies.",
    "cooldown": 12,
    "mana": 56,
    "values": {
     "damage": "96%",
     "hits": [
      "96%"
     ]
    }
   },
   "25": {
    "tooltip": "Strike the ground with immense force, raising a stone wall at the targeted location. As it rises, enemies around it take 240% Physical Damage. The wall blocks ranged attacks and prevents player passage.\n\nEach additional point grants +6% Physical Damage to enemies.",
    "cooldown": 12,
    "mana": 56,
    "values": {
     "damage": "240%",
     "hits": [
      "240%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Strike the ground with immense force, raising a stone wall at the targeted location. As it rises, enemies around it take 90% Physical Damage. The wall blocks ranged attacks and prevents player passage.\n\nEach additional point grants +6% Physical Damage to enemies.",
   "cooldown": 12,
   "mana": 56,
   "values": {
    "damage": "90%",
    "hits": [
     "90%"
    ]
   }
  },
  "perPointText": "Each additional point grants +6% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 90,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Strike the ground with immense force, raising a stone wall at the targeted location. As it rises, enemies around it take [[90|6]]% Physical Damage. The wall blocks ranged attacks and prevents player passage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   }
  ],
  "icon": "icons/skill-war-hammer-stonewall.png",
  "history": [
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Fixed ranged attacks passing through the wall."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-seismic-charge",
  "name": "Seismic Charge",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Demolisher",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dash forward and slam your hammer into the ground, launching stones that deal 97% Physical Damage to enemies they hit.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 56,
    "values": {
     "damage": "97%",
     "hits": [
      "97%"
     ]
    }
   },
   "25": {
    "tooltip": "Dash forward and slam your hammer into the ground, launching stones that deal 265% Physical Damage to enemies they hit.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 56,
    "values": {
     "damage": "265%",
     "hits": [
      "265%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Dash forward and slam your hammer into the ground, launching stones that deal 90% Physical Damage to enemies they hit.\n\nEach additional point grants +7% Physical Damage to enemies.",
   "cooldown": 11,
   "mana": 56,
   "values": {
    "damage": "90%",
    "hits": [
     "90%"
    ]
   }
  },
  "perPointText": "Each additional point grants +7% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 90,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Dash forward and slam your hammer into the ground, launching stones that deal [[90|7]]% Physical Damage to enemies they hit.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-war-hammer-seismic-charge.png",
  "issues": []
 },
 {
  "id": "war-hammer-iron-will",
  "name": "Iron-Will",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Demolisher",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Grant yourself and nearby party members a shield equal to 204% of your Physical AP. For 8 seconds, increase basic attack damage by 50%, dealing stronger Physical Damage.\n\nEach point grants +4% extra shield and reduces cooldown by 0.4s.",
    "cooldown": 25.6,
    "mana": 68,
    "values": {}
   },
   "25": {
    "tooltip": "Grant yourself and nearby party members a shield equal to 300% of your Physical AP. For 8 seconds, increase basic attack damage by 50%, dealing stronger Physical Damage.\n\nEach point grants +4% extra shield and reduces cooldown by 0.4s.",
    "cooldown": 16,
    "mana": 68,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Grant yourself and nearby party members a shield equal to 200% of your Physical AP. For 8 seconds, increase basic attack damage by 50%, dealing stronger Physical Damage.\n\nEach point grants +4% extra shield and reduces cooldown by 0.4s.",
   "cooldown": 26,
   "mana": 68,
   "values": {}
  },
  "perPointText": "Each point grants +4% extra shield and reduces cooldown by 0.4s.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 4
    }
   ],
   "cooldownPerPoint": -0.4
  },
  "template": "Grant yourself and nearby party members a shield equal to [[200|4]]% of your Physical AP. For 8 seconds, increase basic attack damage by 50%, dealing stronger Physical Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   },
   {
    "type": "patch",
    "label": "Patch v1.3.0.3",
    "url": "https://store.steampowered.com/news/app/2294660/view/489361401348883216",
    "date": "2026-10-21"
   },
   {
    "type": "discord",
    "label": "Official Discord, update notes",
    "date": "2026-07-31"
   }
  ],
  "icon": "icons/skill-war-hammer-iron-will.png",
  "history": [
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Shield doubled."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Basic attack damage increase 25% to 75%."
   },
   {
    "patch": "Discord update notes",
    "date": "2026-07-31",
    "text": "Basic attack damage increase set to 50% for you, 25% for party members."
   },
   {
    "patch": "v1.3.0.3",
    "date": "2026-10-21",
    "text": "Fixed effect not applying at the start of the animation."
   }
  ],
  "notes": [],
  "issues": [
   {
    "text": "Party members get only 25% basic attack damage, the caster gets 50% (developer update notes, 2026-07-31). The tooltip mentions only 50%. The 75% in patch v1.0.0.36 was corrected one day later.",
    "source": "Official Quinfall Discord, update notes, 2026-07-31",
    "kind": "official",
    "date": "2026-07-31"
   }
  ],
  "conflicts": []
 },
 {
  "id": "war-hammer-juggernaut",
  "name": "Juggernaut",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Demolisher",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Charge forward with your hammer, dealing 187% Physical Damage and stunning enemies for 2 second.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 8,
    "mana": 68,
    "values": {
     "damage": "187%",
     "hits": [
      "187%"
     ]
    }
   },
   "25": {
    "tooltip": "Charge forward with your hammer, dealing 355% Physical Damage and stunning enemies for 2 second.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 8,
    "mana": 68,
    "values": {
     "damage": "355%",
     "hits": [
      "355%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Charge forward with your hammer, dealing 180% Physical Damage and stunning enemies for 2 second.\n\nEach additional point grants +7% Physical Damage to enemies.",
   "cooldown": 8,
   "mana": 68,
   "values": {
    "damage": "180%",
    "hits": [
     "180%"
    ]
   }
  },
  "perPointText": "Each additional point grants +7% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 180,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Charge forward with your hammer, dealing [[180|7]]% Physical Damage and stunning enemies for 2 second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "icon": "icons/skill-war-hammer-juggernaut.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Speed +50%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-homerun",
  "name": "Homerun",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Demolisher",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Gather power into your hammer and slam the ground, raising a rock. Smash it forward in the aimed direction, dealing 110% Physical Damage and stunning enemies for 2 seconds while knocking players down.\n\nEach additional point grants +10% Physical Damage and reduces cooldown by 0.4s.",
    "cooldown": 19.6,
    "mana": 83,
    "values": {
     "damage": "110%",
     "hits": [
      "110%"
     ]
    }
   },
   "25": {
    "tooltip": "Gather power into your hammer and slam the ground, raising a rock. Smash it forward in the aimed direction, dealing 350% Physical Damage and stunning enemies for 2 seconds while knocking players down.\n\nEach additional point grants +10% Physical Damage and reduces cooldown by 0.4s.",
    "cooldown": 10,
    "mana": 83,
    "values": {
     "damage": "350%",
     "hits": [
      "350%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Gather power into your hammer and slam the ground, raising a rock. Smash it forward in the aimed direction, dealing 100% Physical Damage and stunning enemies for 2 seconds while knocking players down.\n\nEach additional point grants +10% Physical Damage and reduces cooldown by 0.4s.",
   "cooldown": 20,
   "mana": 83,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each additional point grants +10% Physical Damage and reduces cooldown by 0.4s.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": -0.4
  },
  "template": "Gather power into your hammer and slam the ground, raising a rock. Smash it forward in the aimed direction, dealing [[100|10]]% Physical Damage and stunning enemies for 2 seconds while knocking players down.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   }
  ],
  "icon": "icons/skill-war-hammer-homerun.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Fixed aiming slightly below the crosshair."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-stone-arena",
  "name": "Stone Arena",
  "weapon": "war-hammer",
  "category": "ultimate",
  "subclass": "Demolisher",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Sacrifice 25% of your current HP to slam the ground, dealing 215% Physical Damage and creating a rock arena trapping you and nearby enemies. Resets the cooldown of Skill 4 and grants 60% damage reduction for 8 seconds.\n\nEach point grants +15% extra Physical Damage to enemies.",
    "cooldown": 40,
    "mana": 165,
    "values": {
     "damage": "215%",
     "hits": [
      "215%"
     ]
    }
   },
   "25": {
    "tooltip": "Sacrifice 25% of your current HP to slam the ground, dealing 575% Physical Damage and creating a rock arena trapping you and nearby enemies. Resets the cooldown of Skill 4 and grants 60% damage reduction for 8 seconds.\n\nEach point grants +15% extra Physical Damage to enemies.",
    "cooldown": 40,
    "mana": 165,
    "values": {
     "damage": "575%",
     "hits": [
      "575%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Sacrifice 25% of your current HP to slam the ground, dealing 200% Physical Damage and creating a rock arena trapping you and nearby enemies. Resets the cooldown of Skill 4 and grants 60% damage reduction for 8 seconds.\n\nEach point grants +15% extra Physical Damage to enemies.",
   "cooldown": 40,
   "mana": 165,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each point grants +15% extra Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 15
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Sacrifice 25% of your current HP to slam the ground, dealing [[200|15]]% Physical Damage and creating a rock arena trapping you and nearby enemies. Resets the cooldown of Skill 4 and grants 60% damage reduction for 8 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-war-hammer-stone-arena.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Stance +1 s."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Fixed ranged attacks passing through the wall."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Cooldown 80 s to 60 s."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown 40 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-brawler-discharge",
  "name": "Discharge",
  "weapon": "war-hammer",
  "category": "passive",
  "subclass": "Brawler",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Your basic attacks and abilities apply Static Stacks to enemies; upon reaching 4 stacks, your next successful attack deals additional Physical Damage equal to 5% of the target's maximum HP, grants you a shield equal to 10% of your own maximum HP, and then consumes all stacks."
   },
   "25": {
    "tooltip": "Your basic attacks and abilities apply Static Stacks to enemies; upon reaching 4 stacks, your next successful attack deals additional Physical Damage equal to 5% of the target's maximum HP, grants you a shield equal to 10% of your own maximum HP, and then consumes all stacks."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "icon": "icons/skill-war-hammer-brawler-discharge.png",
  "history": [
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Stacks needed 5 to 4."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-seismic-dive",
  "name": "Seismic Dive",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Brawler",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Leap forward a short distance, dealing 137% Physical Damage to nearby enemies upon landing and slowing them by 90% for 2 seconds.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 13,
    "mana": 72,
    "values": {
     "damage": "137%",
     "hits": [
      "137%"
     ]
    }
   },
   "25": {
    "tooltip": "Leap forward a short distance, dealing 305% Physical Damage to nearby enemies upon landing and slowing them by 90% for 2 seconds.\n\nEach additional point grants +7% Physical Damage to enemies.",
    "cooldown": 13,
    "mana": 72,
    "values": {
     "damage": "305%",
     "hits": [
      "305%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Leap forward a short distance, dealing 130% Physical Damage to nearby enemies upon landing and slowing them by 90% for 2 seconds.\n\nEach additional point grants +7% Physical Damage to enemies.",
   "cooldown": 13,
   "mana": 72,
   "values": {
    "damage": "130%",
    "hits": [
     "130%"
    ]
   }
  },
  "perPointText": "Each additional point grants +7% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 130,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Leap forward a short distance, dealing [[130|7]]% Physical Damage to nearby enemies upon landing and slowing them by 90% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-war-hammer-seismic-dive.png",
  "issues": []
 },
 {
  "id": "war-hammer-judgment",
  "name": "Judgment",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Brawler",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Mark a target location and summon a massive energy hammer, striking from above to deal 139% Physical Damage to enemies in range.\n\nEach additional point grants +9% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 72,
    "values": {
     "damage": "139%",
     "hits": [
      "139%"
     ]
    }
   },
   "25": {
    "tooltip": "Mark a target location and summon a massive energy hammer, striking from above to deal 355% Physical Damage to enemies in range.\n\nEach additional point grants +9% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 72,
    "values": {
     "damage": "355%",
     "hits": [
      "355%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Mark a target location and summon a massive energy hammer, striking from above to deal 130% Physical Damage to enemies in range.\n\nEach additional point grants +9% Physical Damage to enemies.",
   "cooldown": 11,
   "mana": 72,
   "values": {
    "damage": "130%",
    "hits": [
     "130%"
    ]
   }
  },
  "perPointText": "Each additional point grants +9% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 130,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Mark a target location and summon a massive energy hammer, striking from above to deal [[130|9]]% Physical Damage to enemies in range.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "conflicts": [
   {
    "field": "base damage (%)",
    "values": [
     {
      "value": 130,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 180,
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "130 is the unranked value (139 at rank 1)."
   }
  ],
  "icon": "icons/skill-war-hammer-judgment.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Damage per point 7% to 9%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Damage set to 180%."
   }
  ],
  "issues": []
 },
 {
  "id": "war-hammer-steel-vortex",
  "name": "Steel Vortex",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Brawler",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You spin around, swinging your hammer; during the spin, you deal a total of 270% Physical Damage to nearby enemies and gain a shield equal to 3% of your maximum Health on each hit (up to 6 times). This ability deals 50% bonus damage in PvE.\n\nEach added point grants an additional 10% Physical Damage.",
    "cooldown": 6,
    "mana": 79,
    "values": {
     "damage": "270%",
     "hits": [
      "270%"
     ]
    }
   },
   "25": {
    "tooltip": "You spin around, swinging your hammer; during the spin, you deal a total of 510% Physical Damage to nearby enemies and gain a shield equal to 3% of your maximum Health on each hit (up to 6 times). This ability deals 50% bonus damage in PvE.\n\nEach added point grants an additional 10% Physical Damage.",
    "cooldown": 6,
    "mana": 79,
    "values": {
     "damage": "510%",
     "hits": [
      "510%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You spin around, swinging your hammer; during the spin, you deal a total of 260% Physical Damage to nearby enemies and gain a shield equal to 3% of your maximum Health on each hit (up to 6 times). This ability deals 50% bonus damage in PvE.\n\nEach added point grants an additional 10% Physical Damage.",
   "cooldown": 6,
   "mana": 79,
   "values": {
    "damage": "260%",
    "hits": [
     "260%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 10% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 260,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You spin around, swinging your hammer; during the spin, you deal a total of [[260|10]]% Physical Damage to nearby enemies and gain a shield equal to 3% of your maximum Health on each hit (up to 6 times). This ability deals 50% bonus damage in PvE.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-war-hammer-steel-vortex.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown 6 s. Base +40%. +50% damage in PvE."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-grasp",
  "name": "Grasp",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Brawler",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Extend your hammer forward, pulling enemies within range toward you. Deals 107% Physical Damage and slows them by 40% for 3 second.\n\nEach point grants +7% extra Physical Damage and reduces cooldown by 0.2s.",
    "cooldown": 12.8,
    "mana": 101,
    "values": {
     "damage": "107%",
     "hits": [
      "107%"
     ]
    }
   },
   "25": {
    "tooltip": "Extend your hammer forward, pulling enemies within range toward you. Deals 275% Physical Damage and slows them by 40% for 3 second.\n\nEach point grants +7% extra Physical Damage and reduces cooldown by 0.2s.",
    "cooldown": 8,
    "mana": 101,
    "values": {
     "damage": "275%",
     "hits": [
      "275%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Extend your hammer forward, pulling enemies within range toward you. Deals 100% Physical Damage and slows them by 40% for 3 second.\n\nEach point grants +7% extra Physical Damage and reduces cooldown by 0.2s.",
   "cooldown": 13,
   "mana": 101,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each point grants +7% extra Physical Damage and reduces cooldown by 0.2s.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Extend your hammer forward, pulling enemies within range toward you. Deals [[100|7]]% Physical Damage and slows them by 40% for 3 second.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "conflicts": [
   {
    "field": "slow",
    "values": [
     {
      "value": "40% for 3 s",
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": "50% for 2 s",
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible."
   }
  ],
  "icon": "icons/skill-war-hammer-grasp.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown 8 s. 50% slow for 2 s. Hitbox increased."
   }
  ],
  "notes": [
   "Patch v1.0.0.29 says cooldown 8 s. The tooltip gives 13 s minus 0.2 s per point, which is 8 s at rank 25. The patch probably quotes the maximum rank, so this is not treated as a conflict."
  ],
  "issues": []
 },
 {
  "id": "war-hammer-unyielding",
  "name": "Unyielding",
  "weapon": "war-hammer",
  "category": "active",
  "subclass": "Brawler",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Enter a defensive stance; enemies attacking you are pulled toward you, and you gain a shield equal to 15.5% of your Max HP.\n\nEach point grants +0.5% Max HP as additional shield and reduces cooldown by 0.3s.",
    "cooldown": 14.7,
    "mana": 108,
    "values": {}
   },
   "25": {
    "tooltip": "Enter a defensive stance; enemies attacking you are pulled toward you, and you gain a shield equal to 27.5% of your Max HP.\n\nEach point grants +0.5% Max HP as additional shield and reduces cooldown by 0.3s.",
    "cooldown": 7.5,
    "mana": 108,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Enter a defensive stance; enemies attacking you are pulled toward you, and you gain a shield equal to 15% of your Max HP.\n\nEach point grants +0.5% Max HP as additional shield and reduces cooldown by 0.3s.",
   "cooldown": 15,
   "mana": 108,
   "values": {}
  },
  "perPointText": "Each point grants +0.5% Max HP as additional shield and reduces cooldown by 0.3s.",
  "scaling": {
   "values": [
    {
     "base": 15,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": -0.3
  },
  "template": "Enter a defensive stance; enemies attacking you are pulled toward you, and you gain a shield equal to [[15|0.5]]% of your Max HP.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v0.9.9.72",
    "url": "https://store.steampowered.com/news/app/2294660/view/542255146485154973",
    "date": "2026-02-01"
   }
  ],
  "icon": "icons/skill-war-hammer-unyielding.png",
  "history": [
   {
    "patch": "v0.9.9.72",
    "date": "2026-02-01",
    "text": "Shield only if hit during the block window."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "war-hammer-earthshatter",
  "name": "EarthShatter",
  "weapon": "war-hammer",
  "category": "ultimate",
  "subclass": "Brawler",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Leap into the air three times, smashing the ground each time to create stone spikes that travel forward, dealing 104% Physical Damage to enemies in their path.\n\nEach additional point grants +14% Physical Damage to enemies.",
    "cooldown": 60,
    "mana": 247,
    "values": {
     "damage": "104%",
     "hits": [
      "104%"
     ]
    }
   },
   "25": {
    "tooltip": "Leap into the air three times, smashing the ground each time to create stone spikes that travel forward, dealing 440% Physical Damage to enemies in their path.\n\nEach additional point grants +14% Physical Damage to enemies.",
    "cooldown": 60,
    "mana": 247,
    "values": {
     "damage": "440%",
     "hits": [
      "440%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Leap into the air three times, smashing the ground each time to create stone spikes that travel forward, dealing 90% Physical Damage to enemies in their path.\n\nEach additional point grants +14% Physical Damage to enemies.",
   "cooldown": 60,
   "mana": 247,
   "values": {
    "damage": "90%",
    "hits": [
     "90%"
    ]
   }
  },
  "perPointText": "Each additional point grants +14% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 90,
     "perPoint": 14
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Leap into the air three times, smashing the ground each time to create stone spikes that travel forward, dealing [[90|14]]% Physical Damage to enemies in their path.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "conflicts": [
   {
    "field": "damage per point (%)",
    "values": [
     {
      "value": 14,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 15,
      "source": "Patch v1.0.0.16 (2026-03-08)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible. Read twice in game, and rank 1 shows 104% (+14)."
   }
  ],
  "icon": "icons/skill-war-hammer-earthshatter.png",
  "history": [
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Damage per point 8% to 15%."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Cooldown 80 s to 60 s."
   }
  ],
  "issues": []
 },
 {
  "id": "bow-sharpshooter-precision",
  "name": "Precision",
  "weapon": "bow",
  "category": "passive",
  "subclass": "Sharpshooter",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each successful basic attack and ability grants you 5% Critical Hit Chance (stacking up to 25%). Stacks last for 8 seconds; each new hit refreshes the duration, and all stacks are lost when the duration expires."
   },
   "25": {
    "tooltip": "Each successful basic attack and ability grants you 5% Critical Hit Chance (stacking up to 25%). Stacks last for 8 seconds; each new hit refreshes the duration, and all stacks are lost when the duration expires."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-bow-sharpshooter-precision.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Duration 4 s to 8 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-piercing-arrow",
  "name": "Piercing Arrow",
  "weapon": "bow",
  "category": "active",
  "subclass": "Sharpshooter",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You fire an arrow in a straight line, dealing 199% physical damage to all enemies it pierces. Additionally, you steal health equal to +35% of the damage dealt.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
    "cooldown": 10,
    "mana": 56,
    "values": {
     "damage": "199%",
     "hits": [
      "199%"
     ]
    }
   },
   "25": {
    "tooltip": "You fire an arrow in a straight line, dealing 415% physical damage to all enemies it pierces. Additionally, you steal health equal to +35% of the damage dealt.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
    "cooldown": 10,
    "mana": 56,
    "values": {
     "damage": "415%",
     "hits": [
      "415%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You fire an arrow in a straight line, dealing 190% physical damage to all enemies it pierces. Additionally, you steal health equal to +35% of the damage dealt.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
   "cooldown": 10,
   "mana": 56,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 9% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You fire an arrow in a straight line, dealing [[190|9]]% physical damage to all enemies it pierces. Additionally, you steal health equal to +35% of the damage dealt.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-bow-piercing-arrow.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Heals for 15% of damage."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Faster cast and projectile."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Life Steal 15% to 35%. Damage per point 7% to 9%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-skyfall-shot",
  "name": "Skyfall Shot",
  "weapon": "bow",
  "category": "active",
  "subclass": "Sharpshooter",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You shoot an arrow into the sky; after a short delay, it strikes the target area, dealing 229% physical damage to enemies in a wide radius and slowing them by 30% for 2 seconds.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 56,
    "values": {
     "damage": "229%",
     "hits": [
      "229%"
     ]
    }
   },
   "25": {
    "tooltip": "You shoot an arrow into the sky; after a short delay, it strikes the target area, dealing 445% physical damage to enemies in a wide radius and slowing them by 30% for 2 seconds.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 56,
    "values": {
     "damage": "445%",
     "hits": [
      "445%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You shoot an arrow into the sky; after a short delay, it strikes the target area, dealing 220% physical damage to enemies in a wide radius and slowing them by 30% for 2 seconds.\n\nEach additional point grants an extra 9% physical damage to the enemy.",
   "cooldown": 12,
   "mana": 56,
   "values": {
    "damage": "220%",
    "hits": [
     "220%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 9% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 220,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You shoot an arrow into the sky; after a short delay, it strikes the target area, dealing [[220|9]]% physical damage to enemies in a wide radius and slowing them by 30% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   }
  ],
  "icon": "icons/skill-bow-skyfall-shot.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Base damage 180% to 220%. Slows by 30% for 2 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-quick-draw",
  "name": "Quick Draw",
  "weapon": "bow",
  "category": "active",
  "subclass": "Sharpshooter",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You empower your bow for a short time and fire 5 fully drawn arrows consecutively without delay. Each arrow deals 105% physical damage.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 57,
    "values": {
     "damage": "105%",
     "hits": [
      "105%"
     ]
    }
   },
   "25": {
    "tooltip": "You empower your bow for a short time and fire 5 fully drawn arrows consecutively without delay. Each arrow deals 225% physical damage.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 57,
    "values": {
     "damage": "225%",
     "hits": [
      "225%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You empower your bow for a short time and fire 5 fully drawn arrows consecutively without delay. Each arrow deals 100% physical damage.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
   "cooldown": 12,
   "mana": 57,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 5% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You empower your bow for a short time and fire 5 fully drawn arrows consecutively without delay. Each arrow deals [[100|5]]% physical damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "icon": "icons/skill-bow-quick-draw.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "Base damage 60% to 100%."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Hit area increased."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-evasive-shot",
  "name": "Evasive Shot",
  "weapon": "bow",
  "category": "active",
  "subclass": "Sharpshooter",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You slide a short distance in the designated direction, leap into the air and fire a powerful arrow that deals 106% physical damage to enemies, and gain 25% Movement Speed for 3 seconds.\n\nEach additional point grants an extra 6% physical damage and reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 15.6,
    "mana": 70,
    "values": {
     "damage": "106%",
     "hits": [
      "106%"
     ]
    }
   },
   "25": {
    "tooltip": "You slide a short distance in the designated direction, leap into the air and fire a powerful arrow that deals 250% physical damage to enemies, and gain 25% Movement Speed for 3 seconds.\n\nEach additional point grants an extra 6% physical damage and reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 6,
    "mana": 70,
    "values": {
     "damage": "250%",
     "hits": [
      "250%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You slide a short distance in the designated direction, leap into the air and fire a powerful arrow that deals 100% physical damage to enemies, and gain 25% Movement Speed for 3 seconds.\n\nEach additional point grants an extra 6% physical damage and reduces the skill's cooldown by 0.4 seconds.",
   "cooldown": 16,
   "mana": 70,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 6% physical damage and reduces the skill's cooldown by 0.4 seconds.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": -0.4
  },
  "template": "You slide a short distance in the designated direction, leap into the air and fire a powerful arrow that deals [[100|6]]% physical damage to enemies, and gain 25% Movement Speed for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.17",
    "url": "https://store.steampowered.com/news/app/2294660/view/500600651324063778",
    "date": "2026-03-11"
   }
  ],
  "icon": "icons/skill-bow-evasive-shot.png",
  "history": [
   {
    "patch": "v1.0.0.17",
    "date": "2026-03-11",
    "text": "+25% move speed for 3 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-chaining-roots",
  "name": "Chaining Roots",
  "weapon": "bow",
  "category": "active",
  "subclass": "Sharpshooter",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Shoots a cursed vine toward the target; the first enemy hit takes 208% Physical Damage and is slowed by 95% for 2 seconds.\n\nEach point added increases Physical Damage by 8%.",
    "cooldown": 10,
    "mana": 62,
    "values": {
     "damage": "208%",
     "hits": [
      "208%"
     ]
    }
   },
   "25": {
    "tooltip": "Shoots a cursed vine toward the target; the first enemy hit takes 400% Physical Damage and is slowed by 95% for 2 seconds.\n\nEach point added increases Physical Damage by 8%.",
    "cooldown": 10,
    "mana": 62,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Shoots a cursed vine toward the target; the first enemy hit takes 200% Physical Damage and is slowed by 95% for 2 seconds.\n\nEach point added increases Physical Damage by 8%.",
   "cooldown": 10,
   "mana": 62,
   "values": {
    "damage": "200%",
    "hits": [
     "200%"
    ]
   }
  },
  "perPointText": "Each point added increases Physical Damage by 8%.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Shoots a cursed vine toward the target; the first enemy hit takes [[200|8]]% Physical Damage and is slowed by 95% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-bow-chaining-roots.png",
  "issues": []
 },
 {
  "id": "bow-dragons-wrath",
  "name": "Dragon's Wrath",
  "weapon": "bow",
  "category": "ultimate",
  "subclass": "Sharpshooter",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Focuses your bow to unleash a dragon spirit in a straight line, piercing enemies and dealing 330% Physical Damage, knocking them down.\n\nEach point added increases Physical Damage by 30%.",
    "cooldown": 70,
    "mana": 150,
    "values": {
     "damage": "330%",
     "hits": [
      "330%"
     ]
    }
   },
   "25": {
    "tooltip": "Focuses your bow to unleash a dragon spirit in a straight line, piercing enemies and dealing 1050% Physical Damage, knocking them down.\n\nEach point added increases Physical Damage by 30%.",
    "cooldown": 70,
    "mana": 150,
    "values": {
     "damage": "1050%",
     "hits": [
      "1050%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Focuses your bow to unleash a dragon spirit in a straight line, piercing enemies and dealing 300% Physical Damage, knocking them down.\n\nEach point added increases Physical Damage by 30%.",
   "cooldown": 70,
   "mana": 150,
   "values": {
    "damage": "300%",
    "hits": [
     "300%"
    ]
   }
  },
  "perPointText": "Each point added increases Physical Damage by 30%.",
  "scaling": {
   "values": [
    {
     "base": 300,
     "perPoint": 30
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Focuses your bow to unleash a dragon spirit in a straight line, piercing enemies and dealing [[300|30]]% Physical Damage, knocking them down.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.14",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396973",
    "date": "2026-03-03"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-bow-dragons-wrath.png",
  "history": [
   {
    "patch": "v1.0.0.14",
    "date": "2026-03-03",
    "text": "Fixed sometimes launching upward."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Damage 200% to 300%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-archer-deadeye",
  "name": "Deadeye",
  "weapon": "bow",
  "category": "passive",
  "subclass": "Archer",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Your basic attacks and abilities deal additional True Damage equal to 20% of your Physical Attack."
   },
   "25": {
    "tooltip": "Your basic attacks and abilities deal additional True Damage equal to 20% of your Physical Attack."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "icon": "icons/skill-bow-archer-deadeye.png",
  "history": [
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Bonus damage 10% to 20%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-dual-barrage",
  "name": "Dual Barrage",
  "weapon": "bow",
  "category": "active",
  "subclass": "Archer",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "You unleash two expanding waves of arrows toward the target direction, each consisting of 5 arrows. Each arrow that hits deals 55% physical damage and slows enemies by 35% for 3 seconds.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
    "cooldown": 11,
    "mana": 57,
    "values": {
     "damage": "55%",
     "hits": [
      "55%"
     ]
    }
   },
   "25": {
    "tooltip": "You unleash two expanding waves of arrows toward the target direction, each consisting of 5 arrows. Each arrow that hits deals 175% physical damage and slows enemies by 35% for 3 seconds.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
    "cooldown": 11,
    "mana": 57,
    "values": {
     "damage": "175%",
     "hits": [
      "175%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You unleash two expanding waves of arrows toward the target direction, each consisting of 5 arrows. Each arrow that hits deals 50% physical damage and slows enemies by 35% for 3 seconds.\n\nEach additional point grants an extra 5% physical damage to the enemy.",
   "cooldown": 11,
   "mana": 57,
   "values": {
    "damage": "50%",
    "hits": [
     "50%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 5% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 50,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You unleash two expanding waves of arrows toward the target direction, each consisting of 5 arrows. Each arrow that hits deals [[50|5]]% physical damage and slows enemies by 35% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v0.9.9.72",
    "url": "https://store.steampowered.com/news/app/2294660/view/542255146485154973",
    "date": "2026-02-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   }
  ],
  "icon": "icons/skill-bow-dual-barrage.png",
  "history": [
   {
    "patch": "v0.9.9.72",
    "date": "2026-02-01",
    "text": "Can be aimed up and down."
   },
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Fixed the second attack sometimes dealing no damage."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-breakaway",
  "name": "Breakaway",
  "weapon": "bow",
  "category": "active",
  "subclass": "Archer",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You quickly dash toward the target direction, removing all negative effects on you. This maneuver grants you 25% Movement Speed for 3 seconds.\n\nEach additional point reduces the skill's cooldown by 0.3 seconds.",
    "cooldown": 14.7,
    "mana": 48,
    "values": {}
   },
   "25": {
    "tooltip": "You quickly dash toward the target direction, removing all negative effects on you. This maneuver grants you 25% Movement Speed for 3 seconds.\n\nEach additional point reduces the skill's cooldown by 0.3 seconds.",
    "cooldown": 7.5,
    "mana": 48,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "You quickly dash toward the target direction, removing all negative effects on you. This maneuver grants you 25% Movement Speed for 3 seconds.\n\nEach additional point reduces the skill's cooldown by 0.3 seconds.",
   "cooldown": 15,
   "mana": 48,
   "values": {}
  },
  "perPointText": "Each additional point reduces the skill's cooldown by 0.3 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "You quickly dash toward the target direction, removing all negative effects on you. This maneuver grants you 25% Movement Speed for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   }
  ],
  "icon": "icons/skill-bow-breakaway.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Hotfix 1.0.0.8h1 (2026-02-17): fixed cooldown resetting through animation cancelling."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-skyshot",
  "name": "Skyshot",
  "weapon": "bow",
  "category": "active",
  "subclass": "Archer",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You fire a shot that deals 156% physical damage; then leap into the air, fire another shot dealing 156% physical damage, and jump backward. The weapon's recoil pushes you to a safe distance and grants 35% Movement Speed for 4 seconds.\n\nEach additional point grants an extra 6% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 62,
    "values": {
     "damage": "156% + 156%",
     "hits": [
      "156%",
      "156%"
     ]
    }
   },
   "25": {
    "tooltip": "You fire a shot that deals 300% physical damage; then leap into the air, fire another shot dealing 300% physical damage, and jump backward. The weapon's recoil pushes you to a safe distance and grants 35% Movement Speed for 4 seconds.\n\nEach additional point grants an extra 6% physical damage to the enemy.",
    "cooldown": 12,
    "mana": 62,
    "values": {
     "damage": "300% + 300%",
     "hits": [
      "300%",
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You fire a shot that deals 150% physical damage; then leap into the air, fire another shot dealing 150% physical damage, and jump backward. The weapon's recoil pushes you to a safe distance and grants 35% Movement Speed for 4 seconds.\n\nEach additional point grants an extra 6% physical damage to the enemy.",
   "cooldown": 12,
   "mana": 62,
   "values": {
    "damage": "150% + 150%",
    "hits": [
     "150%",
     "150%"
    ]
   }
  },
  "perPointText": "Each additional point grants an extra 6% physical damage to the enemy.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 6
    },
    {
     "base": 150,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You fire a shot that deals [[150|6]]% physical damage; then leap into the air, fire another shot dealing [[150|6]]% physical damage, and jump backward. The weapon's recoil pushes you to a safe distance and grants 35% Movement Speed for 4 seconds.",
  "computed": true,
  "notes": [
   "The tooltip does not say whether the extra 6% per point applies to one or both shots. Both are scaled here."
  ],
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-bow-skyshot.png",
  "issues": []
 },
 {
  "id": "bow-arsenal",
  "name": "Arsenal",
  "weapon": "bow",
  "category": "active",
  "subclass": "Archer",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Unleashes 5 stored arrows in a straight line, dealing 265% Physical Damage to all enemies in their path. Hit enemies have their Physical Defense reduced by 15% for 5 seconds.\n\nEach point added increases Physical Damage by 15%.",
    "cooldown": 12,
    "mana": 76,
    "values": {
     "damage": "265%",
     "hits": [
      "265%"
     ]
    }
   },
   "25": {
    "tooltip": "Unleashes 5 stored arrows in a straight line, dealing 625% Physical Damage to all enemies in their path. Hit enemies have their Physical Defense reduced by 15% for 5 seconds.\n\nEach point added increases Physical Damage by 15%.",
    "cooldown": 12,
    "mana": 76,
    "values": {
     "damage": "625%",
     "hits": [
      "625%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Unleashes 5 stored arrows in a straight line, dealing 250% Physical Damage to all enemies in their path. Hit enemies have their Physical Defense reduced by 15% for 5 seconds.\n\nEach point added increases Physical Damage by 15%.",
   "cooldown": 12,
   "mana": 76,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each point added increases Physical Damage by 15%.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 15
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Unleashes 5 stored arrows in a straight line, dealing [[250|15]]% Physical Damage to all enemies in their path. Hit enemies have their Physical Defense reduced by 15% for 5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-bow-arsenal.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Damage 200% to 250%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "bow-singularity-shot",
  "name": "Singularity Shot",
  "weapon": "bow",
  "category": "active",
  "subclass": "Archer",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Deals 210% Physical Damage to the first enemy hit. The shot then bounces to nearby enemies, pulling them together and dealing 60% Physical Damage to each, while slowing them by 40% for 3 seconds.\n\nEach point added increases the first hit's Physical Damage by 10%.",
    "cooldown": 12,
    "mana": 62,
    "values": {
     "damage": "210% + 60%",
     "hits": [
      "210%",
      "60%"
     ]
    }
   },
   "25": {
    "tooltip": "Deals 450% Physical Damage to the first enemy hit. The shot then bounces to nearby enemies, pulling them together and dealing 60% Physical Damage to each, while slowing them by 40% for 3 seconds.\n\nEach point added increases the first hit's Physical Damage by 10%.",
    "cooldown": 12,
    "mana": 62,
    "values": {
     "damage": "450% + 60%",
     "hits": [
      "450%",
      "60%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Deals 200% Physical Damage to the first enemy hit. The shot then bounces to nearby enemies, pulling them together and dealing 60% Physical Damage to each, while slowing them by 40% for 3 seconds.\n\nEach point added increases the first hit's Physical Damage by 10%.",
   "cooldown": 12,
   "mana": 62,
   "values": {
    "damage": "200% + 60%",
    "hits": [
     "200%",
     "60%"
    ]
   }
  },
  "perPointText": "Each point added increases the first hit's Physical Damage by 10%.",
  "scaling": {
   "values": [
    {
     "base": 200,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Deals [[200|10]]% Physical Damage to the first enemy hit. The shot then bounces to nearby enemies, pulling them together and dealing 60% Physical Damage to each, while slowing them by 40% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-bow-singularity-shot.png",
  "issues": []
 },
 {
  "id": "bow-arrow-rain",
  "name": "Arrow Rain",
  "weapon": "bow",
  "category": "ultimate",
  "subclass": "Archer",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summons two clones to your sides and rains arrows from the sky over the target area, dealing 264% Physical Damage and slowing enemies by 70% for 5 seconds.\n\nEach point added increases Physical Damage by 14%.",
    "cooldown": 70,
    "mana": 156,
    "values": {
     "damage": "264%",
     "hits": [
      "264%"
     ]
    }
   },
   "25": {
    "tooltip": "Summons two clones to your sides and rains arrows from the sky over the target area, dealing 600% Physical Damage and slowing enemies by 70% for 5 seconds.\n\nEach point added increases Physical Damage by 14%.",
    "cooldown": 70,
    "mana": 156,
    "values": {
     "damage": "600%",
     "hits": [
      "600%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summons two clones to your sides and rains arrows from the sky over the target area, dealing 250% Physical Damage and slowing enemies by 70% for 5 seconds.\n\nEach point added increases Physical Damage by 14%.",
   "cooldown": 70,
   "mana": 156,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each point added increases Physical Damage by 14%.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 14
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons two clones to your sides and rains arrows from the sky over the target area, dealing [[250|14]]% Physical Damage and slowing enemies by 70% for 5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-bow-arrow-rain.png",
  "issues": []
 },
 {
  "id": "dual-crossbow-hunter-hunter-instinct",
  "name": "Hunter Instinct",
  "weapon": "dual-crossbow",
  "category": "passive",
  "subclass": "Hunter",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "When you land a successful ability or basic attack, you gain 3% Life Steal for 5 seconds; this effect refreshes with each attack and stacks up to 18%, but all stacks are removed if you do not attack for 3 seconds."
   },
   "25": {
    "tooltip": "When you land a successful ability or basic attack, you gain 3% Life Steal for 5 seconds; this effect refreshes with each attack and stacks up to 18%, but all stacks are removed if you do not attack for 3 seconds."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-hunter-hunter-instinct.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Duration 3 s to 5 s."
   }
  ],
  "issues": [
   {
    "text": "The tooltip contradicts itself: the effect lasts 5 seconds, but all stacks are removed after 3 seconds without attacking. v1.0.0.29 raised the duration from 3 to 5 seconds, so the 3 may be a leftover.",
    "source": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "kind": "analysis",
    "date": "2026-05-25"
   }
  ],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-overkill",
  "name": "Overkill",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Hunter",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Your character gains +15.35% Attack Speed and +15.35% Movement Speed for 3 seconds. Each successful hit refreshes the duration and grants a shield equal to 15% of the damage dealt.\n\nEach point adds +0.35% Attack Speed and +0.35% Movement Speed.",
    "cooldown": 12,
    "mana": 68,
    "values": {}
   },
   "25": {
    "tooltip": "Your character gains +23.75% Attack Speed and +23.75% Movement Speed for 3 seconds. Each successful hit refreshes the duration and grants a shield equal to 15% of the damage dealt.\n\nEach point adds +0.35% Attack Speed and +0.35% Movement Speed.",
    "cooldown": 12,
    "mana": 68,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Your character gains +15% Attack Speed and +15% Movement Speed for 3 seconds. Each successful hit refreshes the duration and grants a shield equal to 15% of the damage dealt.\n\nEach point adds +0.35% Attack Speed and +0.35% Movement Speed.",
   "cooldown": 12,
   "mana": 68,
   "values": {}
  },
  "perPointText": "Each point adds +0.35% Attack Speed and +0.35% Movement Speed.",
  "scaling": {
   "values": [
    {
     "base": 15,
     "perPoint": 0.35
    },
    {
     "base": 15,
     "perPoint": 0.35
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Your character gains +[[15|0.35]]% Attack Speed and +[[15|0.35]]% Movement Speed for 3 seconds. Each successful hit refreshes the duration and grants a shield equal to 15% of the damage dealt.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.14",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396973",
    "date": "2026-03-03"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "conflicts": [
   {
    "field": "attack speed (base)",
    "values": [
     {
      "value": 15,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 20,
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "Movement speed matches the patch (15%)."
   }
  ],
  "icon": "icons/skill-dual-crossbow-overkill.png",
  "history": [
   {
    "patch": "v1.0.0.14",
    "date": "2026-03-03",
    "text": "Fixed wrong amount of attack speed."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown 12 s. Attack speed 20%. Move speed 15%. Per level 0.5% to 0.35%."
   }
  ],
  "issues": []
 },
 {
  "id": "dual-crossbow-multi-shot",
  "name": "Multi-Shot",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Hunter",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "For 3 seconds, your Movement Speed increases by 35%, your Critical Strike Chance increases by 20%, and you spin to deal 98% Physical Damage to all nearby enemies.\n\nEach added point grants an additional 3% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "98%",
     "hits": [
      "98%"
     ]
    }
   },
   "25": {
    "tooltip": "For 3 seconds, your Movement Speed increases by 35%, your Critical Strike Chance increases by 20%, and you spin to deal 170% Physical Damage to all nearby enemies.\n\nEach added point grants an additional 3% Physical Damage to enemies.",
    "cooldown": 11,
    "mana": 50,
    "values": {
     "damage": "170%",
     "hits": [
      "170%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "For 3 seconds, your Movement Speed increases by 35%, your Critical Strike Chance increases by 20%, and you spin to deal 95% Physical Damage to all nearby enemies.\n\nEach added point grants an additional 3% Physical Damage to enemies.",
   "cooldown": 11,
   "mana": 50,
   "values": {
    "damage": "95%",
    "hits": [
     "95%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 3% Physical Damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 95,
     "perPoint": 3
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "For 3 seconds, your Movement Speed increases by 35%, your Critical Strike Chance increases by 20%, and you spin to deal [[95|3]]% Physical Damage to all nearby enemies.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-multi-shot.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base damage 60% to 95%. Move speed 20% to 35%. Per point 2% to 3%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-quick-step",
  "name": "Quick Step",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Hunter",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dash forward a short distance; your next attack deals 67% more damage.\n\nEach point adds +2% extra damage to the next attack and reduces cooldown by 0.2 s.",
    "cooldown": 9.8,
    "mana": 56,
    "values": {}
   },
   "25": {
    "tooltip": "Dash forward a short distance; your next attack deals 115% more damage.\n\nEach point adds +2% extra damage to the next attack and reduces cooldown by 0.2 s.",
    "cooldown": 5,
    "mana": 56,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Dash forward a short distance; your next attack deals 65% more damage.\n\nEach point adds +2% extra damage to the next attack and reduces cooldown by 0.2 s.",
   "cooldown": 10,
   "mana": 56,
   "values": {}
  },
  "perPointText": "Each point adds +2% extra damage to the next attack and reduces cooldown by 0.2 s.",
  "scaling": {
   "values": [
    {
     "base": 65,
     "perPoint": 2
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Dash forward a short distance; your next attack deals [[65|2]]% more damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-quick-step.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Initial damage 50% to 65%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-bolt-hail",
  "name": "Bolt Hail",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Hunter",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Rain bolts on a target circular area, dealing 138% Physical Damage, reducing Movement Speed by 70% and Physical Defense by 25% for 3 seconds.\n\nEach point adds +8% Physical Damage.",
    "cooldown": 12,
    "mana": 70,
    "values": {
     "damage": "138%",
     "hits": [
      "138%"
     ]
    }
   },
   "25": {
    "tooltip": "Rain bolts on a target circular area, dealing 330% Physical Damage, reducing Movement Speed by 70% and Physical Defense by 25% for 3 seconds.\n\nEach point adds +8% Physical Damage.",
    "cooldown": 12,
    "mana": 70,
    "values": {
     "damage": "330%",
     "hits": [
      "330%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Rain bolts on a target circular area, dealing 130% Physical Damage, reducing Movement Speed by 70% and Physical Defense by 25% for 3 seconds.\n\nEach point adds +8% Physical Damage.",
   "cooldown": 12,
   "mana": 70,
   "values": {
    "damage": "130%",
    "hits": [
     "130%"
    ]
   }
  },
  "perPointText": "Each point adds +8% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 130,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Rain bolts on a target circular area, dealing [[130|8]]% Physical Damage, reducing Movement Speed by 70% and Physical Defense by 25% for 3 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-bolt-hail.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Damage 160% to 130%. Slow 40% to 70%. Physical Defense reduction 20% to 25%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-cleanse",
  "name": "Cleanse",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Hunter",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Instantly remove all negative effects and become invisible, gaining +21.5% Movement Speed for 2.5 seconds.\n\nEach point reduces cooldown by 0.3 s and adds +1.5% Movement Speed.",
    "cooldown": 18.7,
    "mana": 72,
    "values": {}
   },
   "25": {
    "tooltip": "Instantly remove all negative effects and become invisible, gaining +57.5% Movement Speed for 2.5 seconds.\n\nEach point reduces cooldown by 0.3 s and adds +1.5% Movement Speed.",
    "cooldown": 11.5,
    "mana": 72,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Instantly remove all negative effects and become invisible, gaining +20% Movement Speed for 2.5 seconds.\n\nEach point reduces cooldown by 0.3 s and adds +1.5% Movement Speed.",
   "cooldown": 19,
   "mana": 72,
   "values": {}
  },
  "perPointText": "Each point reduces cooldown by 0.3 s and adds +1.5% Movement Speed.",
  "scaling": {
   "values": [
    {
     "base": 20,
     "perPoint": 1.5
    }
   ],
   "cooldownPerPoint": -0.3
  },
  "template": "Instantly remove all negative effects and become invisible, gaining +[[20|1.5]]% Movement Speed for 2.5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-cleanse.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Base speed 20%. Per level 2% to 1.5%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-doom-barrage",
  "name": "Doom Barrage",
  "weapon": "dual-crossbow",
  "category": "ultimate",
  "subclass": "Hunter",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Unleash a barrage of arrows in a cone in front of you for 3 seconds, dealing 300% Physical Damage to all hit targets.\n\nEach point adds +25% Physical Damage.",
    "cooldown": 60,
    "mana": 143,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   },
   "25": {
    "tooltip": "Unleash a barrage of arrows in a cone in front of you for 3 seconds, dealing 900% Physical Damage to all hit targets.\n\nEach point adds +25% Physical Damage.",
    "cooldown": 60,
    "mana": 143,
    "values": {
     "damage": "900%",
     "hits": [
      "900%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Unleash a barrage of arrows in a cone in front of you for 3 seconds, dealing 275% Physical Damage to all hit targets.\n\nEach point adds +25% Physical Damage.",
   "cooldown": 60,
   "mana": 143,
   "values": {
    "damage": "275%",
    "hits": [
     "275%"
    ]
   }
  },
  "perPointText": "Each point adds +25% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 275,
     "perPoint": 25
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Unleash a barrage of arrows in a cone in front of you for 3 seconds, dealing [[275|25]]% Physical Damage to all hit targets.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-dual-crossbow-doom-barrage.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Damage 200% to 275%. Cooldown 70 s to 60 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-marksman-relentless-pursuit",
  "name": "Relentless Pursuit",
  "weapon": "dual-crossbow",
  "category": "passive",
  "subclass": "Marksman",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each successful basic attack grants 1 stack; upon reaching 8 stacks, the first ability you use consumes all stacks and does not trigger cooldown."
   },
   "25": {
    "tooltip": "Each successful basic attack grants 1 stack; upon reaching 8 stacks, the first ability you use consumes all stacks and does not trigger cooldown."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.9",
    "url": "https://store.steampowered.com/news/app/2294660/view/498346952550777580",
    "date": "2026-02-19"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-dual-crossbow-marksman-relentless-pursuit.png",
  "history": [
   {
    "patch": "v1.0.0.9",
    "date": "2026-02-19",
    "text": "Needs 10 stacks. Hunt Thrill is no longer affected."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Stacks needed 10 to 8."
   }
  ],
  "issues": [
   {
    "text": "The tooltip says \"the first ability you use\" skips its cooldown. Hunt Thrill is excluded since v1.0.0.9, and the tooltip does not say so.",
    "source": "https://store.steampowered.com/news/app/2294660/view/498346952550777580",
    "kind": "official",
    "date": "2026-02-19"
   },
   {
    "text": "A player reports the passive can no longer be used with the ultimate after 10 stacks (2026-02-25). This matches the v1.0.0.9 change.",
    "source": "https://steamcommunity.com/app/2294660/discussions/0/767437371805576024/",
    "kind": "player",
    "date": "2026-02-25"
   }
  ],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-explosive-arrow",
  "name": "Explosive Arrow",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Marksman",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Focus briefly and fire an arrow that explodes on impact, dealing 197% Physical Damage to nearby enemies.\n\nEach point adds +7% Physical Damage.",
    "cooldown": 10,
    "mana": 54,
    "values": {
     "damage": "197%",
     "hits": [
      "197%"
     ]
    }
   },
   "25": {
    "tooltip": "Focus briefly and fire an arrow that explodes on impact, dealing 365% Physical Damage to nearby enemies.\n\nEach point adds +7% Physical Damage.",
    "cooldown": 10,
    "mana": 54,
    "values": {
     "damage": "365%",
     "hits": [
      "365%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Focus briefly and fire an arrow that explodes on impact, dealing 190% Physical Damage to nearby enemies.\n\nEach point adds +7% Physical Damage.",
   "cooldown": 10,
   "mana": 54,
   "values": {
    "damage": "190%",
    "hits": [
     "190%"
    ]
   }
  },
  "perPointText": "Each point adds +7% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 190,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Focus briefly and fire an arrow that explodes on impact, dealing [[190|7]]% Physical Damage to nearby enemies.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "icon": "icons/skill-dual-crossbow-explosive-arrow.png",
  "history": [
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Faster cast, larger area."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-ballista",
  "name": "Ballista",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Marksman",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Deploy two Ballistae that rapidly fire across a wide area, dealing a total of 264% Physical Damage during their firing duration.\n\nEach point adds +14% Physical Damage.",
    "cooldown": 12,
    "mana": 54,
    "values": {
     "damage": "264%",
     "hits": [
      "264%"
     ]
    }
   },
   "25": {
    "tooltip": "Deploy two Ballistae that rapidly fire across a wide area, dealing a total of 600% Physical Damage during their firing duration.\n\nEach point adds +14% Physical Damage.",
    "cooldown": 12,
    "mana": 54,
    "values": {
     "damage": "600%",
     "hits": [
      "600%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Deploy two Ballistae that rapidly fire across a wide area, dealing a total of 250% Physical Damage during their firing duration.\n\nEach point adds +14% Physical Damage.",
   "cooldown": 12,
   "mana": 54,
   "values": {
    "damage": "250%",
    "hits": [
     "250%"
    ]
   }
  },
  "perPointText": "Each point adds +14% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 250,
     "perPoint": 14
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Deploy two Ballistae that rapidly fire across a wide area, dealing a total of [[250|14]]% Physical Damage during their firing duration.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   }
  ],
  "icon": "icons/skill-dual-crossbow-ballista.png",
  "history": [
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Range +20%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-stun-bomb",
  "name": "Stun Bomb",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Marksman",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Throw a bomb at the target area; the explosion deals 246% Physical Damage and stuns enemies for 1 second.\n\nEach point adds +6% Physical Damage.",
    "cooldown": 12,
    "mana": 68,
    "values": {
     "damage": "246%",
     "hits": [
      "246%"
     ]
    }
   },
   "25": {
    "tooltip": "Throw a bomb at the target area; the explosion deals 390% Physical Damage and stuns enemies for 1 second.\n\nEach point adds +6% Physical Damage.",
    "cooldown": 12,
    "mana": 68,
    "values": {
     "damage": "390%",
     "hits": [
      "390%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Throw a bomb at the target area; the explosion deals 240% Physical Damage and stuns enemies for 1 second.\n\nEach point adds +6% Physical Damage.",
   "cooldown": 12,
   "mana": 68,
   "values": {
    "damage": "240%",
    "hits": [
     "240%"
    ]
   }
  },
  "perPointText": "Each point adds +6% Physical Damage.",
  "scaling": {
   "values": [
    {
     "base": 240,
     "perPoint": 6
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Throw a bomb at the target area; the explosion deals [[240|6]]% Physical Damage and stuns enemies for 1 second.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   }
  ],
  "conflicts": [
   {
    "field": "stun duration (s)",
    "values": [
     {
      "value": 1,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 0.75,
      "source": "Patch v1.0.0.28 (2026-05-06)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible."
   }
  ],
  "icon": "icons/skill-dual-crossbow-stun-bomb.png",
  "history": [
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Stun 0.5 s."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Base damage 200% to 240%."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Stun 0.75 s."
   }
  ],
  "issues": []
 },
 {
  "id": "dual-crossbow-steel-trap",
  "name": "Steel Trap",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Marksman",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "The trap you throw slows the enemy by 99% for 1.5 seconds and reduces the enemy's attack and defense values by 13% for 3 seconds. It also deals 150% Physical Damage.\n\nEach added point further reduces the enemy's attack and defense values by an additional 0.5%.",
    "cooldown": 15,
    "mana": 50,
    "values": {
     "damage": "150%",
     "hits": [
      "150%"
     ]
    }
   },
   "25": {
    "tooltip": "The trap you throw slows the enemy by 99% for 1.5 seconds and reduces the enemy's attack and defense values by 25% for 3 seconds. It also deals 150% Physical Damage.\n\nEach added point further reduces the enemy's attack and defense values by an additional 0.5%.",
    "cooldown": 15,
    "mana": 50,
    "values": {
     "damage": "150%",
     "hits": [
      "150%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "The trap you throw slows the enemy by 99% for 1.5 seconds and reduces the enemy's attack and defense values by 12.5% for 3 seconds. It also deals 150% Physical Damage.\n\nEach added point further reduces the enemy's attack and defense values by an additional 0.5%.",
   "cooldown": 15,
   "mana": 50,
   "values": {
    "damage": "150%",
    "hits": [
     "150%"
    ]
   }
  },
  "perPointText": "Each added point further reduces the enemy's attack and defense values by an additional 0.5%.",
  "scaling": {
   "values": [
    {
     "base": 12.5,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "The trap you throw slows the enemy by 99% for 1.5 seconds and reduces the enemy's attack and defense values by [[12.5|0.5]]% for 3 seconds. It also deals 150% Physical Damage.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.25",
    "url": "https://store.steampowered.com/news/app/2294660/view/725783900692939382",
    "date": "2026-04-20"
   }
  ],
  "conflicts": [
   {
    "field": "slow (%)",
    "values": [
     {
      "value": 99,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 90,
      "source": "Patch v1.0.0.25 (2026-04-20)"
     }
    ],
    "note": "The patch is older than the tooltip, so a later unlisted change is possible."
   }
  ],
  "icon": "icons/skill-dual-crossbow-steel-trap.png",
  "history": [
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Armor reduction 50% to 25%."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Triggers instantly. Slow 90% for 1.5 s."
   },
   {
    "patch": "v1.0.0.25",
    "date": "2026-04-20",
    "text": "Projectile speed +50%."
   }
  ],
  "notes": [],
  "issues": []
 },
 {
  "id": "dual-crossbow-prowl-step",
  "name": "Prowl Step",
  "weapon": "dual-crossbow",
  "category": "active",
  "subclass": "Marksman",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Become Ethereal for 1.5 seconds (taking no damage) and gain +100% Movement Speed.\n\nEach point reduces cooldown by 0.3 s.",
    "cooldown": 14.7,
    "mana": 68,
    "values": {}
   },
   "25": {
    "tooltip": "Become Ethereal for 1.5 seconds (taking no damage) and gain +100% Movement Speed.\n\nEach point reduces cooldown by 0.3 s.",
    "cooldown": 7.5,
    "mana": 68,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Become Ethereal for 1.5 seconds (taking no damage) and gain +100% Movement Speed.\n\nEach point reduces cooldown by 0.3 s.",
   "cooldown": 15,
   "mana": 68,
   "values": {}
  },
  "perPointText": "Each point reduces cooldown by 0.3 s.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.3
  },
  "template": "Become Ethereal for 1.5 seconds (taking no damage) and gain +100% Movement Speed.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.9",
    "url": "https://store.steampowered.com/news/app/2294660/view/498346952550777580",
    "date": "2026-02-19"
   }
  ],
  "icon": "icons/skill-dual-crossbow-prowl-step.png",
  "history": [
   {
    "patch": "v1.0.0.9",
    "date": "2026-02-19",
    "text": "Intangible for 1.5 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "dual-crossbow-hunt-thrill",
  "name": "Hunt Thrill",
  "weapon": "dual-crossbow",
  "category": "ultimate",
  "subclass": "Marksman",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Instantly resets all skill cooldowns and grants +35% Movement Speed, +35% Attack Speed and +35% Physical Attack for 7 seconds.\n\nEach point reduces the cooldown by 1 seconds.",
    "cooldown": 64,
    "mana": 156,
    "values": {}
   },
   "25": {
    "tooltip": "Instantly resets all skill cooldowns and grants +35% Movement Speed, +35% Attack Speed and +35% Physical Attack for 7 seconds.\n\nEach point reduces the cooldown by 1 seconds.",
    "cooldown": 40,
    "mana": 156,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Instantly resets all skill cooldowns and grants +35% Movement Speed, +35% Attack Speed and +35% Physical Attack for 7 seconds.\n\nEach point reduces the cooldown by 1 seconds.",
   "cooldown": 65,
   "mana": 156,
   "values": {}
  },
  "perPointText": "Each point reduces the cooldown by 1 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -1
  },
  "template": "Instantly resets all skill cooldowns and grants +35% Movement Speed, +35% Attack Speed and +35% Physical Attack for 7 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-dual-crossbow-hunt-thrill.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Cooldown 100 s to 65 s. Per point 2 s to 1 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-elementalist-elementalist",
  "name": "Elementalist",
  "weapon": "arcane-staff",
  "category": "passive",
  "subclass": "Elementalist",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each time you switch between elemental forms, you gain an element-specific stack. When your next Element Step ability is used, this stack is consumed and the ability effect changes based on the active form. Additionally, each elemental ability grants a Sync Stack for 5 seconds; while this stack is active, the next elemental ability consumes it and grants different effects depending on the element: in Fire Form, burn duration increases by 1 second and damage increases by 30%; in Ice Form, freeze duration increases by 1 second; in Lightning Form, Critical Damage Multiplier increases by 30%; in Wind Form, slow effect increases by 30%; in Earth Form, defense reduction effects on targets increase by 20%."
   },
   "25": {
    "tooltip": "Each time you switch between elemental forms, you gain an element-specific stack. When your next Element Step ability is used, this stack is consumed and the ability effect changes based on the active form. Additionally, each elemental ability grants a Sync Stack for 5 seconds; while this stack is active, the next elemental ability consumes it and grants different effects depending on the element: in Fire Form, burn duration increases by 1 second and damage increases by 30%; in Ice Form, freeze duration increases by 1 second; in Lightning Form, Critical Damage Multiplier increases by 30%; in Wind Form, slow effect increases by 30%; in Earth Form, defense reduction effects on targets increase by 20%."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-arcane-staff-elementalist-elementalist.png",
  "issues": []
 },
 {
  "id": "arcane-staff-tornado",
  "name": "Tornado",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Elementalist",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Creates a powerful wind vortex at the selected area, pulling all enemies within range toward the center and dealing 148% Magic Damage. Enemies caught in the vortex are slowed by 70% for 2 seconds.\n\nEach added point deals an additional 8% Magic Damage.",
    "cooldown": 13,
    "mana": 60,
    "values": {
     "damage": "148%",
     "hits": [
      "148%"
     ]
    }
   },
   "25": {
    "tooltip": "Creates a powerful wind vortex at the selected area, pulling all enemies within range toward the center and dealing 340% Magic Damage. Enemies caught in the vortex are slowed by 70% for 2 seconds.\n\nEach added point deals an additional 8% Magic Damage.",
    "cooldown": 13,
    "mana": 60,
    "values": {
     "damage": "340%",
     "hits": [
      "340%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Creates a powerful wind vortex at the selected area, pulling all enemies within range toward the center and dealing 140% Magic Damage. Enemies caught in the vortex are slowed by 70% for 2 seconds.\n\nEach added point deals an additional 8% Magic Damage.",
   "cooldown": 13,
   "mana": 60,
   "values": {
    "damage": "140%",
    "hits": [
     "140%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 8% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 140,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Creates a powerful wind vortex at the selected area, pulling all enemies within range toward the center and dealing [[140|8]]% Magic Damage. Enemies caught in the vortex are slowed by 70% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   }
  ],
  "icon": "icons/skill-arcane-staff-tornado.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Pull range +30%."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "0.7 s warning before impact."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Maximum range -10%."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Player pull range reduced."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-meteor",
  "name": "Meteor",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Elementalist",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Manipulates the fire element in the sky to summon a massive meteor. The meteor crashes into the designated target point, creating a devastating explosion over a wide area and dealing 114% magic damage. It also applies a burning effect for 2 seconds, dealing 30% magic damage per second.\n\nEach added point deals an additional 14% magic damage to enemies.",
    "cooldown": 13,
    "mana": 52,
    "values": {
     "damage": "114% + 30%",
     "hits": [
      "114%",
      "30%"
     ]
    }
   },
   "25": {
    "tooltip": "Manipulates the fire element in the sky to summon a massive meteor. The meteor crashes into the designated target point, creating a devastating explosion over a wide area and dealing 450% magic damage. It also applies a burning effect for 2 seconds, dealing 30% magic damage per second.\n\nEach added point deals an additional 14% magic damage to enemies.",
    "cooldown": 13,
    "mana": 52,
    "values": {
     "damage": "450% + 30%",
     "hits": [
      "450%",
      "30%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Manipulates the fire element in the sky to summon a massive meteor. The meteor crashes into the designated target point, creating a devastating explosion over a wide area and dealing 100% magic damage. It also applies a burning effect for 2 seconds, dealing 30% magic damage per second.\n\nEach added point deals an additional 14% magic damage to enemies.",
   "cooldown": 13,
   "mana": 52,
   "values": {
    "damage": "100% + 30%",
    "hits": [
     "100%",
     "30%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 14% magic damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 14
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Manipulates the fire element in the sky to summon a massive meteor. The meteor crashes into the designated target point, creating a devastating explosion over a wide area and dealing [[100|14]]% magic damage. It also applies a burning effect for 2 seconds, dealing 30% magic damage per second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   }
  ],
  "icon": "icons/skill-arcane-staff-meteor.png",
  "history": [
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Crowd control removed."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Maximum range -10%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-ice-cage",
  "name": "Ice Cage",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Elementalist",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Freezes the selected area with intense ice energy, dealing 149% Magic Damage and freezing enemies for 2 seconds. Frozen targets cannot move, attack, or use abilities. If the Elementalist is affected, they cannot move but take no damage and heal +100% of their Magic AP each second.\n\nEach added point deals an additional 9% Magic Damage.",
    "cooldown": 15,
    "mana": 60,
    "values": {
     "damage": "149%",
     "hits": [
      "149%"
     ]
    }
   },
   "25": {
    "tooltip": "Freezes the selected area with intense ice energy, dealing 365% Magic Damage and freezing enemies for 2 seconds. Frozen targets cannot move, attack, or use abilities. If the Elementalist is affected, they cannot move but take no damage and heal +100% of their Magic AP each second.\n\nEach added point deals an additional 9% Magic Damage.",
    "cooldown": 15,
    "mana": 60,
    "values": {
     "damage": "365%",
     "hits": [
      "365%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Freezes the selected area with intense ice energy, dealing 140% Magic Damage and freezing enemies for 2 seconds. Frozen targets cannot move, attack, or use abilities. If the Elementalist is affected, they cannot move but take no damage and heal +100% of their Magic AP each second.\n\nEach added point deals an additional 9% Magic Damage.",
   "cooldown": 15,
   "mana": 60,
   "values": {
    "damage": "140%",
    "hits": [
     "140%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 9% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 140,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Freezes the selected area with intense ice energy, dealing [[140|9]]% Magic Damage and freezing enemies for 2 seconds. Frozen targets cannot move, attack, or use abilities. If the Elementalist is affected, they cannot move but take no damage and heal +100% of their Magic AP each second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   }
  ],
  "icon": "icons/skill-arcane-staff-ice-cage.png",
  "history": [
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "0.7 s warning before impact."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Maximum range -10%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-thunderstrike",
  "name": "Thunderstrike",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Elementalist",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Strikes the selected area with a concentrated lightning bolt, dealing 190% Magic Damage.\n\nEach added point deals an additional 10% Magic Damage.",
    "cooldown": 13,
    "mana": 88,
    "values": {
     "damage": "190%",
     "hits": [
      "190%"
     ]
    }
   },
   "25": {
    "tooltip": "Strikes the selected area with a concentrated lightning bolt, dealing 430% Magic Damage.\n\nEach added point deals an additional 10% Magic Damage.",
    "cooldown": 13,
    "mana": 88,
    "values": {
     "damage": "430%",
     "hits": [
      "430%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Strikes the selected area with a concentrated lightning bolt, dealing 180% Magic Damage.\n\nEach added point deals an additional 10% Magic Damage.",
   "cooldown": 13,
   "mana": 88,
   "values": {
    "damage": "180%",
    "hits": [
     "180%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 10% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 180,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Strikes the selected area with a concentrated lightning bolt, dealing [[180|10]]% Magic Damage.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-arcane-staff-thunderstrike.png",
  "issues": []
 },
 {
  "id": "arcane-staff-earths-wake",
  "name": "Earth's Wake",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Elementalist",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Shatters the ground in front of you, raising three-stage rock pillars in a cone shape, dealing 147% Magic Damage and reducing enemies' Physical and Magic Defense by 20% for 5 seconds.\n\nEach added point deals an additional 7% Magic Damage.",
    "cooldown": 13,
    "mana": 85,
    "values": {
     "damage": "147%",
     "hits": [
      "147%"
     ]
    }
   },
   "25": {
    "tooltip": "Shatters the ground in front of you, raising three-stage rock pillars in a cone shape, dealing 315% Magic Damage and reducing enemies' Physical and Magic Defense by 20% for 5 seconds.\n\nEach added point deals an additional 7% Magic Damage.",
    "cooldown": 13,
    "mana": 85,
    "values": {
     "damage": "315%",
     "hits": [
      "315%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Shatters the ground in front of you, raising three-stage rock pillars in a cone shape, dealing 140% Magic Damage and reducing enemies' Physical and Magic Defense by 20% for 5 seconds.\n\nEach added point deals an additional 7% Magic Damage.",
   "cooldown": 13,
   "mana": 85,
   "values": {
    "damage": "140%",
    "hits": [
     "140%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 7% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 140,
     "perPoint": 7
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Shatters the ground in front of you, raising three-stage rock pillars in a cone shape, dealing [[140|7]]% Magic Damage and reducing enemies' Physical and Magic Defense by 20% for 5 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-arcane-staff-earths-wake.png",
  "history": [
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Defense reduction 3 s to 5 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-elemental-dash",
  "name": "Elemental Dash",
  "weapon": "arcane-staff",
  "category": "ultimate",
  "subclass": "Elementalist",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Causes the Elementalist to dash rapidly toward the selected direction and grants an additional effect based on the current elemental form: Flame Form leaves behind a trail of fire at the landing location that lasts 3 seconds and deals 75% burn damage to enemies every 0.5 seconds; Ice Form creates a freezing trail that slows enemies by 40% for 2 seconds; Earth Form grants 25% Physical Defense for 5 seconds; Lightning Form guarantees that the first attack used after dashing will be a 100% critical hit; Wind Form grants 25% Movement Speed for 3 seconds. If no elemental form is active, none of these effects are applied. Upon using this skill, your character becomes immune to negative effects for 1 second.\n\nEach point added reduces the cooldown of the skill by 0.2 seconds.",
    "cooldown": 19.8,
    "mana": 85,
    "values": {}
   },
   "25": {
    "tooltip": "Causes the Elementalist to dash rapidly toward the selected direction and grants an additional effect based on the current elemental form: Flame Form leaves behind a trail of fire at the landing location that lasts 3 seconds and deals 75% burn damage to enemies every 0.5 seconds; Ice Form creates a freezing trail that slows enemies by 40% for 2 seconds; Earth Form grants 25% Physical Defense for 5 seconds; Lightning Form guarantees that the first attack used after dashing will be a 100% critical hit; Wind Form grants 25% Movement Speed for 3 seconds. If no elemental form is active, none of these effects are applied. Upon using this skill, your character becomes immune to negative effects for 1 second.\n\nEach point added reduces the cooldown of the skill by 0.2 seconds.",
    "cooldown": 15,
    "mana": 85,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Causes the Elementalist to dash rapidly toward the selected direction and grants an additional effect based on the current elemental form: Flame Form leaves behind a trail of fire at the landing location that lasts 3 seconds and deals 75% burn damage to enemies every 0.5 seconds; Ice Form creates a freezing trail that slows enemies by 40% for 2 seconds; Earth Form grants 25% Physical Defense for 5 seconds; Lightning Form guarantees that the first attack used after dashing will be a 100% critical hit; Wind Form grants 25% Movement Speed for 3 seconds. If no elemental form is active, none of these effects are applied. Upon using this skill, your character becomes immune to negative effects for 1 second.\n\nEach point added reduces the cooldown of the skill by 0.2 seconds.",
   "cooldown": 20,
   "mana": 85,
   "values": {}
  },
  "perPointText": "Each point added reduces the cooldown of the skill by 0.2 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.2
  },
  "template": "Causes the Elementalist to dash rapidly toward the selected direction and grants an additional effect based on the current elemental form: Flame Form leaves behind a trail of fire at the landing location that lasts 3 seconds and deals 75% burn damage to enemies every 0.5 seconds; Ice Form creates a freezing trail that slows enemies by 40% for 2 seconds; Earth Form grants 25% Physical Defense for 5 seconds; Lightning Form guarantees that the first attack used after dashing will be a 100% critical hit; Wind Form grants 25% Movement Speed for 3 seconds. If no elemental form is active, none of these effects are applied. Upon using this skill, your character becomes immune to negative effects for 1 second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.8",
    "url": "https://store.steampowered.com/news/app/2294660/view/603055190765994287",
    "date": "2026-02-16"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.28",
    "url": "https://store.steampowered.com/news/app/2294660/view/658231711192056182",
    "date": "2026-05-06"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   }
  ],
  "icon": "icons/skill-arcane-staff-elemental-dash.png",
  "history": [
   {
    "patch": "v1.0.0.8",
    "date": "2026-02-16",
    "text": "Longer range, passes through targets, 1 s immunity to negative effects."
   },
   {
    "patch": "v1.0.0.28",
    "date": "2026-05-06",
    "text": "Cooldown 15 s to 25 s."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Cooldown 25 s to 20 s."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-necromancer-necromancer",
  "name": "Necromancer",
  "weapon": "arcane-staff",
  "category": "passive",
  "subclass": "Necromancer",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "When you use the skill, you lose 1.5% of your current Health; afterwards, you heal for 10% of the damage you deal. Additionally, skill damage scales only with 148% of Magic AP (Health no longer increases damage). Basic attacks scale only with Magic AP."
   },
   "25": {
    "tooltip": "When you use the skill, you lose 1.5% of your current Health; afterwards, you heal for 10% of the damage you deal. Additionally, skill damage scales only with 148% of Magic AP (Health no longer increases damage). Basic attacks scale only with Magic AP."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch notes 2026-01-26",
    "url": "https://store.steampowered.com/news/app/2294660/view/525366013426928653",
    "date": "2026-01-26"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-arcane-staff-necromancer-necromancer.png",
  "history": [
   {
    "patch": "notes 2026-01-26",
    "date": "2026-01-26",
    "text": "Adjusted (no details published)."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Scaling 7.5% HP / 50% AP to 4% HP / 90% AP."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Scales only with Magic AP. Skill damage +20% overall."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-maw-of-hell",
  "name": "Maw of Hell",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Necromancer",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Summons a fiery creature that bursts from underground, dealing 108% Magic Damage to all targets in its path and knocking them down briefly.\n\nEach added point deals an additional 8% Magic Damage.",
    "cooldown": 15,
    "mana": 52,
    "values": {
     "damage": "108%",
     "hits": [
      "108%"
     ]
    }
   },
   "25": {
    "tooltip": "Summons a fiery creature that bursts from underground, dealing 300% Magic Damage to all targets in its path and knocking them down briefly.\n\nEach added point deals an additional 8% Magic Damage.",
    "cooldown": 15,
    "mana": 52,
    "values": {
     "damage": "300%",
     "hits": [
      "300%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summons a fiery creature that bursts from underground, dealing 100% Magic Damage to all targets in its path and knocking them down briefly.\n\nEach added point deals an additional 8% Magic Damage.",
   "cooldown": 15,
   "mana": 52,
   "values": {
    "damage": "100%",
    "hits": [
     "100%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 8% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 100,
     "perPoint": 8
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons a fiery creature that bursts from underground, dealing [[100|8]]% Magic Damage to all targets in its path and knocking them down briefly.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-arcane-staff-maw-of-hell.png",
  "issues": []
 },
 {
  "id": "arcane-staff-grave-legion",
  "name": "Grave Legion",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Necromancer",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summoned skeletons emerge from underground and run in the designated direction. When they come into contact with an enemy, they explode, dealing 160% Magic Damage and applying a burn effect that deals damage equal to 15% of your Magic AP per second for 3 seconds.\n\nEach added point grants an additional 10% Magic Damage.",
    "cooldown": 13,
    "mana": 63,
    "values": {
     "damage": "160%",
     "hits": [
      "160%"
     ]
    }
   },
   "25": {
    "tooltip": "Summoned skeletons emerge from underground and run in the designated direction. When they come into contact with an enemy, they explode, dealing 400% Magic Damage and applying a burn effect that deals damage equal to 15% of your Magic AP per second for 3 seconds.\n\nEach added point grants an additional 10% Magic Damage.",
    "cooldown": 13,
    "mana": 63,
    "values": {
     "damage": "400%",
     "hits": [
      "400%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summoned skeletons emerge from underground and run in the designated direction. When they come into contact with an enemy, they explode, dealing 150% Magic Damage and applying a burn effect that deals damage equal to 15% of your Magic AP per second for 3 seconds.\n\nEach added point grants an additional 10% Magic Damage.",
   "cooldown": 13,
   "mana": 63,
   "values": {
    "damage": "150%",
    "hits": [
     "150%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 10% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 10
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summoned skeletons emerge from underground and run in the designated direction. When they come into contact with an enemy, they explode, dealing [[150|10]]% Magic Damage and applying a burn effect that deals damage equal to 15% of your Magic AP per second for 3 seconds.",
  "computed": true,
  "status": "conflicting",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "conflicts": [
   {
    "field": "cooldown per point (s)",
    "values": [
     {
      "value": 0,
      "source": "In-game tooltip 2027-01-01"
     },
     {
      "value": 0.1,
      "source": "Patch v1.0.0.29 (2026-05-25)"
     }
    ],
    "note": "The tooltip lists only +10% damage per point."
   }
  ],
  "icon": "icons/skill-arcane-staff-grave-legion.png",
  "history": [
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Cooldown -0.10 s per point. Damage +10% per point."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "No longer clears the target's buffs."
   }
  ],
  "issues": []
 },
 {
  "id": "arcane-staff-necro-herd",
  "name": "Necro Herd",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Necromancer",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summons cursed horses that rapidly charge forward in the designated direction. Throughout their advance, they deal 96.25% magic damage to all enemies they collide with and reset their shields. Flaming trails remain for a short time along the path the horses travel; enemies standing within these trails suffer a burning effect, taking 10% magic damage per second.\n\nEach added point deals an additional 8.25% magic damage to enemies.",
    "cooldown": 15,
    "mana": 83,
    "values": {
     "damage": "96.25% + 10%",
     "hits": [
      "96.25%",
      "10%"
     ]
    }
   },
   "25": {
    "tooltip": "Summons cursed horses that rapidly charge forward in the designated direction. Throughout their advance, they deal 294.25% magic damage to all enemies they collide with and reset their shields. Flaming trails remain for a short time along the path the horses travel; enemies standing within these trails suffer a burning effect, taking 10% magic damage per second.\n\nEach added point deals an additional 8.25% magic damage to enemies.",
    "cooldown": 15,
    "mana": 83,
    "values": {
     "damage": "294.25% + 10%",
     "hits": [
      "294.25%",
      "10%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summons cursed horses that rapidly charge forward in the designated direction. Throughout their advance, they deal 88% magic damage to all enemies they collide with and reset their shields. Flaming trails remain for a short time along the path the horses travel; enemies standing within these trails suffer a burning effect, taking 10% magic damage per second.\n\nEach added point deals an additional 8.25% magic damage to enemies.",
   "cooldown": 15,
   "mana": 83,
   "values": {
    "damage": "88% + 10%",
    "hits": [
     "88%",
     "10%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 8.25% magic damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 88,
     "perPoint": 8.25
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons cursed horses that rapidly charge forward in the designated direction. Throughout their advance, they deal [[88|8.25]]% magic damage to all enemies they collide with and reset their shields. Flaming trails remain for a short time along the path the horses travel; enemies standing within these trails suffer a burning effect, taking 10% magic damage per second.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.10",
    "url": "https://store.steampowered.com/news/app/2294660/view/498346952550778814",
    "date": "2026-02-21"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.12",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396502",
    "date": "2026-02-27"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.14",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396973",
    "date": "2026-03-03"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.21",
    "url": "https://store.steampowered.com/news/app/2294660/view/506230784633341368",
    "date": "2026-03-23"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   }
  ],
  "icon": "icons/skill-arcane-staff-necro-herd.png",
  "history": [
   {
    "patch": "v1.0.0.10",
    "date": "2026-02-21",
    "text": "Moves in one wave. Total damage made consistent."
   },
   {
    "patch": "v1.0.0.12",
    "date": "2026-02-27",
    "text": "Now hits enemies at your own position."
   },
   {
    "patch": "v1.0.0.14",
    "date": "2026-03-03",
    "text": "Fixed sometimes dealing no damage."
   },
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Removes shields (moved here from Agony Wall)."
   },
   {
    "patch": "v1.0.0.21",
    "date": "2026-03-23",
    "text": "Cooldown 13 s to 15 s."
   },
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Each summon deals damage only once."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-agony-wall",
  "name": "Agony Wall",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Necromancer",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You shape cursed energy to raise a dark wall in front of you. All enemies attempting to pass through it have their Movement Speed reduced by 50% for 2 seconds. Additionally, each enemy passing through takes 53.6% Magic Damage and has their Physical/Magic Defense reduced by 10.5% for 4 seconds.\n\nEach added point grants an additional 3.6% Magic Damage and further reduces Physical/Magic Defense by 0.5%.",
    "cooldown": 13,
    "mana": 83,
    "values": {
     "damage": "53.6%",
     "hits": [
      "53.6%"
     ]
    }
   },
   "25": {
    "tooltip": "You shape cursed energy to raise a dark wall in front of you. All enemies attempting to pass through it have their Movement Speed reduced by 50% for 2 seconds. Additionally, each enemy passing through takes 140% Magic Damage and has their Physical/Magic Defense reduced by 22.5% for 4 seconds.\n\nEach added point grants an additional 3.6% Magic Damage and further reduces Physical/Magic Defense by 0.5%.",
    "cooldown": 13,
    "mana": 83,
    "values": {
     "damage": "140%",
     "hits": [
      "140%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You shape cursed energy to raise a dark wall in front of you. All enemies attempting to pass through it have their Movement Speed reduced by 50% for 2 seconds. Additionally, each enemy passing through takes 50% Magic Damage and has their Physical/Magic Defense reduced by 10% for 4 seconds.\n\nEach added point grants an additional 3.6% Magic Damage and further reduces Physical/Magic Defense by 0.5%.",
   "cooldown": 13,
   "mana": 83,
   "values": {
    "damage": "50%",
    "hits": [
     "50%"
    ]
   }
  },
  "perPointText": "Each added point grants an additional 3.6% Magic Damage and further reduces Physical/Magic Defense by 0.5%.",
  "scaling": {
   "values": [
    {
     "base": 50,
     "perPoint": 3.6
    },
    {
     "base": 10,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You shape cursed energy to raise a dark wall in front of you. All enemies attempting to pass through it have their Movement Speed reduced by 50% for 2 seconds. Additionally, each enemy passing through takes [[50|3.6]]% Magic Damage and has their Physical/Magic Defense reduced by [[10|0.5]]% for 4 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.11",
    "url": "https://store.steampowered.com/news/app/2294660/view/498346952550779001",
    "date": "2026-02-23"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.12",
    "url": "https://store.steampowered.com/news/app/2294660/view/498347586726396502",
    "date": "2026-02-27"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.16",
    "url": "https://store.steampowered.com/news/app/2294660/view/514110819674360011",
    "date": "2026-03-08"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.29",
    "url": "https://store.steampowered.com/news/app/2294660/view/690884077303104156",
    "date": "2026-05-25"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-arcane-staff-agony-wall.png",
  "history": [
   {
    "patch": "v1.0.0.11",
    "date": "2026-02-23",
    "text": "Also removes shields."
   },
   {
    "patch": "v1.0.0.12",
    "date": "2026-02-27",
    "text": "Fixed shields sometimes not being removed."
   },
   {
    "patch": "v1.0.0.16",
    "date": "2026-03-08",
    "text": "Shield removal moved to Necro Herd."
   },
   {
    "patch": "v1.0.0.29",
    "date": "2026-05-25",
    "text": "Reduces Physical and Magic Defense. Slow 60% for 3 s. Damage per point 5% to 3.6%."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Slow 100% for 2 s."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Slow 50%."
   }
  ],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "arcane-staff-inferno-trick",
  "name": "Inferno Trick",
  "weapon": "arcane-staff",
  "category": "active",
  "subclass": "Necromancer",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summons a dragon at your location and leaps backward. After a short delay, the dragon explodes, dealing 159% Magic Damage to all enemies in range and slowing them by 50% for 2 seconds.\n\nEach added point deals an additional 9% Magic Damage.",
    "cooldown": 12,
    "mana": 63,
    "values": {
     "damage": "159%",
     "hits": [
      "159%"
     ]
    }
   },
   "25": {
    "tooltip": "Summons a dragon at your location and leaps backward. After a short delay, the dragon explodes, dealing 375% Magic Damage to all enemies in range and slowing them by 50% for 2 seconds.\n\nEach added point deals an additional 9% Magic Damage.",
    "cooldown": 12,
    "mana": 63,
    "values": {
     "damage": "375%",
     "hits": [
      "375%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summons a dragon at your location and leaps backward. After a short delay, the dragon explodes, dealing 150% Magic Damage to all enemies in range and slowing them by 50% for 2 seconds.\n\nEach added point deals an additional 9% Magic Damage.",
   "cooldown": 12,
   "mana": 63,
   "values": {
    "damage": "150%",
    "hits": [
     "150%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 9% Magic Damage.",
  "scaling": {
   "values": [
    {
     "base": 150,
     "perPoint": 9
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons a dragon at your location and leaps backward. After a short delay, the dragon explodes, dealing [[150|9]]% Magic Damage to all enemies in range and slowing them by 50% for 2 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   }
  ],
  "icon": "icons/skill-arcane-staff-inferno-trick.png",
  "issues": []
 },
 {
  "id": "arcane-staff-revenants-vengeance",
  "name": "Revenant's Vengeance",
  "weapon": "arcane-staff",
  "category": "ultimate",
  "subclass": "Necromancer",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "When an angel of death emerging from the darkness swings its cursed scythe, it deals 204.1% magic damage to all enemies within range. Targets bleed for 5 seconds, taking magic damage each second equal to 15% of your Magic AP, and their physical and magical attack are reduced by 20%.\n\nEach added point deals an additional 9.1% magic damage to enemies.",
    "cooldown": 15,
    "mana": 83,
    "values": {
     "damage": "204.1%",
     "hits": [
      "204.1%"
     ]
    }
   },
   "25": {
    "tooltip": "When an angel of death emerging from the darkness swings its cursed scythe, it deals 422.5% magic damage to all enemies within range. Targets bleed for 5 seconds, taking magic damage each second equal to 15% of your Magic AP, and their physical and magical attack are reduced by 20%.\n\nEach added point deals an additional 9.1% magic damage to enemies.",
    "cooldown": 15,
    "mana": 83,
    "values": {
     "damage": "422.5%",
     "hits": [
      "422.5%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "When an angel of death emerging from the darkness swings its cursed scythe, it deals 195% magic damage to all enemies within range. Targets bleed for 5 seconds, taking magic damage each second equal to 15% of your Magic AP, and their physical and magical attack are reduced by 20%.\n\nEach added point deals an additional 9.1% magic damage to enemies.",
   "cooldown": 15,
   "mana": 83,
   "values": {
    "damage": "195%",
    "hits": [
     "195%"
    ]
   }
  },
  "perPointText": "Each added point deals an additional 9.1% magic damage to enemies.",
  "scaling": {
   "values": [
    {
     "base": 195,
     "perPoint": 9.1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "When an angel of death emerging from the darkness swings its cursed scythe, it deals [[195|9.1]]% magic damage to all enemies within range. Targets bleed for 5 seconds, taking magic damage each second equal to 15% of your Magic AP, and their physical and magical attack are reduced by 20%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.24",
    "url": "https://store.steampowered.com/news/app/2294660/view/509610386809426251",
    "date": "2026-04-13"
   },
   {
    "type": "patch",
    "label": "Patch v1.0.0.36",
    "url": "https://store.steampowered.com/news/app/2294660/view/696519918583022124",
    "date": "2026-07-30"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-arcane-staff-revenants-vengeance.png",
  "history": [
   {
    "patch": "v1.0.0.24",
    "date": "2026-04-13",
    "text": "Target deals 20% less damage for 5 s."
   },
   {
    "patch": "v1.0.0.36",
    "date": "2026-07-30",
    "text": "Base damage 100% to 150%."
   },
   {
    "patch": "v1.5.0.2",
    "date": "2026-12-05",
    "text": "Damage +30%."
   }
  ],
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-spirit-wanderer-soul-weaver",
  "name": "Soul Weaver",
  "weapon": "life-staff",
  "category": "passive",
  "subclass": "Spirit Wanderer",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Each time you deal damage, you gain 1 Soul Stack (maximum 3). Upon reaching 3 stacks, your next hit deals 30% more damage, reduces the target's incoming healing by 40% for 4 seconds, and consumes all Soul Stacks. Basic attacks scale with Magic AP."
   },
   "25": {
    "tooltip": "Each time you deal damage, you gain 1 Soul Stack (maximum 3). Upon reaching 3 stacks, your next hit deals 30% more damage, reduces the target's incoming healing by 40% for 4 seconds, and consumes all Soul Stacks. Basic attacks scale with Magic AP."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-spirit-wanderer-soul-weaver.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-redemption",
  "name": "Redemption",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Spirit Wanderer",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Creates a cursed zone at the designated location for 5 seconds. Enemies inside take 45% Magic Damage every second and their incoming healing is reduced by 50%.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 15.6,
    "mana": 61,
    "values": {
     "damage": "45%",
     "hits": [
      "45%"
     ]
    }
   },
   "25": {
    "tooltip": "Creates a cursed zone at the designated location for 5 seconds. Enemies inside take 45% Magic Damage every second and their incoming healing is reduced by 50%.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
    "cooldown": 6,
    "mana": 61,
    "values": {
     "damage": "45%",
     "hits": [
      "45%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Creates a cursed zone at the designated location for 5 seconds. Enemies inside take 45% Magic Damage every second and their incoming healing is reduced by 50%.\n\nEach additional point reduces the skill's cooldown by 0.4 seconds.",
   "cooldown": 16,
   "mana": 61,
   "values": {
    "damage": "45%",
    "hits": [
     "45%"
    ]
   }
  },
  "perPointText": "Each additional point reduces the skill's cooldown by 0.4 seconds.",
  "scaling": {
   "values": [],
   "cooldownPerPoint": -0.4
  },
  "template": "Creates a cursed zone at the designated location for 5 seconds. Enemies inside take 45% Magic Damage every second and their incoming healing is reduced by 50%.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-redemption.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-mana-tide",
  "name": "Mana Tide",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Spirit Wanderer",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Deals 173% Magic Damage to all enemies in the target area and burns 8% of enemy players' maximum Mana. Deals 100% bonus damage to monsters.\n\nEach additional point increases damage by 3%.",
    "cooldown": 8,
    "mana": 59,
    "values": {
     "damage": "173%",
     "hits": [
      "173%"
     ]
    }
   },
   "25": {
    "tooltip": "Deals 245% Magic Damage to all enemies in the target area and burns 8% of enemy players' maximum Mana. Deals 100% bonus damage to monsters.\n\nEach additional point increases damage by 3%.",
    "cooldown": 8,
    "mana": 59,
    "values": {
     "damage": "245%",
     "hits": [
      "245%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Deals 170% Magic Damage to all enemies in the target area and burns 8% of enemy players' maximum Mana. Deals 100% bonus damage to monsters.\n\nEach additional point increases damage by 3%.",
   "cooldown": 8,
   "mana": 59,
   "values": {
    "damage": "170%",
    "hits": [
     "170%"
    ]
   }
  },
  "perPointText": "Each additional point increases damage by 3%.",
  "scaling": {
   "values": [
    {
     "base": 170,
     "perPoint": 3
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Deals [[170|3]]% Magic Damage to all enemies in the target area and burns 8% of enemy players' maximum Mana. Deals 100% bonus damage to monsters.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-mana-tide.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-soul-beacon",
  "name": "Soul Beacon",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Spirit Wanderer",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summons a soul beacon at the selected location that pulses 3 times, dealing 61% Magic Damage with each pulse and applying Soul Mark, which reduces the target's Magic Defense by 15% for 4 seconds.\n\nEach additional point increases damage by 1%.",
    "cooldown": 9,
    "mana": 61,
    "values": {
     "damage": "61%",
     "hits": [
      "61%"
     ]
    }
   },
   "25": {
    "tooltip": "Summons a soul beacon at the selected location that pulses 3 times, dealing 85% Magic Damage with each pulse and applying Soul Mark, which reduces the target's Magic Defense by 15% for 4 seconds.\n\nEach additional point increases damage by 1%.",
    "cooldown": 9,
    "mana": 61,
    "values": {
     "damage": "85%",
     "hits": [
      "85%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "Summons a soul beacon at the selected location that pulses 3 times, dealing 60% Magic Damage with each pulse and applying Soul Mark, which reduces the target's Magic Defense by 15% for 4 seconds.\n\nEach additional point increases damage by 1%.",
   "cooldown": 9,
   "mana": 61,
   "values": {
    "damage": "60%",
    "hits": [
     "60%"
    ]
   }
  },
  "perPointText": "Each additional point increases damage by 1%.",
  "scaling": {
   "values": [
    {
     "base": 60,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons a soul beacon at the selected location that pulses 3 times, dealing [[60|1]]% Magic Damage with each pulse and applying Soul Mark, which reduces the target's Magic Defense by 15% for 4 seconds.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-soul-beacon.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-soul-cascade",
  "name": "Soul Cascade",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Spirit Wanderer",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "You launch a spirit forward; on impact it releases an area that deals 134% Magic Damage to enemies. Targets under Soul Mark take 30% more damage. Deals 100% bonus damage to monsters.\n\nEach added point increases damage by 4%.",
    "cooldown": 4,
    "mana": 112,
    "values": {
     "damage": "134%",
     "hits": [
      "134%"
     ]
    }
   },
   "25": {
    "tooltip": "You launch a spirit forward; on impact it releases an area that deals 230% Magic Damage to enemies. Targets under Soul Mark take 30% more damage. Deals 100% bonus damage to monsters.\n\nEach added point increases damage by 4%.",
    "cooldown": 4,
    "mana": 112,
    "values": {
     "damage": "230%",
     "hits": [
      "230%"
     ]
    }
   }
  },
  "rank0": {
   "tooltip": "You launch a spirit forward; on impact it releases an area that deals 130% Magic Damage to enemies. Targets under Soul Mark take 30% more damage. Deals 100% bonus damage to monsters.\n\nEach added point increases damage by 4%.",
   "cooldown": 4,
   "mana": 112,
   "values": {
    "damage": "130%",
    "hits": [
     "130%"
    ]
   }
  },
  "perPointText": "Each added point increases damage by 4%.",
  "scaling": {
   "values": [
    {
     "base": 130,
     "perPoint": 4
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "You launch a spirit forward; on impact it releases an area that deals [[130|4]]% Magic Damage to enemies. Targets under Soul Mark take 30% more damage. Deals 100% bonus damage to monsters.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-soul-cascade.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-realm-shift",
  "name": "Realm Shift",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Spirit Wanderer",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Becomes ethereal for 2.1 seconds, taking no damage and gaining 26% Movement Speed.\n\nEach additional point increases Movement Speed by 1% and the duration by 0.1 seconds.",
    "cooldown": 20,
    "mana": 76,
    "values": {}
   },
   "25": {
    "tooltip": "Becomes ethereal for 4.5 seconds, taking no damage and gaining 50% Movement Speed.\n\nEach additional point increases Movement Speed by 1% and the duration by 0.1 seconds.",
    "cooldown": 20,
    "mana": 76,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Becomes ethereal for 2 seconds, taking no damage and gaining 25% Movement Speed.\n\nEach additional point increases Movement Speed by 1% and the duration by 0.1 seconds.",
   "cooldown": 20,
   "mana": 76,
   "values": {}
  },
  "perPointText": "Each additional point increases Movement Speed by 1% and the duration by 0.1 seconds.",
  "scaling": {
   "values": [
    {
     "base": 2,
     "perPoint": 0.1
    },
    {
     "base": 25,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Becomes ethereal for [[2|0.1]] seconds, taking no damage and gaining [[25|1]]% Movement Speed.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-realm-shift.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-divine-intervention",
  "name": "Divine Intervention",
  "weapon": "life-staff",
  "category": "ultimate",
  "subclass": "Spirit Wanderer",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Summons a spirit at the target location that slows nearby enemies by 50% for 1.5 seconds. After 2 seconds it explodes, dealing True Damage equal to +125% of your Magic AP, stunning enemies for 1.5 seconds and destroying enemy players' shields.\n\nEach additional point increases True Damage by +5%.",
    "cooldown": 45,
    "mana": 189,
    "values": {}
   },
   "25": {
    "tooltip": "Summons a spirit at the target location that slows nearby enemies by 50% for 1.5 seconds. After 2 seconds it explodes, dealing True Damage equal to +245% of your Magic AP, stunning enemies for 1.5 seconds and destroying enemy players' shields.\n\nEach additional point increases True Damage by +5%.",
    "cooldown": 45,
    "mana": 189,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Summons a spirit at the target location that slows nearby enemies by 50% for 1.5 seconds. After 2 seconds it explodes, dealing True Damage equal to +120% of your Magic AP, stunning enemies for 1.5 seconds and destroying enemy players' shields.\n\nEach additional point increases True Damage by +5%.",
   "cooldown": 45,
   "mana": 189,
   "values": {}
  },
  "perPointText": "Each additional point increases True Damage by +5%.",
  "scaling": {
   "values": [
    {
     "base": 120,
     "perPoint": 5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Summons a spirit at the target location that slows nearby enemies by 50% for 1.5 seconds. After 2 seconds it explodes, dealing True Damage equal to +[[120|5]]% of your Magic AP, stunning enemies for 1.5 seconds and destroying enemy players' shields.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-divine-intervention.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-hierophant-blessing",
  "name": "Blessing",
  "weapon": "life-staff",
  "category": "passive",
  "subclass": "Hierophant",
  "slot": 0,
  "unlock": "Passive of this subclass; has no ranks",
  "ranks": {
   "1": {
    "tooltip": "Some abilities grant a Blessing stack (Maximum 5) to the target or yourself for a short duration. Units under the Blessing effect deal +2% net damage per stack and receive +5% increased healing per stack. This branch's abilities deal no damage; all healing and shields scale with 12% of your maximum Mana. Basic attacks scale only with Magic AP. In Olympiad battles, the healing of this class is reduced by 90%."
   },
   "25": {
    "tooltip": "Some abilities grant a Blessing stack (Maximum 5) to the target or yourself for a short duration. Units under the Blessing effect deal +2% net damage per stack and receive +5% increased healing per stack. This branch's abilities deal no damage; all healing and shields scale with 12% of your maximum Mana. Basic attacks scale only with Magic AP. In Olympiad battles, the healing of this class is reduced by 90%."
   }
  },
  "computed": false,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-hierophant-blessing.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-divine-resurrection",
  "name": "Divine Resurrection",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Hierophant",
  "slot": 1,
  "unlock": "",
  "ranks": {
   "1": {
    "tooltip": "Select a dead allied player (party, clan or alliance) within 30 meters with your mouse and bring them back to life with 31% of their HP and MP.\n\nEach additional point increases the restored HP and MP by 1% and reduces the cooldown by 1.5 seconds.",
    "cooldown": 88.5,
    "mana": 133,
    "values": {}
   },
   "25": {
    "tooltip": "Select a dead allied player (party, clan or alliance) within 30 meters with your mouse and bring them back to life with 55% of their HP and MP.\n\nEach additional point increases the restored HP and MP by 1% and reduces the cooldown by 1.5 seconds.",
    "cooldown": 52.5,
    "mana": 133,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Select a dead allied player (party, clan or alliance) within 30 meters with your mouse and bring them back to life with 30% of their HP and MP.\n\nEach additional point increases the restored HP and MP by 1% and reduces the cooldown by 1.5 seconds.",
   "cooldown": 90,
   "mana": 133,
   "values": {}
  },
  "perPointText": "Each additional point increases the restored HP and MP by 1% and reduces the cooldown by 1.5 seconds.",
  "scaling": {
   "values": [
    {
     "base": 30,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": -1.5
  },
  "template": "Select a dead allied player (party, clan or alliance) within 30 meters with your mouse and bring them back to life with [[30|1]]% of their HP and MP.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-divine-resurrection.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-divine-mend",
  "name": "Divine Mend",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Hierophant",
  "slot": 2,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Heals a party member within 30 meters by +138% and applies Blessing to them. After pressing the skill, use the mouse wheel to choose your target from the party bars: left-click heals the selected member, right-click always heals yourself. If you are not in a party, both buttons heal you.\n\nEach added point increases healing by +3% and reduces cooldown by 0.1 seconds.",
    "cooldown": 13.9,
    "mana": 63,
    "values": {}
   },
   "25": {
    "tooltip": "Heals a party member within 30 meters by +210% and applies Blessing to them. After pressing the skill, use the mouse wheel to choose your target from the party bars: left-click heals the selected member, right-click always heals yourself. If you are not in a party, both buttons heal you.\n\nEach added point increases healing by +3% and reduces cooldown by 0.1 seconds.",
    "cooldown": 11.5,
    "mana": 63,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Heals a party member within 30 meters by +135% and applies Blessing to them. After pressing the skill, use the mouse wheel to choose your target from the party bars: left-click heals the selected member, right-click always heals yourself. If you are not in a party, both buttons heal you.\n\nEach added point increases healing by +3% and reduces cooldown by 0.1 seconds.",
   "cooldown": 14,
   "mana": 63,
   "values": {}
  },
  "perPointText": "Each added point increases healing by +3% and reduces cooldown by 0.1 seconds.",
  "scaling": {
   "values": [
    {
     "base": 135,
     "perPoint": 3
    }
   ],
   "cooldownPerPoint": -0.1
  },
  "template": "Heals a party member within 30 meters by +[[135|3]]% and applies Blessing to them. After pressing the skill, use the mouse wheel to choose your target from the party bars: left-click heals the selected member, right-click always heals yourself. If you are not in a party, both buttons heal you.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-divine-mend.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-divine-rush",
  "name": "Divine Rush",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Hierophant",
  "slot": 3,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Dashes forward quickly, healing allies in your path by +51%, applying Blessing and granting them 20% Movement Speed for 2 seconds. Each ally you touch heals you by +10% and grants you Blessing.\n\nEach additional point increases healing by +1% and reduces cooldown by 0.2 seconds.",
    "cooldown": 14.8,
    "mana": 76,
    "values": {}
   },
   "25": {
    "tooltip": "Dashes forward quickly, healing allies in your path by +75%, applying Blessing and granting them 20% Movement Speed for 2 seconds. Each ally you touch heals you by +10% and grants you Blessing.\n\nEach additional point increases healing by +1% and reduces cooldown by 0.2 seconds.",
    "cooldown": 10,
    "mana": 76,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Dashes forward quickly, healing allies in your path by +50%, applying Blessing and granting them 20% Movement Speed for 2 seconds. Each ally you touch heals you by +10% and grants you Blessing.\n\nEach additional point increases healing by +1% and reduces cooldown by 0.2 seconds.",
   "cooldown": 15,
   "mana": 76,
   "values": {}
  },
  "perPointText": "Each additional point increases healing by +1% and reduces cooldown by 0.2 seconds.",
  "scaling": {
   "values": [
    {
     "base": 50,
     "perPoint": 1
    }
   ],
   "cooldownPerPoint": -0.2
  },
  "template": "Dashes forward quickly, healing allies in your path by +[[50|1]]%, applying Blessing and granting them 20% Movement Speed for 2 seconds. Each ally you touch heals you by +10% and grants you Blessing.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-divine-rush.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-sacred-instinct",
  "name": "Sacred Instinct",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Hierophant",
  "slot": 4,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Heals you and all party members within 60 meters by +92%, grants them a 25% shield and applies Blessing.\n\nEach added point increases healing by +2%.",
    "cooldown": 10,
    "mana": 112,
    "values": {}
   },
   "25": {
    "tooltip": "Heals you and all party members within 60 meters by +140%, grants them a 25% shield and applies Blessing.\n\nEach added point increases healing by +2%.",
    "cooldown": 10,
    "mana": 112,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Heals you and all party members within 60 meters by +90%, grants them a 25% shield and applies Blessing.\n\nEach added point increases healing by +2%.",
   "cooldown": 10,
   "mana": 112,
   "values": {}
  },
  "perPointText": "Each added point increases healing by +2%.",
  "scaling": {
   "values": [
    {
     "base": 90,
     "perPoint": 2
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Heals you and all party members within 60 meters by +[[90|2]]%, grants them a 25% shield and applies Blessing.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-sacred-instinct.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-halo-of-renewal",
  "name": "Halo of Renewal",
  "weapon": "life-staff",
  "category": "active",
  "subclass": "Hierophant",
  "slot": 5,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "A circle of light appears for 1 second at the area you select with your mouse, healing you and allied players and followers inside it by +115% and applying Blessing to players.\n\nEach additional point increases healing by +2.5%.",
    "cooldown": 16,
    "mana": 95,
    "values": {}
   },
   "25": {
    "tooltip": "A circle of light appears for 1 second at the area you select with your mouse, healing you and allied players and followers inside it by +175% and applying Blessing to players.\n\nEach additional point increases healing by +2.5%.",
    "cooldown": 16,
    "mana": 95,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "A circle of light appears for 1 second at the area you select with your mouse, healing you and allied players and followers inside it by +112.5% and applying Blessing to players.\n\nEach additional point increases healing by +2.5%.",
   "cooldown": 16,
   "mana": 95,
   "values": {}
  },
  "perPointText": "Each additional point increases healing by +2.5%.",
  "scaling": {
   "values": [
    {
     "base": 112.5,
     "perPoint": 2.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "A circle of light appears for 1 second at the area you select with your mouse, healing you and allied players and followers inside it by +[[112.5|2.5]]% and applying Blessing to players.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-halo-of-renewal.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 },
 {
  "id": "life-staff-heavenly-blessing",
  "name": "Heavenly Blessing",
  "weapon": "life-staff",
  "category": "ultimate",
  "subclass": "Hierophant",
  "slot": 6,
  "unlock": "Previous skill must be level 1 or above.",
  "ranks": {
   "1": {
    "tooltip": "Creates a cleansing field that removes negative effects from allies. Allies inside gain +30% Movement Speed and +300% HP regeneration, take 15% less damage, and are healed by +30.5% each second for 5 seconds while receiving Blessing. Excess healing turns into a protective shield.\n\nEach additional point increases healing by +0.5%.",
    "cooldown": 90,
    "mana": 196,
    "values": {}
   },
   "25": {
    "tooltip": "Creates a cleansing field that removes negative effects from allies. Allies inside gain +30% Movement Speed and +300% HP regeneration, take 15% less damage, and are healed by +42.5% each second for 5 seconds while receiving Blessing. Excess healing turns into a protective shield.\n\nEach additional point increases healing by +0.5%.",
    "cooldown": 90,
    "mana": 196,
    "values": {}
   }
  },
  "rank0": {
   "tooltip": "Creates a cleansing field that removes negative effects from allies. Allies inside gain +30% Movement Speed and +300% HP regeneration, take 15% less damage, and are healed by +30% each second for 5 seconds while receiving Blessing. Excess healing turns into a protective shield.\n\nEach additional point increases healing by +0.5%.",
   "cooldown": 90,
   "mana": 196,
   "values": {}
  },
  "perPointText": "Each additional point increases healing by +0.5%.",
  "scaling": {
   "values": [
    {
     "base": 30,
     "perPoint": 0.5
    }
   ],
   "cooldownPerPoint": 0
  },
  "template": "Creates a cleansing field that removes negative effects from allies. Allies inside gain +30% Movement Speed and +300% HP regeneration, take 15% less damage, and are healed by +[[30|0.5]]% each second for 5 seconds while receiving Blessing. Excess healing turns into a protective shield.",
  "computed": true,
  "status": "verified",
  "sources": [
   {
    "type": "ingame",
    "label": "In-game tooltip, client v1.6.0.1",
    "date": "2027-01-01"
   },
   {
    "type": "patch",
    "label": "Patch v1.5.0.2",
    "url": "https://store.steampowered.com/news/app/2294660/view/683020539207354033",
    "date": "2026-12-05"
   }
  ],
  "icon": "icons/skill-life-staff-heavenly-blessing.png",
  "notes": [],
  "issues": [],
  "conflicts": []
 }
];
