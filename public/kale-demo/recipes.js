const recipes = {
  pancakes: {
    title: 'Banana pancakes',
    category: 'Breakfast',
    color: '#f9e9ce',
    description: 'Soft, sweet little pancakes.',
    image: 'banana-pancakes',
    alt: 'A stack of golden pancakes topped with banana slices',
    ingredients: ['1 banana', '1 egg', '3 tablespoons of oat flour'],
    steps: [
      {
        title: 'Mash the banana',
        instruction: 'Wash your hands. Peel the banana and mash it in a bowl with a fork.',
        objects: [
          ['banana', 'Banana', 'The banana makes the pancakes sweet.'],
          ['bowl', 'Bowl', 'The bowl holds the banana while you mash it.'],
          ['fork', 'Fork', 'Press with the back of the fork to squash the banana.'],
        ],
      },
      {
        title: 'Add the egg',
        instruction: 'Crack the egg into the bowl. Wash your hands with soap and water.',
        objects: [
          ['egg', 'Egg', 'The egg helps the pancakes hold together.'],
          ['bowl', 'Bowl', 'The egg and mashed banana go in the same bowl.'],
        ],
      },
      {
        title: 'Mix the batter',
        instruction: 'Whisk in 3 tablespoons of oat flour. Wait until the pancakes are cooked to taste them.',
        objects: [
          ['flour', 'Oat flour', 'The oat flour makes the batter thicker.'],
          ['bowl', 'Bowl', 'The bowl gives you room to mix.'],
          ['whisk', 'Whisk', 'The whisk mixes everything into batter.'],
        ],
      },
      {
        title: 'Cook the pancakes',
        instruction: 'Ask a grown-up to cook and flip small pancakes in a nonstick pan over medium heat until the centres reach 71°C (160°F).',
        grownup: true,
        objects: [
          ['batter', 'Batter', 'The grownup pours a little batter for each pancake.'],
          ['pan', 'Hot pan', 'The pan gets very hot. Your grownup uses it.'],
          ['spatula', 'Spatula', 'Your grownup flips the pancakes with the spatula.'],
        ],
      },
      {
        title: 'Time to eat!',
        instruction: 'Let the pancakes cool a little. Then dig in!',
        objects: [
          ['banana-pancakes', 'Pancakes', 'You turned a banana into a stack of pancakes!'],
        ],
      },
    ],
  },
  pinwheels: {
    title: 'Veggie pinwheels',
    category: 'Lunch',
    color: '#ddefe3',
    description: 'A crunchy spiral in every slice.',
    image: 'pinwheels',
    alt: 'Swirls of spinach, carrot and cream cheese in a tortilla',
    ingredients: ['1 large soft tortilla', '2 tbsp cream cheese', '¼ cup grated carrot', '4 baby spinach leaves'],
    steps: [
      {
        title: 'Spread the cheese',
        instruction: 'Wash your hands. Lay the tortilla flat and spread the cream cheese all the way to the edges.',
        objects: [
          ['tortilla', 'Tortilla', 'A soft tortilla bends easily when you roll it.'],
          ['cream-cheese', 'Cream cheese', 'This creamy layer helps the wrap stick together.'],
          ['spoon', 'Spoon', 'Use the curved back to spread the cheese.'],
        ],
      },
      {
        title: 'Add some colour',
        instruction: 'Rinse and dry the spinach. Tear it into little pieces and scatter it over the cheese with the grated carrot.',
        objects: [
          ['spinach', 'Spinach', 'Dry leaves keep your wrap from getting soggy.'],
          ['carrot', 'Grated carrot', 'Use ready-grated carrot or ask a grown-up to grate it.'],
        ],
      },
      {
        title: 'Roll it up',
        instruction: 'Tuck one edge over the filling. Roll it up snugly and rest it with the flap underneath.',
        objects: [
          ['wrap', 'Veggie wrap', 'A snug roll makes a spiral that holds its shape.'],
        ],
      },
      {
        title: 'Slice the spirals',
        grownup: true,
        instruction: 'Ask a grown-up to cut the roll into small slices on a chopping board. Turn each one on its side to see the swirl!',
        objects: [
          ['wrap', 'Wrap', 'The roll stays still when the flap is underneath.'],
          ['pinwheels', 'Pinwheels', 'Can you follow the green spiral from the middle to the edge?'],
        ],
      },
    ],
  },
  smoothie: {
    title: 'Strawberry smoothie',
    category: 'Drink',
    color: '#f8dfe7',
    description: 'A cool, creamy berry drink.',
    image: 'smoothie',
    alt: 'A pink smoothie with a striped straw and a strawberry on the rim',
    ingredients: ['1 cup strawberries', '½ cup plain yogurt', '½ cup milk'],
    steps: [
      {
        title: 'Wash the berries',
        instruction: 'Wash your hands. Rinse the strawberries under running water and pull off the leafy tops.',
        objects: [
          ['berries', 'Strawberries', 'Ripe red berries give your smoothie its pink colour.'],
          ['bowl', 'Bowl', 'Put the clean berries here as you pick off the tops.'],
        ],
      },
      {
        title: 'Make it creamy',
        instruction: 'Measure the milk and yogurt into a bowl. Add your clean strawberries.',
        objects: [
          ['milk', 'Milk', 'Milk helps the smoothie flow through a straw.'],
          ['yogurt', 'Yogurt', 'Yogurt gives the drink a thick, creamy texture.'],
          ['berries', 'Berries', 'The berry juice will mix with the milk.'],
        ],
      },
      {
        title: 'Blend it smooth',
        instruction: 'Ask a grown-up to put everything in the blender, close the lid and blend until smooth. They can pour it into a glass.',
        grownup: true,
        objects: [
          ['blender', 'Blender', 'Only a grown-up handles the blender and its sharp blades.'],
        ],
      },
      {
        title: 'Take a sip',
        instruction: 'Give your smoothie a stir and sip it while it’s cold.',
        objects: [
          ['smoothie', 'Smoothie', 'The tiny dots are strawberry seeds.'],
          ['spoon', 'Spoon', 'A quick stir mixes the frothy top back in.'],
        ],
      },
    ],
  },
  pizza: {
    title: 'Mini pita pizza',
    category: 'Dinner',
    color: '#e4e9fc',
    description: 'A little pizza with a crispy edge.',
    image: 'pizza',
    alt: 'A small cheese pizza with basil and a slice pulled out',
    ingredients: ['1 small pita bread', '2 tbsp pizza sauce', '¼ cup grated mozzarella', '3 basil leaves'],
    steps: [
      {
        title: 'Get the oven ready',
        grownup: true,
        instruction: 'Ask a grown-up to heat the oven to 200°C (400°F). Wash your hands and put the pita on a cold baking tray.',
        objects: [
          ['pita', 'Pita', 'This little flatbread is your pizza base.'],
          ['tray', 'Baking tray', 'A grown-up handles the tray once it goes in the oven.'],
        ],
      },
      {
        title: 'Swirl the sauce',
        instruction: 'Spoon the sauce onto the pita. Spread it in circles, leaving a little bare rim.',
        objects: [
          ['sauce', 'Pizza sauce', 'Tomatoes give the sauce its bright red colour.'],
          ['spoon', 'Spoon', 'Start in the middle and spiral outwards.'],
          ['pita', 'Pita', 'The bare rim turns into a crispy crust.'],
        ],
      },
      {
        title: 'Sprinkle the cheese',
        instruction: 'Scatter the mozzarella over the sauce. Rinse the basil and save it for the end.',
        objects: [
          ['mozzarella', 'Mozzarella', 'Thin shreds of cheese melt quickly.'],
          ['basil', 'Basil', 'Gently rub a leaf and smell it.'],
        ],
      },
      {
        title: 'Bake the pizza',
        instruction: 'Ask a grown-up to bake the pizza for 8–10 minutes, until the cheese bubbles. They take it out with oven mitts and slice it.',
        grownup: true,
        objects: [
          ['tray', 'Hot tray', 'Let the grown-up move the hot tray.'],
          ['mozzarella', 'Cheese', 'Heat turns the shreds into a stretchy layer.'],
        ],
      },
      {
        title: 'Top it with basil',
        instruction: 'Wait until your grown-up says the pizza is cool enough. Tear the basil over the slices.',
        objects: [
          ['basil', 'Basil', 'Tearing the leaves releases their scent.'],
          ['pizza', 'Pita pizza', 'Look for the golden spots in the cheese.'],
        ],
      },
    ],
  },
  toast: {
    title: 'Avocado toast',
    category: 'Breakfast',
    color: '#fbe3d5',
    description: 'Crunchy toast with a squeeze of lime.',
    image: 'toast',
    alt: 'Golden toast with mashed avocado and a lime wedge',
    ingredients: ['1 slice of bread', '½ ripe avocado', '1 lime wedge'],
    steps: [
      {
        title: 'Get the fruit ready',
        grownup: true,
        instruction: 'Wash your hands and rinse the fruit. Ask a grown-up to cut the avocado, take out the stone and cut a lime wedge.',
        objects: [
          ['avocado', 'Avocado', 'A ripe avocado gives a little when you press it gently.'],
          ['lime', 'Lime', 'A little juice adds a tangy taste.'],
        ],
      },
      {
        title: 'Mash and squeeze',
        instruction: 'Scoop half the avocado into a bowl. Squeeze in a little lime juice and mash with a fork.',
        objects: [
          ['avocado', 'Avocado', 'Scoop out the soft green part and leave the skin.'],
          ['lime', 'Lime', 'Lime juice helps the avocado stay green.'],
          ['fork', 'Fork', 'Leave a few lumps if you like a chunky topping.'],
        ],
      },
      {
        title: 'Toast the bread',
        grownup: true,
        instruction: 'Ask a grown-up to toast the bread until golden and put it on a plate to cool.',
        objects: [
          ['bread', 'Bread', 'Toasting makes the outside crisp.'],
          ['toaster', 'Toaster', 'Leave the hot toaster to a grown-up.'],
        ],
      },
      {
        title: 'Spread it on',
        instruction: 'Once the toast is cool enough to touch, spread the avocado right to the corners.',
        objects: [
          ['spoon', 'Spoon', 'Use the back of the spoon to smooth the topping.'],
          ['toast', 'Avocado toast', 'Take a bite and listen for the crunch.'],
        ],
      },
    ],
  },
  pops: {
    title: 'Mango yogurt pops',
    category: 'Treat',
    color: '#d9eef3',
    description: 'Two fruity ice pops with golden swirls.',
    image: 'pops',
    alt: 'A pair of golden mango and white yogurt ice pops',
    ingredients: ['½ cup soft mango cubes', '½ cup plain yogurt'],
    steps: [
      {
        title: 'Mash the mango',
        instruction: 'Wash your hands. Use soft, pre-cut mango or ask a grown-up to peel and dice it. Mash it in a bowl until smooth.',
        objects: [
          ['mango', 'Mango', 'Soft, ripe mango is easy to squash.'],
          ['bowl', 'Bowl', 'The sides catch the juice as you mash.'],
          ['fork', 'Fork', 'Press the fruit against the side of the bowl.'],
        ],
      },
      {
        title: 'Make golden swirls',
        instruction: 'Take turns spooning mango and yogurt into two half-cup ice pop moulds. Leave a little space at the top.',
        objects: [
          ['mango', 'Mango', 'Each spoonful makes a golden stripe.'],
          ['yogurt', 'Yogurt', 'A thick yogurt makes a creamy white stripe.'],
          ['moulds', 'Moulds', 'The mixture needs a little room to grow as it freezes.'],
        ],
      },
      {
        title: 'Freeze the pops',
        instruction: 'Put the handles in. Stand the moulds upright in the freezer for at least 6 hours, until frozen solid.',
        objects: [
          ['moulds', 'Moulds', 'Keeping the moulds upright stops the mixture spilling.'],
        ],
      },
      {
        title: 'Pop them out',
        instruction: 'Run cool water over the outside of each mould for a few seconds. Gently pull the handle to slide out your pop.',
        objects: [
          ['pops', 'Mango pops', 'Every swirl looks a little different.'],
        ],
      },
    ],
  },
  tacos: {
    title: 'Cheesy bean tacos',
    category: 'Lunch',
    color: '#ebe3f8',
    description: 'Two soft tacos you can fill yourself.',
    image: 'tacos',
    alt: 'Two soft tacos filled with black beans, cheddar and avocado',
    ingredients: ['2 small soft tortillas', '½ cup cooked black beans', '¼ ripe avocado', '2 tbsp grated cheddar'],
    steps: [
      {
        title: 'Prep the filling',
        instruction: 'Wash your hands. Ask a grown-up to rinse the avocado, remove the pit and dice a quarter of the fruit. They can drain and rinse the beans too.',
        grownup: true,
        objects: [
          ['avocado', 'Avocado', 'Small pieces fit inside a folded tortilla.'],
          ['beans', 'Black beans', 'Use canned beans that are already cooked.'],
        ],
      },
      {
        title: 'Squash the beans',
        instruction: 'Put the beans in a bowl. Press with a fork until they’re soft and easy to spread.',
        objects: [
          ['beans', 'Beans', 'A little mashing helps keep the beans in the taco.'],
          ['fork', 'Fork', 'Use the flat back of the fork to press down.'],
        ],
      },
      {
        title: 'Build two tacos',
        instruction: 'Lay out both tortillas. Spoon half the beans down the middle of each, then add avocado and cheddar.',
        objects: [
          ['tortilla', 'Tortillas', 'Leave the edges free so you can fold them up.'],
          ['avocado', 'Avocado', 'The avocado makes the filling creamy.'],
          ['cheddar', 'Cheddar', 'Sprinkle a tablespoon over each taco.'],
        ],
      },
      {
        title: 'Fold and eat',
        instruction: 'Lift the sides of each tortilla to make a U shape. Hold your taco over a plate to catch any filling.',
        objects: [
          ['tacos', 'Bean tacos', 'The fold makes a pocket for the filling.'],
        ],
      },
    ],
  },
  oats: {
    title: 'Apple cinnamon oats',
    category: 'Breakfast',
    color: '#e9efd8',
    description: 'Warm, creamy oats with soft apple.',
    image: 'porridge',
    alt: 'A blue bowl of oatmeal with diced apple and cinnamon',
    ingredients: ['½ cup rolled oats', '1 cup milk', '½ apple', '1 pinch of cinnamon'],
    steps: [
      {
        title: 'Chop the apple',
        instruction: 'Wash your hands and rinse the apple. Ask a grown-up to remove the core and cut half the apple into tiny cubes.',
        grownup: true,
        objects: [
          ['apple', 'Apple', 'Small cubes soften faster than big chunks.'],
          ['bowl', 'Bowl', 'Collect the little pieces here.'],
        ],
      },
      {
        title: 'Measure the oats',
        instruction: 'At the counter, tip the oats and milk into a cold saucepan. Add the apple pieces.',
        objects: [
          ['oats', 'Rolled oats', 'These flat flakes soak up milk as they cook.'],
          ['milk', 'Milk', 'Use twice as much milk as oats.'],
          ['saucepan', 'Saucepan', 'Ask a grown-up to carry the pan to the stove.'],
        ],
      },
      {
        title: 'Cook until creamy',
        instruction: 'Ask a grown-up to bring the mixture to a gentle bubble and stir over low heat for 5–8 minutes, until the apple is soft. They can serve it in a bowl.',
        grownup: true,
        objects: [
          ['saucepan', 'Hot pan', 'The pan and steam are hot. Give your grown-up room to stir.'],
          ['spoon', 'Spoon', 'Stirring keeps the oats from sticking to the bottom.'],
        ],
      },
      {
        title: 'Add a pinch',
        instruction: 'Let the oats cool. When your grown-up says they’re ready, sprinkle a pinch of cinnamon on top.',
        objects: [
          ['cinnamon', 'Cinnamon', 'A pinch is the tiny amount you can pick up between two fingers.'],
          ['porridge', 'Apple oats', 'The oats get thicker as they cool.'],
        ],
      },
    ],
  },
};
