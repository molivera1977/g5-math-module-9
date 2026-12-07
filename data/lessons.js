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
    "Multiply the numerators: 2 × 3 = 6.",
    "Multiply the denominators: 3 × 5 = 15.",
    "The area is {6/15} square unit."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find the area: {2/5} × {3/7}. First, multiply the numerators: 2 × 3 = ?",
    "choices": [
     "5",
     "14",
     "6"
    ],
    "answer": 2,
    "yes": "2 × 3 = 6.",
    "notes": [
     "That is 2 + 3. Multiply the numerators: 2 × 3.",
     "That is 2 × 7, a numerator times a denominator. Multiply the two numerators: 2 × 3.",
     ""
    ],
    "check": {
     "expr": "2 × 3"
    }
   },
   {
    "q": "Next, multiply the denominators: 5 × 7 = ?",
    "choices": [
     "12",
     "35",
     "15"
    ],
    "answer": 1,
    "yes": "5 × 7 = 35.",
    "notes": [
     "That is 5 + 7. Multiply the denominators: 5 × 7.",
     "",
     "That is 5 × 3, a denominator times a numerator. Multiply the two denominators: 5 × 7."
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
     "Those are the sums. Multiply the numerators and multiply the denominators.",
     "",
     "Multiply the denominators too, do not add them."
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
    },
    {
     "imp": [
      [
       4,
       1,
       5
      ]
     ]
    }
   ],
   "lines": [
    "Change {4 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 1 = 21. So {4 1/5} = {21/5}.",
    "Multiply the numerators: 2 × 21 = 42. Multiply the denominators: 3 × 5 = 15.",
    "{42/15} = {2 4/5}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find {4/5} × {2 1/6}. First: Change {2 1/6} to an improper fraction. Multiply the denominator times the whole number, then add the numerator: 6 × 2 + 1 = ?",
    "choices": [
     "13",
     "12",
     "9"
    ],
    "answer": 0,
    "yes": "6 × 2 = 12. Then add the numerator: 12 + 1 = 13. So {2 1/6} = {13/6}.",
    "notes": [
     "",
     "6 × 2 = 12. Now add the numerator, 1.",
     "Multiply first: 6 × 2 = 12. Then add the numerator, 1."
    ],
    "check": {
     "expr": "6 × 2 + 1"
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
    "yes": "Numerators: 4 × 13 = 52. Denominators: 5 × 6 = 30.",
    "notes": [
     "Those are the sums. Multiply the numerators and multiply the denominators.",
     "",
     "Multiply the denominators too, do not add them."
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
    },
    {
     "imp": [
      [
       2,
       1,
       3
      ],
      [
       1,
       3,
       4
      ]
     ]
    }
   ],
   "lines": [
    "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}.",
    "Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}.",
    "Multiply the numerators: 7 × 7 = 49. Multiply the denominators: 3 × 4 = 12.",
    "{49/12} = {4 1/12}."
   ]
  },
  "steps": [
   {
    "q": "Now you. Find {1 2/3} × {2 1/5}. First: Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 2 = ?",
    "choices": [
     "3",
     "5",
     "6"
    ],
    "answer": 1,
    "yes": "3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}.",
    "notes": [
     "3 × 1 = 3. Now add the numerator, 2.",
     "",
     "Multiply first: 3 × 1 = 3. Then add the numerator, 2."
    ],
    "check": {
     "expr": "3 × 1 + 2"
    }
   },
   {
    "q": "Next, change {2 1/5} to an improper fraction. {2 1/5} = ?",
    "choices": [
     "{1/5}",
     "{11/5}",
     "{10/5}"
    ],
    "answer": 1,
    "yes": "5 × 2 + 1 = 11. So {2 1/5} = {11/5}.",
    "notes": [
     "{1/5} is only the fraction part. Multiply the denominator times the whole number, then add the numerator.",
     "",
     "Add the numerator too: 5 × 2 + 1 = 11."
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
    "yes": "Numerators: 5 × 11 = 55. Denominators: 3 × 5 = 15.",
    "notes": [
     "",
     "Those are the sums. Multiply the numerators and multiply the denominators.",
     "Multiply the denominators too, do not add them."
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
  "lesson": "9.4",
  "skill": "area",
  "title": "The area of a rectangle with mixed-number sides",
  "card": {
   "parts": [
    {
     "p": "A quilt is {4 1/2} feet long and {2 1/3} feet wide."
    },
    {
     "rect": {
      "w": "{4 1/2} ft",
      "h": "{2 1/3} ft",
      "wv": 4.5,
      "hv": 2.3333333333333335
     }
    },
    {
     "imp": [
      [
       4,
       1,
       2
      ],
      [
       2,
       1,
       3
      ]
     ]
    }
   ],
   "lines": [
    "Area = length × width.",
    "Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}.",
    "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}.",
    "Multiply the numerators: 9 × 7 = 63. Multiply the denominators: 2 × 3 = 6.",
    "{63/6} = {10 1/2}. The area is {10 1/2} square feet."
   ]
  },
  "steps": [
   {
    "q": "Now you. A mat is {4 1/4} feet long and {2 1/2} feet wide. Find the area. First: Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number, then add the numerator: 4 × 4 + 1 = ?",
    "choices": [
     "16",
     "17",
     "9"
    ],
    "answer": 1,
    "yes": "4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}.",
    "notes": [
     "4 × 4 = 16. Now add the numerator, 1.",
     "",
     "Multiply first: 4 × 4 = 16. Then add the numerator, 1."
    ],
    "check": {
     "expr": "4 × 4 + 1"
    }
   },
   {
    "q": "{2 1/2} = {5/2}. Now multiply: {17/4} × {5/2} = ?",
    "choices": [
     "{22/6}",
     "{85/8}",
     "{85/6}"
    ],
    "answer": 1,
    "yes": "Numerators: 17 × 5 = 85. Denominators: 4 × 2 = 8.",
    "notes": [
     "Those are the sums. Multiply the numerators and multiply the denominators.",
     "",
     "Multiply the denominators too, do not add them."
    ],
    "check": {
     "expr": "{17/4} × {5/2}"
    }
   },
   {
    "q": "Write {85/8} as a mixed number.",
    "choices": [
     "{11 5/8}",
     "{9 5/8}",
     "{10 5/8}"
    ],
    "answer": 2,
    "yes": "8 goes into 85 10 times, with 5 left over. So {85/8} = {10 5/8}.",
    "notes": [
     "8 goes into 85 10 times, with 5 left over. So {85/8} = {10 5/8}.",
     "8 goes into 85 10 times, with 5 left over. So {85/8} = {10 5/8}.",
     ""
    ],
    "check": {
     "expr": "{85/8}"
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
    },
    {
     "imp": [
      [
       2,
       3,
       5
      ]
     ]
    }
   ],
   "lines": [
    "Write 3 as {3/1}.",
    "Change {2 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 3 = 13. So {2 3/5} = {13/5}.",
    "Multiply the numerators: 3 × 13 = 39. Multiply the denominators: 1 × 5 = 5.",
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
    "q": "Next: Change {2 2/7} to an improper fraction. Multiply the denominator times the whole number, then add the numerator: 7 × 2 + 2 = ?",
    "choices": [
     "16",
     "14",
     "11"
    ],
    "answer": 0,
    "yes": "7 × 2 = 14. Then add the numerator: 14 + 2 = 16. So {2 2/7} = {16/7}.",
    "notes": [
     "",
     "7 × 2 = 14. Now add the numerator, 2.",
     "Multiply first: 7 × 2 = 14. Then add the numerator, 2."
    ],
    "check": {
     "expr": "7 × 2 + 2"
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
    "yes": "Numerators: 4 × 16 = 64. Denominators: 1 × 7 = 7.",
    "notes": [
     "",
     "Multiply the denominators: 1 × 7 = 7.",
     "Those are the sums. Multiply the numerators and multiply the denominators."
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
    },
    {
     "imp": [
      [
       2,
       2,
       5
      ]
     ]
    }
   ],
   "lines": [
    "Part A: the two numbers you multiply are the side lengths: {3/4} × {2 2/5}.",
    "Part B: Change {2 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 2 = 12. So {2 2/5} = {12/5}. {3/4} × {12/5} = {36/20} = {1 4/5}. The area is {1 4/5} square yards."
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
     "That is {2/5} × 3. Change all of {3 3/4} to an improper fraction first.",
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
