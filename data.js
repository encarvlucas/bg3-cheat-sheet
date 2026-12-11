const TAGS = {
  quest: 'Main Quest',
  boss: 'Boss',
  fight: 'Fight',
  peace: 'Peaceful',
  companion: 'Companion',
  npc: 'Ally',
  loot: 'Loot',
  shop: 'Shop',
  buff: 'Perm. Buff',
}

const SUBACTS = {
  wilderness: 'Wilderness',
  underdark: 'Underdark',
  creche: 'Mountain Pass',
  shadow: 'Shadow-Cursed Lands',
  moonrise: 'Moonrise Towers',
  gauntlet: 'Gauntlet of Shar/Mind Flayer Colony',
  'wyrm-crossing': "Wyrm's Crossing",
  city: "Baldur's Gate",
  sewers: 'Undercity Ruins',
}

const DATA = [
  {
    name: 'Act 1',
    areas: [
      // --------------------------------- Wilderness ---------------------------------------
      {
        id: 'nautiloid',
        subact: 'wilderness',
        name: 'Nautiloid',
        items: [
          { id: 'sh', title: 'Free Shadowheart', tags: 'companion' },
          { id: 'us-1', title: 'Free Us, the intellect devourer', tags: 'npc' },
          { id: 'fire-sword', title: 'Kill or make Commander Zhalk drop his fire sword', tags: 'fight loot', loot: [{ url: 'https://bg3.wiki/wiki/Everburn_Blade', r: 'u' }] },
        ],
      },
      {
        id: 'beach',
        subact: 'wilderness',
        name: 'Ravaged Beach & Wilderness',
        items: [
          { id: 'shart', title: 'Recruit Shadowheart', tags: 'companion' },
          { id: 'laezel', title: "Recruit Lae'zel", tags: 'companion peace' },
          { id: 'astarion', title: 'Recruit Astarion', tags: 'companion' },
          { id: 'gale', title: 'Recruit Gale', tags: 'companion' },
          { id: 'early-mind-flayer', title: 'Kill Mind Flayer in crashed ship', tags: 'loot' },
          {
            id: 'church',
            title: 'Handle bandits at the church',
            tags: 'fight peace',
            subtasks: [
              { id: 'withers', title: 'Explore abandoned church and free Withers', tags: 'fight npc' },
              {
                id: 'church-loot',
                title: 'Find the 3 Soul Coins in sarcophagus',
                tags: 'loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins' }],
                tooltip: 'One is in the trapped sarcophagus room, another is in the room next to Withers, and the last is in Withers sarcophagus',
              },
            ],
          },
          {
            id: 'guidance',
            title: 'Find guidance amulet near the observation post with the spider hole',
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Silver_Pendant', r: 'u', note: 'On the skeleton near the bonfire' }],
          },
        ],
      },
      {
        id: 'grove',
        subact: 'wilderness',
        name: 'Emerald Grove & Druid Grove',
        items: [
          {
            id: 'grove',
            title: 'Meet Zevlor, fight goblins and begin the Save the Grove quest',
            tags: 'fight companion loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Gloves_of_Power', r: 'u' }],
            subtasks: [
              {
                id: 'save-grove',
                title: 'Save the tieflings',
                tags: 'npc loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Wapira%27s_Crown', r: 'u', note: 'You must accept their reward to get it' }],
              },
            ],
          },
          {
            id: 'tief-assassin',
            title: 'Save Nadira, the tiefling, from an assassination attempt',
            tags: 'fight',
            loot: [{ url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins' }],
          },
          { id: 'wyll', title: 'Recruit Wyll', tags: 'companion' },
          { id: 'arabella', title: 'Save Arabella', tags: 'npc peace' },
          { id: 'harpies', title: 'Rescue Mirkon from Harpies, then talk to Mol', tags: 'fight' },
          {
            id: 'kagha',
            title: 'Handle Kagha situation (shadow Druids)',
            tags: 'boss loot',
            requires: 'mud-mephit',
            loot: [{ url: 'https://bg3.wiki/wiki/Broodmother%27s_Revenge', r: 'u', note: 'Must kill Kagha to get it', alias: 'poison amulet' }],
          },
          {
            id: 'silvanus-idol-mol',
            title: 'Steal Idol of Silvanus and get Ring of Protection',
            tags: 'loot',
            requires: 'kagha harpies',
            loot: [{ url: 'https://bg3.wiki/wiki/Ring_of_Protection', r: 'r', alias: 'defence +1ac class' }],
            subtasks: [{ id: 'silvanus-idol-permanent', title: 'Steal Idol back from Mol', tags: 'loot buff' }],
          },
          { id: 'karlach-engine-1', title: 'Talk to Dammon the blacksmith about Karlach engine', tags: 'companion shop buff', requires: 'karlach' },
        ],
      },
      {
        id: 'blighted',
        subact: 'wilderness',
        name: 'Blighted Village',
        items: [
          {
            id: 'blighted-entryway',
            title: 'Handle goblins in Blighted Village entryway',
            tags: 'fight peace loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Haste_Helm', r: 'r' }],
          },
          {
            id: 'barcus',
            title: 'Handle goblins in windmill and free the gnome',
            tags: 'fight peace npc loot',
            loot: [{ url: 'https://bg3.wiki/wiki/The_Speedy_Lightfeet', r: 'r' }],
          },
          {
            id: 'ogres',
            title: 'Talk to Ogres and fight them or get their support',
            tags: 'fight peace loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Warped_Headband_of_Intellect', r: 'u' }],
          },
          {
            id: 'tome',
            title: 'Explore cellar, fight skeletons, pass mirror and find the ancient tome',
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Bracers_of_Defence', r: 'r' }],
            subtasks: [
              { id: 'spiders', title: 'Fight phase spiders under the well and grab Amethyst', tags: 'boss loot' },
              { id: 'thay', title: 'Unlock Necromancy of Thay', tags: 'buff' },
            ],
          },
          {
            id: 'village-forge',
            title: 'Forge the Sussur Bark blade on the hidden forge in one of the basements',
            tags: 'peace',
            loot: [{ url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c' }],
          },
          { id: 'barn-couple', title: "Find 'couple' copulating in barn", tags: 'fight' },
        ],
      },
      {
        id: 'wild',
        subact: 'wilderness',
        name: 'Wilderness (South) Side Quests',
        items: [
          {
            id: 'siblings',
            title: 'Talk to absolutist siblings',
            tags: 'fight peace',
            subtasks: [{ id: 'owlbear', title: 'Fight Owlbear', tags: 'boss loot' }],
          },
          { id: 'scratch', title: 'Rescue Scratch', tags: 'npc' },
          { id: 'karlach', title: 'Recruit Karlach', tags: 'companion' },
          { id: 'mud-mephit', title: 'Fight mephits and Woads to find secret Kagha letter', tags: 'fight loot' },
          { id: 'hag-redcaps', title: 'Fight Sheep (Redcaps) outside of hag lair', tags: 'fight' },
          {
            id: 'ethel',
            title: "Visit the Hag's Hut and deal with Auntie Ethel",
            tags: 'boss',
            subtasks: [
              { id: 'hag-minions', title: 'Fight mask wearing hag minions', tags: 'fight' },
              { id: 'hag-fight', title: 'Fight Auntie Ethel', tags: 'boss loot' },
              { id: 'hag-hair', title: 'Obtain hag hair', tags: 'buff' },
            ],
          },
        ],
      },
      {
        id: 'goblins',
        subact: 'wilderness',
        name: 'Goblin Camp',
        items: [
          {
            id: 'goblin-entrance',
            title: 'Fight/talk your way out of goblins in entrance to camp',
            tags: 'fight peace',
          },
          {
            id: 'grat',
            title: 'Talk to Grat the Trader and check out his stock',
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Gloves_of_Archery', r: 'u' },
              { url: 'https://bg3.wiki/wiki/Boots_of_Aid_and_Comfort', r: 'u' },
              { url: 'https://bg3.wiki/wiki/The_Whispering_Promise', r: 'u', alias: 'bless ring', note: 'Sold by Volo if freed' },
            ],
          },
          {
            id: 'crusher',
            title: 'Talk to Crusher and fight/get his ring',
            tags: 'fight peace loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Crusher%27s_Ring', r: 'u', alias: 'movement ring' }],
          },
          {
            id: 'volo-1',
            title: 'Free Volo',
            tags: 'npc peace',
            subtasks: [{ id: 'volo-eye', title: 'Talk to Volo in camp and get the magic eye', tags: 'buff' }],
            loot: [{ url: 'https://bg3.wiki/wiki/The_Whispering_Promise', r: 'u', alias: 'bless ring' }],
          },
          { id: 'owlbear-cub', title: 'Free Owlbear cub', tags: 'npc peace', requires: ['owlbear'] },
          { id: 'roah', title: 'Meet Roah Moonglow and check out her stock', tags: 'shop', loot: [{ url: 'https://bg3.wiki/wiki/Bow_of_Awareness', r: 'u' }] },
          { id: 'branded', title: 'Get branded by Absolute', tags: 'buff' },
          { id: 'selune-temple-passage', title: "Go through Priestess Gut's room to the secret passage to the Underdark", tags: 'quest fight peace' },
          { id: 'abdirak', title: "Get Loviatar's blessing from Abdirak", tags: 'buff' },
          { id: 'tortured-prisoner', title: 'Free/kill tortured prisoner', tags: 'fight peace' },
          {
            id: 'goblin-decision',
            title: 'Side with or against the goblin leaders',
            tags: 'peace',
            subtasks: [
              { id: 'halsin', title: 'Free Halsin from the Goblin Camp', tags: 'fight companion' },
              { id: 'gut', title: 'Defeat Priestess Gut', tags: 'boss loot', loot: [{ url: 'https://bg3.wiki/wiki/Absolute%27s_Warboard', r: 'u' }] },
              {
                id: 'dror-ragzlin',
                title: 'Defeat Dror Ragzlin',
                tags: 'boss loot',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Gloves_of_the_Growling_Underdog', r: 'u' },
                  { url: 'https://bg3.wiki/wiki/Amulet_of_Sel%C3%BBne%27s_Chosen', r: 'u', alias: 'selune' },
                  { url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c' },
                ],
              },
              {
                id: 'minty',
                title: 'Defeat or ally with Minthara',
                tags: 'boss loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Boots_of_Striding', r: 'u' }],
                subtasks: [{ id: 'knock-out-minty', title: 'Knock-out Minthara', tags: 'companion' }],
              },
              { id: 'raid', title: 'Raid the grove and turn on the absolutists or the tieflings', tags: 'boss' },
              { id: 'camp-fight', title: 'Kill all goblins in the camp', tags: 'fight' },
            ],
          },
        ],
      },
      {
        id: 'risen',
        subact: 'wilderness',
        name: 'Risen Road Side Quests',
        items: [
          {
            id: 'paladins-tyr',
            title: 'Fight Paladins of Tyr',
            tags: 'boss companion loot',
            loot: [
              { url: 'https://bg3.wiki/wiki/Sword_of_Justice', r: 'u' },
              { url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins', note: 'Loot them their Soul Coin on the balcony' },
            ],
          },
          { id: 'gnolls-1', title: 'Fight Gnolls near bridge', tags: 'fight' },
          {
            id: 'gnolls-2',
            title: 'Fight Gnolls near cave and save Zhentarim',
            tags: 'boss loot',
            subtasks: [{ id: 'strongbox', title: 'Steal Iron Flask from Zhentarim', tags: 'peace', tooltip: 'If you return the flask you can only get it in Act 3' }],
          },
          { id: 'fire', title: 'Rescue Commander Florrick', tags: 'npc' },
          {
            id: 'hideout',
            title: 'Check out Zhentarim hideout',
            tags: 'shop',
            requires: 'gnolls-2',
            loot: [
              { url: 'https://bg3.wiki/wiki/Titanstring_Bow', r: 'r', note: 'Can only be sold if you return the strongbox UNOPENED' },
              { url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c', note: 'Inside a trapped chest, in a locked room' },
            ],
            subtasks: [{ id: 'oskar', title: 'Free Oskar Fevras (artist prisoner)', tags: 'peace' }],
          },
          { id: 'gith-dragon', title: 'Handle Gith and go to mountain pass', tags: 'quest boss peace companion' },
        ],
      },
      // --------------------------------- Underdark ---------------------------------------
      {
        id: 'myconid',
        subact: 'underdark',
        name: 'Myconid Colony',
        items: [
          {
            id: 'colony',
            title: 'Meet Sovereign Spaw in the Myconid Colony',
            tags: 'npc',
            subtasks: [
              {
                id: 'glut',
                title: 'Talk to Glut and ask for his help',
                tags: 'npc',
                subtasks: [
                  {
                    id: 'glut-revenge',
                    title: 'Kill Sovereign Spaw or Glut',
                    tags: 'boss',
                    loot: [{ url: 'https://bg3.wiki/wiki/Winter%27s_Clutches', r: 'u', note: 'Only rewarded if killing Spaw' }],
                  },
                ],
              },
              { id: 'beach-duergar', title: "Kill Duergar at the beach and return for Spaw's reward", tags: 'fight loot' },
            ],
          },
          {
            id: 'sargeant-boots',
            title: "Get Thulla's boots",
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Boots_of_Speed', r: 'r', alias: 'speedy sargeant' }],
          },
          {
            id: 'omelum',
            title: "Do Omelum's quest, then check out his items",
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Ring_of_Salving', r: 'u', alias: 'healing ring' },
              { url: 'https://bg3.wiki/wiki/Pearl_of_Power_Amulet', r: 'u', alias: 'spell slot' },
              { url: 'https://bg3.wiki/wiki/Boots_of_Stormy_Clamour', r: 'u', alias: 'reverberation' },
              { url: 'https://bg3.wiki/wiki/Psychic_Spark', r: 'u', alias: 'magic missle missile amulet', note: 'Sold by Blurg' },
              { url: 'https://bg3.wiki/wiki/Melf%27s_First_Staff', r: 'u', alias: 'acid', note: 'Sold by Blurg' },
            ],
          },
          {
            id: 'noblestalk',
            title: "Do Baelen and Derryth's quest and check out her stock",
            tags: 'shop',
            loot: [{ r: 'u', url: 'https://bg3.wiki/wiki/Caustic_Band' }],
          },
          {
            id: 'staff-of-ice',
            title: 'Assemble the Mourning Frost staff',
            tags: 'loot',
            requires: 'horrors beach-duergar spectator',
            loot: [{ url: 'https://bg3.wiki/wiki/Mourning_Frost', r: 'v', alias: 'ice' }],
          },
        ],
      },
      {
        id: 'underdark-wilds',
        subact: 'underdark',
        name: 'Underdark Wilds',
        items: [
          {
            id: 'underdark-temple',
            title: 'Explore Selûnite Outpost (Selune Temple)',
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Luminous_Armour', r: 'u', alias: 'radiance armor' }],
          },
          {
            id: 'phalar-aluve',
            title: 'Take Phalar Aluve from the stone',
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Phalar_Aluve', r: 'r', alias: 'sword in stone dex' }],
          },
          { id: 'minotaurs', title: 'Fight Underdark Minotaurs', tags: 'fight' },
          { id: 'horrors', title: 'Fight Hook Horrors near Sussur Tree', tags: 'fight loot' },
          { id: 'bulette', title: 'Fight the Bulette', tags: 'boss' },
          { id: 'spectator', title: 'Fight Spectator', tags: 'boss loot' },
          {
            id: 'arcane-tower',
            title: "Explore Lenore's Arcane Tower and gather Omelum's ingredients",
            tags: 'fight peace loot',
            requires: 'omelum',
            loot: [{ url: 'https://bg3.wiki/wiki/Mystra%27s_Grace', r: 'u', alias: 'featherfall feather fall', note: 'Hidden as a plain item in the Chest of the Mundane' }],
            subtasks: [
              {
                id: 'bernard',
                title: 'Fight or talk to Bernard',
                tags: 'boss peace loot',
                tooltip: "You must read the 'Threadbare Book' for the ring and the 'Patched Parchment' for a potion",
                loot: [{ url: 'https://bg3.wiki/wiki/Club_of_Hill_Giant_Strength', r: 'u', note: 'You must destroy the enchanted chair to get it' }],
              },
            ],
          },
          { id: 'kuo-toa', title: 'Visit the Festering Cove and handle BOOOAL', tags: 'fight peace buff' },
        ],
      },
      {
        id: 'grymforge',
        subact: 'underdark',
        name: 'Grymforge',
        items: [
          {
            id: 'grym-entry',
            title: 'Enter Grymforge and talk to Sargeant Thrinn',
            tags: 'quest peace',
            subtasks: [
              {
                id: 'return-boots',
                title: 'Return boots to Sargeant Thrinn',
                tags: 'loot',
                requires: 'sargeant-boots',
                loot: [{ url: 'https://bg3.wiki/wiki/Armour_of_Uninhibited_Kushigo', r: 'u' }],
              },
            ],
          },
          {
            id: 'kith',
            title: 'Talk to Stonemason Kith',
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c', note: 'Sold or given free as a reward' }],
          },
          { id: 'philomeen', title: 'Find Philomeen and get her explosive', tags: 'loot peace' },
          { id: 'forge-mimics', title: 'Fight forge Mimics', tags: 'fight loot', loot: [{ url: 'https://bg3.wiki/wiki/Wondrous_Gloves', r: 'r', alias: 'bardic +1ac' }] },
          { id: 'nere', title: 'Free Nere', tags: 'boss loot', loot: [{ url: 'https://bg3.wiki/wiki/Disintegrating_Night_Walkers', r: 'v' }] },
          {
            id: 'forge',
            title: 'Open passage to forge',
            tags: 'fight loot peace',
            loot: [{ url: 'https://bg3.wiki/wiki/The_Protecty_Sparkswall', r: 'r', note: 'Over the trapped bridge' }],
            subtasks: [
              { id: 'forge-ores-1', title: 'Find mithral ore with mephits', tags: 'fight loot' },
              { id: 'forge-ores-2', title: 'Find mithral ore across the lava near sharran guards', tags: 'fight loot' },
              {
                id: 'cursed-amulet',
                title: 'Fight lava elemental and find the cursed amulet in the lava',
                tags: 'fight loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Sentient_Amulet_(Rare)', r: 'r' }],
              },
              {
                id: 'grym',
                title: 'Craft mithral equipment and defeat Grym',
                tags: 'boss loot',
                tooltip: 'You can only forge 2 items',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Adamantine_Splint_Armour', r: 'v', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Adamantine_Scale_Mail', r: 'v', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Adamantine_Shield', r: 'v', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Adamantine_Longsword', r: 'r', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Adamantine_Mace', r: 'r', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Adamantine_Scimitar', r: 'r', note: 'Crafted on the forge' },
                  { url: 'https://bg3.wiki/wiki/Grymskull_Helm', r: 'v', note: 'After defeating Grym' },
                ],
              },
            ],
          },
        ],
      },
      // --------------------------------- Creche ---------------------------------------
      {
        id: 'monastery',
        subact: 'creche',
        name: 'Rosymorn Monastery',
        items: [
          {
            id: 'esther',
            title: 'Talk to Lady Esther to get egg quest and check out her inventory',
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/The_Graceful_Cloth', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Periapt_of_Wound_Closure', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Winter%27s_Clutches', r: 'u' },
            ],
            subtasks: [{ id: 'esther-egg', title: 'Give the Githyanki/Owlbear egg to Esther', tags: 'npc', requires: 'gith-egg owlbear' }],
          },
          { id: 'mountain-undead', title: 'Fight undead guarding the mountain pass', tags: 'quest fight' },
          { id: 'gremishkas', title: 'Fight Gremishkas', tags: 'fight' },
          { id: 'kobolds', title: 'Fight drunken Kobolds', tags: 'fight loot' },
          {
            id: 'eagles',
            title: 'Fight the eagles on the top of the monastery',
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Holy_Lance_Helm', r: 'u', note: 'In a chest on the top floor' }],
          },
          { id: 'guardian', title: 'Fight the eternal guardian of faith', tags: 'fight loot' },
          { id: 'crest', title: "Find the Dawnmaster's Crest", tags: 'loot', requires: 'kobolds eagles guardian' },
        ],
      },
      {
        id: 'creche-yllek',
        subact: 'creche',
        name: "Crèche Y'llek",
        items: [
          {
            id: 'jeera',
            title: "Shop at Gith's quartermaster",
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Knife_of_the_Undermountain_King', r: 'v', alias: 'crit dagger' },
              { url: 'https://bg3.wiki/wiki/Gloves_of_Dexterity', r: 'v' },
              { url: 'https://bg3.wiki/wiki/Defender_Flail', r: 'r', alias: 'defense defence +1ac class' },
              { url: 'https://bg3.wiki/wiki/Unseen_Menace', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Larethian%27s_Wrath', r: 'r', alias: 'dex' },
            ],
          },
          {
            id: 'zaithisk',
            title: "Participate in the Zaith'isk procedure",
            tags: 'fight peace buff',
            subtasks: [{ id: 'zaithisk-tadpoles', title: 'Get the 3 tadpoles specimen in the infirmary', tags: 'loot' }],
          },
          { id: 'gith-egg', title: 'Steal/get Githyanki egg', tags: 'companion' },
          { id: 'lathander', title: 'Find Blood of Lathander', tags: 'loot', requires: 'crest' },
          {
            id: 'vlaakith',
            title: "Talk to the Crèche's captain and then with the inquisitor",
            tags: 'companion peace',
            subtasks: [
              {
                id: 'inquisitor-cache',
                title: 'Loot the inquisitor/monastery treasure rooms',
                tags: 'loot',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Necklace_of_Elemental_Augmentation', r: 'u' },
                  { url: 'https://bg3.wiki/wiki/Strange_Conduit_Ring', r: 'u' },
                  { url: 'https://bg3.wiki/wiki/Gloves_of_Belligerent_Skies', r: 'u', alias: 'reverberation' },
                  { url: 'https://bg3.wiki/wiki/Hoarfrost_Boots', r: 'u', alias: 'icy slip' },
                ],
              },
              {
                id: 'creche-war',
                title: 'Fight everyone in the Crèche',
                tags: 'fight',
                subtasks: [
                  { id: 'creche-inquisitor', title: 'Fight the inquisitor', tags: 'boss loot', loot: [{ url: 'https://bg3.wiki/wiki/Diadem_of_Arcane_Synergy', r: 'r' }] },
                  { id: 'creche-captain', title: 'Fight the captain', tags: 'fight loot', loot: [{ url: 'https://bg3.wiki/wiki/Soulbreaker_Greatsword', r: 'r' }] },
                  { id: 'creche-quartermaster', title: 'Fight the quartermaster', tags: 'fight loot' },
                  {
                    id: 'creche-dormitory',
                    title: 'Fight the infirmary/dormitory giths',
                    tags: 'fight',
                    loot: [{ url: 'https://bg3.wiki/wiki/Ring_of_Elemental_Infusion', r: 'u' }],
                  },
                  { id: 'creche-hatchery', title: 'Fight the hatchery giths', tags: 'fight' },
                  { id: 'creche-training', title: 'Fight the giths at the training grounds', tags: 'fight' },
                  { id: 'creche-entrance', title: 'Fight the giths at the entrance', tags: 'fight', loot: [{ url: 'https://bg3.wiki/wiki/Ring_of_Arcane_Synergy', r: 'r' }] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Act 2',
    areas: [
      // ------------------------------ Shadow-cursed lands -----------------------------------
      {
        id: 'shadow',
        subact: 'shadow',
        name: 'Shadow-Cursed Lands',
        items: [
          { id: 'shadow-guide', title: 'Meet with Harper/Absolutist scouting party', tags: 'fight' },
          { id: 'raven-ambush', title: 'Investigate suspicious raven corpse', tags: 'fight' },
          { id: 'oliver', title: 'Talk to Oliver and play his games', tags: 'fight peace loot', loot: [{ url: 'https://bg3.wiki/wiki/Ring_of_Mental_Inhibition', r: 'u' }] },
          { id: 'meazel', title: 'Survive the Meazel ambush on the old pottery barn', tags: 'fight loot', loot: [{ url: 'https://bg3.wiki/wiki/Luminous_Gloves', r: 'u' }] },
          {
            id: 'shadow-hounds',
            title: 'Turn off circle of everlasting light and fight shadow hounds',
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Shadow-Cloaked_Ring', r: 'u' }],
          },
          { id: 'plant-ambush-1', title: 'Fight vine blights ambush near last light inn', tags: 'fight loot' },
          { id: 'plant-ambush-2', title: 'Fight vine blights ambush near crèche path', tags: 'fight loot' },
          { id: 'mound', title: 'Fight Shambling Mound ambush', tags: 'boss loot' },
          { id: 'raven', title: 'Talk to He Who Was, and choose whether or not to punish Madeline', tags: 'fight peace loot', requires: 'madeline-book' },
          { id: 'save-rolan', title: 'Save Rolan from the shadows', tags: 'fight npc', requires: 'rolan' },
          {
            id: 'lantern',
            title: "Ambush patrolling cultists/harpers and steal the lantern from Kar'niss, the drider",
            tags: 'boss loot',
            subtasks: [{ id: 'dolly', title: 'Free Dolly Dolly Dolly', tags: 'buff' }],
          },
        ],
      },
      {
        id: 'last-light-inn',
        subact: 'shadow',
        name: 'Last Light Inn',
        items: [
          { id: 'last-light', title: 'Reach the Last Light Inn and meet Jaheira', tags: 'companion' },
          {
            id: 'talli',
            title: "Get free supplies and check out Quartermaster Talli's stock",
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Cloak_of_Protection', r: 'u', alias: '+1ac class' },
              { url: 'https://bg3.wiki/wiki/Yuan-Ti_Scale_Mail', r: 'r' },
              { url: 'https://bg3.wiki/wiki/The_Mighty_Cloth', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Shield_of_Devotion', r: 'v' },
              { url: 'https://bg3.wiki/wiki/Evasive_Shoes', r: 'r', note: 'Sold by Mattis', alias: '+1ac class' },
            ],
          },
          { id: 'alfira-inn', title: 'Talk to Alfira after saving Lakrissa', tags: 'loot', requires: 'prisoners', loot: [{ url: 'https://bg3.wiki/wiki/Potent_Robe', r: 'v' }] },
          { id: 'barcus-inn', title: 'Talk to Barcus after saving Wulbren', tags: 'loot', requires: 'barcus prisoners' },
          { id: 'rolan', title: 'Talk to Rolan and save him after he leaves', tags: 'npc' },
          {
            id: 'art-cullagh',
            title: 'Save mysterious sleeping man in inn',
            tags: 'peace',
            requires: 'house-of-healing',
            subtasks: [
              {
                id: 'thaniel-1',
                title: 'Rescue Thaniel from the shadow curse realm',
                tags: 'boss',
                requires: 'halsin',
                subtasks: [{ id: 'thaniel-2', title: 'Unite Oliver and Thaniel', tags: 'boss', requires: 'thaniel-1 oliver' }],
              },
            ],
            loot: [{ url: 'https://bg3.wiki/wiki/Snowburst_Ring', r: 'u', note: 'In the room next to Art' }],
          },
          {
            id: 'karlach-engine-2',
            title: 'Talk to Dammon and acquire 2nd engine upgrade for Karlach',
            tags: 'companion shop buff',
            requires: 'karlach karlach-engine-1',
            loot: [
              { url: 'https://bg3.wiki/wiki/Darkfire_Shortbow', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Sword_of_Life_Stealing', r: 'v' },
              { url: 'https://bg3.wiki/wiki/Flawed_Helldusk_Armour', r: 'r', note: 'Crafted after first piece of extra infernal iron', alias: 'heavy armor' },
              { url: 'https://bg3.wiki/wiki/Flawed_Helldusk_Helmet', r: 'r', note: 'Crafted after second piece of extra infernal iron' },
              { url: 'https://bg3.wiki/wiki/Flawed_Helldusk_Gloves', r: 'r', note: 'Crafted after third piece of extra infernal iron' },
            ],
          },
          {
            id: 'meenlocks',
            title: "Investigate the Selunite resistance in the Inn's cellar",
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Coruscation_Ring', r: 'u', note: 'In a heavy chest nearby' }],
          },
          { id: 'isobel', title: 'Meet and save Isobel from Marcus', tags: 'boss buff' },
        ],
      },
      // --------------------------------- Moonrise Towers ---------------------------------------
      {
        id: 'reithwin',
        subact: 'moonrise',
        name: 'Reithwin Town',
        items: [
          {
            id: 'masons-guild',
            title: "Fight shadows in basement of Mason's Guild",
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c', note: 'Found outside, not in the basement' }],
          },
          {
            id: 'town-center',
            title: 'Fight shadows and cursed harpers at the center of town',
            tags: 'fight',
            subtasks: [{ id: 'sharran-buff', title: 'Find secret Sharran Sanctuary and get temporary buffs', tags: 'loot' }],
          },
          {
            id: 'morgue',
            title: 'Investigate the morgue',
            tags: 'loot',
            subtasks: [
              { id: 'morgue-entrance', title: 'Fight fallen guards at morgue entrance', tags: 'fight' },
              { id: 'morgue-poison', title: 'Fight zombies in the main poisonous chamber', tags: 'fight', loot: [{ url: 'https://bg3.wiki/wiki/Eversight_Ring', r: 'u' }] },
              {
                id: 'morgue-backdoor',
                title: 'Fight oozes and hollow armor at the hole on the backdoor of the morgue',
                tags: 'fight loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Fleshmelter_Cloak', r: 'u' }],
              },
            ],
          },
          { id: 'cursed-kuo-toa', title: 'Fight cursed Kuo-toa ambush at the fishing shack', tags: 'fight loot' },
          { id: 'arabella-2', title: 'Save Arabella in the cemetery, again', tags: 'fight npc', requires: 'arabella' },
          {
            id: 'house-of-healing',
            title: 'Handle Malus Thorm at the House of Healing',
            tags: 'boss peace loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Poisoner%27s_Gloves', r: 'r', alias: 'poison' }],
            subtasks: [{ id: 'arabella-parents', title: "Find Arabella's parents in the house of healing", tags: 'npc buff', requires: 'arabella' }],
          },
          {
            id: 'tollhouse',
            title: 'Handle Gerringothe Thorm at the Tollhouse',
            tags: 'boss peace loot',
            subtasks: [
              {
                id: 'tollhouse-basement',
                title: 'Loot Tollhouse basement',
                tags: 'loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins', note: 'Behind a secret wall' }],
              },
            ],
          },
          {
            id: 'waning-moon',
            title: 'Handle Thisobald Thorm at the Waning Moon bar',
            tags: 'boss peace loot',
            subtasks: [{ id: 'madeline-book', title: "Find Madeline's journal", tags: 'loot' }],
          },
          {
            id: 'githyanki-ambush',
            title: "Fight off the Githyanki ambush in the way to Baldur's Gate",
            tags: 'boss',
          },
        ],
      },
      {
        id: 'moonrise',
        subact: 'moonrise',
        name: 'Moonrise Towers',
        items: [
          { id: 'moonrise-entrance', title: "Enter Moonrise Towers and attend Minthara's trial", tags: 'quest' },
          {
            id: 'moonrise-shop',
            title: 'Shop around with Lann Tarv and Roah Moonglow',
            tags: 'shop',
            loot: [
              // Lann Tarv
              { url: 'https://bg3.wiki/wiki/Halberd_of_Vigilance', r: 'v', note: 'Sold by Lann Tarv' },
              { url: 'https://bg3.wiki/wiki/Fistbreaker_Helm', r: 'r', note: 'Sold by Lann Tarv' },
              { url: 'https://bg3.wiki/wiki/Sentinel_Shield', r: 'r', note: 'Sold by Lann Tarv' },
              { url: 'https://bg3.wiki/wiki/Titanstring_Bow', r: 'r', note: 'Sold by Lann Tarv, if not obtained earlier' },
              // Roah Moonglow
              { url: 'https://bg3.wiki/wiki/Drakethroat_Glaive', r: 'r', note: 'Sold by Roah' },
              { url: 'https://bg3.wiki/wiki/Gloves_of_Crushing', r: 'r', note: 'Sold by Roah' },
            ],
            subtasks: [
              {
                id: 'lann-tarv',
                title: 'Get 3 Soul Coins from Lann Tarv, gifted to Karlach',
                tags: 'loot',
                requires: 'karlach',
                loot: [{ url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins' }],
              },
            ],
          },
          { id: 'barnabus', title: 'Visit the kitchen and handle help/hinder the Gnoll situation', tags: 'fight peace' },
          {
            id: 'blood-potion',
            title: 'Get blood potions from Araj Oblodra',
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Risky_Ring', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Ring_of_Free_Action', r: 'r' },
            ],
            subtasks: [
              { id: 'blood-strength', title: 'Get her Potion of Everlasting Vigour (+2 Str) by bringing Astarion to talk to her', tags: 'loot buff', requires: 'astarion' },
            ],
          },
          { id: 'moonrise-docks', title: 'Visit Moonrise Docks and get some tadpoles', tags: 'loot' },
          {
            id: 'balthazar-lab',
            title: "Explore Balthazar's Lab",
            tags: 'loot',
            loot: [
              { url: 'https://bg3.wiki/wiki/Derivation_Cloak', r: 'r', alias: 'poison' },
              { url: 'https://bg3.wiki/wiki/Coldbrim_Hat', r: 'u', note: 'In the secret chamber' },
            ],
            subtasks: [
              { id: 'gale-buff', title: '(Gale Origin) Get necromantic circle buff (absorb or destroy)', tags: 'buff' },
              {
                id: 'moonrise-mimic',
                title: "Fight the Mimic in Isobel's room in Moonrise Towers",
                tags: 'fight loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Spineshudder_Amulet', r: 'u', alias: 'reverberation' }],
              },
            ],
          },
          { id: 'save-minthy', title: 'Save Minthara from execution', tags: 'companion', requires: 'knock-out-minty' },
          {
            id: 'prisoners',
            title: 'Free the prisoners at Moonrise Towers',
            tags: 'npc loot',
            subtasks: [
              { id: 'warden', title: 'Fight Warden', tags: 'fight peace loot', loot: [{ url: 'https://bg3.wiki/wiki/Spellcrux_Amulet', r: 'v' }] },
              { id: 'oubliette', title: 'Fight horrors in the flesh hole at the back of the prison', tags: 'fight loot' },
            ],
          },
        ],
      },
      // -------------------------- Gauntlet of Shar/ Mind Flayer Colony ------------------------------
      {
        id: 'gauntlet',
        subact: 'gauntlet',
        name: 'Gauntlet of Shar',
        items: [
          { id: 'mausoleum', title: 'Enter the Grand Mausoleum', tags: 'quest companion' },
          { id: 'gauntlet-entrance', title: 'Access the Gauntlet of Shar and solve initial puzzle', tags: 'fight' },
          { id: 'cloaker', title: 'Fight the Cloaker in the mushroom cave', tags: 'fight' },
          {
            id: 'balthazar',
            title: "Visit Balthazar's hiding spot",
            tags: 'loot',
            loot: [
              { url: 'https://bg3.wiki/wiki/Callous_Glow_Ring', r: 'u', note: 'Found in the vault room nearby' },
              { url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c', note: 'Found in the vault room nearby' },
            ],
            subtasks: [
              { id: 'balthazar-brother', title: 'Get support from Balthazar', tags: 'peace' },
              { id: 'balthazar-fight', title: 'Kill Balthazar in his chamber or in the Shadowfell', tags: 'quest boss' },
            ],
          },
          {
            id: 'gauntlet-trials',
            title: 'Descend to Shadowfell',
            tags: 'quest',
            subtasks: [
              { id: 'trial-stealth', title: 'Pass the Soft-Step Trial', tags: 'peace' },
              { id: 'trial-strength', title: 'Pass the Self-Same Trial', tags: 'fight' },
              { id: 'trial-invisible', title: 'Pass the Faith-Leap Trial', tags: 'peace' },
            ],
          },
          {
            id: 'gauntlet-library',
            title: "Get Spear of Night in Shar's library",
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Dark_Justiciar_Helmet', r: 'v', alias: 'crit' }],
          },
          {
            id: 'yurgir',
            title: 'Talk to or fight Yurgir, the Orthon, in the throne room',
            tags: 'boss peace',
            subtasks: [{ id: 'justiciar', title: 'Kill last Justiciar in the basement', tags: 'fight peace loot' }],
            loot: [
              { url: 'https://bg3.wiki/wiki/Dark_Justiciar_Gauntlets_(Uncommon)', r: 'u', note: 'Found near hoarding Meregon' },
              { url: 'https://bg3.wiki/wiki/Infernal_Iron', r: 'c', note: 'Dropped when defeated' },
            ],
          },
          { id: 'nightsong', title: 'Kill or free the Nightsong', tags: 'quest companion' },
          {
            id: 'siege',
            title: 'Siege Moonrise Towers',
            tags: 'boss',
            subtasks: [{ id: 'ketheric-1', title: 'Defeat Ketheric Thorm and enter the hole', tags: 'quest boss' }],
          },
        ],
      },
      {
        id: 'colony',
        subact: 'gauntlet',
        name: 'Mind Flayer Colony',
        items: [
          {
            id: 'chop',
            title: 'Talk to Chop, the butcher, and free him from his misery or let him be',
            tags: 'fight peace loot',
            subtasks: [{ id: 'us-2', title: 'Free Us, the aberrant intellect devourer', tags: 'fight npc', requires: 'us-1' }],
          },
          { id: 'colony-hallway', title: 'Kill or ignore the intellect devours in the colony hallways', tags: 'fight peace' },
          {
            id: 'necro-lab',
            title: 'Fight zombies in Necrotic Laboratory',
            tags: 'fight loot',
            subtasks: [{ id: 'brain-puzzle', title: 'Solve brain puzzle and free trapped gith mind', tags: 'buff' }],
          },
          { id: 'colony-barracks', title: 'Fight or talk to Kressa and her necromancers', tags: 'fight peace' },
          { id: 'zevlor', title: 'Free mind flayer pod victims', tags: 'fight npc' },
          { id: 'mizora', title: "Free Zariel's asset, per Mizora's request", tags: 'companion loot', requires: 'wyll' },
          {
            id: 'ketheric-2',
            title: 'Defeat the Apostle of Myrkul',
            tags: 'quest boss loot',
            tooltip: 'Get his Netherstone from his corpse',
            loot: [
              { url: 'https://bg3.wiki/wiki/Reaper%27s_Embrace', r: 'v', alias: 'ketheric armor armour' },
              { url: 'https://bg3.wiki/wiki/Ketheric%27s_Shield', r: 'r' },
            ],
          },
          {
            id: 'act-3-prologue',
            title: "Fight off Prince Orpheus' guards and save The Emperor",
            tags: 'boss loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Boots_of_Uninhibited_Kushigo', r: 'r', note: 'Looted from one of the guards inside the Prism' }],
          },
        ],
      },
    ],
  },
  {
    name: 'Act 3',
    areas: [
      // --------------------------------- Wyrm's Crossing ---------------------------------------
      {
        id: 'rivington',
        subact: 'wyrm-crossing',
        name: 'Rivington',
        items: [
          { id: 'barn', title: 'Investigate Requisitioned Barn donations', tags: 'loot' },
          { id: 'sharran-shop', title: 'Check out Ferg Drogher stock', tags: 'shop', loot: [{ url: 'https://bg3.wiki/wiki/Hellrider_Longbow', r: 'u' }] },
          { id: 'strange-ox', title: 'Help out Strange Ox', tags: 'npc' },
          {
            id: 'arfur',
            title: "Handle the eviction situation at Arfur Gregorio's Mansion",
            tags: 'fight peace loot',
            subtasks: [{ id: 'arfur-blackmail', title: 'Investigate mansion cellar', tags: 'loot' }],
          },
          { id: 'orin-threat', title: "Talk to Fist Rowan and dying Stone Lord Thug on the beach, to reveal Orin's disguises", tags: 'peace' },
          { id: 'windmill', title: 'Investigate abandoned windmill', tags: 'fight peace loot' },
          {
            id: 'circus',
            title: 'Visit the circus of the last days',
            tags: 'peace',
            subtasks: [
              {
                id: 'genie',
                title: 'Talk to Akabi, the genie, and play his rigged wheel of fortune game',
                tags: 'fight loot',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Nyrulna', r: 'l', note: 'In the jungle realm, near the exit', alias: 'throw trident spear' },
                  { url: 'https://bg3.wiki/wiki/Band_of_the_Mystic_Scoundrel', r: 'r', note: 'In the jungle realm, at the top of the raptor cave', alias: 'ring' },
                ],
              },
              { id: 'dryad', title: 'Talk to Zenthino, the dryad at the circus, and take the love test', tags: 'buff' },
              { id: 'statue', title: 'Talk to Boney and Stoney, the couple in the circus, and purchase a statue of yourself', tags: 'shop buff' },
              { id: 'dribbles', title: 'Attend Dribbles stand-up set', tags: 'fight' },
            ],
          },
          {
            id: 'temple',
            title: 'Visit the Open Hand temple and investigate the gruesome murder',
            tags: 'loot',
            subtasks: [
              { id: 'temple-fight', title: "Kill the real murderers in the temple's basement", tags: 'fight loot' },
              {
                id: 'temple-amulet',
                title: 'Return the cursed amulet to its rightful place',
                tags: 'fight peace loot',
                requires: 'cursed-amulet',
                loot: [{ url: 'https://bg3.wiki/wiki/Sentient_Amulet_(Very_Rare)', r: 'v', note: 'Upgrades original amulet, must fight spirit to get it' }],
              },
              { id: 'temple-roof', title: 'Say hello to Tara and retrieve missing letters on the roof', tags: 'loot', requires: 'gale' },
            ],
          },
          { id: 'couriers', title: 'Check out Sword Coast Couriers', tags: 'loot', requires: 'temple-roof' },
          { id: 'ironhand', title: "Find the ironhand gnomes and hear Wulbren's request", tags: 'npc', requires: 'prisoners' },
          {
            id: 'rivington-beach',
            title: 'Loot around Rivington beach and handle the gang dispute at the clandestine harbor',
            tags: 'fight loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Bonespike_Boots', r: 'v', note: 'Inside cave near the dock', alias: '+1ac class' }],
          },
          {
            id: 'exxvikyap',
            title: "Check out Exxvikyap's stock at the Rivington General store",
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/The_Dancing_Breeze', r: 'v', alias: 'sentinel polearm dex' },
              { url: 'https://bg3.wiki/wiki/Bonespike_Garb', r: 'v' },
            ],
          },
        ],
      },
      {
        id: 'wyrm-crossing',
        subact: 'wyrm-crossing',
        name: "Wyrm's Crossing",
        items: [
          {
            id: 'danthelon',
            title: "Visit Danthelon's Dancing Axe and check out his stock",
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Horns_of_the_Berserker', r: 'v' },
              { url: 'https://bg3.wiki/wiki/Cloak_of_Displacement', r: 'r' },
            ],
            subtasks: [{ id: 'danthelon-basement', title: 'Meet with the Harper resistance', tags: 'fight', requires: 'last-light' }],
          },
          {
            id: 'sharess',
            title: "Visit Sharess' Caress and investigate the missing prostitute",
            tags: 'shop',
            subtasks: [
              { id: 'naoise', title: 'Save Naoise, the nymph, at her upstairs room', tags: 'fight' },
              { id: 'raphael', title: 'Meet with Raphael and hear his proposal', tags: 'companion loot' },
              {
                id: 'voss',
                title: 'Meet with Voss and receive your silver sword',
                tags: 'companion loot',
                requires: 'vlaakith laezel raphael',
                loot: [{ url: 'https://bg3.wiki/wiki/Silver_Sword_of_the_Astral_Plane', r: 'l' }],
              },
            ],
          },
          { id: 'frayago', title: "Investigate Frayago's Flophouse", tags: 'companion' },
          { id: 'pass', title: 'Obtain passage into the city', tags: 'quest loot peace' },
        ],
      },
      {
        id: 'wyrm-rock',
        subact: 'wyrm-crossing',
        name: "Wyrm's Rock",
        items: [
          { id: 'florrick', title: 'Free Commander Florrick from prison', tags: 'npc peace', requires: 'fire' },
          {
            id: 'gortash-ceremony',
            title: "Attend Gortash's coronation at Wyrm's Rock",
            tags: 'fight peace npc',
            requires: 'wyll mizora',
            subtasks: [
              {
                id: 'gortash',
                title: 'Defeat (or ally with) Gortash',
                tags: 'quest boss peace loot',
                tooltip: "Fight him at his chambers at the top of Wyrm's Rock and grab his Netherstone",
                loot: [
                  { url: 'https://bg3.wiki/wiki/Gauntlet_of_the_Tyrant', r: 'v' },
                  { url: 'https://bg3.wiki/wiki/Helldusk_Boots', r: 'v', note: 'In a chest behind Gortash' },
                ],
              },
            ],
          },
          // { id: 'wyrm-rock-top', title: 'Loot treasures on the top floor', tags: 'loot' },
          {
            id: 'wyrmway',
            title: 'Enter the Wyrmway',
            tags: 'companion',
            subtasks: [
              { id: 'trial', title: 'Pass the trials of the four chambers: justice, insight, strategy, courage', tags: 'fight' },
              {
                id: 'ansur',
                title: 'Fight Ansur, the guardian dragon',
                tags: 'boss loot',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Helm_of_Balduran', r: 'l', alias: '+1ac class' },
                  { url: 'https://bg3.wiki/wiki/Balduran%27s_Giantslayer', r: 'l' },
                ],
              },
            ],
          },
        ],
      },
      // --------------------------------- Baldur's Gate ---------------------------------------
      {
        id: 'east',
        subact: 'city',
        name: 'Lower City (East)',
        items: [
          {
            id: 'tabernacle',
            title: 'Visit the Stormshore Tabernacle and donate 4500 gold to your God',
            tags: 'buff',
            subtasks: [
              {
                id: 'tabernacle-loot',
                title: 'Loot the money back in the tabernacle basement',
                tags: 'loot',
                requires: 'tabernacle',
                loot: [{ url: 'https://bg3.wiki/wiki/Amulet_of_the_Devout', r: 'v' }],
                subtasks: [{ id: 'tabernacle-curse', title: 'Cure your curse and fight the celestial', tags: 'fight' }],
              },
              { id: 'mystra', title: 'Have Gale talk to Mystra', tags: 'companion', requires: 'gale karsus' },
            ],
          },
          {
            id: 'elfsong',
            title: 'Visit Elfsong and get an accommodation',
            tags: 'shop',
            subtasks: [
              { id: 'emperor', title: "Visit Emperor's hideout, fight off the githyanki squad and grab his things", tags: 'boss loot' },
              {
                id: 'devella',
                title: 'Meet with Devella and continue the murder investigation',
                tags: 'quest',
                requires: 'temple frayago',
                subtasks: [
                  { id: 'chef-roveer', title: 'Warn or kill Chef Roveer', tags: 'fight peace' },
                  { id: 'nesha', title: 'Warn or kill Nesha Leesha', tags: 'fight peace' },
                  { id: 'cora', title: 'Save or kill Cora Highberry', tags: 'fight loot', loot: [{ url: 'https://bg3.wiki/wiki/Dolor_Amarus', r: 'r', alias: 'crit' }] },
                  {
                    id: 'figaro',
                    title: 'Save or kill Figaro Pennygood',
                    tags: 'fight peace',
                    requires: 'cora',
                    tooltip: 'If Dolor escapes the attempt on Cora, he will try Figaro next',
                  },
                ],
              },
            ],
          },
          {
            id: 'cemetery',
            title: 'Visit the cemetery and loot the tombs',
            tags: 'loot',
            subtasks: [{ id: 'necromancy', title: 'Talk to necromancer girl', tags: 'fight peace' }],
          },
          {
            id: 'tribunal',
            title: 'Infiltrate the Murder Tribunal and confront Sarevok',
            tags: 'quest boss peace loot',
            requires: 'cora',
            loot: [
              { url: 'https://bg3.wiki/wiki/Sarevok%27s_Horned_Helmet', r: 'v', alias: 'crit' },
              { url: 'https://bg3.wiki/wiki/Sword_of_Chaos', r: 'v' },
            ],
            subtasks: [
              {
                id: 'abazigal',
                title: "If you became an unholy assassin, shop at Abazigal's",
                tag: 'shop',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Bhaalist_Armour', r: 'v', alias: 'piercing armor' },
                  { url: 'https://bg3.wiki/wiki/Dolor_Amarus', r: 'r', alias: 'crit' },
                  { url: 'https://bg3.wiki/wiki/Vicious_Shortbow', r: 'r', alias: 'crit' },
                  { url: 'https://bg3.wiki/wiki/Vicious_Battleaxe', r: 'r', alias: 'crit' },
                  { url: 'https://bg3.wiki/wiki/Craterflesh_Gloves', r: 'r', alias: 'crit' },
                ],
              },
            ],
          },
          {
            id: 'lora',
            title: 'Meet Lora at the Basilisk Gate Barracks and return her daughter, Vanra',
            tags: 'loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Duellist%27s_Prerogative', r: 'l', alias: 'legendary rapier crit' }],
          },
          {
            id: 'dammon',
            title: 'Visit Dammon at the Forge of the Nine and check out his stock',
            tags: 'companion shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Legacy_of_the_Masters', r: 'v', alias: 'gauntlet gloves' },
              { url: 'https://bg3.wiki/wiki/Armour_of_Persistence', r: 'v', alias: 'heavy armor' },
              { url: 'https://bg3.wiki/wiki/Boots_of_Persistence', r: 'v' },
            ],
          },
          {
            id: 'nortale',
            title: "Visit the Nortale's Hostel and steal Goris' treasure",
            tags: 'loot',
            loot: [
              { url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins' },
              { url: 'https://bg3.wiki/wiki/Terazul', r: 'c', alias: 'haste' },
            ],
          },
          {
            id: 'peartree',
            title: 'Loot the Peartree House',
            tags: 'loot',
            loot: [
              { url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins', note: 'Inside the mailbox in the entrance' },
              { url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins', note: 'Inside a strongbox in the basement' },
            ],
          },
          { id: 'gazette', title: 'Stop the press from printing lies about you', tags: 'fight peace' },
          {
            id: 'helsik',
            title: "Visit Helsik, the Diabolist, at the Devil's Fee and get passage to the House of Hope",
            tags: 'peace loot',
            loot: [{ url: 'https://bg3.wiki/wiki/Mask_of_Soul_Perception', r: 'v', note: 'In chest in her room near the ritual circle' }],
            subtasks: [
              {
                id: 'diabolist',
                title: 'Check out her secret stock',
                tags: 'shop',
                tooltip: 'Bring Karlach for guaranteed access',
                loot: [{ url: 'https://bg3.wiki/wiki/Cloak_of_the_Weave', r: 'v' }],
              },
              {
                id: 'hope-vault',
                title: "Raid Raphael's secret vault",
                tags: 'loot',
                tooltip: "The vault is located in front of the door to the boudoir, there you can find Mol's contract and other goodies. Needs to pass 3 DC checks to open",
                loot: [
                  { url: 'https://bg3.wiki/wiki/Helldusk_Helmet', r: 'v' },
                  { url: 'https://bg3.wiki/wiki/Staff_of_Spellpower', r: 'v' },
                ],
              },
              {
                id: 'boudoir',
                title: "Enter Raphael's boudoir and get the password from Haarlep",
                tags: 'fight peace loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Helldusk_Gloves', r: 'v' }],
                subtasks: [
                  {
                    id: 'gauntlets',
                    title: 'Steal the Gauntlets of Hill Giant Strength',
                    tags: 'loot',
                    loot: [{ url: 'https://bg3.wiki/wiki/Gauntlets_of_Hill_Giant_Strength', r: 'v' }],
                  },
                  { id: 'amulet', title: 'Steal the Amulet of Greater Health', tags: 'loot', loot: [{ url: 'https://bg3.wiki/wiki/Amulet_of_Greater_Health', r: 'v' }] },
                  {
                    id: 'hammer',
                    title: 'Steal the Orphic Hammer or the contract you signed for it',
                    tags: 'companion loot',
                    loot: [{ url: 'https://bg3.wiki/wiki/Orphic_Hammer', r: 'l' }],
                  },
                ],
              },
              { id: 'hope', title: 'Free Hope in the basement', tags: 'loot', loot: [{ url: 'https://bg3.wiki/wiki/Gloves_of_Soul_Catching', r: 'l' }] },
              {
                id: 'raphael-fight',
                title: 'Kill Raphael and escape the House of Hope',
                tags: 'boss loot',
                loot: [{ url: 'https://bg3.wiki/wiki/Helldusk_Armour', r: 'l', alias: 'armor' }],
              },
            ],
          },
          { id: 'felogyr', title: "Investigate Felogyr's Fireworks", tags: 'fight', requires: 'arfur-blackmail' },
          { id: 'sahuagin', title: 'Fight the Sahuagin ambush on the beach', tags: 'fight' },
        ],
      },
      {
        id: 'center',
        subact: 'city',
        name: 'Lower City (Center)',
        items: [
          {
            id: 'sundries',
            title: 'Visit Sorcerous Sundries, check out their stock',
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/Birthright', r: 'v', alias: 'charisma' },
              { url: 'https://bg3.wiki/wiki/Ring_of_Regeneration', r: 'v', alias: 'heal' },
              { url: 'https://bg3.wiki/wiki/Vest_of_Soul_Rejuvenation', r: 'v', alias: 'clothing' },
            ],
            subtasks: [
              {
                id: 'vault',
                title: 'Gain entrance into their secret vault',
                tags: 'loot',
                subtasks: [
                  {
                    id: 'stratagem',
                    title: "Find the 'Red Knight's Stratagem'",
                    tags: 'loot',
                    tooltip: 'The book is over the bridge, behind the secret door over the other side of the teleporting rooms',
                  },
                  {
                    id: 'lamp',
                    title: 'Explore the Magic Lamp',
                    tags: 'fight peace loot',
                    tooltip: 'The lamp is behind the wall over an invisible bridge before the room with the stratagem',
                  },
                  {
                    id: 'seelie',
                    title: "Find the 'Caution Before the Seelie'",
                    tags: 'loot',
                    tooltip: 'The book is behind a fake wall over invisible bridge leading to the teleporting rooms',
                  },
                  {
                    id: 'codex',
                    title: "Find the 'Tharchiate Codex'",
                    tags: 'buff',
                    requires: 'thay',
                    tooltip: "You can unlock the 'Elminster' door by pulling the lever in: Silverhand -> Evocation -> Wish -> Foresight -> Elminster",
                  },
                  {
                    id: 'karsus',
                    title: "Find the 'Tome of Karsus'",
                    tags: 'companion',
                    tooltip: "You can unlock the 'Karsus' door by pulling the lever in: Silverhand -> Abjuration -> Silver -> Wild -> Karsus",
                  },
                ],
              },
              { id: 'lorroakan', title: 'Confront Lorroakan and deliver the Nightsong to him or kill him', tags: 'boss npc', requires: 'nightsong' },
              {
                id: 'ramazith',
                title: "Loot the legendary items at the bottom of Ramazith's Tower",
                tags: 'loot',
                loot: [
                  {
                    url: 'https://bg3.wiki/wiki/Markoheshkir',
                    r: 'l',
                    note: 'Needs a DC 20 Arcana Check (one try per character)',
                    alias: 'makkohen marcohen marrokh legendary staff',
                  },
                  { url: 'https://bg3.wiki/wiki/Robe_of_the_Weave', r: 'v', note: 'Needs a DC 20 Arcana Check (one try per character)' },
                ],
              },
            ],
          },
          {
            id: 'fytz',
            title: 'Visit the Stormshore Armory, Fytz and Gloomy, to check out their stock',
            tags: 'shop',
            loot: [
              { url: 'https://bg3.wiki/wiki/The_Dead_Shot', r: 'v', note: 'Sold by Fytz', alias: 'crit' },
              { url: 'https://bg3.wiki/wiki/Armour_of_Agility', r: 'v', note: 'Sold by Gloomy', alias: 'armor dex' },
            ],
          },
          { id: 'park', title: 'Visit the park and handle the assassin ambush', tags: 'fight' },
          {
            id: 'brilliance',
            title: 'Visit the Society of Brilliance headquarters',
            tags: 'shop',
            subtasks: [{ id: 'ptaris', title: 'Fight or calm down Ptaris', tags: 'boss peace', requires: 'esther-egg' }],
          },
          {
            id: 'castle',
            title: "Invade Cazador's Castle and disrupt his secret ritual",
            tags: 'companion',
            subtasks: [
              {
                id: 'dining',
                title: 'Get the key to the main hall (his family ring) and kill the werewolves',
                tags: 'fight loot',
                tooltip: 'His ring key is in a cursed corpse in the basement',
                loot: [{ url: 'https://bg3.wiki/wiki/Helmet_of_Grit', r: 'v', note: 'In the same room with the cursed corpse' }],
              },
              {
                id: 'cazador',
                title: 'Defeat Cazador Szarr',
                tags: 'boss loot',
                subtasks: [{ id: 'ascended', title: "Decide Astarion and the other vampire spawn's fate", tags: 'companion', requires: 'astarion' }],
                loot: [
                  { url: 'https://bg3.wiki/wiki/Woe', r: 'v', alias: 'staff' },
                  { url: 'https://bg3.wiki/wiki/Rhapsody', r: 'v', alias: 'dagger' },
                ],
              },
            ],
          },
          {
            id: 'mayrina',
            title: "Find Mayrina at Old Garlow's Place and return her to her human form",
            tags: 'fight',
            tooltip: "Get the recipe to make Hag's Bane",
            requires: 'ethel',
          },
          {
            id: 'ethel-act-3',
            title: 'Investigate the Blushing Mermaid and kill Ethel for good',
            tags: 'boss loot',
            tooltip: "Throw the Hag's Bane potion on her or knock her out to save Vanra",
            loot: [{ url: 'https://bg3.wiki/wiki/Ring_of_Feywild_Sparks', r: 'v', note: "The ring gives +1 DC even though it doesn't say" }],
          },
          {
            id: 'araj',
            title: 'Meet with Araj Oblodra again',
            tags: 'fight peace shop',
            requires: 'blood-potion',
            loot: [
              { url: 'https://bg3.wiki/wiki/Risky_Ring', r: 'r' },
              { url: 'https://bg3.wiki/wiki/Ring_of_Free_Action', r: 'r' },
            ],
          },
          {
            id: 'bank',
            title: 'Investigate the Counting House heist',
            tags: 'fight',
            subtasks: [{ id: 'bank-vault', title: 'Loot the high security vaults', tags: 'loot' }],
          },
          {
            id: 'warehouse',
            title: 'Investigate suspicious warehouse, Flymm Cargo',
            tags: 'fight',
            subtasks: [
              {
                id: 'iron-throne',
                title: 'Rescue Duke Ravengard and the other prisoners in Iron Throne',
                tags: 'fight companion npc',
              },
              { id: 'redhammer', title: 'Kill or defend Redhammer', tags: 'fight' },
            ],
          },
        ],
      },
      {
        id: 'west',
        subact: 'city',
        name: 'Lower City (West)',
        items: [
          {
            id: 'jaheira',
            title: "Visit Jaheira's family and check out her secret room",
            tags: 'companion loot',
            requires: 'last-light',
            loot: [{ url: 'https://bg3.wiki/wiki/Khalid%27s_Gift', r: 'v' }],
          },
          {
            id: 'grief',
            title: 'Visit the House of Grief',
            tags: 'companion',
            subtasks: [
              { id: 'viconia', title: 'Kill Viconia DeVir', tags: 'boss peace loot', loot: [{ url: 'https://bg3.wiki/wiki/Viconia%27s_Walking_Fortress', r: 'l' }] },
              { id: 'parents', title: "Free or kill Shadowheart's parents", tags: 'companion', requires: 'shart' },
              {
                id: 'shar-hideout',
                title: "Find Shadowheart's hideout and read the 'Hastily Written Note'",
                tags: 'loot',
                tooltip: 'Finding the note before using the mirror bypasses the religion check',
                subtasks: [{ id: 'mirror', title: 'Use the Mirror of Loss', tags: 'buff' }],
              },
            ],
          },
          {
            id: 'lady-jannath',
            title: "Solve Lady Jannath's Estate haunting",
            tags: 'loot',
            requires: 'oskar',
            subtasks: [
              { id: 'estate', title: 'Remove estate ghosts', tags: 'fight' },
              {
                id: 'carrion',
                title: 'Talk to Mystic Carrion for a solution to the haunting problem',
                tags: 'shop',
                loot: [
                  { url: 'https://bg3.wiki/wiki/Staff_of_Cherished_Necromancy', r: 'v', note: 'Dropped by Mystic Carrion on death' },
                  { url: 'https://bg3.wiki/wiki/Soul_Coin', r: 'c', alias: 'soulcoins', note: 'On a table, inside a pile of viscera' },
                  { url: 'https://bg3.wiki/wiki/Terazul', r: 'c', alias: 'haste', note: 'On a pile of viscera in the first floor' },
                ],
                subtasks: [
                  { id: 'carrion-quest', title: 'Return Thrumbo to Mystic Carrion', tags: 'peace' },
                  { id: 'carrion-fight', title: 'Kill Mystic Carrion and get the torch', tags: 'boss', requires: 'carrion-organ' },
                ],
              },
              { id: 'haunting', title: 'Confront the spirit', tags: 'fight peace' },
            ],
          },
          {
            id: 'minsc',
            title: 'Catch the Stone Lord',
            tags: 'fight companion',
            requires: 'bank',
            tooltip: "The entrance is found in the basement of Lady Jannath's Estate (enter from a door outside)",
          },
          { id: 'volo-2', title: 'Rescue Volo, again', tags: 'fight npc', requires: 'volo-1' },
          {
            id: 'foundry',
            title: 'Invade the Steel Watch Foundry and destroy it',
            tags: 'boss',
            requires: 'iron-throne',
            loot: [{ url: 'https://bg3.wiki/wiki/Gontr_Mael', r: 'l', alias: 'light bow' }],
          },
          {
            id: 'wavemother',
            title: "Visit the Water Queen's House and avenge their fallen friend",
            tags: 'loot',
            requires: 'redhammer',
            loot: [{ url: 'https://bg3.wiki/wiki/Wavemother%27s_Cloak', r: 'r', note: 'In a chest on the second floor' }],
          },
        ],
      },
      // --------------------------------- Undercity ---------------------------------------
      {
        id: 'sewers',
        subact: 'sewers',
        name: 'Undercity Ruins',
        items: [
          {
            id: 'nine-fingers',
            title: 'Meet Nine-Fingers and get her support',
            tags: 'npc',
            subtasks: [{ id: 'criminal-war', title: 'Assist the Guild in their fight against the Zhentarim or betray her and side with Roah', tags: 'fight npc', tooltip: 'Roah Moonglow must be alive to side with the Zhentarim', requires: 'minsc' }],
          },
          { id: 'arabella-3', title: 'Find Arabella', tags: 'npc', requires: 'arabella-2' },
          { id: 'aelis', title: 'Meet the underground mad sorcerer', tags: 'fight peace' },
          { id: 'sewer-assassins', title: 'Fight sewer assassins', tags: 'fight' },
          {
            id: 'tomb',
            title: 'Investigate cursed tomb',
            tags: 'fight',
            subtasks: [
              {
                id: 'carrion-organ',
                title: "Destroy Mystic Carrion's organs",
                tags: 'peace',
                tooltip:
                  'His brain and liver are in the ancient lair secret room, while his lungs are inside the Mortuary basement on the graveyard, and his heart is inside Thrumbo',
              },
            ],
          },
          {
            id: 'bhaal',
            title: 'Enter the Temple of Bhaal and pass the entrance trial',
            tags: 'fight peace',
            requires: 'tribunal',
            subtasks: [
              { id: 'orin-victim', title: "Save Orin's hostage", tooltip: "Find Orin's secret in her chambers by speaking with her mother's corpse", tags: 'peace' },
              {
                id: 'orin',
                title: 'Defeat Orin the Red',
                tags: 'quest boss loot',
                tooltip: 'Get her Netherstone from her corpse',
                loot: [{ url: 'https://bg3.wiki/wiki/Bloodthirst', r: 'l', alias: 'crit dagger +1ac class' }],
              },
            ],
          },
          {
            id: 'endgame',
            title: 'Enter the Morphic Pool',
            tags: 'quest',
            requires: 'ketheric-2 orin gortash',
            subtasks: [
              { id: 'brain', title: 'Confront the Netherbrain', tags: 'fight' },
              { id: 'high-hall', title: 'Fight through the courtyard or go through the sewers', tags: 'fight' },
              { id: 'bombardment', title: 'Survive the Nautiloid bombardment and reach the Brain', tags: 'fight' },
              { id: 'end', title: 'Subdue the Netherbrain', tags: 'boss' },
            ],
          },
        ],
      },
    ],
  },
]
