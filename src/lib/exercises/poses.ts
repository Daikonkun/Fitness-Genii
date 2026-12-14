// Authored vector key poses in a 300 × 250 viewbox. Near/far limbs remain separate.
// Joint order: head, shoulder, hip, far elbow, far wrist, near elbow, near wrist,
// far knee, far ankle, near knee, near ankle. Coordinates are SVG animation assets.
export type Point = [number, number];
export type Pose = [
  Point,
  Point,
  Point,
  Point,
  Point,
  Point,
  Point,
  Point,
  Point,
  Point,
  Point
];
export type Sketch = {
  poses: Pose[];
  prop?: "chair" | "support" | "wall";
  weights?: "both" | "near" | "goblet";
  band?: "feet" | "hands";
  tubeStraps?: boolean;
  singleTube?: boolean;
  chestPad?: "floor" | "standing";
  bar?: boolean;
  toeAnchor?: boolean;
  facingLeft?: boolean;
  rearToe?: boolean;
  toeTap?: boolean;
  tapShoulder?: boolean;
  prone?: boolean;
  spineCurve?: boolean;
  // An alternating rep comes back through the start before the other side moves.
  alternating?: boolean;
  // Indices for the still sequence when intermediate frames are used.
  stills?: number[];
  // Cues describe travel from each keyframe to the next.
  phases?: string[];
  track?: number[];
  view: "Front" | "Side" | "Three-quarter" | "Overhead";
};
const front: Pose = [
  [150, 43],
  [150, 73],
  [150, 137],
  [121, 100],
  [118, 139],
  [179, 100],
  [182, 139],
  [131, 177],
  [124, 220],
  [169, 177],
  [176, 220]
];
const side: Pose = [
  [150, 43],
  [145, 73],
  [140, 137],
  [155, 100],
  [165, 134],
  [135, 104],
  [141, 142],
  [149, 179],
  [153, 220],
  [130, 179],
  [128, 220]
];
const squat: Pose = [
  [168, 86],
  [160, 115],
  [123, 160],
  [182, 117],
  [206, 112],
  [179, 126],
  [207, 125],
  [172, 173],
  [153, 220],
  [143, 182],
  [128, 220]
];
const hinge: Pose = [
  [203, 105],
  [180, 117],
  [124, 132],
  [186, 148],
  [187, 180],
  [173, 151],
  [178, 185],
  [145, 174],
  [153, 220],
  [126, 178],
  [128, 220]
];
const floor: Pose = [
  [67, 207],
  [89, 208],
  [162, 208],
  [96, 215],
  [122, 218],
  [113, 218],
  [140, 220],
  [194, 164],
  [221, 220],
  [181, 169],
  [209, 220]
];
const four: Pose = [
  [84, 119],
  [102, 138],
  [184, 141],
  [106, 177],
  [108, 220],
  [94, 180],
  [94, 220],
  [190, 217],
  [229, 220],
  [177, 217],
  [218, 220]
];
const plank: Pose = [
  [76, 139],
  [97, 149],
  [158, 174],
  [94, 185],
  [87, 220],
  [108, 185],
  [108, 220],
  [205, 197],
  [242, 220],
  [193, 194],
  [232, 220]
];
const lowPush: Pose = [
  [59, 180],
  [83, 186],
  [151, 201],
  [118, 197],
  [87, 220],
  [132, 199],
  [108, 220],
  [204, 211],
  [242, 220],
  [199, 210],
  [232, 220]
];
const wall: Pose = [
  [178, 51],
  [169, 78],
  [143, 142],
  [207, 87],
  [248, 94],
  [201, 95],
  [248, 104],
  [135, 181],
  [124, 220],
  [159, 181],
  [152, 220]
];
const wallLean: Pose = [
  [218, 53],
  [207, 81],
  [177, 141],
  [224, 115],
  [248, 94],
  [223, 125],
  [248, 104],
  [153, 181],
  [124, 220],
  [173, 181],
  [152, 220]
];
const curl: Pose = [
  [150, 43],
  [150, 73],
  [150, 137],
  [121, 100],
  [131, 65],
  [179, 100],
  [169, 65],
  [131, 177],
  [124, 220],
  [169, 177],
  [176, 220]
];
const seated: Pose = [
  [152, 68],
  [150, 98],
  [142, 159],
  [171, 121],
  [185, 154],
  [156, 124],
  [174, 158],
  [190, 163],
  [195, 220],
  [175, 171],
  [179, 220]
];
const withPoints = (base: Pose, points: Partial<Record<number, Point>>): Pose =>
  base.map((point, index) => points[index] ?? point) as Pose;

const palms = withPoints(front, {3:[103,101],4:[135,86],5:[197,101],6:[165,86]});
const chestDown = withPoints(lowPush, {
  0:[58,205],1:[84,211],2:[155,213],3:[119,191],5:[139,196],7:[200,218],9:[196,220]
});
const prone: Pose = [
  [150,74],[150,100],[150,159],[106,114],[78,80],[194,114],[222,80],
  [136,191],[134,220],[164,191],[166,220]
];
const swimmer: Pose = [
  [100,210],[120,212],[186,212],[77,211],[36,216],[84,219],[43,220],
  [223,213],[261,216],[221,220],[254,220]
];
const toeTap = withPoints(floor, {7:[169,160],8:[220,160],9:[155,154],10:[206,154]});
const sidePlank: Pose = [
  [70,159],[92,179],[145,213],[92,220],[51,220],[132,165],[145,206],
  [205,220],[239,195],[205,209],[239,184]
];
const sideGrip = withPoints(front, {3:[101,113],4:[135,132]});
const lungeStart = withPoints(palms, {4:[148,86],6:[152,86]});
const rowStart: Pose = [
  [106, 92], [110, 117], [120, 208], [152, 134], [193, 153], [150, 146], [190, 167],
  [183, 194], [245, 211], [177, 204], [237, 220]
];
const rowEnd = withPoints(rowStart, {3:[78,149],4:[119,163],5:[86,158],6:[126,174]});
const pull = withPoints(hinge, {3:[145,107],4:[160,139],5:[135,118],6:[149,150]});
const standingHinge = withPoints(side, {3:[159,103],4:[161,139],5:[137,106],6:[141,142]});
const loweredWeights = withPoints(hinge, {3:[172,149],4:[164,182],5:[155,146],6:[138,177]});

export const sketches: Record<string, Sketch> = {
  "march-in-place": {
    view: "Front",
    alternating: true,
    poses: [
      front,
      withPoints(front, {
        5: [188, 91],
        6: [171, 71],
        7: [112, 143],
        8: [112, 184]
      }),
      front,
      withPoints(front, {
        3: [112, 91],
        4: [129, 71],
        9: [188, 143],
        10: [188, 184]
      })
    ]
  },
  "step-jack": {
    view: "Front",
    alternating: true,
    poses: [
      front,
      withPoints(front, {
        3: [107, 58],
        4: [125, 23],
        5: [193, 58],
        6: [175, 23],
        7: [104, 177],
        8: [83, 220]
      }),
      front,
      withPoints(front, {
        3: [107, 58],
        4: [125, 23],
        5: [193, 58],
        6: [175, 23],
        9: [196, 177],
        10: [217, 220]
      })
    ]
  },
  "arm-circle": {
    view: "Front",
    poses: [
      withPoints(front, {
        3: [108, 73],
        4: [67, 73],
        5: [192, 73],
        6: [233, 73]
      }),
      withPoints(front, {
        3: [108, 65],
        4: [69, 57],
        5: [192, 65],
        6: [231, 57]
      }),
      withPoints(front, {
        3: [108, 73],
        4: [71, 78],
        5: [192, 73],
        6: [229, 78]
      }),
      withPoints(front, {
        3: [108, 81],
        4: [69, 91],
        5: [192, 81],
        6: [231, 91]
      })
    ]
  },
  "shoulder-roll": {
    view: "Three-quarter",
    poses: [
      side,
      withPoints(side, {
        1: [145, 65],
        3: [153, 94],
        4: [163, 128],
        5: [132, 97],
        6: [138, 136]
      }),
      withPoints(side, {
        1: [138, 67],
        3: [147, 97],
        4: [159, 131],
        5: [126, 100],
        6: [134, 139]
      }),
      withPoints(side, {
        1: [138, 75],
        3: [148, 104],
        4: [160, 138],
        5: [127, 108],
        6: [135, 146]
      })
    ]
  },
  "standing-hip-hinge": { view: "Side", poses: [side, hinge] },
  "bodyweight-squat": { view: "Three-quarter", poses: [side, squat], track:[2] },
  "chair-sit-to-stand": {
    view: "Side",
    prop: "chair",
    poses: [
      seated,
      withPoints(side, {
        0: [193, 43],
        1: [187, 73],
        2: [184, 137],
        7: [189, 179],
        8: [195, 220],
        9: [177, 179],
        10: [179, 220],
        3: [191, 100],
        4: [200, 139],
        5: [173, 105],
        6: [176, 143]
      })
    ]
  },
  "wall-push-up": { view: "Side", prop: "wall", poses: [wall, wallLean] },
  "kneeling-push-up": {
    view: "Side",
    facingLeft: true, track:[1],
    poses: [
      withPoints(plank, {
        2: [154, 187],
        7: [213, 220],
        8: [259, 220],
        9: [201, 220],
        10: [247, 220]
      }),
      withPoints(lowPush, {
        2: [151, 206],
        7: [213, 220],
        8: [259, 220],
        9: [201, 220],
        10: [247, 220]
      })
    ]
  },
  "standard-push-up": { view: "Side", facingLeft: true, poses: [plank, lowPush], track:[1] },
  "supported-reverse-lunge": {
    view: "Side",
    prop: "support",
    stills:[0,2],
    phases:["Step back · 向後踏步","Bend knees · 屈膝","Press up · 蹬地起身","Step in · 收回後腳"],
    poses: [
      withPoints(side, {0:[175,43],1:[169,73],2:[167,137],3:[191,100],4:[193,134],5:[202,89],6:[226,119],7:[159,179],8:[155,220],9:[180,179],10:[190,220]}),
      withPoints(side, {0:[165,55],1:[162,85],2:[156,149],3:[176,115],4:[181,149],5:[195,98],6:[226,119],7:[130,179],8:[106,204],9:[181,181],10:[190,220]}),
      [
        [165, 80],
        [162, 110],
        [156, 166],
        [171, 138],
        [181, 169],
        [191, 117],
        [226, 119],
        [112, 176],
        [76, 220],
        [193, 177],
        [190, 220]
      ],
      withPoints(side, {0:[165,55],1:[162,85],2:[156,149],3:[176,115],4:[181,149],5:[195,98],6:[226,119],7:[130,179],8:[106,204],9:[181,181],10:[190,220]})
    ]
  },
  "glute-bridge": {
    view: "Side", track:[2],
    poses: [floor, withPoints(floor, {2:[151,180],7:[200,159],9:[188,164]})]
  },
  "standing-calf-raise": {
    view: "Side",
    toeAnchor: true,
    poses: [
      side,
      side.map((p, i) => [p[0], p[1] - (i === 8 || i === 10 ? 10 : 15)]) as Pose
    ]
  },
  "bird-dog": {
    view: "Side",
    alternating: true, stills:[0,2,6],
    poses: [
      four,
      withPoints(four, {3:[64,150],4:[48,187],9:[205,193],10:[249,193]}),
      withPoints(four, {
        3: [64, 140],
        4: [26, 140],
        9: [222, 142],
        10: [265, 142]
      }),
      withPoints(four, {3:[64,150],4:[48,187],9:[205,193],10:[249,193]}),
      four,
      withPoints(four, {5:[64,143],6:[48,180],7:[205,186],8:[249,186]}),
      withPoints(four, {
        5: [64, 133],
        6: [26, 133],
        7: [222, 135],
        8: [265, 135]
      }),
      withPoints(four, {5:[64,143],6:[48,180],7:[205,186],8:[249,186]})
    ]
  },
  "dead-bug": {
    view: "Side",
    alternating: true, stills:[0,2,6],
    poses: [
      withPoints(floor, {
        3: [94, 165],
        4: [94, 123],
        5: [105, 167],
        6: [105, 124],
        7: [169, 160],
        8: [220, 160],
        9: [156, 156],
        10: [207, 156]
      }),
      withPoints(toeTap, {3:[62,176],4:[34,149],5:[105,167],6:[105,124],9:[184,163],10:[232,175]}),
      withPoints(floor, {
        3: [48, 205],
        4: [13, 205],
        5: [105, 167],
        6: [105, 124],
        7: [169, 160],
        8: [220, 160],
        9: [204, 199],
        10: [256, 205]
      }),
      withPoints(toeTap, {3:[62,176],4:[34,149],5:[105,167],6:[105,124],9:[184,163],10:[232,175]}),
      withPoints(floor, {
        3: [94, 165],
        4: [94, 123],
        5: [105, 167],
        6: [105, 124],
        7: [169, 160],
        8: [220, 160],
        9: [156, 156],
        10: [207, 156]
      }),
      withPoints(toeTap, {3:[94,165],4:[94,123],5:[65,183],6:[36,157],7:[192,168],8:[240,179]}),
      withPoints(floor, {
        3: [94, 165],
        4: [94, 123],
        5: [49, 216],
        6: [14, 216],
        7: [207, 201],
        8: [258, 207],
        9: [156, 156],
        10: [207, 156]
      }),
      withPoints(toeTap, {3:[94,165],4:[94,123],5:[65,183],6:[36,157],7:[192,168],8:[240,179]})
    ]
  },
  "forearm-plank": {
    view: "Side", facingLeft:true,
    poses: [
      withPoints(plank, {
        0: [76, 163],
        1: [97, 178],
        2: [158, 192],
        3: [96, 217],
        4: [52, 220],
        5: [111, 220],
        6: [66, 220],
        7: [203, 220],
        9: [189, 220]
      }),
      withPoints(plank, {
        0: [76, 163],
        1: [97, 178],
        2: [158, 192],
        3: [96, 217],
        4: [52, 220],
        5: [111, 220],
        6: [66, 220],
        7: [205, 209],
        9: [193, 205]
      })
    ]
  },
  "goblet-squat": {
    view: "Three-quarter",
    weights: "goblet",
    poses: [
      withPoints(side, {
        3: [181, 108],
        4: [181, 83],
        5: [170, 114],
        6: [181, 83]
      }),
      withPoints(squat, {
        3: [193, 148],
        4: [196, 120],
        5: [181, 150],
        6: [196, 120]
      })
    ]
  },
  "dumbbell-romanian-deadlift": {
    view: "Side",
    weights: "both",
    poses: [standingHinge, loweredWeights], track:[6]
  },
  "supported-dumbbell-row": {
    view: "Side",
    prop: "support",
    weights: "near",
    poses: [
      withPoints(hinge, {
        3: [206, 119],
        4: [240, 159],
        5: [174, 151],
        6: [178, 185]
      }),
      withPoints(hinge, {
        3: [206, 119],
        4: [240, 159],
        5: [137, 103],
        6: [162, 135]
      })
    ]
  },
  "dumbbell-floor-press": {
    view: "Three-quarter",
    weights: "both",
    poses: [
      withPoints(floor, {
        3: [112, 217],
        4: [112, 176],
        5: [135, 220],
        6: [135, 179]
      }),
      withPoints(floor, {
        3: [99, 161],
        4: [105, 119],
        5: [117, 165],
        6: [120, 122]
      })
    ]
  },
  "dumbbell-biceps-curl": {
    view: "Front",
    weights: "both",
    poses: [front, curl]
  },
  "band-pull-apart": {
    view: "Front",
    band: "hands",
    poses: [
      withPoints(front, {
        3: [139, 79],
        4: [130, 79],
        5: [161, 79],
        6: [170, 79]
      }),
      withPoints(front, {
        3: [108, 77],
        4: [64, 77],
        5: [192, 77],
        6: [236, 77]
      })
    ]
  },
  "standing-band-curl": { view: "Front", band: "feet", poses: [front, curl] },
  "handled-tube-curl": { view: "Front", tubeStraps: true, poses: [front, curl] },
  "handled-tube-romanian-deadlift": { view: "Side", tubeStraps: true, poses: [standingHinge, loweredWeights], track:[2] },
  "handled-tube-bent-over-row": {
    view: "Side", tubeStraps: true,
    poses: [hinge, pull], track:[5]
  },
  "handled-tube-seated-row": {
    view: "Side", tubeStraps: true,
    poses: [rowStart, rowEnd], track:[6]
  },
  "innstar-bar-floor-press": {
    view: "Three-quarter", chestPad: "floor", bar: true, track:[4,6],
    poses: [
      withPoints(floor, {3: [108, 217], 4: [110, 176], 5: [139, 220], 6: [146, 176]}),
      withPoints(floor, {3: [100, 165], 4: [110, 121], 5: [119, 163], 6: [146, 121]})
    ]
  },
  "innstar-standing-chest-press": {
    view: "Side", chestPad: "standing", track:[6],
    poses: [
      withPoints(side, {3: [137, 107], 4: [171, 82], 5: [127, 114], 6: [161, 93], 8: [181, 220], 10: [119, 220]}),
      withPoints(side, {3: [184, 77], 4: [226, 82], 5: [177, 91], 6: [219, 96], 8: [181, 220], 10: [119, 220]})
    ]
  },
  "handled-tube-side-bend": {
    view: "Front", tubeStraps: true, singleTube: true,
    poses: [
      sideGrip,
      withPoints(front, {0: [126, 49], 1: [133, 78], 3: [91, 119], 4: [127, 137], 5: [169, 97], 6: [182, 126]})
    ]
  },
  "palm-press": {
    view:"Front", track:[4,6],
    poses:[palms, withPoints(palms,{3:[112,98],4:[147,85],5:[188,98],6:[153,85]})]
  },
  "hand-release-push-up": {
    view:"Side", facingLeft:true, stills:[0,2,3],
    phases:["Lower · 下降","Chest down · 胸部着地","Lift palms · 雙掌離地","Plant palms · 雙掌撐地","Brace · 收緊腹部","Press up · 推起"],
    poses:[plank, lowPush, chestDown, withPoints(chestDown, {
      3:[121,179],4:[87,197],5:[138,181],6:[108,200]
    }), chestDown, lowPush]
  },
  "single-arm-floor-press": {
    view:"Three-quarter", weights:"near", track:[6],
    poses:[withPoints(floor,{5:[124,220],6:[124,181]}),withPoints(floor,{5:[103,166],6:[104,127]})]
  },
  "prone-w-raise": {
    view:"Overhead", prone:true, track:[4,6],
    poses:[prone,withPoints(prone,{3:[106,102],4:[78,66],5:[194,102],6:[222,66]})]
  },
  "prone-y-raise": {
    view:"Overhead", prone:true, track:[4,6],
    poses:[
      withPoints(prone,{3:[112,74],4:[78,44],5:[188,74],6:[222,44]}),
      withPoints(prone,{3:[112,66],4:[78,29],5:[188,66],6:[222,29]})
    ]
  },
  "prone-opposite-lift": {
    view:"Side", alternating:true,
    poses:[swimmer,withPoints(swimmer,{3:[77,202],4:[36,194],9:[221,202],10:[254,192]}),
      swimmer,withPoints(swimmer,{5:[84,204],6:[43,196],7:[223,200],8:[261,188]})]
  },
  "dumbbell-bent-over-row": {
    view:"Side", weights:"both", track:[5],
    poses:[hinge, pull]
  },
  "handled-tube-seated-row-hold": {
    view:"Side", tubeStraps:true, track:[6], poses:[rowStart, rowEnd]
  },
  "knee-side-plank": {
    view:"Three-quarter", track:[2],
    poses:[sidePlank,withPoints(sidePlank,{0:[68,166],1:[92,179],2:[150,197],5:[135,153],6:[150,191]})]
  },
  "tabletop-toe-tap": {
    view:"Side", alternating:true, toeTap:true,
    poses:[toeTap, withPoints(toeTap,{9:[182,163],10:[219,214]}),toeTap,
      withPoints(toeTap,{7:[195,168],8:[232,214]})]
  },
  "plank-shoulder-tap": {
    view:"Three-quarter", alternating:true, facingLeft:true, tapShoulder:true,
    poses:[plank, withPoints(plank,{5:[133,183],6:[91,146]}),plank,
      withPoints(plank,{3:[60,176],4:[103,148]})]
  },
  "handled-tube-suitcase-hold": {
    view:"Front", tubeStraps:true, singleTube:true, track:[6],
    poses:[withPoints(sideGrip,{0:[150,57],1:[150,87],2:[150,151],3:[101,127],4:[135,146],
      5:[179,114],6:[182,153],7:[115,185],9:[185,185]}),sideGrip]
  },
  "split-squat": {
    view:"Side", track:[7], rearToe:true,
    poses:[
      [[155,53],[151,82],[145,145],[178,113],[188,148],[134,115],[146,150],[117,173],[83,208],[174,179],[187,220]],
      [[155,93],[151,122],[145,185],[178,153],[188,188],[134,155],[146,190],[117,214],[83,208],[193,177],[187,220]]
    ]
  },
  "lateral-lunge": {
    view:"Front", alternating:true, stills:[0,2,6],
    poses:[
      lungeStart,withPoints(lungeStart,{7:[102,168],8:[72,207]}),
      [[98,69],[98,99],[105,158],[60,127],[96,111],[136,127],[100,111],[64,179],[61,220],[145,187],[176,220]],
      withPoints(lungeStart,{7:[102,168],8:[72,207]}),
      lungeStart,withPoints(lungeStart,{9:[198,168],10:[228,207]}),
      [[202,69],[202,99],[195,158],[164,127],[200,111],[240,127],[204,111],[155,187],[124,220],[236,179],[239,220]],
      withPoints(lungeStart,{9:[198,168],10:[228,207]})
    ]
  },
  "single-leg-bridge": {
    view:"Side", track:[2],
    poses:[withPoints(floor,{9:[189,166],10:[216,124]}),
      withPoints(floor,{2:[151,180],7:[200,159],9:[196,159],10:[241,138]})]
  },
  "wall-sit": {
    view:"Side", prop:"wall", facingLeft:true, track:[2],
    poses:[
      [[236,63],[237,91],[237,153],[202,110],[181,85],[204,115],[181,85],[207,184],[175,220],[193,180],[158,220]],
      [[236,93],[237,121],[237,183],[202,140],[181,115],[204,145],[181,115],[187,177],[175,220],[177,179],[158,220]]
    ]
  },
  "cat-cow": {
    view:"Side", spineCurve:true, facingLeft:true, stills:[0,1,3],
    phases:["Round · 拱背","Neutral · 回正","Open chest · 展胸","Neutral · 回正"],
    poses:[four,withPoints(four,{0:[79,148],1:[102,130],2:[184,133]}),
      four,withPoints(four,{0:[77,109],1:[102,145],2:[184,148]})]
  },
  "knee-to-chest": {
    view:"Side", track:[9],
    poses:[floor, withPoints(floor,{3:[106,178],4:[137,173],5:[111,188],6:[142,182],9:[133,164],10:[180,143]})]
  },
  "supine-chest-stretch": {
    view:"Three-quarter", track:[5],
    poses:[withPoints(floor,{3:[78,165],4:[53,208],5:[99,169],6:[60,213]}),
      withPoints(floor,{3:[35,192],4:[53,208],5:[29,219],6:[60,213]})]
  },
  "wall-calf-stretch": {
    view: "Side",
    prop: "wall",
    poses: [
      withPoints(wall, {
        7: [109, 179],
        8: [80, 220],
        9: [190, 180],
        10: [193, 220]
      }),
      withPoints(wallLean, {
        7: [128, 180],
        8: [80, 220],
        9: [209, 180],
        10: [193, 220]
      })
    ]
  },
  "seated-hamstring-stretch": {
    view: "Side",
    prop: "chair",
    poses: [
      withPoints(seated, { 9: [200, 186], 10: [251, 220] }),
      withPoints(seated, {
        0: [188, 91],
        1: [174, 116],
        3: [189, 147],
        4: [214, 170],
        5: [186, 148],
        6: [210, 181],
        9: [200, 186],
        10: [251, 220]
      })
    ]
  },
  "supported-quad-stretch": {
    view: "Side",
    prop: "support",
    poses: [
      withPoints(side, { 5: [184, 96], 6: [226, 119] }),
      withPoints(side, {
        3: [119, 105],
        4: [100, 142],
        5: [184, 96],
        6: [226, 119],
        7: [134, 183],
        8: [100, 142]
      })
    ]
  },
  "cross-body-shoulder-stretch": {
    view: "Front",
    poses: [
      front,
      withPoints(front, {
        3: [174, 86],
        4: [211, 91],
        5: [188, 103],
        6: [176, 84]
      })
    ]
  },
  "childs-pose": {
    view: "Side",
    poses: [
      four,
      [
        [93, 206],
        [117, 181],
        [209, 179],
        [81, 205],
        [40, 220],
        [86, 217],
        [47, 220],
        [180, 220],
        [230, 220],
        [170, 220],
        [218, 220]
      ]
    ]
  }
};

export function interpolatePose(
  sketch: Sketch,
  progress: number,
  held: boolean
): Pose {
  // Holds reserve most of the cycle for the final posture, then release deliberately.
  const cycle = ((progress % 1) + 1) % 1;
  if (held) {
    const t = cycle < 0.2 ? cycle / 0.2 : cycle < 0.8 ? 1 : (1 - cycle) / 0.2;
    return blend(sketch.poses[0], sketch.poses[1], t);
  }
  const position = cycle * sketch.poses.length;
  const index = Math.floor(position);
  const local = position - index;
  const eased = (1 - Math.cos(Math.PI * local)) / 2;
  return blend(
    sketch.poses[index],
    sketch.poses[(index + 1) % sketch.poses.length],
    eased
  );
}
function blend(a: Pose, b: Pose, t: number): Pose {
  return a.map(([x, y], i) => [
    x + (b[i][0] - x) * t,
    y + (b[i][1] - y) * t
  ]) as Pose;
}

// Short cues stay legible beside the moving figure, including on narrow cards.
const movementCues: Record<string, string> = {
  "march-in-place": "Lift opposite arm and knee · 對側提手抬膝",
  "step-jack": "Step out, arms up · 側踏舉臂",
  "arm-circle": "Small circles · 小幅繞圈",
  "shoulder-roll": "Up, back, down · 向上、向後、向下",
  "standing-hip-hinge": "Hips back · 臀部後移",
  "bodyweight-squat": "Sit down between feet · 向雙腳之間下蹲",
  "chair-sit-to-stand": "Press up to stand · 踩地站起",
  "wall-push-up": "Chest toward wall · 胸口靠牆",
  "kneeling-push-up": "Lower from knees · 膝蓋支撐下降",
  "standard-push-up": "Lower as one unit · 身體同步下降",
  "supported-reverse-lunge": "Step back and bend · 後跨屈膝",
  "glute-bridge": "Lift hips · 抬髖",
  "standing-calf-raise": "Raise heels · 提踵",
  "bird-dog": "Reach opposite limbs · 對側伸展",
  "dead-bug": "Extend opposite limbs · 對側下放",
  "forearm-plank": "Lift knees · 抬膝",
  "goblet-squat": "Squat, weight close · 貼胸下蹲",
  "dumbbell-romanian-deadlift": "Hinge, weights close · 屈髖貼腿下放",
  "supported-dumbbell-row": "Elbow toward hip · 手肘拉向髖部",
  "dumbbell-floor-press": "Press over chest · 胸前上推",
  "dumbbell-biceps-curl": "Bend elbows · 屈肘",
  "band-pull-apart": "Open arms · 雙臂拉開",
  "standing-band-curl": "Curl up · 向上彎舉",
  "handled-tube-curl": "Curl handles up · 舉起手柄",
  "handled-tube-romanian-deadlift": "Hips back, handles down · 臀後移，手柄下放",
  "handled-tube-bent-over-row": "Draw elbows back · 雙肘後拉",
  "handled-tube-seated-row": "Pull toward ribs · 拉向下肋",
  "innstar-bar-floor-press": "Press bar straight up · 橫桿向上推",
  "innstar-standing-chest-press": "Press forward · 向前胸推",
  "handled-tube-side-bend": "Bend away from tube · 向拉力管對側彎",
  "wall-calf-stretch": "Lean in, heel down · 前移，腳跟貼地",
  "seated-hamstring-stretch": "Hinge over straight leg · 向伸直腿屈髖",
  "supported-quad-stretch": "Bring heel back · 向後屈膝",
  "cross-body-shoulder-stretch": "Arm across chest · 手臂橫過胸前",
  "childs-pose": "Hips toward heels · 臀部靠近腳跟",
  "palm-press": "Press palms together · 合掌互壓",
  "single-arm-floor-press": "Press one arm up · 單臂上推",
  "prone-w-raise": "Lift elbows and hands · 抬肘提手",
  "prone-y-raise": "Reach and lift · 前伸抬臂",
  "prone-opposite-lift": "Lift opposite limbs · 對側手腳抬起",
  "dumbbell-bent-over-row": "Pull both elbows back · 雙肘後拉",
  "handled-tube-seated-row-hold": "Draw handles in · 手柄拉近",
  "knee-side-plank": "Lift from the knees · 屈膝抬髖",
  "tabletop-toe-tap": "Tap one foot · 單腳點地",
  "plank-shoulder-tap": "Tap opposite shoulder · 輕拍對側肩膀",
  "handled-tube-suitcase-hold": "Stand tall, stay level · 站直，雙肩平穩",
  "split-squat": "Bend both knees · 雙膝彎曲",
  "lateral-lunge": "Step out and sit back · 側踏後坐",
  "single-leg-bridge": "Drive through one foot · 單腳踩地抬髖",
  "wall-sit": "Slide down · 沿牆下滑",
  "knee-to-chest": "Bring knee in · 抱膝靠胸",
  "supine-chest-stretch": "Open elbows · 雙肘打開"
};

export function demoCue(id: string, held: boolean, progress: number) {
  const sketch = sketches[id];
  const cycle = progress % 1;
  if (sketch.phases) return sketch.phases[Math.floor(cycle * sketch.phases.length)];
  if (held && cycle >= 0.2 && cycle < 0.8) return "Hold and breathe · 保持呼吸";
  if (held) return cycle < 0.2 ? movementCues[id] : "Release slowly · 慢慢放鬆";
  if (sketch.alternating) {
    if (cycle < 0.25) return movementCues[id];
    if (cycle >= 0.5 && cycle < 0.75) return "Other side · 換邊";
  } else if (cycle < 0.5 || sketch.poses.length > 2) return movementCues[id];
  return "Return with control · 緩慢返回";
}

export function stillFrames(sketch: Sketch) {
  return sketch.stills ?? (sketch.alternating ? [0, 1, 3] : [0, 1]);
}
