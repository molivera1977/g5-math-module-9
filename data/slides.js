/* Slide Mode — worked examples, one per lesson idea (tools/gen.js). Never a question students are scored on. */
window.SLIDES = [
 {
  "skill": "area",
  "title": "Area on a grid",
  "lesson": "9.1",
  "problem": [
   {
    "p": "A rug is {1 3/4} feet long and {2 1/4} feet wide. Each small square is {1/4} foot by {1/4} foot."
   },
   {
    "grid": {
     "W": 7,
     "H": 9,
     "s": 4,
     "wl": "1 3/4 ft",
     "hl": "2 1/4 ft"
    }
   }
  ],
  "steps": [
   "{1 3/4} feet is 7 small squares long. {2 1/4} feet is 9 small squares wide.",
   "7 × 9 = 63. 63 small squares cover the rug.",
   "Each small square has an area of {1/4} × {1/4} = {1/16} square foot.",
   "63 × {1/16} = {63/16} = {3 15/16}."
  ],
  "answer": "The area is {3 15/16} square feet.",
  "check": {
   "kind": "mm",
   "a": [
    1,
    3,
    4
   ],
   "b": [
    2,
    1,
    4
   ]
  }
 },
 {
  "skill": "area",
  "title": "Break apart the mixed numbers",
  "lesson": "9.1",
  "problem": [
   {
    "eq": "{4 1/3} × {2 1/2} = □"
   },
   {
    "parts": {
     "a": [
      4,
      1,
      3
     ],
     "b": [
      2,
      1,
      2
     ]
    }
   }
  ],
  "steps": [
   "{4 1/3} = 4 + {1/3}. {2 1/2} = 2 + {1/2}.",
   "The 4 areas: 4 × 2 = 8. 4 × {1/2} = 2. {1/3} × 2 = {2/3}. {1/3} × {1/2} = {1/6}.",
   "Add the 4 areas: 8 + 2 + {2/3} + {1/6} = {10 5/6}."
  ],
  "answer": "{4 1/3} × {2 1/2} = {10 5/6}",
  "check": {
   "kind": "mm",
   "a": [
    4,
    1,
    3
   ],
   "b": [
    2,
    1,
    2
   ]
  }
 },
 {
  "skill": "mixmix",
  "title": "Multiply mixed numbers",
  "lesson": "9.2",
  "problem": [
   {
    "eq": "{2 2/5} × {1 3/4} = □"
   }
  ],
  "steps": [
   "Rename {2 2/5} as a fraction greater than 1: 2 × 5 + 2 = 12. So {2 2/5} = {12/5}.",
   "Rename {1 3/4} as a fraction greater than 1: 1 × 4 + 3 = 7. So {1 3/4} = {7/4}.",
   "Multiply the tops: 12 × 7 = 84. Multiply the bottoms: 5 × 4 = 20.",
   "{84/20} = {4 1/5}."
  ],
  "answer": "{2 2/5} × {1 3/4} = {4 1/5}",
  "check": {
   "kind": "mm",
   "a": [
    2,
    2,
    5
   ],
   "b": [
    1,
    3,
    4
   ]
  }
 },
 {
  "skill": "fracmix",
  "title": "A fraction of a mixed number",
  "lesson": "9.3",
  "problem": [
   {
    "eq": "{3/4} × {5 1/3} = □"
   }
  ],
  "steps": [
   "Rename {5 1/3} as a fraction greater than 1: 5 × 3 + 1 = 16. So {5 1/3} = {16/3}.",
   "Multiply the tops: 3 × 16 = 48. Multiply the bottoms: 4 × 3 = 12.",
   "{48/12} = 4."
  ],
  "answer": "{3/4} × {5 1/3} = 4",
  "check": {
   "kind": "fm",
   "u": 3,
   "v": 4,
   "w": 5,
   "n": 1,
   "d": 3
  }
 },
 {
  "skill": "wholemix",
  "title": "A whole number times a mixed number",
  "lesson": "9.3",
  "problem": [
   {
    "eq": "5 × {2 3/8} = □"
   }
  ],
  "steps": [
   "Write 5 as {5/1}.",
   "Rename {2 3/8} as a fraction greater than 1: 2 × 8 + 3 = 19. So {2 3/8} = {19/8}.",
   "Multiply the tops: 5 × 19 = 95. Multiply the bottoms: 1 × 8 = 8.",
   "{95/8} = {11 7/8}."
  ],
  "answer": "5 × {2 3/8} = {11 7/8}",
  "check": {
   "kind": "wm",
   "k": 5,
   "w": 2,
   "n": 3,
   "d": 8
  }
 },
 {
  "skill": "mixmix",
  "title": "More or less? Think first",
  "lesson": "9.3",
  "problem": [
   {
    "p": "A bean plant is {4 1/2} inches tall. Without multiplying, is each plant taller or shorter than the bean plant?"
   },
   {
    "eq": "{2/3} × {4 1/2}"
   },
   {
    "eq": "{1 1/3} × {4 1/2}"
   }
  ],
  "steps": [
   "{2/3} is less than 1. So {2/3} × {4 1/2} is less than {4 1/2}: shorter.",
   "{1 1/3} is more than 1. So {1 1/3} × {4 1/2} is more than {4 1/2}: taller."
  ],
  "answer": "Times a number less than 1: less. Times a number more than 1: more.",
  "check": {
   "kind": "size"
  }
 },
 {
  "skill": "area",
  "title": "The area of a rectangle",
  "lesson": "9.4",
  "problem": [
   {
    "p": "A tablecloth is {6 1/4} feet long and {3 2/3} feet wide. Find the area."
   },
   {
    "rect": {
     "w": "{6 1/4} ft",
     "h": "{3 2/3} ft",
     "wv": 6.25,
     "hv": 3.6666666666666665
    }
   }
  ],
  "steps": [
   "Area = length × width.",
   "Rename {6 1/4} as a fraction greater than 1: 6 × 4 + 1 = 25. So {6 1/4} = {25/4}.",
   "Rename {3 2/3} as a fraction greater than 1: 3 × 3 + 2 = 11. So {3 2/3} = {11/3}.",
   "Multiply the tops: 25 × 11 = 275. Multiply the bottoms: 4 × 3 = 12.",
   "{275/12} = {22 11/12}."
  ],
  "answer": "The area is {22 11/12} square feet.",
  "check": {
   "kind": "mm",
   "a": [
    6,
    1,
    4
   ],
   "b": [
    3,
    2,
    3
   ]
  }
 }
];
