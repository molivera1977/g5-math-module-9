/* Slide Mode — worked examples, one per lesson idea (tools/gen.js). Never a question students are scored on. */
window.SLIDES = [
 {
  "skill": "area",
  "title": "The area of a rectangle with fraction sides",
  "lesson": "9.1",
  "problem": [
   {
    "p": "A sticker is {3/4} inch long and {2/3} inch wide. Find the area."
   },
   {
    "rect": {
     "w": "{3/4} in.",
     "h": "{2/3} in.",
     "wv": 0.75,
     "hv": 0.6666666666666666
    }
   }
  ],
  "steps": [
   "Area = length × width.",
   "Multiply the numerators: 3 × 2 = 6.",
   "Multiply the denominators: 4 × 3 = 12.",
   "{6/12} = {1/2}."
  ],
  "answer": "The area is {1/2} square inch.",
  "check": {
   "kind": "ff",
   "a": 3,
   "b": 4,
   "c": 2,
   "d": 3
  }
 },
 {
  "skill": "mixmix",
  "title": "Multiply mixed numbers",
  "lesson": "9.2",
  "problem": [
   {
    "eq": "{2 2/5} × {1 3/4} = □"
   },
   {
    "imp": [
     [
      2,
      2,
      5
     ],
     [
      1,
      3,
      4
     ]
    ]
   }
  ],
  "steps": [
   "Change {2 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 2 = 12. So {2 2/5} = {12/5}.",
   "Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}.",
   "Multiply the numerators: 12 × 7 = 84. Multiply the denominators: 5 × 4 = 20.",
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
   },
   {
    "imp": [
     [
      5,
      1,
      3
     ]
    ]
   }
  ],
  "steps": [
   "Change {5 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 1 = 16. So {5 1/3} = {16/3}.",
   "Multiply the numerators: 3 × 16 = 48. Multiply the denominators: 4 × 3 = 12.",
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
   },
   {
    "imp": [
     [
      2,
      3,
      8
     ]
    ]
   }
  ],
  "steps": [
   "Write 5 as {5/1}.",
   "Change {2 3/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 2 = 16. Then add the numerator: 16 + 3 = 19. So {2 3/8} = {19/8}.",
   "Multiply the numerators: 5 × 19 = 95. Multiply the denominators: 1 × 8 = 8.",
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
   },
   {
    "imp": [
     [
      6,
      1,
      4
     ],
     [
      3,
      2,
      3
     ]
    ]
   }
  ],
  "steps": [
   "Area = length × width.",
   "Change {6 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 6 = 24. Then add the numerator: 24 + 1 = 25. So {6 1/4} = {25/4}.",
   "Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}.",
   "Multiply the numerators: 25 × 11 = 275. Multiply the denominators: 4 × 3 = 12.",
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
