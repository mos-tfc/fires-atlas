export const LESSONS = [
  {
    "id": "liaison-us-1-1",
    "topic": "liaison",
    "level": 1,
    "order": 1,
    "addedIn": "2026.11",
    "title": "The Company Fire Support Team",
    "objective": "After this lesson you can explain what a company fire support team does, why it travels with the infantry, and who may clear an aircraft to attack.",
    "intro": "Infantry who meet the enemy need artillery, mortar and air fire quickly. A small fire support team travels with each company to find targets and ask for that fire. The US Army and US Marine Corps are the worked example.",
    "entryIds": [
      "usa-org-fist",
      "usmc-org-fist",
      "usa-org-jfo-tacp",
      "usa-eq-llsr"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-org-fist",
        "q": "What is the main job of a company fire support team?",
        "options": [
          "To find targets and ask for artillery, mortar and air fire for the company commander",
          "To command the artillery battery that fires for the company",
          "To clear every air strike in the brigade's area",
          "To fire the battalion's mortars on the company's behalf"
        ],
        "answer": 0,
        "why": "The team is the company commander's link to fire support: it finds targets and asks for fire. The guns themselves are further back.",
        "hint": "Think about where the team works: with the infantry, not with the guns."
      },
      {
        "type": "match",
        "entryId": "usa-org-jfo-tacp",
        "q": "Match each problem with air strikes to how it is solved.",
        "pairs": [
          [
            "Clearing an aircraft to attack needs frequent practice with real aircraft",
            "Specialist controllers do it, not every observer"
          ],
          [
            "The controller may not be with the company",
            "The observer passes the target's location and laser mark to the controller"
          ],
          [
            "A company may be cut off from its battalion",
            "It carries its own controller, as the US Marines do"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "predict",
        "entryId": "usa-org-jfo-tacp",
        "q": "Why does the US Army not train every company observer to clear aircraft to attack?",
        "a": "Staying qualified means working with real aircraft often, which the Army cannot provide for every company. So the observer passes the target to a controller who may clear the attack. It works, but it adds one step.",
        "options": [
          "Staying qualified needs frequent practice with real aircraft, which the Army cannot provide for every company",
          "Army observers lack the radios needed to talk to aircraft",
          "Aircraft only support units at brigade level and above"
        ],
        "answer": 0,
        "why": "Staying qualified means working with real aircraft often, which the Army cannot provide for every company. So the observer passes the target to a controller who may clear the attack. It works, but it adds one step.",
        "hint": "Clearing an aircraft is a skill that must be kept fresh. What would that take for every company?"
      },
      {
        "type": "scenario",
        "entryId": "usmc-org-fist",
        "situation": "A US Marine company is cut off from its battalion headquarters and needs an air strike now.",
        "q": "What lets it get the strike without asking battalion?",
        "options": [
          "A controller who may clear aircraft travels inside the company's own fire support team",
          "The battalion's air controller clears it later by satellite phone",
          "The company's laser rangefinder links straight to the aircraft",
          "Ships fire instead, so no aircraft is needed"
        ],
        "answer": 0,
        "why": "In the US Marine Corps, the company team includes a controller who may clear aircraft, so the company can act on its own.",
        "hint": "The company cannot reach battalion. Who inside the company could give the clearance?"
      },
      {
        "type": "choice",
        "entryId": "usa-eq-llsr",
        "q": "A laser rangefinder lets an observer hit a target with the first round. What is its drawback?",
        "options": [
          "It is heavy to carry on foot, about 16 to 18 kg",
          "It must be fixed to a vehicle to work",
          "It only works in daylight",
          "It needs a team of three to operate"
        ],
        "answer": 0,
        "why": "First-round accuracy saves time and ammunition, but the weight slows soldiers who move on foot.",
        "hint": "Think about soldiers who must carry it all day."
      }
    ]
  },
  {
    "id": "liaison-us-1-2",
    "topic": "liaison",
    "level": 1,
    "order": 2,
    "addedIn": "2026.11",
    "title": "Fires Cells at Battalion and Brigade",
    "objective": "After this lesson you can explain what a fires cell does inside a headquarters and why its leader works beside the commander.",
    "intro": "Above the company, requests for fire meet in a small team inside the headquarters, called a fires cell. It merges plans, checks that fire is safe and asks for aircraft. The US Army and US Marine Corps are the worked example.",
    "entryIds": [
      "usa-org-bn-cell",
      "usmc-org-fscc",
      "usa-org-bde-cell",
      "usmc-org-regt-fscc"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usmc-org-fscc",
        "q": "Match each problem to how fire support is organised to solve it.",
        "pairs": [
          [
            "A company needs fire quickly",
            "Its own team finds targets and asks for fire"
          ],
          [
            "Requests from several companies may clash or be unsafe",
            "The battalion's fires team merges them and checks them"
          ],
          [
            "The brigade's fire plan must fit where the guns are",
            "The commander of the guns also leads fire planning"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-org-bde-cell",
        "q": "In a US brigade, the commander of the supporting artillery battalion also leads fire planning. Why give one person both jobs?",
        "options": [
          "So fire plans match where the guns are and how much ammunition they have",
          "So the brigade needs one fewer staff officer",
          "So the artillery can set its own priorities, apart from the brigade's",
          "So fire requests can skip the safety checks"
        ],
        "answer": 0,
        "why": "The same person plans the fire and commands the guns, so the plan fits where the batteries are and what ammunition they hold.",
        "hint": "What does the commander of the artillery battalion already know that a fire planner needs?"
      },
      {
        "type": "predict",
        "entryId": "usa-org-bn-cell",
        "q": "Why does a US battalion get its own fire support officer, of the same rank as its company commanders?",
        "a": "The battalion is the lowest level with its own mortars and a full staff. Equal rank gives the officer the authority to speak up when checking whether fire is safe.",
        "options": [
          "It is the lowest level with its own mortars and a full staff, and equal rank gives authority during safety checks",
          "Battalions fire the brigade's artillery themselves",
          "Company commanders may not ask for fire, so the officer asks for them"
        ],
        "answer": 0,
        "why": "The battalion is the lowest level with its own mortars and a full staff. Equal rank gives the officer the authority to speak up when checking whether fire is safe.",
        "hint": "Think about what a battalion has that a company does not, and why rank matters when arguing about safety."
      },
      {
        "type": "choice",
        "entryId": "usa-org-bde-cell",
        "q": "Why is the US Army moving long-range counter-battery fire from brigade up to division?",
        "options": [
          "One brigade's single artillery battalion cannot win that fight against a strong enemy",
          "Divisions sit closer to the front line than brigades",
          "Brigades have stopped using artillery",
          "Counter-battery fire is now done only by aircraft"
        ],
        "answer": 0,
        "why": "Counter-battery fire against a strong enemy needs more guns and sensors than one brigade holds, so the division takes it on.",
        "hint": "Counter-battery fire means finding and hitting the enemy's guns. How many guns and sensors does that take against a strong enemy?"
      },
      {
        "type": "scenario",
        "entryId": "usmc-org-regt-fscc",
        "situation": "A US Marine regiment working along coasts and islands has its own anti-ship missile battery and its own air defence battalion.",
        "q": "Why must its fires cell work closely with both?",
        "options": [
          "Missiles, air defence and guns use the same airspace and serve one plan, so they must be planned together",
          "The missile battery takes over the fires cell's job",
          "The air defence battalion chooses the artillery's targets",
          "Each unit may plan alone as long as it reports afterwards"
        ],
        "answer": 0,
        "why": "In this regiment the fires cell coordinates closely with the anti-ship missile battery and the air defence battalion, so strikes and air defence fit one plan.",
        "hint": "What could go wrong if each of these units planned on its own?"
      }
    ]
  },
  {
    "id": "liaison-us-1-3",
    "topic": "liaison",
    "level": 1,
    "order": 3,
    "addedIn": "2026.11",
    "title": "The Tools of the Observer and the Fires Cell",
    "objective": "After this lesson you can trace how a target's location travels from an observer to the guns, and explain why digital requests beat voice radio.",
    "intro": "A target is only useful if its location reaches the guns quickly and correctly. Observers now use laser rangefinders, handheld tablets and digital radios to do this. The US is the worked example.",
    "entryIds": [
      "usa-eq-bfist",
      "usa-eq-afats",
      "usmc-eq-ths"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-eq-afats",
        "q": "Put the journey of a digital request for fire in order.",
        "steps": [
          "A laser rangefinder measures where the target is",
          "The location passes to a handheld tablet",
          "The tablet sends a digital request for fire by radio",
          "The fire control computer checks the safety rules and works out the aim for the guns"
        ],
        "why": "No one reads the location aloud or writes it down, so each step is faster and less error-prone."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-bfist",
        "q": "Why does the US Army build a special observer vehicle with a tall sensor mast?",
        "options": [
          "So the team can find targets and measure their location while protected by armour",
          "So the vehicle can carry the battery's spare ammunition",
          "So the team can jam enemy radios near the front",
          "So the vehicle can relay radio messages for the whole brigade"
        ],
        "answer": 0,
        "why": "The mast carries day and night cameras, a laser rangefinder and navigation equipment, so the team can work from under armour.",
        "hint": "Look at what the mast carries."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-bfist",
        "q": "Why put a fire support team in an armoured vehicle, and what does it cost?",
        "a": "Observers on foot cannot survive shell splinters or keep up with tanks and armoured vehicles. The cost is that the tall sensor mast stands out, so the enemy aims anti-tank weapons at it.",
        "options": [
          "Armour protects the team and keeps up with tanks, but the tall mast stands out to the enemy",
          "Armour lets the team fire its own artillery, but it uses more fuel",
          "Armour hides the team from enemy radar, but it is slower than soldiers on foot"
        ],
        "answer": 0,
        "why": "Observers on foot cannot survive shell splinters or keep up with tanks and armoured vehicles. The cost is that the tall sensor mast stands out, so the enemy aims anti-tank weapons at it.",
        "hint": "Two parts: what armour gives the team, and what a tall mast does on a battlefield."
      },
      {
        "type": "match",
        "entryId": "usmc-eq-ths",
        "q": "One handheld device can send three kinds of request. Match each to who receives it.",
        "pairs": [
          [
            "Request for artillery fire",
            "The artillery's fire control computer"
          ],
          [
            "Request for fire from ships",
            "Navy ships"
          ],
          [
            "Air strike brief",
            "Aircraft"
          ]
        ]
      },
      {
        "type": "choice",
        "entryId": "usa-eq-afats",
        "q": "Why did armies move from voice radio to digital requests for fire?",
        "options": [
          "It cuts the time from minutes to seconds and stops mistakes from reading out map grids",
          "It removes the need to check that fire is safe",
          "It lets observers work without any radio",
          "It means the guns no longer need a team to work out their aim"
        ],
        "answer": 0,
        "why": "Speed, and no errors from reading coordinates aloud, are the two reasons the entry gives.",
        "hint": "Imagine reading a long map grid aloud over a noisy radio, then someone writing it down."
      }
    ]
  },
  {
    "id": "liaison-us-1-4",
    "topic": "liaison",
    "level": 1,
    "order": 4,
    "addedIn": "2026.11",
    "title": "Long-Range Fires Above Division",
    "objective": "After this lesson you can explain why the longest-range rockets and missiles are controlled by high-level headquarters.",
    "intro": "Rockets and missiles can reach hundreds of kilometres, far beyond what one division can see or control. Higher headquarters hold them so they can be aimed where they matter most. The US is the worked example.",
    "entryIds": [
      "usa-org-corps-fab",
      "usmc-org-ffcc",
      "usa-org-tfc",
      "usa-org-mdtf"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-org-corps-fab",
        "q": "Match each problem to how long-range fire is handled.",
        "pairs": [
          [
            "A target is beyond the division's own guns",
            "Ask corps, whose rockets can reach it"
          ],
          [
            "The main effort shifts across a wide front",
            "Rockets held centrally switch to it without moving"
          ],
          [
            "Enemy command centres sit deep behind the front",
            "Long-range missiles strike them"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "predict",
        "entryId": "usa-org-corps-fab",
        "q": "Why are long-range rockets held at corps level instead of being shared out to divisions?",
        "a": "Held centrally, they can be switched to wherever the main effort is across a very wide front, without driving launchers across dangerous ground.",
        "options": [
          "Held centrally, they can be switched to the main effort across a wide front without moving launchers",
          "Divisions are not allowed to fire rockets",
          "Rocket launchers are too heavy for divisions to move"
        ],
        "answer": 0,
        "why": "Held centrally, they can be switched to wherever the main effort is across a very wide front, without driving launchers across dangerous ground.",
        "hint": "Think about a front hundreds of kilometres wide, and where the commander wants the most fire."
      },
      {
        "type": "choice",
        "entryId": "usa-org-mdtf",
        "q": "What kind of targets do the longest-range US missile units aim at?",
        "options": [
          "Enemy command and control centres deep behind the front",
          "Enemy infantry in the next trench line",
          "Enemy aircraft already in flight",
          "Enemy minefields in front of friendly troops"
        ],
        "answer": 0,
        "why": "The task force uses long-range missiles to strike command and control centres deep in enemy territory.",
        "hint": "Long range is for targets that closer guns cannot reach and that matter most to the enemy."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-corps-fab",
        "situation": "A division spots a target beyond the reach of its own guns.",
        "q": "Where does the request for fire go?",
        "options": [
          "Up to corps, whose rocket brigade can reach it",
          "Down to a company fire support team",
          "Into the air plan for three days' time",
          "Straight to the theatre headquarters, skipping corps"
        ],
        "answer": 0,
        "why": "When a target is beyond the division's guns, the request goes up to the corps rocket brigade, which can reach it.",
        "hint": "Which level owns weapons with more range than the division's guns?"
      }
    ]
  },
  {
    "id": "liaison-us-1-5",
    "topic": "liaison",
    "level": 1,
    "order": 5,
    "addedIn": "2026.11",
    "title": "Linking Land, Air and Sea",
    "objective": "After this lesson you can explain why land forces place liaison teams with the air force and navy, and where deep targets come from.",
    "intro": "Aircraft and ships can strike targets for the army, but only if their planners know what the army needs. Small liaison teams sit inside each other's headquarters to make that happen. The US is the worked example.",
    "entryIds": [
      "usa-org-bcd",
      "usaf-org-asoc",
      "joint-org-gld",
      "joint-eq-hades",
      "usa-eq-titan"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "usa-org-bcd",
        "situation": "An army commander wants the air force to strike targets deep behind enemy lines, and to respect the army's safety lines when it does.",
        "q": "Where should the army's liaison team work?",
        "options": [
          "Inside the air force's operations centre, day and night",
          "In the army division's headquarters",
          "With the army's rocket brigade",
          "At one air base, visiting the others when needed"
        ],
        "answer": 0,
        "why": "Sitting inside the air operations centre around the clock lets the team argue for army targets at every stage of the air planning cycle.",
        "hint": "Arguments are won in the room where the decisions are made."
      },
      {
        "type": "match",
        "entryId": "joint-org-gld",
        "q": "Match each problem to how liaison solves it.",
        "pairs": [
          [
            "Army targets must get into the air force's plan",
            "An army team argues for them inside the air operations centre"
          ],
          [
            "Pilots need to understand the ground situation",
            "A team briefs them in person at their base"
          ],
          [
            "Ships and amphibious forces need a voice in the air plan",
            "Navy and Marine teams sit in the air operations centre too"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "joint-org-gld",
        "q": "Computers already send pilots the target coordinates. Why still brief them in person?",
        "a": "Coordinates do not tell a pilot what is happening on the ground. An in-person brief gives the picture, which helps prevent hitting friendly troops and keeps everyone on one plan.",
        "options": [
          "Coordinates do not show what is happening on the ground; a brief gives the picture and helps prevent friendly fire",
          "Pilots cannot read digital coordinates in the cockpit",
          "Briefs are only needed because computers are often hacked"
        ],
        "answer": 0,
        "why": "Coordinates do not tell a pilot what is happening on the ground. An in-person brief gives the picture, which helps prevent hitting friendly troops and keeps everyone on one plan.",
        "hint": "What does a set of numbers not tell you about a battle?"
      },
      {
        "type": "choice",
        "entryId": "usa-eq-titan",
        "q": "A US system now combines sensor reports into target tracks automatically. What must happen before the guns receive a target?",
        "options": [
          "A person checks and approves it",
          "Nothing: it goes straight to the guns",
          "It waits for the next day's air plan",
          "A second computer checks it, with no person involved"
        ],
        "answer": 0,
        "why": "The system does the matching, but a human validates each target before it goes to the fire control network.",
        "hint": "A computer can be fast and still wrong. Who must be accountable for a strike?"
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-hades",
        "situation": "Mobile missile launchers are hiding deep inside an area full of enemy air defences.",
        "q": "How can a commander look for them without flying crewed aircraft over those defences?",
        "options": [
          "Use a high-flying surveillance jet that looks in from a distance",
          "Fly slow propeller aircraft low over the area",
          "Move a ground radar right up to the front line",
          "Wait for the launchers to fire, then look for them"
        ],
        "answer": 0,
        "why": "A jet flying high and far away can watch deep areas while staying out of reach of the air defences.",
        "hint": "How can a sensor stay out of reach of the air defences and still see?"
      }
    ]
  },
  {
    "id": "liaison-us-2-1",
    "topic": "liaison",
    "level": 2,
    "order": 1,
    "addedIn": "2026.11",
    "title": "Calling for Fire",
    "objective": "After this lesson you can describe the parts of a request for fire and explain how drones change the way targets are found.",
    "intro": "A request for fire, often called a call for fire, tells the guns who is asking, where the target is and what it is. Every army's observers learn a version of it. Drones and laser rangefinders have made it faster. The US is the worked example.",
    "entryIds": [
      "usa-ttp-cff",
      "usmc-ttp-nsfs",
      "usa-ttp-uas",
      "usmc-ttp-uas"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-cff",
        "q": "A US Army call for fire is sent in three parts. Put them in order.",
        "steps": [
          "Who is calling, with a warning that a request is coming",
          "Where the target is",
          "What the target is and how to attack it"
        ],
        "why": "The warning comes first so the guns can get ready while the details arrive."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-cff",
        "q": "Why do observers try to hit the target with the first rounds, instead of firing test rounds to adjust?",
        "a": "Test rounds warn the enemy to take cover or move, often within a minute, and they let enemy radars find the guns.",
        "options": [
          "Test rounds warn the enemy to take cover or move, and let enemy radars find the guns",
          "Test rounds are banned by the laws of war",
          "Modern guns cannot fire single test rounds"
        ],
        "answer": 0,
        "why": "Test rounds warn the enemy to take cover or move, often within a minute, and they let enemy radars find the guns.",
        "hint": "What does the enemy do when the first shell lands nearby?"
      },
      {
        "type": "choice",
        "entryId": "usmc-ttp-nsfs",
        "q": "Fire from a ship needs extra care. Why?",
        "options": [
          "The ship moves and its guns fire on a flat path, so safe firing lanes must be set",
          "Ships may only fire when friendly aircraft are on the ground",
          "Ships cannot use army map grids",
          "Ships must wait for the next air tasking order"
        ],
        "answer": 0,
        "why": "A moving ship and a flat trajectory mean the request must include safe lanes for the rounds to pass through.",
        "hint": "Think about a gun that keeps moving, and a shell flying low and flat."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-uas",
        "situation": "An observer cannot see a target behind a ridge. A small drone is flying overhead.",
        "q": "How does the drone help?",
        "options": [
          "Its video lets the team fix the target's location and send a digital request for fire",
          "It carries the request to the guns",
          "It removes the need to check that fire is safe",
          "It marks the target, so no location is needed"
        ],
        "answer": 0,
        "why": "The drone's video shows what is behind the ridge, so no observer has to climb an exposed hilltop.",
        "hint": "What can the drone see that the observer cannot?"
      },
      {
        "type": "choice",
        "entryId": "usmc-ttp-uas",
        "q": "The US Marine Corps puts a small-drone operator in every rifle squad. What does that change?",
        "options": [
          "Targets can be found at the lowest level and passed to the company fire support team",
          "Every squad can now fire artillery itself",
          "Squads no longer need to report to their company",
          "The company no longer needs a fire support team"
        ],
        "answer": 0,
        "why": "Each squad's drone operator feeds target information to the company fire support team.",
        "hint": "Where on the battlefield are targets usually seen first?"
      }
    ]
  },
  {
    "id": "liaison-us-2-2",
    "topic": "liaison",
    "level": 2,
    "order": 2,
    "addedIn": "2026.11",
    "title": "Clearing Fires and Sharing the Airspace",
    "objective": "After this lesson you can tell lines that free up fire from lines that restrict it, and explain how shells and aircraft share the sky safely.",
    "intro": "Before firing, someone must check the rounds will not hit friendly troops or aircraft. This is called clearing fires. Lines and areas drawn on the map, called coordination measures, make the check faster. The US is the worked example.",
    "entryIds": [
      "usa-ttp-clearance",
      "usmc-ttp-airspace",
      "usa-ttp-airspace"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-clearance",
        "q": "A hospital lies near an area where the artillery may need to fire. Which measure protects it?",
        "options": [
          "Declare a no-fire area around it",
          "Draw a coordinated fire line beyond it",
          "Declare a free fire area around it",
          "Move the guns closer to it"
        ],
        "answer": 0,
        "hint": "You want to forbid fire into one place. Which measure does that?",
        "why": "A no-fire area forbids fire into it. The other measures free up fire rather than restrict it."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-clearance",
        "q": "How does a well-placed Coordinated Fire Line speed up fire?",
        "a": "Beyond the line, for example past a ridge or river, the guns may fire at once, without waiting to check with each friendly company by radio.",
        "options": [
          "Beyond it, the guns may fire at once without checking with each friendly company",
          "It moves the guns closer to the enemy",
          "It tells aircraft where to drop their bombs"
        ],
        "answer": 0,
        "why": "Beyond the line, for example past a ridge or river, the guns may fire at once, without waiting to check with each friendly company by radio.",
        "hint": "What normally slows fire down when friendly troops are nearby?"
      },
      {
        "type": "scenario",
        "entryId": "usmc-ttp-airspace",
        "situation": "A company wants artillery fire and an air strike on the same objective at the same time.",
        "q": "How are the shells and the aircraft kept apart?",
        "options": [
          "By direction, or by short time windows for each",
          "By stopping all artillery until the aircraft leave",
          "By drawing a new safety line for the whole corps",
          "By having the aircraft fly above the shells"
        ],
        "answer": 0,
        "why": "For example, the guns fire north of the target while aircraft attack from the south, or each gets a short window of time.",
        "hint": "How could two users share one target without meeting in the sky?"
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-airspace",
        "q": "Why does a US brigade put its fires team and its aviation team together to manage airspace?",
        "options": [
          "Shells, helicopters and drones use the same sky, so one plan must cover them all",
          "So the aviation team can aim the guns",
          "So helicopters can carry the artillery's observers",
          "So the fires team can fly the brigade's drones"
        ],
        "answer": 0,
        "why": "Together they manage the areas and heights each user may fly or fire through, using the same digital systems.",
        "hint": "Who else flies or fires through the brigade's sky?"
      },
      {
        "type": "predict",
        "entryId": "usmc-ttp-airspace",
        "q": "Why use fixed rules, such as set heights and lanes, to keep shells and aircraft apart?",
        "a": "Shells can climb above 30,000 feet. Fixed rules keep working even when the enemy jams the radios.",
        "options": [
          "Shells climb very high, and fixed rules keep working even when the enemy jams the radios",
          "Fixed rules let aircraft and shells use the same height safely",
          "Aircraft are not allowed to talk to the artillery"
        ],
        "answer": 0,
        "why": "Shells can climb above 30,000 feet. Fixed rules keep working even when the enemy jams the radios.",
        "hint": "What happens to live coordination when the radios stop working?"
      }
    ]
  },
  {
    "id": "liaison-us-2-3",
    "topic": "liaison",
    "level": 2,
    "order": 3,
    "addedIn": "2026.11",
    "title": "Radar Zones, Staying Hidden and Asking for Help",
    "objective": "After this lesson you can explain how radar zones protect a force, why fires teams limit their radio use, and how a request for a distant sensor climbs the levels.",
    "intro": "Radars that spot incoming shells are told which areas matter most. Fires teams also hide their own radio signals, and ask higher headquarters for sensors they do not have. The US is the worked example.",
    "entryIds": [
      "usa-ttp-radar",
      "usmc-ttp-ew",
      "usa-ttp-div-alloc",
      "joint-ttp-collection"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-radar",
        "q": "Match each situation to what the radar should be told to do.",
        "pairs": [
          [
            "Key command posts must be protected first",
            "Give attacks on them the highest priority"
          ],
          [
            "Enemy guns are expected in one area",
            "Fire back at once on any firing point found there"
          ],
          [
            "The radar detects incoming shells",
            "Work out where they were fired from"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usmc-ttp-ew",
        "q": "How can a fires team avoid being found through its radio signals?",
        "options": [
          "Send short coded bursts through aerials pointed away from the enemy, from small dispersed teams",
          "Talk for longer so each message is clear the first time",
          "Work from one large, well-defended command post",
          "Keep the radars switched on to hide the radios"
        ],
        "answer": 0,
        "why": "Short bursts, pointed aerials and small dispersed teams leave little signal for the enemy to find.",
        "hint": "Every radio signal is a clue to where you are. How do you leave fewer clues?"
      },
      {
        "type": "predict",
        "entryId": "usmc-ttp-ew",
        "q": "Why is staying radio-quiet treated as a matter of life or death?",
        "a": "A capable enemy detects strong radio signals and quickly strikes them with long-range rockets or loitering munitions.",
        "options": [
          "A capable enemy detects strong radio signals and quickly strikes them",
          "Coded messages can always be read by the enemy",
          "Radios attract lightning in the field"
        ],
        "answer": 0,
        "why": "A capable enemy detects strong radio signals and quickly strikes them with long-range rockets or loitering munitions.",
        "hint": "What does a capable enemy do once it finds a signal?"
      },
      {
        "type": "order",
        "entryId": "joint-ttp-collection",
        "q": "A division needs to see 100 km behind enemy lines. Put its request for help in order.",
        "steps": [
          "The division's own drones cannot reach that far",
          "The division asks corps for collection",
          "Corps has no suitable sensor, so it asks theatre",
          "The army's liaison team asks the air force for a surveillance flight"
        ],
        "why": "Scarce long-range sensors are approved level by level, so they are not used up on short-range targets."
      }
    ]
  },
  {
    "id": "liaison-us-2-4",
    "topic": "liaison",
    "level": 2,
    "order": 4,
    "addedIn": "2026.11",
    "title": "Choosing Targets Across the Force",
    "objective": "After this lesson you can describe the steps for choosing and striking targets, and explain why there is a fast lane for targets that will not wait.",
    "intro": "Every strike should serve the commander's aim. A step-by-step targeting cycle makes sure it does. It is slow on purpose, so there is a fast lane for targets that will move soon. The US joint targeting cycle is the worked example.",
    "entryIds": [
      "joint-ttp-jtc",
      "joint-ttp-atc",
      "joint-ttp-tst"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "joint-ttp-jtc",
        "q": "Put the six steps of the targeting cycle in order.",
        "steps": [
          "The commander sets the aim",
          "Find the targets and rank them",
          "Match weapons to the targets",
          "The commander decides",
          "Plan the strikes",
          "Check the results"
        ],
        "why": "Each step depends on the one before: no ranking without an aim, no plan without a decision.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-atc",
        "q": "What does an air tasking order do?",
        "options": [
          "Tells each aircraft which target to strike and when",
          "Lists the targets the army's guns may fire at",
          "Sets the routes for supply flights only",
          "Gives each pilot's training plan"
        ],
        "answer": 0,
        "why": "The air tasking order is the detailed daily plan that says which aircraft strike which targets.",
        "hint": "Think of it as an order for the air force: what would it list?"
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-atc",
        "q": "Why is the air tasking order planned about 72 hours ahead?",
        "a": "Aircraft need time for maintenance, loading weapons and planning safe routes. Planning ahead makes a campaign with many aircraft predictable.",
        "options": [
          "Aircraft need time for maintenance, loading weapons and planning routes, and planning ahead keeps a large campaign predictable",
          "Pilots must rest for three days between missions",
          "Targets do not move, so there is no need to hurry"
        ],
        "answer": 0,
        "why": "Aircraft need time for maintenance, loading weapons and planning safe routes. Planning ahead makes a campaign with many aircraft predictable.",
        "hint": "Think about everything that must happen before an aircraft can take off with the right weapons."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-tst",
        "situation": "A sensor finds a mobile missile launcher that will move soon. A ground missile unit can hit it faster than an aircraft can be sent.",
        "q": "What happens?",
        "options": [
          "The steps are compressed and the fastest shooter is cleared to fire",
          "The target is added to the next air tasking order",
          "The strike waits for the next planning meeting",
          "A short-range gun is moved forward to reach it"
        ],
        "answer": 0,
        "why": "For targets that will not wait, the cycle is compressed so the fastest available shooter can strike.",
        "hint": "The target will not wait three days."
      }
    ]
  },
  {
    "id": "liaison-us-3-1",
    "topic": "liaison",
    "level": 3,
    "order": 1,
    "addedIn": "2026.11",
    "title": "How They Train, and Why",
    "objective": "After this lesson you can explain how training choices shape what a fire support team can do, and weigh one alternative.",
    "intro": "How an army trains its observers shows what it values. The US Army trains its artillery officers on the guns and as observers; the US Marine Corps makes every officer an infantry leader first.",
    "entryIds": [
      "usa-trn-13f",
      "usa-trn-jfo",
      "usmc-trn-0861",
      "joint-trn-pc",
      "aus-trn-school"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-13f",
        "q": "Match each US training choice to what it gives the team.",
        "pairs": [
          [
            "Artillery officers learn both the guns and observer work",
            "They know what the guns can and cannot do"
          ],
          [
            "Marine officers first attend infantry officer training",
            "They fit easily into an infantry company"
          ],
          [
            "Observers pass a joint course and stay current",
            "Pilots can trust their target locations"
          ]
        ],
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usmc-trn-0861",
        "q": "Why does every US Marine artillery officer and air controller train as an infantry officer first?",
        "a": "They learn to think like the infantry they support, so the fire support team fits inside a rifle company.",
        "options": [
          "They learn to think like the infantry they support, so the team fits inside a rifle company",
          "It lets them replace infantry officers who are wounded",
          "It is the only way they can learn map reading"
        ],
        "answer": 0,
        "why": "They learn to think like the infantry they support, so the fire support team fits inside a rifle company.",
        "hint": "Who do these officers work alongside every day?"
      },
      {
        "type": "choice",
        "entryId": "usa-trn-13f",
        "q": "Why are US artillery officers trained both to aim the guns and to work as observers?",
        "options": [
          "So observers understand what the guns can and cannot do",
          "So they can clear aircraft to attack",
          "So they can command a mortar platoon",
          "So they can repair the guns in the field"
        ],
        "answer": 0,
        "why": "An officer who has worked on the guns knows what the battery can do when asking it for fire.",
        "hint": "An observer asks the guns for fire. What should the observer know about them?"
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-jfo",
        "situation": "A pilot receives a target location and a laser mark from an army observer the pilot has never worked with.",
        "q": "What lets the pilot rely on that observer?",
        "options": [
          "The observer has passed a joint course with a shared standard and stays current",
          "The observer outranks the pilot",
          "The observer's laser is accurate enough on its own",
          "Pilots trust any soldier with a radio"
        ],
        "answer": 0,
        "why": "A joint standard, checked by the services together, lets pilots and controllers trust any qualified observer's data.",
        "hint": "What would make you trust a measurement from someone you have never met?"
      },
      {
        "type": "choice",
        "entryId": "joint-trn-pc",
        "q": "Why is the US Army testing one shared data network for fires?",
        "options": [
          "So target data no longer sits in separate systems that slow down strikes",
          "To replace the guns with missiles",
          "To train observers faster",
          "To reduce the number of soldiers in fires cells"
        ],
        "answer": 0,
        "why": "Separate systems that could not share data delayed strikes on fleeting targets; one data layer removes that delay.",
        "hint": "What slowed strikes down when target data lived in different systems?"
      },
      {
        "type": "scenario",
        "entryId": "aus-trn-school",
        "situation": "Guided comparison. Australia trains its artillery soldiers, observers and officers at one School of Artillery, with courses on new guns and drones there too. Its army is much smaller than the US Army.",
        "q": "What does Australia gain from one school for all artillery trades?",
        "options": [
          "One standard for gunnery, communications and safety across a small army",
          "Cheaper ammunition for training",
          "No need for separate observer courses",
          "Officers and soldiers never have to train together"
        ],
        "answer": 0,
        "why": "With every trade trained in one place, gunnery, communications and range safety stay to one standard across the whole army.",
        "hint": "What does training every trade in one place make easier to keep the same?"
      }
    ]
  },
  {
    "id": "liaison-us-4-1",
    "topic": "liaison",
    "level": 4,
    "order": 1,
    "addedIn": "2026.11",
    "title": "Ukraine: Drones, Jamming and Survival",
    "objective": "After this lesson you can explain three ways the war in Ukraine changed observers, radars and command posts, and why Ukraine places observers differently.",
    "intro": "Ukraine is the largest test of fire support in decades. Drones, jamming and fast counter-fire changed old habits, and other armies are now changing too.",
    "entryIds": [
      "les-ukraine-uas",
      "les-ukraine-ew",
      "les-ukraine-cb",
      "usa-les-survivability",
      "ukr-ttp-three-zones"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "les-ukraine-uas",
        "q": "Drone video linked to tablets changed how fast a target can be struck after it is seen. Roughly how fast now?",
        "options": [
          "In 1 to 3 minutes, down from 10 to 20",
          "In a day, down from three days",
          "In 10 seconds, down from a minute",
          "In 30 minutes, down from an hour"
        ],
        "answer": 0,
        "why": "Drone feeds linked straight to tablets cut the time from seeing a target to hitting it to a few minutes.",
        "hint": "The entry describes a large drop in the time from seeing a target to striking it."
      },
      {
        "type": "order",
        "entryId": "les-ukraine-cb",
        "q": "A radar and a drone work together to find enemy guns. Put the steps in order.",
        "steps": [
          "Other sensors hear incoming fire and alert the radar",
          "The radar switches on for a short burst",
          "The radar's location for the enemy gun goes at once to a drone",
          "The drone confirms the target before the guns fire"
        ],
        "why": "Short bursts protect the radar from being found, and the drone check saves ammunition on guns that have already moved."
      },
      {
        "type": "predict",
        "entryId": "les-ukraine-ew",
        "q": "Why did fires teams break large command posts into small, buried, spread-out ones?",
        "a": "Enemy electronic warfare found command posts by their radio signals, then aimed rockets and loitering munitions at them.",
        "options": [
          "Enemy electronic warfare found command posts by their radio signals, then aimed rockets and loitering munitions at them",
          "Small posts need fewer soldiers, so more could fight at the front",
          "Buried posts are warmer and easier to supply in winter"
        ],
        "answer": 0,
        "why": "Enemy electronic warfare found command posts by their radio signals, then aimed rockets and loitering munitions at them.",
        "hint": "How did the enemy find the large command posts in the first place?"
      },
      {
        "type": "scenario",
        "entryId": "les-ukraine-ew",
        "situation": "Heavy jamming is stopping GPS-guided shells from working well.",
        "q": "What did that force gunners to do?",
        "options": [
          "Rely on shells guided without GPS, or on ordinary unguided fire",
          "Stop firing until the jamming ends",
          "Fire more GPS-guided shells to make up for the misses",
          "Move their radars closer to the front"
        ],
        "answer": 0,
        "why": "When GPS is jammed, guided shells that depend on it lose accuracy, so gunners fall back on other guidance or unguided fire.",
        "hint": "If GPS is jammed, what kinds of fire still work?"
      },
      {
        "type": "choice",
        "entryId": "usa-les-survivability",
        "q": "Which motto sums up how command posts must now behave?",
        "options": [
          "Hide, sense, shoot, move",
          "Mass, hold, fire, assess",
          "Detect, decide, deliver, defend",
          "Centralise, harden, radiate, wait"
        ],
        "answer": 0,
        "why": "In Ukraine, large command posts with strong radio signals were found and destroyed quickly.",
        "hint": "Large command posts with strong radio signals were found and hit quickly. What should they do instead?"
      },
      {
        "type": "scenario",
        "entryId": "ukr-ttp-three-zones",
        "situation": "Guided comparison. US doctrine puts a fire support team with each company. Ukrainian units mostly do not: drones send video to command posts, where targets are confirmed and fire is approved.",
        "q": "Why does Ukraine's approach make sense in its war?",
        "options": [
          "Drones watch the front all the time, so a forward observer adds little and is easily found",
          "Ukraine has no trained observers",
          "Command posts are never attacked",
          "Observers cannot use radios in Ukraine"
        ],
        "answer": 0,
        "why": "With drones overhead all the time, the command post sees more than a forward observer could, and the observer would be exposed.",
        "hint": "What do the drones already provide that a forward observer used to provide?"
      }
    ]
  },
  {
    "id": "liaison-us-4-2",
    "topic": "liaison",
    "level": 4,
    "order": 2,
    "addedIn": "2026.11",
    "title": "Other Theatres: Karabakh, Gaza and the Pacific",
    "objective": "After this lesson you can state one fire support lesson from each of three other wars or theatres.",
    "intro": "Three more cases, each with a different problem: dug-in defenders watched by drones, a crowded city, and a war at sea fought from land.",
    "entryIds": [
      "les-nk-2020",
      "les-gaza-2023",
      "joint-les-indopac"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "les-nk-2020",
        "situation": "You hold dug-in positions with camouflaged trenches and guns that do not move. The enemy flies drones over you all day and links them to accurate artillery.",
        "q": "What does the 2020 Nagorno-Karabakh war suggest about your position?",
        "options": [
          "Camouflage and earth cover will not save it once the enemy controls the air above",
          "Camouflage alone keeps it safe",
          "More earth cover makes it safe",
          "Moving the guns once a week is enough"
        ],
        "answer": 0,
        "why": "Drones watched the battlefield constantly and guided artillery onto trenches and guns, so staying still and dug in was no longer enough.",
        "hint": "Can anything stay hidden from an enemy who watches all day?"
      },
      {
        "type": "predict",
        "entryId": "les-nk-2020",
        "q": "Why do observation posts that stay in one place fail when the enemy has drones overhead all the time?",
        "a": "The drones find them and guide fire onto them. Earth cover does not help once the enemy can watch from above all day.",
        "options": [
          "The drones find them and guide fire onto them, and earth cover does not help against watching from above",
          "Observation posts are too far from the enemy to see anything",
          "Drones jam the posts' radios so they cannot report"
        ],
        "answer": 0,
        "why": "The drones find them and guide fire onto them. Earth cover does not help once the enemy can watch from above all day.",
        "hint": "What can a drone do with a post it has found?"
      },
      {
        "type": "scenario",
        "entryId": "les-gaza-2023",
        "situation": "A company fights through rubble and tunnels. Friendly and enemy troops hold buildings next to each other, and fire must land within tens of metres.",
        "q": "How is fire controlled safely?",
        "options": [
          "Fire support and air controllers work at company or battalion, with shared numbered building maps and drone video",
          "Brigade draws long lines across the city",
          "The theatre headquarters approves every round",
          "Fire waits for the next air tasking order"
        ],
        "answer": 0,
        "why": "Lines on a map cannot separate troops in neighbouring buildings or underground, so control moves down to company and battalion.",
        "hint": "Who is close enough to know which building holds friendly troops?"
      },
      {
        "type": "predict",
        "entryId": "joint-les-indopac",
        "q": "Why put anti-ship missiles on land instead of on more ships?",
        "a": "Mobile launchers spread across islands are much harder to find than large ships, and they make an enemy navy's operations very costly.",
        "options": [
          "Mobile launchers spread across islands are much harder to find than large ships, and make an enemy navy's operations costly",
          "Missiles on land always fly further than missiles on ships",
          "Ships are not allowed to carry anti-ship missiles"
        ],
        "answer": 0,
        "why": "Mobile launchers spread across islands are much harder to find than large ships, and they make an enemy navy's operations very costly.",
        "hint": "Which is easier to find: a large ship at sea, or a truck among islands?"
      }
    ]
  },
  {
    "id": "ta-us-1-1",
    "topic": "target-acquisition",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Who Holds the Radars and Who Checks Their Targets",
    "objective": "After this lesson you can explain what a weapon-locating radar unit does, why a separate team checks its targets, and how the radars are controlled.",
    "intro": "A weapon-locating radar spots enemy shells in flight and works out where they were fired from. That gives a point on a map, but people must turn it into a target worth hitting. The US Army is the worked example.",
    "entryIds": [
      "usa-org-tap",
      "usa-org-tps",
      "usa-org-ta-mos",
      "usa-org-wlr-control"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-org-tap",
        "q": "What does an artillery target acquisition platoon hold?",
        "options": [
          "The weapon-locating radars that find enemy guns",
          "The guns that fire back at enemy artillery",
          "The drones that carry out strikes",
          "The trucks that bring up ammunition"
        ],
        "answer": 0,
        "hint": "Target acquisition means finding targets. What finds enemy guns?",
        "why": "The platoon holds the weapon-locating radars. Firing on what they find is the job of the guns."
      },
      {
        "type": "match",
        "entryId": "usa-org-tps",
        "q": "Match each problem to how it is solved.",
        "pairs": [
          [
            "Too many radar reports for the guns to act on",
            "A processing team passes on only checked targets"
          ],
          [
            "Several radars must watch one area without gaps",
            "Each gets an order fixing its site and sector"
          ],
          [
            "Radars spread across brigades lost skill at large-scale fires",
            "They were brought back under division control"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "usa-org-tps",
        "situation": "A division's radars report many enemy firing points in one hour.",
        "q": "Why should someone check radar reports before passing them to the guns?",
        "options": [
          "So fire is spent only on real targets that matter to the commander",
          "So the radar can rest between reports",
          "Because radars never make mistakes",
          "To slow the guns down on purpose"
        ],
        "answer": 0,
        "hint": "Radars report every firing point they see. Do all of them matter?",
        "why": "A processing team checks each report against the commander's priorities and passes on only vetted targets, so fire is not wasted."
      },
      {
        "type": "choice",
        "entryId": "usa-org-wlr-control",
        "q": "Why does each radar receive a written order setting where it goes and which sector it watches?",
        "options": [
          "So the radars together cover every sector without gaps",
          "So each radar can choose its own targets",
          "So the radars can transmit all the time",
          "So the enemy cannot jam them"
        ],
        "answer": 0,
        "hint": "Several radars, one area to watch. What could go wrong without a plan?",
        "why": "These orders coordinate where each radar sits and which sector it searches, so coverage stays continuous.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-org-wlr-control",
        "q": "Why did the US Army bring its radars back under division artillery headquarters from 2014?",
        "options": [
          "Years of fighting insurgents had eroded its skill at large-scale fires, and the radars had been spread across brigades",
          "Brigades had stopped using radars",
          "Divisions needed the radars for air defence"
        ],
        "answer": 0,
        "hint": "What had the Army been fighting for a decade, and which skills fell away?",
        "a": "A decade of fighting insurgents had eroded the Army's skill at fires above brigade level, and the radars had been spread across brigades. Division artillery headquarters bring them back under one control.",
        "why": "A decade of fighting insurgents had eroded the Army's skill at fires above brigade level, and the radars had been spread across brigades. Division artillery headquarters bring them back under one control."
      }
    ]
  },
  {
    "id": "ta-us-1-2",
    "topic": "target-acquisition",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Another Way to Organise: The US Marine Corps",
    "objective": "After this lesson you can explain why an army might keep its radar crews in one place and send them out as needed, and why one radar may serve two users.",
    "intro": "The US Marine Corps does the same job differently. It keeps its radar crews together at the artillery regiment and sends detachments where they are needed, and its main radar is shared with the aviation side.",
    "entryIds": [
      "usmc-org-tap",
      "usmc-org-gator-split",
      "usmc-org-anglico",
      "usmc-org-ta-mos",
      "usmc-org-mlr",
      "usmc-eq-gator"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usmc-org-tap",
        "q": "The US Marine Corps keeps its radar crews together in one platoon. What does that make easier?",
        "options": [
          "Sending out a detachment sized for each task",
          "Keeping a radar with every battalion at all times",
          "Avoiding any travel for the crews",
          "Training each crew separately"
        ],
        "answer": 0,
        "hint": "Central crews can be sent where they are needed.",
        "why": "The regiment's platoon sends tailored detachments to battalions and task forces as each needs them."
      },
      {
        "type": "scenario",
        "entryId": "usmc-org-tap",
        "situation": "A small Marine force is about to deploy overseas and needs a radar to find enemy guns.",
        "q": "How does the Marine Corps provide it?",
        "options": [
          "The regiment's platoon sends a radar detachment tailored to the task",
          "The force uses its own permanent radar platoon",
          "The Army lends a radar battery",
          "A liaison team brings a radar"
        ],
        "answer": 0,
        "hint": "Where are the radar crews kept, and how do they reach units that need them?",
        "why": "Because the crews are kept centrally, the regiment can send a detachment sized for each battalion or task force."
      },
      {
        "type": "match",
        "entryId": "usmc-eq-gator",
        "q": "One radar design serves both air defence and counter-battery fire. Match each point to what it means.",
        "pairs": [
          [
            "One design replaces several older radars",
            "Fewer different radars to field and train on"
          ],
          [
            "The counter-battery version is slow to pack up and set up",
            "A problem for crews who must move often"
          ],
          [
            "The same design also watches for aircraft",
            "Air defence and artillery share one radar family"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usmc-org-ta-mos",
        "q": "Match each radar task to why it matters.",
        "pairs": [
          [
            "Surveying the radar onto the same grid as the guns",
            "Its locations match the guns' map"
          ],
          [
            "Working out weather corrections",
            "Rounds land where they are aimed"
          ],
          [
            "Planning the radar's position",
            "It sees incoming rounds without being exposed"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "predict",
        "entryId": "usmc-org-anglico",
        "q": "Why does the US Marine Corps keep a special liaison company (ANGLICO)?",
        "options": [
          "So units that are not Marines can call on Marine and joint fire support",
          "To train new Marine radar operators",
          "To command the Marine artillery regiments"
        ],
        "answer": 0,
        "hint": "Who needs a link into Marine fire support but has none of their own?",
        "a": "Army and allied formations that are not Marines tie into Marine and joint fires through its liaison and fire control teams.",
        "why": "Army and allied formations that are not Marines tie into Marine and joint fires through its liaison and fire control teams."
      }
    ]
  },
  {
    "id": "ta-us-1-3",
    "topic": "target-acquisition",
    "level": 1,
    "order": 3,
    "addedIn": "2026.12",
    "title": "The Radars and Other Sensors",
    "objective": "After this lesson you can explain the difference between a large radar that sees far and a small radar that watches all round at short range, and when each fits.",
    "intro": "Two kinds of radar do most of the work of finding enemy guns. A large one sees far in one direction, or less far all round. A small one watches all round at short range. Other sensors listen instead. The US is the worked example.",
    "entryIds": [
      "usa-eq-tpq53",
      "usa-eq-tpq50",
      "usa-eq-wlr-predecessors",
      "usa-eq-acoustic",
      "usa-eq-radar-cuas"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-eq-tpq53",
        "q": "A large weapon-locating radar sees much further than a small one. What does it need in return?",
        "options": [
          "A larger crew and two trucks",
          "Nothing more than a small radar needs",
          "A satellite link for every detection",
          "An aircraft to carry it each day"
        ],
        "answer": 0,
        "hint": "Think about size. What comes with a bigger radar?",
        "why": "The large AN/TPQ-53 needs a crew of five and two trucks; the small AN/TPQ-50 can be set on a tripod by a light team."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-tpq50",
        "q": "What is a small radar that watches all round, such as the AN/TPQ-50, best for?",
        "options": [
          "Mortar and short-range rocket fire from any direction",
          "Heavy rockets fired from 100 km away",
          "Tracking aircraft at high altitude",
          "Finding enemy radios"
        ],
        "answer": 0,
        "hint": "Small and all-round: think close, and from any side.",
        "why": "It watches all the way round out to about 10 km, so it suits close mortar and rocket threats, but it is of little use against long-range guns."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-tpq53",
        "situation": "Heavy rockets are expected from one known direction, a long way off.",
        "q": "How should the large radar search?",
        "options": [
          "Watch one narrow sector, which reaches much further than watching all round",
          "Watch all round, which reaches furthest",
          "Hand the task to the small all-round radar",
          "Stay switched off until the rockets land"
        ],
        "answer": 0,
        "hint": "Focusing on one direction, or spreading out: which reaches further?",
        "why": "Watching one sector, the radar has been shown to reach 100 km against rockets; watching all round, only about 15 to 20 km."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-acoustic",
        "q": "Some sensors find guns by sound instead of radar. What is their big advantage?",
        "options": [
          "They give off no signal, so the enemy cannot find them by it",
          "They work best in strong wind",
          "They see further than any radar",
          "They locate every kind of round perfectly"
        ],
        "answer": 0,
        "hint": "A radar transmits. What does a microphone do?",
        "why": "Acoustic sensors only listen, so they suit strict radio silence. Wind and weather have always limited their accuracy."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-radar-cuas",
        "q": "Artillery radars are now also used to watch for drones and aircraft. Why do analysts favour upgrading these radars instead of buying separate drone radars?",
        "options": [
          "Upgrading radars that already do several jobs is a better path than adding single-purpose ones",
          "Drones are easier to find than shells",
          "Air forces no longer have radars of their own"
        ],
        "answer": 0,
        "hint": "Which is easier to field: a new radar for every job, or one radar doing more jobs?",
        "a": "A 2021 analysis argues that software upgrades to radars that already do several jobs are a better path than fielding separate single-purpose drone radars.",
        "why": "A 2021 analysis argues that software upgrades to radars that already do several jobs are a better path than fielding separate single-purpose drone radars."
      }
    ]
  },
  {
    "id": "ta-us-1-4",
    "topic": "target-acquisition",
    "level": 1,
    "order": 4,
    "addedIn": "2026.12",
    "title": "Where the Sensors Sit Now",
    "objective": "After this lesson you can explain why the US Army moved artillery and sensors from brigades up to divisions, what brigades received instead, and where outside sensors join in.",
    "intro": "Armies keep deciding at which level to hold their sensors and guns. The US Army has recently moved them up to the division and given brigades small drones instead. Radars only see rounds in flight, so other sensors fill in the rest of the picture.",
    "entryIds": [
      "usa-org-arstruc-tic",
      "usa-org-tab-1cd",
      "usa-org-mdc",
      "joint-org-ta-external",
      "joint-eq-ta-datalinks"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-org-arstruc-tic",
        "q": "Why did US manoeuvre brigades lose their own artillery battalions and drones in the latest restructure?",
        "options": [
          "The division became the main fighting formation, so those units moved up to it",
          "Brigades no longer fight",
          "Drones were banned",
          "Artillery was replaced by aircraft"
        ],
        "answer": 0,
        "hint": "Which level did the Army make its main fighting formation?",
        "why": "Under the 2025–2029 restructure, divisions replace brigades as the main warfighting formation, so artillery, cavalry, intelligence and drones move up."
      },
      {
        "type": "predict",
        "entryId": "usa-org-arstruc-tic",
        "q": "What did the Army give some brigades to make up for what they lost?",
        "options": [
          "Platoons of low-cost drones, strike companies and loitering munition teams",
          "More towed guns and larger radars",
          "Extra aircraft from the air force"
        ],
        "answer": 0,
        "hint": "Think small and cheap, able both to find and to strike.",
        "a": "Platoons of low-cost drones, reconnaissance and strike companies, and loitering munition teams, linked into the brigade fires cell.",
        "why": "Platoons of low-cost drones, reconnaissance and strike companies, and loitering munition teams, linked into the brigade fires cell."
      },
      {
        "type": "choice",
        "entryId": "usa-org-mdc",
        "q": "What do the new US multi-domain commands combine?",
        "options": [
          "Long-range missile units with cyber and surveillance specialists",
          "Infantry and tank battalions",
          "Helicopter and transport squadrons",
          "Medical and engineer units"
        ],
        "answer": 0,
        "hint": "Multi-domain means more than one kind of effect.",
        "why": "They combine long-range fires battalions with cyber and surveillance personnel to strike deep targets.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "joint-org-ta-external",
        "situation": "A division must clear a joint strike quickly. Fires, airspace, intelligence and the air force all have a say.",
        "q": "Why put fires, airspace, intelligence and air force staff together in one cell at division?",
        "options": [
          "So a joint strike can be cleared quickly in one place",
          "To save space in the headquarters",
          "So each can block the others",
          "Because the air force commands the division"
        ],
        "answer": 0,
        "hint": "How many separate places would a strike need clearing in otherwise?",
        "why": "Putting them in one place lets the division clear joint fires quickly and combine air and ground target reports."
      },
      {
        "type": "match",
        "entryId": "joint-org-ta-external",
        "q": "Match each problem to how it is solved.",
        "pairs": [
          [
            "Radars only see rounds in flight",
            "Outside sensors fill in deep targets"
          ],
          [
            "Fewer air force controllers are forward",
            "Army observers and clearance at division fill the gap"
          ],
          [
            "Air and ground target reports arrive separately",
            "A joint cell at division combines them"
          ]
        ],
        "reviewed": "P35"
      }
    ]
  },
  {
    "id": "ta-us-2-1",
    "topic": "target-acquisition",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Putting a Radar to Work",
    "objective": "After this lesson you can explain the three things a radar can look for, how its site is chosen, and why it only transmits when told.",
    "intro": "A radar that transmits can be found and hit. This lesson follows a radar from choosing its site to switching off again. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-radar-modes",
      "usa-ttp-radar-site",
      "usa-ttp-cueing"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-radar-modes",
        "q": "Match each radar mode to what it does.",
        "pairs": [
          [
            "Hostile mode",
            "Finds where enemy rounds were fired from and where they will land"
          ],
          [
            "Friendly mode",
            "Tracks your own rounds to check your guns' aim"
          ],
          [
            "Sense and warn",
            "Warns friendly troops that rounds are coming in"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "order",
        "entryId": "usa-ttp-cueing",
        "q": "Put the steps of switching a radar on and off in order.",
        "steps": [
          "The conditions for switching on are met",
          "The cueing agent orders the radar to transmit",
          "The operator transmits in the assigned sector",
          "The radar picks up the incoming rounds",
          "The operator works out the firing point and sends it to the fires cell",
          "The radar stops transmitting"
        ],
        "why": "The radar transmits only when ordered, and stops as soon as the target data has gone to the fires cell.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-cueing",
        "q": "Why does a radar not transmit all the time?",
        "options": [
          "A transmitting radar can be found by the enemy and fired on",
          "Transmitting wears the radar out within hours",
          "Radars may only transmit at night"
        ],
        "answer": 0,
        "hint": "What can the enemy do with a signal it detects?",
        "a": "Continuous transmission lets the enemy find the radar by its signal and fire on it. Cueing keeps it silent until there is something to find.",
        "why": "Continuous transmission lets the enemy find the radar by its signal and fire on it. Cueing keeps it silent until there is something to find."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-radar-site",
        "situation": "A section leader finds a position behind a high ridge. The ridge hides the radar from every enemy observer.",
        "q": "What must the section leader check before accepting it?",
        "options": [
          "That the ridge does not block the radar's view of incoming rounds",
          "That the ridge is high enough to stop all radar energy",
          "That the position is close to a road",
          "That the radar can see the friendly guns"
        ],
        "answer": 0,
        "hint": "A ridge can hide the radar, but what else might it hide?",
        "why": "Terrain should hide the radar from the enemy, but a ridge that is too high blocks the incoming rounds from early detection."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-radar-site",
        "q": "Why must the radar and the guns use exactly the same map grid?",
        "options": [
          "So the location the radar reports is the place the guns hit",
          "So the radar can transmit all the time",
          "So radar zones are not needed",
          "So the radar cannot be jammed"
        ],
        "answer": 0,
        "hint": "If two maps disagree by 100 metres, where do the shells land?",
        "why": "If the radar and the guns are not on the same grid, the location the radar gives is not the location the guns fire at."
      }
    ]
  },
  {
    "id": "ta-us-2-2",
    "topic": "target-acquisition",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Zones, Coverage and Jamming",
    "objective": "After this lesson you can choose the right radar zone for a task, explain why radars work in pairs, and recognise signs of jamming.",
    "intro": "A radar sees more than anyone can act on. Zones set in its computer tell it what matters most, and radars work in pairs so the watch never breaks. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-radar-zones",
      "usa-ttp-multi-radar",
      "usa-ttp-jamming-signs"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-radar-zones",
        "q": "Match each situation to what the radar should be told to do.",
        "pairs": [
          [
            "Your own guns keep showing up as targets",
            "Ignore that area"
          ],
          [
            "You want to learn the enemy's habits without firing",
            "Watch and record only"
          ],
          [
            "A friendly area must be protected first",
            "Give attacks on it top priority"
          ],
          [
            "Two radars cover the same ground",
            "Split who searches where"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-radar-zones",
        "situation": "A friendly battery fires often, and the radar keeps reporting it as a target.",
        "q": "Which zone solves this?",
        "options": [
          "A censor zone over the battery",
          "A Critical Friendly Zone over the battery",
          "A Call for Fire Zone over the battery",
          "A target intelligence zone over the battery"
        ],
        "answer": 0,
        "hint": "Your own guns keep showing up. Which zone tells the radar to ignore an area?",
        "why": "A censor zone stops the radar reporting from that area, which removes false targets from friendly guns."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-multi-radar",
        "q": "Why do radars overlap their search sectors?",
        "options": [
          "To remove blind spots behind hills and allow automatic warnings",
          "To use less power",
          "To confuse the enemy about which radar is real",
          "So each radar can switch off for good"
        ],
        "answer": 0,
        "hint": "What can one radar not see that two could?",
        "why": "Overlapping sectors remove dead space behind hills, and automatic incoming-fire warnings need two sensors to see the same round."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-multi-radar",
        "q": "Why do paired radars take turns to transmit and to move?",
        "options": [
          "So one radar keeps watching while the other moves, cools or is repaired",
          "So both can move at the same moment and confuse the enemy",
          "So the enemy thinks there is only one radar"
        ],
        "answer": 0,
        "hint": "If both moved at once, what would happen to the watch?",
        "a": "One radar keeps watch on the sector while the other relocates, cools or is maintained, so coverage never breaks while each still moves to survive.",
        "why": "One radar keeps watch on the sector while the other relocates, cools or is maintained, so coverage never breaks while each still moves to survive."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-jamming-signs",
        "q": "Which of these on the radar screen suggests the radar is being jammed?",
        "options": [
          "A strobe line and many short-lived false tracks",
          "A slow fall in generator output",
          "A single long track that does not end",
          "Loss of the GPS position"
        ],
        "answer": 0,
        "hint": "Jamming fills the screen with things that are not real.",
        "why": "The signs listed are a strobe line, jam printouts, the interference light, and many short phantom tracks."
      }
    ]
  },
  {
    "id": "ta-us-3-1",
    "topic": "target-acquisition",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Training the People",
    "objective": "After this lesson you can explain how radar crews stay ready, and weigh what is hard to train in sensor specialists.",
    "intro": "Sensors are only as good as their crews. The US trains both its Army and Marine Corps artillery at one school, then keeps crews current with regular tests. Some weaknesses remain.",
    "entryIds": [
      "usa-trn-ta-pipelines",
      "usa-trn-radar-cert",
      "usa-trn-ta-collective",
      "usa-trn-ta-critiques"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-ta-pipelines",
        "q": "Match each US training choice to what it gives.",
        "pairs": [
          [
            "One school for Army and Marine artillery",
            "A shared standard in gunnery and sensors"
          ],
          [
            "Marine radar skills refreshed every three months",
            "Crews stay current before readiness checks"
          ],
          [
            "Weekly digital readiness tracking",
            "Shows how fast each team really works"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-trn-ta-pipelines",
        "q": "Why train both services' artillery at the same school?",
        "options": [
          "It gives both a common standard in gunnery and sensors",
          "Ammunition is cheaper there",
          "Only one place has radars",
          "It removes the need for unit training"
        ],
        "answer": 0,
        "hint": "What do two services gain from learning the same way?",
        "why": "Training Army and Marine artillery in one place gives both services a common technical baseline."
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-radar-cert",
        "situation": "A Marine radar operator last practised the required radar skills five months ago. The unit's readiness check is next month.",
        "q": "What is the problem?",
        "options": [
          "The skills must be refreshed every three months, so the operator is out of date",
          "Nothing: the skills are refreshed once a year",
          "The operator must repeat the whole basic course",
          "Only the officer needs to be current"
        ],
        "answer": 0,
        "hint": "How often must these skills be practised?",
        "why": "Marine radar skills must be practised every three months before a unit readiness check.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-trn-ta-critiques",
        "q": "Soldiers can learn to fly a drone in days. Why is that not enough to make them good at finding targets?",
        "options": [
          "Judging what a sensor shows takes years of experience to build",
          "Drones are too difficult to fly",
          "Targets are always easy to recognise"
        ],
        "answer": 0,
        "hint": "Flying is one skill. What is the other?",
        "a": "Basic drone flight is quick to learn, but tactical judgement about what a sensor shows has taken three to seven years of experience to build, and cannot easily be compressed.",
        "why": "Basic drone flight is quick to learn, but tactical judgement about what a sensor shows has taken three to seven years of experience to build, and cannot easily be compressed."
      }
    ]
  },
  {
    "id": "ta-us-3-2",
    "topic": "target-acquisition",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Trade-Offs: Accuracy, Survival and Mobility",
    "objective": "After this lesson you can weigh radar accuracy against coverage, explain when a drone must confirm a radar's target, and why moving fast matters most for counter-battery radars.",
    "intro": "No radar does everything. Watching all round costs accuracy, transmitting costs safety, and a radar that does many jobs may be slow to move. The US radars are the worked example.",
    "entryIds": [
      "usa-ttp-poi-accuracy",
      "usa-ttp-crosscue",
      "usa-ttp-radar-survive",
      "usmc-eq-gator",
      "usa-eq-ta-drones"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-poi-accuracy",
        "q": "A radar's location error is stated as a share of the range. What does that mean for a firing point 30 km away?",
        "options": [
          "The error is larger than for one 10 km away",
          "The error is the same at any range",
          "The error shrinks with distance",
          "Range has no effect on accuracy"
        ],
        "answer": 0,
        "hint": "If the error is a percentage of the range, what happens as the range grows?",
        "why": "Radar error grows with range: at 30 km, even 0.2% of the range is 60 metres."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-poi-accuracy",
        "q": "What does a radar give up when it watches all round instead of one sector?",
        "options": [
          "Accuracy and reach, in return for seeing every direction",
          "Nothing: watching all round is better in every way",
          "The ability to see mortar rounds"
        ],
        "answer": 0,
        "hint": "Spreading attention wider has a price.",
        "a": "It gives up accuracy and reach. The AN/TPQ-53's error grows from 20–30 metres to 50–75 metres when it watches all round.",
        "why": "It gives up accuracy and reach. The AN/TPQ-53's error grows from 20–30 metres to 50–75 metres when it watches all round."
      },
      {
        "type": "scenario",
        "entryId": "usmc-eq-gator",
        "situation": "A Marine counter-battery radar section expects to move many times a day.",
        "q": "Which test finding matters most to it?",
        "options": [
          "The ground version failed its time limits for moving and setting up",
          "The air version could not track aircraft",
          "It needs two trucks and a utility vehicle",
          "It can only watch one sector"
        ],
        "answer": 0,
        "hint": "What does a section that moves often care about most?",
        "why": "Testing found the counter-battery version too slow to pack up and set up, a serious limit for a section that must move often."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-crosscue",
        "q": "When should a drone check a radar's location before firing?",
        "options": [
          "When the target is a gun that moves quickly, a hardened launcher or possibly a decoy",
          "Never, because radar locations are exact",
          "Only when firing at night",
          "Only for mortar fire"
        ],
        "answer": 0,
        "hint": "Area fire on a large target, or a precise strike on something that may move or be fake?",
        "why": "Raw radar locations are good enough for area fire, but guns that move fast, hardened launchers and decoys need visual confirmation."
      },
      {
        "type": "predict",
        "entryId": "usmc-eq-gator",
        "q": "Why is slowness in packing up and setting up worse for a counter-battery radar than for an air defence radar?",
        "options": [
          "Counter-battery radars must move far more often than air defence radars",
          "Air defence radars never move",
          "Counter-battery radars are heavier"
        ],
        "answer": 0,
        "hint": "Which radar is hunted by enemy guns after every detection?",
        "a": "Counter-battery radar sections must move far more often than air defence sites.",
        "why": "Counter-battery radar sections must move far more often than air defence sites, so every minute spent packing up or setting up matters more."
      }
    ]
  },
  {
    "id": "ta-us-4-1",
    "topic": "target-acquisition",
    "level": 4,
    "order": 1,
    "addedIn": "2026.12",
    "title": "What the Wars Showed",
    "objective": "After this lesson you can explain how defending fixed bases shaped US radars, and why recent wars made firing back after the enemy fires too slow.",
    "intro": "Two decades of defending fixed bases shaped US radars. The wars since 2020 changed the problem: the enemy gun has often moved before the reply lands.",
    "entryIds": [
      "les-ta-iraq-afghanistan",
      "les-ta-ukraine",
      "les-ta-nk-2020"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "les-ta-iraq-afghanistan",
        "q": "What kind of threat shaped US radar equipment in Iraq and Afghanistan?",
        "options": [
          "Mortar and rocket fire on fixed bases, and sniper ambushes",
          "Large tank armies",
          "Long-range ballistic missiles",
          "Enemy aircraft"
        ],
        "answer": 0,
        "hint": "The troops lived in bases. What was fired at them?",
        "why": "The campaigns drove new equipment against indirect fire on static bases and sniper ambushes."
      },
      {
        "type": "choice",
        "entryId": "les-ta-iraq-afghanistan",
        "q": "Which kind of sensor did US forces add to find snipers?",
        "options": [
          "Acoustic shooter locators",
          "Long-range air surveillance radars",
          "Weather balloons",
          "Satellite cameras"
        ],
        "answer": 0,
        "hint": "A shot makes a sound. What could listen for it?",
        "why": "Acoustic shooter locators such as Boomerang were introduced in Iraq and Afghanistan.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "les-ta-iraq-afghanistan",
        "situation": "A fixed base is hit by mortars fired from close range and from any direction.",
        "q": "Which kind of radar did the campaigns add for this?",
        "options": [
          "Small, portable radars that watch all round",
          "A long-range radar that watches one sector",
          "Weather radars",
          "Older mortar locators from the Cold War"
        ],
        "answer": 0,
        "hint": "Close range, any direction: which radar fits?",
        "why": "The campaigns expanded the small, portable all-round counter-mortar radars."
      },
      {
        "type": "predict",
        "entryId": "les-ta-ukraine",
        "q": "Why is firing back at an enemy gun after it has fired often too slow in Ukraine?",
        "options": [
          "Guns move within one or two minutes, so the reply lands on an empty position or a decoy",
          "Radars in Ukraine cannot detect shells",
          "Firing back at guns is not allowed there"
        ],
        "answer": 0,
        "hint": "How long does an enemy gun stay where it fired?",
        "a": "Guns fire from surveyed positions and move within one or two minutes, so the slow chain of detecting, checking and firing back hits empty berms or decoys.",
        "why": "Guns fire from surveyed positions and move within one or two minutes, so the slow chain of detecting, checking and firing back hits empty berms or decoys."
      }
    ]
  },
  {
    "id": "ta-us-4-2",
    "topic": "target-acquisition",
    "level": 4,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Adaptation, Open Debates and Recurring Weaknesses",
    "objective": "After this lesson you can describe how the US adapted after 2020, the weaknesses that keep showing at exercises, and one open debate.",
    "intro": "Change on paper is not yet change in practice. The same weaknesses return at exercises, and several debates remain open.",
    "entryIds": [
      "les-ta-adaptations",
      "les-ta-debates",
      "les-ta-ctc-weak"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "les-ta-adaptations",
        "q": "Match each area of change to one US example.",
        "pairs": [
          [
            "Doctrine",
            "New manuals aimed at large-scale war"
          ],
          [
            "Organisation",
            "Fires moved back up to division and theatre"
          ],
          [
            "Equipment",
            "New radars fielded and the oldest retired"
          ],
          [
            "Training",
            "Gunnery practised under electronic jamming"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "les-ta-ctc-weak",
        "q": "Targeting runs in four steps: decide, detect, deliver, assess. Where do US division staffs keep falling short at exercises?",
        "options": [
          "Assessing the results",
          "Deciding the targets",
          "Detecting the targets",
          "Delivering the fire"
        ],
        "answer": 0,
        "hint": "Which step comes after the shells land?",
        "why": "Exercise reports confirm weak assessment: staffs do not judge well what their fire achieved."
      },
      {
        "type": "scenario",
        "entryId": "les-ta-ctc-weak",
        "situation": "At an exercise, a division staff spreads its artillery evenly across all its brigades and cannot say which fight is deep, close or in the rear.",
        "q": "How does this compare with the exercise reports?",
        "options": [
          "It repeats two known weaknesses: not giving the main effort more artillery, and not separating the deep, close and rear fights",
          "It is a new problem never seen before",
          "It only happens at brigade level",
          "It is the recommended practice"
        ],
        "answer": 0,
        "hint": "Spreading fire evenly: is that a strength?",
        "why": "Division staffs repeatedly fail to weight the main effort with artillery and to separate the deep, close and security fights."
      },
      {
        "type": "predict",
        "entryId": "les-ta-debates",
        "q": "Some planners want drones to watch enemy routes and firing points all the time. Why?",
        "options": [
          "So the artillery can strike enemy guns before they fire, instead of reacting afterwards",
          "So no artillery is needed at all",
          "So radars are never needed again"
        ],
        "answer": 0,
        "hint": "Reacting after the enemy fires has proved too slow.",
        "a": "Keeping continuous watch on routes, assembly areas and firing points lets the artillery strike guns before they fire, rather than reacting after.",
        "why": "Keeping continuous watch on routes, assembly areas and firing points lets the artillery strike guns before they fire, rather than reacting after."
      }
    ]
  },
  {
    "id": "c2-us-1-1",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Who Does What in Digital Fires",
    "objective": "After this lesson you can explain the two chains a fire mission passes through, the one that asks for fire and the one that delivers it, and who works in each.",
    "intro": "A digital fire mission crosses from the people who ask for fire to the people who deliver it. Computers pass it between them as data, without anyone reading it out. The US Army and US Marine Corps are the worked example.",
    "entryIds": [
      "joint-org-c2-two-chains",
      "usa-org-c2-specialties",
      "usmc-org-c2-agencies",
      "usaf-org-tacp-cuts"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-org-c2-two-chains",
        "q": "What does the fire support side of a fire mission do?",
        "options": [
          "Asks for, ranks and clears fire alongside the commander it supports",
          "Chooses which guns fire and works out their aim",
          "Maintains the radars",
          "Writes the air force's airspace orders"
        ],
        "answer": 0,
        "hint": "This side sits with the infantry or tank commander, not with the guns.",
        "why": "The fire support chain sits with the supported commander. The artillery's own chain chooses the shooters and works out the engagement."
      },
      {
        "type": "match",
        "entryId": "joint-org-c2-two-chains",
        "q": "Match each part of a fire mission to who does it.",
        "pairs": [
          [
            "Asking for fire and clearing it",
            "The side that sits with the commander being supported"
          ],
          [
            "Choosing the guns and working out the aim",
            "The artillery's own side"
          ],
          [
            "Passing the mission between the two",
            "Computers, as data, without voice"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usaf-org-tacp-cuts",
        "q": "Reports say the US Air Force plans fewer forward air controllers. How does the Army cope?",
        "options": [
          "It relies more on its own trained observers and on clearance at division",
          "It stops using air support",
          "It lets every soldier clear aircraft",
          "It asks the navy to clear all air strikes"
        ],
        "answer": 0,
        "hint": "If fewer air force controllers are forward, who fills the gap?",
        "why": "The Army relies more on its own joint fires observers and on centralised clearance at the division's joint air-ground cell."
      },
      {
        "type": "scenario",
        "entryId": "usmc-org-c2-agencies",
        "situation": "A US Marine battalion needs an air strike now, while its artillery is also firing.",
        "q": "What must happen so the air strike and the artillery do not clash?",
        "options": [
          "The air support centre coordinates it directly with the ground fire support team",
          "The artillery stops for the rest of the day",
          "The pilot decides alone",
          "The battalion waits for the next day's air plan"
        ],
        "answer": 0,
        "hint": "Two kinds of fire, one piece of sky: who must talk to whom?",
        "why": "The Marines' air support centre coordinates immediate air support directly with ground fire support, so strikes and shells fit one plan."
      },
      {
        "type": "predict",
        "entryId": "joint-org-c2-two-chains",
        "q": "Why keep two chains instead of one?",
        "options": [
          "One side asks for and clears fire with the commander; the other chooses the guns and works out the aim",
          "Two chains mean twice the radios in case one fails",
          "The army and the air force each need their own chain"
        ],
        "answer": 0,
        "hint": "Who knows what the commander wants, and who knows what the guns can do?",
        "a": "One chain sits with the commander to ask for, rank and clear fire. The other sits in the artillery to choose the shooters and work out the engagement. Digital links pass the mission between them without voice.",
        "why": "One chain sits with the commander to ask for, rank and clear fire. The other sits in the artillery to choose the shooters and work out the engagement. Digital links pass the mission between them without voice."
      }
    ]
  },
  {
    "id": "c2-us-1-2",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "The Link Between Army Fires and the Air Force",
    "objective": "After this lesson you can explain what the army's team inside the air force's operations centre does for fires and airspace, and why practice is running ahead of the manuals.",
    "intro": "Rockets, guided shells and aircraft share the same sky, so the army needs a team inside the air force's operations centre. Meanwhile new practice, such as flying many drones, is moving faster than the written rules.",
    "entryIds": [
      "joint-doc-c2-publications",
      "joint-doc-c2-governance",
      "usa-org-bcd-airspace"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-org-bcd-airspace",
        "q": "Match each task to what the army's team in the air force's operations centre does about it.",
        "pairs": [
          [
            "Army requests for air support",
            "Argues for them in the air plan"
          ],
          [
            "The army's airspace plan",
            "Submits it for the airspace order"
          ],
          [
            "Rockets and shells crossing air force airspace",
            "Runs quick clearance drills"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "joint-doc-c2-publications",
        "q": "Which practices are ahead of the published manuals?",
        "options": [
          "Layering airspace for brigade loitering munitions, and supervising targeting by machines",
          "Calling for fire by voice",
          "Clearing fires with lines on a map",
          "Using radars to find enemy guns"
        ],
        "answer": 0,
        "hint": "Look for the newest practices: drones and computers that choose targets.",
        "why": "Concepts in 2025 and 2026 have outpaced the manuals: airspace layers for loitering munitions and supervising autonomous targeting are not yet in doctrine."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-bcd-airspace",
        "situation": "A rocket mission will fly through airspace controlled by the air force.",
        "q": "What must happen before the rockets fly?",
        "options": [
          "They are cleared against the aircraft using that airspace",
          "Nothing: rockets always fly above aircraft",
          "The air force fires them instead",
          "The pilots are told afterwards"
        ],
        "answer": 0,
        "hint": "Who else is using that sky?",
        "why": "Rocket and guided-shell paths cross air force airspace, so they are cleared against the aircraft there first."
      },
      {
        "type": "predict",
        "entryId": "usa-org-bcd-airspace",
        "q": "Why does the army need a team inside the air force's operations centre at all?",
        "options": [
          "To link all land forces to the air commander for air support and airspace",
          "To fly the army's helicopters",
          "To command air force squadrons"
        ],
        "answer": 0,
        "hint": "Who decides what flies where in the theatre's sky?",
        "a": "It bridges all land forces to the air component commander: it argues for army air support requests, submits the army's airspace plan and runs clearance when army rounds cross air force airspace.",
        "why": "It bridges all land forces to the air component commander: it argues for army air support requests, submits the army's airspace plan and runs clearance when army rounds cross air force airspace."
      },
      {
        "type": "choice",
        "entryId": "usa-org-bcd-airspace",
        "q": "Why must army rocket and guided-shell missions be cleared with the air force?",
        "options": [
          "They pass through airspace the air force controls, where aircraft fly",
          "The air force owns all rockets",
          "The air force must approve every army target",
          "Shells cannot fly without air force radar"
        ],
        "answer": 0,
        "hint": "Who else is in that sky?",
        "why": "Army rocket and guided-shell paths cross the air component's airspace, so clearance drills are run there.",
        "retired": true
      }
    ]
  },
  {
    "id": "c2-us-1-3",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 3,
    "addedIn": "2026.12",
    "title": "The Fire Control Computer and Its Translators",
    "objective": "After this lesson you can explain what a fire control computer does, why old software is being rebuilt, and why translators are needed between ground and air networks.",
    "intro": "One piece of software, AFATDS, has run US artillery fire control for about thirty years. It plans and orders missions for guns, rockets, ships and aircraft. It is now being rebuilt, and the Marine Corps adds a translator to reach the aircraft.",
    "entryIds": [
      "usa-eq-afatds-arch",
      "usa-eq-axs",
      "usmc-eq-afatds-emt",
      "usmc-eq-cac2s"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-eq-afatds-arch",
        "q": "What does a fire control computer such as AFATDS do?",
        "options": [
          "Plans, ranks and orders fire missions for guns, rockets, ships and aircraft",
          "Flies the drones",
          "Repairs the guns",
          "Replaces the observers"
        ],
        "answer": 0,
        "hint": "It sits between the people asking for fire and those delivering it.",
        "why": "AFATDS plans, prioritises and executes cannon, mortar, rocket, missile, naval gunfire and air support missions."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-afatds-arch",
        "q": "Why is the US fire control software being broken into smaller parts?",
        "options": [
          "Its 30-year-old code is hard to update whenever new weapons or sensors arrive",
          "It was built for the navy",
          "It cannot run on any computer today"
        ],
        "answer": 0,
        "hint": "Think about adding new things to very old software.",
        "a": "It was designed in 1995. Its project manager called the old code 'spaghetti code' that is hard to update whenever new munitions or sensors arrive.",
        "why": "It was designed in 1995. Its project manager called the old code 'spaghetti code' that is hard to update whenever new munitions or sensors arrive."
      },
      {
        "type": "scenario",
        "entryId": "usmc-eq-cac2s",
        "situation": "A ground fire control message must reach an aircraft that uses a different data network.",
        "q": "What is needed?",
        "options": [
          "A translator system between the ground and air networks",
          "Nothing: all networks use the same messages",
          "A voice radio only",
          "A different aircraft"
        ],
        "answer": 0,
        "hint": "Two networks, two message languages.",
        "why": "Ground and aviation networks use different message formats, so a system such as the Marines' CAC2S translates between them."
      },
      {
        "type": "match",
        "entryId": "usmc-eq-cac2s",
        "q": "Match each problem to its fix.",
        "pairs": [
          [
            "Ground and air networks use different message formats",
            "A translator system joins them"
          ],
          [
            "Old fire control code is hard to update",
            "Break it into smaller parts"
          ],
          [
            "Overlays are re-typed into the target lists",
            "A tool loads them straight in"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usmc-eq-afatds-emt",
        "q": "What does the Marines' Effects Management Tool save operators from doing?",
        "options": [
          "Re-typing situation overlays into the fire control computer's target lists",
          "Calling for fire",
          "Laying the guns",
          "Choosing targets"
        ],
        "answer": 0,
        "hint": "Think about moving information between two systems.",
        "why": "The tool takes situation overlays straight into the fire control computer's target databases."
      }
    ]
  },
  {
    "id": "c2-us-1-4",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 4,
    "addedIn": "2026.12",
    "title": "The Observer's Tools",
    "objective": "After this lesson you can explain what an observer's devices do to send a digital call for fire, and why connecting them to other systems is hard.",
    "intro": "The chain starts with one person and a device. A laser measures where the target is, and an app on a tablet or phone sends the request. The US is the worked example.",
    "entryIds": [
      "usa-eq-pfd-pfm",
      "usa-eq-jets",
      "joint-eq-observer-apps"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-eq-jets",
        "q": "Match each observer device to its job.",
        "pairs": [
          [
            "Laser target locator",
            "Measures where the target is"
          ],
          [
            "Laser designator",
            "Marks a target for laser-guided weapons"
          ],
          [
            "Observer app on a tablet or phone",
            "Sends the digital call for fire"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-eq-jets",
        "q": "What is a laser designator for?",
        "options": [
          "Marking a target so a laser-guided weapon can home on it",
          "Measuring the weather",
          "Jamming enemy radios",
          "Lighting the battlefield at night"
        ],
        "answer": 0,
        "hint": "Some bombs and shells follow a spot of laser light.",
        "why": "The designator marks stationary and moving targets for laser-guided munitions."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-observer-apps",
        "situation": "A US Marine observer needs fire from a ship on a target ashore.",
        "q": "Why send a request for naval gunfire as data instead of by voice?",
        "options": [
          "It goes straight into the fire control computer without being read out and re-typed",
          "Ships cannot hear voice radio",
          "Data is slower but always safer",
          "Voice is not allowed at sea"
        ],
        "answer": 0,
        "hint": "Every time a message is read out and typed again, what can go wrong?",
        "why": "The observer's tablet sends the request straight into the fire control computer, so nothing is read out or re-typed."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-observer-apps",
        "q": "Common apps such as ATAK run on phones across all US services. What problem do Army units report?",
        "options": [
          "Linking them to the fire control computer and other command systems is difficult",
          "The apps cannot show maps",
          "The phones cannot use GPS"
        ],
        "answer": 0,
        "hint": "The app works; what about connecting it to everything else?",
        "a": "Army units report barriers linking their encrypted unclassified fire control computers to the ATAK and WinTAK apps and to mounted command systems.",
        "why": "Army units report barriers linking their encrypted unclassified fire control computers to the ATAK and WinTAK apps and to mounted command systems."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-jets",
        "q": "Why does a laser target locator help an observer send accurate requests?",
        "options": [
          "It measures the target's position instead of the observer estimating it from a map",
          "It fires the first round",
          "It talks directly to the aircraft",
          "It jams the target's radio"
        ],
        "answer": 0,
        "hint": "Measuring, or guessing?",
        "why": "The target locator measures the target's location, which the observer's app then sends into the fire control computer.",
        "retired": true
      }
    ]
  },
  {
    "id": "c2-us-2-1",
    "topic": "digital-fires-c2",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "The Rules the Software Follows",
    "objective": "After this lesson you can explain how a fire control computer ranks and clears missions from the commander's guidance, and where a person still decides.",
    "intro": "The fire control computer does what the staff tells it. This lesson shows what the staff must enter, what the computer checks, and where a person must still approve. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-d3a-matrices",
      "usa-ttp-afatds-arbitration",
      "usa-ttp-afatds-clearance",
      "usa-ttp-direct-s2s"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-afatds-arbitration",
        "q": "The computer ranks fire missions using several things the staff enters. Which of these is one?",
        "options": [
          "Priority of fire",
          "Time of day",
          "Ammunition cost",
          "The observer's rank"
        ],
        "answer": 0,
        "hint": "The commander decides which units get fire first.",
        "why": "The computer scores priority on target type, priority of fire, target area precedence and on-call target precedence."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-afatds-arbitration",
        "situation": "A staff marks its third- and fourth-priority targets as 'immediate' in the attack guidance.",
        "q": "What happens?",
        "options": [
          "The computer's mission queues are distorted",
          "Those targets are ignored",
          "The computer rejects the guidance",
          "Clearance becomes faster"
        ],
        "answer": 0,
        "hint": "What happens to a queue when too many things are marked urgent?",
        "why": "Fire support officers note this as a frequent error: marking lower-priority targets 'immediate' distorts the queues."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-afatds-arbitration",
        "q": "What is an intervention point?",
        "options": [
          "A point set by the commander where a person must approve a mission before it goes to the guns",
          "The moment the guns stop firing",
          "The place on the map where the observer stands"
        ],
        "answer": 0,
        "hint": "Where does automation stop and a human decide?",
        "a": "A place set by the commander where a person, such as the fire support officer, must approve a digital mission before it moves on to a firing unit.",
        "why": "A place set by the commander where a person, such as the fire support officer, must approve a digital mission before it moves on to a firing unit."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-afatds-clearance",
        "q": "Before firing, the computer checks the mission against airspace measures. Where do they come from?",
        "options": [
          "The air force's airspace control order, passed through the army's airspace system",
          "The radar crew",
          "The observer's tablet",
          "The gun crews"
        ],
        "answer": 0,
        "hint": "Who controls the airspace for the whole force?",
        "why": "Airspace measures are imported from the airspace control order through the army's airspace planning system."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-direct-s2s",
        "situation": "A brigade flies small reconnaissance drones and loitering munitions in the same area, and wants to stop clearing each flight by radio.",
        "q": "What do some US brigades do?",
        "options": [
          "Set standing flight zones at separate heights for each",
          "Ground the reconnaissance drones during strikes",
          "Send every launch to division for clearance",
          "Fly both at the same height"
        ],
        "answer": 0,
        "hint": "How could two kinds of drone share the sky without asking each time?",
        "why": "For example, 0 to 500 feet for reconnaissance drones and 500 to 1,200 feet for loitering munitions."
      }
    ]
  },
  {
    "id": "c2-us-2-2",
    "topic": "digital-fires-c2",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Message Formats",
    "objective": "After this lesson you can explain why several message formats exist for fires data, and why translating between them loses information.",
    "intro": "Several message formats carry fires data. Each was built for a different network: some are tiny to fit narrow radio links, others carry more detail. Translating between them costs something.",
    "entryIds": [
      "joint-eq-vmf",
      "joint-eq-link16-jreap",
      "joint-eq-cot-usmtf",
      "joint-ttp-link16-hf"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-eq-vmf",
        "q": "Match each kind of network to the message style it needs.",
        "pairs": [
          [
            "Narrow combat radio",
            "Tiny, compact messages"
          ],
          [
            "Fast network for phones and tablets",
            "Detailed messages"
          ],
          [
            "Daily air and airspace orders",
            "Formatted text"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "joint-eq-vmf",
        "q": "Why are ground fire messages sent as tiny binary codes?",
        "options": [
          "They fit the narrow bandwidth of combat radios",
          "They are easier for people to read",
          "They need no receipts",
          "They work only over satellite"
        ],
        "answer": 0,
        "hint": "Ground combat radios carry very little data at a time.",
        "why": "Compact binary messages fit the narrow bandwidth of combat net radios."
      },
      {
        "type": "match",
        "entryId": "joint-eq-link16-jreap",
        "q": "Match each problem to its fix.",
        "pairs": [
          [
            "Aircraft data links reach only within line of sight",
            "Carry them further over satellite or networks"
          ],
          [
            "Narrow radios carry little data",
            "Send compact binary messages"
          ],
          [
            "Translating between formats",
            "Expect some detail to be lost"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-cot-usmtf",
        "situation": "A target marked in a phone app must reach aircraft on Link 16 through a translator.",
        "q": "What should the operator expect?",
        "options": [
          "Some detail is lost in translation",
          "The message arrives unchanged",
          "It is turned into plain text",
          "Aircraft cannot receive ground targets"
        ],
        "answer": 0,
        "hint": "Can a long, detailed message fit into a short, fixed word?",
        "why": "Translating between the detailed phone format and the bit-packed aircraft or ground formats loses information in both directions."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-cot-usmtf",
        "q": "Why has no single message format replaced the others?",
        "options": [
          "Each trades bandwidth against detail differently, so each suits a different network",
          "The services refuse to share",
          "Newer formats are always worse"
        ],
        "answer": 0,
        "hint": "Narrow radios on one side, fast networks on the other.",
        "a": "Each trades bandwidth against detail differently. Compact binary fits narrow radio links; detailed formats carry more but need far more bandwidth.",
        "why": "Each trades bandwidth against detail differently. Compact binary fits narrow radio links; detailed formats carry more but need far more bandwidth."
      }
    ]
  },
  {
    "id": "c2-us-2-3",
    "topic": "digital-fires-c2",
    "level": 2,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Networks, Fallbacks and Jamming",
    "objective": "After this lesson you can put a fallback plan for fires communications in order, explain what a jammed radar crew does, and how a command post survives.",
    "intro": "Training centres now treat broken communications as normal. This lesson covers the fallback plan, what a jammed radar crew does, and how command posts stay alive while they transmit. The US Army is the worked example.",
    "entryIds": [
      "usa-eq-itn-sbue",
      "usa-ttp-fires-pace",
      "usa-ttp-radar-eccm",
      "usa-ttp-cp-survive"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-fires-pace",
        "q": "A fallback plan lists four ways to pass fires data, best first. Put them in order.",
        "steps": [
          "A fast internet-style network",
          "Satellite or mesh radio",
          "Ordinary line-of-sight radio",
          "A voice call for fire"
        ],
        "why": "Primary, alternate, contingency, emergency: voice is the last resort, not the first."
      },
      {
        "type": "order",
        "entryId": "usa-ttp-radar-eccm",
        "q": "A radar is being jammed. Put the crew's five countermeasures in order.",
        "steps": [
          "Switch on the radar's anti-jamming features",
          "Use terrain to hide from the jammer",
          "Change frequency",
          "Stop transmitting for a while",
          "Move"
        ],
        "why": "Crews try the least disruptive measure first and move only as a last step.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-eq-itn-sbue",
        "q": "Why are newer radios and networks being added for fires data?",
        "options": [
          "Older combat radios carried little data, and only within line of sight",
          "Older radios were too heavy to carry",
          "The enemy could not hear the old radios",
          "Voice calls are no longer allowed"
        ],
        "answer": 0,
        "hint": "Think about how much data, and how far.",
        "why": "Older combat radios were capped at 16 kbps and strictly line of sight; newer radios, mesh networks and satellite links carry more, further."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-itn-sbue",
        "situation": "A unit's fire control computer is on an encrypted unclassified network. The division's systems are on a secret network.",
        "q": "What is needed before the two can connect?",
        "options": [
          "Special approval for a link between networks, or a custom bridge",
          "A second generator",
          "A Link 16 terminal",
          "Nothing: they connect directly"
        ],
        "answer": 0,
        "hint": "Two networks at different security levels.",
        "why": "Networks at different security levels cannot connect without approval for a cross-domain link or a custom bridge."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-cp-survive",
        "q": "How does a command post survive against drones and precision strikes?",
        "options": [
          "Low or short emissions, spreading out, using terrain to hide, and fast drills",
          "Bigger tents and more radios",
          "Staying in one well-defended place"
        ],
        "answer": 0,
        "hint": "What would make a command post hard to find and quick to move?",
        "a": "2026 US guidance combines disciplined low-power or intermittent emissions, dispersion, terrain masking and fast battle drills.",
        "why": "2026 US guidance combines disciplined low-power or intermittent emissions, dispersion, terrain masking and fast battle drills."
      }
    ]
  },
  {
    "id": "c2-us-3-1",
    "topic": "digital-fires-c2",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Joint and Allied Connections",
    "objective": "After this lesson you can explain why links between services and between allies still need manual work, and why allies rehearse the set-up.",
    "intro": "The hardest links are those between services and between nations. Systems built at different times, to different standards and security levels, do not always talk to each other.",
    "entryIds": [
      "joint-eq-jadocs-tais",
      "joint-eq-asca",
      "joint-trn-asca-univ"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-jadocs-tais",
        "q": "A 2021 test found the air force's air tasking system still used a 2004 message standard. Why does that matter?",
        "options": [
          "Newer systems struggle to synchronise fires and airspace with it automatically",
          "It makes the air force faster",
          "It means no air strikes can be planned",
          "It only affects training"
        ],
        "answer": 0,
        "hint": "What happens when one system in a chain is stuck in the past?",
        "why": "The frozen standard complicates automatic synchronisation of fire support and airspace measures between the services' systems."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-asca",
        "situation": "In a multinational force, the US uses a newer version of the allied fire mission software. Most allies use an older one.",
        "q": "What must the force do?",
        "options": [
          "Drop to the oldest common version, because the two cannot work together",
          "Run both versions side by side",
          "Switch to aircraft data links instead",
          "Wait for the allies to upgrade during the exercise"
        ],
        "answer": 0,
        "hint": "Can the new version talk to the old one?",
        "why": "The two versions are not backward compatible, so the force is forced down to the lowest common version."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-asca",
        "q": "What is 'swivel chair' re-entry, and why is it a risk?",
        "options": [
          "An operator re-types a mission from one screen into another; it adds delay and risks errors, including hitting friendly troops",
          "A chair used in command posts",
          "An automatic link between allied systems"
        ],
        "answer": 0,
        "hint": "Picture someone turning between two screens.",
        "a": "An operator re-types a mission from one terminal into another because the networks sit at different security levels. It adds delay and raises the risk of hitting friendly forces.",
        "why": "An operator re-types a mission from one terminal into another because the networks sit at different security levels. It adds delay and raises the risk of hitting friendly forces."
      },
      {
        "type": "choice",
        "entryId": "joint-trn-asca-univ",
        "q": "Why do allies rehearse setting up their digital links before an exercise?",
        "options": [
          "Multinational digital fires fail on set-up errors, such as wrong unit codes",
          "To practise firing live ammunition",
          "Because the software must be bought new each time",
          "To choose the exercise commander"
        ],
        "answer": 0,
        "hint": "Where do the links usually break?",
        "why": "Multinational digital fires fail on set-up errors, so allies build and check their databases and unit codes beforehand."
      },
      {
        "type": "match",
        "entryId": "joint-eq-asca",
        "q": "Match each problem between services or allies to what it causes.",
        "pairs": [
          [
            "Systems sit at different security levels",
            "Missions are re-typed by hand between screens"
          ],
          [
            "Allies use older software versions",
            "Everyone drops to the oldest version"
          ],
          [
            "An air tasking system is stuck on a 2004 standard",
            "Airspace is hard to synchronise automatically"
          ],
          [
            "Allied unit codes are entered wrongly",
            "Missions go to the wrong place until fixed"
          ]
        ],
        "reviewed": "P35",
        "retired": true
      }
    ]
  },
  {
    "id": "c2-us-3-2",
    "topic": "digital-fires-c2",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Speed, and How Units Keep It",
    "objective": "After this lesson you can explain how a unit measures fire mission time, why it times each section, and why digital skills are practised every few weeks.",
    "intro": "There is no published US time standard for a whole fire mission, so units measure themselves. This lesson shows how, and how they train to keep the time down.",
    "entryIds": [
      "usa-ttp-mission-latency",
      "usa-ttp-proactive-counterfire",
      "usa-trn-odst",
      "usa-trn-c2-schools",
      "joint-trn-c2-simulators",
      "les-c2-ukraine-stack"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-mission-latency",
        "q": "Is there one published US standard for how long a whole fire mission should take?",
        "options": [
          "No: units measure their own times instead",
          "Yes: under 30 seconds",
          "Yes: 2 to 3 minutes",
          "Yes: 7 to 10 minutes"
        ],
        "answer": 0,
        "hint": "The entry says what is verified: how units measure themselves.",
        "why": "Open official sources hold no service-wide standard; what is verified is how units measure their own delay.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-odst",
        "situation": "A battalion certifies its digital fire mission chain once a year. By mid-year, missions go by voice because the links no longer work.",
        "q": "What does the US 1-37 Field Artillery model do differently?",
        "options": [
          "Every battery and several observer teams prove the digital chain every three weeks, with no voice",
          "It certifies twice a year",
          "It trains only the fire direction centres",
          "It switches to voice missions"
        ],
        "answer": 0,
        "hint": "How often must a skill be used to stay sharp?",
        "why": "The battalion runs continuous three-week cycles with no voice or manual workarounds, and tracks each section's delay."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-mission-latency",
        "q": "Why time each section, and not only the whole mission?",
        "options": [
          "It shows whether a delay comes from a person, a procedure or the equipment",
          "It makes each section faster automatically",
          "It replaces the need for training"
        ],
        "answer": 0,
        "hint": "If the whole mission is slow, how do you find the slow part?",
        "a": "Section-level timing isolates whether a delay comes from an operator, a procedure or hardware.",
        "why": "Section-level timing isolates whether a delay comes from an operator, a procedure or hardware."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-odst",
        "q": "Why did some US units move from yearly to frequent digital fires training?",
        "options": [
          "The skill fades quickly and does not last a year",
          "Yearly training was too expensive",
          "The software changes every month",
          "Commanders wanted less training"
        ],
        "answer": 0,
        "hint": "What happens to a skill you use once a year?",
        "why": "Digital fires skills fade quickly without continuous practice, so once-a-year certification does not last."
      },
      {
        "type": "match",
        "entryId": "usa-ttp-mission-latency",
        "q": "Match each path a fire mission can take to its route.",
        "pairs": [
          [
            "Radar path",
            "Radar, brigade, battalion, battery, guns"
          ],
          [
            "Normal observer path",
            "Observer, battalion, battery, guns"
          ],
          [
            "Direct path",
            "Observer, battery, guns"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "les-c2-ukraine-stack",
        "situation": "Guided comparison. US missions often pass through several headquarters on their way to the guns. Ukraine linked drone feeds, artillery tablets and maps so that requests skipped layers of approval, and reportedly cut the time from about 30 minutes in 2022 to under a minute by 2024 in good conditions.",
        "q": "What made the biggest difference, according to the reports?",
        "options": [
          "Skipping layers of approval through linked apps",
          "Bigger guns",
          "More radars",
          "Longer-range shells"
        ],
        "answer": 0,
        "hint": "Count the stops a mission makes on its way to the guns.",
        "why": "Reported: linking separate apps and bypassing multi-tier approvals cut the time from seeing a target to firing on it sharply."
      }
    ]
  },
  {
    "id": "c2-us-4-1",
    "topic": "digital-fires-c2",
    "level": 4,
    "order": 1,
    "addedIn": "2026.12",
    "title": "AI Targeting and the Seams It Exposes",
    "objective": "After this lesson you can explain why finding targets by machine is now fast while passing them to the guns is still slow, and what stays manual.",
    "intro": "Computers can now find and rank targets in seconds. Passing them to the guns is not yet as fast. This lesson separates what is confirmed from what is claimed.",
    "entryIds": [
      "joint-eq-maven",
      "usa-eq-titan-production",
      "les-c2-autonomy-doctrine",
      "les-c2-cjadc2-seams"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-eq-titan-production",
        "q": "Why combine data from space and ground sensors in one ground station?",
        "options": [
          "To find targets faster by joining what many sensors see",
          "To fire missiles from space",
          "To train new observers",
          "To jam enemy radios"
        ],
        "answer": 0,
        "hint": "One sensor sees part of the picture. What do many together give?",
        "why": "Fusing space and ground sensors in one station speeds up finding targets and passing them on."
      },
      {
        "type": "scenario",
        "entryId": "les-c2-cjadc2-seams",
        "situation": "A computer system finds and ranks a target in seconds. The fire mission still takes many minutes to reach the guns.",
        "q": "Which cause did the experiments find?",
        "options": [
          "The mission must be passed by hand between networks of different security levels",
          "The system must restart for each target",
          "The guns have no digital link",
          "Each target must be confirmed by radar"
        ],
        "answer": 0,
        "hint": "Where do networks at different security levels meet?",
        "why": "Three hand-overs stay manual: between networks of different security levels, between allied software versions, and with an outdated air tasking system."
      },
      {
        "type": "predict",
        "entryId": "les-c2-cjadc2-seams",
        "q": "Why does fast detection not give a fast fire mission?",
        "options": [
          "Manual steps between systems cancel out the speed gained in detection",
          "The guns fire more slowly than before",
          "Computers find too many targets to fire at"
        ],
        "answer": 0,
        "hint": "Fast at the start, slow in the middle...",
        "a": "Manual 'swivel chair' steps between systems cancel the speed gained in detection.",
        "why": "Manual 'swivel chair' steps between systems cancel the speed gained in detection."
      },
      {
        "type": "choice",
        "entryId": "les-c2-cjadc2-seams",
        "q": "Which of these is NOT one of the three manual hand-overs found?",
        "options": [
          "Loading the gun",
          "Passing the mission between networks of different security levels",
          "Bridging allied software versions",
          "Synchronising airspace with the old air tasking system"
        ],
        "answer": 0,
        "hint": "Three of these are about passing data between systems.",
        "why": "The three named are the link between security levels, the allied software versions and the old air tasking system.",
        "retired": true
      }
    ]
  },
  {
    "id": "c2-us-4-2",
    "topic": "digital-fires-c2",
    "level": 4,
    "order": 2,
    "addedIn": "2026.12",
    "title": "What the Field Shows",
    "objective": "After this lesson you can describe how digital links fail in the field, name the self-inflicted causes of slow fire missions, and draw one lesson from Ukraine.",
    "intro": "Ukraine showed how fast tablets can make artillery, and how fast jamming takes it back. US field reports show failures much closer to home.",
    "entryIds": [
      "les-c2-ukraine-stack",
      "les-c2-ukraine-ew",
      "les-c2-sbue-fragility",
      "les-c2-ctc-trends"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "les-c2-sbue-fragility",
        "situation": "A command post runs its fire control computer, its command systems, its unclassified network and its phones from one generator. The generator fails.",
        "q": "What did a 2025 US field report record in this case?",
        "options": [
          "All four were cut at the same moment",
          "The fire control computer stayed up on battery for an hour",
          "Only the phones failed",
          "The fallback plan switched over automatically"
        ],
        "answer": 0,
        "hint": "What did all four systems share?",
        "why": "One generator was a single point of failure for every digital system at once."
      },
      {
        "type": "choice",
        "entryId": "les-c2-sbue-fragility",
        "q": "Units used commercial mobile Wi-Fi devices to restore their unclassified network. Why was that a concern?",
        "options": [
          "It badly weakened the command post's control of its emissions",
          "It slowed the fire control computer",
          "It broke the encryption",
          "It cost too much"
        ],
        "answer": 0,
        "hint": "What can an enemy detect from a Wi-Fi signal?",
        "why": "The commercial devices restored the network but severely degraded the command post's emissions discipline."
      },
      {
        "type": "predict",
        "entryId": "les-c2-ctc-trends",
        "q": "What are the self-inflicted causes of slow digital fire missions at US training centres?",
        "options": [
          "Network set-up errors, split custody of radio keys, single generators, and fallback plans never practised",
          "Enemy hacking of every system",
          "Old guns that cannot use digital data"
        ],
        "answer": 0,
        "hint": "Look inside the unit, not at the enemy.",
        "a": "Network gateway errors, encryption keys held by the wrong section, generators as single points of failure, and fallback changeovers that were never practised.",
        "why": "Network gateway errors, encryption keys held by the wrong section, generators as single points of failure, and fallback changeovers that were never practised."
      },
      {
        "type": "choice",
        "entryId": "les-c2-ctc-trends",
        "q": "What do units at one US training centre routinely fall back on?",
        "options": [
          "Large tents for command posts, and careless Wi-Fi and radio use",
          "Voice-only fire missions",
          "Small, spread-out vehicle posts",
          "Paper maps only"
        ],
        "answer": 0,
        "hint": "Habits from the years of fighting insurgents.",
        "why": "Rotating units fall back on large tented command posts and undisciplined emissions, which invite enemy electronic warfare and fire.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "les-c2-sbue-fragility",
        "situation": "The fires section's satellite radio loses its encryption keys. The signal section is asked to reload them.",
        "q": "What did the field report find?",
        "options": [
          "The signal section did not hold the fires section's keys",
          "The keys were reloaded in minutes",
          "The radio needs no keys",
          "The brigade commander held the keys"
        ],
        "answer": 0,
        "hint": "Who held which keys?",
        "why": "Key custody was split between the signal section and the fires section, so nobody could reload them quickly."
      },
      {
        "type": "scenario",
        "entryId": "les-c2-ukraine-ew",
        "situation": "Guided comparison. Ukraine's tablet-linked fires cut strike times to about a minute. Reports say Russian jamming then destroyed thousands of drones a month and pushed strike times back up to 2 to 3 minutes.",
        "q": "What lesson does this hold for any army that relies on digital fires?",
        "options": [
          "Speed gained from networks can be lost quickly under jamming, so fallbacks matter",
          "Digital fires are always faster whatever the enemy does",
          "Jamming only affects drones, never artillery",
          "Tablets should be removed from artillery"
        ],
        "answer": 0,
        "hint": "What happens to a network-based advantage when the enemy attacks the network?",
        "why": "Reported: jamming and decoys eroded the gains, so the speed of digital fires depends on the network surviving."
      }
    ]
  },
  {
    "id": "tfd-us-1-1",
    "topic": "technical-fire-direction",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "The Fire Direction Centre",
    "objective": "After this lesson you can explain what a fire direction centre does, why aiming is split into two jobs, and why weather and survey data come from one source.",
    "intro": "Artillery usually cannot see its target. A small team, the fire direction centre, turns a target's location into aiming data for each gun. The US Army is the worked example.",
    "entryIds": [
      "usa-org-fdc",
      "usa-org-fdc-autonomous",
      "usa-org-met-survey-support"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-org-fdc",
        "q": "Aiming is split into two jobs. Match each part of the work to where it is done.",
        "pairs": [
          [
            "Deciding which unit fires, and checking the target and airspace",
            "Higher up, at battalion"
          ],
          [
            "Working out the exact aim for each gun",
            "At the battery"
          ],
          [
            "Firing",
            "At the guns, on the data they receive"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-org-fdc",
        "q": "What does aiming data tell a gun?",
        "options": [
          "Which direction to point, how high to raise the barrel, and when the fuze should burst",
          "Where the enemy is and what it is",
          "The weather at the target",
          "Which ammunition lot to load"
        ],
        "answer": 0,
        "hint": "A gun needs to know where to point, how far up, and when the round should go off.",
        "why": "Fire direction gives each gun a direction, a barrel elevation and a fuze time."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-fdc-autonomous",
        "situation": "A battery spreads its guns kilometres apart to survive counter-fire. Each gun has its own fire control computer and navigation.",
        "q": "What does the fire direction centre send each gun?",
        "options": [
          "The target and the order to fire; the gun works out its own aim",
          "Aim worked out for the centre gun, adjusted for the others",
          "Weather data only",
          "Nothing: the observer talks to the gun directly"
        ],
        "answer": 0,
        "hint": "If the gun knows exactly where it is, who can work out its aim?",
        "why": "When guns are dispersed, each gun's computer works out its own aim from its own position and direction."
      },
      {
        "type": "choice",
        "entryId": "usa-org-met-survey-support",
        "q": "Why do weather and survey data come from one central source for a whole division?",
        "options": [
          "So every battery uses the same grid and the same weather, and their rounds can land together",
          "Because batteries have no radios",
          "To save staff",
          "Because weather hardly affects unguided fire"
        ],
        "answer": 0,
        "hint": "What happens if two battalions aim with different weather readings?",
        "why": "With conflicting local data, rounds from different battalions fly different paths and cannot be massed on one target."
      },
      {
        "type": "predict",
        "entryId": "usa-org-fdc-autonomous",
        "q": "What does a battery give up when its guns aim themselves?",
        "options": [
          "It relies more on digital links, and each gun's crew chief has more checking to do",
          "Its guns become less accurate",
          "Nothing: it is better in every way"
        ],
        "answer": 0,
        "hint": "Spread-out guns are safer. What new burdens appear?",
        "a": "It depends more on digital communications, and the gun's crew chief must now check data the fire direction officer used to check.",
        "why": "It depends more on digital communications, and the gun's crew chief must now check data the fire direction officer used to check."
      }
    ]
  },
  {
    "id": "tfd-us-1-2",
    "topic": "technical-fire-direction",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "What Accurate Fire Needs",
    "objective": "After this lesson you can explain what must be known for the first rounds to hit, what happens when it is not, and the checks that stop an unsafe round.",
    "intro": "To hit with the first rounds, without firing test shots, gunners must know five things well: where the target is, where the guns are, how the weapon and ammunition behave, what the weather is doing, and how to compute. A fixed set of checks then stops an unsafe round leaving the guns.",
    "entryIds": [
      "usa-ttp-five-requirements",
      "usa-ttp-fdc-mission",
      "usa-ttp-fdc-safety"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-fdc-mission",
        "q": "Put the steps for turning a target into a safe fire command in order.",
        "steps": [
          "Decide which ammunition, fuze and method to use",
          "Work out the data twice, separately",
          "Check it against the safety limits",
          "Compare the two results, then send the command"
        ],
        "why": "Safety and accuracy come before speed: nothing reaches the guns until both results agree and the limits have been checked."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-fdc-mission",
        "q": "What tolerances apply when the FDO compares primary and backup data?",
        "options": [
          "±3 mils in deflection and ±30 metres in range",
          "±10 mils in deflection and ±100 metres in range",
          "±1 mil in deflection and ±5 metres in range",
          "±30 mils in deflection and ±3 metres in range"
        ],
        "answer": 0,
        "why": "Within ±3 mils deflection and ±30 metres range, the FDO issues the fire command.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-five-requirements",
        "situation": "A battery cannot meet the requirements for accurate fire, so it fires single rounds and the observer sends corrections.",
        "q": "What does this cost?",
        "options": [
          "The enemy is warned and takes cover, ammunition is wasted, and enemy radar can find the guns",
          "Only a short delay",
          "The weather data must be thrown away",
          "The battery must switch to rockets"
        ],
        "answer": 0,
        "hint": "What does the enemy do after the first shell lands nearby?",
        "why": "Adjusting fire gives up surprise, lets the enemy take cover, wastes ammunition and exposes the guns to counter-battery radar."
      },
      {
        "type": "match",
        "entryId": "usa-ttp-fdc-safety",
        "q": "Match each form to its use.",
        "pairs": [
          [
            "DA Form 5859 (Safety T)",
            "Sets quadrant elevation and deflection limits"
          ],
          [
            "DA Form 4513",
            "Record of missions fired: charges, fuzes, expenditure"
          ],
          [
            "Safety diagram",
            "Built from range control limits when no Safety T is issued"
          ]
        ],
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-fdc-mission",
        "q": "Why is every fire mission worked out twice, independently?",
        "options": [
          "So a software fault, a typing error or bad weather data does not reach the guns",
          "Because computers may not fire on their own by law",
          "To train new operators"
        ],
        "answer": 0,
        "hint": "What could go wrong with only one calculation?",
        "a": "So that a software fault, a data entry error or corrupted weather data does not reach the guns. The fire direction officer compares the two results as the final human check.",
        "why": "So that a software fault, a data entry error or corrupted weather data does not reach the guns. The fire direction officer compares the two results as the final human check."
      }
    ]
  },
  {
    "id": "tfd-us-2-1",
    "topic": "technical-fire-direction",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Position, Weather and Muzzle Velocity",
    "objective": "After this lesson you can explain why guns must know where they are and which way they point, why weather data goes stale, and how barrel wear is corrected.",
    "intro": "Three inputs drive accuracy: where the gun is and which way it points, what the air will do to the round, and how fast the round leaves the barrel. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-survey-lay",
      "usa-ttp-met",
      "usa-ttp-mv"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-survey-lay",
        "q": "Put the manual laying steps in order.",
        "steps": [
          "Set up the Aiming Circle over a Survey Control Point and orient it to true north",
          "Aiming Circle operator sights on the howitzer’s panoramic telescope",
          "Gunner sights back on the Aiming Circle",
          "Transfer the gun’s reference to a collimator"
        ],
        "why": "The Aiming Circle is oriented first. Operator and gunner then sight on each other, and the reference is transferred to a collimator.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-met",
        "q": "Why is the weather data used for aiming updated every few hours?",
        "options": [
          "Wind and air density change, and old data makes rounds miss",
          "Rules require one update a day",
          "The radios lose the data",
          "It only matters for rockets"
        ],
        "answer": 0,
        "hint": "Does the weather stay the same all day?",
        "why": "Old weather data causes large range errors, so it is refreshed every 2 to 4 hours, or sooner when the weather changes fast."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-mv",
        "situation": "Gun 1 has a badly worn barrel. Gun 2 has a new one. Both must hit the same target.",
        "q": "How is this handled?",
        "options": [
          "A separate muzzle-speed correction is applied to each gun",
          "Gun 1 is left out of the mission",
          "Both guns fire with the most powerful charge",
          "One average correction is used for the battery"
        ],
        "answer": 0,
        "hint": "Do the two barrels throw the round at the same speed?",
        "why": "From each barrel's firing history and speed measurements, a correction is applied per gun, so both can hit the same target."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-mv",
        "q": "What happens to a round fired from a worn barrel if nothing is corrected?",
        "options": [
          "It falls short",
          "It lands long",
          "It drifts left",
          "Nothing changes"
        ],
        "answer": 0,
        "hint": "In a worn barrel, gas escapes around the shell. Does it leave faster or slower?",
        "why": "Gas escapes around the shell, the round leaves more slowly, and it falls short."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-survey-lay",
        "q": "Why must every gun in a battery be pointed exactly parallel?",
        "options": [
          "So an ordered direction turns every gun to the same angle and the rounds land together",
          "So the guns look tidy in position",
          "So each gun can choose its own target"
        ],
        "answer": 0,
        "hint": "If the guns are not parallel, where do their rounds land?",
        "a": "So that an ordered direction turns every gun to the same angle. Without it the rounds spread unpredictably and do not mass.",
        "why": "So that an ordered direction turns every gun to the same angle. Without it the rounds spread unpredictably and do not mass."
      }
    ]
  },
  {
    "id": "tfd-us-2-2",
    "topic": "technical-fire-direction",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Special Missions and Manual Methods",
    "objective": "After this lesson you can explain what registration is for, why some missions need special care, and how a battery fires when its computers fail.",
    "intro": "Not every mission is standard, and not every day has working computers. This lesson covers correcting fire when data is poor, special cases, and working out the aim by hand.",
    "entryIds": [
      "usa-ttp-registration-massing",
      "usa-ttp-special-missions",
      "usa-ttp-manual-gunnery"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-registration-massing",
        "q": "Weather or survey data is poor. What do a few registration rounds achieve?",
        "options": [
          "They give corrections that restore accurate fire",
          "They save ammunition",
          "They jam enemy radios",
          "They replace the aiming instruments"
        ],
        "answer": 0,
        "hint": "If you cannot trust your data, how do you find out how far off you are?",
        "why": "Registration re-establishes a baseline for accurate fire when not all the requirements can be met."
      },
      {
        "type": "match",
        "entryId": "usa-ttp-special-missions",
        "q": "Match each special case to the problem it solves or creates.",
        "pairs": [
          [
            "Firing at a steep, high angle",
            "Reaching over tall buildings and mountains"
          ],
          [
            "Danger-close procedures",
            "Avoiding hitting friendly troops nearby"
          ],
          [
            "Guided shells",
            "Precision, but extra handling of codes slows the process"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-manual-gunnery",
        "situation": "Electronic warfare knocks out the battery's fire control computer. A fire mission arrives.",
        "q": "How is the aiming data worked out?",
        "options": [
          "By hand, with charts, firing tables and a protractor",
          "By waiting for the network to come back",
          "By asking the observer to work it out",
          "By re-firing the last mission's data"
        ],
        "answer": 0,
        "hint": "What did gunners use before computers?",
        "why": "Manual gunnery keeps the battery firing. It is slower and more open to arithmetic error."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-manual-gunnery",
        "q": "What must manual computation factor in by hand?",
        "options": [
          "Spin drift and met corrections",
          "Airspace control measures",
          "The Attack Guidance Matrix",
          "Radar zones"
        ],
        "answer": 0,
        "why": "The curve caused by the projectile’s spin and the met corrections are both applied manually.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-manual-gunnery",
        "q": "What are the two weaknesses of working out the aim by hand?",
        "options": [
          "It is much slower, and easy to get wrong under stress",
          "It is always less accurate than a computer",
          "It needs more soldiers than a battery has"
        ],
        "answer": 0,
        "hint": "Think about speed, and about mistakes.",
        "a": "It is much slower than the computer, and highly vulnerable to arithmetic error under stress.",
        "why": "It is much slower than the computer, and highly vulnerable to arithmetic error under stress."
      }
    ]
  },
  {
    "id": "tfd-us-2-3",
    "topic": "technical-fire-direction",
    "level": 2,
    "order": 3,
    "addedIn": "2026.12",
    "title": "The Mathematics and the Instruments",
    "objective": "After this lesson you can explain why allies share one ballistic calculation, and why guns, rockets and mortars work out their aim in different places.",
    "intro": "The same physics sits under every system. NATO countries share one ballistic calculation, and different weapons work out their aim in different places.",
    "entryIds": [
      "joint-eq-nabk",
      "usa-eq-ballistic-compare",
      "usa-eq-survey-met-devices"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-nabk",
        "q": "Why do NATO countries share the same ballistic calculation software?",
        "options": [
          "So different national systems work out the same path for the same target",
          "To make ammunition cheaper",
          "To replace observers",
          "To encrypt fire missions"
        ],
        "answer": 0,
        "hint": "Before sharing, what happened when two countries fired at the same coordinates?",
        "why": "Before the shared software, different national models gave different impacts for the same target coordinates."
      },
      {
        "type": "match",
        "entryId": "usa-eq-ballistic-compare",
        "q": "Match each weapon to where its aim is usually worked out.",
        "pairs": [
          [
            "Gun",
            "At the battery's fire direction centre"
          ],
          [
            "Rocket or missile",
            "On board the launcher"
          ],
          [
            "Mortar",
            "With simpler methods, sometimes by hand"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "match",
        "entryId": "usa-eq-survey-met-devices",
        "q": "Match each input to the kind of equipment that measures it.",
        "pairs": [
          [
            "Where the gun is",
            "Satellite and inertial navigation"
          ],
          [
            "Which way the gun points",
            "An optical aiming instrument"
          ],
          [
            "How fast the round leaves the barrel",
            "A small radar over the barrel"
          ],
          [
            "What the air is doing",
            "Weather balloons and profilers"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-ballistic-compare",
        "situation": "A mortar section fires at short range without any weather data.",
        "q": "Why is that often acceptable for mortars but not for guns?",
        "options": [
          "Mortar rounds fly slower and shorter, so simpler calculations are enough",
          "Mortar rounds are guided",
          "Mortars use more complex maths",
          "Guns never use weather data either"
        ],
        "answer": 0,
        "hint": "Over a short, slow flight, how much can the wind move a round?",
        "why": "Guns need full weather data through every layer of air; mortars often fire without it because their ranges are short."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-nabk",
        "q": "A US observer calls for fire from a German battery. What two things make that work?",
        "options": [
          "Shared ballistic maths, and a link between the two countries' fire control systems",
          "Using the same model of gun",
          "Speaking the same language on the radio"
        ],
        "answer": 0,
        "hint": "Two things: the same calculation, and a connection.",
        "a": "The shared ballistic maths, so both systems compute the same path, and an interface that links the national systems.",
        "why": "The shared ballistic maths, so both systems compute the same path, and an interface that links the national systems."
      }
    ]
  },
  {
    "id": "tfd-us-3-1",
    "topic": "technical-fire-direction",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Training the Fire Direction Centre",
    "objective": "After this lesson you can explain how fire direction crews are certified, and why working by hand stays in their training.",
    "intro": "Training in fire direction is built around one risk: a wrong number reaching a gun.",
    "entryIds": [
      "usa-trn-fdc-enlisted",
      "usa-trn-fabolc",
      "usa-trn-artillery-tables",
      "usa-trn-manual-skill-debate"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-trn-fabolc",
        "q": "What must a FABOLC student achieve to be certified as a battery FDO?",
        "options": [
          "Pass a 200-point Fire Control Exam and average at least 80% across all blocks",
          "Complete one live-fire mission",
          "Average at least 60% across all blocks",
          "Pass Artillery Table XVIII"
        ],
        "answer": 0,
        "why": "The course runs 18 weeks and 4 days at Fort Sill. Both the exam and the 80% average are required.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usa-trn-artillery-tables",
        "q": "Match each Artillery Table to its level.",
        "pairs": [
          [
            "Table VI",
            "Section"
          ],
          [
            "Table XII",
            "Battery"
          ],
          [
            "Table XVIII",
            "Battalion"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-artillery-tables",
        "situation": "A fire direction team is about to be cleared to fire live rounds.",
        "q": "What must it show first?",
        "options": [
          "That it can communicate, use weather data, compute accurately and pass independent safety checks",
          "That it fires faster than any other team",
          "That all its operators are officers",
          "That it no longer needs manual charts"
        ],
        "answer": 0,
        "hint": "What must be proven before real rounds are fired?",
        "why": "Certification prevents complacency and friendly fire, and includes switching to manual backup charts."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-fdc-enlisted",
        "q": "Why are fire control operators taught both computer and hand methods?",
        "options": [
          "So they can run the software and still understand the maths if it crashes",
          "Because the computers are being withdrawn",
          "Because hand methods are faster",
          "So they can also work as observers"
        ],
        "answer": 0,
        "hint": "What if the computer crashes in the middle of a fight?",
        "why": "Operators must manage the software normally, and understand the underlying maths if the system fails."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-fabolc",
        "q": "Why do officers train so hard at working out the aim by hand?",
        "options": [
          "The officer answers for every round, and hand methods help spot gross errors from people or software",
          "Hand methods are faster than computers",
          "Computers may not be used in battle"
        ],
        "answer": 0,
        "hint": "Who is accountable if a round goes wrong?",
        "a": "The fire direction officer holds final responsibility for every round. Working by hand lets the officer picture the trajectory and catch gross errors before a round is cleared.",
        "why": "The fire direction officer holds final responsibility for every round. Working by hand lets the officer picture the trajectory and catch gross errors before a round is cleared."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-manual-skill-debate",
        "q": "Critics say crews now rely too much on computers in training. What is the risk?",
        "options": [
          "If jamming or an attack cuts the network, crews cannot keep firing by hand",
          "Computers make rounds less accurate",
          "Training takes too long",
          "Paper charts cost too much"
        ],
        "answer": 0,
        "hint": "What happens when the network goes down?",
        "why": "Reported: units are left vulnerable if enemy electronic warfare cuts the network or destroys command posts."
      }
    ]
  },
  {
    "id": "tfd-us-4-1",
    "topic": "technical-fire-direction",
    "level": 4,
    "order": 1,
    "addedIn": "2026.12",
    "title": "What the Field Shows",
    "objective": "After this lesson you can explain how jamming, drones and network problems are changing fire direction.",
    "intro": "Recent wars and training rotations expose the same weak points. Several entries here are reported or analysis, not confirmed.",
    "entryIds": [
      "les-tfd-gps-jamming",
      "les-tfd-software-at-gun",
      "les-tfd-worn-barrels",
      "les-tfd-fdc-survive",
      "les-tfd-ctc"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "les-tfd-fdc-survive",
        "q": "What is replacing the large, fixed tent command post?",
        "options": [
          "Fire direction teams in mobile vehicles that keep their emissions low",
          "Larger tents with more aerials",
          "Fire direction moved back to division",
          "Open sites with no protection"
        ],
        "answer": 0,
        "hint": "What survives against drones and signal detection?",
        "why": "Fire direction teams move into mobile vehicles, cut their emissions, use directional aerials and move quickly."
      },
      {
        "type": "scenario",
        "entryId": "les-tfd-ctc",
        "situation": "At a training rotation, the fire control computer will not connect to the network.",
        "q": "What do trainers usually find is the cause?",
        "options": [
          "Network address or gateway set-up errors",
          "A fault in the ballistic maths",
          "Worn barrels",
          "A missing safety diagram"
        ],
        "answer": 0,
        "hint": "Is it the gunnery, or the networking?",
        "why": "Teams struggle with network configuration and spend more time fixing communications than doing fire direction."
      },
      {
        "type": "choice",
        "entryId": "les-tfd-ctc",
        "q": "Which two routine tasks do teams often skip, making unguided fire less accurate?",
        "options": [
          "Tracking ammunition lots and updating weather data",
          "Pointing the guns and issuing fire orders",
          "Clearing airspace and checking targets",
          "Encrypting radios and moving the command post"
        ],
        "answer": 0,
        "hint": "Think about ammunition, and about the weather.",
        "why": "Both failures feed errors straight into the aiming data."
      },
      {
        "type": "scenario",
        "entryId": "les-tfd-fdc-survive",
        "situation": "A fire direction team stays in one place and transmits all the time.",
        "q": "What is likely to happen against a capable enemy?",
        "options": [
          "It is found by its signals and attacked within minutes",
          "It gains accuracy from a stable position",
          "It is safe as long as it is camouflaged",
          "It can only be found by radar"
        ],
        "answer": 0,
        "hint": "What does a signal that never stops tell the enemy?",
        "why": "Fixed, constantly transmitting teams are found by signals intelligence and hit by counter-battery fire or drones within minutes."
      },
      {
        "type": "predict",
        "entryId": "les-tfd-ctc",
        "q": "What happens when the network fails and hand skills are weak?",
        "options": [
          "Firing grinds to a halt, because crews cannot fall back on hand methods",
          "Rounds become more accurate",
          "Nothing changes"
        ],
        "answer": 0,
        "hint": "What is left when the computers stop?",
        "a": "The fires process comes to a halt: the team has spent its time on communications, not on basic gunnery.",
        "why": "The fires process comes to a halt: the team has spent its time on communications, not on basic gunnery."
      },
      {
        "type": "scenario",
        "entryId": "les-tfd-gps-jamming",
        "situation": "Guided comparison. GPS-guided shells correct their own flight using satellites. In Ukraine, Russian jamming sharply cut their accuracy.",
        "q": "What did that push gunners back to?",
        "options": [
          "Unguided massed fire, which again depends on accurate weather, survey and barrel data",
          "Firing only at night",
          "Stopping artillery fire",
          "Using only mortars"
        ],
        "answer": 0,
        "hint": "If the shell cannot correct itself, what must be right before it is fired?",
        "why": "Reported: jamming forced a return to unguided massed fire, which puts a premium on the five requirements for accurate fire."
      }
    ]
  },
  {
    "id": "lm-us-1-1",
    "topic": "loitering-munitions",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "What They Are and Who Has Them",
    "objective": "After this lesson you can define a loitering munition and say where each service places them.",
    "intro": "Strike drones are moving into small units. This lesson covers what the weapon is, why, and who operates it.",
    "entryIds": [
      "joint-org-lm-what",
      "usa-org-lasso-platoons",
      "usmc-org-opf",
      "joint-org-lm-people"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-org-lm-what",
        "q": "Match each weapon to how it behaves.",
        "pairs": [
          [
            "Loitering munition",
            "Stays over an area, finds a target, dives and is destroyed"
          ],
          [
            "Cruise missile",
            "Flies a set path to a known target"
          ],
          [
            "Reusable armed drone",
            "Delivers separate ordnance and returns to base"
          ]
        ]
      },
      {
        "type": "choice",
        "entryId": "usa-org-lasso-platoons",
        "q": "Where did the two light brigades place their LASSO platoons?",
        "options": [
          "In the Recon and Strike Company",
          "In each rifle company",
          "In the field artillery battalion",
          "In the division aviation brigade"
        ],
        "answer": 0,
        "why": "Consolidated LASSO platoons were assigned to the Recon and Strike Companies, and struck through the brigade fires cell."
      },
      {
        "type": "scenario",
        "entryId": "usmc-org-opf",
        "situation": "A Marine force holds a remote island. Joint air support is not sustained and no heavy towed artillery is ashore.",
        "q": "What gives its infantry a precision strike beyond line of sight?",
        "options": [
          "Organic Precision Fires-Light systems held at squad and platoon level",
          "The Battlefield Coordination Detachment",
          "A LASSO platoon from an Army brigade",
          "The G/ATOR radar"
        ],
        "answer": 0,
        "why": "OPF-L and OPF-M push organic strike down to squad and platoon because such forces cannot rely on air support or heavy artillery."
      },
      {
        "type": "match",
        "entryId": "joint-org-lm-people",
        "q": "Match each specialty to its part.",
        "pairs": [
          [
            "Army 13F",
            "Forward observer and sensor operator"
          ],
          [
            "Army 131A",
            "Integrates the munitions into targeting in the fires cell"
          ],
          [
            "Marine 0861",
            "Call for fire and terminal control of the munition"
          ],
          [
            "Marine 0842",
            "Radar operator on the acquisition grid"
          ]
        ]
      },
      {
        "type": "predict",
        "entryId": "joint-org-lm-what",
        "q": "Give two reasons ground forces are taking on their own precision strike.",
        "a": "Enemy artillery can displace in under two minutes, with capable electronic warfare and air defence. And the Air Force is cutting Tactical Air Control Party personnel by nearly half, so fewer controllers are available for close air support."
      }
    ]
  },
  {
    "id": "lm-us-1-2",
    "topic": "loitering-munitions",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "The Weapons",
    "objective": "After this lesson you can explain why the Army and the Marine Corps chose different designs.",
    "intro": "The platform figures in this lesson are manufacturer figures and are marked reported. The exercises cover only the design choice.",
    "entryIds": [
      "usa-eq-switchblade",
      "usmc-eq-opf-l-platforms",
      "usa-eq-altius",
      "joint-eq-lm-design-choice",
      "usa-eq-malet"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-lm-design-choice",
        "q": "Which type of design did the Marine Corps choose for OPF-L?",
        "options": [
          "Vertical take-off quadcopters",
          "Tube-launched fixed-wing munitions",
          "Helicopter-launched effects",
          "Mortar rounds with a drop kit"
        ],
        "answer": 0,
        "why": "The Bolt-M and Rogue 1 are both vertical take-off quadcopters."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-lm-design-choice",
        "situation": "A unit fights in jungle and built-up areas. There is little clear ground.",
        "q": "Which design suits it, and why?",
        "options": [
          "A quadcopter, because it needs no clear terrain to launch",
          "A tube-launched design, because it flies further",
          "A helicopter-launched effect, because it carries more",
          "None; loitering munitions cannot be used there"
        ],
        "answer": 0,
        "why": "The Marine choice reflects littoral, jungle and urban fighting, where the clear terrain a tube launch needs may not exist."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-lm-design-choice",
        "q": "What does the Army gain from a tube-launched fixed-wing design?",
        "options": [
          "Aerodynamic efficiency and longer range",
          "Recovery after an aborted mission",
          "Launch from inside buildings",
          "A larger crew"
        ],
        "answer": 0,
        "why": "The Army’s choice favours range for open terrain."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-lm-design-choice",
        "q": "What does “modular” mean for a loitering munition, and why is it useful?",
        "a": "The payload can often be swapped in the field, for example anti-personnel for anti-armour, to suit the target."
      }
    ]
  },
  {
    "id": "lm-us-2-1",
    "topic": "loitering-munitions",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Using Them: Airspace and Human Judgement",
    "objective": "After this lesson you can describe the free-fly zone and state what policy requires of the operator.",
    "intro": "Two problems come with strike drones in small units: crowded low airspace, and control over the use of force.",
    "entryIds": [
      "usa-ttp-lm-custody",
      "usa-ttp-lm-freefly-roz",
      "joint-ttp-lm-autonomy"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-lm-freefly-roz",
        "q": "Match each altitude band in the example to its use.",
        "pairs": [
          [
            "0–500 feet above ground level",
            "Short-range reconnaissance quadcopters"
          ],
          [
            "500–1,200 feet above ground level",
            "Transit and loiter of munitions such as LASSO"
          ],
          [
            "Below 2,000 feet above ground level",
            "Where small drones and loitering munitions crowd the airspace"
          ]
        ]
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-lm-freefly-roz",
        "q": "Where are the standing unmanned aircraft areas published?",
        "options": [
          "In the Unit Airspace Plan",
          "In the Air Tasking Order",
          "In the Attack Guidance Matrix",
          "In the Safety T"
        ],
        "answer": 0,
        "why": "The free-fly framework sets standing areas in the Unit Airspace Plan so launches need no individual clearance."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-lm-autonomy",
        "situation": "An operator identifies a target, sets the parameters and authorises the dive. Jamming then cuts the link. The munition completes the dive on its own.",
        "q": "Is this compliant with policy?",
        "options": [
          "Yes: human judgement was exercised before force was used",
          "No: a human must control the munition until impact",
          "Only if a second operator confirms",
          "Only above 1,200 feet"
        ],
        "answer": 0,
        "why": "Autonomous completion after positive identification and authorisation remains compliant under DoD Directive 3000.09."
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-lm-autonomy",
        "q": "What does DoD policy require of autonomous weapon systems?",
        "options": [
          "That they allow appropriate levels of human judgement over the use of force",
          "That a human is always “in the loop”",
          "That they never use automated target recognition",
          "That they return to base if the link is lost"
        ],
        "answer": 0,
        "why": "Policy avoids the in-the-loop and on-the-loop labels. It also requires an understandable interface and a wave-off capability."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-lm-freefly-roz",
        "q": "Why are static Restricted Operating Zones a poor fit for loitering munitions?",
        "a": "They are too slow. Each launch would need a clearance request, overloading the JAGIC. Standing layered areas let commanders launch at once without endangering manned helicopters."
      }
    ]
  },
  {
    "id": "lm-us-3-1",
    "topic": "loitering-munitions",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Joining the Wider Fight",
    "objective": "After this lesson you can explain how a loitering munition is fitted into the fires network, the joint air plan and digital training.",
    "intro": "A strike drone is one more shooter in a system. This lesson covers the connections above and around it.",
    "entryIds": [
      "joint-eq-lm-network",
      "joint-org-lm-above-division",
      "usa-trn-lm-digital"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-lm-network",
        "q": "What does AFATDS apply to choose between a howitzer, a HIMARS and a loitering munition?",
        "options": [
          "The Attack Guidance Matrix and Target Selection Standards",
          "The Air Tasking Order",
          "The Unit Airspace Plan",
          "The met message"
        ],
        "answer": 0,
        "why": "AFATDS routes the target data and applies the commander’s guidance to pick the weapon."
      },
      {
        "type": "scenario",
        "entryId": "joint-org-lm-above-division",
        "situation": "A long-range loitering munition will cross airspace used by fixed-wing aircraft.",
        "q": "Which organisation gets it into the Air Tasking Order?",
        "options": [
          "The Battlefield Coordination Detachment",
          "The Recon and Strike Company",
          "The battery FDC",
          "The Target Acquisition Platoon"
        ],
        "answer": 0,
        "why": "The BCD, inside the air operations centre, integrates Army surface-to-surface fires into the Air Tasking Order."
      },
      {
        "type": "choice",
        "entryId": "joint-org-lm-above-division",
        "q": "What formed Multi-Domain Command-Europe?",
        "options": [
          "The 56th Artillery Command combined with the 2nd Multi-Domain Task Force",
          "The 1st and 3rd Multi-Domain Task Forces",
          "The 4th Multi-Domain Task Force and a division artillery",
          "Two Battlefield Coordination Detachments"
        ],
        "answer": 0,
        "why": "The 56th Artillery Command is the Theater Fires Command in Europe."
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-lm-digital",
        "situation": "In a weekly digital training run, the target reaches the loitering munition operator, but one grid was read out by voice on the way.",
        "q": "Does the chain count as validated?",
        "options": [
          "No: validation requires no voice transmission and no manual coordinate entry",
          "Yes: the target arrived",
          "Yes, if it arrived within two minutes",
          "Only if the radar was the sensor"
        ],
        "answer": 0,
        "why": "The standard is a fully digital pass from sensor to shooter."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-lm-digital",
        "q": "Why track occupation, acquisition and AFATDS processing times every week?",
        "a": "The data shows where the chain stalls, such as message translation between networks or hardware failures, so it can be fixed before deployment."
      }
    ]
  },
  {
    "id": "lm-us-4-1",
    "topic": "loitering-munitions",
    "level": 4,
    "order": 1,
    "addedIn": "2026.12",
    "title": "What the Field Shows",
    "objective": "After this lesson you can explain why mass and ammunition-style supply matter for strike drones.",
    "intro": "Recent wars point to speed, numbers and supply. The Ukraine entry is reported, not confirmed.",
    "entryIds": [
      "les-lm-ukraine-apps",
      "les-lm-attrition",
      "les-lm-logistics"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "les-lm-attrition",
        "q": "What causes very high drone losses in contested conditions?",
        "options": [
          "GPS spoofing, command-link jamming and kinetic air defence",
          "Poor weather alone",
          "Shortage of trained pilots",
          "Airspace control orders"
        ],
        "answer": 0,
        "why": "These losses show the limits of high-cost systems."
      },
      {
        "type": "scenario",
        "entryId": "les-lm-logistics",
        "situation": "A brigade sustainment team accounts for its loitering munitions as major end items, with full maintenance records, and does not forecast usage.",
        "q": "What should change?",
        "options": [
          "Manage them with ammunition resupply and forecast them like 155mm shells",
          "Hold them at division only",
          "Stop issuing them to companies",
          "Account for them as vehicles"
        ],
        "answer": 0,
        "why": "Attritable munitions belong with Class V resupply, and need running estimates."
      },
      {
        "type": "match",
        "entryId": "les-lm-logistics",
        "q": "Match each supply class to what it covers.",
        "pairs": [
          [
            "Class V",
            "Ammunition"
          ],
          [
            "Class VII",
            "Major end items"
          ],
          [
            "Attritable loitering munitions",
            "To be managed with ammunition"
          ]
        ]
      },
      {
        "type": "choice",
        "entryId": "les-lm-attrition",
        "q": "Which two efforts aim at quantity?",
        "options": [
          "The Replicator initiative and the MALET kit",
          "TITAN and HADES",
          "CPI2 and the Integrated Tactical Network",
          "ASCA and NABK"
        ],
        "answer": 0,
        "why": "Both rely on many cheaper, modular munitions."
      },
      {
        "type": "predict",
        "entryId": "les-lm-attrition",
        "q": "Why prefer many cheap munitions to a few expensive ones?",
        "a": "Loss rates in a peer conflict are very high. A force with large numbers of cheaper, modular munitions can absorb them; a handful of expensive assets cannot."
      }
    ]
  },
  {
    "id": "cf-us-1-1",
    "topic": "counterfire-survivability",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Two Kinds of Counter-Fire",
    "objective": "After this lesson you can explain the two ways of fighting enemy artillery, and why the quick fight is run close to the front rather than from the top.",
    "intro": "Counter-fire is the fight against enemy guns, rockets and mortars. Some of it strikes them before they fire; some strikes them just after. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-cf-two-kinds",
      "usa-org-cf-echelons",
      "usa-org-cf-processing",
      "usa-org-cf-210-fab"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-ttp-cf-two-kinds",
        "q": "Match each situation to the counter-fire that answers it.",
        "pairs": [
          [
            "The enemy is gathering guns and rocket launchers to attack later",
            "Find and strike them deep, before they can fire"
          ],
          [
            "An enemy gun has just fired at friendly troops",
            "Strike it at once, from the radar's fix, before it moves"
          ],
          [
            "Enemy guns sit far beyond the reach of radars and cannon",
            "Aircraft and long-range missiles, directed from the highest level"
          ]
        ],
        "reviewed": "P35",
        "why": "Proactive counter-fire breaks up the enemy's artillery before it strikes; reactive counter-fire punishes it in the minutes after it fires."
      },
      {
        "type": "choice",
        "entryId": "usa-org-cf-echelons",
        "q": "What is counter-fire ultimately for?",
        "options": [
          "Giving friendly ground forces the freedom to move and fight",
          "Destroying as many enemy guns as possible, as an end in itself",
          "Protecting the artillery's own positions",
          "Proving the accuracy of friendly radars"
        ],
        "answer": 0,
        "hint": "Who suffers most when enemy guns are left alone?",
        "why": "Counter-fire is part of combined arms: silencing enemy guns lets friendly troops manoeuvre."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-cf-echelons",
        "situation": "A planner proposes that the highest headquarters, the corps, should run all quick, reactive counter-fire.",
        "q": "Why was this rejected?",
        "options": [
          "Radars cannot cover so deep an area well, location errors grow with distance, and clearing airspace that far back is too slow",
          "The corps has no artillery it could use",
          "Only the division is allowed to use aircraft",
          "Corps headquarters sit too close to the front to survive"
        ],
        "answer": 0,
        "hint": "Think about distance: from the radar to the target, and from the decision to the guns.",
        "why": "The quick fight is won by whoever is close enough to see clearly and decide at once, so the division runs it."
      },
      {
        "type": "choice",
        "entryId": "usa-org-cf-processing",
        "q": "Which section runs the immediate reactive fight at the field artillery battalion?",
        "options": [
          "The Counterfire Operations Section",
          "The Target Processing Section",
          "The Air Defense and Airspace Management cell",
          "The Recon and Strike Company"
        ],
        "answer": 0,
        "why": "It tracks friendly radar status and pairs incoming target data with firing units.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "usa-org-cf-210-fab",
        "q": "Massed enemy guns sit within range of a capital city. Why does the defending artillery keep airspace cleared and target lists ready in advance?",
        "options": [
          "A normal planning cycle would take too long once the enemy opens fire",
          "Firing only at listed targets saves ammunition",
          "Cleared airspace lets friendly aircraft do the job instead"
        ],
        "answer": 0,
        "hint": "How much time is there between the enemy guns firing and the city being hit?",
        "a": "When the threat is close and massed, decisions are made beforehand so the guns can fire the moment the enemy does.",
        "why": "When the threat is close and massed, decisions are made beforehand so the guns can fire the moment the enemy does."
      }
    ]
  },
  {
    "id": "cf-us-2-1",
    "topic": "counterfire-survivability",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "The Reactive Drill",
    "objective": "After this lesson you can put the steps of a quick counter-fire strike in order, and explain why they are approved in advance.",
    "intro": "An enemy gun fires and then moves. The aim is to get rounds back onto it before it has gone, with as few human pauses as possible. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-cf-reactive-drill",
      "usa-ttp-cf-weapon-choice",
      "usa-ttp-cf-allocation"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-cf-reactive-drill",
        "q": "Put the quick counter-fire drill in order.",
        "steps": [
          "A radar spots the enemy round in flight and works out where it came from",
          "The data goes automatically to the headquarters running counter-fire",
          "The system checks whether the origin or impact falls in a planned zone",
          "The headquarters confirms the airspace is clear and no friendly troops are near, then approves",
          "The target is given to a firing unit kept ready for it",
          "The firing unit aims and fires"
        ],
        "why": "Each step is automatic or approved in advance, so the whole drill fits inside the few minutes before the enemy moves."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-cf-reactive-drill",
        "q": "Why is airspace usually cleared before a quick counter-fire mission, not during it?",
        "options": [
          "Clearing it mission by mission would take longer than the enemy gun stays in place",
          "Aircraft are not allowed to fly while counter-fire is under way",
          "Radars cannot track rounds while aircraft are flying",
          "Counter-fire rounds fly too low to affect aircraft"
        ],
        "answer": 0,
        "hint": "Count the minutes the enemy gun stays after it fires.",
        "why": "Any human delay pushes the strike past the window in which the enemy is still there; approving in advance removes that delay."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-cf-weapon-choice",
        "situation": "A radar finds an enemy multiple rocket launcher firing from far behind the enemy lines.",
        "q": "Which weapon suits this target better, and why?",
        "options": [
          "Guided rockets: they have the range and precision, and keep friendly guns out of enemy reach",
          "Short-range cannon: cheaper rounds and a high rate of fire",
          "Mortars: they can fire quickly from close behind the front",
          "Any weapon that happens to be free"
        ],
        "answer": 0,
        "hint": "How far away is the target, and what would have to move forward to reach it?",
        "why": "Cannon suit nearer, lighter targets; against long-range launchers, rockets strike from relative safety."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-cf-allocation",
        "q": "Counter-fire and close support compete for the same guns. Why set aside some guns and ammunition for counter-fire in advance?",
        "options": [
          "Otherwise nothing is free to fire when the radar finds an enemy gun",
          "Close support always matters less than counter-fire",
          "Counter-fire needs special guns that cannot support the infantry",
          "Counter-fire uses a different calibre of ammunition"
        ],
        "answer": 0,
        "hint": "What happens if every gun is busy at the moment the radar reports?",
        "why": "A dedicated share guarantees that a unit and its rounds are ready the moment a target appears."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-cf-reactive-drill",
        "q": "What happens to a counter-fire mission if every step waits for a human decision?",
        "options": [
          "The rounds land after the enemy has moved, on empty ground",
          "The rounds are more accurate because people checked each step",
          "The enemy is pinned in place while the decisions are made"
        ],
        "answer": 0,
        "hint": "How long does an enemy gun stay after firing?",
        "a": "Modern artillery moves almost at once after firing, so a slow chain of decisions delivers rounds to an empty position.",
        "why": "Modern artillery moves almost at once after firing, so a slow chain of decisions delivers rounds to an empty position."
      }
    ]
  },
  {
    "id": "cf-us-2-2",
    "topic": "counterfire-survivability",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Fire, Move, Hide",
    "objective": "After this lesson you can explain how a firing unit stays alive by moving, and what spreading out costs it.",
    "intro": "A gun that fires can be found within minutes. Units survive by hiding, firing briefly and moving on, and by spreading out. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-surv-displace",
      "usa-ttp-surv-dispersion",
      "usa-ttp-surv-tradeoff",
      "usa-ttp-surv-observers"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-surv-displace",
        "q": "Put the survival cycle of a firing gun in order.",
        "steps": [
          "Wait in a hidden position under camouflage",
          "Receive the fire mission",
          "Move to a firing point surveyed in advance",
          "Halt, aim and fire",
          "Pack up the gun",
          "Move to a new hide or firing point"
        ],
        "why": "The gun spends as little time as possible where it can be seen: it fires and is gone before return fire arrives."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-surv-displace",
        "q": "How long does a gun stay at its firing point?",
        "options": [
          "Only for the firing itself, often one to two minutes",
          "Until it has finished several fire missions",
          "Until enemy return fire starts to land",
          "As long as it stays under its camouflage net"
        ],
        "answer": 0,
        "hint": "The enemy can strike back in about three minutes.",
        "why": "Return fire can arrive within about three minutes, so a gun that lingers is treated as a gun destroyed."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-surv-displace",
        "q": "Why is a towed gun more at risk than a self-propelled one?",
        "options": [
          "It takes much longer to pack up and drive away after firing",
          "It has a much shorter range",
          "It cannot fire as accurately",
          "It cannot be camouflaged"
        ],
        "answer": 0,
        "hint": "Think about what has to happen before each one can leave.",
        "why": "A self-propelled gun moves off in seconds; a towed gun must be hitched up first, which can take minutes it may not have."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-surv-tradeoff",
        "situation": "Infantry attacking a position want nonstop suppression. To give it, the battery would have to stay in one place.",
        "q": "What should the battery put first, and why?",
        "options": [
          "Moving to survive, even if a mission is missed: a destroyed battery helps no one for the rest of the campaign",
          "Staying to fire: the assault matters more than the guns",
          "Pulling out of the fight until air defence arrives",
          "Firing nonstop from under camouflage nets"
        ],
        "answer": 0,
        "hint": "Ten minutes of help now, or support for the whole campaign?",
        "why": "A battery that stays to suppress will almost certainly be found and destroyed; surviving keeps it available for every fight to come."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-surv-dispersion",
        "q": "Why spread guns out into single-gun sections?",
        "options": [
          "One strike or one loitering munition then hits only one gun",
          "Single guns can fire faster than a battery",
          "It makes command and resupply easier"
        ],
        "answer": 0,
        "hint": "What does one strike hit if the guns stand together?",
        "a": "Spreading out limits what any one strike can destroy. The price is harder command, security and resupply.",
        "why": "Spreading out limits what any one strike can destroy. The price is harder command, security and resupply."
      }
    ]
  },
  {
    "id": "cf-us-2-3",
    "topic": "counterfire-survivability",
    "level": 2,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Hide and Protect",
    "objective": "After this lesson you can explain how a firing unit hides from modern sensors, and why it still digs in when it stops.",
    "intro": "Drones and radars look for heat, radio signals and shapes, not just what the eye can see. Units hide all of these, and dig in when they must stop. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-surv-concealment",
      "usa-ttp-surv-hardening",
      "usa-ttp-surv-cuas-gunline",
      "usa-org-cf-ada-protection"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-surv-concealment",
        "q": "Why must a modern camouflage net do more than hide a gun from the eye?",
        "options": [
          "Enemy drones and sensors also look with thermal cameras and radar",
          "The net must also stop shell fragments",
          "The net must also block the unit's radio signals",
          "Most searching is done at night, when the eye is useless anyway"
        ],
        "answer": 0,
        "hint": "What else besides ordinary cameras do enemy drones carry?",
        "why": "Hiding from sight is no longer enough; modern nets also break up heat and radar signatures."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-surv-concealment",
        "situation": "A howitzer is hidden in a tree line. Its barrel is hot from firing and a generator is running.",
        "q": "What still gives it away?",
        "options": [
          "Its heat: a hot barrel and running generator show on a drone's thermal camera",
          "Nothing: the trees hide it completely",
          "Its radio, even though it is switched off"
        ],
        "answer": 0,
        "hint": "What would a camera that sees heat pick up?",
        "why": "A recently fired barrel, an engine or a generator glows on a thermal imager, even under trees."
      },
      {
        "type": "match",
        "entryId": "usa-ttp-surv-concealment",
        "q": "Match each measure to what it defeats.",
        "pairs": [
          [
            "A net that hides heat and radar returns",
            "Thermal and radar observation"
          ],
          [
            "Switching off radios and radars when not needed",
            "Being located from radio transmissions"
          ],
          [
            "Decoys and dummy positions",
            "Enemy precision munitions, wasted on false targets"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-surv-hardening",
        "q": "Why is ammunition spread across several small dug-in stores, not one dump?",
        "options": [
          "One strike cannot destroy all of it",
          "Small stores are quicker to restock",
          "It keeps the ammunition cooler",
          "Large stores are not allowed near the guns"
        ],
        "answer": 0,
        "hint": "What happens to a single dump if one round lands on it?",
        "why": "Splitting and protecting the stores means a single hit costs part of the ammunition, not all of it."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-surv-hardening",
        "q": "Why can a firing unit not rely on moving alone to survive?",
        "options": [
          "Fuel, maintenance and crew fatigue force it to stop, and then it needs dug protection",
          "Moving guns cannot fire",
          "Moving gives off more heat, so drones find it more easily"
        ],
        "answer": 0,
        "hint": "What do vehicles and crews need every so often?",
        "a": "Constant movement cannot be kept up. When the unit stops, dug positions are the last protection, so the crew survives even if a vehicle is hit.",
        "why": "Constant movement cannot be kept up. When the unit stops, dug positions are the last protection, so the crew survives even if a vehicle is hit."
      }
    ]
  },
  {
    "id": "cf-us-3-1",
    "topic": "counterfire-survivability",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Choosing Equipment for Counter-Fire",
    "objective": "After this lesson you can explain why range from a gun has limits, and what a munition needs to hit artillery that moves.",
    "intro": "Enemy guns fire and move, often from far away. That shapes which weapons and rounds an army buys. The US Army is the worked example.",
    "entryIds": [
      "usa-eq-erca",
      "usa-eq-cdaem",
      "usa-eq-cf-rockets",
      "usa-ttp-cf-weapon-choice"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-eq-erca",
        "q": "A gun designed to fire 155mm shells to 70–100 km was cancelled. Why?",
        "options": [
          "The pressure needed for that range wore out the barrel after few rounds",
          "It was too heavy to deploy",
          "Its shells could not be guided",
          "Its vehicle was too slow"
        ],
        "answer": 0,
        "hint": "What does very high firing pressure do to the inside of a barrel?",
        "why": "Range from a gun comes from pressure, and pressure wears the barrel; past a point the gun cannot sustain it."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-cf-weapon-choice",
        "q": "Why are older cluster shells being replaced by a new area munition?",
        "options": [
          "Cluster shells leave unexploded bomblets behind",
          "Cluster shells have too short a range",
          "Cluster shells cannot damage vehicles",
          "Cluster shells are too expensive to make"
        ],
        "answer": 0,
        "hint": "What is left lying on the ground after the fight?",
        "why": "The older shells scatter bomblets, some of which do not explode and stay dangerous long after."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-cdaem",
        "situation": "An enemy howitzer fires and moves several hundred metres before the friendly rounds arrive.",
        "q": "Why does a round with seekers and area effects suit this target?",
        "options": [
          "It can find the gun after it has moved",
          "It flies faster, so it arrives before the gun moves",
          "It aims more precisely at the radar's original fix",
          "It jams the enemy's radar on arrival"
        ],
        "answer": 0,
        "hint": "Where is the enemy gun when the round arrives?",
        "why": "A round aimed at the radar's fix lands where the gun was; a seeker can find where it is now."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-erca",
        "q": "With the long-range gun cancelled, what does the Army lean on more for long-range counter-fire?",
        "options": [
          "Rocket launchers firing guided rockets",
          "More aircraft strikes",
          "More short-range guns, placed further forward"
        ],
        "answer": 0,
        "hint": "Which system already reaches the furthest?",
        "a": "Guided rockets already outrange enemy cannon, so they take on more of the long-range counter-fire.",
        "why": "Guided rockets already outrange enemy cannon, so they take on more of the long-range counter-fire."
      }
    ]
  },
  {
    "id": "cf-us-3-2",
    "topic": "counterfire-survivability",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Training for Survival",
    "objective": "After this lesson you can explain how crews and staffs are trained to fight enemy artillery and survive it, and where training falls short.",
    "intro": "Firing accurately and surviving the reply have to be trained together. Trainers at the army's training centres report where units still struggle. The US Army is the worked example.",
    "entryIds": [
      "usa-trn-surv-tables",
      "usa-trn-cf-staff",
      "usa-trn-cf-critiques"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-surv-tables",
        "q": "Match each problem to the training that fixes it.",
        "pairs": [
          [
            "Habits formed on static firing ranges",
            "Make survival moves part of live firing until they are routine"
          ],
          [
            "Digital navigation jammed on a night move",
            "Practise map reading and navigating by hand"
          ],
          [
            "Firing well, but only as single crews",
            "Train whole batteries to mass fire while spread out"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-trn-surv-tables",
        "q": "At which level is the 75-second displacement standard executed under live fire?",
        "options": [
          "Platoon, Tables VII–XII",
          "Individual, Table I",
          "Battery, Tables XIII–XV",
          "It is not trained"
        ],
        "answer": 0,
        "why": "The tables build the habit of moving after firing.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-cf-critiques",
        "situation": "On a night survival move, the digital navigation system is jammed and the section gets lost.",
        "q": "What lesson does this teach?",
        "options": [
          "Crews must still navigate by map when digital systems fail",
          "Night moves should be avoided",
          "Survival moves should be cut back to reduce risk",
          "Only the battery commander needs to navigate"
        ],
        "answer": 0,
        "hint": "What did the section depend on, and what happened when it failed?",
        "why": "Over-reliance on digital navigation leaves units lost when it is jammed; basic map skills are the backup."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-cf-staff",
        "q": "Why do many units struggle with counter-fire at the training centres?",
        "options": [
          "They arrive without deliberate staff training at home",
          "They have too few radars",
          "They are not given enough ammunition",
          "Their observers are poorly trained"
        ],
        "answer": 0,
        "hint": "Is the gap in the equipment, or in how the command post works together?",
        "why": "Clearing fires, managing airspace and radar zones are staff skills; they must be practised before the exercise, not learned during it."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-cf-critiques",
        "q": "Why do some senior officers find large-scale combat hard to adapt to?",
        "options": [
          "They learned in counterinsurgency, with safe bases and control of the air",
          "Their equipment is older than their soldiers'",
          "They have too little experience of digital systems"
        ],
        "answer": 0,
        "hint": "What kind of war did they spend their early careers in?",
        "a": "Officers formed where air cover and secure bases were assured find fast, contested, jammed warfare a different world.",
        "why": "Officers formed where air cover and secure bases were assured find fast, contested, jammed warfare a different world."
      }
    ]
  },
  {
    "id": "cf-us-4-1",
    "topic": "counterfire-survivability",
    "level": 4,
    "order": 1,
    "addedIn": "2026.12",
    "title": "What Recent Wars Changed",
    "objective": "After this lesson you can explain why recent wars shrank the time artillery has to fire and move, and how armies have adapted.",
    "intro": "In Ukraine and Nagorno-Karabakh, cheap drones and fast radars found guns within minutes. Older, slower procedures no longer catch an enemy that moves. The US Army's conclusions are the worked example.",
    "entryIds": [
      "les-cf-three-minute",
      "les-cf-custody",
      "les-cf-mfb-strike"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "les-cf-three-minute",
        "q": "On recent evidence, how quickly must artillery move after firing to survive?",
        "options": [
          "In under two minutes",
          "Within ten minutes",
          "Within half an hour",
          "It need not move if well camouflaged"
        ],
        "answer": 0,
        "hint": "Cheap drones and fast radars watch the gun fire.",
        "why": "Drones, loitering munitions and fast radars have shrunk the window; a gun still there after a couple of minutes is likely to be hit."
      },
      {
        "type": "scenario",
        "entryId": "les-cf-three-minute",
        "situation": "An enemy battery fires a short volley from a point surveyed in advance and moves at once. The friendly headquarters clears the airspace by hand for each mission.",
        "q": "What is the likely result?",
        "options": [
          "The rounds arrive after the enemy has gone",
          "The enemy is destroyed in place",
          "The radar cannot detect such a short volley",
          "The mission is handed to a higher headquarters"
        ],
        "answer": 0,
        "hint": "Compare how long the enemy stays with how long the clearance takes.",
        "why": "A short volley and an instant move beat any procedure that pauses for manual steps."
      },
      {
        "type": "match",
        "entryId": "les-cf-three-minute",
        "q": "Both sides have adapted. Match each adaptation to what it achieves.",
        "pairs": [
          [
            "Cheap decoys",
            "Waste the enemy's precision munitions"
          ],
          [
            "Spreading out as far as possible",
            "One strike hits only one gun"
          ],
          [
            "Keeping radio and radar use low",
            "Harder to locate electronically"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "predict",
        "entryId": "les-cf-three-minute",
        "q": "What did the US conclude about its older procedures?",
        "options": [
          "Without change, slow command post steps would bring heavy artillery losses",
          "Artillery is no longer useful and should give way to drones",
          "Longer-range guns alone would solve the problem"
        ],
        "answer": 0,
        "hint": "Which part of the old drill took the most time?",
        "a": "Speed now decides survival; slow manual clearance and processing must be cut, not just the guns improved.",
        "why": "Speed now decides survival; slow manual clearance and processing must be cut, not just the guns improved."
      },
      {
        "type": "choice",
        "entryId": "les-cf-custody",
        "q": "Reported: some units now hold fire unless a drone or observer can still see the enemy gun. Why?",
        "options": [
          "Firing at an empty position wastes scarce precision rounds and exposes the firing unit for nothing",
          "Rules forbid firing without a drone overhead",
          "The radar's location is always wrong"
        ],
        "answer": 0,
        "hint": "If no one can see the target, what might the rounds hit?",
        "why": "Reported change: the measure moves from rounds fired to targets destroyed, so fire waits until someone can confirm the gun is still there."
      }
    ]
  },
  {
    "id": "can-us-1-1",
    "topic": "cannon-artillery",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Who Controls the Guns",
    "objective": "After this lesson you can explain how guns are assigned to the units they fire for, and why armies move guns up to a higher level.",
    "intro": "A gun is only useful if everyone knows whose calls for fire it answers. Armies settle this with fixed support arrangements, and sometimes move guns to a higher level to mass them. The US Army and Marine Corps are the worked example.",
    "entryIds": [
      "usa-org-cannon-divarty",
      "usmc-org-cannon-fd2030",
      "joint-org-support-relationships",
      "usa-org-jagic-layout"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-org-support-relationships",
        "q": "Match each need to the arrangement that meets it.",
        "pairs": [
          [
            "An infantry battalion needs guns that answer its own calls for fire",
            "Guns assigned to support that one battalion directly"
          ],
          [
            "The division wants to mass fire anywhere across its front",
            "Guns kept under the division's own artillery commander"
          ],
          [
            "One artillery unit needs more firepower for the main effort",
            "Another artillery unit adds its fire to it"
          ]
        ],
        "reviewed": "P35",
        "why": "Support arrangements settle who tasks the guns and who comes first, so scarce fire goes where it matters."
      },
      {
        "type": "choice",
        "entryId": "usa-org-cannon-divarty",
        "q": "Why is the US Army moving its cannon out of brigades and up to the division?",
        "options": [
          "So the division can mass fire where it matters most",
          "Brigades no longer need fire support",
          "Divisions hold more ammunition",
          "Guns are safer further back"
        ],
        "answer": 0,
        "hint": "What can many guns under one commander do that scattered guns cannot?",
        "why": "Centralising gives the greatest ability to mass fires on the main effort."
      },
      {
        "type": "choice",
        "entryId": "usmc-org-cannon-fd2030",
        "q": "Why did the Marine Corps cut most of its cannon batteries?",
        "options": [
          "To pay for long-range precision fires that can strike ships",
          "Its cannon proved inaccurate",
          "The Army took over its artillery",
          "Its guns were too old to repair"
        ],
        "answer": 0,
        "hint": "Think about where the Marines expect to fight: islands and the sea.",
        "why": "The Corps traded heavy ground firepower for long-range precision weapons suited to fighting at sea."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-jagic-layout",
        "situation": "A division cell that clears fires against aircraft movements must pass every request up to the commander for approval.",
        "q": "What does it need to act quickly?",
        "options": [
          "The commander's authority to clear fires, handed down to the cell's chiefs",
          "More radios",
          "A second command post",
          "Guns of its own"
        ],
        "answer": 0,
        "hint": "Who is allowed to say yes?",
        "why": "With authority delegated, the cell can clear fires and airspace without each request climbing through layers of approval."
      },
      {
        "type": "predict",
        "entryId": "usa-org-cannon-divarty",
        "q": "What does a brigade lose, at least for now, when its artillery moves up to the division?",
        "options": [
          "The ability to find and strike targets on its own, without division approval",
          "All fire support, permanently",
          "Its own mortars"
        ],
        "answer": 0,
        "hint": "Who must now agree before the brigade's targets are hit?",
        "a": "The brigade must ask the division for fire. New technology and loitering munitions are meant to fill the gap.",
        "why": "The brigade must ask the division for fire. New technology and loitering munitions are meant to fill the gap."
      },
      {
        "type": "choice",
        "entryId": "usmc-org-cannon-fd2030",
        "q": "Why does the Marine Corps still keep some cannon batteries?",
        "options": [
          "Precision rockets and missiles may be too scarce, costly or hard to supply for use against spread-out infantry",
          "Cannon outrange rockets",
          "Cannon are easier to hide than rocket launchers",
          "Rockets cannot be fired from islands"
        ],
        "answer": 0,
        "hint": "Would you spend an expensive missile on a few infantry in the open?",
        "why": "Cannon shells are cheap and plentiful; precision missiles are kept for targets that justify them."
      }
    ]
  },
  {
    "id": "can-us-2-1",
    "topic": "cannon-artillery",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Light, Medium and Heavy Guns",
    "objective": "After this lesson you can explain why an army keeps light, medium and heavy guns, and what each trades for its weight.",
    "intro": "A gun that goes by helicopter must be light; a gun that keeps up with tanks needs armour. Armies match the gun to the force it serves. The US Army is the worked example.",
    "entryIds": [
      "usa-eq-m119a3",
      "joint-eq-m777a2",
      "usa-eq-m109a7",
      "usa-eq-sphm"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-eq-m109a7",
        "q": "Match each force to the kind of gun that suits it.",
        "pairs": [
          [
            "Light infantry and air assault brigades that move by helicopter",
            "A very light towed gun"
          ],
          [
            "Forces needing a 155mm gun that large helicopters can still lift",
            "A medium towed gun built of light alloys"
          ],
          [
            "Armoured brigades that move with tanks",
            "A heavy tracked gun under armour"
          ]
        ],
        "reviewed": "P35",
        "why": "Each force gets the heaviest gun it can still move the way it fights."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-m119a3",
        "q": "What is the range of the M119A3 with standard high explosive?",
        "options": [
          "14 km",
          "24 km",
          "30 km",
          "40 km"
        ],
        "answer": 0,
        "why": "It reaches 19.5 km with a rocket-assisted projectile.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "joint-eq-m777a2",
        "q": "The medium towed gun weighs half as much as the gun it replaced. How, and why does it matter?",
        "options": [
          "Titanium and aluminium alloys, so helicopters can lift it further and higher in mountains",
          "A shorter barrel, so it is easier to tow",
          "A smaller calibre, so it fires lighter shells",
          "No recoil system, so there are fewer parts"
        ],
        "answer": 0,
        "hint": "Think of what it is made of, and where helicopters struggle.",
        "why": "Light alloys keep the 155mm punch while letting aircraft carry the gun over longer distances and to high altitude."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-m119a3",
        "situation": "A light brigade must strike a target from a remote point and be gone before counter-fire arrives.",
        "q": "Which method suits a light towed gun?",
        "options": [
          "An artillery raid: helicopters lift the gun and ammunition in, it fires, and is lifted out",
          "Dig in for sustained fire",
          "Drive in on a tracked carrier",
          "Fire from its home base"
        ],
        "answer": 0,
        "hint": "How does a light force reach a remote point quickly, and leave quickly?",
        "why": "Low weight lets helicopters move the gun in and out before counter-fire arrives."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-m109a7",
        "q": "Why build the heavy howitzer from the same parts as the armoured brigade's infantry fighting vehicle?",
        "options": [
          "Shared parts cut the supply and repair load",
          "Those are the only parts strong enough",
          "It lets the howitzer carry infantry"
        ],
        "answer": 0,
        "hint": "What do mechanics and supply trucks need less of when vehicles share parts?",
        "a": "Common parts mean fewer kinds of spares to carry and fewer skills to train across the brigade.",
        "why": "Common parts mean fewer kinds of spares to carry and fewer skills to train across the brigade."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-m109a7",
        "q": "Why does the heavy howitzer's tracked ammunition carrier reload it by conveyor, under armour?",
        "options": [
          "The crew stays protected from fragments and counter-battery fire while reloading",
          "It lets the howitzer fire while moving",
          "It removes the need for a loader in the crew"
        ],
        "answer": 0,
        "hint": "What is dangerous about stepping outside to carry shells?",
        "why": "Reloading under armour keeps the crew protected at the moment they are most exposed."
      }
    ]
  },
  {
    "id": "can-us-3-1",
    "topic": "cannon-artillery",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Barrels, Ballistics and Aiming",
    "objective": "After this lesson you can explain how barrel wear affects accuracy, why fire control models the shell's flight, and how a battery points every gun the same way.",
    "intro": "Accuracy depends on three things: knowing how worn the barrel is, modelling the shell's flight, and pointing every gun the same way. The US Army is the worked example.",
    "entryIds": [
      "usa-eq-barrel-records",
      "joint-eq-nabk-model",
      "usa-ttp-reciprocal-lay"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-eq-barrel-records",
        "q": "Match each problem to how it is handled.",
        "pairs": [
          [
            "A worn barrel's rounds leave the muzzle slower",
            "A small radar on the barrel measures each round's speed"
          ],
          [
            "Knowing how much life a barrel has left",
            "Every mission fired is recorded, with its charge"
          ],
          [
            "A practice charge wears the barrel far less than a full charge",
            "Wear is counted in a common unit, as full-charge equivalents"
          ]
        ],
        "reviewed": "P35",
        "why": "Wear is measured, recorded and corrected for, so a worn gun can still shoot accurately."
      },
      {
        "type": "order",
        "entryId": "usa-ttp-reciprocal-lay",
        "q": "Put the steps of aiming a gun in order.",
        "steps": [
          "Set the safety limits: left, right, highest and lowest",
          "Sight the aiming instrument on the gun's sight",
          "Line the two up, so the barrel points along the battery's common direction",
          "Set out a reference point to show if the gun shifts"
        ],
        "why": "Safety limits come first, because a miscalculated gun endangers friendly troops; the reference point comes last, to show if firing has shifted the gun."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-nabk-model",
        "q": "Why does fire control model the shell's flight in detail, rather than use a simple curve?",
        "options": [
          "A simple curve ignores the drag, lift and drift acting on a spinning shell",
          "A simple curve takes too long to compute",
          "Shells fly in a straight line at short range",
          "Simple curves work only for rockets"
        ],
        "answer": 0,
        "hint": "What does the air do to a spinning shell?",
        "why": "Drag, lift and gyroscopic drift change where the shell lands, so they must be modelled through the whole flight."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-barrel-records",
        "situation": "A worn barrel is firing short. The bore has widened and gas pressure behind the shell has fallen.",
        "q": "How is this corrected?",
        "options": [
          "The slower muzzle speed is measured, and its trend applied to later firing data",
          "The crew adds a guessed correction to the elevation",
          "The gun is moved closer to the target",
          "Nothing can be done until the barrel is changed"
        ],
        "answer": 0,
        "hint": "What can be measured on every round fired?",
        "why": "Measured muzzle velocity feeds the fire control, which adjusts the firing data to the worn barrel."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-barrel-records",
        "q": "Why does the section chief record the charge and details of every mission fired?",
        "options": [
          "The records show how much life the barrel has left",
          "They are needed for the crew's pay",
          "They let the enemy's fire be predicted"
        ],
        "answer": 0,
        "hint": "Each charge wears the barrel by a known amount.",
        "a": "The mission record also serves supply and safety checks, but above all it is the data for working out remaining barrel life.",
        "why": "The mission record also serves supply and safety checks, but above all it is the data for working out remaining barrel life."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-nabk-model",
        "q": "Why do allied armies share the same flight-modelling software?",
        "options": [
          "Their fire control systems then compute the same trajectory",
          "It is cheaper than writing their own",
          "It hides their firing data from the enemy"
        ],
        "answer": 0,
        "hint": "What must be true if two allies fire at the same target?",
        "why": "A shared model means allied units get the same answer for the same target, so their fire can be combined safely."
      }
    ]
  },
  {
    "id": "can-us-3-2",
    "topic": "cannon-artillery",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "People and Readiness",
    "objective": "After this lesson you can explain what makes artillery specialists effective, and how readiness is now measured.",
    "intro": "Guns need skilled people, and commanders need proof that the whole chain from sensor to gun works. The US Army is the worked example.",
    "entryIds": [
      "usa-trn-cannon-specialties",
      "usa-trn-cannon-experts",
      "usa-trn-killchain-metrics",
      "les-cannon-drones-gps"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-cannon-specialties",
        "q": "Match each Army specialty to its job.",
        "pairs": [
          [
            "13B",
            "Cannon Crewmember"
          ],
          [
            "13F",
            "Fire Support Specialist"
          ],
          [
            "13J",
            "Fire Control Specialist"
          ],
          [
            "13R",
            "Radar Operator"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-trn-cannon-experts",
        "q": "Who is the battalion commander’s expert on weapon systems, gunnery procedures and ammunition?",
        "options": [
          "The Master Gunner",
          "The Fire Support Officer",
          "The radar operator",
          "The driver"
        ],
        "answer": 0,
        "why": "The qualification carries Additional Skill Identifier A7.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-cannon-experts",
        "situation": "A targeting specialist knows artillery procedure in depth but cannot work with the intelligence or manoeuvre staff.",
        "q": "What do senior leaders recommend?",
        "options": [
          "Postings outside the artillery to broaden them",
          "More time in the radar section",
          "Taking specialists out of targeting",
          "A longer basic course"
        ],
        "answer": 0,
        "hint": "How do you learn how other branches think?",
        "why": "Targeting needs people who understand intelligence, manoeuvre and airspace, not just artillery procedure."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-killchain-metrics",
        "q": "What does continuous readiness measurement track?",
        "options": [
          "How fast the unit occupies positions, finds targets and processes missions, on each communication path",
          "Only the date of the annual test",
          "The cost of ammunition fired",
          "Vehicle mileage"
        ],
        "answer": 0,
        "hint": "Think of the time a mission takes, from sensor to gun.",
        "why": "Readiness is moving from a yearly pass mark to timed evidence of how the whole chain performs."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-killchain-metrics",
        "q": "Why time more than one communication path?",
        "options": [
          "To prove a backup works if one path fails, and how fast it is",
          "To find the cheapest path",
          "Because each path serves a different gun"
        ],
        "answer": 0,
        "hint": "What happens in combat when the main link is jammed?",
        "a": "Timing every path before combat shows the network is resilient, not just fast on a good day.",
        "why": "Timing every path before combat shows the network is resilient, not just fast on a good day."
      }
    ]
  },
  {
    "id": "rkt-us-1-1",
    "topic": "rocket-missile-artillery",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Launchers and Crews",
    "objective": "After this lesson you can explain why rocket launchers have small crews that never leave the cab, and why rocket units are held at a high level.",
    "intro": "A rocket launcher fires a heavy, long-range punch, and the enemy will hunt it as soon as it fires. Its design and organisation follow from that. The US Army is the worked example.",
    "entryIds": [
      "usa-org-rkt-crew-platoon",
      "usa-org-rkt-battalion",
      "joint-eq-m142",
      "usa-eq-m270a2"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-org-rkt-crew-platoon",
        "q": "Match each problem to how the launcher and its platoon are designed to solve it.",
        "pairs": [
          [
            "A long halt exposes the launcher to counter-battery fire",
            "Nobody dismounts: the crew aims and fires from the armoured cab"
          ],
          [
            "Reloading without bringing extra vehicles",
            "The launcher's own crane changes the pods"
          ],
          [
            "Passing targets to launchers without each one transmitting",
            "The platoon headquarters runs the data link"
          ]
        ],
        "reviewed": "P35",
        "why": "Every design choice shortens the halt or shrinks the signature, because a launcher that lingers is found."
      },
      {
        "type": "choice",
        "entryId": "usa-org-rkt-battalion",
        "q": "How many launchers does a standard rocket battalion have?",
        "options": [
          "18",
          "6",
          "12",
          "24"
        ],
        "answer": 0,
        "why": "Three firing batteries of six launchers each.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usa-eq-m270a2",
        "q": "Match each launcher to its description.",
        "pairs": [
          [
            "M142 HIMARS",
            "Wheeled, one pod, carried by C-130"
          ],
          [
            "M270A2 MLRS",
            "Tracked, two pods, carried by C-17"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-m142",
        "situation": "A force must fly rocket launchers to a short, rough airfield in medium transport aircraft.",
        "q": "Which launcher fits, and what is given up?",
        "options": [
          "The wheeled launcher: it carries one pod, half the load of the tracked one",
          "The tracked launcher: it gives up armour",
          "The wheeled launcher: it gives up its armoured cab",
          "The tracked launcher: it gives up range"
        ],
        "answer": 0,
        "hint": "Which one is light enough to fly, and what made it lighter?",
        "why": "The wheeled launcher trades half the firepower for airlift, easier upkeep and faster road moves."
      },
      {
        "type": "predict",
        "entryId": "usa-org-rkt-battalion",
        "q": "Why are rocket units held above the brigade?",
        "options": [
          "Their long range and heavy supply needs make them strike assets for the higher commander to mass",
          "Brigades already have enough rockets",
          "Rockets are too inaccurate for close support"
        ],
        "answer": 0,
        "hint": "Who can move multi-tonne rocket pods, and who sees the whole area?",
        "a": "Brigades cannot carry the pods, and holding the launchers centrally lets the corps mass precision fire anywhere.",
        "why": "Brigades cannot carry the pods, and holding the launchers centrally lets the corps mass precision fire anywhere."
      }
    ]
  },
  {
    "id": "rkt-us-1-2",
    "topic": "rocket-missile-artillery",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Hide, Fire, Reload",
    "objective": "After this lesson you can explain the cycle a launcher follows to survive, and why it can fire from unsurveyed ground.",
    "intro": "A launcher waits hidden, drives out to fire, leaves at once and reloads somewhere else. On-board computers make that speed possible. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-rkt-cycle",
      "joint-ttp-rkt-mission",
      "joint-ttp-rkt-reload",
      "joint-eq-lcrrpr"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "joint-ttp-rkt-cycle",
        "q": "Put the launcher's cycle in order, starting from hiding.",
        "steps": [
          "Wait in the hide area",
          "Drive to the firing point on a fire mission",
          "Fire and leave at once",
          "Change pods at the reload point"
        ],
        "why": "The launcher is only exposed for the short time it is firing; everything else happens somewhere else."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-rkt-reload",
        "situation": "You plan a rocket platoon's cycle. After firing, each launcher drives to a reload point where a resupply truck waits.",
        "q": "Why does the launcher reload itself with its own crane, rather than wait for a crane vehicle?",
        "options": [
          "Fewer vehicles gather at the reload point, so it is smaller and faster",
          "Crane vehicles cannot lift rocket pods",
          "The crew is not allowed to leave the cab",
          "It lets the launcher fire while reloading"
        ],
        "answer": 0,
        "hint": "What does a crowd of vehicles in one spot look like to a drone?",
        "why": "A self-loading launcher keeps the reload point small and the tempo high."
      },
      {
        "type": "match",
        "entryId": "joint-ttp-rkt-mission",
        "q": "Match each need to the way the launcher is controlled.",
        "pairs": [
          [
            "The commander wants to approve the exact moment of launch",
            "The crew waits for a final order to fire"
          ],
          [
            "Rockets from several launchers must land at the same second",
            "The computer times each launch"
          ],
          [
            "A target may appear at any moment",
            "Pods raised and aimed in advance, awaiting confirmation"
          ]
        ],
        "reviewed": "P35",
        "why": "The same launcher can be held back, synchronised or kept poised, depending on what the commander needs."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-rkt-mission",
        "situation": "A launcher pulls onto rough, unsurveyed ground and receives a digital fire mission.",
        "q": "What lets it fire at once?",
        "options": [
          "Its own computer works out the firing solution, correcting for the vehicle's tilt",
          "A survey team arrives first",
          "The crew dismounts to set out aiming posts",
          "The battalion reads out the firing data by voice"
        ],
        "answer": 0,
        "hint": "Where is the firing solution worked out?",
        "why": "Computing at the launcher removes the need for a level, surveyed position."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-rkt-cycle",
        "q": "Why does the crew never dismount at the firing point?",
        "options": [
          "On-board navigation and aiming replace survey, so it fires and leaves before enemy radar locates it",
          "The cab is the only place safe from small arms",
          "Crews are not trained to work outside"
        ],
        "answer": 0,
        "hint": "What would dismounting add to the time at the firing point?",
        "a": "Paying for on-board navigation saves minutes on every mission, and minutes decide survival.",
        "why": "Paying for on-board navigation saves minutes on every mission, and minutes decide survival."
      }
    ]
  },
  {
    "id": "rkt-us-2-1",
    "topic": "rocket-missile-artillery",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Rockets, Missiles and What They Are For",
    "objective": "After this lesson you can explain which targets justify guided rockets and missiles, and why their coordinates must be exact.",
    "intro": "Guided rockets and missiles reach far and hit precisely, but they are costly and few. Armies decide carefully what they are used on. The US Army is the worked example.",
    "entryIds": [
      "joint-eq-rkt-munitions",
      "joint-ttp-rkt-tle",
      "joint-ttp-rkt-roles",
      "les-rkt-erca-boundary"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-eq-rkt-munitions",
        "q": "Match each munition to its maximum range.",
        "pairs": [
          [
            "GMLRS",
            "92 km"
          ],
          [
            "Extended-Range GMLRS",
            "150 km"
          ],
          [
            "ATACMS",
            "300 km"
          ],
          [
            "PrSM Increment 1",
            "Beyond 400 km"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "joint-eq-rkt-munitions",
        "q": "A newer long-range missile is slimmer than the one it replaces. Why does that matter?",
        "options": [
          "Two fit in a pod instead of one, doubling a launcher's deep-strike load",
          "It flies faster",
          "It is harder to jam",
          "It needs no guidance"
        ],
        "answer": 0,
        "hint": "Think about space in the pod.",
        "why": "A slimmer missile packs two to a pod, so each launcher carries twice the deep-strike load."
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-rkt-roles",
        "q": "Why are guided rockets not used against an ordinary trench line?",
        "options": [
          "Cannon can do that job far more cheaply; rockets are kept for deep, high-value targets",
          "Rockets cannot hit trenches",
          "Rockets may not be fired near friendly troops",
          "Trenches are beyond rocket range"
        ],
        "answer": 0,
        "hint": "Compare the cost of one guided rocket with a few cannon shells.",
        "why": "Analysis: rockets are the only ground weapon that can shape the deep fight, so they are saved for targets that matter to the whole plan."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-rkt-tle",
        "situation": "A sensor reports an enemy command post, but its position is uncertain by a large margin.",
        "q": "What does doctrine say about firing a guided rocket?",
        "options": [
          "Hold it until the target's position is refined to within a few metres",
          "Fire at once; the rocket will find the target",
          "Fire two rockets to make up for the error",
          "Switch to a longer-range missile"
        ],
        "answer": 0,
        "hint": "A guided rocket goes exactly where it is told.",
        "why": "A guided rocket flies accurately to poor coordinates as readily as to good ones, and then hits empty ground."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-rkt-tle",
        "q": "Why refine a target's position before sending it to a launcher?",
        "options": [
          "Guided rockets are costly and few, and fly exactly to the coordinates given",
          "Launchers cannot accept rough coordinates",
          "It makes the rocket fly faster"
        ],
        "answer": 0,
        "hint": "What happens to a precise weapon given an imprecise position?",
        "a": "Refining the coordinates to within a few metres makes sure a scarce rocket is not wasted.",
        "why": "Refining the coordinates to within a few metres makes sure a scarce rocket is not wasted."
      }
    ]
  },
  {
    "id": "rkt-us-2-2",
    "topic": "rocket-missile-artillery",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Airspace, Airlift and Jamming",
    "objective": "After this lesson you can explain why rocket fire needs cleared airspace, how airlift extends its reach, and how guided rockets cope with jamming.",
    "intro": "Rockets climb very high, launchers can be flown in, and the enemy will jam GPS. Each of these shapes how rocket fire is used. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-rkt-airspace",
      "joint-ttp-hirain",
      "joint-ttp-rkt-jamming",
      "les-rkt-ukraine"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "joint-ttp-hirain",
        "q": "Put the steps of an air-landed rocket raid in order.",
        "steps": [
          "Fly the loaded launcher to a forward airfield",
          "Roll off the ramp",
          "Fire within minutes of landing",
          "Reverse back onto the aircraft and fly out"
        ],
        "why": "The launcher is on the ground only for minutes, so the enemy has no time to react."
      },
      {
        "type": "match",
        "entryId": "joint-ttp-rkt-airspace",
        "q": "Match each airspace measure to what it protects.",
        "pairs": [
          [
            "A zone around the firing point",
            "The climbing rockets"
          ],
          [
            "A zone around the target area",
            "The descending rockets"
          ],
          [
            "Altitudes set above the top of the flight",
            "The highest point of the rockets' path"
          ]
        ],
        "reviewed": "P35",
        "why": "Rockets cross a great height of sky, so aircraft are routed around each part of their path."
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-rkt-jamming",
        "q": "When GPS is jammed, what keeps a guided rocket on course, and what is the catch?",
        "options": [
          "Its own motion sensors, but their error grows with flight time",
          "A radio link to the launcher, which can also be jammed",
          "A laser spot, which needs an observer near the target",
          "Nothing; it self-destructs"
        ],
        "answer": 0,
        "hint": "What can a rocket measure about its own movement without any outside signal?",
        "why": "Inertial sensors cannot be jammed, but small errors add up over a long flight."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-rkt-airspace",
        "situation": "An urgent rocket mission is ready, but friendly helicopters are working near the target.",
        "q": "What must happen before the launcher fires?",
        "options": [
          "The airspace is deconflicted and the protective zones and altitudes are set",
          "The launcher fires and warns the aircraft afterwards",
          "The helicopters climb above the rockets' path",
          "The mission is passed to another launcher"
        ],
        "answer": 0,
        "hint": "What could a rocket climbing tens of thousands of feet hit?",
        "why": "Without clearance a rocket could strike friendly aircraft; the cost is time, unless the airspace system is automated."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-rkt-jamming",
        "q": "Why are both the launcher and the rocket being fitted with anti-jam GPS?",
        "options": [
          "Both depend on GPS: the launcher to fix its own position, the rocket to guide",
          "Only the rocket uses GPS; the launcher's antenna is for radios",
          "It lets them fire without clearing airspace"
        ],
        "answer": 0,
        "hint": "What would the launcher not know if its GPS were jammed?",
        "a": "Hardening both ends keeps precision strikes possible under electronic warfare.",
        "why": "Hardening both ends keeps precision strikes possible under electronic warfare."
      }
    ]
  },
  {
    "id": "rkt-us-3-1",
    "topic": "rocket-missile-artillery",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Missiles Against Ships",
    "objective": "After this lesson you can explain why a land force would field anti-ship missiles on islands, and what an uncrewed launcher gains and costs.",
    "intro": "In an island war, the threat may be enemy warships, not enemy guns. Ground launchers hidden on islands can hold a fleet at risk. The US Marine Corps is the worked example.",
    "entryIds": [
      "usmc-org-nmesis-units",
      "usmc-eq-nmesis",
      "les-rkt-sea-denial"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usmc-org-nmesis-units",
        "q": "How many medium-range missile batteries does the Marine Corps plan to field by 2030?",
        "options": [
          "14",
          "3",
          "7",
          "21"
        ],
        "answer": 0,
        "why": "Three go to the Marine Littoral Regiments. The rest form a rotation base.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usmc-eq-nmesis",
        "q": "Match each design choice to what it gives.",
        "pairs": [
          [
            "No crew on board the launcher",
            "Marines are out of immediate danger at the launch site"
          ],
          [
            "No crew support equipment",
            "A smaller footprint, harder to find on an island"
          ],
          [
            "Small enough for a medium transport aircraft",
            "It can be moved between islands quickly"
          ]
        ],
        "reviewed": "P35",
        "why": "An uncrewed, compact launcher is safer for its people and harder to find."
      },
      {
        "type": "choice",
        "entryId": "usmc-eq-nmesis",
        "q": "What is the price of having no crew on the launcher?",
        "options": [
          "It depends on remote control links that must resist jamming",
          "It cannot carry missiles",
          "It can fire only at fixed targets",
          "It cannot be moved by air"
        ],
        "answer": 0,
        "hint": "If nobody is on board, how is it controlled?",
        "why": "Without a crew, the launcher is only as good as the links that control it."
      },
      {
        "type": "scenario",
        "entryId": "usmc-eq-nmesis",
        "situation": "A launcher on an island must engage a moving ship beyond the horizon.",
        "q": "What does the launcher need that it cannot supply itself?",
        "options": [
          "A track of the ship from outside naval or air sensors",
          "A larger crew",
          "A second launcher beside it",
          "A surveyed firing point"
        ],
        "answer": 0,
        "hint": "Can the launcher see a ship beyond the horizon?",
        "why": "Hitting a moving ship far away needs someone else's sensor to find and track it."
      },
      {
        "type": "predict",
        "entryId": "usmc-org-nmesis-units",
        "q": "Why did the Marine Corps give up most of its towed cannon for these units?",
        "options": [
          "Short-range cannon are of little use against warships; launchers on islands can threaten a fleet",
          "Cannon were too expensive to maintain",
          "The Army took over all land fire support"
        ],
        "answer": 0,
        "hint": "What is the main threat in a war fought across islands?",
        "a": "The Corps traded guns for weapons that can strike ships, freeing people, lift and money.",
        "why": "The Corps traded guns for weapons that can strike ships, freeing people, lift and money."
      }
    ]
  },
  {
    "id": "rkt-us-3-2",
    "topic": "rocket-missile-artillery",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Crews, Standards and Production",
    "objective": "After this lesson you can explain how automation shapes rocket crew training, why readiness standards are fixed, and why rocket production matters.",
    "intro": "Automated launchers need fewer specialist skills, but the same standards for everyone, and a war can use rockets faster than factories make them. The US Army is the worked example.",
    "entryIds": [
      "usa-trn-13m",
      "usa-trn-rkt-tables",
      "usa-org-rkt-reserve",
      "usa-eq-aml-production"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-rkt-tables",
        "q": "Match each group of tables to the level it covers.",
        "pairs": [
          [
            "Tables I to VI",
            "Individual, team and platoon"
          ],
          [
            "Tables VII to XII",
            "Battery"
          ],
          [
            "Tables XIII to XV",
            "Battalion"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-trn-13m",
        "q": "Why is a rocket crew's course short compared with other technical artillery jobs?",
        "options": [
          "The launcher's computer does the ballistics; the crew must drive, reload and enter data",
          "Crews learn the rest at their units",
          "The course leaves out reloading",
          "Crews come from other trained artillery jobs"
        ],
        "answer": 0,
        "hint": "Who, or what, does the firing calculations?",
        "why": "Training time is deliberately cut by relying on software at the launcher."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-aml-production",
        "q": "Why is guided rocket production being raised sharply?",
        "options": [
          "Ukraine used guided rockets far faster than peacetime stock plans assumed",
          "Old rockets are being scrapped for safety",
          "Allies stopped making their own",
          "Each rocket now costs less"
        ],
        "answer": 0,
        "hint": "Think about what a real war revealed about stocks.",
        "why": "War consumes precision munitions at a rate peacetime planning did not expect, so industry must scale up."
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-rkt-tables",
        "situation": "Two battalions report that their crews are ready, each on its own commander's judgement.",
        "q": "What do standard certification tables give the higher commander?",
        "options": [
          "The same time and accuracy standards for every crew",
          "A ranking by length of service",
          "A count of rockets fired in training",
          "A waiver from live firing"
        ],
        "answer": 0,
        "hint": "How can two commanders' 'ready' be compared?",
        "why": "Fixed standards replace personal judgement, so readiness means the same thing in every unit."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-aml-production",
        "q": "What two problems does an uncrewed launcher address?",
        "options": [
          "It avoids risking crews deep in contested areas, and adds rockets without adding people",
          "It is cheaper than a truck, and needs no fuel",
          "It needs no communications, and cannot be jammed"
        ],
        "answer": 0,
        "hint": "Think about people: their safety and their numbers.",
        "a": "Robotic launchers keep crews out of danger and grow firepower without growing headcount.",
        "why": "Robotic launchers keep crews out of danger and grow firepower without growing headcount."
      }
    ]
  },
  {
    "id": "amm-us-1-1",
    "topic": "ammunition-effects",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Who Chooses the Round",
    "objective": "After this lesson you can explain who picks the shell and fuse for a target, and why many choices are made before the fight.",
    "intro": "Ammunition is heavy, limited, and some of it is dangerous long after it lands. Armies decide carefully who chooses which round, and settle much of it in advance. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-amm-selection",
      "joint-ttp-amm-agm",
      "joint-ttp-amm-approval",
      "joint-ttp-amm-roe"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-ttp-amm-selection",
        "q": "The observer asks for a shell and fuse, but the fire direction centre decides. Why?",
        "options": [
          "It sees total stocks and the other missions, not just this one target",
          "The observer is not trained in ammunition",
          "The fire direction centre is closer to the target",
          "It saves radio time"
        ],
        "answer": 0,
        "hint": "What can the fire direction centre see that the observer cannot?",
        "why": "The observer sees the target; the fire direction centre sees the whole picture of stocks and demands, so scarce rounds go to the right targets."
      },
      {
        "type": "match",
        "entryId": "joint-ttp-amm-agm",
        "q": "Match each problem to the advance planning that prevents it.",
        "pairs": [
          [
            "Scarce guided rounds spent on a single infantry squad",
            "Decide in advance which targets get which rounds"
          ],
          [
            "Fire wasted on old or inaccurate target reports",
            "Set standards for how accurate and recent a report must be"
          ],
          [
            "Effort spent on targets that matter little",
            "List the targets whose loss most helps the mission"
          ]
        ],
        "reviewed": "P35",
        "why": "Planning ahead keeps scarce ammunition for the targets that matter, and speeds decisions in combat."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-amm-approval",
        "situation": "A battery is asked to lay a minefield that will last a long time.",
        "q": "Who is likely to approve it, and why?",
        "options": [
          "A very senior commander: long-lasting mines can trap friendly forces and endanger civilians",
          "The battery commander: it is a routine mission",
          "The observer: they can see the ground",
          "The fire direction officer: it is a technical choice"
        ],
        "answer": 0,
        "hint": "How long will the mines stay, and who else could they hurt?",
        "why": "The longer and wider the risk, the higher the approval: law, fratricide and stocks are all at stake."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-amm-roe",
        "situation": "A requested volley of high explosive would exceed the limit on civilian harm near a hospital.",
        "q": "What does the staff do?",
        "options": [
          "Pick a guided round with less collateral effect, or use delay fuses to bury the blast",
          "Fire the volley and report afterwards",
          "Double the volley to finish quickly",
          "Cancel all fire in the area for the day"
        ],
        "answer": 0,
        "hint": "Can the same target be hit in a less destructive way?",
        "why": "Civilian harm can undo the aims of the war, so the staff changes the munition rather than accept the damage."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-amm-agm",
        "q": "Why decide how munitions will be used before the fight?",
        "options": [
          "Ammunition is heavy and scarce; deciding early saves the best rounds and speeds decisions",
          "Commanders are not available during the fight",
          "Rounds cannot be changed once loaded"
        ],
        "answer": 0,
        "hint": "What happens if each unit decides for itself in the heat of combat?",
        "a": "Advance rules stop scarce rounds being spent on low-priority targets and shorten decision time.",
        "why": "Advance rules stop scarce rounds being spent on low-priority targets and shorten decision time."
      }
    ]
  },
  {
    "id": "amm-us-1-2",
    "topic": "ammunition-effects",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Fuses and Effects",
    "objective": "After this lesson you can match a fuse to a target, explain why the level of effect matters, and why each gun gets its own firing data.",
    "intro": "The same shell can burst above, on, or inside a target, depending on its fuse. How the rounds are spread matters as much as where they land. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-amm-effects",
      "usa-ttp-amm-matching",
      "usa-ttp-amm-fuzes",
      "usa-ttp-amm-sheaf"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-amm-matching",
        "q": "Match each target to the fuse that works best with high explosive.",
        "pairs": [
          [
            "Troops in the open",
            "A proximity fuse, bursting above them"
          ],
          [
            "Troops dug in under overhead cover",
            "A delay fuse, to get through the cover first"
          ],
          [
            "A building, where damage around it must be limited",
            "A guided round with a delay fuse"
          ]
        ],
        "reviewed": "P35",
        "why": "The target's posture decides the fuse: fragments from above for troops in the open, penetration first for cover and walls."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-amm-fuzes",
        "q": "Why use one fuse that can be set to impact, delay, time or proximity?",
        "options": [
          "One fuse replaces several single-purpose fuses",
          "It is the only fuse that works in rain",
          "It makes shells fly further",
          "It turns the shell into a guided round"
        ],
        "answer": 0,
        "hint": "Think about what the gun line has to carry and manage.",
        "why": "One multi-option fuse replaces several single-purpose ones."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-amm-effects",
        "q": "Why does the commander say whether to suppress, neutralise or destroy a target?",
        "options": [
          "The level of effect decides how much ammunition the mission needs",
          "It decides which gun fires",
          "It decides the time of attack",
          "It tells the observer where to stand"
        ],
        "answer": 0,
        "hint": "Does stopping the enemy firing for a while need as many rounds as wrecking them?",
        "why": "The level of effect drives the volume and type of fire."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-amm-sheaf",
        "situation": "An enemy convoy is strung out along a road.",
        "q": "How should the rounds be spread?",
        "options": [
          "Evenly along the line of the road",
          "All on one point",
          "Every gun aimed at the same grid",
          "Every gun firing the same data"
        ],
        "answer": 0,
        "hint": "What shape is the target?",
        "why": "Each gun gets its own data so the pattern of bursts matches the shape of the target."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-amm-sheaf",
        "q": "What happens if every gun in a battery fires the same data?",
        "options": [
          "The rounds land in the shape of the gun line, which rarely matches the target and leaves gaps",
          "Every round lands on the same point",
          "The rounds scatter at random"
        ],
        "answer": 0,
        "hint": "Guns stand hundreds of metres apart.",
        "a": "Individual data shapes the lethal footprint to the enemy and closes the gaps.",
        "why": "Individual data shapes the lethal footprint to the enemy and closes the gaps."
      }
    ]
  },
  {
    "id": "amm-us-2-1",
    "topic": "ammunition-effects",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Screens and Mines",
    "objective": "After this lesson you can explain what artillery-delivered mines let a commander do, and how the risk to friendly forces is controlled.",
    "intro": "Some artillery rounds do not destroy: they hide, light, or block. Shells that scatter mines can close a route in minutes. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-amm-surprise",
      "joint-ttp-amm-precision-area",
      "usa-ttp-amm-smoke-illum",
      "usa-ttp-amm-scatmine"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-ttp-amm-smoke-illum",
        "q": "Match each round to its use.",
        "pairs": [
          [
            "M485 / M1066",
            "Illumination, visible and infrared"
          ],
          [
            "M825 / M825A1",
            "White phosphorus smoke"
          ]
        ],
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usa-ttp-amm-scatmine",
        "q": "Match each mine round to its target.",
        "pairs": [
          [
            "RAAMS",
            "Armour"
          ],
          [
            "ADAM",
            "Personnel"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-amm-scatmine",
        "q": "What makes artillery-laid mines safe for friendly forces to cross later?",
        "options": [
          "Each mine destroys itself after a set time, from hours to days",
          "Engineers always clear them",
          "They arm only at night",
          "They stay inert until a radio signal"
        ],
        "answer": 0,
        "hint": "What answers the old problem of minefields left behind for years?",
        "why": "Self-destruct times mean the ground can be used again, unlike permanent, unmapped minefields."
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-amm-scatmine",
        "situation": "A minefield is fired across a route the enemy is expected to use.",
        "q": "What must happen next?",
        "options": [
          "Report it, mark it on digital maps and deconflict it with friendly forces",
          "Nothing until the mines self-destruct",
          "Tell only the firing battery",
          "Fire illumination over it"
        ],
        "answer": 0,
        "hint": "Who else might drive into it?",
        "why": "An unreported minefield can trap friendly troops, so every one is reported and mapped."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-amm-scatmine",
        "q": "What can a commander do with artillery-laid mines?",
        "options": [
          "Block a route, protect a flank, or hold the enemy in place for artillery to destroy",
          "Destroy bunkers",
          "Light up the battlefield"
        ],
        "answer": 0,
        "hint": "Think of mines as an obstacle that can be placed from far away.",
        "a": "Mines fired at range create an obstacle quickly, where and when the commander needs it.",
        "why": "Mines fired at range create an obstacle quickly, where and when the commander needs it."
      }
    ]
  },
  {
    "id": "amm-us-2-2",
    "topic": "ammunition-effects",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Near Friends and Civilians",
    "objective": "After this lesson you can explain how armies decide when fire may land close to friendly troops, and why estimating civilian harm is a certified skill.",
    "intro": "Sometimes artillery must land close to friendly troops, or near civilians. Armies use published distances, a clear approval rule, and trained analysts. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-amm-reds",
      "joint-ttp-amm-cde",
      "joint-trn-amm-cde-cert"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-ttp-amm-reds",
        "q": "Why are the safe distances used in combat closer than peacetime training limits?",
        "options": [
          "In combat, fire may have to land close to friendly troops to stop them being overrun",
          "Combat shells are smaller",
          "Combat troops wear more armour",
          "Training ranges are always smaller"
        ],
        "answer": 0,
        "hint": "What is the risk of NOT firing close in combat?",
        "why": "Training keeps wide buffers so accidents cannot happen; in combat the risk of fratricide is weighed against being overrun."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-amm-reds",
        "situation": "An observer needs 155mm fire closer to friendly troops than the safe distance, to stop an enemy assault.",
        "q": "What is required before the fire direction centre fires?",
        "options": [
          "The friendly ground commander accepts the risk and approves it",
          "Nothing; the observer decides alone",
          "Approval from the highest headquarters",
          "A trial round first"
        ],
        "answer": 0,
        "hint": "Whose soldiers are at risk?",
        "why": "The commander whose troops bear the risk must accept it before the guns fire."
      },
      {
        "type": "choice",
        "entryId": "joint-trn-amm-cde-cert",
        "q": "Who may perform collateral damage estimation?",
        "options": [
          "Analysts certified by the Joint Targeting School or an accredited team",
          "Any FDC officer",
          "Any forward observer",
          "Legal advisers only"
        ],
        "answer": 0,
        "why": "The Joint Staff keeps a roster of certified analysts.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-amm-cde",
        "q": "Which document governs collateral damage estimation?",
        "options": [
          "CJCSI 3160.01",
          "DA PAM 350-38",
          "ATP 3-09.30",
          "FM 3-09.22"
        ],
        "answer": 0,
        "why": "It sets a five-step method.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "joint-trn-amm-cde-cert",
        "q": "Why must the people who estimate civilian harm be certified?",
        "options": [
          "A wrong estimate carries severe strategic risk, and certification makes everyone use the same method",
          "It is cheaper than training everyone",
          "Only lawyers may make estimates"
        ],
        "answer": 0,
        "hint": "What happens if two services estimate the same harm differently?",
        "a": "Certification gives one trusted method across every service and theatre.",
        "why": "Certification gives one trusted method across every service and theatre."
      }
    ]
  },
  {
    "id": "amm-us-3-1",
    "topic": "ammunition-effects",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Shells and Charges",
    "objective": "After this lesson you can explain why shells use insensitive explosive, how modular charges improved on bags, and how a sensor-fused round finds armour.",
    "intro": "A shell is a body, a filling and a fuse, pushed out by a charge. Each part has been redesigned for safety, speed or effect. The US Army is the worked example.",
    "entryIds": [
      "joint-eq-amm-he-im",
      "joint-eq-amm-macs",
      "joint-eq-amm-bonus",
      "joint-eq-amm-guided"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-amm-he-im",
        "q": "Why train with a concrete-filled shell that flies like the real one?",
        "options": [
          "Crews practise real firing data without live explosive",
          "It is heavier, so it builds crew strength",
          "It measures barrel wear",
          "It marks targets for observers"
        ],
        "answer": 0,
        "hint": "What matches, and what is missing?",
        "why": "Matching the real shell's flight makes practice realistic, without the cost and danger of explosive."
      },
      {
        "type": "match",
        "entryId": "joint-eq-amm-macs",
        "q": "Match each problem with cloth bag charges to how modular charges solve it.",
        "pairs": [
          [
            "Unused bag increments had to be burnt in pits",
            "Crews take only the modules they need"
          ],
          [
            "Residue left behind in the breech",
            "The case burns completely"
          ],
          [
            "Future autoloaders need uniform charges",
            "Rigid modules of the same shape"
          ]
        ],
        "reviewed": "P35",
        "why": "Modular charges are cleaner, less wasteful and suit automatic loading."
      },
      {
        "type": "order",
        "entryId": "joint-eq-amm-bonus",
        "q": "Put the steps of a sensor-fused anti-armour round in order.",
        "steps": [
          "The shell is fired over the target area",
          "Two submunitions are released at a set height",
          "They slow, spin and scan the ground with sensors",
          "On finding a vehicle, each fires a penetrator down through the thin top armour"
        ],
        "why": "The round searches as it falls, so it needs neither GPS nor a laser to hit a tank from above."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-amm-he-im",
        "situation": "An ammunition supply point is hit by enemy fire.",
        "q": "Why does insensitive explosive matter here?",
        "options": [
          "It burns or fizzles instead of detonating with the rest",
          "It is lighter to move",
          "It doubles fragmentation",
          "It extends range"
        ],
        "answer": 0,
        "hint": "What could happen to a whole stack of TNT shells?",
        "why": "Insensitive explosive protects logisticians and gun crews from chain explosions."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-amm-macs",
        "q": "Why were cloth bag charges replaced?",
        "options": [
          "Unused increments had to be cut out and burnt, which was toxic, wasteful and slow",
          "The bags were too heavy",
          "The bags caused misfires"
        ],
        "answer": 0,
        "hint": "What happened to the parts of the charge that were not needed?",
        "a": "Modular charges let crews take only what they need and suit autoloaders.",
        "why": "Modular charges let crews take only what they need and suit autoloaders."
      }
    ]
  },
  {
    "id": "amm-us-3-2",
    "topic": "ammunition-effects",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Rockets, Clusters and Duds",
    "objective": "After this lesson you can explain the argument over cluster munitions, and how newer warheads keep the effect without leaving duds.",
    "intro": "Cluster munitions cover wide areas, but their duds can kill civilians for years. Armies weigh that against military need, and look for replacements. The US Army is the worked example.",
    "entryIds": [
      "joint-eq-amm-rkt-warheads",
      "joint-eq-amm-cluster",
      "usa-eq-amm-erap",
      "joint-eq-amm-jbmou"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-amm-cluster",
        "q": "Why did the US reverse its plan to phase out older cluster shells?",
        "options": [
          "Peer enemies keep area weapons, and no replacement with the same effect was ready",
          "Cluster shells had become safer",
          "Allies asked the US to keep them",
          "They were cheaper to store than destroy"
        ],
        "answer": 0,
        "hint": "What would be left to stop massed enemy formations without them?",
        "why": "The reversal keeps them only until a replacement that meets the dud limit is fielded in numbers."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-amm-rkt-warheads",
        "q": "How does the area-effect rocket warhead avoid leaving duds?",
        "options": [
          "It bursts above the target and throws tungsten fragments instead of bomblets",
          "Its bomblets self-destruct",
          "It carries one large charge",
          "It scatters mines that switch off later"
        ],
        "answer": 0,
        "hint": "No bomblets means nothing left to lie on the ground.",
        "why": "Pre-formed fragments give area effect with no unexploded bomblets."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-amm-rkt-warheads",
        "situation": "A spread-out air defence site must be attacked without leaving duds.",
        "q": "Which rocket fits?",
        "options": [
          "A guided rocket with the fragmentation warhead",
          "A guided rocket with a single large warhead",
          "A cluster rocket",
          "An illumination round"
        ],
        "answer": 0,
        "hint": "Spread-out target, and no duds allowed.",
        "why": "The fragmentation warhead covers a dispersed site without leaving unexploded bomblets."
      },
      {
        "type": "match",
        "entryId": "joint-eq-amm-cluster",
        "q": "Match each side of the debate to its argument.",
        "pairs": [
          [
            "The case for phasing out cluster shells",
            "Duds act like landmines and kill civilians after the war"
          ],
          [
            "The case for keeping them for now",
            "Peer enemies keep area weapons, and there is no replacement yet"
          ]
        ],
        "reviewed": "P35",
        "why": "Humanitarian concern and military need pull in opposite directions until a dud-free replacement exists."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-amm-rkt-warheads",
        "q": "Why add a multi-mode seeker to a long-range missile?",
        "options": [
          "To hit moving ships and land targets deep inside defended zones",
          "To fly further",
          "To avoid needing a launcher"
        ],
        "answer": 0,
        "hint": "A fixed coordinate is no use against a target that moves.",
        "a": "A seeker lets the missile find a moving target, such as a ship, inside an area the enemy defends.",
        "why": "A seeker lets the missile find a moving target, such as a ship, inside an area the enemy defends."
      }
    ]
  },
  {
    "id": "amm-us-3-3",
    "topic": "ammunition-effects",
    "level": 3,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Training and Stocks",
    "objective": "After this lesson you can explain why live training rounds are rationed, and why both smarter rounds and more ordinary rounds matter.",
    "intro": "Crews rarely fire the most advanced rounds in peacetime, and a long war needs deep stocks of ordinary ones. The US Army is the worked example.",
    "entryIds": [
      "usa-trn-amm-strac",
      "usa-eq-amm-procurement",
      "usa-trn-amm-critique",
      "les-amm-ukraine",
      "les-amm-ctc"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-trn-amm-strac",
        "q": "Why are live training rounds rationed?",
        "options": [
          "Live ammunition is costly, damages ranges and takes heavy logistic effort",
          "Crews do not need live practice",
          "Live rounds are kept secret",
          "Ranges are too small"
        ],
        "answer": 0,
        "hint": "What does each live round cost, beyond money?",
        "why": "Rationing gives enough to certify crews safely while limiting the costliest rounds."
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-amm-strac",
        "situation": "A crew has never fired a live guided shell or a sensor-fused anti-armour round.",
        "q": "How is the crew's skill on those rounds kept?",
        "options": [
          "Mainly through simulators",
          "By firing one live round each quarter",
          "It is not trained at all",
          "By watching other units fire"
        ],
        "answer": 0,
        "hint": "If the real round is too costly to fire, what is the next best thing?",
        "why": "Simulators keep the skill alive without spending rare and costly rounds."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-amm-procurement",
        "q": "Besides smarter rounds, why is money going into making more ordinary shells and charges?",
        "options": [
          "Having enough rounds matters as much as how advanced they are",
          "Ordinary shells are being retired",
          "New guns need new shells",
          "Allies demanded it"
        ],
        "answer": 0,
        "hint": "What happens in a long war if stocks run out?",
        "why": "Depth of stocks is as important as sophistication."
      },
      {
        "type": "match",
        "entryId": "usa-eq-amm-procurement",
        "q": "Match each problem to the investment that answers it.",
        "pairs": [
          [
            "GPS jamming could make precision rounds miss",
            "Rounds with other seekers, or that find targets themselves"
          ],
          [
            "Running out of ammunition in a long war",
            "More ordinary shells and charges"
          ]
        ],
        "reviewed": "P35",
        "why": "Armies hedge against both jamming and exhaustion."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-amm-procurement",
        "q": "Why is GPS jamming a strategic problem, not only a tactical one?",
        "options": [
          "An enemy that can jam GPS could make much of the precision arsenal ineffective, weakening deterrence",
          "Jamming also blocks radios",
          "Jamming only affects training"
        ],
        "answer": 0,
        "hint": "What happens to a country's threat of precise strikes if they no longer hit?",
        "a": "If precision can be switched off, the threat it represents loses its force.",
        "why": "If precision can be switched off, the threat it represents loses its force."
      }
    ]
  },
  {
    "id": "sus-us-1-1",
    "topic": "sustainment",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Who Sustains the Guns",
    "objective": "After this lesson you can explain how supply and repair are layered behind the guns, who decides which battery gets ammunition first, and why fuel and medical care must be close.",
    "intro": "Guns are useless without ammunition, fuel, repairs and medical care. Support is layered: some sits with each battery, more with the battalion, and the most further back at brigade. The US Army is the worked example.",
    "entryIds": [
      "usa-org-sus-echelons",
      "usa-org-sus-amm-roles",
      "usa-org-sus-maint-levels",
      "usa-org-sus-med-fuel"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-org-sus-echelons",
        "q": "Support is layered behind the guns. Match each layer to what it handles.",
        "pairs": [
          [
            "Within the battery",
            "Immediate supply and small repairs"
          ],
          [
            "The battalion's attached support company",
            "Delivering ammunition and fuel, and field repairs"
          ],
          [
            "The brigade's support battalion, further back",
            "Holding ammunition stocks and major throughput"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-org-sus-amm-roles",
        "q": "When ammunition is short, what decides which battery gets it first?",
        "options": [
          "The commander's priority of fires",
          "The order in which batteries ask",
          "The truck drivers' schedule",
          "Whichever battery is closest"
        ],
        "answer": 0,
        "hint": "Who decides which fight matters most?",
        "why": "The commander's priority of fires becomes the priority of ammunition among the batteries."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-sus-maint-levels",
        "situation": "A gun needs a barrel change, which needs special lifting and calibration tools. Its fire control unit has also failed, and the battery is under threat.",
        "q": "How should the two repairs be handled?",
        "options": [
          "Swap the fire control unit forward; send the barrel change back to a rear workshop",
          "Send both back to the rear",
          "Repair both at the battery with improvised tools",
          "Wait for a specialist team to come forward"
        ],
        "answer": 0,
        "hint": "Which job is a quick swap, and which needs a workshop?",
        "why": "Forward mechanics swap whole components rather than attempt complex repairs under threat; major work goes back to the rear."
      },
      {
        "type": "scenario",
        "entryId": "usa-org-sus-med-fuel",
        "situation": "A battery is hit by enemy counter-battery fire and has wounded.",
        "q": "Where should medical care be placed?",
        "options": [
          "Basic care close to the guns, and surgical care further back",
          "All care right at the gun line",
          "All care far in the rear",
          "Medical care only after the battle"
        ],
        "answer": 0,
        "hint": "Close enough to treat quickly, but would you put the surgeons in the same place the enemy is shelling?",
        "why": "Basic care sits close enough to treat quickly; surgical care sits further back, so it is not hit in the same barrage."
      },
      {
        "type": "predict",
        "entryId": "usa-org-sus-med-fuel",
        "q": "Why does running out of fuel endanger a gun battery?",
        "options": [
          "Without fuel it cannot move away after firing, so it stays under counter-battery fire",
          "Guns need fuel to fire",
          "Fuel keeps the ammunition cool"
        ],
        "answer": 0,
        "hint": "What does a battery do after it fires, to survive?",
        "a": "Without fuel it cannot make a survivability move, so it stays in place while the enemy fires back.",
        "why": "Without fuel it cannot make a survivability move, so it stays in place while the enemy fires back."
      }
    ]
  },
  {
    "id": "sus-us-1-2",
    "topic": "sustainment",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Factory to Gun",
    "objective": "After this lesson you can trace ammunition from the factory to the gun, and explain packed loads and the gap between what is needed and what can be supplied.",
    "intro": "A shell travels a long way from the factory to the gun. Planners also face a constant gap between how much ammunition a mission needs and how much can actually be delivered. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-sus-chain",
      "joint-ttp-sus-rsr-csr",
      "usa-ttp-sus-loads",
      "usa-eq-atlas"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-sus-chain",
        "q": "Put the journey of ammunition from factory to gun in order.",
        "steps": [
          "Made in a national factory and packed in large loads",
          "Shipped to a depot in the theatre of war",
          "Broken down into loads for each mission",
          "Held briefly near the brigade",
          "Delivered to the batteries"
        ],
        "why": "Each stop breaks big loads into smaller ones closer to the guns, and limits how long explosives sit near the front."
      },
      {
        "type": "match",
        "entryId": "joint-ttp-sus-rsr-csr",
        "q": "Planners use two ammunition rates. Match each to what it means.",
        "pairs": [
          [
            "The rate the mission needs",
            "How much the plan would fire, with no limits"
          ],
          [
            "The rate that can be supplied",
            "How much the supply chain can deliver and is allowed"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-sus-rsr-csr",
        "situation": "An attack needs far more ammunition than the supply chain can deliver.",
        "q": "What does the commander have to do?",
        "options": [
          "Rank the targets and protect the ammunition each unit carries",
          "Fire as planned anyway",
          "Cancel the attack",
          "Take ammunition from another war zone"
        ],
        "answer": 0,
        "hint": "If you cannot have everything, what must you decide?",
        "why": "The supply limit stops units using up reserves early and forces commanders to prioritise targets."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-sus-loads",
        "q": "Ammunition is packed in the rear on racks with the right mix of shells, fuzes and charges. What does that save the gun crews?",
        "options": [
          "Sorting and matching parts under fire",
          "Doing the firing calculations",
          "Fuel",
          "Barrel wear"
        ],
        "answer": 0,
        "hint": "Picture tired crews at night with a pile of loose parts.",
        "why": "Each rack arrives as a complete, usable package instead of loose parts to sort under fire."
      },
      {
        "type": "predict",
        "entryId": "usa-eq-atlas",
        "q": "Why are the big ammunition forklifts kept at secure depots, not at the gun line?",
        "options": [
          "They are unarmoured, so they work only where it is safe",
          "They are too slow to drive forward",
          "Gun crews are not allowed to use them"
        ],
        "answer": 0,
        "hint": "How well protected is a forklift?",
        "a": "The forklift is unarmoured, so it works at secured supply points, loading racks and containers.",
        "why": "The forklift is unarmoured, so it works at secured supply points, loading racks and containers."
      }
    ]
  },
  {
    "id": "sus-us-2-1",
    "topic": "sustainment",
    "level": 2,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Reloading the Guns",
    "objective": "After this lesson you can weigh different ways of resupplying guns, explain why rockets and shells are reloaded differently, and why trucks fill up on weight first.",
    "intro": "The last few kilometres to the guns are the most dangerous. This lesson compares ways of resupplying, and why rockets and shells are handled differently.",
    "entryIds": [
      "usa-ttp-sus-resupply",
      "joint-ttp-sus-rocket-cannon",
      "usa-eq-m992a3",
      "usa-eq-sus-trucks",
      "joint-ttp-sus-dispersal"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "usa-ttp-sus-resupply",
        "situation": "The enemy is good at hitting gun positions, and the next fire plan is not urgent.",
        "q": "Which way of resupplying protects the trucks?",
        "options": [
          "Pull the guns back to a hidden reload point",
          "Drive the truck to each gun in turn",
          "Send a daylight convoy to the gun line",
          "Leave the trucks parked with the battery"
        ],
        "answer": 0,
        "hint": "Where are the supply trucks safest?",
        "why": "A hidden reload point protects the trucks but takes guns out of the fight for a time; dropping at each gun is faster but exposes the trucks."
      },
      {
        "type": "match",
        "entryId": "joint-ttp-sus-rocket-cannon",
        "q": "Match each weapon to how it is reloaded.",
        "pairs": [
          [
            "Gun",
            "Shells, fuzes and charges handled separately"
          ],
          [
            "Rocket launcher",
            "A whole pre-packed pod lifted in by the launcher's own crane"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "usa-eq-m992a3",
        "q": "How many complete 155mm rounds does the M992A3 carry?",
        "options": [
          "95",
          "39",
          "150",
          "60"
        ],
        "answer": 0,
        "why": "It passes them to the howitzer by conveyor.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-eq-sus-trucks",
        "q": "What usually limits an ammunition truck first?",
        "options": [
          "Weight: it reaches its weight limit before it is full",
          "Space",
          "Fuel",
          "The number of crew"
        ],
        "answer": 0,
        "hint": "Ammunition is very dense.",
        "why": "A truck usually reaches its weight limit before it fills its space, because ammunition is dense."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-sus-dispersal",
        "q": "Why replace convoys with drone deliveries where possible?",
        "options": [
          "Convoys attract drone-guided strikes; drones expose fewer people and avoid roadside bombs",
          "Drones carry more than trucks",
          "Convoys are not allowed near the front"
        ],
        "answer": 0,
        "hint": "What does a long line of trucks look like to an enemy drone?",
        "a": "Convoys attract drone-directed artillery. Unmanned delivery exposes fewer people, avoids roadside bombs and allows small, continuous loads without a large signature.",
        "why": "Convoys attract drone-directed artillery. Unmanned delivery exposes fewer people, avoids roadside bombs and allows small, continuous loads without a large signature."
      }
    ]
  },
  {
    "id": "sus-us-2-2",
    "topic": "sustainment",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Keeping Guns in Action",
    "objective": "After this lesson you can explain how barrel wear is tracked, why guns break down, why shared parts help, and why a broken-down gun must be recovered fast.",
    "intro": "Firing wears guns out. This lesson covers barrel life, common breakdowns, shared spare parts and getting a disabled gun out of danger. The entry on remote maintenance is analysis, not confirmed.",
    "entryIds": [
      "usa-ttp-sus-efc",
      "usa-ttp-sus-availability",
      "usa-ttp-sus-parts",
      "usa-eq-sus-recovery",
      "usa-ttp-sus-remote"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usa-ttp-sus-efc",
        "q": "Where are US large-calibre cannon barrels made?",
        "options": [
          "Watervliet Arsenal",
          "Scranton Army Ammunition Plant",
          "Fort Sill",
          "Fort Gregg-Adams"
        ],
        "answer": 0,
        "why": "It is the only government facility that makes them.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-sus-efc",
        "situation": "A barrel's firing log shows it near its limit, and an inspection shows the bore has widened.",
        "q": "What happens?",
        "options": [
          "It is condemned and replaced",
          "The crew keeps firing with smaller charges",
          "A correction is added and firing carries on",
          "The battery repairs it in the field"
        ],
        "answer": 0,
        "hint": "What can a worn barrel do to the shot, and to the crew?",
        "why": "A worn barrel shoots short and can fail dangerously, so it is replaced."
      },
      {
        "type": "match",
        "entryId": "usa-eq-sus-recovery",
        "q": "Match each vehicle to what it recovers.",
        "pairs": [
          [
            "M88A2 HERCULES",
            "M109A7 and FAASV"
          ],
          [
            "M1089 wrecker",
            "M777, M119 and wheeled trucks"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-sus-parts",
        "q": "A new US howitzer was built with the same engine, gearbox and tracks as an infantry vehicle in the same brigade. Why?",
        "options": [
          "Fewer different parts to carry, and mechanics already know them",
          "It made the gun faster",
          "The old engines were banned",
          "It let the gun fire further"
        ],
        "answer": 0,
        "hint": "What does the supply unit have to carry for many different vehicles?",
        "why": "Shared parts mean a smaller load for the support battalion, simpler supply, and mechanics who already know the drivetrain."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-sus-availability",
        "q": "Why do guns develop hydraulic and sensor faults?",
        "options": [
          "Firing shocks the system, shaking sensors and loosening seals",
          "They are built from weak materials",
          "Crews are not allowed to service them"
        ],
        "answer": 0,
        "hint": "What happens to a machine that is jolted hard every time it fires?",
        "a": "Firing shocks the system, shaking sensors and loosening seals. Daily crew checks and field mechanics keep them working.",
        "why": "Firing shocks the system, shaking sensors and loosening seals. Daily crew checks and field mechanics keep them working."
      }
    ]
  },
  {
    "id": "sus-us-3-1",
    "topic": "sustainment",
    "level": 3,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Marines, Stocks and Data",
    "objective": "After this lesson you can explain why forces spread small supply caches, why stocks are stored overseas, and what happens when supply records do not match.",
    "intro": "Islands, overseas depots and computer records that do not agree. This lesson covers three ways supply can be made to survive, or fail.",
    "entryIds": [
      "usmc-org-sus-distributed",
      "usa-org-sus-aps",
      "usa-eq-sus-systems",
      "les-sus-ctc"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usmc-org-sus-distributed",
        "q": "US Marine units spread across islands keep many small supply caches instead of one big dump. Why?",
        "options": [
          "A big dump is an easy target for long-range strikes; small caches are harder to find",
          "Small caches are cheaper to build",
          "Islands have no room for dumps",
          "Big dumps break the law"
        ],
        "answer": 0,
        "hint": "What does a long-range missile look for?",
        "why": "Large central dumps are vulnerable to precision strikes; small, mobile caches let forces stay without presenting a big target."
      },
      {
        "type": "choice",
        "entryId": "usa-org-sus-aps",
        "q": "Which prepositioned stock supports Europe?",
        "options": [
          "APS-2",
          "APS-3",
          "APS-5",
          "APS-1"
        ],
        "answer": 0,
        "why": "APS-3 is afloat.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usa-eq-sus-systems",
        "q": "Supply records are kept in three separate computer systems that often do not agree. Match each problem to its effect.",
        "pairs": [
          [
            "One system closes a record while another still holds it",
            "Items show as missing when they are not"
          ],
          [
            "The links fail under jamming",
            "Staff fall back on spreadsheets"
          ],
          [
            "Records cannot be trusted",
            "Units run out of ammunition at the worst moment"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "les-sus-ctc",
        "situation": "Jamming cuts the logistics staff's link to the ammunition systems during an exercise.",
        "q": "What do the training centres find usually happens?",
        "options": [
          "Staff fall back on spreadsheets, lose track of stocks, and batteries run dry",
          "The systems resynchronise by themselves",
          "Nothing changes",
          "Higher headquarters takes over all the accounting"
        ],
        "answer": 0,
        "hint": "How well have staff practised working without the systems?",
        "why": "Staff untrained in manual work lose accountability, and units run out at critical moments."
      },
      {
        "type": "predict",
        "entryId": "usa-org-sus-aps",
        "q": "Why store whole sets of equipment and ammunition overseas in advance?",
        "options": [
          "Flying heavy armour and ammunition across the world is too slow; only the soldiers need to fly",
          "It is cheaper to buy equipment abroad",
          "Allies require it"
        ],
        "answer": 0,
        "hint": "How long would it take to ship a brigade's tanks and shells from home?",
        "a": "Flying armour and thousands of tons of ammunition from home is too slow. Only the people fly, which cuts response from weeks to days.",
        "why": "Flying armour and thousands of tons of ammunition from home is too slow. Only the people fly, which cuts response from weeks to days."
      }
    ]
  },
  {
    "id": "sus-us-3-2",
    "topic": "sustainment",
    "level": 3,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Factories and Lessons",
    "objective": "After this lesson you can explain why ammunition production cannot grow quickly, and what supplying Ukraine revealed.",
    "intro": "Behind the guns stands a factory base. This lesson covers why it struggles to grow fast. The Ukraine entry is reported, not confirmed.",
    "entryIds": [
      "joint-eq-sus-production",
      "joint-eq-sus-bottlenecks",
      "les-sus-stocks",
      "les-sus-ukraine"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-eq-sus-production",
        "q": "What is the stated monthly target for 155mm projectiles?",
        "options": [
          "100,000",
          "40,000",
          "14,400",
          "250,000"
        ],
        "answer": 0,
        "why": "It was originally due by October 2025 and was delayed by metal parts.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "joint-eq-sus-bottlenecks",
        "q": "Match each production bottleneck to its cause.",
        "pairs": [
          [
            "Shell bodies",
            "New production lines were delayed"
          ],
          [
            "Explosives",
            "Key chemicals depend on fragile foreign supply"
          ],
          [
            "Gun barrels",
            "Only one government factory makes them"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "les-sus-stocks",
        "q": "How much has the Army invested to expand the industrial base?",
        "options": [
          "Over $4.5 billion",
          "About $450 million",
          "Over $45 billion",
          "About $1 billion"
        ],
        "answer": 0,
        "why": "Transfers to Ukraine created a shortfall.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-sus-bottlenecks",
        "situation": "Money for more shell production arrives this year.",
        "q": "Why do the shells not follow at once?",
        "options": [
          "Heavy production lines, chemical supply and skilled machinists take years to build up",
          "Contracts forbid faster production",
          "Barrels must be made first",
          "Every shell must be tested for years"
        ],
        "answer": 0,
        "hint": "Can money alone build a factory and train its workers overnight?",
        "why": "Decades of consolidation left the base brittle; restarting heavy lines, securing chemicals and training machinists takes years."
      },
      {
        "type": "predict",
        "entryId": "les-sus-stocks",
        "q": "What did sending large amounts of ammunition to Ukraine expose?",
        "options": [
          "A factory base built for peacetime efficiency, not for a wartime surge",
          "That the shells were faulty",
          "That allies had too much ammunition"
        ],
        "answer": 0,
        "hint": "Was the industry designed for a long, large war?",
        "a": "It exposed an industrial base built for peacetime efficiency rather than wartime surge, and short-term risk to US readiness.",
        "why": "It exposed an industrial base built for peacetime efficiency rather than wartime surge, and short-term risk to US readiness."
      },
      {
        "type": "scenario",
        "entryId": "les-sus-ukraine",
        "situation": "Guided comparison. US doctrine moves ammunition through a chain of depots and convoys. In Ukraine, reports say fixed depots were destroyed by long-range missiles and convoys were hunted by drones.",
        "q": "What lesson does this hold for any army's supply chain?",
        "options": [
          "Any concentrated supply point will be targeted, so stocks must be spread out and moved often",
          "Depots are only at risk from aircraft",
          "Convoys are safe at night",
          "Supply chains no longer matter"
        ],
        "answer": 0,
        "hint": "What do long-range missiles and drones look for?",
        "why": "Reported: any concentrated logistic node will be targeted, which is why forces are shifting to small, dispersed and moving stocks."
      }
    ]
  },
  {
    "id": "sus-us-3-3",
    "topic": "sustainment",
    "level": 3,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Training the Tail",
    "objective": "After this lesson you can explain why supply must be trained under real conditions, and what goes wrong when it is not.",
    "intro": "Supply soldiers are trained and tested too. This lesson covers why training must use real weight and real distances. The critique entry is analysis, not confirmed.",
    "entryIds": [
      "usa-trn-sus-schools",
      "usa-trn-sus-ctc",
      "usa-trn-sus-critique"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-trn-sus-schools",
        "q": "Match each specialty to its course.",
        "pairs": [
          [
            "89B Ammunition Specialist",
            "About 7 to 8 weeks, Ordnance School"
          ],
          [
            "91F Small Arms/Artillery Repairer",
            "16 weeks, Ordnance School"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-trn-sus-schools",
        "q": "Where is the Ordnance School?",
        "options": [
          "Fort Gregg-Adams, Virginia",
          "Fort Sill, Oklahoma",
          "Watervliet, New York",
          "Fort Irwin, California"
        ],
        "answer": 0,
        "why": "It was formerly Fort Lee.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usa-trn-sus-ctc",
        "q": "At training centres, ammunition is often represented by heavy blocks or blank rounds of the same weight. Why?",
        "options": [
          "So supply units must move real weight and feel the real strain",
          "To save money on targets",
          "Because live ammunition is banned",
          "To train gun crews to fire"
        ],
        "answer": 0,
        "hint": "What does weight do to trucks, routes and timings?",
        "why": "Logisticians must move real weight so that gaps in readiness, routes and timings show up in training."
      },
      {
        "type": "scenario",
        "entryId": "usa-trn-sus-ctc",
        "situation": "A brigade proposes to treat its resupply in training as simple computer 'admin moves'.",
        "q": "What is the risk?",
        "options": [
          "Commanders get a false idea of how fast supply can really move",
          "Units use too much fuel",
          "The radars fail",
          "Gun crews lose their skills"
        ],
        "answer": 0,
        "hint": "Does a computer entry show how long a heavy convoy really takes?",
        "why": "Real weight over real ground exposes problems that admin moves hide."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-sus-ctc",
        "q": "What does making support units run real supply and recovery missions in training expose?",
        "options": [
          "Weak vehicle readiness, poor route planning and wrong time and distance estimates",
          "That the guns are inaccurate",
          "That soldiers need more rest"
        ],
        "answer": 0,
        "hint": "What would a real convoy reveal that a spreadsheet would not?",
        "a": "Shortfalls in fleet readiness, route planning and time-distance calculations.",
        "why": "Shortfalls in fleet readiness, route planning and time-distance calculations."
      },
      {
        "type": "choice",
        "entryId": "usa-trn-sus-critique",
        "q": "Some units place ammunition at firing points before an evaluation, instead of making their supply teams deliver it. What does that hide?",
        "options": [
          "Whether the supply chain can keep the guns firing under pressure",
          "Whether the guns are accurate",
          "Whether the crews are fit",
          "Whether the radios work"
        ],
        "answer": 0,
        "hint": "What part of the system is never tested if the ammunition is already there?",
        "why": "Analysis: pressure for high scores leads units to remove variables, so firing is proficient while supply stays untested."
      }
    ]
  },
  {
    "id": "tgt-us-1-1",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 5,
    "addedIn": "2026.12",
    "title": "The Targeting Cycle",
    "objective": "After this lesson you can describe the four steps of the targeting cycle, decide, detect, deliver and assess, and what each produces.",
    "intro": "Targeting decides what to strike, in what order and why. The US Army and US Marine Corps use a cycle of four steps: decide, detect, deliver, assess.",
    "entryIds": [
      "usa-ttp-tgt-d3a",
      "usa-ttp-tgt-decide",
      "usa-ttp-tgt-detect",
      "usa-ttp-tgt-assess"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "usa-ttp-tgt-d3a",
        "q": "Put the four targeting steps in order.",
        "steps": [
          "Decide",
          "Detect",
          "Deliver",
          "Assess"
        ],
        "why": "If the effect is not achieved, the target goes back to Decide.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "usa-ttp-tgt-d3a",
        "q": "Match each targeting step to what it produces.",
        "pairs": [
          [
            "Decide",
            "Priorities: what to strike, and in what order"
          ],
          [
            "Detect",
            "Located targets that meet the standard"
          ],
          [
            "Deliver",
            "The strike itself"
          ],
          [
            "Assess",
            "A judgement: did it work, and should we strike again?"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "usa-ttp-tgt-detect",
        "situation": "A radar finds an enemy launch point, but its location error is bigger than the area a 155mm shell can destroy.",
        "q": "What should the targeting officer do?",
        "options": [
          "Ask for a second sensor, such as a drone, to pin down the location",
          "Fire anyway with more rounds",
          "Drop the target",
          "Pass it straight to the guns"
        ],
        "answer": 0,
        "hint": "Would the shells land on the target, or only near it?",
        "why": "Cross-cueing a second sensor refines the location before ammunition is spent."
      },
      {
        "type": "match",
        "entryId": "usa-ttp-tgt-assess",
        "q": "Match each part of assessing a strike to what it judges.",
        "pairs": [
          [
            "Battle damage assessment",
            "Physical damage"
          ],
          [
            "Munitions effectiveness assessment",
            "How well the weapon worked"
          ],
          [
            "Re-attack recommendation",
            "Whether to strike again"
          ]
        ]
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-tgt-decide",
        "q": "Why is Decide called the most important step?",
        "options": [
          "It sets what is struck, in what order and to what standard; everything else follows from it",
          "It is the step where the guns fire",
          "It is the longest step"
        ],
        "answer": 0,
        "hint": "Which step do all the others depend on?",
        "a": "It sets what is struck, in what order and to what criteria. Collection and fire missions all follow from it.",
        "why": "It sets what is struck, in what order and to what criteria. Collection and fire missions all follow from it."
      }
    ]
  },
  {
    "id": "tgt-us-1-2",
    "topic": "digital-fires-c2",
    "level": 1,
    "order": 6,
    "addedIn": "2026.12",
    "title": "Other Targeting Methods, and the Limits on Targeting",
    "objective": "After this lesson you can explain when other targeting methods are used, why protecting civilians is built into planning, and what limits shell production.",
    "intro": "Other targeting methods exist for fleeting targets and for networks of people. All targeting works within limits: the law, the protection of civilians, and how many shells can be made.",
    "entryIds": [
      "joint-ttp-tgt-f3ead",
      "joint-trn-tgt-jts",
      "joint-eq-tgt-metal-parts",
      "joint-ttp-tgt-chmr"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "joint-ttp-tgt-f3ead",
        "q": "Match each kind of target to the approach that suits it.",
        "pairs": [
          [
            "A target in a planned conventional battle",
            "A deliberate cycle planned in advance"
          ],
          [
            "A network of people",
            "Exploit what each raid captures to find the next target"
          ],
          [
            "A target found too late for the plan",
            "A fast lane to find, track and strike it"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "choice",
        "entryId": "joint-trn-tgt-jts",
        "q": "Why do targeting staff need joint training?",
        "options": [
          "Targeting relies more and more on aircraft, ships and cyber, and staff must know how to combine them",
          "Each service now uses the same weapons",
          "Joint training replaces unit training",
          "It is needed only for promotion"
        ],
        "answer": 0,
        "hint": "Who else can strike a target besides the army's guns?",
        "why": "Targeting relies increasingly on joint assets such as aircraft, naval fires and cyber, so staff must know how to combine them."
      },
      {
        "type": "choice",
        "entryId": "joint-ttp-tgt-chmr",
        "q": "Why does US policy build the protection of civilians into planning, not only into strike rules?",
        "options": [
          "Civilian deaths can undo tactical success and hand the enemy a propaganda victory",
          "It makes strikes faster",
          "It removes the need for legal review",
          "Civilians are never near targets"
        ],
        "answer": 0,
        "hint": "What can a strike that harms civilians cost beyond the battlefield?",
        "why": "Civilian deaths can undo tactical success and hand the adversary an information victory, so the civilian picture is built into planning."
      },
      {
        "type": "scenario",
        "entryId": "joint-eq-tgt-metal-parts",
        "situation": "New money raises the capacity to fill shells with explosive, but the factories that make the steel shell bodies stay as they are.",
        "q": "What limits output?",
        "options": [
          "The steel shell bodies (metal parts)",
          "Explosive filling",
          "Gun barrels",
          "Fuzes"
        ],
        "answer": 0,
        "hint": "A shell needs a body before it can be filled.",
        "why": "Metal parts, not explosive filling, are the binding limit: even with a new plant, a shortfall of 29,000 a month remains."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-tgt-f3ead",
        "q": "Why does the find-fix-finish method put so much weight on exploiting and analysing?",
        "options": [
          "Material captured at a target, such as phones and documents, can matter more than the strike, and each raid feeds the next",
          "Analysing is quicker than striking",
          "Exploiting captured material is required by law"
        ],
        "answer": 0,
        "hint": "In a network of people, what does a raid leave behind?",
        "a": "In network targeting, devices and documents captured at a target site often matter more than the strike itself. Each raid feeds the next.",
        "why": "In network targeting, devices and documents captured at a target site often matter more than the strike itself. Each raid feeds the next."
      }
    ]
  },
  {
    "id": "mor-us-1-1",
    "topic": "cannon-artillery",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Why Mortars",
    "objective": "After this lesson you can explain what mortars do that artillery cannot, and why each level of a unit has its own.",
    "intro": "Mortars are the infantry commander's own indirect fire: quick, close and steep. They reach targets that artillery's flatter shots cannot. The US Army is the worked example.",
    "entryIds": [
      "joint-ttp-mor-role",
      "usa-org-mor-ibct",
      "usa-org-mor-sbct",
      "usa-org-mor-abct"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "joint-ttp-mor-role",
        "q": "Why can mortar fire land closer to friendly troops than 155mm fire?",
        "options": [
          "Its burst is smaller, so the safe distance is shorter",
          "It is always guided",
          "It has a longer range",
          "Its rounds fall more slowly"
        ],
        "answer": 0,
        "hint": "Think about the size of the explosion.",
        "why": "A smaller burst means a shorter safe distance, so mortar fire can be walked closer to assaulting troops."
      },
      {
        "type": "scenario",
        "entryId": "joint-ttp-mor-role",
        "situation": "Enemy infantry shelter on the far side of a steep hill.",
        "q": "Why do mortars suit this target?",
        "options": [
          "Their rounds fall almost vertically, into ground hidden behind the hill",
          "Mortars reach further than artillery",
          "Mortars fire flatter",
          "Mortars need no observer"
        ],
        "answer": 0,
        "hint": "Picture the path of the round over the crest.",
        "why": "Steep fire drops into dead ground; artillery's flatter path may hit the front of the hill instead."
      },
      {
        "type": "match",
        "entryId": "usa-org-mor-ibct",
        "q": "Match each need to the mortar that meets it.",
        "pairs": [
          [
            "A rifle company needs smoke and suppression at once",
            "Its own light 60mm mortars"
          ],
          [
            "A battalion moving on foot, or landed by helicopter",
            "81mm mortars carried by the crews"
          ],
          [
            "A battalion on roads or at a base needing the heaviest punch",
            "120mm mortars towed on trailers"
          ]
        ],
        "reviewed": "P35",
        "why": "Each level holds the mortar it can carry and needs, so it does not wait for someone else's fire."
      },
      {
        "type": "choice",
        "entryId": "usa-org-mor-abct",
        "q": "Why are armoured brigades replacing their old tracked mortar carriers?",
        "options": [
          "The old ones are too vulnerable and too slow to keep up with tanks",
          "The old ones cannot fire 120mm",
          "Mortars are being removed from armoured brigades",
          "The old ones are too heavy for bridges"
        ],
        "answer": 0,
        "hint": "What must a mortar carrier do in a tank battle?",
        "why": "A carrier must survive and keep pace with the tanks and fighting vehicles it supports."
      },
      {
        "type": "predict",
        "entryId": "usa-org-mor-sbct",
        "q": "Why do wheeled mortar carriers also carry smaller 81mm mortars inside?",
        "options": [
          "Crews can dismount and fire where the vehicle cannot go, or when a smaller signature is needed",
          "The 81mm reaches further",
          "The vehicle's mortar cannot fire at night"
        ],
        "answer": 0,
        "hint": "Where can a vehicle not go?",
        "a": "The smaller mortar gives a back-up that goes on foot and is harder to spot.",
        "why": "The smaller mortar gives a back-up that goes on foot and is harder to spot."
      }
    ]
  },
  {
    "id": "mor-us-1-2",
    "topic": "cannon-artillery",
    "level": 1,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Three Calibres",
    "objective": "After this lesson you can explain what the light, medium and heavy mortars each trade between weight and punch.",
    "intro": "The lighter the mortar, the easier it is to carry; the heavier, the more it can destroy. The US Army is the worked example.",
    "entryIds": [
      "joint-eq-m224a1",
      "joint-eq-m252a1",
      "usa-eq-m120",
      "joint-eq-mor-effects"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-eq-m120",
        "q": "Match each mortar to what it brings.",
        "pairs": [
          [
            "60mm",
            "Light enough for one soldier to fire, even on the move"
          ],
          [
            "81mm",
            "Carried on foot by the battalion's crews"
          ],
          [
            "120mm",
            "The heaviest punch; it can break overhead cover"
          ]
        ],
        "reviewed": "P35",
        "why": "Weight and punch go together: each step up in calibre adds destructive power and makes the mortar harder to carry."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-m224a1",
        "q": "Why is the company's 60mm mortar built so one soldier can fire it, even on the move?",
        "options": [
          "To give immediate suppression during an assault",
          "Because companies have no other weapons",
          "To reach further than the 81mm",
          "So it can be fired from vehicles"
        ],
        "answer": 0,
        "hint": "When does a rifle company need fire with no delay at all?",
        "why": "Its light weight puts suppression in the company's hands at the moment of the assault."
      },
      {
        "type": "choice",
        "entryId": "joint-eq-mor-effects",
        "q": "Enemy troops are under earth-and-timber overhead cover. Which mortar round can defeat it?",
        "options": [
          "A 120mm round with a delay fuse",
          "A 60mm round with a delay fuse",
          "An 81mm illumination round",
          "Any mortar round, if enough are fired"
        ],
        "answer": 0,
        "hint": "Only the heaviest calibre can penetrate cover.",
        "why": "The 60mm and 81mm cannot break overhead cover; the 120mm with a delay fuse can."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-m120",
        "situation": "A light battalion must move its 120mm mortars by road and fire quickly.",
        "q": "What makes this possible?",
        "options": [
          "A powered lift hoists the assembled mortar onto a trailer towed by a light vehicle",
          "The crew carries it by hand",
          "It is dropped by parachute",
          "It is mounted on an armoured carrier"
        ],
        "answer": 0,
        "hint": "A heavy mortar needs help on and off its transport.",
        "why": "Quick loading and towing let the heavy mortar set up and move before counter-battery fire arrives."
      },
      {
        "type": "predict",
        "entryId": "joint-eq-mor-effects",
        "q": "Why does the enemy's posture matter so much when planning mortar fire?",
        "options": [
          "Mortars kill mainly by fragments, so standing troops are far more exposed than troops lying down or under cover",
          "Mortars are more accurate against moving troops",
          "Mortar rounds cannot reach troops in trenches"
        ],
        "answer": 0,
        "hint": "What actually causes the casualties when a mortar round bursts?",
        "a": "Fire on standing troops is almost twice as effective as on prone troops, and only the 120mm defeats overhead cover.",
        "why": "Fire on standing troops is almost twice as effective as on prone troops, and only the 120mm defeats overhead cover."
      }
    ]
  },
  {
    "id": "mor-us-2-1",
    "topic": "cannon-artillery",
    "level": 2,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Fire Direction and Precision",
    "objective": "After this lesson you can explain how mortar fire is computed, why crews keep a manual backup, and what guided mortar rounds add.",
    "intro": "Computers make mortars fast, but jamming can take them away. Guided rounds add precision. The US Army is the worked example.",
    "entryIds": [
      "usa-ttp-mor-targeting",
      "usa-eq-mor-fire-control",
      "usa-eq-mor-pgm",
      "joint-ttp-mor-chmr"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "usa-eq-mor-fire-control",
        "q": "Match each situation to the right fire control.",
        "pairs": [
          [
            "A carrier must halt, fire and move fast",
            "A mounted fire control computer linked to the network"
          ],
          [
            "A squad carrying its mortar on foot",
            "A handheld ballistic computer"
          ],
          [
            "Jamming knocks out the digital systems",
            "A manual plotting board"
          ]
        ],
        "reviewed": "P35",
        "why": "Digital tools give speed; the manual board is kept because jamming can take the digital tools away."
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-mor-fire-control",
        "situation": "Jamming knocks out the digital fire control during a fire mission.",
        "q": "What should the fire direction centre do?",
        "options": [
          "Carry on with the manual plotting board",
          "Stop firing until the system returns",
          "Pass the mission to the artillery",
          "Fire without firing data"
        ],
        "answer": 0,
        "hint": "What does the crew still have when the electronics fail?",
        "why": "Crews are graded on switching to the plotting board under jamming, so fire continues."
      },
      {
        "type": "choice",
        "entryId": "usa-eq-mor-pgm",
        "q": "How does a guided 120mm round find its target?",
        "options": [
          "Target coordinates are set into it before firing; GPS and fins then steer it",
          "The observer steers it by radio in flight",
          "It follows the observer's laser spot",
          "It homes on the target's heat"
        ],
        "answer": 0,
        "hint": "What does a GPS-guided round need to know before it leaves the tube?",
        "why": "The coordinates are loaded first; GPS steers it in flight, which is why jamming GPS is its weakness."
      },
      {
        "type": "choice",
        "entryId": "usa-ttp-mor-targeting",
        "q": "With brigades losing their howitzers, what extends the brigade's reach beyond its mortars?",
        "options": [
          "Loitering munitions, paired with 120mm mortars",
          "Brigade howitzer battalions",
          "Naval gunfire",
          "Longer-range 60mm mortars"
        ],
        "answer": 0,
        "hint": "What can strike deeper than a mortar without needing a gun?",
        "why": "Mortars cover the close fight; loitering munitions carry the brigade's reach deeper."
      },
      {
        "type": "predict",
        "entryId": "joint-ttp-mor-chmr",
        "q": "Why do mortars help limit harm to civilians in towns?",
        "options": [
          "Smaller burst, steeper fall and less explosive than 155mm; guided rounds can hit single points",
          "They are quieter, so civilians are less alarmed",
          "Their rounds cannot damage buildings"
        ],
        "answer": 0,
        "hint": "Compare the size and path of a mortar round with a 155mm shell.",
        "a": "A smaller, steeper, lighter strike lets commanders attack the enemy while staying within civilian harm rules.",
        "why": "A smaller, steeper, lighter strike lets commanders attack the enemy while staying within civilian harm rules."
      }
    ]
  },
  {
    "id": "mor-us-2-2",
    "topic": "cannon-artillery",
    "level": 2,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Mortar Crews and the Next Carrier",
    "objective": "After this lesson you can explain why a force may give up heavy mortars, why crews must aim exactly, and what an armoured turret adds.",
    "intro": "How a force fights decides which mortars it keeps, and drones are changing how mortar crews must be protected. The US Army and Marine Corps are the worked example.",
    "entryIds": [
      "usmc-org-mor",
      "usa-trn-11c",
      "usmc-trn-0341",
      "usa-eq-mor-nemo"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "usmc-org-mor",
        "q": "Why did the Marine Corps give up its 120mm mortar?",
        "options": [
          "Its heavy ammunition and tow vehicles did not suit fast, quiet moves between islands",
          "It was too inaccurate",
          "Its aircraft could not carry it",
          "The Army took it over"
        ],
        "answer": 0,
        "hint": "Think about how the Marines now expect to move.",
        "why": "A force built to move quickly and quietly between islands could not carry the weight of 120mm ammunition and tow vehicles."
      },
      {
        "type": "match",
        "entryId": "usa-trn-11c",
        "q": "Match each course to its length.",
        "pairs": [
          [
            "Army 11C OSUT",
            "22 weeks"
          ],
          [
            "Marine Infantry Training Battalion",
            "59 days"
          ],
          [
            "Advanced Mortarman Course",
            "7 weeks"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "usmc-trn-0341",
        "q": "Which mortars do Marine 0341 trainees learn at ITB?",
        "options": [
          "60mm and 81mm",
          "81mm and 120mm",
          "60mm only",
          "120mm only"
        ],
        "answer": 0,
        "why": "The class splits by MOS on day 21.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "usa-eq-mor-nemo",
        "situation": "Drones are hunting mortar carriers that fire through open hatches.",
        "q": "What does an armoured turreted mortar give the crew?",
        "options": [
          "Firing from under armour, plus direct fire at fortifications",
          "Longer range only",
          "Lighter weight",
          "A second barrel"
        ],
        "answer": 0,
        "hint": "What threat is the situation about?",
        "why": "The crew no longer stands in open hatches, and direct fire turns the carrier into an assault vehicle."
      },
      {
        "type": "predict",
        "entryId": "usa-trn-11c",
        "q": "Why are mortar gunners tested on aiming to the smallest unit of angle?",
        "options": [
          "Small aiming errors grow with range, so they must be exact",
          "It saves ammunition in training",
          "Every army uses the same test"
        ],
        "answer": 0,
        "hint": "What happens to a tiny angle error over several kilometres?",
        "a": "An error of a fraction of a degree at the tube becomes many metres at the target.",
        "why": "An error of a fraction of a degree at the tube becomes many metres at the target."
      }
    ]
  },
  {
    "id": "rus-1-1",
    "topic": "russia",
    "level": 1,
    "order": 1,
    "title": "How Russia Thinks About Fire",
    "objective": "After this lesson you can explain how Russian doctrine links sensors and weapons, and why it shapes fire into set patterns.",
    "intro": "Russian doctrine treats artillery as the main way to break an enemy before contact. It links sensors and weapons into systems and plans fire to shape how the enemy moves.",
    "entryIds": [
      "rus-doc-rfc-rsc",
      "rus-doc-fire-forms",
      "rus-org-mrb",
      "rus-org-vdv-nbc"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "rus-doc-rfc-rsc",
        "q": "Match each aim to the linked system Russia uses for it.",
        "pairs": [
          [
            "Destroy high-value targets near the front in near real time",
            "Sensors linked to tactical artillery"
          ],
          [
            "Strike enemy supply and command far behind the lines",
            "Sensors linked to rockets, ballistic missiles and aircraft"
          ]
        ],
        "reviewed": "P35",
        "why": "Both join sensors, command and weapons; one works at short range, the other at operational depth."
      },
      {
        "type": "match",
        "entryId": "rus-doc-fire-forms",
        "q": "Match each aim to the pattern of fire that achieves it.",
        "pairs": [
          [
            "Drive enemy forces towards a chosen kill zone",
            "A moving barrage behind them"
          ],
          [
            "Give friendly troops a safe route forward",
            "Fire on both sides of the planned axis"
          ],
          [
            "Finish off a trapped force",
            "Barrage lines on its edges, closing towards the centre"
          ]
        ],
        "reviewed": "P35",
        "why": "Each pattern shapes how the enemy moves; the aim is paralysis, not only destruction."
      },
      {
        "type": "choice",
        "entryId": "rus-doc-rfc-rsc",
        "q": "Why does Russian doctrine give its brigades so much artillery?",
        "options": [
          "It sees artillery as the main way to weaken the enemy before direct contact",
          "Its infantry cannot fight without it",
          "Artillery is cheaper than tanks",
          "Its rules require one gun per vehicle"
        ],
        "answer": 0,
        "hint": "What does Russian thought call artillery?",
        "why": "Artillery, “the God of War”, is meant to break the enemy before the troops meet."
      },
      {
        "type": "scenario",
        "entryId": "rus-org-vdv-nbc",
        "situation": "A heavy thermobaric rocket launcher appears in a Russian order of battle, but not under the artillery.",
        "q": "Why does it sit with the chemical protection troops?",
        "options": [
          "Because of what it does: overpressure and heat that destroy fortifications",
          "Its range is too short for the artillery",
          "Artillery crews are not trained to drive it",
          "It is built on a tank chassis"
        ],
        "answer": 0,
        "hint": "Think about how a thermobaric weapon causes damage.",
        "why": "Russia groups thermobaric launchers with the troops that handle blast and heat effects, not with the guns."
      },
      {
        "type": "predict",
        "entryId": "rus-org-mrb",
        "q": "Why did Russia restore divisions and corps above its brigades?",
        "options": [
          "Commanders had too many separate brigades to control",
          "Brigades were too expensive",
          "Divisions have more guns per soldier"
        ],
        "answer": 0,
        "hint": "How many units can one headquarters handle on a fast-moving battlefield?",
        "a": "Restoring higher formations reduces the span of control.",
        "why": "Restoring higher formations reduces the span of control."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-1-2",
    "topic": "russia",
    "level": 1,
    "order": 2,
    "title": "Russian Guns",
    "objective": "After this lesson you can explain what Russia's tracked, robotic and wheeled guns each trade for what they gain.",
    "intro": "Russia fields armoured tracked guns, a gun with an unmanned turret, and a new wheeled gun. Each answers a different problem.",
    "entryIds": [
      "rus-eq-msta",
      "rus-eq-koalitsiya",
      "rus-eq-malva",
      "rus-eq-tyulpan"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "rus-eq-malva",
        "q": "Match each need to the gun design that meets it.",
        "pairs": [
          [
            "Keep up with tank units under armour",
            "A well-armoured tracked gun"
          ],
          [
            "Fire faster while keeping the crew away from the gun",
            "An unmanned turret, with the crew in the hull"
          ],
          [
            "Long road marches and quick moves against drones",
            "A wheeled gun"
          ]
        ],
        "reviewed": "P35",
        "why": "Each design trades something: armour, cost, or speed on the road."
      },
      {
        "type": "choice",
        "entryId": "rus-eq-koalitsiya",
        "q": "Why put the gun in an unmanned turret?",
        "options": [
          "Automation raises the rate of fire and keeps the crew away from the gun",
          "It doubles the calibre",
          "It removes the need for ammunition supply",
          "It lets the gun fire only guided rounds"
        ],
        "answer": 0,
        "hint": "Where do the crew sit, and what loads the gun?",
        "why": "A robotic turret fires faster and protects the crew in an armoured capsule."
      },
      {
        "type": "choice",
        "entryId": "rus-eq-msta",
        "q": "What is the Msta-S range with rocket-assisted rounds?",
        "options": [
          "36 km",
          "24.7 km",
          "70 km",
          "15 km"
        ],
        "answer": 0,
        "why": "24.7 km with standard high explosive.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "rus-eq-malva",
        "situation": "A force must move guns long distances by road and fire and move quickly against drones.",
        "q": "Which gun suits it, and what does it give up?",
        "options": [
          "The wheeled gun: it gives up armour",
          "The unmanned-turret gun: it gives up rate of fire",
          "The older tracked gun: it gives up range",
          "The heavy mortar: it gives up calibre"
        ],
        "answer": 0,
        "hint": "Which gun is built for roads and quick moves?",
        "why": "Wheels give road speed and less maintenance, at the cost of protection."
      },
      {
        "type": "predict",
        "entryId": "rus-eq-tyulpan",
        "q": "Why is Russia's heavy self-propelled mortar so vulnerable today?",
        "options": [
          "It moves away slowly, so counter-battery fire and drones find it first",
          "Its bombs are too light",
          "It cannot fire at high angle"
        ],
        "answer": 0,
        "hint": "What must every gun do quickly after firing?",
        "a": "Slow displacement leaves it exposed to drones and counter-battery fire.",
        "why": "Slow displacement leaves it exposed to drones and counter-battery fire."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-1-3",
    "topic": "russia",
    "level": 1,
    "order": 3,
    "title": "Rockets and Missiles",
    "objective": "After this lesson you can explain what Russia's rocket launchers and ballistic missiles each add, and why it uses them together.",
    "intro": "Russia pairs rocket launchers that deliver mass with ballistic missiles that deliver precision, and fields thermobaric rockets against fortifications.",
    "entryIds": [
      "rus-eq-iskander",
      "rus-eq-tornado-g",
      "rus-eq-tornado-s",
      "rus-eq-tos"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "rus-eq-iskander",
        "q": "Why does each Russian army have its own ballistic missile brigade?",
        "options": [
          "It gives the army its own precision strike at operational depth",
          "To defend against aircraft",
          "To replace its guns",
          "To clear minefields"
        ],
        "answer": 0,
        "hint": "How far does a ballistic missile reach compared with a gun?",
        "why": "The army does not have to wait for the air force to strike deep, precise targets."
      },
      {
        "type": "match",
        "entryId": "rus-eq-tornado-s",
        "q": "Match each need to the launcher design that meets it.",
        "pairs": [
          [
            "Keep the volume of an old launcher but cut the crew's exposure",
            "Automated fire control: a full salvo in seconds, from the cab"
          ],
          [
            "Heavy area fire and precision at long range",
            "Large guided rockets reaching well beyond 70 km"
          ],
          [
            "Destroy fortifications with blast and heat",
            "Thermobaric rockets"
          ]
        ],
        "reviewed": "P35",
        "why": "Each launcher answers a different need: speed, reach or effect against cover."
      },
      {
        "type": "choice",
        "entryId": "rus-eq-tornado-g",
        "q": "Why does it matter that the crew fires a full salvo without leaving the cab?",
        "options": [
          "The crew is exposed for less time",
          "It doubles the range",
          "It removes the need to reload",
          "It lets the launcher fire while moving"
        ],
        "answer": 0,
        "hint": "What is dangerous about getting out after firing?",
        "why": "Automated fire control keeps the volume of fire while cutting the crew's exposure."
      },
      {
        "type": "scenario",
        "entryId": "rus-eq-tos",
        "situation": "The older tracked thermobaric launcher must engage dug-in infantry, but the enemy has anti-tank missiles and attack drones.",
        "q": "Why is the newer wheeled thermobaric launcher better placed?",
        "options": [
          "Its longer range keeps it outside most line-of-sight missiles",
          "It has thicker armour",
          "It fires only guided rockets",
          "It is crewed remotely"
        ],
        "answer": 0,
        "hint": "How close to the front must the older launcher go?",
        "why": "The older launcher reaches only about 6 km; the newer one's 20 km keeps it out of most anti-tank missile range."
      },
      {
        "type": "predict",
        "entryId": "rus-eq-iskander",
        "q": "Why use ballistic missiles and long-range rockets together in one strike?",
        "options": [
          "Rockets bring mass, missiles bring precision; together they overwhelm and hit key points",
          "Missiles guide the rockets in flight",
          "Rockets clear airspace for the missiles"
        ],
        "answer": 0,
        "hint": "What does each weapon do best?",
        "a": "Combining mass and precision lets Russia strike hard at operational depth.",
        "why": "Combining mass and precision lets Russia strike hard at operational depth."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-1-4",
    "topic": "russia",
    "level": 1,
    "order": 4,
    "title": "Precision: Mortars, Laser-Guided Shells and Drones",
    "objective": "After this lesson you can explain how Russia makes artillery precise, and why its reconnaissance drones are hard to counter.",
    "intro": "Most Russian fire is massed, but laser-guided shells and drones add precision. The drones are the artillery's eyes.",
    "entryIds": [
      "rus-eq-mortars",
      "rus-eq-krasnopol",
      "rus-eq-orlan"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "rus-eq-krasnopol",
        "q": "How does Russia's laser-guided shell find its target?",
        "options": [
          "It homes on a spot lit by a laser designator",
          "It uses satellite navigation only",
          "It uses its own radar",
          "It follows a wire"
        ],
        "answer": 0,
        "hint": "Something has to mark the target.",
        "why": "A drone or observer lights the target, and the shell steers onto the spot."
      },
      {
        "type": "choice",
        "entryId": "rus-eq-mortars",
        "q": "Why fit the battalion's 120mm mortar with a winch kit?",
        "options": [
          "The crew can bring the heavy mortar into action in under three minutes",
          "To fire on the move",
          "To double its range",
          "To fire it remotely"
        ],
        "answer": 0,
        "hint": "How heavy is the mortar, and how fast must it be ready?",
        "why": "A winch gets a heavy mortar into action quickly, giving the battalion its own fast high-angle fire."
      },
      {
        "type": "match",
        "entryId": "rus-eq-orlan",
        "q": "Russian reconnaissance drones often fly in groups. Match each need to the drone that meets it.",
        "pairs": [
          [
            "Find targets by day and night",
            "A drone with optical and thermal cameras"
          ],
          [
            "Jam or intercept enemy signals",
            "A drone carrying electronic warfare equipment"
          ],
          [
            "Reach far beyond the ground station",
            "A drone acting as a radio relay"
          ]
        ],
        "reviewed": "P35",
        "why": "Working as a group, the drones find, listen and relay, extending range to hundreds of kilometres."
      },
      {
        "type": "scenario",
        "entryId": "rus-eq-krasnopol",
        "situation": "GPS is heavily jammed, and a moving armoured vehicle must be hit with one round.",
        "q": "Why might a laser-guided shell still work when a GPS-guided one would not?",
        "options": [
          "It is guided by laser, which GPS jamming does not affect",
          "It is faster",
          "It is larger",
          "It needs no observer"
        ],
        "answer": 0,
        "hint": "Which signal is being jammed?",
        "why": "Laser guidance ignores GPS jamming, though it still needs a designator that can see the target."
      },
      {
        "type": "predict",
        "entryId": "rus-eq-orlan",
        "q": "Why are Russia's reconnaissance drones hard to deal with economically?",
        "options": [
          "They fly above most short-range air defence and are too cheap to justify expensive missiles",
          "They are invisible to radar",
          "They never land"
        ],
        "answer": 0,
        "hint": "Compare the price of the drone with the price of the missile.",
        "a": "Cheap, high-flying drones turn air defence into a losing exchange.",
        "why": "Cheap, high-flying drones turn air defence into a losing exchange."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-2-1",
    "topic": "russia",
    "level": 2,
    "order": 1,
    "title": "Drones and Sensors That Find Guns",
    "objective": "After this lesson you can explain how Russia pairs reconnaissance and strike drones, and why it uses both radars and passive sensors.",
    "intro": "Russia finds enemy guns with drones, radars and listening sensors, and strikes them with loitering munitions as well as artillery.",
    "entryIds": [
      "rus-org-rubicon",
      "rus-eq-lancet",
      "rus-eq-cb-radars",
      "rus-eq-penicillin"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "rus-eq-lancet",
        "q": "Put a loitering munition strike in order.",
        "steps": [
          "A loitering munition circles over the area",
          "A reconnaissance drone finds a high-value target",
          "The loitering munition receives the target data",
          "It dives onto the target"
        ],
        "why": "Reconnaissance and strike drones work as a pair, so moving guns and radars can be hit without artillery."
      },
      {
        "type": "choice",
        "entryId": "rus-org-rubicon",
        "q": "Why did Russia create a single centre for its drone units?",
        "options": [
          "To bring scattered drone efforts under one body and speed up innovation",
          "To replace the artillery",
          "To build drones for export",
          "To train aircraft pilots"
        ],
        "answer": 0,
        "hint": "What was the problem with many separate drone efforts?",
        "why": "One body for research, buying and operations joins reconnaissance and strike at the front line."
      },
      {
        "type": "match",
        "entryId": "rus-eq-cb-radars",
        "q": "Match each need to the sensor that meets it.",
        "pairs": [
          [
            "Locate enemy guns from their shells in flight",
            "An active counter-battery radar"
          ],
          [
            "Watch for vehicles and infantry far out",
            "A battlefield surveillance radar"
          ],
          [
            "Locate guns without giving off any signal",
            "Listening and thermal sensors"
          ]
        ],
        "reviewed": "P35",
        "why": "Radars are fast but give themselves away; passive sensors are quieter."
      },
      {
        "type": "scenario",
        "entryId": "rus-eq-penicillin",
        "situation": "The enemy uses anti-radiation missiles against radars.",
        "q": "Why is a listening and thermal sensor harder to target?",
        "options": [
          "It sends out no signal",
          "It is armoured",
          "It moves constantly",
          "It is very small"
        ],
        "answer": 0,
        "hint": "What do anti-radiation missiles home on?",
        "why": "It listens and looks rather than transmits, so there is nothing to home on."
      },
      {
        "type": "predict",
        "entryId": "rus-org-rubicon",
        "q": "What did the drone centre's success cost it?",
        "options": [
          "Its command posts and stores became priority targets, and fast growth weakened its recruiting",
          "It lost its funding",
          "Its drones were withdrawn"
        ],
        "answer": 0,
        "hint": "What does the enemy go after once a unit proves effective?",
        "a": "Success drew enemy long-range strikes, and rapid growth diluted the quality of its recruits.",
        "why": "Success drew enemy long-range strikes, and rapid growth diluted the quality of its recruits."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-2-2",
    "topic": "russia",
    "level": 2,
    "order": 2,
    "title": "Command and Fallback",
    "objective": "After this lesson you can explain how Russian artillery keeps firing when digital systems and satellite navigation fail.",
    "intro": "Russia's artillery command moves with the guns in armoured vehicles, and its crews still train on manual methods for when electronics fail.",
    "entryIds": [
      "rus-eq-c2-legacy",
      "rus-eq-1v198",
      "rus-ttp-manual-met",
      "rus-ttp-cb-killchain"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "rus-eq-c2-legacy",
        "q": "Match each vehicle to its role in the 1V12 complex.",
        "pairs": [
          [
            "1V13",
            "Battery fire control"
          ],
          [
            "1V14",
            "Battery command and observation"
          ],
          [
            "1V16",
            "Battalion fire direction"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "rus-ttp-manual-met",
        "q": "When satellite navigation is jammed, how do Russian crews orient a battery?",
        "options": [
          "By hand, with an optical aiming circle and compass",
          "By waiting for the signal to return",
          "From the drone's position",
          "From the counter-battery radar"
        ],
        "answer": 0,
        "hint": "What worked before satellites?",
        "why": "A simple optical instrument still orients the guns when the electronics cannot."
      },
      {
        "type": "choice",
        "entryId": "rus-eq-c2-legacy",
        "q": "On what chassis is the 1V17 complex for wheeled units built?",
        "options": [
          "BTR-60PB",
          "MT-LBu",
          "T-90",
          "BMP-3"
        ],
        "answer": 0,
        "why": "Its twin engines are hard to maintain.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "rus-ttp-manual-met",
        "situation": "Digital fire control fails during a mission.",
        "q": "What keeps the battery firing?",
        "options": [
          "Orient by hand with the aiming circle, and use local weather data from the met vehicle",
          "Wait for repairs",
          "Fire only by observer correction",
          "Move to another sector"
        ],
        "answer": 0,
        "hint": "What fallback do the crews train for?",
        "why": "Manual orientation and locally measured weather keep unguided fire accurate."
      },
      {
        "type": "predict",
        "entryId": "rus-ttp-manual-met",
        "q": "Why keep an old optical aiming circle in an automated army?",
        "options": [
          "Digital systems and satellite navigation can be jammed or fail",
          "It is more accurate than satellites",
          "It is required for parades"
        ],
        "answer": 0,
        "hint": "What happens to the guns if only the electronics can aim them?",
        "a": "Firing must continue in a jammed environment, so the manual method stays.",
        "why": "Firing must continue in a jammed environment, so the manual method stays."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "rus-4-1",
    "topic": "russia",
    "level": 4,
    "order": 1,
    "title": "Barrels, Shells and Allies",
    "objective": "After this lesson you can explain what limits Russia's mass fire, beyond the number of shells.",
    "intro": "Russian doctrine demands huge volumes of fire. That depends on cheap shells, on barrels that wear out, and on allies.",
    "entryIds": [
      "rus-sus-barrels",
      "rus-sus-ammunition",
      "rus-org-csto",
      "rus-les-loac"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "rus-sus-barrels",
        "q": "Why does Russia import high-grade chromium for its guns?",
        "options": [
          "Its own ore is low grade, and chromium lining makes barrels last longer",
          "It has no chromium at all",
          "For shell casings",
          "For radars"
        ],
        "answer": 0,
        "hint": "What does a chromium lining do for a barrel?",
        "why": "Chromium lining can triple barrel life, and home ore is low grade, so barrel output depends on imports."
      },
      {
        "type": "choice",
        "entryId": "rus-sus-ammunition",
        "q": "How does Russia afford to fire so many shells?",
        "options": [
          "State subsidies keep each shell cheap to make",
          "It fires only old stock",
          "It uses smaller calibres",
          "It fires only guided rounds"
        ],
        "answer": 0,
        "hint": "Who pays part of the cost?",
        "why": "Subsidies keep a 152mm shell under 100,000 roubles; reported imports from partners make up the shortfall."
      },
      {
        "type": "match",
        "entryId": "rus-org-csto",
        "q": "Match each aim of Russia's exercises with its allies to what is practised.",
        "pairs": [
          [
            "Allied units must fight under Russian command",
            "Bringing them into Russian command and control"
          ],
          [
            "Recent wars changed the threats",
            "Drills against drone swarms, jamming and attacks on supply routes"
          ],
          [
            "Deter outsiders",
            "A public show of unity and strength"
          ]
        ],
        "reviewed": "P35",
        "why": "The exercises share Russia's war experience with allies and send a political signal."
      },
      {
        "type": "scenario",
        "entryId": "rus-sus-barrels",
        "situation": "A battery has fired several thousand rounds per gun.",
        "q": "What happens to its guns?",
        "options": [
          "Barrels wear out, accuracy falls and bursts become likely",
          "Nothing until many more rounds",
          "Only the range improves",
          "The calibre changes"
        ],
        "answer": 0,
        "hint": "Every round wears the barrel a little.",
        "why": "Barrels last about 2,000 to 6,000 rounds; after that, accuracy and safety suffer."
      },
      {
        "type": "predict",
        "entryId": "rus-sus-barrels",
        "q": "Why is Russia's “wall of fire” limited by more than shells?",
        "options": [
          "Barrels wear out, only a few plants can make them, and they depend on imported chromium",
          "Gun crews refuse to fire more",
          "Shells cannot be transported"
        ],
        "answer": 0,
        "hint": "What part of the gun is used up as it fires?",
        "a": "Barrel wear and barrel production limit mass fire as much as ammunition does.",
        "why": "Barrel wear and barrel production limit mass fire as much as ammunition does."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kor-1-1",
    "topic": "south-korea",
    "level": 1,
    "order": 1,
    "title": "An Army Built to Win the Counter-Battery Fight",
    "objective": "After this lesson you can explain why South Korea's artillery puts counter-battery fire first, and how it survives the reply.",
    "intro": "Seoul lies within range of thousands of North Korean guns and rocket launchers. South Korea's artillery is built first of all to silence them.",
    "entryIds": [
      "kor-doc-history",
      "kor-doc-counterbattery",
      "kor-org-echelons",
      "kor-org-fso"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kor-doc-counterbattery",
        "q": "What is the first wartime priority of South Korea's artillery?",
        "options": [
          "Counter-battery fire, to silence enemy guns before they hit cities",
          "Close support to infantry",
          "Deep strikes on airfields",
          "Coastal defence"
        ],
        "answer": 0,
        "hint": "What threatens millions of civilians from the first minute of a war?",
        "why": "Seoul lies within range of massed enemy guns, so silencing them comes first."
      },
      {
        "type": "order",
        "entryId": "kor-doc-counterbattery",
        "q": "Put South Korea's shoot-and-scoot cycle in order.",
        "steps": [
          "A radar computes the enemy firing point",
          "Firing data goes digitally to the guns",
          "Guns leave hardened shelters for surveyed firing points",
          "They fire a burst and move before return fire arrives"
        ],
        "why": "Both sides have mapped each other's fixed sites, so speed and hardened shelters are the protection."
      },
      {
        "type": "choice",
        "entryId": "kor-org-echelons",
        "q": "Why did South Korea give each infantry brigade its own artillery battalion?",
        "options": [
          "So each brigade can fight on its own",
          "To cut the number of guns",
          "To replace corps artillery",
          "To free guns for export"
        ],
        "answer": 0,
        "hint": "What can a brigade do with its own guns that it could not before?",
        "why": "Independent brigades with their own direct support artillery can fight without waiting for division."
      },
      {
        "type": "scenario",
        "entryId": "kor-doc-history",
        "situation": "A learner assumes artillery is only a supporting arm everywhere.",
        "q": "Why is that not so in South Korea?",
        "options": [
          "Its artillery is a strategic deterrent, protecting Seoul from massed enemy fire",
          "Korea has no infantry",
          "All its artillery is missiles",
          "Its artillery only defends the coast"
        ],
        "answer": 0,
        "hint": "What lies within range of the enemy's guns?",
        "why": "The Korean War left a lasting rule: never again be outgunned on the ground."
      },
      {
        "type": "predict",
        "entryId": "kor-org-fso",
        "q": "Why does South Korea organise its fire support liaison the same way as its ally?",
        "options": [
          "Matching roles and procedures make combined operations smooth",
          "It is cheaper to train",
          "It removes the need for observers"
        ],
        "answer": 0,
        "hint": "Who does South Korea expect to fight alongside?",
        "a": "Same roles mean requests and coordination work across the alliance without translation of procedures.",
        "why": "Same roles mean requests and coordination work across the alliance without translation of procedures."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kor-1-2",
    "topic": "south-korea",
    "level": 1,
    "order": 2,
    "title": "Radars, Fire Direction and Networks",
    "objective": "After this lesson you can explain how South Korea finds enemy guns, computes fire and shares one picture with its ally.",
    "intro": "Radars find the enemy gun, computers work out the reply, and networks give every headquarters the same picture.",
    "entryIds": [
      "kor-eq-tpq74k",
      "kor-eq-btcs",
      "kor-eq-atcis",
      "kor-eq-jfos"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kor-eq-tpq74k",
        "q": "Why does South Korea run weapon-locating radars around the clock?",
        "options": [
          "To warn residents within seconds and find the firing point for immediate return fire",
          "To guide its own aircraft",
          "To track the weather",
          "To jam enemy radios"
        ],
        "answer": 0,
        "hint": "What do the people near the border need, and what do the guns need?",
        "why": "Constant radar watch gives a short warning to civilians and the data for an immediate reply."
      },
      {
        "type": "match",
        "entryId": "kor-eq-atcis",
        "q": "Match each need to the system that meets it.",
        "pairs": [
          [
            "Compute firing data for a battalion's guns",
            "The battalion fire direction computer"
          ],
          [
            "One picture of the whole army's situation",
            "The army command network"
          ],
          [
            "One counter-fire picture shared with an ally",
            "A joint fires system linked to the ally's"
          ]
        ],
        "reviewed": "P35",
        "why": "Each level needs its own tool, and the top one links two national systems."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-btcs",
        "q": "Why does the battalion fire direction computer still print on paper?",
        "options": [
          "To keep a record if digital systems fail",
          "To print maps",
          "To send messages",
          "For training only"
        ],
        "answer": 0,
        "hint": "What survives when the screen goes dark?",
        "why": "A paper record is a simple backup in harsh conditions."
      },
      {
        "type": "scenario",
        "entryId": "kor-eq-jfos",
        "situation": "An enemy gun is located. Both a South Korean howitzer battalion and an allied rocket battery are in range.",
        "q": "What does the combined fires system do?",
        "options": [
          "Gives the target to the best weapon of either nation and deconflicts the airspace",
          "Fires every weapon in range at once",
          "Waits for a voice call",
          "Sends it to the nearest unit only"
        ],
        "answer": 0,
        "hint": "Two nations' weapons, one airspace: what must be decided?",
        "why": "A shared picture lets the allies pick the best shooter and keep their fires from colliding."
      },
      {
        "type": "predict",
        "entryId": "kor-eq-tpq74k",
        "q": "Why did South Korea build its own radar when an imported one worked?",
        "options": [
          "To remove dependence on foreign supply for its most critical sensor",
          "Imported radars were banned",
          "Its own radar is cheaper to run"
        ],
        "answer": 0,
        "hint": "What happens if spare parts must come from abroad in a crisis?",
        "a": "Home production means faster repairs and upgrades, with no foreign supply risk.",
        "why": "Home production means faster repairs and upgrades, with no foreign supply risk."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kor-1-3",
    "topic": "south-korea",
    "level": 1,
    "order": 3,
    "title": "Self-Propelled Guns, Truck Guns and Mortars",
    "objective": "After this lesson you can explain how South Korea's guns survive counter-battery fire, and why it automates and recycles them.",
    "intro": "South Korea's guns are built to get in and out of action fast. It is automating them as conscripts become fewer, and turning old guns into mobile ones.",
    "entryIds": [
      "kor-eq-k9",
      "kor-eq-k9a2",
      "kor-eq-k10",
      "kor-eq-k105ht",
      "kor-eq-ksm120"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "kor-eq-k9",
        "q": "Match each need to the feature of South Korea's self-propelled gun that meets it.",
        "pairs": [
          [
            "Hit the target with several rounds at the same moment",
            "Rounds fired on different paths to land together"
          ],
          [
            "Fire without waiting for a survey team",
            "Its own inertial navigation"
          ],
          [
            "Escape the enemy's reply",
            "It stops, fires within a minute and moves off in 30 seconds"
          ]
        ],
        "reviewed": "P35",
        "why": "Speed into and out of action is its protection against counter-battery fire."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-k9a2",
        "q": "Why automate the gun's turret?",
        "options": [
          "Fewer crew are needed as conscripts become fewer, and the rate of fire rises",
          "To change its calibre",
          "To put it on wheels",
          "To let it fire rockets"
        ],
        "answer": 0,
        "hint": "What is happening to the number of young men available to serve?",
        "why": "Automation answers a shrinking conscript pool and fires faster."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-k10",
        "q": "Why does the ammunition vehicle dock a conveyor to the gun?",
        "options": [
          "Guns are rearmed under fire or in contaminated areas without crews going outside",
          "It lets the gun fire while reloading",
          "It replaces ammunition trucks",
          "It is the only way to lift 155mm shells"
        ],
        "answer": 0,
        "hint": "Where would the crew be at risk while reloading?",
        "why": "Rearming under armour protects crews from fire and contamination."
      },
      {
        "type": "scenario",
        "entryId": "kor-eq-k105ht",
        "situation": "Infantry brigades need mobile guns, and the army holds large stocks of 105mm shells and old towed-gun barrels.",
        "q": "What did South Korea do?",
        "options": [
          "Put the old 105mm guns on trucks with digital fire control",
          "Bought new 155mm towed guns",
          "Kept the old heavy mortars",
          "Scrapped the 105mm stock"
        ],
        "answer": 0,
        "hint": "How can old guns be made fast and digital?",
        "why": "The truck gun fires within a minute and moves in 30 seconds, against about ten minutes to set up a towed gun."
      },
      {
        "type": "predict",
        "entryId": "kor-eq-ksm120",
        "q": "Why does the tracked 120mm mortar have a lifter for its bombs?",
        "options": [
          "120mm bombs are heavy; lifting them by hand quickly tires the crew",
          "The crew is too small to reach the muzzle",
          "It makes the bombs fly further"
        ],
        "answer": 0,
        "hint": "What happens to a crew lifting heavy bombs for minutes on end?",
        "a": "The lifter lets a crew of four keep up a high rate of fire.",
        "why": "The lifter lets a crew of four keep up a high rate of fire."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kor-1-4",
    "topic": "south-korea",
    "level": 1,
    "order": 4,
    "title": "Rockets, the Artillery-Killer Missile and Drones",
    "objective": "After this lesson you can explain how South Korea attacks guns hidden in tunnels and launchers that move after firing.",
    "intro": "North Korean guns hide in tunnels and launchers move after firing. South Korea answers with mixed rocket pods, a tunnel-busting missile and loitering munitions.",
    "entryIds": [
      "kor-eq-chunmoo",
      "kor-eq-ktssm",
      "kor-eq-warmate",
      "kor-les-trends"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "kor-eq-chunmoo",
        "q": "South Korea's launcher can mix rocket pods. Match each need to the pod that meets it.",
        "pairs": [
          [
            "Saturate an area close in",
            "Many small unguided rockets"
          ],
          [
            "Hit a precise point about 80 km away",
            "Large guided rockets"
          ],
          [
            "Use the rocket stocks of an allied launcher",
            "Pods that take the ally's munitions"
          ]
        ],
        "reviewed": "P35",
        "why": "Mixed pods let one launcher switch between area fire and precision."
      },
      {
        "type": "scenario",
        "entryId": "kor-eq-ktssm",
        "situation": "An enemy gun rolls out of a mountain tunnel, fires, and rolls back behind blast doors.",
        "q": "Which weapon is built for this?",
        "options": [
          "A fast ballistic missile with a thermobaric warhead aimed at the tunnel mouth",
          "A self-propelled gun firing extended-range shells",
          "A truck-mounted 105mm gun",
          "A 120mm mortar"
        ],
        "answer": 0,
        "hint": "The gun is back behind blast doors before a shell could arrive.",
        "why": "The missile can collapse the tunnel without hitting the gun directly."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-warmate",
        "q": "Why does a loitering munition need to stay in the air for a long time?",
        "options": [
          "It hunts launchers that moved after firing",
          "It must wait for daylight",
          "It refuels in flight",
          "It must wait for a pilot to take over"
        ],
        "answer": 0,
        "hint": "Where is the launcher once it has fired?",
        "why": "Long endurance lets it search for targets that have moved."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-ktssm",
        "q": "What problem does the tunnel-busting missile solve?",
        "options": [
          "Guns that fire from hardened tunnels and roll back before a shell can reply",
          "Warships near the coast",
          "Aircraft over the capital",
          "Enemy radars"
        ],
        "answer": 0,
        "hint": "How long is the gun outside its shelter?",
        "why": "It reaches a target that tube artillery cannot hit in time."
      },
      {
        "type": "predict",
        "entryId": "kor-eq-warmate",
        "q": "Why add loitering munitions when radars already locate enemy launchers?",
        "options": [
          "Radar positions go stale once a launcher moves; a loitering munition can find it again",
          "Radars cannot see launchers",
          "Loitering munitions are cheaper than radars"
        ],
        "answer": 0,
        "hint": "What does the radar give you, and how long is it true?",
        "a": "A loitering munition turns an old position into a new search.",
        "why": "A loitering munition turns an old position into a new search."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ukr-1-1",
    "topic": "ukraine",
    "level": 1,
    "order": 1,
    "title": "Outgunned: Structure for a Long War",
    "objective": "After this lesson you can explain how Ukraine organised its army and artillery to fight a larger enemy.",
    "intro": "Ukraine could not match Russia's mass of guns and shells. It reorganised into corps and put artillery groups inside its brigades.",
    "entryIds": [
      "ukr-doc-baseline",
      "ukr-les-lessons",
      "ukr-org-corps",
      "ukr-org-bag"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "ukr-doc-baseline",
        "q": "By mid-2022 Russia was firing about ten times as many shells. What did Ukraine seek instead of matching that mass?",
        "options": [
          "Precision, digital links and agile command",
          "More fixed defensive sites",
          "Larger batteries in one place",
          "Longer barrages"
        ],
        "answer": 0,
        "hint": "If you cannot fire more, what can you do better?",
        "why": "Unable to match mass, Ukraine chose precision, digital integration and agile command.",
        "reviewedP36": true
      },
      {
        "type": "choice",
        "entryId": "ukr-org-corps",
        "q": "Why did Ukraine build corps but skip divisions?",
        "options": [
          "It lacked trained staff to build corps, division and brigade headquarters all at once",
          "Divisions are too small",
          "Corps need fewer staff than divisions",
          "Brigades could not be grouped any other way"
        ],
        "answer": 0,
        "hint": "What does every new headquarters need?",
        "why": "Trained staff were the limit, so Ukraine built the level it needed most above the brigades."
      },
      {
        "type": "match",
        "entryId": "ukr-org-corps",
        "q": "Match each service to its number of corps.",
        "pairs": [
          [
            "Ground Forces",
            "13"
          ],
          [
            "Air Assault Forces",
            "2"
          ],
          [
            "National Guard",
            "2"
          ],
          [
            "Marines",
            "1"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "ukr-org-bag",
        "situation": "A brigade commander is fighting an enemy battalion in contact.",
        "q": "Who plans fires and routes days ahead?",
        "options": [
          "The corps headquarters above the brigades",
          "The brigade commander alone",
          "The battery commander",
          "Each gun crew"
        ],
        "answer": 0,
        "hint": "Who has time to look beyond today's fight?",
        "why": "A brigade is consumed by the close fight; someone above it must synchronise fires and logistics over days."
      },
      {
        "type": "predict",
        "entryId": "ukr-org-bag",
        "q": "How does organising artillery across a corps help Ukraine's fire mission software?",
        "options": [
          "It gives the software a large pool of guns across many brigades to choose from",
          "It lets each brigade keep its guns to itself",
          "It removes the need for drones"
        ],
        "answer": 0,
        "hint": "What does the software need in order to pick the best shooter?",
        "a": "The more guns it can see, the better the shooter it can choose.",
        "why": "The more guns it can see, the better the shooter it can choose."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ukr-1-2",
    "topic": "ukraine",
    "level": 1,
    "order": 2,
    "title": "The Digital Kill Chain",
    "objective": "After this lesson you can explain how Ukraine's software links sensors to guns and drones, and why that matters for survival.",
    "intro": "Ukraine joined drones, radars and guns through shared software. A hidden single gun can now join a massed strike.",
    "entryIds": [
      "ukr-eq-delta",
      "ukr-eq-gisarta",
      "ukr-eq-kropyva",
      "ukr-ttp-sensors"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "ukr-eq-gisarta",
        "q": "Match each need to the kind of tool Ukraine uses for it.",
        "pairs": [
          [
            "Everyone sees the same picture of the battle",
            "A shared, cloud-based situation map"
          ],
          [
            "Pick the best shooter for a new target",
            "Fire mission software that weighs position, ammunition and chance of success"
          ],
          [
            "Work out the firing data at the gun",
            "A ballistic calculator"
          ]
        ],
        "reviewed": "P35",
        "why": "Each tool handles one step; together they turn a sighting into a strike in seconds."
      },
      {
        "type": "order",
        "entryId": "ukr-eq-gisarta",
        "q": "Put a software-run fire mission in order.",
        "steps": [
          "A drone or observer reports a target",
          "The software checks position, ammunition and chance of success",
          "It assigns the best available shooter",
          "The gun fires and moves"
        ],
        "why": "Layers of manual approval are skipped, so mission time falls from tens of minutes to under a minute (reported)."
      },
      {
        "type": "choice",
        "entryId": "ukr-eq-delta",
        "q": "What holds the situation map's many apps together?",
        "options": [
          "A shared data model with documented interfaces",
          "A single supplier",
          "One radio network",
          "A paper map"
        ],
        "answer": 0,
        "hint": "What lets one app fail without breaking the picture?",
        "why": "The data model, not any single app, holds the system together."
      },
      {
        "type": "scenario",
        "entryId": "ukr-ttp-sensors",
        "situation": "A drone spots one target 6 km away and another, armoured, 25 km away.",
        "q": "How are they usually split?",
        "options": [
          "A small attack drone for the near one, a 155mm gun for the far one",
          "Both to 155mm guns",
          "Both to small attack drones",
          "Both to rockets"
        ],
        "answer": 0,
        "hint": "What is the cheapest way to hit something close?",
        "why": "Small drones are the cheapest strike within about 10 km; deeper, armoured targets go to guns."
      },
      {
        "type": "predict",
        "entryId": "ukr-ttp-sensors",
        "q": "Why does Ukraine deploy decoy radars?",
        "options": [
          "Emitting radars are found and attacked; decoys draw strikes away from the real ones",
          "Decoys are cheaper to run than real radars",
          "Decoys detect drones"
        ],
        "answer": 0,
        "hint": "What happens to a radar once it starts transmitting?",
        "a": "Deception and short emission windows keep scarce radars alive.",
        "why": "Deception and short emission windows keep scarce radars alive."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ukr-1-3",
    "topic": "ukraine",
    "level": 1,
    "order": 3,
    "title": "Precision, Survival and Supply",
    "objective": "After this lesson you can explain why Ukraine values precision rounds and fast guns, and what limits its ammunition supply.",
    "intro": "Every Ukrainian firing draws a reply. Precision rounds and guns that move quickly reduce exposure, and home production reduces dependence.",
    "entryIds": [
      "ukr-eq-sfm",
      "ukr-ttp-drone-drop",
      "ukr-ttp-roving-gun",
      "ukr-sus-industry",
      "ukr-les-chmr"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "ukr-eq-sfm",
        "q": "Match each round to how its submunitions descend.",
        "pairs": [
          [
            "SMArt 155",
            "Parachute"
          ],
          [
            "BONUS MkII",
            "Winglets, spinning"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "ukr-ttp-roving-gun",
        "q": "What did simulations find matters most for a gun's survival?",
        "options": [
          "Cutting the time it is exposed",
          "Longer range",
          "Heavier armour",
          "Larger batteries"
        ],
        "answer": 0,
        "hint": "Is distance or time the better protection?",
        "why": "Speed into and out of action beats standoff."
      },
      {
        "type": "scenario",
        "entryId": "ukr-ttp-roving-gun",
        "situation": "A towed gun needs about 100 seconds to move after firing. The enemy can strike back in under a minute.",
        "q": "What is likely?",
        "options": [
          "The gun is hit before it moves",
          "Nothing: its range protects it",
          "The enemy gives up",
          "The gun outranges the reply"
        ],
        "answer": 0,
        "hint": "Compare the two times.",
        "why": "When the enemy closes its kill chain in under a minute, a gun that needs 100 seconds to move is likely to be hit; this is why Ukraine values guns that fire and move within seconds."
      },
      {
        "type": "choice",
        "entryId": "ukr-sus-industry",
        "q": "What still limits Ukraine's assembly of complete rounds?",
        "options": [
          "A global shortage of imported explosives",
          "A lack of shell casings",
          "A lack of factories",
          "A lack of gun crews"
        ],
        "answer": 0,
        "hint": "Casings are now made at home; what is still imported?",
        "why": "Home-made casings cut dependence, but the explosive filling still comes from abroad."
      },
      {
        "type": "predict",
        "entryId": "ukr-eq-sfm",
        "q": "Why do sensor-fused rounds suit a force that is outgunned?",
        "options": [
          "A few rounds can kill armour that would take hundreds of unguided shells, and every firing risks a reply",
          "They are cheaper than ordinary shells",
          "They need no gun"
        ],
        "answer": 0,
        "hint": "Count the firings, and the risk each one carries.",
        "a": "Fewer firings for the same effect means fewer chances for the enemy to find the gun.",
        "why": "Fewer firings for the same effect means fewer chances for the enemy to find the gun."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "chn-1-1",
    "topic": "china",
    "level": 1,
    "order": 1,
    "title": "A Joint Army Built for System Destruction",
    "objective": "After this lesson you can explain how China organises for joint war and why it aims to paralyse an enemy's systems.",
    "intro": "China reorganised its forces around joint theatre commands. Its doctrine aims to break the links in an enemy's force rather than wear it down.",
    "entryIds": [
      "chn-org-reform",
      "chn-org-group-army",
      "chn-org-amphib",
      "chn-doc-system-destruction"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "chn-org-reform",
        "q": "Why did China replace its military regions with joint theatre commands?",
        "options": [
          "Joint war needs one commander per theatre over all services",
          "To halve the size of the army",
          "To let each service fight its own war",
          "To move forces abroad"
        ],
        "answer": 0,
        "hint": "Who commands the army, navy and air force in one fight?",
        "why": "Services now train and equip; the theatres fight joint operations."
      },
      {
        "type": "match",
        "entryId": "chn-org-group-army",
        "q": "Match each task to the level of artillery that does it.",
        "pairs": [
          [
            "Tactical fire for a brigade, out to about 30 km",
            "The brigade's own howitzers and mortars"
          ],
          [
            "Deep strike for the whole group army",
            "The group army's artillery brigade, with long-range rockets and heavy guns"
          ]
        ],
        "reviewed": "P35",
        "why": "Brigades fight on their own; the group army keeps the long-range weapons."
      },
      {
        "type": "order",
        "entryId": "chn-doc-system-destruction",
        "q": "Put the steps of China's system-destruction strike in order.",
        "steps": [
          "Find the enemy's key nodes",
          "Cyber and electronic attack blinds their sensors",
          "Long-range artillery and missiles destroy the isolated nodes"
        ],
        "why": "Blind first, then strike: the aim is paralysis, not attrition."
      },
      {
        "type": "scenario",
        "entryId": "chn-org-amphib",
        "situation": "Brigades must land on a defended beach.",
        "q": "What fire support do China's amphibious brigades bring?",
        "options": [
          "Their own amphibious howitzers and rocket launchers",
          "Only naval gunfire",
          "None until the beach is secure",
          "Only aircraft"
        ],
        "answer": 0,
        "hint": "When is a landing force most vulnerable?",
        "why": "The beach assault is the most dangerous phase, so the brigades carry their own artillery ashore."
      },
      {
        "type": "predict",
        "entryId": "chn-doc-system-destruction",
        "q": "Why strike an enemy's systems rather than its troops?",
        "options": [
          "Breaking key links in command, sensors and fires can paralyse a force faster and more cheaply",
          "Troops are too hard to find",
          "Systems are easier to rebuild"
        ],
        "answer": 0,
        "hint": "What does a modern force depend on to fight?",
        "a": "A force depends on linked command, sensors, fires and support; break the links and it cannot fight.",
        "why": "A force depends on linked command, sensors, fires and support; break the links and it cannot fight."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "chn-1-2",
    "topic": "china",
    "level": 1,
    "order": 2,
    "title": "Sensing and Precise Shells",
    "objective": "After this lesson you can explain how China links sensors to weapons, and how its guided shells trade range for punch.",
    "intro": "China's command network pairs each target with the best weapon. Its guided shells trade range against the size of the charge.",
    "entryIds": [
      "chn-org-ssf-icp",
      "chn-eq-sensors",
      "chn-eq-guided-shells"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "chn-org-ssf-icp",
        "q": "What does China's integrated command network do for artillery?",
        "options": [
          "Pairs each target with the best weapon across the services",
          "Builds guns",
          "Trains crews",
          "Moves ammunition"
        ],
        "answer": 0,
        "hint": "A target is found: who decides which weapon hits it?",
        "why": "It links observers, radars, drones and batteries, and can give a target to a gun, a missile or an aircraft."
      },
      {
        "type": "choice",
        "entryId": "chn-eq-sensors",
        "q": "Why does China send counter-battery radar data straight to the guns?",
        "options": [
          "To strike enemy guns before they move",
          "To save radio time for other users",
          "To train the gun crews",
          "To keep the radar hidden"
        ],
        "answer": 0,
        "hint": "How long does an enemy gun stay after firing?",
        "why": "Fast radar-to-gun data aims to catch enemy guns before they move."
      },
      {
        "type": "match",
        "entryId": "chn-eq-guided-shells",
        "q": "Match each need to the kind of guided shell that meets it.",
        "pairs": [
          [
            "Reach a large fixed target up to about 100 km away",
            "A light, satellite-guided, rocket-assisted shell"
          ],
          [
            "Kill a moving vehicle with one shot",
            "A laser-homing shell"
          ],
          [
            "Hit a point with no one marking it",
            "A satellite-guided, fire-and-forget shell"
          ]
        ],
        "reviewed": "P35",
        "why": "Each guidance method suits a different target: fixed or moving, marked or not."
      },
      {
        "type": "scenario",
        "entryId": "chn-eq-guided-shells",
        "situation": "The target is a hardened bunker 30 km away, and a laser designator can see it.",
        "q": "Which shell fits better?",
        "options": [
          "The laser-homing shell, with its heavier charge",
          "The long-range satellite-guided shell, for its range",
          "Unguided high explosive only",
          "None"
        ],
        "answer": 0,
        "hint": "Which shell carries more explosive, and can the target be marked?",
        "why": "The long-range shell's charge is small and its accuracy is about 40 m (estimated); a marked bunker needs a heavier, laser-guided round."
      },
      {
        "type": "predict",
        "entryId": "chn-eq-guided-shells",
        "q": "Why is China's 100 km guided shell so light in explosive?",
        "options": [
          "Much of its volume holds rocket fuel and guidance, leaving a small charge",
          "It is made of light alloys",
          "It is meant only for training"
        ],
        "answer": 0,
        "hint": "What else must fit inside the shell to reach 100 km?",
        "a": "Range costs payload: fuel and guidance take the space the explosive would use.",
        "why": "Range costs payload: fuel and guidance take the space the explosive would use."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "chn-1-3",
    "topic": "china",
    "level": 1,
    "order": 3,
    "title": "Guns, Rockets and People",
    "objective": "After this lesson you can explain why China chose its truck gun and long-range launcher, and what limits its army most.",
    "intro": "China has fielded new guns and long-range launchers quickly. Its own assessments say training its people is the harder task.",
    "entryIds": [
      "chn-eq-pcl181",
      "chn-eq-plz05",
      "chn-eq-phl191",
      "chn-eq-tactical",
      "chn-les-human"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "chn-eq-phl191",
        "q": "China's long-range launcher can carry different pods. Match each load to its reach.",
        "pairs": [
          [
            "Ten large rockets",
            "About 150 km"
          ],
          [
            "Eight guided rockets",
            "About 350 km"
          ],
          [
            "Two tactical ballistic missiles",
            "About 500 km"
          ]
        ],
        "reviewed": "P35",
        "why": "The further the reach, the fewer and larger the munitions in each pod."
      },
      {
        "type": "choice",
        "entryId": "chn-eq-pcl181",
        "q": "Why does China's truck-mounted howitzer suit its high mountain borders?",
        "options": [
          "At 25 tons it handles mountain roads and weak bridges",
          "It is tracked",
          "It fires only rockets",
          "It needs no crew"
        ],
        "answer": 0,
        "hint": "What do mountain roads and old bridges not allow?",
        "why": "Light enough for roads and bridges where tracked guns struggle."
      },
      {
        "type": "choice",
        "entryId": "chn-eq-plz05",
        "q": "What did the PLZ-05 change in PLA artillery calibre?",
        "options": [
          "From Soviet 152mm to NATO 155mm",
          "From 105mm to 122mm",
          "From 155mm to 203mm",
          "Nothing"
        ],
        "answer": 0,
        "why": "It fires the WS-35B to about 100 km.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "chn-les-human",
        "situation": "A major must run infantry, armour, artillery and air defence in one battalion.",
        "q": "Which concern does China's top military leadership record?",
        "options": [
          "Some commanders cannot judge the situation or make decisions",
          "Too few vehicles",
          "Too much ammunition",
          "No radios"
        ],
        "answer": 0,
        "hint": "Is the problem the equipment, or the people using it?",
        "why": "Its own assessments say hardware has outrun the training of commanders."
      },
      {
        "type": "predict",
        "entryId": "chn-eq-phl191",
        "q": "Why would China use its long-range launcher rather than ballistic missiles across the Taiwan Strait?",
        "options": [
          "It gives high-volume precision fire more cheaply, without risking aircraft",
          "Missiles cannot reach that far",
          "The launcher is harder to see"
        ],
        "answer": 0,
        "hint": "Compare the cost of a rocket with a ballistic missile.",
        "a": "From the coast it reaches across the Strait without spending costlier missiles or exposing aircraft.",
        "why": "From the coast it reaches across the Strait without spending costlier missiles or exposing aircraft."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "jpn-1-1",
    "topic": "japan",
    "level": 1,
    "order": 1,
    "title": "Fires for Island Defence, and the Rules",
    "objective": "After this lesson you can explain how Japan brings fire to a landing force, and the legal conditions that govern its use of force.",
    "intro": "Japan plans to defend and retake remote islands, often alongside allies. Strict conditions set by its government govern when it may use force at all.",
    "entryIds": [
      "jpn-trn-ardb-jtac",
      "jpn-ttp-allied-fires",
      "jpn-ttp-three-conditions"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "jpn-trn-ardb-jtac",
        "q": "Which US unit trains live with the ARDB’s joint terminal attack controllers?",
        "options": [
          "The Marine Corps 5th Air Naval Gunfire Liaison Company",
          "The 1st Multi-Domain Task Force",
          "The 75th Ranger Regiment",
          "The 18th Field Artillery Brigade"
        ],
        "answer": 0,
        "why": "The 2026 training linked ARDB controllers with ANGLICO.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "jpn-ttp-allied-fires",
        "q": "Before Japanese and allied units fire together, what must they agree?",
        "options": [
          "Common fire support coordinating measures",
          "One shared gun type",
          "A single ammunition stock",
          "One language"
        ],
        "answer": 0,
        "hint": "What stops two nations' shells landing on each other's troops?",
        "why": "Agreed measures, set before a crisis, prevent fratricide."
      },
      {
        "type": "order",
        "entryId": "jpn-ttp-three-conditions",
        "q": "Japan may use force only if three conditions are met. Put them in the order they are tested.",
        "steps": [
          "An armed attack has occurred against Japan, or against a close partner and threatens Japan's survival",
          "There is no other appropriate means to repel it",
          "Force is limited to the minimum necessary"
        ],
        "why": "All three must be met, and they shape how Japan plans long-range fires."
      },
      {
        "type": "scenario",
        "entryId": "jpn-ttp-three-conditions",
        "situation": "An adversary is preparing missiles for launch, but no armed attack has yet occurred.",
        "q": "Can Japan use its counterstrike capability?",
        "options": [
          "No: an armed attack must have begun",
          "Yes, pre-emptively",
          "Yes, if the targets are military",
          "Yes, if the missiles are aimed at Japan"
        ],
        "answer": 0,
        "hint": "What does the first condition require to have happened already?",
        "why": "Counterstrike may be used only after an armed attack has begun; pre-emptive strike is not permitted."
      },
      {
        "type": "predict",
        "entryId": "jpn-trn-ardb-jtac",
        "q": "Why does Japan's amphibious brigade keep its own controllers for air and naval fire?",
        "options": [
          "In the first hours of a landing there is little heavy artillery ashore, so it depends on air and naval fire",
          "Its artillery cannot fire at night",
          "Aircraft are cheaper than guns"
        ],
        "answer": 0,
        "hint": "What fire support is available before the guns come ashore?",
        "a": "Its own controllers let the landing force call air and naval fire from the start (analysis).",
        "why": "Its own controllers let the landing force call air and naval fire from the start (analysis)."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "jpn-1-2",
    "topic": "japan",
    "level": 1,
    "order": 2,
    "title": "Guns, Shells and Supply",
    "objective": "After this lesson you can explain what Japan's ban on cluster munitions means for its gunners, and how it keeps tracked guns supplied.",
    "intro": "Japan has given up cluster munitions, and it supplies its tracked guns with armoured ammunition vehicles.",
    "entryIds": [
      "jpn-eq-type19",
      "jpn-eq-mortars",
      "jpn-eq-vulcano",
      "jpn-pol-cluster",
      "jpn-eq-type99-arv"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "jpn-pol-cluster",
        "q": "Why did Japan destroy all its cluster munitions?",
        "options": [
          "It joined the international treaty that bans them",
          "They had expired",
          "They were too heavy to move",
          "Its guns could not fire them"
        ],
        "answer": 0,
        "hint": "What did Japan sign up to?",
        "why": "As a party to the Convention on Cluster Munitions, Japan destroyed its whole stockpile and kept none."
      },
      {
        "type": "match",
        "entryId": "jpn-pol-cluster",
        "q": "Match each figure to what it counts.",
        "pairs": [
          [
            "14,011",
            "Cluster munitions destroyed"
          ],
          [
            "Over 2 million",
            "Submunitions inside them"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "jpn-eq-type99-arv",
        "situation": "A tracked self-propelled battery is firing heavily in snow, under shellfire, far from the depot.",
        "q": "What resupplies it in position?",
        "options": [
          "Its armoured, tracked ammunition vehicle, passing rounds by conveyor",
          "Unarmoured trucks by night",
          "Helicopters only",
          "Nothing: it withdraws to reload"
        ],
        "answer": 0,
        "hint": "What can reach a tracked gun across the same ground, under fire?",
        "why": "Armoured resupply keeps tracked guns firing without going back to the depot."
      },
      {
        "type": "choice",
        "entryId": "jpn-eq-type99-arv",
        "q": "Which US vehicle does the same job?",
        "options": [
          "M992 FAASV",
          "M1089 wrecker",
          "M88A2 HERCULES",
          "M985 HEMTT"
        ],
        "answer": 0,
        "why": "Both pass rounds to the gun under armour.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "jpn-pol-cluster",
        "q": "What does giving up cluster munitions mean for Japanese gunners facing area targets?",
        "options": [
          "No cluster shells: they rely on high explosive, guided rounds and other weapons",
          "They can fire only at point targets",
          "They use mortars instead of guns"
        ],
        "answer": 0,
        "hint": "What is left once cluster shells are gone?",
        "a": "Area targets must be handled with unitary high explosive, guided rounds and other weapons.",
        "why": "Area targets must be handled with unitary high explosive, guided rounds and other weapons."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "jpn-1-3",
    "topic": "japan",
    "level": 1,
    "order": 3,
    "title": "Find, Compute and Train",
    "objective": "After this lesson you can explain how Japan's digital fire network handles targets, and why its gunners still learn manual methods.",
    "intro": "Japan's own digital network passes targets from radars and observers to the best battery. Its artillery school teaches the gunnery behind it.",
    "entryIds": [
      "jpn-eq-jtps-p16",
      "jpn-eq-fccs",
      "jpn-ttp-tfd",
      "jpn-trn-fuji"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "jpn-eq-fccs",
        "q": "What does Japan's digital fire network do with a target?",
        "options": [
          "Checks it against friendly positions, ranks it, and sends it to the best-placed battery",
          "Prints it for the commander",
          "Passes it on by voice",
          "Stores it for later"
        ],
        "answer": 0,
        "hint": "Who should fire, and is it safe?",
        "why": "Digital processing removes the delays and errors of passing targets by voice."
      },
      {
        "type": "order",
        "entryId": "jpn-ttp-tfd",
        "q": "Put the digital fire direction steps in order.",
        "steps": [
          "The fire direction officer enters the round, fuse and target",
          "The system takes the battery position from inertial navigation",
          "It computes firing data with weather, wind and propellant temperature",
          "It sends elevation and direction to each gun"
        ],
        "why": "Digital computation speeds the first round and lets dispersed guns mass on one point."
      },
      {
        "type": "scenario",
        "entryId": "jpn-eq-jtps-p16",
        "situation": "Enemy mortar bombs are landing near a Japanese battery.",
        "q": "What does the radar do with the firing point it locates?",
        "options": [
          "Sends it through the fire network to cue counter-battery fire",
          "Stores it for after-action review",
          "Passes it by voice to the infantry only",
          "Nothing: it only warns"
        ],
        "answer": 0,
        "hint": "How long will the enemy mortar stay there?",
        "why": "Counter-battery fire depends on locating the enemy before it moves."
      },
      {
        "type": "choice",
        "entryId": "jpn-trn-fuji",
        "q": "Why does Japan train all its gunners at one artillery school?",
        "options": [
          "So units from different regional armies use the same procedures and can mass fire together",
          "There is only one firing range",
          "To save on instructors",
          "Because the guns are kept there"
        ],
        "answer": 0,
        "hint": "What happens when units from different regions must fire together?",
        "why": "One school for gunnery means one set of procedures across the army."
      },
      {
        "type": "predict",
        "entryId": "jpn-trn-fuji",
        "q": "Why do Japanese students learn manual chart calculation before the digital system?",
        "options": [
          "To understand the gunnery behind the computer, check it, and keep firing if it fails",
          "Manual methods are faster",
          "The computer is used only in peacetime"
        ],
        "answer": 0,
        "hint": "What happens if the system is jammed?",
        "a": "Knowing the manual method lets crews check the computer and carry on without it.",
        "why": "Knowing the manual method lets crews check the computer and carry on without it."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "jpn-1-4",
    "topic": "japan",
    "level": 1,
    "order": 4,
    "title": "Missiles, Drones and Stockpiles",
    "objective": "After this lesson you can explain what loitering munitions give Japan's infantry, and why Japan is changing how it buys and stores ammunition.",
    "intro": "Japan is giving its ground units small attack drones and rebuilding its ammunition stocks for a long war.",
    "entryIds": [
      "jpn-org-ssm",
      "jpn-eq-type25",
      "jpn-eq-lm",
      "jpn-eq-type11",
      "jpn-sus-budget"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "jpn-eq-lm",
        "q": "Why give loitering munitions to Japan's ground units?",
        "options": [
          "They give infantry precision fire beyond their own weapons, without waiting for divisional artillery",
          "To replace all artillery",
          "For air defence",
          "For training only"
        ],
        "answer": 0,
        "hint": "What does an infantry unit lack beyond its rifles' range?",
        "why": "Small attack drones put precise fire in the infantry's own hands."
      },
      {
        "type": "scenario",
        "entryId": "jpn-eq-lm",
        "situation": "An infantry company sees landing craft beyond its direct-fire weapons; divisional artillery is busy elsewhere.",
        "q": "What can it use itself?",
        "options": [
          "Loitering munitions, launched and guided by its own operators",
          "Only its rifles",
          "A request to the navy only",
          "Nothing"
        ],
        "answer": 0,
        "hint": "What can strike beyond the company's direct-fire weapons, without the artillery?",
        "why": "Loitering munitions give infantry precision fire beyond their own weapons (reported role: landing craft and armour)."
      },
      {
        "type": "choice",
        "entryId": "jpn-sus-budget",
        "q": "Why is Japan building protected, dispersed ammunition stores, including in its south-western islands?",
        "options": [
          "To hold stocks near the likely fight, spread out so one strike cannot destroy them",
          "To store ammunition for export",
          "To reduce the cost of storage",
          "Because older depots were full"
        ],
        "answer": 0,
        "hint": "Where would a war be fought, and what happens to one big store if it is hit?",
        "why": "Protected, dispersed stores keep ammunition available close to where it would be needed."
      },
      {
        "type": "predict",
        "entryId": "jpn-sus-budget",
        "q": "Why move from yearly orders to multi-year bulk buying of ammunition?",
        "options": [
          "Firms expand production lines only if they can count on orders for several years",
          "Bulk buying is required by law",
          "Ammunition lasts only one year"
        ],
        "answer": 0,
        "hint": "Would a factory build a new line for a single year's order?",
        "a": "Steady, multi-year orders steady the supply chain (analysis: stocks and production decide how long a force can fight).",
        "why": "Steady, multi-year orders steady the supply chain (analysis: stocks and production decide how long a force can fight)."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "aus-1-1",
    "topic": "australia",
    "level": 1,
    "order": 1,
    "title": "Who Links the Fires, and Who Owns the Guns",
    "objective": "After this lesson you can explain how Australia joins every kind of fire at combat-team level, and why it fights spread across island frontages.",
    "intro": "Australia puts small joint fires teams with its combat teams, and plans to fight spread across wide island frontages where guns cannot cover everything.",
    "entryIds": [
      "aus-org-jft-jfecc",
      "aus-les-littoral",
      "aus-org-brigade-arty",
      "aus-org-10-bde"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "aus-org-jft-jfecc",
        "q": "What does an Australian joint fires team do?",
        "options": [
          "Coordinates artillery, mortars, air and naval fire for its combat team",
          "Fires the guns",
          "Repairs radios",
          "Plans logistics"
        ],
        "answer": 0,
        "hint": "Which kinds of fire does the manoeuvre commander need at hand?",
        "why": "One team at combat-team level coordinates surface, air and naval fire, so the commander has every effect at hand."
      },
      {
        "type": "match",
        "entryId": "aus-org-brigade-arty",
        "q": "Match each brigade to its RAA regiment.",
        "pairs": [
          [
            "1st Brigade (Darwin, light)",
            "8th/12th Regiment"
          ],
          [
            "7th Brigade (Brisbane, motorised)",
            "1st Regiment"
          ],
          [
            "3rd Brigade (Townsville, armoured)",
            "4th Regiment"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "aus-les-littoral",
        "situation": "A brigade is spread across a 1,000 km island frontage. Its towed guns cannot cover every battlegroup, and enemy loitering munitions threaten supporting warships.",
        "q": "What fire support is most reliable?",
        "options": [
          "Aircraft, called in by trained observers and controllers",
          "Towed artillery moved forward",
          "Naval gunfire only",
          "Infantry mortars only"
        ],
        "answer": 0,
        "hint": "Which support can reach a 1,000 km frontage, and which is threatened at sea?",
        "why": "Dispersed littoral operations outrun towed guns, and warships are at risk, so air support called by skilled controllers is essential."
      },
      {
        "type": "choice",
        "entryId": "aus-org-10-bde",
        "q": "Why put long-range strike, air defence and targeting under one fires brigade?",
        "options": [
          "One headquarters for strike, protection and targeting supports denial across the sea approaches",
          "To save on headquarters staff",
          "To train recruits",
          "To replace the divisions"
        ],
        "answer": 0,
        "hint": "What must work together to deny the northern approaches?",
        "why": "Strike, protection and targeting work as one system under one commander."
      },
      {
        "type": "predict",
        "entryId": "aus-org-jft-jfecc",
        "q": "Why put army air controllers inside artillery teams rather than rely on the air force?",
        "options": [
          "So one team can control air strikes alongside artillery and mortars without waiting for an outside party",
          "Air force controllers are not trained",
          "Aircraft are cheaper than guns"
        ],
        "answer": 0,
        "hint": "Who is with the combat team when the air strike is needed?",
        "a": "Having air controllers in the same team keeps every kind of fire under one forward coordinator.",
        "why": "Having air controllers in the same team keeps every kind of fire under one forward coordinator."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "aus-1-2",
    "topic": "australia",
    "level": 1,
    "order": 2,
    "title": "Guns, Rockets and What They Fire",
    "objective": "After this lesson you can explain why Australia is buying ship-killing land missiles, how its law limits munition choices, and why it buys drones in small steps.",
    "intro": "Australia is adding long-range missiles, armoured guns and drones. Its law bans cluster munitions, even when it fights alongside allies who use them.",
    "entryIds": [
      "aus-eq-as9",
      "aus-eq-himars",
      "aus-eq-lm",
      "aus-eq-munitions",
      "aus-pol-cluster"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "aus-eq-as9",
        "q": "Which howitzer is the AS9 Huntsman based on?",
        "options": [
          "The Korean K9 Thunder",
          "The US M109A7",
          "The German PzH 2000",
          "The French CAESAR"
        ],
        "answer": 0,
        "why": "Hanwha Defence Australia builds it in Geelong.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "aus-eq-himars",
        "q": "Why does Australia want land-based missiles that can hit ships?",
        "options": [
          "To give the army a sea-denial role across the approaches to Australia",
          "To replace the navy",
          "For air defence",
          "For training"
        ],
        "answer": 0,
        "hint": "Where would an attack on Australia come from?",
        "why": "Land missiles that can strike ships let the army help deny the sea approaches."
      },
      {
        "type": "scenario",
        "entryId": "aus-pol-cluster",
        "situation": "An Australian observer serves in a coalition with a state that uses cluster munitions. The Australian officer alone chooses the munition for a target.",
        "q": "May the officer request cluster munitions?",
        "options": [
          "No: Australian personnel may not expressly request them when the choice is theirs",
          "Yes, in coalition operations",
          "Yes, with the ally's consent",
          "Yes, against armour only"
        ],
        "answer": 0,
        "hint": "Whose choice is the munition in this case?",
        "why": "The law protects work in coalitions, but not an Australian request where Australia controls the choice."
      },
      {
        "type": "match",
        "entryId": "aus-eq-munitions",
        "q": "Match each target to the round Australia uses against it.",
        "pairs": [
          [
            "General area and point targets",
            "Ordinary 155mm high explosive"
          ],
          [
            "Armoured vehicles",
            "Sensor-fused anti-armour shells"
          ],
          [
            "A precise point far behind the lines",
            "Unitary guided rockets"
          ]
        ],
        "reviewed": "P35",
        "why": "The suite matches allied supply chains and contains no cluster warheads, which Australian law bans."
      },
      {
        "type": "predict",
        "entryId": "aus-eq-lm",
        "q": "Why does Australia buy loitering munitions in small steps?",
        "options": [
          "With no land borders and fast-changing technology, large buys would date quickly",
          "They are too expensive to buy in bulk",
          "Its industry cannot make them"
        ],
        "answer": 0,
        "hint": "How fast does drone technology change?",
        "a": "Small increments keep up with the threat without over-investing in hardware that dates.",
        "why": "Small increments keep up with the threat without over-investing in hardware that dates."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "aus-1-3",
    "topic": "australia",
    "level": 1,
    "order": 3,
    "title": "Find, Compute and Decide",
    "objective": "After this lesson you can explain how Australia finds targets for its guns, and who stays responsible when AI speeds up strikes.",
    "intro": "Australia layers drones, radars and observers to find targets, and keeps a human responsible for every strike, even when AI helps.",
    "entryIds": [
      "aus-org-20-regt",
      "aus-ttp-ta-layers",
      "aus-ttp-cp",
      "aus-eq-c2",
      "aus-ttp-targeting"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "aus-org-20-regt",
        "q": "Why is the artillery's surveillance drone launched by catapult and caught by a skyhook line?",
        "options": [
          "It needs no runway, so it can work from the field",
          "It flies faster",
          "It saves fuel",
          "It is quieter"
        ],
        "answer": 0,
        "hint": "What does a normal aircraft need to take off and land?",
        "why": "No runway means the drone can operate close to the guns it serves."
      },
      {
        "type": "choice",
        "entryId": "aus-ttp-ta-layers",
        "q": "What is the range of the AN/TPQ-48 counter-mortar radar?",
        "options": [
          "10.2 km",
          "60 km",
          "2 km",
          "100 km"
        ],
        "answer": 0,
        "why": "It covers 360 degrees and sets up in under 20 minutes.",
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "aus-ttp-cp",
        "q": "What does an Australian battery call its fire direction cell?",
        "options": [
          "The Command Post, run by a Command Post Officer",
          "The Fire Direction Center",
          "The JFECC",
          "The Gun Line"
        ],
        "answer": 0,
        "why": "Australia keeps Commonwealth terms while using AFATDS.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "aus-ttp-targeting",
        "situation": "An AI tool flags a target and recommends a long-range rocket strike within seconds.",
        "q": "Who approves the strike?",
        "options": [
          "A human commander, who stays legally responsible",
          "The AI tool",
          "The launcher crew, automatically",
          "Nobody: it is pre-approved"
        ],
        "answer": 0,
        "hint": "Can software be held responsible under the law of war?",
        "why": "AI supports decisions only; collateral damage estimation and the law of armed conflict still apply."
      },
      {
        "type": "predict",
        "entryId": "aus-eq-c2",
        "q": "Why does Australia keep the same version of its fire control software as its main ally?",
        "options": [
          "Fire missions pass directly between the two nations' units without workarounds",
          "It is cheaper",
          "The software cannot be changed"
        ],
        "answer": 0,
        "hint": "What happens when two nations' systems do not match?",
        "a": "Matching versions let bilateral missions flow directly; sharing data across services is still the gap.",
        "why": "Matching versions let bilateral missions flow directly; sharing data across services is still the gap."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "aus-1-4",
    "topic": "australia",
    "level": 1,
    "order": 4,
    "title": "Survive and Sustain",
    "objective": "After this lesson you can explain how Australia's guns survive counter-fire, why air defence sits in its fires brigade, and why it is making ammunition at home.",
    "intro": "Drones and precision counter-fire make static gun lines fatal. Long sea routes make ammunition supply a national risk.",
    "entryIds": [
      "aus-ttp-survive",
      "aus-eq-ad",
      "aus-sus-arty-log",
      "aus-sus-gweo"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "aus-ttp-survive",
        "q": "Put a self-propelled gun's fire mission in order.",
        "steps": [
          "Wait in a concealed hide",
          "Move to the firing position",
          "Fire",
          "Return to cover before counter-battery fire arrives"
        ],
        "why": "The gun is exposed only for the moments it takes to fire."
      },
      {
        "type": "choice",
        "entryId": "aus-eq-ad",
        "q": "Why does Australia keep ground air defence inside its fires brigade?",
        "options": [
          "It protects the rocket launchers and guns as one system",
          "Air defence crews are gunners by tradition",
          "It is cheaper",
          "The air force has no air defence"
        ],
        "answer": 0,
        "hint": "What will the enemy try to hit from the air?",
        "why": "Air defence inside the fires brigade protects its launchers and guns as part of one system."
      },
      {
        "type": "match",
        "entryId": "aus-sus-arty-log",
        "q": "Match each vehicle to the rounds it carries.",
        "pairs": [
          [
            "AS9 Huntsman",
            "48"
          ],
          [
            "AS10 resupply vehicle",
            "104"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "aus-sus-gweo",
        "situation": "Overseas factories are backlogged and the sea routes to Australia could be contested.",
        "q": "What is Australia building to reduce the risk?",
        "options": [
          "Its own guided rocket and 155mm shell production",
          "More imports",
          "Smaller stocks",
          "Nothing"
        ],
        "answer": 0,
        "hint": "What removes the long sea route from the supply chain?",
        "why": "Making rockets and shells at home reduces exposure to backlogs and contested sea lanes."
      },
      {
        "type": "predict",
        "entryId": "aus-sus-arty-log",
        "q": "Why does a self-propelled regiment strain supply more than a towed one?",
        "options": [
          "It fires faster and moves further, emptying its racks, and needs fuel, power, spares and repair as well",
          "It carries no ammunition",
          "It needs more crew"
        ],
        "answer": 0,
        "hint": "What does a fast, armoured gun use up besides shells?",
        "a": "Faster guns empty their racks quickly and bring a heavier load of fuel and repair needs.",
        "why": "Faster guns empty their racks quickly and bring a heavier load of fuel and repair needs."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kpa-1-1",
    "topic": "north-korea",
    "level": 1,
    "order": 1,
    "title": "Massed Fires Along the DMZ",
    "objective": "After this lesson you can explain why North Korea relies on massed, old-design artillery and how it concentrates fire for a breakthrough.",
    "intro": "North Korea fields the largest artillery force in the world, much of it close to the border. It expects to lose the air early, so artillery is its main fire support.",
    "entryIds": [
      "kpa-ttp-arty-groups",
      "kpa-org-coastal",
      "kpa-org-tube-arty",
      "kpa-eq-koksan",
      "kpa-ttp-harts"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kpa-org-tube-arty",
        "q": "Why does North Korea keep so much artillery, right down to regiment level?",
        "options": [
          "To mass dense fire along a short front",
          "To guard its coasts",
          "For parades",
          "To defend against air attack"
        ],
        "answer": 0,
        "hint": "How long is the front, and how many guns can be packed along it?",
        "why": "Artillery down to regiment gives dense fire along the DMZ."
      },
      {
        "type": "match",
        "entryId": "kpa-org-tube-arty",
        "q": "Match each echelon to its artillery.",
        "pairs": [
          [
            "Regiment",
            "One 18-gun 122mm battalion and a rocket battery"
          ],
          [
            "Division",
            "Two 152mm battalions, a 122mm battalion and a 122mm rocket battalion"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "kpa-ttp-arty-groups",
        "q": "How do higher echelons mass fire on a breakthrough sector?",
        "options": [
          "They attach extra artillery to the artillery groups there",
          "They call for air support",
          "They move guns back",
          "They use naval gunfire"
        ],
        "answer": 0,
        "hint": "Where does the extra firepower come from?",
        "why": "Artillery groups form at regiment, division and corps, and higher levels reinforce the ones at the main effort."
      },
      {
        "type": "scenario",
        "entryId": "kpa-ttp-arty-groups",
        "situation": "The North Korean army expects to lose control of the air early in a war.",
        "q": "What does it rely on for fire support?",
        "options": [
          "Massed ground artillery in artillery groups",
          "Close air support",
          "Naval gunfire",
          "Special forces"
        ],
        "answer": 0,
        "hint": "What is left if the sky belongs to the enemy?",
        "why": "Analysis: expecting to lose the air, the KPA makes massed artillery its main fire support.",
        "reviewedP36": true
      },
      {
        "type": "predict",
        "entryId": "kpa-org-tube-arty",
        "q": "Why keep so many old-design guns rather than fewer modern ones?",
        "options": [
          "They are simple to build and keep running at home, and volume matters more on a short front",
          "They are more accurate",
          "Modern guns cannot reach the border"
        ],
        "answer": 0,
        "hint": "What can a country under sanctions make and repair itself?",
        "a": "Simple designs and sheer numbers suit a short front and a home industry.",
        "why": "Simple designs and sheer numbers suit a short front and a home industry."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kpa-1-2",
    "topic": "north-korea",
    "level": 1,
    "order": 2,
    "title": "Rockets, Missiles and Drones",
    "objective": "After this lesson you can explain how North Korea blurs heavy rockets and missiles, and why combat use abroad matters to it.",
    "intro": "North Korea's heaviest rockets behave like short-range missiles, and some fly paths designed to beat missile defence.",
    "entryIds": [
      "kpa-eq-240mm",
      "kpa-eq-deep-fires",
      "kpa-eq-drones",
      "kpa-les-kursk-drones"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kpa-eq-deep-fires",
        "q": "What does putting several large guided rockets on one launcher give North Korea?",
        "options": [
          "Salvo deep fire across most of the South from one vehicle",
          "Air defence",
          "Cheaper training",
          "Better armour"
        ],
        "answer": 0,
        "hint": "Compare one missile per truck with several.",
        "why": "Multi-tube guided rockets deliver a salvo where a missile launcher carries only one round."
      },
      {
        "type": "match",
        "entryId": "kpa-eq-deep-fires",
        "q": "Match each system to its range.",
        "pairs": [
          [
            "KN-09 (300mm)",
            "Up to about 200 km"
          ],
          [
            "KN-25 (600mm)",
            "380 km shown"
          ],
          [
            "KN-23",
            "Up to 690 km"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "kpa-eq-deep-fires",
        "situation": "A North Korean missile flies a low, manoeuvring path instead of a simple arc.",
        "q": "What is the aim?",
        "options": [
          "To make missile defence harder",
          "To save fuel",
          "To carry more warheads",
          "To fly further"
        ],
        "answer": 0,
        "hint": "What does an interceptor expect a ballistic missile to do?",
        "why": "A low, manoeuvring path is harder to predict and intercept."
      },
      {
        "type": "predict",
        "entryId": "kpa-eq-deep-fires",
        "q": "Why does it matter to North Korea that its missiles have been used in the Russia–Ukraine war?",
        "options": [
          "Combat use gives feedback to improve their accuracy",
          "It earns no benefit",
          "It tests its air defences"
        ],
        "answer": 0,
        "hint": "What can a test range not show you?",
        "a": "Reported: accuracy improved from 1–3 km to 50–100 m after combat use.",
        "why": "Reported: accuracy improved from 1–3 km to 50–100 m after combat use.",
        "reviewedP36": true
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kpa-1-3",
    "topic": "north-korea",
    "level": 1,
    "order": 3,
    "title": "Special Weapons and the Rules",
    "objective": "After this lesson you can explain how North Korea's nuclear law ties into its rocket artillery, and why it stays outside weapons bans.",
    "intro": "North Korea has given its heavy rocket units nuclear missions and keeps chemical and cluster weapons outside any treaty limits.",
    "entryIds": [
      "kpa-pol-nuclear",
      "kpa-eq-chem-cluster",
      "kpa-ttp-countervalue"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kpa-pol-nuclear",
        "q": "What does “monolithic command” mean in North Korea's nuclear law?",
        "options": [
          "Release authority rests in one person's hands",
          "Corps commanders decide",
          "The Party congress votes",
          "The army chief decides"
        ],
        "answer": 0,
        "hint": "How many people can authorise nuclear use?",
        "why": "The 2022 law puts release authority with the head of state alone."
      },
      {
        "type": "scenario",
        "entryId": "kpa-pol-nuclear",
        "situation": "An attack puts North Korea's nuclear command and control in danger.",
        "q": "What does the 2022 law order?",
        "options": [
          "An automatic and immediate nuclear strike",
          "A request for a ceasefire",
          "Nothing until the leader decides",
          "A conventional barrage only"
        ],
        "answer": 0,
        "hint": "What is the law trying to prevent an enemy from doing?",
        "why": "The automatic fallback aims to defeat a decapitation strike."
      },
      {
        "type": "choice",
        "entryId": "kpa-eq-chem-cluster",
        "q": "Why does North Korea stay outside the treaties that ban cluster and chemical weapons?",
        "options": [
          "To keep area-denial weapons against stronger forces, with no limit on them",
          "It has no such weapons",
          "The treaties do not apply to armies",
          "To sell them abroad"
        ],
        "answer": 0,
        "hint": "Against a stronger opponent, what do these weapons offer?",
        "why": "Analysis: staying outside the treaties removes any limit on weapons that deny ground to a stronger force."
      },
      {
        "type": "predict",
        "entryId": "kpa-pol-nuclear",
        "q": "Why give tactical nuclear missions to heavy rocket launchers?",
        "options": [
          "To deter stronger conventional forces with weapons usable on the battlefield",
          "Rockets are cheaper than aircraft",
          "To replace all conventional artillery"
        ],
        "answer": 0,
        "hint": "Who does North Korea see as stronger in a conventional fight?",
        "a": "Analysis: battlefield nuclear rockets aim to deter stronger US and South Korean forces and complicate strikes against them.",
        "why": "Analysis: battlefield nuclear rockets aim to deter stronger US and South Korean forces and complicate strikes against them.",
        "reviewedP36": true
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kpa-1-4",
    "topic": "north-korea",
    "level": 1,
    "order": 4,
    "title": "Finding and Firing",
    "objective": "After this lesson you can explain how North Korea finds enemy guns, and what combat experience abroad is teaching it.",
    "intro": "North Korea long relied on ground sensors to find targets. It is now adding drones, and some of its troops have used them in battle.",
    "entryIds": [
      "kpa-eq-ta",
      "kpa-ttp-fdc",
      "kpa-org-air-defence"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kpa-eq-ta",
        "q": "Which sensors does North Korean doctrine list for finding enemy guns?",
        "options": [
          "Sound- and flash-ranging, signals and radars",
          "Satellites only",
          "Fighter aircraft",
          "None"
        ],
        "answer": 0,
        "hint": "What can be fielded on the ground, without aircraft?",
        "why": "Ground sensors were what it could field; drones are now being added."
      },
      {
        "type": "order",
        "entryId": "kpa-eq-ta",
        "q": "Put the KPA’s sensor history in order, oldest first.",
        "steps": [
          "Sound- and flash-ranging",
          "Signals and radars",
          "Drones flown in Kursk"
        ],
        "why": "Ground sensors first; drones are new.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "kpa-eq-ta",
        "situation": "North Korean personnel return from Russia's Kursk region after flying reconnaissance drones in battle.",
        "q": "What have they learned that peacetime could not teach?",
        "options": [
          "Linking drones, electronic warfare and artillery in battle",
          "How to build satellites",
          "Naval gunfire",
          "Nothing new"
        ],
        "answer": 0,
        "hint": "What did they do in battle that they could not practise at home?",
        "why": "Whether this spreads across the whole army is not yet shown.",
        "reviewedP36": true
      },
      {
        "type": "predict",
        "entryId": "kpa-eq-ta",
        "q": "Why did North Korea rely on ground sensors for so long?",
        "options": [
          "It had little airborne surveillance, so ground sensors were what it could field",
          "Ground sensors see further than drones",
          "Drones are banned"
        ],
        "answer": 0,
        "hint": "What did it lack in the air?",
        "a": "With little airborne surveillance, acoustic, optical and signals sensors on the ground were its main means; drones are a cheap way to see deeper.",
        "why": "With little airborne surveillance, acoustic, optical and signals sensors on the ground were its main means; drones are a cheap way to see deeper."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kpa-1-5",
    "topic": "north-korea",
    "level": 1,
    "order": 5,
    "title": "Stocks and Supply",
    "objective": "After this lesson you can explain how North Korea stores ammunition to fire at once, and why supply limits any advance.",
    "intro": "North Korea's roads, fuel and transport are weak. It stores ammunition in caves near its guns, which lets them open fire but not follow an advance.",
    "entryIds": [
      "kpa-sus-stockpiles",
      "kpa-sus-shells-russia",
      "kpa-les-russia-interop"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "kpa-sus-stockpiles",
        "q": "Doctrine calls for six months of supplies. How long do outside assessments say stocks would really last?",
        "options": [
          "Two to three months",
          "Six months",
          "Two weeks",
          "A year"
        ],
        "answer": 0,
        "hint": "Is doctrine always met in practice?",
        "why": "The gap between doctrine and real stocks limits how long North Korea could fight."
      },
      {
        "type": "scenario",
        "entryId": "kpa-sus-stockpiles",
        "situation": "Strikes cut the roads behind the forward guns on the first day.",
        "q": "Can the guns keep firing?",
        "options": [
          "Yes, for a time, from ammunition stored in nearby caves",
          "No, they are empty at once",
          "Only by air resupply",
          "Only by rail"
        ],
        "answer": 0,
        "hint": "Where is the ammunition kept?",
        "why": "Caves near the guns hold weeks of ammunition; supplying an advance is the weak point."
      },
      {
        "type": "choice",
        "entryId": "kpa-sus-stockpiles",
        "q": "What limits a sustained North Korean advance south?",
        "options": [
          "Poor roads, and too little fuel, transport and working railways",
          "Too many trucks",
          "Too much fuel",
          "Nothing"
        ],
        "answer": 0,
        "hint": "What does an advancing army need behind it?",
        "why": "Logistics is one of its main weaknesses."
      },
      {
        "type": "predict",
        "entryId": "kpa-sus-stockpiles",
        "q": "Why store ammunition in caves rather than move it forward in trucks?",
        "options": [
          "Transport and fuel are weak and would be struck; caves let guns open fire at once",
          "Caves keep shells cooler",
          "Trucks are needed for troops"
        ],
        "answer": 0,
        "hint": "What would happen to supply convoys under air attack?",
        "a": "Stocks in caves let guns fire immediately, at the cost of not being able to follow an advance.",
        "why": "Stocks in caves let guns fire immediately, at the cost of not being able to follow an advance."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "idn-1-1",
    "topic": "indonesia",
    "level": 1,
    "order": 1,
    "title": "Two Services, Joint Fires",
    "objective": "After this lesson you can explain how Indonesia splits its fire support between Army and Marines, and why an island nation needs joint fires.",
    "intro": "Indonesia's fire support is split between the Army and the Navy's Marine Corps, across thousands of islands. New long-range weapons push it towards joint fires.",
    "entryIds": [
      "idn-org-overview",
      "idn-ttp-joint-fires",
      "idn-trn-sgs26",
      "idn-les-interop"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "idn-org-overview",
        "q": "Match each need to the part of Indonesia's forces that meets it.",
        "pairs": [
          [
            "Move fire anywhere in the country quickly",
            "The strategic reserve divisions"
          ],
          [
            "Defend each region",
            "Battalions under the regional commands"
          ],
          [
            "Fire support for amphibious landings",
            "The Marine Corps, part of the Navy"
          ],
          [
            "Write doctrine and train gunners",
            "The artillery centre and school in Cimahi"
          ]
        ],
        "reviewed": "P35",
        "why": "A mobile reserve, regional battalions and Marine artillery each answer a different need across the islands.",
        "reviewedP36": true
      },
      {
        "type": "scenario",
        "entryId": "idn-org-overview",
        "situation": "Artillery must move between islands with weak roads, light bridges and limited transport.",
        "q": "What kind of fleet has Indonesia chosen?",
        "options": [
          "Road- and air-mobile wheeled howitzers and rocket launchers",
          "Large tracked artillery brigades",
          "Fixed coastal gun forts",
          "Heavy towed 203mm guns"
        ],
        "answer": 0,
        "hint": "What can cross weak roads and light bridges, or fit in an aircraft?",
        "why": "An archipelago with weak roads favours wheeled, air-portable guns and rockets."
      },
      {
        "type": "scenario",
        "entryId": "idn-ttp-joint-fires",
        "situation": "Indonesia has new long-range missiles, but its fire support procedures were written for one service at a time.",
        "q": "What is the problem?",
        "options": [
          "The missiles need joint targeting with the Navy and Air Force to be used well",
          "The missiles are too short-ranged for the islands",
          "The Army has no trained gunners",
          "The Navy has no guns to contribute"
        ],
        "answer": 0,
        "hint": "Who else sees targets at that range, and who else can strike them?",
        "why": "Long-range missiles cannot be used well without joint targeting across land, sea and air."
      },
      {
        "type": "choice",
        "entryId": "idn-ttp-joint-fires",
        "q": "Where does Indonesia's joint fires doctrine stand?",
        "options": [
          "It is moving from inter-service seminars towards formal joint procedures",
          "It has been written and fixed for decades",
          "It is left to each service alone",
          "It has been dropped in favour of air power"
        ],
        "answer": 0,
        "hint": "What did the 2024 and 2025 seminars set out?",
        "why": "Seminars set a modernisation plan; formal multi-domain procedures are still in progress."
      },
      {
        "type": "order",
        "entryId": "idn-trn-sgs26",
        "q": "Put the combined land strike of Super Garuda Shield 2026 in order.",
        "steps": [
          "Planners set firing windows and airspace safety",
          "Crews rehearse at the launch zones",
          "Indonesian and allied rocket launchers fire alongside aircraft strikes"
        ],
        "why": "Coordination and rehearsal come before the live fire.",
        "reviewedP36": true
      },
      {
        "type": "scenario",
        "entryId": "idn-les-interop",
        "situation": "Rocket launchers from three different countries must fire into one target zone. Their safety rules, standards and radio procedures differ.",
        "q": "What did the exercise show works?",
        "options": [
          "Digital data sharing, paired with repeated joint rehearsals",
          "Digital links alone, with no rehearsals",
          "Each launcher firing with no shared plan",
          "Voice radio only, to avoid software faults"
        ],
        "answer": 0,
        "hint": "Did the software solve it alone?",
        "why": "Digital links sped up data sharing, but only rehearsals found the errors before live firing."
      },
      {
        "type": "predict",
        "entryId": "idn-les-interop",
        "q": "Indonesia fields launchers from several countries. Why is integration a problem inside its own forces, not only with allies?",
        "options": [
          "Its own systems do not share one standard, so it must bridge them with rehearsals and translation software",
          "Its crews speak different languages",
          "Each service buys its own radios"
        ],
        "answer": 0,
        "hint": "Do equipment from France, Brazil and the Czech Republic talk to each other by default?",
        "a": "Multi-origin equipment needs custom gateways and drills even before allies join.",
        "why": "Multi-origin equipment needs custom gateways and drills even before allies join.",
        "reviewedP36": true
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "idn-1-2",
    "topic": "indonesia",
    "level": 1,
    "order": 2,
    "title": "Guns, Mortars and Rockets",
    "objective": "After this lesson you can explain why Indonesia mixes wheeled guns, light towed guns, mortars and rockets across its islands.",
    "intro": "Indonesia's newest gun is a wheeled 155mm, but light towed guns, mortars and unguided rockets still matter on beaches and in jungle.",
    "entryIds": [
      "idn-eq-caesar",
      "idn-org-howitzers",
      "idn-eq-mo3",
      "idn-org-astros",
      "idn-eq-marine-mlrs"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "idn-eq-caesar",
        "q": "Why is Indonesia's main modern gun mounted on a wheeled truck?",
        "options": [
          "Long reach and fast shoot-and-scoot that suit Indonesian roads and bridges",
          "Tracked guns are not allowed",
          "Wheels give more armour",
          "It must fire on the move"
        ],
        "answer": 0,
        "hint": "What do weak roads and light bridges favour?",
        "why": "Reported: it gets in and out of action in under a minute and fits Indonesia's roads and bridges."
      },
      {
        "type": "choice",
        "entryId": "idn-eq-caesar",
        "q": "Sources disagree on CAESAR's maximum range in Indonesian service. Which figures do they give?",
        "options": [
          "40 km (Army Recognition, LU ammunition) and 45 km (Malang municipal release)",
          "20 km and 30 km",
          "60 km and 70 km",
          "Both give 52 km"
        ],
        "answer": 0,
        "why": "Where sources disagree, the app gives each figure with its source.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "idn-org-howitzers",
        "situation": "Marines must land guns over a beach, and Army battalions hold scattered jungle garrisons.",
        "q": "Why does Indonesia keep 76mm and 105mm towed guns?",
        "options": [
          "They are light enough where heavy 155mm vehicles cannot go",
          "They outrange its 155mm guns",
          "They are its newest guns",
          "They fire guided shells"
        ],
        "answer": 0,
        "hint": "Can a heavy gun vehicle cross a beach or a jungle track?",
        "why": "Light towed guns still suit beaches, jungle and scattered garrisons."
      },
      {
        "type": "scenario",
        "entryId": "idn-eq-mo3",
        "situation": "A Marine battalion needs high-angle fire at once, and divisional artillery is not available.",
        "q": "What does it use?",
        "options": [
          "Its own 81mm mortars, reaching about 6 km",
          "A 155mm gun battery",
          "Rocket launchers",
          "A rocket battalion"
        ],
        "answer": 0,
        "hint": "What does every infantry battalion carry for itself?",
        "why": "An organic mortar gives infantry immediate high-angle fire, and it is made at home."
      },
      {
        "type": "scenario",
        "entryId": "idn-org-astros",
        "situation": "A visitor assumes Indonesia's Army rocket battalions fire GPS-guided rockets.",
        "q": "What should the visitor be told?",
        "options": [
          "Confirmed live firings use unguided area rockets",
          "They fire only ballistic missiles",
          "They fire laser-guided shells",
          "They fire only guided rockets"
        ],
        "answer": 0,
        "hint": "What do the confirmed firings show?",
        "why": "Indonesia's rocket battalions fill a long-range role, but with unguided rockets in confirmed firings."
      },
      {
        "type": "match",
        "entryId": "idn-eq-marine-mlrs",
        "q": "Match each rocket system to its status.",
        "pairs": [
          [
            "ASTROS II Mk6",
            "Army (Kostrad) rocket battalions"
          ],
          [
            "RM-70 Vampire",
            "Marine Corps, 36 launchers reported"
          ],
          [
            "Type 90B",
            "Marine Corps, at least 4 reported"
          ],
          [
            "R-Han 122B",
            "Domestic 122mm rocket, not yet adopted"
          ]
        ],
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "idn-org-howitzers",
        "q": "Why does Indonesia keep three gun calibres across its islands?",
        "options": [
          "Beaches, jungle and scattered garrisons limit heavy vehicles, so light guns stay useful",
          "Light guns outrange heavy ones",
          "All three calibres share one ammunition"
        ],
        "answer": 0,
        "hint": "Where can a 155mm truck not go?",
        "a": "The trade-off is more calibres to supply and maintain across the archipelago.",
        "why": "The trade-off is more calibres to supply and maintain across the archipelago."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "idn-1-3",
    "topic": "indonesia",
    "level": 1,
    "order": 3,
    "title": "Missiles, Precision and Drones",
    "objective": "After this lesson you can explain what Indonesia's new missiles, guided rockets and drones add, and why it buys from several countries.",
    "intro": "Indonesia has added a ballistic missile, guided rockets and armed drones, from home and abroad.",
    "entryIds": [
      "idn-eq-itbm-khan",
      "idn-eq-precision-munitions",
      "idn-pol-cluster",
      "idn-trn-anka",
      "idn-eq-ucav",
      "idn-eq-minibe"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "idn-eq-itbm-khan",
        "situation": "Indonesia bases its new ballistic missile launchers in East Kalimantan, on Borneo.",
        "q": "What does the report say this basing covers?",
        "options": [
          "Reported: the new capital and the northern sea approaches",
          "Java's southern coast only",
          "The Malacca Strait air defence zone",
          "The land border in Papua"
        ],
        "answer": 0,
        "hint": "Where is the new capital, and which seas lie to the north?",
        "why": "Reported: it is the first modern short-range ballistic missile system in Southeast Asia."
      },
      {
        "type": "match",
        "entryId": "idn-eq-precision-munitions",
        "q": "Match each target to the munition Indonesia would use.",
        "pairs": [
          [
            "A point about 20 km away",
            "A satellite-guided 122mm rocket"
          ],
          [
            "A moving target marked by a drone",
            "A laser-guided rocket"
          ],
          [
            "A target up to 280 km away",
            "A ballistic missile"
          ],
          [
            "Saturating an area",
            "Unguided area rockets"
          ]
        ],
        "reviewed": "P35",
        "why": "Guided rounds cut the number fired per target, and the ammunition shipped between islands."
      },
      {
        "type": "scenario",
        "entryId": "idn-eq-precision-munitions",
        "situation": "An enemy jams GPS over the target area.",
        "q": "What keeps the missile usable?",
        "options": [
          "Reported: anti-jamming features and inertial-only fallback guidance",
          "Laser designation by an observer only",
          "A tracking radar on the launcher",
          "Switching to unguided rockets"
        ],
        "answer": 0,
        "hint": "What can a missile measure about its own flight without any outside signal?",
        "why": "Inertial fallback keeps it usable under jamming; no live missile firing by Indonesian crews has been disclosed."
      },
      {
        "type": "choice",
        "entryId": "idn-pol-cluster",
        "q": "What is Indonesia's position on the treaty that bans cluster munitions?",
        "options": [
          "It signed but has not ratified; monitors believe it holds undeclared stocks",
          "It is a full party and has destroyed its stocks",
          "It never signed",
          "It has declared its types and numbers"
        ],
        "answer": 0,
        "hint": "Signing and ratifying are two different steps.",
        "why": "It supports the treaty in diplomacy but has neither confirmed nor denied holding stocks."
      },
      {
        "type": "scenario",
        "entryId": "idn-trn-anka",
        "situation": "Indonesia needs persistent surveillance and light precision strike over its northern and western sea approaches.",
        "q": "Which system fills this role?",
        "options": [
          "Reported: an armed long-endurance drone that stays up to 30 hours",
          "A small loitering munition",
          "A short-range counter-battery radar",
          "An 81mm mortar"
        ],
        "answer": 0,
        "hint": "Which system can stay over the sea for a day or more?",
        "why": "Persistent armed drones close maritime surveillance gaps and can cue long-range fires.",
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "idn-eq-minibe",
        "situation": "A battalion commander wants to hit an exposed weapon crew 15 km away, beyond mortar range, without firing guided shells.",
        "q": "Which Indonesian system is designed for this?",
        "options": [
          "Reported: a small home-built loitering munition (25 km, 0.8 kg warhead)",
          "A ballistic missile",
          "An 81mm mortar",
          "An unmanned jet fighter"
        ],
        "answer": 0,
        "hint": "What reaches beyond mortar range, cheaply and precisely?",
        "why": "A domestic loitering munition offers cheap precision beyond mortar range; its fielding is not confirmed."
      },
      {
        "type": "predict",
        "entryId": "idn-eq-ucav",
        "q": "Why does Indonesia buy armed drones from several countries while also building its own?",
        "options": [
          "It lowers the risk of depending on one supplier and builds local aerospace skills",
          "Foreign drones are not allowed",
          "One of each type is cheapest"
        ],
        "answer": 0,
        "hint": "What happens if a single supplier stops delivering?",
        "a": "Reported: the cost is more types to train on, support and connect.",
        "why": "Reported: the cost is more types to train on, support and connect."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "idn-1-4",
    "topic": "indonesia",
    "level": 1,
    "order": 4,
    "title": "Finding Targets and Directing Fire",
    "objective": "After this lesson you can explain how Indonesia finds targets in jungle and islands, and how digital fire control speeds up its fire.",
    "intro": "Jungle and islands block observers' view. Indonesia adds drones, home-built radars and digital fire control to see and strike faster.",
    "entryIds": [
      "idn-eq-observer-uav",
      "idn-eq-wlr88",
      "idn-eq-aldalbak",
      "idn-eq-av-ucf",
      "idn-trn-pusdikarmed"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "idn-eq-observer-uav",
        "situation": "Jungle and coastal islands block an observer's view, yet Indonesia's 155mm guns reach 40–45 km.",
        "q": "What does Indonesia add to see targets at that range?",
        "options": [
          "Its own target-observer drones linked into digital networks",
          "More observation posts on hilltops",
          "Sound-ranging bases",
          "Satellite imagery only"
        ],
        "answer": 0,
        "hint": "What can see over jungle canopy and across water?",
        "why": "Reported: artillery drones feed video straight into command networks."
      },
      {
        "type": "choice",
        "entryId": "idn-eq-wlr88",
        "q": "Why is Indonesia's home-built counter-battery radar not yet enough?",
        "options": [
          "Its 20 km reach is half the range of Indonesia's own 155mm guns, and it is not in production",
          "It cannot detect mortars",
          "It is too heavy to move",
          "It needs foreign approval to use"
        ],
        "answer": 0,
        "hint": "Compare its reach with the guns it should cue.",
        "why": "Reported: no serial production or issue to battalions had been confirmed."
      },
      {
        "type": "order",
        "entryId": "idn-eq-aldalbak",
        "q": "Put the digital mortar engagement in order.",
        "steps": [
          "The forward observer spots the target with digital binoculars or a small drone",
          "Target coordinates go digitally to the fire control officer",
          "The command post checks the target and authorises the mission",
          "The fire control computer works out direction and elevation and sends firing orders",
          "The mortar crew fires",
          "The observer spots the impacts and sends corrections"
        ],
        "why": "Reported: the computer works out the solution in seconds, and voice radio is removed from the chain."
      },
      {
        "type": "match",
        "entryId": "idn-eq-aldalbak",
        "q": "Match each need to the tool that meets it.",
        "pairs": [
          [
            "Pass targets digitally from observer to gun",
            "A field artillery fire control system"
          ],
          [
            "Work out mortar firing data in seconds",
            "A computerised mortar fire direction system"
          ],
          [
            "Correct the next salvo of unguided rockets",
            "A radar that tracks the rockets' flight"
          ],
          [
            "Locate enemy guns",
            "A weapon-locating radar"
          ]
        ],
        "reviewed": "P35",
        "why": "Each tool shortens one part of the chain from sensor to shooter."
      },
      {
        "type": "scenario",
        "entryId": "idn-eq-av-ucf",
        "situation": "A rocket battery fires unguided rockets at long range, and the first salvo lands spread out.",
        "q": "How does the battery correct the next salvo?",
        "options": [
          "Reported: a radar tracks the rockets' flight and computes corrections",
          "It switches to GPS-guided rockets",
          "An observer must move forward onto the target",
          "Unguided rockets cannot be corrected"
        ],
        "answer": 0,
        "hint": "What could measure how far the rockets drifted?",
        "why": "Radar corrections keep unguided salvos accurate at long range without forward observers."
      },
      {
        "type": "scenario",
        "entryId": "idn-trn-pusdikarmed",
        "situation": "The military academy wants cadets to practise calling for fire before range firing, but live ammunition is costly.",
        "q": "What does it use?",
        "options": [
          "Virtual simulation of the forward observer's task",
          "More live firing",
          "Lectures with no practical work",
          "Courses abroad"
        ],
        "answer": 0,
        "hint": "How can cadets practise without firing real rounds?",
        "why": "Simulation saves live ammunition and lets cadets practise calls for fire first."
      },
      {
        "type": "predict",
        "entryId": "idn-eq-wlr88",
        "q": "Why build a home-made counter-battery radar when the prototype trails foreign radars?",
        "options": [
          "It avoids foreign export limits and builds local skill",
          "It is more accurate than any foreign radar",
          "It needs no crew"
        ],
        "answer": 0,
        "hint": "What can a foreign supplier refuse to sell?",
        "a": "Reported: the cost is shorter reach and, so far, no confirmed production, so the gap stays open.",
        "why": "Reported: the cost is shorter reach and, so far, no confirmed production, so the gap stays open."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "idn-1-5",
    "topic": "indonesia",
    "level": 1,
    "order": 5,
    "title": "Networks, Protection and Supply",
    "objective": "After this lesson you can explain how Indonesia links equipment from many countries, protects its guns, and keeps ammunition flowing.",
    "intro": "Indonesia must link equipment from many countries, protect it from drones and cyber attack, and make enough ammunition at home.",
    "entryIds": [
      "idn-eq-axys",
      "idn-eq-bms-taca",
      "idn-les-drones-cyber",
      "idn-eq-shorad",
      "idn-sus-ammo",
      "idn-les-propellant"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "idn-eq-axys",
        "q": "Why does Indonesia send drone targeting data over its own encrypted data link?",
        "options": [
          "Reported: to protect the drone-to-gun chain from electronic attack, interception and foreign software limits",
          "Foreign links cannot carry video",
          "It reaches further than satellite links",
          "To replace its forward observers"
        ],
        "answer": 0,
        "hint": "Who controls a foreign-made data link?",
        "why": "Analysis: home-made encryption protects the targeting link from interception and outside control."
      },
      {
        "type": "scenario",
        "entryId": "idn-eq-bms-taca",
        "situation": "Artillery and vehicles from several foreign suppliers must share one target picture without replacing their hardware.",
        "q": "Which component is meant to do this?",
        "options": [
          "Reported: a gateway that translates between different weapon systems",
          "A headquarters planning suite",
          "An allied standard interface built into each system",
          "The mortar fire computer"
        ],
        "answer": 0,
        "hint": "What is needed between systems that speak different languages?",
        "why": "With equipment from many countries, translation software unites targeting without replacing hardware."
      },
      {
        "type": "scenario",
        "entryId": "idn-les-drones-cyber",
        "situation": "Cheap drones have disabled heavy armour in recent wars.",
        "q": "What did Indonesia's army leadership conclude?",
        "options": [
          "Reported: artillery and armour are not obsolete, but must fight in one network with air defence and cyber cover",
          "Artillery is obsolete and should give way to drones",
          "Only armour needs protecting",
          "Cyber matters only at national level"
        ],
        "answer": 0,
        "hint": "Do drones replace guns, or change how guns must fight?",
        "why": "Reported: the army added drones and cyber to its officer and NCO schools."
      },
      {
        "type": "match",
        "entryId": "idn-eq-shorad",
        "q": "Match each threat to the air defence that meets it.",
        "pairs": [
          [
            "Fast aircraft and helicopters at short range",
            "A very fast short-range missile on light vehicles"
          ],
          [
            "Small drones",
            "A radio jammer with a heavy machine gun"
          ],
          [
            "Low-flying targets, cheaply",
            "Older 57mm anti-aircraft guns"
          ]
        ],
        "reviewed": "P35",
        "why": "Wheeled guns and launchers survive by moving fast under layered short-range defence."
      },
      {
        "type": "order",
        "entryId": "idn-sus-ammo",
        "q": "Put Indonesia's steps towards home-made large-calibre ammunition in order.",
        "steps": [
          "2024: PT Pindad signs an MoU with Rheinmetall Denel Munition",
          "June 2025: KNDS agreements on local 155mm CAESAR ammunition",
          "July 2026: groundbreaking of the Batulicin plant in South Kalimantan"
        ],
        "why": "Reported: PT Pindad now makes rounds up to 105mm; the new lines aim at 155mm.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "idn-les-propellant",
        "situation": "Indonesia can make shell casings at home, but a regional crisis cuts imports of propellant cellulose.",
        "q": "What is the problem, and how is Indonesia responding?",
        "options": [
          "Shells cannot be filled without propellant; Reported: a domestic propellant plant and trials using palm waste",
          "There is no problem: casings are enough",
          "It will switch all artillery to missiles",
          "It will buy finished shells instead"
        ],
        "answer": 0,
        "hint": "What goes inside a shell casing to fire it?",
        "why": "Domestic casings are of little use in a long war if propellant must still be imported."
      },
      {
        "type": "predict",
        "entryId": "idn-sus-ammo",
        "q": "Why build a shell plant in Kalimantan rather than on Java, and why does the mixed fleet make supply harder?",
        "options": [
          "It spreads war reserves away from Java, and many calibres need many separate stocks moved between islands",
          "Java has no space",
          "All calibres share one shell"
        ],
        "answer": 0,
        "hint": "What happens if every factory and store is on one island?",
        "a": "Reported: ammunition supply, not launcher numbers, sets real combat power across the islands.",
        "why": "Reported: ammunition supply, not launcher numbers, sets real combat power across the islands."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "mys-1-1",
    "topic": "malaysia",
    "level": 1,
    "order": 1,
    "title": "Organisation and Joint Fires Across Two Theatres",
    "objective": "After this lesson you can explain how Malaysia organises its artillery to defend two theatres split by the sea, and how it gets precision it lacks.",
    "intro": "Malaysia must defend the Peninsula and East Malaysia, separated by the South China Sea. One artillery regiment covers every role, and the air force supplies precision.",
    "entryIds": [
      "mys-org-overview",
      "mys-org-foo",
      "mys-ttp-jtac",
      "mys-les-daulat"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "mys-org-overview",
        "q": "Match each need to the part of Malaysia's artillery that meets it.",
        "pairs": [
          [
            "Long-range area fire, and locating enemy guns",
            "The rocket artillery brigade"
          ],
          [
            "Protect troops and gun positions from aircraft and drones",
            "The air defence artillery group"
          ],
          [
            "Close support for airborne troops",
            "The parachute light gun regiment"
          ],
          [
            "Train gunners in every artillery trade",
            "The artillery training centre"
          ]
        ],
        "reviewed": "P35",
        "why": "One regiment for every artillery role keeps common standards in a small army."
      },
      {
        "type": "scenario",
        "entryId": "mys-org-overview",
        "situation": "A planner maps where Malaysia's rocket, locating and general-support artillery units are based.",
        "q": "What does the order of battle show?",
        "options": [
          "Almost all are on the Peninsula rather than in Sabah and Sarawak",
          "They are split evenly between the two theatres",
          "Almost all are in Sabah and Sarawak",
          "They are held only as reserve batteries"
        ],
        "answer": 0,
        "hint": "Where are the rocket and locating regiments based?",
        "why": "East Malaysia relies mainly on 105mm close-support regiments, with one general-support exception."
      },
      {
        "type": "choice",
        "entryId": "mys-org-foo",
        "q": "How does Malaysia link its artillery to the manoeuvre brigades?",
        "options": [
          "Officer-led forward observation teams, with a 105mm regiment paired to each brigade",
          "Observers come only from the air force",
          "Guns fire only on map data, with no observers",
          "Each infantry battalion owns its own guns"
        ],
        "answer": 0,
        "hint": "Who goes forward with the infantry to call for fire?",
        "why": "Malaysia follows the Commonwealth model of forward observation officers."
      },
      {
        "type": "scenario",
        "entryId": "mys-org-foo",
        "situation": "A brigade attacks through plantation and jungle where lines of sight are a few hundred metres.",
        "q": "How does Malaysian doctrine keep close support responsive?",
        "options": [
          "Attach forward observation officers to the forward units to spot, call for fire and adjust",
          "Fire only pre-planned targets from the gun line",
          "Wait for radar data before every mission",
          "Replace artillery with air strikes for all close support"
        ],
        "answer": 0,
        "hint": "Who can actually see the enemy in thick vegetation?",
        "why": "Dense terrain cuts lines of sight, so observers must be with the forward infantry."
      },
      {
        "type": "scenario",
        "entryId": "mys-ttp-jtac",
        "situation": "A deep target needs point precision. Malaysia's guns and rockets have no confirmed guided rounds.",
        "q": "What fills the gap?",
        "options": [
          "Air force strike aircraft, coordinated with the artillery in joint fires",
          "Guided rockets",
          "Guided shells",
          "Loitering munitions"
        ],
        "answer": 0,
        "hint": "Which service has precision weapons?",
        "why": "At the 2026 firepower demonstration, artillery fire led straight into air force precision strikes."
      },
      {
        "type": "scenario",
        "entryId": "mys-les-daulat",
        "situation": "Armed intruders land in eastern Sabah in 2013. Heavy fire support there is thin.",
        "q": "Reported: what did the operation rely on for fire support?",
        "options": [
          "Air force jets sent from the Peninsula, and mortars in the follow-on clearance",
          "Rocket batteries already based in Sabah",
          "Heavy guns flown in",
          "Naval gunfire only"
        ],
        "answer": 0,
        "hint": "What could reach Sabah quickly from the Peninsula?",
        "why": "Reported: jets struck before troops advanced; rotating aircraft between theatres proved hard to sustain."
      },
      {
        "type": "predict",
        "entryId": "mys-les-daulat",
        "q": "Most of Malaysia's heavy fire units are on the Peninsula. Why base mobile fire units permanently in East Malaysia, and what does it cost?",
        "options": [
          "Sending detachments across the sea is hard to sustain, so local units cut transit time; the cost is thinning a small force",
          "Sabah has better ranges",
          "Peninsula bases are full"
        ],
        "answer": 0,
        "hint": "What did 2013 show about reinforcing across the sea?",
        "a": "Splitting few heavy units thins each theatre, so Malaysia favours guns light enough to airlift between them.",
        "why": "Splitting few heavy units thins each theatre, so Malaysia favours guns light enough to airlift between them."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "mys-1-2",
    "topic": "malaysia",
    "level": 1,
    "order": 2,
    "title": "Light Guns, Wheeled Guns and Mortars",
    "objective": "After this lesson you can explain why Malaysia values light, airliftable guns and fast wheeled guns, and how its mortars are organised.",
    "intro": "Malaysia needs guns that aircraft can carry between theatres and that move before counter-fire arrives.",
    "entryIds": [
      "mys-eq-105mm",
      "mys-eq-155mm",
      "mys-les-shoot-scoot",
      "mys-eq-mortars",
      "mys-eq-talos"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "mys-eq-105mm",
        "situation": "A close-support battery must reach a roadless jungle area in Sabah by medium helicopter.",
        "q": "Which gun fits, and why?",
        "options": [
          "A 1,650 kg light gun that a medium helicopter can carry",
          "The new wheeled 155mm gun, under 18 tonnes",
          "The towed 155mm gun, nearly 14 tonnes",
          "A rocket launcher"
        ],
        "answer": 0,
        "hint": "What can a medium helicopter lift?",
        "why": "Reported: the light gun can be carried under a helicopter or four to a transport aircraft, and reaches 17 km with extended-range rounds."
      },
      {
        "type": "scenario",
        "entryId": "mys-eq-155mm",
        "situation": "Malaysia chose a wheeled 155mm gun in June 2026 after trials of six candidates.",
        "q": "Which factor does the report stress?",
        "options": [
          "Reported: under 18 tonnes, so Malaysia's transport aircraft can carry it to East Malaysia",
          "It is tracked and armoured",
          "It fires guided rockets",
          "It is built entirely in Malaysia"
        ],
        "answer": 0,
        "hint": "How will the guns reach the other theatre in a crisis?",
        "why": "Light weight keeps airlift between the two theatres possible."
      },
      {
        "type": "order",
        "entryId": "mys-eq-155mm",
        "q": "Put Malaysia's path to a self-propelled 155mm howitzer in order.",
        "steps": [
          "2019: a US Excess Defense Articles M109 plan is cancelled",
          "2024: a Finance Ministry push for Slovakia's EVA M2 is rejected",
          "16 June 2026: KNDS and ADS are contracted for 18 CAESAR Mk I at Eurosatory"
        ],
        "why": "Reported: the 2019 Defence White Paper named self-propelled howitzers the primary indirect fire asset, including for coastal defence.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "mys-les-shoot-scoot",
        "situation": "Enemy counter-battery radars and drones can bring fire onto a gun position within about two minutes.",
        "q": "Which 155mm gun is more likely to survive, and why?",
        "options": [
          "Reported: the wheeled gun, which fires six rounds and leaves in under 1 minute 40 seconds",
          "The towed gun, because it has a crew of eight",
          "The towed gun, because it outranges the wheeled one",
          "Neither; only armour protects guns"
        ],
        "answer": 0,
        "hint": "Which gun can be gone before the reply lands?",
        "why": "Reported: survival now depends on speed of movement rather than heavy armour."
      },
      {
        "type": "match",
        "entryId": "mys-eq-mortars",
        "q": "Match each need to the mortar that meets it.",
        "pairs": [
          [
            "Heavy fire that keeps up with armoured vehicles",
            "A 120mm rifled mortar on armoured carriers"
          ],
          [
            "The battalion's own fire, moved by truck and fired dismounted",
            "81mm mortars"
          ],
          [
            "Fast, error-free mortar fire data",
            "Digital fire control in the mortar platoons"
          ],
          [
            "The platoon's own immediate fire",
            "60mm mortars"
          ]
        ],
        "reviewed": "P35",
        "why": "Organic mortars give each level instant fire without waiting for brigade guns."
      },
      {
        "type": "scenario",
        "entryId": "mys-eq-talos",
        "situation": "A planner wants a battalion's 81mm calls for fire to pass digitally into the artillery's fire network.",
        "q": "What do open sources say?",
        "options": [
          "Not found: whether the mortars' digital fire control links to the artillery's; they run on two different systems",
          "The two are confirmed as one network",
          "The mortars use the artillery's system directly",
          "Mortar calls can only go by voice"
        ],
        "answer": 0,
        "hint": "Were the two systems bought from the same maker?",
        "why": "Reported: digital mortar fire control replaced plotting boards, but its link to the artillery is unconfirmed."
      },
      {
        "type": "predict",
        "entryId": "mys-eq-155mm",
        "q": "With only 18 wheeled 155mm guns for two theatres, why choose a light wheeled gun over a tracked one, and what problem remains?",
        "options": [
          "Airlift, road speed and shoot-and-scoot let a small fleet move between theatres; splitting 18 guns leaves each thin",
          "Tracked guns cannot fire base-bleed shells",
          "Wheeled guns carry more armour"
        ],
        "answer": 0,
        "hint": "What matters most for a small fleet covering two theatres?",
        "a": "Reported: basing is unconfirmed, and splitting so few guns leaves each theatre thin.",
        "why": "Reported: basing is unconfirmed, and splitting so few guns leaves each theatre thin."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "mys-1-3",
    "topic": "malaysia",
    "level": 1,
    "order": 3,
    "title": "Rockets, Munitions and Coastal Fires",
    "objective": "After this lesson you can explain why Malaysia relies on unguided rocket saturation against landings, and what that costs.",
    "intro": "Malaysia's rockets are its longest-range weapons. They are unguided and built to saturate landing beaches and troop concentrations.",
    "entryIds": [
      "mys-org-astros",
      "mys-ttp-coastal-rockets",
      "mys-eq-munitions",
      "mys-pol-cluster",
      "mys-trn-keris-strike"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "mys-org-astros",
        "q": "Malaysia's rocket launcher trades the number of rockets for reach. Match each load to its reach.",
        "pairs": [
          [
            "32 small rockets",
            "9–30 km"
          ],
          [
            "16 medium rockets",
            "15–40 km"
          ],
          [
            "4 large rockets",
            "22–90 km"
          ]
        ],
        "reviewed": "P35",
        "why": "Bigger rockets reach further, but fewer fit on the launcher."
      },
      {
        "type": "scenario",
        "entryId": "mys-ttp-coastal-rockets",
        "situation": "The rocket brigade must rehearse its anti-landing mission, but land ranges on the Peninsula restrict long-range fire.",
        "q": "How does it train?",
        "options": [
          "Fire over the sea, with the navy, air force and maritime agencies clearing the area",
          "Fire only in simulators",
          "Fire only in East Malaysia",
          "Fire at reduced charges on a land range"
        ],
        "answer": 0,
        "hint": "Where is there room for 90 km of rocket fire, and where would a landing come from?",
        "why": "Firing over the sea gets round land range limits and rehearses the anti-landing mission."
      },
      {
        "type": "choice",
        "entryId": "mys-ttp-coastal-rockets",
        "q": "In a 2025 joint firing, six Malaysian launchers fired 256 unguided rockets while an allied launcher fired two guided ones. What does this show about Malaysia's approach?",
        "options": [
          "It relies on unguided area saturation: many rockets per target",
          "Its rockets are guided",
          "Its launchers fire slowly",
          "It cannot hit targets at sea"
        ],
        "answer": 0,
        "hint": "Compare the number of rockets each side used.",
        "why": "Without guided rockets, Malaysia covers an area with many rounds."
      },
      {
        "type": "scenario",
        "entryId": "mys-eq-munitions",
        "situation": "A commander asks a wheeled 155mm battery to destroy a single bunker 40 km away with one or two rounds.",
        "q": "What is the limit?",
        "options": [
          "The gun could fire guided shells, but Malaysia has no confirmed contract for them",
          "The gun cannot reach 40 km",
          "Its digital fire control makes every round precise",
          "Base-bleed shells are guided"
        ],
        "answer": 0,
        "hint": "Can unguided shells hit a point at 40 km?",
        "why": "Digital fire control improves accuracy, but unguided rounds cannot hit a point target at that range."
      },
      {
        "type": "choice",
        "entryId": "mys-pol-cluster",
        "q": "What is Malaysia's position on the treaty that bans cluster munitions?",
        "options": [
          "Not a party, and it may hold rockets that carry submunitions",
          "A full party that has destroyed its stocks",
          "It has signed but not ratified",
          "It has declared all its stocks"
        ],
        "answer": 0,
        "hint": "Has Malaysia joined the treaty at all?",
        "why": "Keeping submunition rockets preserves area anti-armour and anti-landing effects; Malaysia is a party to the mine ban treaty."
      },
      {
        "type": "scenario",
        "entryId": "mys-trn-keris-strike",
        "situation": "Malaysia plans a permanent regional combat training centre and wants to test the idea in the field.",
        "q": "What did the July 2026 exercise in Sabah use?",
        "options": [
          "Portable instrumentation brought by a partner's training centre: data systems, laser engagement kit and assessment tools",
          "A permanent instrumented centre already built",
          "Simulation only, with no live fire",
          "Training abroad"
        ],
        "answer": 0,
        "hint": "How can a centre be tested before it is built?",
        "why": "Keris Strike brought portable instrumentation to Sabah to test the concept."
      },
      {
        "type": "predict",
        "entryId": "mys-org-astros",
        "q": "Malaysia keeps unguided rockets, some able to carry submunitions. Why might this suit a small force facing landings, and what does it cost?",
        "options": [
          "They saturate landing areas out to 90 km; the cost is many rockets per target and reliance on aircraft for point targets",
          "They are more precise than guided rockets",
          "They need no care in storage"
        ],
        "answer": 0,
        "hint": "What does a landing look like as a target?",
        "a": "The costs: large ammunition loads, proof-firing of ageing rockets, and dependence on the air force for precision.",
        "why": "The costs: large ammunition loads, proof-firing of ageing rockets, and dependence on the air force for precision."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "mys-1-4",
    "topic": "malaysia",
    "level": 1,
    "order": 4,
    "title": "Finding Targets and Directing Fire",
    "objective": "After this lesson you can explain how Malaysia finds targets and directs fire, and where its sensors and systems still do not join up.",
    "intro": "Malaysia's radars sit in one regiment, its drones are new, and its fire control comes from many makers.",
    "entryIds": [
      "mys-eq-arthur",
      "mys-eq-uas",
      "mys-eq-anka",
      "mys-ttp-gunnery",
      "mys-eq-as4000",
      "mys-trn-pusarti"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "mys-eq-arthur",
        "situation": "Hostile guns shell a position in Sabah. Malaysia needs to locate them for counter-battery fire.",
        "q": "What limits its weapon-locating radar cover?",
        "options": [
          "All its locating radars sit in one regiment in Johor, so cover must stretch across two theatres",
          "Every brigade holds its own radars",
          "Its radars cannot locate guns",
          "Its radars have already been replaced"
        ],
        "answer": 0,
        "hint": "Where is the locating regiment based?",
        "why": "Reported: a replacement radar is listed but was unfunded in late 2025."
      },
      {
        "type": "scenario",
        "entryId": "mys-eq-uas",
        "situation": "Jungle canopy limits a ground observer to short distances. The target area is 20 km away and there is no airfield.",
        "q": "What does the army use?",
        "options": [
          "Reported: a hand-launched mini-drone with two operators, ready in under 10 minutes, reaching 30 km",
          "A long-endurance drone from an airbase",
          "A weapon-locating radar",
          "An observation post on the nearest hill"
        ],
        "answer": 0,
        "hint": "What needs no runway and can see over the trees?",
        "why": "Small drones gave real-time intelligence and damage assessment at the 2026 firepower demonstration."
      },
      {
        "type": "choice",
        "entryId": "mys-eq-anka",
        "q": "What does Malaysia use its long-endurance drones for?",
        "options": [
          "Surveillance over East Malaysia and the sea, with no confirmed weapons or link to army artillery",
          "Armed strikes for the artillery",
          "Training pilots",
          "Air defence"
        ],
        "answer": 0,
        "hint": "What gap did East Malaysia have?",
        "why": "Reported: they close a surveillance gap and could later cue joint and coastal fires."
      },
      {
        "type": "order",
        "entryId": "mys-ttp-gunnery",
        "q": "Put the rocket battery's correction of an unguided salvo in order.",
        "steps": [
          "Mobile weather stations supply upper-air wind, temperature and density",
          "Launchers fire initial pilot rockets",
          "A radar tracks the rockets in flight",
          "The fire control vehicle sends corrections to the launchers",
          "The battery fires its saturation salvo"
        ],
        "why": "Reported: unguided rockets need accurate weather data and trajectory tracking to tighten their spread."
      },
      {
        "type": "match",
        "entryId": "mys-eq-as4000",
        "q": "Match each need to the fire control that meets it.",
        "pairs": [
          [
            "One system across light guns, heavy mortars and 155mm guns",
            "A single integrated fire control family"
          ],
          [
            "The battalions' 81mm mortars",
            "A separate digital mortar fire control"
          ],
          [
            "Correcting unguided rocket salvos",
            "A radar that tracks the rockets"
          ]
        ],
        "reviewed": "P35",
        "why": "One family covers most guns, but rockets and mortars still use their own systems."
      },
      {
        "type": "scenario",
        "entryId": "mys-trn-pusarti",
        "situation": "Malaysia's artillery is about to convert crews to a gun that is new to the country.",
        "q": "Based on past practice, how is it likely to build the course?",
        "options": [
          "Send instructors abroad to train with the maker, then set up courses at home",
          "Train every crew abroad permanently",
          "Use only the existing course for the old gun",
          "Leave all training to the maker"
        ],
        "answer": 0,
        "hint": "How did Malaysia bring in its rocket system?",
        "why": "Reported: instructors trained abroad with the maker when the rockets were introduced."
      },
      {
        "type": "predict",
        "entryId": "mys-eq-as4000",
        "q": "Malaysia's artillery equipment comes from five countries. Why standardise on one fire control family and one school, and what gap remains?",
        "options": [
          "Common interfaces, training and safety standards; but rockets, mortars, radars and drones still run on separate systems",
          "It is required by law",
          "It lets the guns fire each other's ammunition"
        ],
        "answer": 0,
        "hint": "What does a small regiment gain from one standard?",
        "a": "Open sources do not confirm digital links between the separate systems.",
        "why": "Open sources do not confirm digital links between the separate systems."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "mys-1-5",
    "topic": "malaysia",
    "level": 1,
    "order": 5,
    "title": "Drones, Protection and Sustainment",
    "objective": "After this lesson you can explain how Malaysia protects its guns from the air, and why it builds skills at home but buys ammunition abroad.",
    "intro": "Malaysia's air defence is short-range and its counter-drone equipment improvised. Its industry policy builds local skills, but heavy ammunition still comes from abroad.",
    "entryIds": [
      "mys-eq-lm-industry",
      "mys-eq-gapu",
      "mys-les-cuas",
      "mys-sus-industry",
      "mys-sus-maintenance"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "mys-eq-lm-industry",
        "q": "Where does Malaysia stand on loitering munitions?",
        "options": [
          "At policy and prototype stage, with local production a flagship project",
          "It has an operational army loitering munition unit",
          "It imports them in large numbers",
          "It has rejected them"
        ],
        "answer": 0,
        "hint": "Has any unit been equipped yet?",
        "why": "No fielding dates, numbers or unit allocations are found in open sources."
      },
      {
        "type": "scenario",
        "entryId": "mys-eq-gapu",
        "situation": "A rocket battery on the Peninsula and a gun regiment in Sabah both need cover against aircraft and drones at the same time.",
        "q": "What limits Malaysia's ground air defence?",
        "options": [
          "Short and very short range only, with a single unit of its most modern system",
          "It has no air defence radars",
          "Its medium-range missiles are all in Sabah",
          "Air defence belongs to another service"
        ],
        "answer": 0,
        "hint": "How many of the modern units are there, and how far do they reach?",
        "why": "Malaysia has no medium-range missile; one modern unit cannot cover two theatres."
      },
      {
        "type": "match",
        "entryId": "mys-eq-gapu",
        "q": "Match each need to the air defence that meets it.",
        "pairs": [
          [
            "Low-flying aircraft near a key site",
            "Twin 35mm guns with fire control radars"
          ],
          [
            "Fast short-range threats",
            "A very fast short-range missile system"
          ],
          [
            "Warning of incoming rockets and shells",
            "A 3D radar with rocket, artillery and mortar alert"
          ]
        ],
        "reviewed": "P35",
        "why": "Guns, missiles and radar warning form short-range layers; there is no medium-range layer."
      },
      {
        "type": "scenario",
        "entryId": "mys-les-cuas",
        "situation": "A small quadcopter is spotted over a 105mm gun position.",
        "q": "Reported: what have Malaysian units practised against this threat?",
        "options": [
          "Improvised fire from machine guns on anti-drone tripods and vehicle-mounted heavy guns",
          "Dedicated jammers in every gun regiment",
          "Laser weapons already in service",
          "Missile interceptors at every gun"
        ],
        "answer": 0,
        "hint": "What equipment do the units actually have?",
        "why": "Dedicated counter-drone equipment is not found in service; lasers and passive radars are national projects."
      },
      {
        "type": "scenario",
        "entryId": "mys-sus-industry",
        "situation": "The maker's warranty ends on a batch of guns bought under Malaysia's industry policy.",
        "q": "Who carries out maintenance, repair and overhaul?",
        "options": [
          "Local firms only; the policy also requires at least 30 per cent local content in each purchase",
          "The foreign maker only",
          "Any firm chosen by tender, foreign or local",
          "Army units only, with no industry role"
        ],
        "answer": 0,
        "hint": "What does the policy say about post-warranty repair?",
        "why": "Local assembly and repair build engineering skills at home."
      },
      {
        "type": "scenario",
        "entryId": "mys-sus-maintenance",
        "situation": "Malaysia has contracted 18 CAESAR guns. A regiment also needs ammunition resupply and command vehicles.",
        "q": "What did Janes report in October 2026?",
        "options": [
          "Thailand's Chaiseri will supply 34 support vehicles for the CAESAR fleet",
          "Malaysia will reuse ASTROS II resupply trucks",
          "No support vehicles are planned",
          "The US will supply M992A3 ammunition carriers"
        ],
        "answer": 0,
        "why": "Reported: this adds to 6x6 MAN trucks and URO VAMTAC tractors. Small fleets from many supplier nations make depot maintenance more complex.",
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "mys-sus-industry",
        "q": "Malaysia ties contracts to local assembly and repair, but buys heavy rounds and rockets abroad. Why, and what is the risk?",
        "options": [
          "Batches of 18 guns are too small for deep local production; a crisis could cut ammunition supply",
          "Ammunition cannot legally be made in Malaysia",
          "Foreign shells are always cheaper"
        ],
        "answer": 0,
        "hint": "What does a factory need to be worth building?",
        "a": "Small batches limit economies of scale; a mixed fleet across two theatres also raises the maintenance load.",
        "why": "Small batches limit economies of scale; a mixed fleet across two theatres also raises the maintenance load."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "sgp-1-1",
    "topic": "singapore",
    "level": 1,
    "order": 1,
    "title": "Organisation and the Sense-Strike Network",
    "objective": "After this lesson you can explain how Singapore organises its artillery, and why it links sensors, intelligence and shooters in one network.",
    "intro": "Singapore Artillery, the headquarters that joins finding and striking targets, the forward STORM teams, and the digital network that links them.",
    "entryIds": [
      "sgp-org-overview",
      "sgp-org-storm",
      "sgp-org-hqss",
      "sgp-ttp-ops-int",
      "sgp-eq-ccis-bms"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "sgp-org-overview",
        "q": "Match each of Singapore's constraints to how its artillery answers it.",
        "pairs": [
          [
            "A small population and limited manpower",
            "Networked sensors and automated weapons"
          ],
          [
            "No large live-firing areas at home",
            "Major live firing overseas"
          ],
          [
            "Artillery and air strikes must be joined up forward",
            "One forward team plans both"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "scenario",
        "entryId": "sgp-org-overview",
        "situation": "Singapore's fire support relies on networked sensors, automated weapons and joint liaison teams.",
        "q": "Which constraints shape this?",
        "options": [
          "A small population and little room to train at home",
          "Long land borders to defend",
          "Too few equipment suppliers",
          "A rule against reservists serving in the artillery"
        ],
        "answer": 0,
        "hint": "Think about people and space.",
        "why": "The entry gives a small population and little room to train at home as the reasons for networking and automation."
      },
      {
        "type": "choice",
        "entryId": "sgp-org-storm",
        "q": "What is special about a Singapore STORM team?",
        "options": [
          "One forward team plans and directs both artillery and air strikes",
          "It directs air strikes only, while artillery uses separate observers",
          "It stays at division headquarters and never goes forward",
          "It fires its own guns"
        ],
        "answer": 0,
        "hint": "Its name is Strike Observer Mission: which strikes does it observe?",
        "why": "Joining air and land fire direction in one forward team speeds engagement and reduces the risk of hitting friendly forces."
      },
      {
        "type": "scenario",
        "entryId": "sgp-org-storm",
        "situation": "An armoured formation finds a high-value target. Artillery is ready to fire, and air force aircraft are flying in the same airspace.",
        "q": "What does the STORM team with the formation do?",
        "options": [
          "Fix the target's exact location, keep the artillery clear of the aircraft, and send a digital call for fire",
          "Send a voice report to division and wait",
          "Hold all fire until the aircraft leave",
          "Direct the aircraft only and leave the artillery to others"
        ],
        "answer": 0,
        "hint": "Both kinds of fire, one forward team: what must it do to use both safely?",
        "why": "STORM teams fix precise coordinates, deconflict ground fires with the air force, and send digital calls for fire."
      },
      {
        "type": "scenario",
        "entryId": "sgp-org-hqss",
        "situation": "A drone, a weapon-locating radar and a reconnaissance unit all report targets at the same time. Mortars, artillery and air support are available.",
        "q": "What does Singapore's sense-and-strike headquarters do?",
        "options": [
          "Combine the target reports and give each target to the most suitable weapon",
          "Send every target to the rocket launchers",
          "Let each sensor task its own weapon",
          "Pass every target to the air force"
        ],
        "answer": 0,
        "hint": "One headquarters sees all the sensors and all the weapons. What can it do that each sensor cannot?",
        "why": "Putting sensing and striking under one headquarters shortens the time from detection to engagement."
      },
      {
        "type": "scenario",
        "entryId": "sgp-ttp-ops-int",
        "situation": "Enemy jamming is degrading the network. A sensor reports a possible high-value target, and precision munitions are limited.",
        "q": "How is the target checked before precision munitions are used?",
        "options": [
          "Intelligence analysts inside the strike system check it against several sources first",
          "The nearest launcher fires as soon as it is detected",
          "Precision fire stops until the jamming ends",
          "The first sensor's report is accepted without checking"
        ],
        "answer": 0,
        "hint": "With few precision rounds, what must be true before one is used?",
        "why": "Analysts check high-value targets in real time from several sources, so precision rounds go only to verified, high-priority targets."
      },
      {
        "type": "predict",
        "entryId": "sgp-eq-ccis-bms",
        "q": "Singapore links analysts, drones and radars to its weapons through one digital network that recommends a weapon. Why does this suit a small conscript force?",
        "options": [
          "Fewer people can handle more sensors and weapons, with fewer errors and faster strikes",
          "It removes the need for soldiers altogether",
          "It lets each weapon choose its own targets"
        ],
        "answer": 0,
        "hint": "What is scarce in a small conscript force?",
        "a": "Digital fusion removes voice-radio errors and shortens the time from sensor to shooter, and the automated aids help fewer operators handle more sensors and weapons. It depends on the network staying up.",
        "why": "Digital fusion removes voice-radio errors and shortens the time from sensor to shooter, and the automated aids help fewer operators handle more sensors and weapons. It depends on the network staying up."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "sgp-1-2",
    "topic": "singapore",
    "level": 1,
    "order": 2,
    "title": "Automated Guns, Mortars and Shoot-and-Scoot",
    "objective": "After this lesson you can explain why Singapore is moving to automated guns and mortars, and how they help a small force survive.",
    "intro": "From the tracked Primus and the helicopter-portable Pegasus to the new Truck Mounted Gun and automated mortars.",
    "entryIds": [
      "sgp-eq-tmg",
      "sgp-eq-ssph",
      "sgp-eq-slwh",
      "sgp-eq-belrex-mortar",
      "sgp-eq-ammo",
      "sgp-ttp-shoot-scoot"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "sgp-eq-tmg",
        "situation": "Singapore must replace both a tracked gun and a towed gun, with a limited pool of conscripts.",
        "q": "What does the new Truck Mounted Gun offer?",
        "options": [
          "Automated loading and laying, so a smaller crew can fire it, and one fleet in place of two",
          "A tracked armoured chassis to keep up with tanks",
          "A lighter barrel so a helicopter can lift it",
          "Manual loading by a larger crew for a faster rate of fire"
        ],
        "answer": 0,
        "hint": "Which resource is scarce: people, or guns?",
        "why": "Reported: it loads projectile, propellant and fuze and lays the gun automatically, so a smaller crew fires it; one gun replaces two older fleets."
      },
      {
        "type": "choice",
        "entryId": "sgp-eq-tmg",
        "q": "Why is Singapore replacing two different 155mm guns with one automated wheeled gun?",
        "options": [
          "Automation cuts crew size, and one fleet is simpler to supply",
          "Wheeled guns always fire further than tracked guns",
          "Tracked guns are no longer made anywhere",
          "It allows cheaper ammunition"
        ],
        "answer": 0,
        "hint": "Two fleets or one: which is easier to supply and crew?",
        "why": "Full automation cuts crew size for a conscript force and speeds response; one gun replacing two fleets simplifies supply."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-ssph",
        "situation": "In the 1990s, Singapore needed protected 155mm guns that could keep up with its armour over regional roads and bridges.",
        "q": "Why did it develop the SSPH Primus at home?",
        "options": [
          "Existing tracked howitzers were too heavy or wide for regional roads and bridges",
          "No 155mm guns were for sale at all",
          "It wanted a wheeled gun for road speed",
          "It needed a gun light enough to lift under a helicopter"
        ],
        "answer": 0,
        "hint": "Think about the roads and bridges the gun had to cross.",
        "why": "Foreign tracked howitzers of the time were too heavy or wide for regional roads and bridges, so Primus was designed for them."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-slwh",
        "situation": "A force landed by helicopter must put 155mm guns on a position with no heavy tractors, then move them a short way after landing.",
        "q": "Which gun fits, and why?",
        "options": [
          "The Pegasus: light enough to lift under a helicopter, with its own small engine to move itself",
          "The tracked Primus",
          "The Truck Mounted Gun",
          "The vehicle-mounted mortar"
        ],
        "answer": 0,
        "hint": "Which gun can a helicopter carry, and move itself without a tractor?",
        "why": "Pegasus can be carried under heavy-lift helicopters or in a C-130, and its own engine moves it into and out of position."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-belrex-mortar",
        "situation": "A battalion's towed 120mm mortars are slow into action, need large crews and leave the crews exposed.",
        "q": "What does the vehicle-mounted automated mortar change?",
        "options": [
          "It comes into action faster, fires faster, needs fewer crew, and protects them",
          "It replaces the mortar with a 155mm gun for more range",
          "It removes the fire control so crews lay it by hand",
          "It must be towed by a separate truck"
        ],
        "answer": 0,
        "hint": "Compare a towed mortar with an automated one on a protected vehicle.",
        "why": "It deploys 80% faster, fires 67% faster, halves the crew and protects them from small arms and mines."
      },
      {
        "type": "match",
        "entryId": "sgp-eq-ammo",
        "q": "Match each kind of 155mm round to what it gives Singapore's guns.",
        "pairs": [
          [
            "Standard high-explosive shell",
            "The basic round, with shorter reach"
          ],
          [
            "Base-bleed shell",
            "Reaches further from the same gun"
          ],
          [
            "NATO-standard ammunition",
            "Can be shared with partners on overseas exercises"
          ]
        ],
        "reviewed": "P35"
      },
      {
        "type": "predict",
        "entryId": "sgp-ttp-shoot-scoot",
        "q": "Modern radars can find a firing battery within seconds. Why does Singapore pair automation with moving quickly?",
        "options": [
          "Automated weapons fire a quick burst and leave before return fire arrives, so a small crew survives",
          "Moving makes the guns more accurate",
          "Automation means the guns never need to move"
        ],
        "answer": 0,
        "hint": "How long can a battery stay where it fired?",
        "a": "Automated fire control and loading cut the time into action, so a small crew fires a short burst and moves before counter-fire arrives. Moving is the main defence.",
        "why": "Automated fire control and loading cut the time into action, so a small crew fires a short burst and moves before counter-fire arrives. Moving is the main defence."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "sgp-1-3",
    "topic": "singapore",
    "level": 1,
    "order": 3,
    "title": "Rockets, Precision Strike and Drones",
    "objective": "After this lesson you can explain how Singapore uses guided rockets and small drones, and why precision suits a small, built-up country.",
    "intro": "HIMARS and its guided rockets, the new Precision Land Shooter, and the DROID unit that brings in small drones.",
    "entryIds": [
      "sgp-eq-himars",
      "sgp-eq-gmlrs",
      "sgp-eq-pls",
      "sgp-eq-lm",
      "sgp-org-droid"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "sgp-eq-himars",
        "q": "Put a Singapore HIMARS fire mission in order.",
        "steps": [
          "Receive the target's coordinates digitally",
          "Get ready to fire within seconds",
          "Fire the rockets",
          "Drive away quickly to avoid return fire"
        ],
        "why": "The launcher fires and moves on before enemy counter-battery fire can arrive."
      },
      {
        "type": "choice",
        "entryId": "sgp-eq-himars",
        "q": "Why does a HIMARS launcher drive off quickly after firing?",
        "options": [
          "To avoid the enemy's return fire",
          "To reload at a depot after every rocket",
          "Because it cannot fire twice from one place",
          "To let the launcher cool down"
        ],
        "answer": 0,
        "hint": "Once it has fired, the enemy knows roughly where it is.",
        "why": "It moves off at up to 94 km/h to avoid counter-battery fire."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-gmlrs",
        "situation": "A hostile command post sits among buildings in a built-up area.",
        "q": "Why does a guided rocket with a single warhead suit this target?",
        "options": [
          "It hits one point, with less damage to the buildings around it",
          "It spreads small bomblets over a wide area",
          "It is cheaper than any shell",
          "It needs no target location"
        ],
        "answer": 0,
        "hint": "In a built-up area, what must be avoided around the target?",
        "why": "A single precise warhead lets the Army strike in built-up or sensitive areas where area weapons would cause too much damage."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-pls",
        "situation": "In a built-up area, a point target must be hit quickly, with little damage around it, and tube artillery would respond too slowly.",
        "q": "Why does Singapore want a precision strike system for this?",
        "options": [
          "Urban targets need quick, precise strikes with little damage around them",
          "Built-up areas have no room for any artillery",
          "Tube artillery cannot fire near cities at all",
          "To replace its rocket launchers"
        ],
        "answer": 0,
        "hint": "What do urban targets demand that ordinary shells cannot give quickly?",
        "why": "Urban terrain needs low-collateral weapons that hit point targets quickly, which is the role MINDEF gives the Precision Land Shooter."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-lm",
        "situation": "An analyst is asked whether Singapore has an in-service loitering munition.",
        "q": "What do open sources show?",
        "options": [
          "Not found: MINDEF has not confirmed a named in-service type; Reported: Asian Military Review called the PLS a loitering munition system, while Janes assessed it as a Spike NLOS launcher",
          "MINDEF has confirmed Switchblade 600 in service",
          "The PLS is officially confirmed as a loitering munition launcher",
          "Singapore has rejected loitering munitions"
        ],
        "answer": 0,
        "why": "No loitering munition in Army service is officially confirmed, and analysts disagree on what the PLS fires. The US, by contrast, publicly details its Switchblade and LASSO programmes.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "sgp-org-droid",
        "situation": "Small commercial drones change faster than normal buying and training cycles.",
        "q": "How has the SAF responded?",
        "options": [
          "A dedicated unit tests and fields small drones quickly and joins them up with aircraft and ground weapons",
          "Each battalion buys and develops its own drones",
          "It buys only large drones",
          "It relies on one long-range drone alone"
        ],
        "answer": 0,
        "hint": "How do you keep up with technology that changes every few months?",
        "why": "A dedicated unit shortens buying and tactics cycles, and links drones with manned aircraft and land shooters in strike exercises."
      },
      {
        "type": "predict",
        "entryId": "sgp-eq-himars",
        "q": "Why do precise weapons suit Singapore's small, built-up territory?",
        "options": [
          "Built-up areas call for strikes on single points with little damage around them, using few rounds",
          "Precise rockets are always cheaper than shells",
          "Singapore has no room for guns"
        ],
        "answer": 0,
        "hint": "In a crowded area, what matters more: volume of fire, or hitting exactly the right place?",
        "a": "Built-up areas call for low-collateral point strikes, and guided rockets can hit a deep target with few rounds.",
        "why": "Built-up areas call for low-collateral point strikes, and guided rockets can hit a deep target with few rounds."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "sgp-1-4",
    "topic": "singapore",
    "level": 1,
    "order": 4,
    "title": "Finding Targets and Technical Gunnery",
    "objective": "After this lesson you can explain how Singapore finds hostile fire and targets, and prepares accurate firing data.",
    "intro": "Weapon-locating radars, drones, weather and survey data, and what Singapore learned running radars under fire in Afghanistan.",
    "entryIds": [
      "sgp-les-counterfire",
      "sgp-eq-tpq53",
      "sgp-eq-safari-arthur",
      "sgp-eq-uav",
      "sgp-ttp-fams"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "sgp-les-counterfire",
        "situation": "From 2007 to 2013, Singapore Artillery deployed weapon-locating radar teams to Afghanistan, where rockets and mortars came from any direction.",
        "q": "What did the radar teams do for the bases they protected?",
        "options": [
          "Warned of incoming rockets and mortars and worked out where they were fired from",
          "Fired back with Singapore guns",
          "Directed air strikes",
          "Guarded convoys between bases"
        ],
        "answer": 0,
        "hint": "What does a weapon-locating radar do when a rocket is fired?",
        "why": "They ran the radars under real fire, warning bases and calculating firing points for the response."
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-tpq53",
        "situation": "A radar is watching one fixed sector. Mortar rounds start arriving from the side.",
        "q": "What should the operators do?",
        "options": [
          "Switch to watching all the way round, to cover fire from any direction",
          "Keep watching the fixed sector",
          "Shut the radar down and rely on observers",
          "Move to a new fixed sector and wait"
        ],
        "answer": 0,
        "hint": "Which mode sees fire coming from the side?",
        "why": "Watching a fixed sector reaches furthest, out to 60 km; rotating all the way round covers fire from any direction."
      },
      {
        "type": "choice",
        "entryId": "sgp-eq-safari-arthur",
        "q": "Why does Singapore keep a mix of tracked and wheeled weapon-locating radars?",
        "options": [
          "To keep counter-fire cover for armoured, motorised and static forces alike",
          "Because one radar can never see shells on its own",
          "To confuse enemy intelligence",
          "Because older radars cannot be retired"
        ],
        "answer": 0,
        "hint": "Different forces move in different ways. Which radar can keep up with each?",
        "why": "A mix of tracked and wheeled radars keeps counter-fire coverage for armoured, motorised and static forces."
      },
      {
        "type": "match",
        "entryId": "sgp-eq-safari-arthur",
        "q": "Match each radar or item to its description.",
        "pairs": [
          [
            "SAFARI",
            "Mortar and artillery to 40 km, rockets to 60 km, 10 targets at once"
          ],
          [
            "ARTHUR",
            "Artillery and mortars to 40 km, 100 rounds per minute, 8 targets at once"
          ],
          [
            "AN/TPQ-36 and AN/TPQ-37",
            "Legacy US radars still in FATA units"
          ],
          [
            "Bronco All-Terrain Tracked Carrier",
            "Reported: tracked chassis for SAFARI"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "sgp-eq-uav",
        "situation": "A battalion commander needs to see beyond the next hill now. The air force's larger drone is busy elsewhere.",
        "q": "What can the battalion use?",
        "options": [
          "Its own small drone, set up in minutes, sending live video",
          "A weapon-locating radar",
          "The precision strike launcher",
          "Nothing until the larger drone is free"
        ],
        "answer": 0,
        "hint": "What does the battalion carry for itself?",
        "why": "Its own small drones give commanders eyes beyond line of sight without waiting for air force assets."
      },
      {
        "type": "order",
        "entryId": "sgp-ttp-fams",
        "q": "Put Singapore's preparation for accurate unguided fire in order.",
        "steps": [
          "Recce and survey troops find safe gun positions and fix their location",
          "The weather system measures wind, temperature and pressure",
          "The weather data is sent to the batteries",
          "The gun command posts apply the corrections"
        ],
        "why": "Accurate position and weather data let unguided rounds hit with the first shots, saving ammunition and time."
      },
      {
        "type": "predict",
        "entryId": "sgp-eq-tpq53",
        "q": "Why does a weapon-locating radar that needs fewer people suit Singapore?",
        "options": [
          "A conscript force has limited manpower, so fewer soldiers can run each radar",
          "Fewer people make the radar more accurate",
          "The radar needs no training"
        ],
        "answer": 0,
        "hint": "What is in short supply in a small conscript army?",
        "a": "Automation lets fewer soldiers run each radar, which matters in a conscript force; all-round cover and digital links also speed counter-fire.",
        "why": "Automation lets fewer soldiers run each radar, which matters in a conscript force; all-round cover and digital links also speed counter-fire."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "sgp-1-5",
    "topic": "singapore",
    "level": 1,
    "order": 5,
    "title": "Safety, Sustainment and Overseas Training",
    "objective": "After this lesson you can explain how Singapore keeps automated guns safe, how it supports its artillery, and why it trains overseas.",
    "intro": "Gun safety after the 2019 accident, ammunition and field support, live firing overseas, and simulation at home.",
    "entryIds": [
      "sgp-ttp-fire-control",
      "sgp-sus-ammo",
      "sgp-trn-overseas",
      "sgp-trn-ai"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "sgp-ttp-fire-control",
        "situation": "A maintenance technician is inside a gun turret while the crew prepare to lower the barrel.",
        "q": "What do the safety rules require?",
        "options": [
          "The technician stays in a marked safe area, and the gun commander calls warnings before any barrel movement",
          "Technicians are exempt from the crew's drills",
          "The barrel may move once the crew can see the technician",
          "Only the driver controls barrel movement"
        ],
        "answer": 0,
        "hint": "Who must be protected, and how will they know the barrel is about to move?",
        "why": "After a fatal 2019 accident, the SAF marked safe areas in the turret and made warnings compulsory before any barrel movement, for crews and technicians alike."
      },
      {
        "type": "choice",
        "entryId": "sgp-ttp-fire-control",
        "q": "Why do automated gun turrets need strict drills before the barrel moves?",
        "options": [
          "Moving barrels and recoil can crush people inside the turret",
          "The drills make the gun fire faster",
          "The drills are only paperwork",
          "Automation removes all risk"
        ],
        "answer": 0,
        "hint": "Heavy machinery moving by itself, with people nearby...",
        "why": "Highly automated turrets bring pinch and recoil hazards in firing and maintenance, so crews need strict discipline."
      },
      {
        "type": "scenario",
        "entryId": "sgp-sus-ammo",
        "situation": "An artillery battalion deploys overseas for a major exercise. It needs port handling, transport and repairs, as well as ammunition.",
        "q": "How is it supported?",
        "options": [
          "A forward support group runs transport, supply and repair, while one central command manages ammunition",
          "The battalion carries everything itself, with no support unit",
          "Each gun crew arranges its own supplies",
          "Each battery keeps its own ammunition stock"
        ],
        "answer": 0,
        "hint": "Who handles the heavy, specialist work so the gunners can fire?",
        "why": "Ammunition is managed centrally, and forward support groups run field transport, supply and repair on big deployments."
      },
      {
        "type": "match",
        "entryId": "sgp-trn-overseas",
        "q": "Match each exercise or location to its description.",
        "pairs": [
          [
            "Exercise Thunder Warrior",
            "Annual 155mm live firing at Waiouru, New Zealand, since 1997"
          ],
          [
            "Exercise Forging Sabre",
            "Joint sense-strike in the US, over an area more than 20 times Singapore's size"
          ],
          [
            "Exercise Wallaby",
            "Combined-arms manoeuvre and live firing at Shoalwater Bay, Australia"
          ],
          [
            "Fort Sill and NTC",
            "Where the US Army does most division-level live firing at home"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "sgp-trn-overseas",
        "situation": "Singapore has no long-range live-firing areas at home.",
        "q": "How does it train at full range?",
        "options": [
          "It sends whole artillery units overseas to fire at full range",
          "It fires reduced charges on home ranges only",
          "It fires out over the sea off its own coast",
          "It relies on simulation alone"
        ],
        "answer": 0,
        "hint": "Where can a long-range gun fire safely if not at home?",
        "why": "Full-range live fire and large-scale manoeuvre cannot be done on a small island, so whole units train overseas."
      },
      {
        "type": "scenario",
        "entryId": "sgp-trn-ai",
        "situation": "National Service lasts two years, and ammunition and training land are limited.",
        "q": "How does the Artillery Institute give gunners more practice?",
        "options": [
          "More simulators and combined virtual exercises, so less live firing is needed",
          "A longer, four-year course",
          "More live firing on home ranges",
          "Sending every gunner abroad for training"
        ],
        "answer": 0,
        "hint": "How can you practise more without more shells or land?",
        "why": "Simulation gives more repetitions within a two-year national service and saves ammunition and land."
      },
      {
        "type": "predict",
        "entryId": "sgp-trn-overseas",
        "q": "What does training overseas give Singapore's artillery, and what does it cost?",
        "options": [
          "Ranges big enough for full-range fire and joint drills, at the cost of moving whole units abroad",
          "Cheaper ammunition, at no extra cost",
          "Training without needing any partners"
        ],
        "answer": 0,
        "hint": "Think about space gained, and the effort of getting there.",
        "a": "It gives ranges far larger than Singapore itself, for full-range live fire and joint sense-and-strike drills; the cost is moving whole units by sea and air each time.",
        "why": "It gives ranges far larger than Singapore itself, for full-range live fire and joint sense-and-strike drills; the cost is moving whole units by sea and air each time."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ind-1-1",
    "topic": "india",
    "level": 1,
    "order": 1,
    "title": "Organisation and the 155mm Plan",
    "objective": "After this lesson you can explain how India's single artillery arm masses fire, and why it is moving every gun to one calibre.",
    "intro": "India's Regiment of Artillery provides all guns, rockets and target acquisition to every formation. Since 1999 it has been moving to a single 155mm calibre.",
    "entryIds": [
      "ind-org-overview",
      "ind-ttp-integration",
      "ind-doc-farp",
      "ind-trn-deolali",
      "ind-trn-yudh-abhyas"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "ind-org-overview",
        "q": "Match each need to the part of India's artillery that meets it.",
        "pairs": [
          [
            "Deep area fire on troops, guns and supply",
            "Rocket regiments"
          ],
          [
            "Find targets by radar, drone and sound",
            "Surveillance and target acquisition units"
          ],
          [
            "Group several regiments to support a division",
            "An artillery brigade (reported)"
          ]
        ],
        "reviewed": "P35",
        "why": "One arm provides every kind of fire support, so it can be massed where it is needed."
      },
      {
        "type": "scenario",
        "entryId": "ind-org-overview",
        "situation": "A corps commander needs the fire of many regiments to land quickly on one decisive point.",
        "q": "Which feature of Indian organisation supports this?",
        "options": [
          "One arm provides guns, rockets, surveillance and target acquisition to every formation",
          "Each infantry brigade owns and trains its own artillery",
          "Rockets and guns sit in two separate services",
          "Fire support is held only at army level, never allotted down"
        ],
        "answer": 0,
        "hint": "Who controls all the guns and rockets?",
        "why": "One arm controlling all fire support lets India mass fire quickly, as at Kargil in 1999."
      },
      {
        "type": "scenario",
        "entryId": "ind-ttp-integration",
        "situation": "An infantry brigade plans an assault. Its commander wants artillery fire to land as the assault goes in, not before or after.",
        "q": "How does the Indian artillery arrange this?",
        "options": [
          "An artillery officer works at the brigade headquarters and plans fire with the manoeuvre plan; digital fire control links observers, command posts and batteries",
          "The artillery writes its plan separately after the manoeuvre plan is issued",
          "Infantry call for fire by voice only after the assault starts",
          "The guns fire a fixed bombardment the day before"
        ],
        "answer": 0,
        "hint": "When is the fire plan made, and by whom?",
        "why": "Indian doctrine treats the timing of fire with the assault as decisive, and plans the two together."
      },
      {
        "type": "match",
        "entryId": "ind-doc-farp",
        "q": "India draws its 155mm guns from several sources. Match each need to the source that meets it.",
        "pairs": [
          [
            "Build guns at home from Indian designs",
            "Indian-designed towed guns"
          ],
          [
            "Get proven tracked guns quickly, made in India",
            "A foreign design built under licence"
          ],
          [
            "Light guns for air-mobile mountain use",
            "Imported ultra-light howitzers"
          ],
          [
            "Upgrade old guns cheaply while new ones arrive",
            "Re-barrelling old 130mm guns to 155mm"
          ]
        ],
        "reviewed": "P35",
        "why": "One calibre, many sources: home designs, licence-built, imported and upgraded."
      },
      {
        "type": "scenario",
        "entryId": "ind-trn-deolali",
        "situation": "A new gunnery drill must reach every regiment, and standards must stay the same across the whole artillery.",
        "q": "Which institution does this, and how?",
        "options": [
          "The School of Artillery, with gunnery and doctrine faculties, a trials wing, simulators and ranges",
          "Each regiment writes and teaches its own drills",
          "All gunners are trained abroad",
          "Only during joint exercises"
        ],
        "answer": 0,
        "hint": "Where does one standard come from?",
        "why": "One school keeps gunnery standards uniform and spreads new drills quickly."
      },
      {
        "type": "choice",
        "entryId": "ind-trn-yudh-abhyas",
        "q": "What did the artillery part of India's 2026 joint exercise with US airborne troops test?",
        "options": [
          "How Indian fire control and observer drills fit allied procedures, with guns and rockets firing live",
          "A table-top exercise with no firing",
          "Allied gunners training on an Indian radar",
          "Indian gunners firing allied rockets abroad"
        ],
        "answer": 0,
        "hint": "What must work between two armies firing together?",
        "why": "Troops practised target identification and fire support coordination in desert and mountain terrain.",
        "reviewedP36": true
      },
      {
        "type": "predict",
        "entryId": "ind-doc-farp",
        "q": "Most Indian regiments still use older 105mm, 122mm and 130mm towed guns. What does moving to one 155mm calibre give, and how far has it got?",
        "options": [
          "One calibre simplifies ammunition and adds range; the change is far from complete",
          "It removes the need for rockets",
          "It is already complete"
        ],
        "answer": 0,
        "hint": "How many ammunition types must a mixed fleet carry?",
        "a": "India still runs thousands of older guns, so the plan approved in 1999 is far from finished.",
        "why": "India still runs thousands of older guns, so the plan approved in 1999 is far from finished."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ind-1-2",
    "topic": "india",
    "level": 1,
    "order": 2,
    "title": "Guns, Rockets and Loitering Munitions",
    "objective": "After this lesson you can explain which Indian guns and rockets suit which tasks, and why India gives loitering munitions to its artillery.",
    "intro": "India fields home-built towed guns, licence-built tracked guns, heavy rocket launchers and, now, loitering munitions inside its artillery.",
    "entryIds": [
      "ind-eq-dhanush",
      "ind-eq-atags",
      "ind-eq-k9-vajra",
      "ind-eq-pinaka",
      "ind-eq-smerch-puls",
      "ind-eq-loitering"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "ind-eq-dhanush",
        "situation": "India must replace old towed guns in large numbers and wants the gun built at home.",
        "q": "Which kind of gun fits?",
        "options": [
          "An Indian-made 155mm/45 towed howitzer developed from an imported design",
          "A tracked self-propelled howitzer",
          "An imported ultra-light howitzer",
          "A rocket launcher"
        ],
        "answer": 0,
        "hint": "What is needed in large numbers, and made at home?",
        "why": "Reported: more guns were approved in 2026; an auxiliary power unit lets it move short distances on its own."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-atags",
        "situation": "A towed battery must come into action without a survey party, and its unit wants less hydraulic maintenance.",
        "q": "Which features help?",
        "options": [
          "All-electric drives lay, load and ram the gun, and an automatic positioning system removes the need for survey",
          "Hydraulic rammers and a manual survey party",
          "A tracked chassis that carries its own survey team",
          "A shorter barrel that needs no laying"
        ],
        "answer": 0,
        "hint": "What replaces hydraulics, and what replaces the survey party?",
        "why": "Reported: this long-barrelled Indian gun reaches up to 48 km, but it is heavy."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-k9-vajra",
        "situation": "A mechanised formation needs 155mm fire that can move quickly after firing, in the plains and in high mountain sectors.",
        "q": "Which gun fits, and why?",
        "options": [
          "An armoured, tracked 155mm/52 gun, with engine changes on newer guns for high altitude",
          "A towed gun with an auxiliary power unit",
          "A towed gun with all-electric drives",
          "A 105mm field gun"
        ],
        "answer": 0,
        "hint": "What keeps up with armour and moves off at once after firing?",
        "why": "It is built in India under licence; more were approved in 2026."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-pinaka",
        "situation": "Enemy troops and guns are spread over a wide area, and enemy counter-battery fire is expected within minutes.",
        "q": "How does a rocket battery deal with this?",
        "options": [
          "Its six launchers put 72 rockets on the target area in under a minute, then move",
          "One launcher fires single rockets over ten minutes to adjust",
          "It stays in place to fire a second salvo",
          "It fires one guided rocket per target"
        ],
        "answer": 0,
        "hint": "How fast can a rocket battery empty its launchers?",
        "why": "Fast, heavy area fire, then an immediate move, beats the enemy's reply."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-smerch-puls",
        "situation": "A corps commander wants to strike reserves, command posts and supply hubs beyond the reach of 155mm guns and standard rockets.",
        "q": "What does India use for this?",
        "options": [
          "A heavy 300mm rocket launcher reaching about 70–90 km (reported)",
          "Towed 155mm howitzers",
          "Ultra-light howitzers",
          "Counter-battery radars"
        ],
        "answer": 0,
        "hint": "Which system reaches furthest?",
        "why": "Reported: its range goes beyond guns and standard rockets; numbers in service are not confirmed."
      },
      {
        "type": "choice",
        "entryId": "ind-eq-loitering",
        "q": "Where does India put its new loitering munitions?",
        "options": [
          "Inside the artillery, in new regiments and batteries",
          "Only with infantry battalions",
          "Only with the air force",
          "Nowhere yet: no contracts are signed"
        ],
        "answer": 0,
        "hint": "Which arm gains its own unmanned strike?",
        "why": "Artillery commanders gain their own persistent precision strike against valuable and moving targets."
      },
      {
        "type": "predict",
        "entryId": "ind-eq-pinaka",
        "q": "India's rocket launcher now has guided versions too. Where does it sit between area rockets and precision rockets?",
        "options": [
          "Its strength is fast, heavy area fire; guided versions add precision",
          "It is a pure precision weapon",
          "It is used only for training"
        ],
        "answer": 0,
        "hint": "What does a battery salvo of 72 rockets do?",
        "a": "Guided rockets add precision to what remains a fast area-fire system.",
        "why": "Guided rockets add precision to what remains a fast area-fire system."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ind-2-1",
    "topic": "india",
    "level": 2,
    "order": 3,
    "title": "From Radar to Rocket Salvo",
    "objective": "After this lesson you can explain how India links radars to rocket and gun batteries, and how new guns speed the first round.",
    "intro": "India's counter-battery chain runs from its own radars, through a fire control network, to batteries that fire and move at once.",
    "entryIds": [
      "ind-eq-swathi",
      "ind-eq-shakti",
      "ind-eq-gun-computers",
      "ind-eq-ammunition",
      "ind-ttp-shoot-scoot"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "ind-eq-shakti",
        "q": "Put an Indian counter-battery rocket mission in order.",
        "steps": [
          "A counter-battery radar locates the enemy weapon that fired",
          "The fire control network passes the target to a firing unit",
          "A rocket battery fires 72 rockets in under a minute",
          "The battery moves at once to escape the reply"
        ],
        "why": "The network shortens sensor-to-shooter time; moving at once matters because a position that stays put becomes a target."
      },
      {
        "type": "match",
        "entryId": "ind-eq-swathi",
        "q": "Match each target or version to what Swathi can do.",
        "pairs": [
          [
            "Mortars",
            "Reported: located at 2–20 km"
          ],
          [
            "Guns",
            "Reported: located at 2–30 km"
          ],
          [
            "Rockets",
            "Reported: located at 4–48 km; published rocket figures vary"
          ],
          [
            "Mountain version",
            "Lighter, on a 6×6 truck"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-swathi",
        "situation": "An Indian battery is firing at a target no observer can see, and its rounds may be falling off target.",
        "q": "How can India's counter-battery radar help?",
        "options": [
          "Its second mode tracks India's own rounds so the fall of shot can be corrected",
          "Its stored weapon locations replace the need for correction",
          "Its mountain version lays the guns directly",
          "It can only locate enemy weapons"
        ],
        "answer": 0,
        "hint": "The radar can track shells. Whose shells?",
        "why": "The same radar that finds enemy guns can watch friendly rounds and correct them."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-gun-computers",
        "situation": "A new Indian howitzer halts in a fresh position. The crew must fire the first round quickly, and each round's exit speed varies slightly.",
        "q": "Which equipment speeds the first round and improves its accuracy?",
        "options": [
          "An automatic positioning system lays the gun without survey, and a muzzle velocity radar measures each round's speed",
          "A survey party lays the gun by hand, and the crew fire a ranging round",
          "Thermal sights calculate the firing data",
          "The counter-battery radar lays the gun"
        ],
        "answer": 0,
        "hint": "What replaces survey, and what measures each round?",
        "why": "New guns carry ballistic computers, muzzle velocity radars and inertial alignment."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-ammunition",
        "situation": "A supplier offers India a new 155mm gun that fires only its own range of shells.",
        "q": "Why would it fail an Indian tender?",
        "options": [
          "Tenders require new guns to fire all existing 155mm rounds in army stock",
          "Tenders require 130mm guns",
          "India buys only guns that fire guided shells",
          "India requires each gun type to have its own ammunition"
        ],
        "answer": 0,
        "hint": "What happens to supply if every gun needs different shells?",
        "why": "Common ammunition across gun types reduces supply friction in a long war."
      },
      {
        "type": "choice",
        "entryId": "ind-eq-shakti",
        "q": "What does India's artillery fire control network do that a single gun's computer does not?",
        "options": [
          "It automates fire control across echelons, manages planning and logistics, and lets commanders mass several regiments",
          "It computes firing data for one gun only",
          "It is a radar that locates enemy guns",
          "It replaces the need for observers"
        ],
        "answer": 0,
        "hint": "Who needs to see all the regiments at once?",
        "why": "Developed in India, it lets commanders combine the fire of many regiments."
      },
      {
        "type": "predict",
        "entryId": "ind-ttp-shoot-scoot",
        "q": "Counter-battery radars and drones make a gun position that stays put a target. How do Indian rocket and self-propelled units respond?",
        "options": [
          "They drill firing and moving at once",
          "They dig in deeper after each mission",
          "They fire only at night"
        ],
        "answer": 0,
        "hint": "What does a rocket battery do straight after its salvo?",
        "a": "Rocket batteries move straight after firing, and tracked guns move off quickly.",
        "why": "Rocket batteries move straight after firing, and tracked guns move off quickly."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ind-3-1",
    "topic": "india",
    "level": 3,
    "order": 4,
    "title": "Mountains, Calibre and Home Industry",
    "objective": "After this lesson you can explain how India gets guns into high mountains, why it keeps one calibre but many guns, and why it builds at home.",
    "intro": "India's high borders have few roads, and a long war could cut foreign supply. Both shape the guns India chooses and where they are made.",
    "entryIds": [
      "ind-eq-mountain",
      "ind-doc-farp",
      "ind-eq-atags",
      "ind-eq-k9-vajra",
      "ind-sus-industry"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "ind-eq-mountain",
        "situation": "Troops on a roadless Himalayan ridge need more gun support quickly.",
        "q": "How can India get 155mm guns onto the ridge?",
        "options": [
          "Move light, air-portable howitzers by air",
          "Drive tracked guns up to the ridge",
          "Tow heavy towed guns up by truck",
          "Use long-range rockets from the plains instead"
        ],
        "answer": 0,
        "hint": "What can reach a ridge with no road?",
        "why": "High borders have few roads, so artillery must be flown or dropped into isolated positions."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-atags",
        "situation": "A planner must place guns for two tasks: a long-range position on the plains, and a roadless ridge reachable only by air.",
        "q": "Which pairing fits?",
        "options": [
          "The long-barrelled Indian towed gun on the plains for range; the light air-portable howitzer on the ridge",
          "The light howitzer on the plains for range; the heavy towed gun on the ridge",
          "The heavy towed gun for both",
          "The light howitzer for both"
        ],
        "answer": 0,
        "hint": "Which gun reaches furthest, and which can fly?",
        "why": "Reported: the long-barrelled gun reaches up to 48 km but weighs much more; the light gun can be flown in."
      },
      {
        "type": "choice",
        "entryId": "ind-eq-mountain",
        "q": "India is moving everything to 155mm. Why did it approve a new 105mm gun in April 2025?",
        "options": [
          "It needs a paradroppable, truck-mounted gun to reach isolated valleys on high borders",
          "105mm guns outrange 155mm guns in the mountains",
          "The 155mm plan was cancelled",
          "To replace its rocket launchers"
        ],
        "answer": 0,
        "hint": "What can be dropped by parachute into a roadless valley?",
        "why": "Extreme altitude and few roads justify a light gun alongside the 155mm plan."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-k9-vajra",
        "situation": "India's tracked self-propelled guns must now serve on high-altitude northern borders as well as in the desert and plains.",
        "q": "How have newer guns been adapted?",
        "options": [
          "Newer guns have engine changes for high altitude",
          "They have been converted to towed guns",
          "Their barrels have been shortened",
          "They are flown in like the light howitzers"
        ],
        "answer": 0,
        "hint": "What does thin air do to an engine?",
        "why": "Armoured, tracked guns give mountain sectors fire that can move quickly after firing."
      },
      {
        "type": "scenario",
        "entryId": "ind-sus-industry",
        "situation": "In a long war, a foreign supplier cuts off guns and spares.",
        "q": "How is India preparing its industrial base for this?",
        "options": [
          "Moving from state ordnance factories alone to a mixed public and private base building guns, launchers and loitering munitions",
          "Buying all new guns abroad from one supplier",
          "Keeping production in state factories only",
          "Ending artillery production and relying on rockets"
        ],
        "answer": 0,
        "hint": "Who besides state factories can build guns?",
        "why": "Home production protects India from foreign supply cuts; private makers scaled up only recently."
      },
      {
        "type": "match",
        "entryId": "ind-sus-industry",
        "q": "Match each item to its place in India's gun industry.",
        "pairs": [
          [
            "Bharat Forge",
            "Reported: 60 per cent of ATAGS production"
          ],
          [
            "Tata Advanced Systems",
            "Reported: 40 per cent of ATAGS production"
          ],
          [
            "New towed gun tenders",
            "A 20-year service life and a barrel life of 1,500 full-charge rounds"
          ],
          [
            "State ordnance factories",
            "India's artillery producers before private firms joined"
          ]
        ],
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "ind-doc-farp",
        "q": "India standardises on 155mm, yet keeps towed, tracked and ultra-light guns from many sources. Why one calibre, but not one gun?",
        "options": [
          "One calibre simplifies ammunition; different settings need different guns",
          "One gun could not be built in India",
          "Each army region chooses its own"
        ],
        "answer": 0,
        "hint": "Do plains, armour and roadless mountains need the same gun?",
        "a": "Towed guns replace old ones at scale, tracked guns serve armour and mountains, and light guns fly in where there are no roads.",
        "why": "Towed guns replace old ones at scale, tracked guns serve armour and mountains, and light guns fly in where there are no roads."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "ind-4-1",
    "topic": "india",
    "level": 4,
    "order": 5,
    "title": "From Kargil to Drones: Mass and Survivability",
    "objective": "After this lesson you can explain what Kargil taught India about massed fire, and how it is adding survivability without losing mass.",
    "intro": "The 1999 Kargil conflict showed that massed artillery decides mountain assaults. Recent wars show that static guns are vulnerable. India is trying to keep both lessons.",
    "entryIds": [
      "ind-les-kargil",
      "ind-eq-swathi",
      "ind-les-modern",
      "ind-eq-loitering",
      "ind-eq-k9-vajra"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "ind-les-kargil",
        "situation": "Reported: in the 1999 Kargil conflict, up to 120 guns supported single battalion attacks.",
        "q": "What did this show?",
        "options": [
          "Massed 155mm artillery could decide mountain assaults",
          "Artillery could not be used in the mountains",
          "Rockets had replaced guns in the mountains",
          "Single guns with precision rounds were enough"
        ],
        "answer": 0,
        "hint": "What happened when so many guns fired for one attack?",
        "why": "Kargil remains India's reference for fire density in the mountains, and drove its 155mm plan."
      },
      {
        "type": "choice",
        "entryId": "ind-eq-swathi",
        "q": "Reported: at Kargil, enemy artillery caused about 80 per cent of Indian casualties. Which gap did this expose, and what did India build?",
        "options": [
          "It lacked modern weapon-locating radars, so it built its own counter-battery radar",
          "It lacked rocket launchers, so it bought heavy rockets",
          "It lacked loitering munitions, so it raised new regiments",
          "It lacked 105mm guns, so it approved a new one"
        ],
        "answer": 0,
        "hint": "To fight back against enemy guns, what must you first do?",
        "why": "India's own counter-battery radar locates mortars, guns and rockets, with a lighter mountain version."
      },
      {
        "type": "choice",
        "entryId": "ind-les-kargil",
        "q": "How did India's path after Kargil differ from the US Army's in the 2000s?",
        "options": [
          "The US moved to precision fires for counter-insurgency; India kept massed 155mm fire",
          "India abandoned massed fire for precision; the US kept massed fire",
          "Both armies gave up cannon artillery for rockets",
          "Both armies moved away from 155mm guns"
        ],
        "answer": 0,
        "why": "Kargil showed India that fire density decides mountain assaults, and it remains India's reference.",
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "ind-les-modern",
        "situation": "Analysis: recent wars show that static towed guns are vulnerable to drone-directed counter-fire.",
        "q": "Which 2026 Indian decisions follow this lesson?",
        "options": [
          "Approval for more tracked self-propelled guns, and contracts for loitering munitions",
          "Cancelling all towed gun orders",
          "Moving all guns into fixed, fortified positions",
          "Ending the counter-battery radar programme"
        ],
        "answer": 0,
        "hint": "What helps a gun survive, and what gives the artillery its own strike?",
        "why": "Analysis: the shift is toward armoured mobility and artillery that owns its own unmanned strike."
      },
      {
        "type": "scenario",
        "entryId": "ind-eq-loitering",
        "situation": "An artillery commander needs persistent precision strike against valuable, moving targets, without asking another arm for support.",
        "q": "What is India giving its artillery for this?",
        "options": [
          "Loitering munitions in new artillery regiments and batteries",
          "More 105mm field guns",
          "A second radar mode",
          "Unguided heavy rockets"
        ],
        "answer": 0,
        "hint": "What can wait overhead and strike a target that moves?",
        "why": "In August 2026 India signed contracts for launch systems and hundreds of munitions."
      },
      {
        "type": "match",
        "entryId": "ind-les-modern",
        "q": "Match each 2026 decision to the change it shows.",
        "pairs": [
          [
            "Approval for more tracked self-propelled guns",
            "Mobility and survivability"
          ],
          [
            "Loitering munition contracts for the artillery",
            "Artillery owning its own unmanned strike"
          ],
          [
            "Newer guns adapted for altitude",
            "Serving on the high northern borders"
          ]
        ],
        "reviewed": "P35",
        "why": "India adds mobility and its own drones while keeping massed fire as its reference."
      },
      {
        "type": "predict",
        "entryId": "ind-les-modern",
        "q": "How do India's 2026 choices try to keep mass while improving survivability, and why is part of this marked as analysis?",
        "options": [
          "It keeps massed 155mm fire but adds tracked guns and its own loitering munitions; the link to recent wars is the report's reading",
          "It gives up massed fire entirely",
          "It relies on fixed bunkers"
        ],
        "answer": 0,
        "hint": "Which part is a fact, and which is someone's interpretation?",
        "a": "The purchases are facts; connecting them to recent wars is analysis.",
        "why": "The purchases are facts; connecting them to recent wars is analysis."
      }
    ],
    "addedIn": "2026.12"
  },
  {
    "id": "kor-1-5",
    "topic": "south-korea",
    "level": 1,
    "order": 5,
    "addedIn": "2026.12",
    "title": "Drones, Longer Reach and Rocket Defence",
    "objective": "After this lesson you can explain how South Korea extends its reach and defends against rockets it cannot stop at the source.",
    "intro": "South Korea is buying drones in mass, shells that reach further, its own long-endurance surveillance drone, and a rocket defence system.",
    "entryIds": [
      "kor-org-drone-hq",
      "kor-les-drones",
      "kor-eq-er-shell",
      "kor-eq-muav",
      "kor-eq-lamd"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "kor-les-drones",
        "situation": "In 2025 the ROK military planned to abolish the Drone Operations Command after its role in the December 2024 martial law affair.",
        "q": "What did the Ministry do instead, and why?",
        "options": [
          "Disbanded it and moved all drones to the Air Force",
          "Kept it unchanged as an operational strike command",
          "Turned it into a policy body, later replaced by the Defense Drone Headquarters, because drones proved decisive in Ukraine and the US–Iran war",
          "Handed drone policy to the US under Combined Forces Command"
        ],
        "answer": 2,
        "why": "Korea JoongAng Daily reports the Ministry reversed the abolition plan because of drone lessons from Ukraine and the US–Iran war. The Defense Drone Headquarters replaced the command on 2 November 2026.",
        "retired": true
      },
      {
        "type": "match",
        "entryId": "kor-org-drone-hq",
        "q": "Match each part of the June 2026 drone policy to its figure or system.",
        "pairs": [
          [
            "Expendable drones to buy",
            "More than 20,000"
          ],
          [
            "Drone operators to train",
            "500,000"
          ],
          [
            "Training drones",
            "About 60,000 home-made commercial drones"
          ],
          [
            "Long-range loitering munition",
            "K-LUCAS"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "kor-eq-er-shell",
        "situation": "A howitzer battery must engage enemy long-range guns while staying as far as possible from their reply.",
        "q": "What does the new extended-range shell change?",
        "options": [
          "It reaches about 60 km, over 30% further, by combining base bleed with a rocket motor",
          "It doubles the rate of fire",
          "It replaces counter-battery radar",
          "It lets the gun fire heavier shells"
        ],
        "answer": 0,
        "hint": "Two ways to add range: less drag, and extra thrust.",
        "why": "Longer reach lets batteries fire from further back, out of reach of most replies."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-lamd",
        "q": "Why does South Korea need rocket defence as well as counter-battery fire?",
        "options": [
          "Counter-battery fire cannot stop rockets already in flight",
          "Rocket defence replaces its howitzers",
          "Rocket defence is an attack weapon",
          "It guides friendly shells"
        ],
        "answer": 0,
        "hint": "What about the rockets fired before the launcher is hit?",
        "why": "Counter-battery fire destroys launchers; rocket defence is the other half of the fight, against rounds already airborne."
      },
      {
        "type": "predict",
        "entryId": "kor-eq-muav",
        "q": "What does a long-endurance surveillance drone add to South Korea's deep-strike missiles and rockets?",
        "options": [
          "Its own eye on deep targets for long periods, though it still needs fast links to the shooters",
          "It strikes the targets itself",
          "It replaces the missiles"
        ],
        "answer": 0,
        "hint": "Before a deep strike, someone must find and watch the target.",
        "a": "A national sensor can watch deep targets without relying on an ally's aircraft, but only fast links turn sight into strikes.",
        "why": "A national sensor can watch deep targets without relying on an ally's aircraft, but only fast links turn sight into strikes."
      },
      {
        "type": "choice",
        "entryId": "kor-org-drone-hq",
        "q": "Why does South Korea want every unit able to fly drones?",
        "options": [
          "Small loitering munitions then become a common fire asset, not a specialist one",
          "To replace all artillery",
          "To cut the size of the army",
          "Drones need no training"
        ],
        "answer": 0,
        "hint": "What changes when drones are everyone's weapon?",
        "why": "Mass drone skills spread cheap precision strike across the whole force."
      }
    ]
  },
  {
    "id": "kor-1-6",
    "topic": "south-korea",
    "level": 1,
    "order": 6,
    "addedIn": "2026.12",
    "title": "Training Together and the Lessons of Yeonpyeong",
    "objective": "After this lesson you can explain how South Korea and its ally train air and artillery together, and what the 2010 shelling taught.",
    "intro": "Air and artillery share the same sky over the peninsula, and the 2010 shelling of Yeonpyeong Island showed that small attacks need fast local replies.",
    "entryIds": [
      "kor-ttp-air-ground",
      "kor-trn-counterfire-ftx",
      "kor-trn-kctc",
      "kor-les-yeonpyeong",
      "kor-sus-shell-stocks"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "kor-ttp-air-ground",
        "situation": "Rockets, attack jets and attack helicopters must strike the same target area in quick succession.",
        "q": "How were they kept from endangering each other?",
        "options": [
          "Artillery and aircraft were kept apart sideways, and jets and helicopters by height",
          "Each struck on a different day",
          "All aircraft flew above 10 km",
          "Rockets fired only after the aircraft had landed"
        ],
        "answer": 0,
        "hint": "Think in two directions: across the ground and up in the air.",
        "why": "Agreed separation rules let air and artillery strike in quick succession without fratricide."
      },
      {
        "type": "scenario",
        "entryId": "kor-trn-kctc",
        "situation": "An allied battalion fires 1,362 mortar rounds during a rotation at South Korea's combat training centre, but only six are scored.",
        "q": "What caused this, and what is the training risk?",
        "options": [
          "The training centre's laser kit could not register those mortars, so units may learn to ignore indirect fire",
          "The mortars were out of range",
          "The enemy force was immune to mortars by rule",
          "Most rounds were duds"
        ],
        "answer": 0,
        "hint": "How are hits scored at the training centre?",
        "why": "Training that cannot score indirect fire teaches units to discount it."
      },
      {
        "type": "order",
        "entryId": "kor-les-yeonpyeong",
        "q": "Put South Korea's response to the Yeonpyeong shelling in order.",
        "steps": [
          "North Korea shells Yeonpyeong Island",
          "A combined plan for answering provocations is signed",
          "Radars run around the clock to give residents a 90-second warning",
          "A tunnel-busting missile enters service"
        ],
        "why": "The attack came first; plans, sensors and new weapons followed.",
        "reviewedP36": true
      },
      {
        "type": "choice",
        "entryId": "kor-trn-counterfire-ftx",
        "q": "Why is counter-fire rehearsed as one combined sequence, not unit by unit?",
        "options": [
          "It is the first wartime task, and it only works as a linked system of sensors and weapons",
          "Single units cannot fire live",
          "It saves ammunition",
          "Each unit is too small to fire alone"
        ],
        "answer": 0,
        "hint": "What must happen between the radar and the missile, howitzer and launcher?",
        "why": "Counter-fire is a system: finding, deciding and striking must be practised together."
      },
      {
        "type": "predict",
        "entryId": "kor-sus-shell-stocks",
        "q": "South Korea lent 155mm shells to its ally in 2023. What does that show, and what is the risk?",
        "options": [
          "It held large peacetime stocks, but lending draws them down",
          "It had too many shells to store",
          "Its own guns could not fire them"
        ],
        "answer": 0,
        "hint": "Stocks deter, but only while they are there.",
        "a": "Large stocks are a deterrent; lending them shows how fast they can shrink, so production matters.",
        "why": "Large stocks are a deterrent; lending them shows how fast they can shrink, so production matters."
      }
    ]
  },
  {
    "id": "kpa-1-6",
    "topic": "north-korea",
    "level": 1,
    "order": 6,
    "addedIn": "2026.12",
    "title": "Observers, Bunkers and How Much Fire Reaches Seoul",
    "objective": "After this lesson you can explain the weak points of North Korean artillery: its observers, its fixed bunkers, and its real rate of fire.",
    "intro": "Counting North Korea's guns overstates the threat. Its observers, bunkers, rate of fire and dud rate all limit what reaches Seoul.",
    "entryIds": [
      "kpa-ttp-ops",
      "kpa-ttp-harts-gunnery",
      "kpa-les-seoul-model",
      "kpa-eq-saetbyol4",
      "kpa-trn-officers",
      "kpa-trn-drills"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "kpa-ttp-ops",
        "situation": "A South Korean unit wants to reduce the accuracy of North Korean artillery in its sector without first destroying every gun.",
        "q": "Based on the entry, what is the most direct way?",
        "options": [
          "Screen or suppress the North Korean observation posts with smoke and counter-fire",
          "Wait for the guns to run out of ammunition",
          "Move all troops into the open",
          "Jam the guns' satellite receivers"
        ],
        "answer": 0,
        "hint": "How do the observers see the targets?",
        "why": "Analysis: observers rely mainly on the naked eye and binoculars, so smoke and nearby fire take away the guns' eyes.",
        "reviewedP36": true
      },
      {
        "type": "choice",
        "entryId": "kpa-ttp-harts-gunnery",
        "q": "What is the main trade-off of laying guns from aiming marks inside fixed bunkers?",
        "options": [
          "A fast, simple first salvo on planned targets, but rigid once targets shift or guns must move",
          "Very long range but no protection",
          "High mobility but a slow first salvo",
          "Digital accuracy but heavy crews"
        ],
        "answer": 0,
        "hint": "What do wall marks make easy, and what do they make hard?",
        "why": "Reported: marks and wire suit conscript crews firing planned targets, but tie the guns to fixed positions."
      },
      {
        "type": "scenario",
        "entryId": "kpa-les-seoul-model",
        "situation": "A briefing says North Korea could fire hundreds of thousands of rounds at Seoul in the first hour.",
        "q": "Which points from the 2025 study would you raise?",
        "options": [
          "Sustained rates are low, about a quarter of rounds may be duds, and buildings shrink each round's lethal radius",
          "None: every tube means rounds delivered",
          "All the guns are invulnerable in tunnels",
          "Seoul is beyond the range of all its artillery"
        ],
        "answer": 0,
        "hint": "Count rounds that arrive and work, not guns.",
        "why": "Analysis: the study models about 475 rounds in the first hour from guns in shelters; duds and city buildings cut the effect further."
      },
      {
        "type": "match",
        "entryId": "kpa-trn-drills",
        "q": "Match each event to its date.",
        "pairs": [
          [
            "Artillery firing drill in range of Seoul",
            "7 March 2024"
          ],
          [
            "Firing contest after the Ukraine lessons conference",
            "29 May 2025"
          ],
          [
            "Western-area firing contest on the Day of the Sun",
            "15 April 2026"
          ],
          [
            "Joint rocket, missile and drone drill at Wonsan",
            "12 September 2026"
          ]
        ],
        "retired": true
      },
      {
        "type": "predict",
        "entryId": "kpa-eq-saetbyol4",
        "q": "North Korea is building more hangars for a large surveillance drone. Why might it still struggle to use it to cue deep fires?",
        "options": [
          "Without fast, reliable data links it can watch but not pass targets to the guns in time",
          "It cannot fly at night",
          "It is too small to carry cameras"
        ],
        "answer": 0,
        "hint": "What links the drone's picture to the launchers?",
        "a": "Analysis: airspace control and long-distance, high-speed communications are challenges it has not yet met.",
        "why": "Analysis: airspace control and long-distance, high-speed communications are challenges it has not yet met."
      }
    ]
  },
  {
    "id": "aus-1-5",
    "topic": "australia",
    "level": 1,
    "order": 5,
    "addedIn": "2026.12",
    "title": "Training the Gunners and Testing New Kit",
    "objective": "After this lesson you can explain how a small army keeps artillery standards consistent, tests new equipment, and controls armed drones.",
    "intro": "Australia's artillery is small, so it trains at one school and tests new equipment on a few large exercises. Armed drones raise new questions of authority.",
    "entryIds": [
      "aus-trn-school",
      "aus-trn-exercises",
      "aus-les-fpv-authority"
    ],
    "exercises": [
      {
        "type": "choice",
        "entryId": "aus-trn-school",
        "q": "Why does Australia train all its artillery trades at one school?",
        "options": [
          "To keep gunnery, communications and range safety to one standard across a small army",
          "There is only one range",
          "Instructors refuse to travel",
          "To keep equipment secret"
        ],
        "answer": 0,
        "hint": "What matters in a small army where everyone must work together?",
        "why": "One school keeps one standard."
      },
      {
        "type": "scenario",
        "entryId": "aus-trn-exercises",
        "situation": "Australia has just received long-range rocket launchers, long-range missiles and a new air defence system, and wants to test them with allies at scale.",
        "q": "How did Australia test them?",
        "options": [
          "On a large coalition exercise, firing alongside allied launchers",
          "Small unit drills only",
          "By simulation only",
          "By waiting several years"
        ],
        "answer": 0,
        "hint": "Where does a small army get large-scale rehearsal?",
        "why": "A few big coalition exercises are where new fires equipment is tested first."
      },
      {
        "type": "predict",
        "entryId": "aus-les-fpv-authority",
        "q": "Why does an armed first-person-view drone raise a question that a mortar or howitzer does not?",
        "options": [
          "It puts finding, identifying and striking in one operator's hands, so who may clear the strike must be set out",
          "It is less accurate",
          "It cannot be used near friendly troops"
        ],
        "answer": 0,
        "hint": "With a gun, how many people check the target before it is hit?",
        "a": "The checks between observer and shooter prevent mistakes; cheap drones remove them unless doctrine puts them back (analysis).",
        "why": "The checks between observer and shooter prevent mistakes; cheap drones remove them unless doctrine puts them back (analysis)."
      }
    ]
  },
  {
    "id": "rus-1-5",
    "topic": "russia",
    "level": 1,
    "order": 5,
    "addedIn": "2026.12",
    "title": "Commanders Forward and Fire Norms",
    "objective": "After this lesson you can explain why Russian artillery commanders sit with the units they support, and why Russian fire plans use so much ammunition.",
    "intro": "Russian artillery commanders work beside the manoeuvre commander, not with their guns. Their fire plans use set norms of rounds for each kind of mission.",
    "entryIds": [
      "rus-ttp-cop",
      "rus-ttp-fire-norms",
      "rus-trn-schools",
      "rus-trn-exercises"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "rus-ttp-cop",
        "situation": "A Russian motor rifle battalion attacks with an artillery battalion in support.",
        "q": "Where is the artillery battalion commander most likely to be?",
        "options": [
          "Beside the manoeuvre battalion's command post, with his own observation post",
          "With his guns at the firing position",
          "At brigade headquarters only",
          "With the supply unit"
        ],
        "answer": 0,
        "hint": "Whose intent must the fire plan follow, minute by minute?",
        "why": "Sitting with the manoeuvre commander lets fire plans follow the fight without relays."
      },
      {
        "type": "match",
        "entryId": "rus-ttp-fire-norms",
        "q": "Match each Russian fire mission to the result it is planned to achieve.",
        "pairs": [
          [
            "Annihilate an unobserved group target",
            "About half or more of it destroyed"
          ],
          [
            "Suppress it",
            "About 30% destroyed; out of action for a time"
          ],
          [
            "Destroy a structure",
            "Left unfit until major repair"
          ],
          [
            "Harass",
            "A few guns and rounds to wear the enemy down"
          ]
        ],
        "reviewed": "P35",
        "why": "Each mission type has a planned level of damage, and a norm of rounds to reach it."
      },
      {
        "type": "predict",
        "entryId": "rus-ttp-fire-norms",
        "q": "Why do Russian fire norms use so much ammunition?",
        "options": [
          "Even suppression is planned to destroy about 30% of a group target, so each mission needs many rounds",
          "Russian guns are inaccurate",
          "The norms ignore the size of the target"
        ],
        "answer": 0,
        "hint": "How much damage does a Russian suppression mission aim for?",
        "a": "Norms make large fire plans quick and predictable, but a high planned damage level means heavy ammunition use.",
        "why": "Norms make large fire plans quick and predictable, but a high planned damage level means heavy ammunition use."
      }
    ]
  },
  {
    "id": "tfd-cmp-4-2",
    "topic": "technical-fire-direction",
    "level": 4,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Position and Weather, Then and Now Across the Armies",
    "objective": "After this lesson you can compare how armies meet two of the five requirements for accurate fire, firing-unit location and weather, and explain what has changed since 2022.",
    "intro": "Start from the US five requirements, then see how Ukraine, Russia, India, China, South Korea, Indonesia and Singapore get position and weather data today. Several entries are reported, not confirmed.",
    "entryIds": [
      "usa-ttp-five-requirements",
      "ukr-ttp-met",
      "rus-ttp-manual-met",
      "ind-ttp-met",
      "chn-eq-met",
      "idn-eq-met-fc",
      "sgp-ttp-fams",
      "ukr-ttp-positions",
      "kor-eq-positioning",
      "ind-ttp-position-recce",
      "rus-ttp-roving-guns"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "ukr-ttp-met",
        "situation": "Guided comparison. A Ukrainian brigade fires both NATO-pattern howitzers and Soviet-pattern guns, using the same weather measurements.",
        "q": "What problem must its weather team solve?",
        "options": [
          "The two kinds of guns expect weather messages in different formats, so the data must be converted",
          "None: all guns use the same message",
          "Soviet-pattern guns need no weather data",
          "Weather data only matters for rockets"
        ],
        "answer": 0,
        "hint": "Two families of fire control, built to different standards...",
        "why": "NATO and Soviet-pattern fire control expect different weather message formats, based on different standard atmospheres, so messages must be converted."
      },
      {
        "type": "match",
        "entryId": "chn-eq-met",
        "q": "Match each army to how it gets weather data, as described in the entries.",
        "pairs": [
          [
            "Ukraine",
            "Met teams launch radiosonde balloons up to about 40 km"
          ],
          [
            "India",
            "Own soundings plus NCMRWF forecasts through the Anuman app"
          ],
          [
            "China",
            "Type 702D met radar; a met vehicle in each PCH191 rocket battalion"
          ],
          [
            "Indonesia",
            "An AV-MET weather vehicle in each ASTROS II battery"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "ukr-ttp-positions",
        "situation": "Russian jamming blocks GPS across a Ukrainian sector.",
        "q": "What keeps Ukrainian guns accurate, according to the entry?",
        "options": [
          "Inertial navigation that keeps working when GPS is jammed",
          "Waiting for GPS to return",
          "Firing only at night",
          "Doubling the number of rounds"
        ],
        "answer": 0,
        "hint": "Is there a way to know your position without satellites?",
        "why": "Inertial navigation keeps working without satellites; Ukraine's fire control combines it with automated laying."
      },
      {
        "type": "choice",
        "entryId": "kor-eq-positioning",
        "q": "South Korea now builds its guns' inertial navigators at home under licence, and India plans to. Why does this matter to both?",
        "options": [
          "A gun that can fix its own position is critical, and home production protects supply",
          "Inertial navigators are cheaper than GPS",
          "They replace all other fire control",
          "Foreign navigators cannot be fitted to guns"
        ],
        "answer": 0,
        "hint": "What happens to supply if a foreign maker stops delivering in a war?",
        "why": "A gun that knows where it is and which way it points can fire seconds after stopping, and home production protects supply."
      },
      {
        "type": "predict",
        "entryId": "usa-ttp-five-requirements",
        "q": "Drones and guided rounds are spreading. Will weather and position data matter less in future, or more?",
        "options": [
          "Both still matter: most rounds are unguided and drift with the weather, and jamming makes self-contained positioning more important",
          "They will stop mattering once all rounds are guided",
          "Only weather will still matter"
        ],
        "answer": 0,
        "hint": "Are most rounds guided? Can satellites be jammed?",
        "a": "Both still matter. Most rounds and rockets are unguided and drift with the weather, and jamming makes self-contained positioning more important, not less.",
        "why": "Both still matter. Most rounds and rockets are unguided and drift with the weather, and jamming makes self-contained positioning more important, not less."
      }
    ]
  },
  {
    "id": "tha-1-1",
    "topic": "thailand",
    "level": 1,
    "order": 1,
    "addedIn": "2026.12",
    "title": "Organisation, Observers and the Artillery Center",
    "objective": "After this lesson you can explain how Thailand organises its artillery to reinforce any region, and how its observers turn contact into fire.",
    "intro": "Thailand keeps direct-support artillery in its divisions and heavy guns and rockets in one army-level division that can reinforce any region.",
    "entryIds": [
      "tha-org-overview",
      "tha-ttp-observers",
      "tha-trn-artillery-center",
      "tha-trn-cobra-gold"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "tha-org-overview",
        "q": "Match each need to the part of Thai artillery that meets it.",
        "pairs": [
          [
            "Reinforce any region with self-propelled guns and rockets",
            "The army-level artillery division"
          ],
          [
            "Direct support for each infantry division",
            "Artillery regiments inside the divisions"
          ],
          [
            "Amphibious and coastal fire",
            "The marines' own artillery regiment"
          ],
          [
            "Doctrine, schooling and annual training",
            "The artillery centre"
          ]
        ],
        "reviewed": "P35",
        "why": "Heavy assets are held centrally so they can go where the crisis is."
      },
      {
        "type": "scenario",
        "entryId": "tha-org-overview",
        "situation": "Fighting breaks out on one stretch of the border and the local region needs more long-range fire.",
        "q": "Which feature of Thai organisation helps most?",
        "options": [
          "The army-level artillery division holds guns and rockets that can reinforce any region",
          "Every infantry division already owns long-range rockets",
          "Air strikes replace artillery along the border",
          "Fire support can only be used in the region that owns it"
        ],
        "answer": 0,
        "hint": "Where are the heavy guns and rockets held?",
        "why": "Holding them in one division lets the army send them to a border crisis, as in 2025."
      },
      {
        "type": "scenario",
        "entryId": "tha-ttp-observers",
        "situation": "An advance guard meets the enemy on the road. Its leading company needs fire at once.",
        "q": "How does Thai doctrine get that fire quickly?",
        "options": [
          "A forward observer squad with the leading company calls fire straight to the supporting battery",
          "The company asks brigade, which tasks the artillery the next day",
          "The battery waits until it has a fully surveyed position",
          "Only the infantry's own mortars may fire on contact"
        ],
        "answer": 0,
        "hint": "Who is already with the lead company?",
        "why": "Observers travelling with the lead companies remove a layer of command delay."
      },
      {
        "type": "choice",
        "entryId": "tha-trn-artillery-center",
        "q": "Why keep the artillery school, the artillery division and the gun factory together at Lopburi?",
        "options": [
          "It ties training, doctrine and local gun assembly closely together",
          "Lopburi has the only firing range",
          "It is cheaper to guard",
          "Guns cannot be moved elsewhere"
        ],
        "answer": 0,
        "hint": "What can schools, units and factories do when they sit side by side?",
        "why": "Being together links what is taught, how units fight and what the factory builds."
      }
    ]
  },
  {
    "id": "tha-1-2",
    "topic": "thailand",
    "level": 1,
    "order": 2,
    "addedIn": "2026.12",
    "title": "Guns, Rockets and Drones",
    "objective": "After this lesson you can explain why Thailand builds and buys its fire support from several sources, and what guidance and home-built drones give it.",
    "intro": "Thailand assembles guns at home, develops guided rockets with foreign partners and builds its own attack drones.",
    "entryIds": [
      "tha-eq-atmg",
      "tha-eq-fleet",
      "tha-eq-light",
      "tha-eq-dti1g",
      "tha-eq-d11a",
      "tha-eq-himars-plan",
      "tha-eq-kb5e"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "tha-eq-atmg",
        "q": "Match each system to where its design comes from.",
        "pairs": [
          [
            "M758 ATMG",
            "Israel’s ATMOS 2000, assembled at Lopburi"
          ],
          [
            "DTI-1G",
            "Chinese technology transfer, developed by Thailand’s DTI"
          ],
          [
            "D11A",
            "Israel’s PULS, localised by DTI"
          ],
          [
            "CAESAR",
            "France"
          ],
          [
            "KB-5E",
            "Thai Aviation Industries"
          ]
        ],
        "retired": true
      },
      {
        "type": "choice",
        "entryId": "tha-eq-dti1g",
        "q": "Why does guidance matter for Thailand's new rocket launcher?",
        "options": [
          "It turns an area rocket into a precise deep-strike weapon that needs fewer rounds and lowers the risk to civilians",
          "It doubles the number of tubes",
          "It removes the need for a crew",
          "It lets the rocket fly without fuel"
        ],
        "answer": 0,
        "hint": "What does an unguided rocket salvo do around its target?",
        "why": "Guidance means fewer rockets for the same effect, and less harm nearby."
      },
      {
        "type": "choice",
        "entryId": "tha-eq-himars-plan",
        "q": "Why does Thailand field rocket systems from several different countries?",
        "options": [
          "It balances between suppliers while seeking proven, air-portable precision rockets",
          "Rules require several suppliers",
          "Each region chooses its own",
          "It has no rocket units"
        ],
        "answer": 0,
        "hint": "What risk comes from depending on one supplier?",
        "why": "Buying from several sources spreads the risk, while Thailand seeks proven precision rockets."
      },
      {
        "type": "choice",
        "entryId": "tha-eq-kb5e",
        "q": "Why does Thailand build its own one-way attack drones?",
        "options": [
          "A cheap strike tool free of foreign export approvals",
          "They are faster than any foreign drone",
          "Foreign drones cannot fly in Thailand",
          "They replace all artillery"
        ],
        "answer": 0,
        "hint": "What can a foreign supplier withhold in a crisis?",
        "why": "Home-built drones avoid export approvals and can take risk ahead of crewed aircraft (reported)."
      }
    ]
  },
  {
    "id": "tha-2-1",
    "topic": "thailand",
    "level": 2,
    "order": 3,
    "addedIn": "2026.12",
    "title": "Position, Weather and Fire Direction",
    "objective": "After this lesson you can explain how a Thai battery goes from march to fire, and why weather data and automation matter at long range.",
    "intro": "A battery must fire soon after it halts, and accurately at long range. Drills, weather data and automation all help.",
    "entryIds": [
      "tha-ttp-hasty-occupation",
      "tha-ttp-met",
      "tha-eq-fire-direction",
      "tha-ttp-adjust"
    ],
    "exercises": [
      {
        "type": "order",
        "entryId": "tha-ttp-hasty-occupation",
        "q": "Put the emergency occupation in order.",
        "steps": [
          "A reconnaissance party moves ahead of the gun column",
          "The battery receives a fire mission on the march",
          "The commander picks a firing site beside the route",
          "The position is fixed by map or by the survey NCO with the aiming instrument",
          "The fire direction centre computes the first firing data"
        ],
        "why": "Standard drills let a battery go from road march to firing quickly."
      },
      {
        "type": "scenario",
        "entryId": "tha-ttp-met",
        "situation": "A long-barrelled 155mm battery is firing at 40 km. The upper winds have changed since the last weather report.",
        "q": "What is the likely effect, and what is the army buying to deal with it?",
        "options": [
          "The rounds land well off target; the army is seeking radar weather equipment",
          "No effect: long-range rounds ignore the wind",
          "The gun cannot fire until the wind drops",
          "Only the fuse is affected"
        ],
        "answer": 0,
        "hint": "How long is the shell in the air at 40 km?",
        "why": "Analysis: at long range, unmeasured upper winds and air density move the fall of shot a long way."
      },
      {
        "type": "choice",
        "entryId": "tha-eq-fire-direction",
        "q": "Why does automating fire direction and gun laying help a battery survive?",
        "options": [
          "It shortens the time the battery stays in one position",
          "It makes the guns lighter",
          "It removes the need for observers",
          "It lets the battery fire without ammunition"
        ],
        "answer": 0,
        "hint": "What does manual plotting cost in time?",
        "why": "Less manual plotting means quicker firing and a quicker move away."
      }
    ]
  },
  {
    "id": "tha-3-1",
    "topic": "thailand",
    "level": 3,
    "order": 4,
    "addedIn": "2026.12",
    "title": "From Towed Guns to Precision Fires",
    "objective": "After this lesson you can explain why Thailand is moving from towed guns and unguided rockets to mobile guns, guided rockets and drones.",
    "intro": "Between 2021 and 2026 Thailand's fires shifted towards mobile guns, guided long-range rockets, drones and radars.",
    "entryIds": [
      "tha-ttp-conops",
      "tha-ttp-deep-targets",
      "tha-org-ta-battery",
      "tha-eq-ammunition"
    ],
    "exercises": [
      {
        "type": "match",
        "entryId": "tha-ttp-conops",
        "q": "Match each step of Thailand’s shift to its date.",
        "pairs": [
          [
            "2024",
            "Army White Paper sets fire-system priorities to 2037"
          ],
          [
            "13 November 2025",
            "DTI hands over the DTI-1G and D11A"
          ],
          [
            "December 2025",
            "Reported: KB-5E used against radars ahead of F-16 strikes"
          ],
          [
            "18 November 2026",
            "Reported: plan to buy HIMARS announced"
          ]
        ],
        "retired": true
      },
      {
        "type": "scenario",
        "entryId": "tha-org-ta-battery",
        "situation": "Reported: a new launcher can fire rockets out to 150 km and beyond, far further than any observer on the ground can see.",
        "q": "What does the 2024 plan put alongside long-range weapons to deal with this?",
        "options": [
          "Drones for artillery units, target-detection radars and fire direction systems",
          "More towed 105mm guns",
          "Larger observer squads only",
          "Shorter-range rockets"
        ],
        "answer": 0,
        "hint": "What is range worth if no one can see the target?",
        "why": "As ranges grow, observers on the ground can no longer see targets; drones and radars must find them."
      },
      {
        "type": "choice",
        "entryId": "tha-ttp-conops",
        "q": "What exposed Thailand's towed batteries and unguided rocket salvoes?",
        "options": [
          "Long-range rockets, drones and air defences spreading in the region",
          "A shortage of crews",
          "Ageing barracks",
          "New training rules"
        ],
        "answer": 0,
        "hint": "What threats can now find and hit slow-moving guns?",
        "why": "Analysis: a battlefield of drones and long-range fire punishes guns that are slow to move."
      }
    ]
  },
  {
    "id": "tha-4-1",
    "topic": "thailand",
    "level": 4,
    "order": 5,
    "addedIn": "2026.12",
    "title": "Lessons from 2025: Rockets, Drones and Stockpiles",
    "objective": "After this lesson you can explain what the 2025 border fighting showed about range, drones and the need to keep production going.",
    "intro": "Border fighting in 2025 tested Thai artillery and drones in combat, and showed how quickly small stocks run down.",
    "entryIds": [
      "tha-les-border-2025",
      "tha-les-drones",
      "tha-eq-cuas",
      "tha-sus-lessons",
      "tha-sus-industry"
    ],
    "exercises": [
      {
        "type": "scenario",
        "entryId": "tha-les-border-2025",
        "situation": "Enemy 122mm rockets are striking border villages from about 20 km away.",
        "q": "What advantage do Thailand's long-barrelled wheeled guns offer, and what else is needed?",
        "options": [
          "They can fire from beyond the rockets' reach, but faster target finding and precision munitions are still needed",
          "They make radar and observers unnecessary",
          "They can stop rockets in flight",
          "They must move closer than the rockets to fire"
        ],
        "answer": 0,
        "hint": "Compare the two ranges, then ask what protects the villages.",
        "why": "Analysis: 40 km guns can outrange 20 km rockets, but protecting towns also needs faster target finding and precision."
      },
      {
        "type": "choice",
        "entryId": "tha-les-drones",
        "q": "What role are Thailand's attack drones reported to have played in December 2025?",
        "options": [
          "Attacking radars and jammers so crewed aircraft could strike with less risk",
          "Carrying supplies to forward posts",
          "Laying smoke for infantry",
          "Replacing all Thai artillery"
        ],
        "answer": 0,
        "hint": "What would crewed aircraft want removed before they attack?",
        "why": "Reported: cheap drones blinded enemy sensors, letting aircraft keep their larger weapons for hardened targets."
      },
      {
        "type": "choice",
        "entryId": "tha-sus-lessons",
        "q": "Why do analysts warn about the first small production batch of Thailand's attack drones?",
        "options": [
          "A long fight would use it up unless production can be repeated",
          "The drones cannot be stored",
          "The drones need foreign approval to fly",
          "The air force cannot operate them"
        ],
        "answer": 0,
        "hint": "Small batches deter; what happens when fighting lasts?",
        "why": "Reported: prototype batches deter in peacetime, but long, intense fighting needs factories or supply agreements behind them."
      }
    ]
  }
];
