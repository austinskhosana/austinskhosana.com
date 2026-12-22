const chairMaterials = {
  wood: {
    title: 'A wooden seat',
    explanation: 'Wood from a tree can be cut into boards. A board can become the part you sit on.',
    sequence: [
      ['tree-faceted', 'Tree'],
      ['pencil-wood-faceted', 'Wooden board'],
      ['wooden-seat-faceted', 'Seat'],
    ],
  },
  steel: {
    title: 'A steel frame',
    explanation: 'A steel tube can be bent to make the frame that holds the chair up.',
    sequence: [
      ['steel-tube-faceted', 'Steel tube'],
      ['bent-tube-faceted', 'Bent tube'],
      ['steel-frame-faceted', 'Frame'],
    ],
  },
  plastic: {
    title: 'A plastic seat',
    intro: 'Another way to make a chair.',
    explanation: 'These little pieces of plastic are heated and shaped into a seat.',
    sequence: [
      ['plastic-pellets-faceted', 'Plastic pellets'],
      ['plastic-in-mould-faceted', 'Heated plastic in a mould'],
      ['plastic-seat-faceted', 'Plastic seat'],
    ],
  },
  sheetMetal: {
    label: 'Sheet metal',
    title: 'A metal seat',
    explanation: 'A press shapes a flat sheet of aluminium into a curved seat. Some chairs have both a metal seat and a metal frame.',
    sequence: [
      ['aluminium-sheet-faceted', 'Aluminium sheet'],
      ['sheet-metal-press-faceted', 'Sheet in a press'],
      ['pressed-metal-seat-faceted', 'Metal seat'],
    ],
  },
  fabric: {
    title: 'A padded seat',
    explanation: 'Fabric wraps around a piece of foam. The foam makes the seat soft, and the fabric covers it.',
    sequence: [
      ['upholstery-fabric-faceted', 'Fabric'],
      ['fabric-over-foam-faceted', 'Fabric over foam'],
      ['upholstered-seat-faceted', 'Padded seat'],
    ],
  },
  rattan: {
    title: 'A woven seat',
    explanation: 'Rattan is a long, bendy plant stem. Its strands can be woven together to make a seat.',
    sequence: [
      ['rattan-canes-faceted', 'Rattan'],
      ['woven-rattan-faceted', 'Woven strands'],
      ['rattan-seat-faceted', 'Woven seat'],
    ],
  },
};

export const exhibits = [
  {
    id: 'chair',
    category: 'Furniture',
    color: 'mint',
    title: 'How is a chair made?',
    description: 'There are lots of ways to make a chair.',
    image: 'chair-faceted',
    imageAlt: 'A finished wooden chair',
    materials: chairMaterials,
  },
  {
    id: 'pencil',
    category: 'School',
    color: 'blue',
    title: 'How is a pencil made?',
    description: 'A pencil has a dark core hiding inside the wood.',
    image: 'pencil-faceted',
    imageAlt: 'A yellow wooden pencil with a pink eraser',
    materials: {
      wood: {
        title: 'Wood wraps the middle',
        explanation: 'Long grooves are cut into two pieces of wood. The pieces close around the dark core like a sandwich.',
        sequence: [
          ['pencil-wood-faceted', 'Wood'],
          ['pencil-grooves-faceted', 'Grooved wood'],
          ['pencil-faceted', 'Pencil'],
        ],
      },
      graphite: {
        title: 'What makes the mark?',
        explanation: 'Graphite is mixed with clay and made into thin rods. Tiny bits of graphite rub off onto the paper as you draw.',
        sequence: [
          ['graphite-powder-faceted', 'Graphite powder'],
          ['graphite-rods-faceted', 'Thin rods'],
          ['pencil-tip-faceted', 'Pencil tip'],
        ],
      },
    },
  },
  {
    id: 'mug',
    category: 'Kitchen',
    color: 'peach',
    title: 'How is a mug made?',
    description: 'A soft lump of clay can turn into a hard mug.',
    image: 'mug-faceted',
    imageAlt: 'A glazed teal mug with a round handle',
    materials: {
      clay: {
        title: 'Clay takes shape',
        explanation: 'Clay is shaped into a cup, and a handle is added. The mug is dried and baked in a very hot oven called a kiln.',
        sequence: [
          ['clay-ball-faceted', 'Clay'],
          ['clay-mug-faceted', 'Clay mug'],
          ['mug-faceted', 'Ceramic mug'],
        ],
      },
      glaze: {
        title: 'A shiny coat',
        explanation: 'Glaze goes on like paint. In the kiln, it melts into a hard, shiny coat.',
        sequence: [
          ['glaze-bowl-faceted', 'Glaze'],
          ['glazing-mug-faceted', 'Brushing on glaze'],
          ['mug-faceted', 'Glazed mug'],
        ],
      },
    },
  },
  {
    id: 't-shirt',
    category: 'Clothing',
    color: 'lilac',
    title: 'How is a T‑shirt made?',
    description: 'Soft threads become a shirt you can wear.',
    image: 't-shirt-faceted',
    imageAlt: 'A mint green short-sleeved T-shirt',
    materials: {
      cotton: {
        title: 'From fluff to fabric',
        explanation: 'Fluffy cotton fibres are twisted into yarn. The yarn is knitted into stretchy fabric.',
        sequence: [
          ['cotton-bolls-faceted', 'Cotton'],
          ['cotton-yarn-faceted', 'Yarn'],
          ['shirt-fabric-faceted', 'Knitted fabric'],
        ],
      },
      fabric: {
        title: 'Pieces sewn together',
        explanation: 'The front, back and sleeves are cut from a piece of fabric. They’re sewn together to make the shirt.',
        sequence: [
          ['shirt-fabric-faceted', 'Fabric'],
          ['shirt-pieces-faceted', 'Cut pieces'],
          ['t-shirt-faceted', 'T-shirt'],
        ],
      },
    },
  },
  {
    id: 'notebook',
    category: 'School',
    color: 'butter',
    title: 'How is a notebook made?',
    description: 'Paper and sturdy covers give your ideas a home.',
    image: 'notebook-faceted',
    imageAlt: 'A blue spiral notebook',
    materials: {
      pulp: {
        title: 'Pulp becomes pages',
        explanation: 'Wet paper pulp is spread thin, pressed and dried into paper. The sheets are cut into pages and held together by a spiral.',
        sequence: [
          ['paper-pulp-faceted', 'Paper pulp'],
          ['paper-sheets-faceted', 'Paper sheets'],
          ['notebook-faceted', 'Bound pages'],
        ],
      },
      cover: {
        title: 'A sturdy cover',
        explanation: 'Thick paperboard can be wrapped in coloured paper. It makes a sturdy cover that protects the pages.',
        sequence: [
          ['paperboard-faceted', 'Paperboard'],
          ['notebook-cover-faceted', 'Wrapped cover'],
          ['notebook-faceted', 'Covered notebook'],
        ],
      },
    },
  },
  {
    id: 'spoon',
    category: 'Kitchen',
    color: 'aqua',
    title: 'How is a spoon made?',
    description: 'A spoon can be pressed from metal or carved from wood.',
    image: 'steel-spoon-faceted',
    imageAlt: 'A shiny stainless steel spoon',
    materials: {
      steel: {
        title: 'A spoon pressed from steel',
        explanation: 'A spoon shape is cut from a sheet of steel. A press curves it so it can hold a spoonful.',
        sequence: [
          ['aluminium-sheet-faceted', 'Steel sheet'],
          ['spoon-press-faceted', 'Shaping the scoop'],
          ['steel-spoon-faceted', 'Steel spoon'],
        ],
      },
      wood: {
        title: 'A spoon carved from wood',
        explanation: 'A spoon shape is cut from wood. The scoop is carved out and the whole spoon is sanded smooth.',
        sequence: [
          ['pencil-wood-faceted', 'Wood'],
          ['spoon-blank-faceted', 'Rough spoon'],
          ['wooden-spoon-faceted', 'Wooden spoon'],
        ],
      },
    },
  },
  {
    id: 'water-bottle',
    category: 'On the go',
    color: 'rose',
    title: 'How is a water bottle made?',
    description: 'A tiny plastic tube can stretch into a whole bottle.',
    image: 'water-bottle-faceted',
    imageAlt: 'A clear blue plastic water bottle with a blue cap',
    materials: {
      bottle: {
        title: 'Air shapes the bottle',
        explanation: 'Plastic pellets are melted and shaped into a little tube. Air blows the warm tube up inside a bottle-shaped mould.',
        sequence: [
          ['plastic-pellets-faceted', 'Plastic pellets'],
          ['bottle-preform-faceted', 'Little plastic tube'],
          ['water-bottle-faceted', 'Bottle'],
        ],
      },
      cap: {
        label: 'Bottle cap',
        image: 'bottle-cap-faceted',
        title: 'A cap that twists',
        explanation: 'Melted plastic is pushed into a cap-shaped mould. When the cap cools, little ridges make it easy to twist.',
        sequence: [
          ['plastic-pellets-faceted', 'Plastic pellets'],
          ['cap-mould-faceted', 'Cap mould'],
          ['bottle-cap-faceted', 'Bottle cap'],
        ],
      },
    },
  },
  {
    id: 'umbrella',
    category: 'Outdoors',
    color: 'sage',
    title: 'How is an umbrella made?',
    description: 'A light cover and a folding frame keep the rain off.',
    image: 'umbrella-faceted',
    imageAlt: 'An open coral umbrella with a curved handle',
    materials: {
      cover: {
        title: 'A cover that sheds rain',
        explanation: 'Pieces of water-resistant fabric are sewn together into a dome. The dome stretches over the frame.',
        sequence: [
          ['umbrella-fabric-faceted', 'Water-resistant fabric'],
          ['umbrella-canopy-faceted', 'Sewn cover'],
          ['umbrella-faceted', 'Umbrella'],
        ],
      },
      frame: {
        title: 'A frame that opens',
        explanation: 'Thin metal ribs are joined to a pole. The ribs fold in when you close the umbrella and spread out when you open it.',
        sequence: [
          ['umbrella-ribs-faceted', 'Metal ribs'],
          ['umbrella-frame-faceted', 'Folding frame'],
          ['umbrella-faceted', 'Open umbrella'],
        ],
      },
    },
  },
];
