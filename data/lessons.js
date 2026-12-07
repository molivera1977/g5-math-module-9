/* Warm-Up lessons (tools/gen.js; Marcos 12/6 "add option 3 to warm up"): a worked example, then step questions, before the
   first Warm-Up question of each kind (at = that question's index). Never scored, never saved. */
window.LESSONS = [
 {
  "at": 0,
  "lesson": "9.4",
  "skill": "area",
  "title": "The area of a rectangle with fraction sides",
  "card": {
   "parts": [
    {
     "p": "A rectangle is {2/3} unit long and {3/5} unit wide."
    },
    {
     "rect": {
      "w": "{2/3}",
      "h": "{3/5}",
      "wv": 0.6666666666666666,
      "hv": 0.6
     }
    }
   ],
   "lines": [
    "Area = length × width.",
    "Multiply the tops: 2 × 3 = 6.",
    "Multiply the bottoms: 3 × 5 = 15.",
    "The area is {6/15} square unit."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find the area: {2/5} × {3/7}. First, multiply the tops: 2 × 3 = ?",
    "choices": [
     "5",
     "14",
     "6"
    ],
    "answer": 2,
    "yes": "2 × 3 = 6.",
    "notes": [
     "That is 2 + 3. Multiply the tops: 2 × 3.",
     "That is 2 × 7, a top times a bottom. Multiply the two tops: 2 × 3.",
     ""
    ],
    "check": {
     "expr": "2 × 3"
    }
   },
   {
    "q": "Next, multiply the bottoms: 5 × 7 = ?",
    "choices": [
     "12",
     "35",
     "15"
    ],
    "answer": 1,
    "yes": "5 × 7 = 35.",
    "notes": [
     "That is 5 + 7. Multiply the bottoms: 5 × 7.",
     "",
     "That is 5 × 3, a bottom times a top. Multiply the two bottoms: 5 × 7."
    ],
    "check": {
     "expr": "5 × 7"
    }
   },
   {
    "q": "So the area is {2/5} × {3/7} = ?",
    "choices": [
     "{5/12}",
     "{6/35}",
     "{6/12}"
    ],
    "answer": 1,
    "yes": "{2/5} × {3/7} = {6/35}.",
    "notes": [
     "Those are the sums. Multiply the tops and multiply the bottoms.",
     "",
     "Multiply the bottoms too, do not add them."
    ],
    "check": {
     "expr": "{2/5} × {3/7}"
    }
   }
  ],
  "pairs": [
   [
    "2/3",
    "3/5"
   ],
   [
    "2/5",
    "3/7"
   ]
  ]
 },
 {
  "at": 1,
  "lesson": "9.3",
  "skill": "fracmix",
  "title": "A fraction of a mixed number",
  "card": {
   "parts": [
    {
     "eq": "{2/3} × {4 1/5} = □"
    }
   ],
   "lines": [
    "Rename {4 1/5} as a fraction greater than 1: 4 × 5 + 1 = 21. So {4 1/5} = {21/5}.",
    "Multiply the tops: 2 × 21 = 42. Multiply the bottoms: 3 × 5 = 15.",
    "{42/15} = {2 4/5}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find {4/5} × {2 1/6}. First: Rename {2 1/6} as a fraction greater than 1. 2 × 6 + 1 = ?",
    "choices": [
     "13",
     "12",
     "9"
    ],
    "answer": 0,
    "yes": "2 × 6 = 12. Then add 1: 13. So {2 1/6} = {13/6}.",
    "notes": [
     "",
     "2 × 6 = 12. Now add the top, 1.",
     "Multiply first: 2 × 6 = 12. Then add 1."
    ],
    "check": {
     "expr": "2 × 6 + 1"
    }
   },
   {
    "q": "Now multiply: {4/5} × {13/6} = ?",
    "choices": [
     "{17/11}",
     "{52/30}",
     "{52/11}"
    ],
    "answer": 1,
    "yes": "Tops: 4 × 13 = 52. Bottoms: 5 × 6 = 30.",
    "notes": [
     "Those are the sums. Multiply the tops and multiply the bottoms.",
     "",
     "Multiply the bottoms too, do not add them."
    ],
    "check": {
     "expr": "{4/5} × {13/6}"
    }
   },
   {
    "q": "Write {52/30} as a mixed number.",
    "choices": [
     "{1 11/15}",
     "{2 11/15}",
     "{3 11/15}"
    ],
    "answer": 0,
    "yes": "30 goes into 52 1 time, with 22 left over. So {52/30} = {1 22/30} = {1 11/15}.",
    "notes": [
     "",
     "30 goes into 52 1 time, with 22 left over. So {52/30} = {1 22/30} = {1 11/15}.",
     "30 goes into 52 1 time, with 22 left over. So {52/30} = {1 22/30} = {1 11/15}."
    ],
    "check": {
     "expr": "{52/30}"
    }
   }
  ],
  "pairs": [
   [
    "2/3",
    "4 1/5"
   ],
   [
    "4/5",
    "2 1/6"
   ]
  ]
 },
 {
  "at": 2,
  "lesson": "9.2",
  "skill": "mixmix",
  "title": "Multiply two mixed numbers",
  "card": {
   "parts": [
    {
     "eq": "{2 1/3} × {1 3/4} = □"
    }
   ],
   "lines": [
    "Rename {2 1/3} as a fraction greater than 1: 2 × 3 + 1 = 7. So {2 1/3} = {7/3}.",
    "Rename {1 3/4} as a fraction greater than 1: 1 × 4 + 3 = 7. So {1 3/4} = {7/4}.",
    "Multiply the tops: 7 × 7 = 49. Multiply the bottoms: 3 × 4 = 12.",
    "{49/12} = {4 1/12}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find {1 2/3} × {2 1/5}. First: Rename {1 2/3} as a fraction greater than 1. 1 × 3 + 2 = ?",
    "choices": [
     "3",
     "5",
     "6"
    ],
    "answer": 1,
    "yes": "1 × 3 = 3. Then add 2: 5. So {1 2/3} = {5/3}.",
    "notes": [
     "1 × 3 = 3. Now add the top, 2.",
     "",
     "Multiply first: 1 × 3 = 3. Then add 2."
    ],
    "check": {
     "expr": "1 × 3 + 2"
    }
   },
   {
    "q": "Next, rename {2 1/5}. {2 1/5} = ?",
    "choices": [
     "{1/5}",
     "{11/5}",
     "{10/5}"
    ],
    "answer": 1,
    "yes": "2 × 5 + 1 = 11. So {2 1/5} = {11/5}.",
    "notes": [
     "{1/5} is only the fraction part. Multiply the whole number by the bottom, then add the top.",
     "",
     "Add the top too: 2 × 5 + 1 = 11."
    ],
    "check": {
     "expr": "{2 1/5}"
    }
   },
   {
    "q": "Now multiply: {5/3} × {11/5} = ?",
    "choices": [
     "{55/15}",
     "{16/8}",
     "{55/8}"
    ],
    "answer": 0,
    "yes": "Tops: 5 × 11 = 55. Bottoms: 3 × 5 = 15.",
    "notes": [
     "",
     "Those are the sums. Multiply the tops and multiply the bottoms.",
     "Multiply the bottoms too, do not add them."
    ],
    "check": {
     "expr": "{5/3} × {11/5}"
    }
   },
   {
    "q": "Write {55/15} as a mixed number.",
    "choices": [
     "{4 2/3}",
     "{2 2/3}",
     "{3 2/3}"
    ],
    "answer": 2,
    "yes": "15 goes into 55 3 times, with 10 left over. So {55/15} = {3 10/15} = {3 2/3}.",
    "notes": [
     "15 goes into 55 3 times, with 10 left over. So {55/15} = {3 10/15} = {3 2/3}.",
     "15 goes into 55 3 times, with 10 left over. So {55/15} = {3 10/15} = {3 2/3}.",
     ""
    ],
    "check": {
     "expr": "{55/15}"
    }
   }
  ],
  "pairs": [
   [
    "2 1/3",
    "1 3/4"
   ],
   [
    "1 2/3",
    "2 1/5"
   ]
  ]
 },
 {
  "at": 3,
  "lesson": "9.1",
  "skill": "area",
  "title": "Break apart the mixed numbers",
  "card": {
   "parts": [
    {
     "eq": "{4 1/2} × {2 1/3} = □"
    },
    {
     "parts": {
      "a": [
       4,
       1,
       2
      ],
      "b": [
       2,
       1,
       3
      ]
     }
    }
   ],
   "lines": [
    "{4 1/2} = 4 + {1/2}. {2 1/3} = 2 + {1/3}.",
    "The 4 areas: 4 × 2 = 8. 4 × {1/3} = {1 1/3}. {1/2} × 2 = 1. {1/2} × {1/3} = {1/6}.",
    "Add all 4 areas: 8 + {1 1/3} + 1 + {1/6} = {10 1/2}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find {4 1/4} × {2 1/2}. The big area: 4 × 2 = ?",
    "parts": [
     {
      "parts": {
       "a": [
        4,
        1,
        4
       ],
       "b": [
        2,
        1,
        2
       ]
      }
     }
    ],
    "choices": [
     "6",
     "8",
     "9"
    ],
    "answer": 1,
    "yes": "4 × 2 = 8.",
    "notes": [
     "That is 4 + 2. Multiply: 4 × 2.",
     "",
     "4 × 2 = 8."
    ],
    "check": {
     "expr": "4 × 2"
    }
   },
   {
    "q": "The small corner: {1/4} × {1/2} = ?",
    "choices": [
     "{2/6}",
     "{1/8}",
     "{1/6}"
    ],
    "answer": 1,
    "yes": "Tops: 1 × 1 = 1. Bottoms: 4 × 2 = 8.",
    "notes": [
     "Those are the sums. Multiply the tops and multiply the bottoms.",
     "",
     "Multiply the bottoms too, do not add them."
    ],
    "check": {
     "expr": "{1/4} × {1/2}"
    }
   },
   {
    "q": "The 4 areas are 8 + 2 + {1/2} + {1/8}. Add all 4. {4 1/4} × {2 1/2} = ?",
    "choices": [
     "{8 1/8}",
     "{6 3/4}",
     "{10 5/8}"
    ],
    "answer": 2,
    "yes": "8 + 2 + {1/2} + {1/8} = {10 5/8}.",
    "notes": [
     "You added only 8 and {1/8}. Add the two middle areas too.",
     "That is {4 1/4} + {2 1/2}. Add the 4 areas.",
     ""
    ],
    "check": {
     "expr": "{4 1/4} × {2 1/2}"
    }
   }
  ],
  "pairs": [
   [
    "4 1/2",
    "2 1/3"
   ],
   [
    "4 1/4",
    "2 1/2"
   ]
  ]
 },
 {
  "at": 5,
  "lesson": "9.3",
  "skill": "wholemix",
  "title": "A whole number times a mixed number",
  "card": {
   "parts": [
    {
     "eq": "3 × {2 3/5} = □"
    }
   ],
   "lines": [
    "Write 3 as {3/1}.",
    "Rename {2 3/5} as a fraction greater than 1: 2 × 5 + 3 = 13. So {2 3/5} = {13/5}.",
    "Multiply the tops: 3 × 13 = 39. Multiply the bottoms: 1 × 5 = 5.",
    "{39/5} = {7 4/5}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find 4 × {2 2/7}. First, write 4 as a fraction.",
    "choices": [
     "{1/4}",
     "{4/1}",
     "{4/4}"
    ],
    "answer": 1,
    "yes": "4 = {4/1}.",
    "notes": [
     "{1/4} is less than 1. Write 4 over 1.",
     "",
     "{4/4} = 1. Write 4 over 1."
    ],
    "check": {
     "expr": "4"
    }
   },
   {
    "q": "Next: Rename {2 2/7} as a fraction greater than 1. 2 × 7 + 2 = ?",
    "choices": [
     "16",
     "14",
     "11"
    ],
    "answer": 0,
    "yes": "2 × 7 = 14. Then add 2: 16. So {2 2/7} = {16/7}.",
    "notes": [
     "",
     "2 × 7 = 14. Now add the top, 2.",
     "Multiply first: 2 × 7 = 14. Then add 2."
    ],
    "check": {
     "expr": "2 × 7 + 2"
    }
   },
   {
    "q": "Now multiply: {4/1} × {16/7} = ?",
    "choices": [
     "{64/7}",
     "{64/28}",
     "{20/8}"
    ],
    "answer": 0,
    "yes": "Tops: 4 × 16 = 64. Bottoms: 1 × 7 = 7.",
    "notes": [
     "",
     "Multiply the bottoms: 1 × 7 = 7.",
     "Those are the sums. Multiply the tops and multiply the bottoms."
    ],
    "check": {
     "expr": "{4/1} × {16/7}"
    }
   },
   {
    "q": "Write {64/7} as a mixed number.",
    "choices": [
     "{10 1/7}",
     "{8 1/7}",
     "{9 1/7}"
    ],
    "answer": 2,
    "yes": "7 goes into 64 9 times, with 1 left over. So {64/7} = {9 1/7}.",
    "notes": [
     "7 goes into 64 9 times, with 1 left over. So {64/7} = {9 1/7}.",
     "7 goes into 64 9 times, with 1 left over. So {64/7} = {9 1/7}.",
     ""
    ],
    "check": {
     "expr": "{64/7}"
    }
   }
  ],
  "pairs": [
   [
    "3",
    "2 3/5"
   ],
   [
    "4",
    "2 2/7"
   ]
  ]
 },
 {
  "at": 7,
  "lesson": "9.4",
  "skill": "area",
  "title": "Part A, then Part B",
  "card": {
   "parts": [
    {
     "p": "A rug is {3/4} yard wide and {2 2/5} yards long."
    },
    {
     "rect": {
      "w": "{3/4} yd",
      "h": "{2 2/5} yd",
      "wv": 0.75,
      "hv": 2.4
     }
    }
   ],
   "lines": [
    "Part A: the two numbers you multiply are the side lengths: {3/4} × {2 2/5}.",
    "Part B: Rename {2 2/5} as a fraction greater than 1: 2 × 5 + 2 = 12. So {2 2/5} = {12/5}. {3/4} × {12/5} = {36/20} = {1 4/5}. The area is {1 4/5} square yards."
   ]
  },
  "steps": [
   {
    "q": "Now you. A mat is {2/5} yard wide and {3 3/4} yards long. Part A: which two numbers do you multiply to find the area?",
    "parts": [
     {
      "rect": {
       "w": "{2/5} yd",
       "h": "{3 3/4} yd",
       "wv": 0.4,
       "hv": 3.75
      }
     }
    ],
    "choices": [
     "{2/5} + {3 3/4}",
     "{2/5} × 3",
     "{2/5} × {3 3/4}"
    ],
    "answer": 2,
    "yes": "Area = length × width: {2/5} × {3 3/4}.",
    "notes": [
     "For the area, multiply the two sides. Do not add them.",
     "Use all of {3 3/4}, not only the 3.",
     ""
    ],
    "check": {
     "expr": "{2/5} × {3 3/4}"
    }
   },
   {
    "q": "Part B: what is the area? {2/5} × {3 3/4} = ?",
    "choices": [
     "{1 1/5}",
     "{4 3/20}",
     "{1 1/2}"
    ],
    "answer": 2,
    "yes": "{3 3/4} = {15/4}. {2/5} × {15/4} = {30/20} = {1 1/2}.",
    "notes": [
     "That is {2/5} × 3. Rename all of {3 3/4} first.",
     "That is the two sides added. Multiply them.",
     ""
    ],
    "check": {
     "expr": "{2/5} × {3 3/4}"
    }
   }
  ],
  "pairs": [
   [
    "3/4",
    "2 2/5"
   ],
   [
    "2/5",
    "3 3/4"
   ]
  ]
 }
];
