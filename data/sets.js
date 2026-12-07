/* Mrs. Olivera's Grade 5 Math Module 9 Review and Test — made by tools/gen.js; do not edit by hand.
   HMH Into Math Grade 5, Module 9: Understand and Apply Multiplication of Mixed Numbers (Lessons 9.1–9.4).
   16 questions in the order of the Module 9 Test (its #8, #9 and #13 each as Part A + Part B; #3 one Select all). Sets: W, P, R, T (take 1) and W2, P2, R2, U (take 2 / the test retake).
   FOLLOW: after a miss on Warm Up, Practice or Review, 2 "Try one like it" questions (not scored).
   Math markup: {3/4} a fraction, {2 1/3} a mixed number. check = what tools/validate.js recomputes. */
window.SKILL_NAMES = {
 "area": "Area with fractions and mixed numbers (9.1, 9.4)",
 "mixmix": "Mixed number × mixed number (9.2)",
 "fracmix": "Fraction × mixed number (9.3)",
 "wholemix": "Whole number × mixed number (9.3)"
};
window.SETS = {
 "W": [
  {
   "id": "W-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{2/3}",
      "h": "{1/3}",
      "wv": 0.6666666666666666,
      "hv": 0.3333333333333333
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{6/3}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{2/9}"
    },
    {
     "t": "{3/6}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{2/6}",
     "why": "You added the denominators. Multiply the denominators too."
    }
   ],
   "answer": 1,
   "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
   "explain": "Area = length × width = {2/3} × {1/3}. Multiply the numerators: 2 × 1 = 2. Multiply the denominators: 3 × 3 = 9. The product is {2/9}. So the area is {2/9} square unit.",
   "check": {
    "kind": "ff",
    "a": 2,
    "b": 3,
    "c": 1,
    "d": 3
   }
  },
  {
   "id": "W-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Omar picked {3 3/4} pounds of apples. Omar used {1/4} of the apples to make applesauce."
    }
   ],
   "ask": "How many pounds of apples did Omar use?",
   "choices": [
    {
     "t": "{3 3/16}",
     "why": "You found {1/4} of the fraction part only, and kept the 3. Change {3 3/4} to an improper fraction first. Then multiply."
    },
    {
     "t": "{3/4}",
     "why": "You found {1/4} of the whole number 3 only. Use all of {3 3/4}: change it to an improper fraction."
    },
    {
     "t": "{15/16}"
    },
    {
     "t": "4",
     "why": "You added. To find {1/4} of {3 3/4}, multiply."
    }
   ],
   "answer": 2,
   "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Find {1/4} of {3 3/4}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. {1/4} × {15/4}: Multiply the numerators: 1 × 15 = 15. Multiply the denominators: 4 × 4 = 16. The product is {15/16}.",
   "check": {
    "kind": "fm",
    "u": 1,
    "v": 4,
    "w": 3,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "W-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "Quinn jogged {1 2/3} miles on Monday. On Friday, Quinn jogged {1 1/4} times as far."
    }
   ],
   "ask": "Select all the equations that model how many miles Quinn jogged on Friday.",
   "choices": [
    {
     "t": "{5/3} × {5/4} = {25/12}"
    },
    {
     "t": "{1 2/3} × {1 1/4} = {2 11/12}",
     "why": "That equation's answer, {2 11/12}, is {1 2/3} + {1 1/4}: it adds. \"Times as far\" means multiply, not add."
    },
    {
     "t": "{3/3} × {5/4} = {15/12}",
     "why": "{1 2/3} is not {3/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 2 = 5."
    },
    {
     "t": "{1 2/3} × {1 1/4} = {1 1/6}",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({2/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{1 2/3} × {1 1/4} = {2 1/12}"
    }
   ],
   "answer": [
    0,
    4
   ],
   "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 5 × 5 = 25. Multiply the denominators: 3 × 4 = 12. The product is {25/12}. As a mixed number: {2 1/12}. So {5/3} × {5/4} = {25/12} and {1 2/3} × {1 1/4} = {2 1/12} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     2,
     3
    ],
    "b": [
     1,
     1,
     4
    ]
   }
  },
  {
   "id": "W-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular dog park measures {3 3/4} yards long and {3 2/3} yards wide."
    }
   ],
   "ask": "What is the area of the dog park in square yards?",
   "choices": [
    {
     "t": "{13 3/4}"
    },
    {
     "t": "{14 5/6}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{7 5/12}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{9 1/2}",
     "why": "You multiplied the whole numbers (3 × 3) and the fractions ({3/4} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": 0,
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = length × width = {3 3/4} × {3 2/3}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Multiply the numerators: 15 × 11 = 165. Multiply the denominators: 4 × 3 = 12. The product is {165/12}. As a mixed number: {13 9/12} = {13 3/4}. The area is {13 3/4} square yards.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     3,
     4
    ],
    "b": [
     3,
     2,
     3
    ]
   }
  },
  {
   "id": "W-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{3 2/3} × {2/5} = □"
    }
   ],
   "ask": "",
   "key": "1 7/15",
   "traps": [
    {
     "v": "3 4/15",
     "why": "You multiplied only the fraction part of {3 2/3} and kept the 3. Change {3 2/3} to an improper fraction first."
    },
    {
     "v": "1 1/5",
     "why": "You multiplied only the whole number part of {3 2/3}. Change all of {3 2/3} to an improper fraction."
    },
    {
     "v": "4 1/15",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Multiply the numerators: 11 × 2 = 22. Multiply the denominators: 3 × 5 = 15. The product is {22/15}. As a mixed number: {1 7/15}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 5,
    "w": 3,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "W-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "3 × {2 3/4} = □"
    }
   ],
   "ask": "",
   "key": "8 1/4",
   "traps": [
    {
     "v": "6 3/4",
     "why": "You multiplied the whole number 2 by 3, but not the fraction {3/4}. Multiply all of {2 3/4}."
    },
    {
     "v": "5 3/4",
     "why": "You added 3. Multiply by 3 instead."
    },
    {
     "v": "2 3/4",
     "why": "Your answer is {2 3/4}, the number you started with. Multiply only the numerator by 3, not the denominator."
    }
   ],
   "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Write 3 as {3/1}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 3 × 11 = 33. Multiply the denominators: 1 × 4 = 4. The product is {33/4}. As a mixed number: {8 1/4}.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 2,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "W-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2 2/3} × {2 3/4} = □"
    }
   ],
   "ask": "",
   "key": "7 1/3",
   "traps": [
    {
     "v": "4 1/2",
     "why": "You multiplied the whole numbers (2 × 2) and the fractions ({2/3} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "5 5/12",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 8 × 11 = 88. Multiply the denominators: 3 × 4 = 12. The product is {88/12}. As a mixed number: {7 4/12} = {7 1/3}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "W-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a desk."
    },
    {
     "rect": {
      "w": "{3/4} m",
      "h": "{2 1/4} m",
      "wv": 0.75,
      "hv": 2.25
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the desk.",
   "eqf": [
    "3/4",
    "2 1/4"
   ],
   "eqp": null,
   "key": "{3/4} × {9/4}",
   "traps": [],
   "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
   "explain": "Area = length × width. The two side lengths are {3/4} and {2 1/4}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. So you multiply {3/4} × {9/4}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 2,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "W-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a desk."
    },
    {
     "rect": {
      "w": "{3/4} m",
      "h": "{2 1/4} m",
      "wv": 0.75,
      "hv": 2.25
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the desk in square meters?",
   "key": "1 11/16",
   "unit": "square meters",
   "traps": [
    {
     "v": "1 1/2",
     "why": "You multiplied {3/4} by 2 only. Use all of {2 1/4}: change it to an improper fraction."
    },
    {
     "v": "3",
     "why": "You added {3/4} and {2 1/4}. For the area, multiply."
    }
   ],
   "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {3/4} × {2 1/4}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 3 × 9 = 27. Multiply the denominators: 4 × 4 = 16. The product is {27/16}. As a mixed number: {1 11/16} square meters.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 2,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "W-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Nico feeds the ducks {1 1/4} cups of corn each day for 2 days."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many cups of corn Nico feeds the ducks.",
   "eqf": [
    "1 1/4",
    "2"
   ],
   "eqp": null,
   "key": "{5/4} × {2/1}",
   "traps": [],
   "hint": "The same amount 2 times: multiply {1 1/4} by 2.",
   "explain": "The same amount, 2 times: multiply. The two numbers are {1 1/4} and 2. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Write 2 as {2/1}. So you multiply {5/4} × {2/1}.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "W-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Nico feeds the ducks {1 1/4} cups of corn each day for 2 days."
    }
   ],
   "ask": "Part B: How many cups of corn does Nico feed the ducks?",
   "key": "2 1/2",
   "unit": "cups",
   "traps": [
    {
     "v": "2 1/4",
     "why": "You multiplied the 1 by 2, but not the {1/4}. Multiply all of {1 1/4}."
    },
    {
     "v": "3 1/4",
     "why": "You added 2. The same amount 2 times means multiply."
    }
   ],
   "hint": "The same amount 2 times: multiply {1 1/4} by 2.",
   "explain": "Multiply {1 1/4} by 2. Write 2 as {2/1}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 5 × 2 = 10. Multiply the denominators: 4 × 1 = 4. The product is {10/4}. As a mixed number: {2 2/4} = {2 1/2} cups.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "W-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A baby giraffe is {2 2/3} feet tall. Its mother is {3 1/2} times as tall."
    }
   ],
   "ask": "How many feet tall is the mother giraffe?",
   "key": "9 1/3",
   "unit": "feet",
   "traps": [
    {
     "v": "6 1/3",
     "why": "You multiplied the whole numbers (2 × 3) and the fractions ({2/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "6 1/6",
     "why": "You added. \"{3 1/2} times as much\" means multiply."
    }
   ],
   "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
   "explain": "Multiply: {2 2/3} × {3 1/2}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 8 × 7 = 56. Multiply the denominators: 3 × 2 = 6. The product is {56/6}. As a mixed number: {9 2/6} = {9 1/3} feet.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     3,
     1,
     2
    ]
   }
  },
  {
   "id": "W-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Wren has {3 1/4} pounds of grapes. Wren packs {2/3} of the grapes for lunches."
    }
   ],
   "ask": "How many pounds of grapes does Wren pack?",
   "key": "2 1/6",
   "unit": "pounds",
   "traps": [
    {
     "v": "3 2/12",
     "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 1/4} to an improper fraction first."
    },
    {
     "v": "2",
     "why": "You found {2/3} of the whole number 3 only. Use all of {3 1/4}."
    },
    {
     "v": "1 1/12",
     "why": "You found the part that is left. The question asks about {2/3} of {3 1/4}."
    }
   ],
   "hint": "Find {2/3} of {3 1/4}: multiply. Change the mixed number to an improper fraction first.",
   "explain": "Find {2/3} of {3 1/4}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. {2/3} × {13/4}: Multiply the numerators: 2 × 13 = 26. Multiply the denominators: 3 × 4 = 12. The product is {26/12}. As a mixed number: {2 2/12} = {2 1/6} pounds.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 3,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "W-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a placemat."
    },
    {
     "rect": {
      "w": "{1 1/3} in.",
      "h": "{2 3/4} in.",
      "wv": 1.3333333333333333,
      "hv": 2.75
     }
    }
   ],
   "ask": "What is the area of the placemat in square inches?",
   "key": "3 2/3",
   "unit": "square inches",
   "traps": [
    {
     "v": "2 1/4",
     "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/3} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "8 1/6",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "4 1/12",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {1 1/3} × {2 3/4}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 4 × 11 = 44. Multiply the denominators: 3 × 4 = 12. The product is {44/12}. As a mixed number: {3 8/12} = {3 2/3} square inches.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     3
    ],
    "b": [
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "W-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Jada used {2 1/3} rolls of tape to wrap gifts. Kofi used {1 2/3} times as many rolls."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "2 1/3",
    "1 2/3"
   ],
   "eqp": null,
   "key": "{7/3} × {5/3}",
   "traps": [],
   "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
   "explain": "\"Times as many\" means multiply. The two numbers are {2 1/3} and {1 2/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. So you multiply {7/3} × {5/3}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     3
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "W-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Jada used {2 1/3} rolls of tape to wrap gifts. Kofi used {1 2/3} times as many rolls."
    }
   ],
   "ask": "Part B: How many rolls of tape did Kofi use?",
   "key": "3 8/9",
   "unit": "rolls",
   "traps": [
    {
     "v": "2 2/9",
     "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "4",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
   "explain": "{2 1/3} × {1 2/3}: Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 3 × 3 = 9. The product is {35/9}. As a mixed number: {3 8/9} rolls.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     3
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  }
 ],
 "W2": [
  {
   "id": "W2-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{1/3}",
      "h": "{1/3}",
      "wv": 0.3333333333333333,
      "hv": 0.3333333333333333
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{2/6}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{1/9}"
    },
    {
     "t": "{1/6}",
     "why": "You added the denominators. Multiply the denominators too."
    },
    {
     "t": "{3/3}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    }
   ],
   "answer": 1,
   "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
   "explain": "Area = length × width = {1/3} × {1/3}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 3 × 3 = 9. The product is {1/9}. So the area is {1/9} square unit.",
   "check": {
    "kind": "ff",
    "a": 1,
    "b": 3,
    "c": 1,
    "d": 3
   }
  },
  {
   "id": "W2-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Ines bought {1 2/3} pounds of clay. Ines used {3/4} of the clay to make a bowl."
    }
   ],
   "ask": "How many pounds of clay did Ines use?",
   "choices": [
    {
     "t": "{3/4}",
     "why": "You found {3/4} of the whole number 1 only. Use all of {1 2/3}: change it to an improper fraction."
    },
    {
     "t": "{2 5/12}",
     "why": "You added. To find {3/4} of {1 2/3}, multiply."
    },
    {
     "t": "{1 1/2}",
     "why": "You found {3/4} of the fraction part only, and kept the 1. Change {1 2/3} to an improper fraction first. Then multiply."
    },
    {
     "t": "{1 1/4}"
    }
   ],
   "answer": 3,
   "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Find {3/4} of {1 2/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. {3/4} × {5/3}: Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 4 × 3 = 12. The product is {15/12}. As a mixed number: {1 3/12} = {1 1/4}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 1,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "W2-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "A small bucket holds {1 1/2} gallons of water. A big bucket holds {2 1/4} times as much."
    }
   ],
   "ask": "Select all the equations that model how many gallons the big bucket holds.",
   "choices": [
    {
     "t": "{1 1/2} × {2 1/4} = {3 3/8}"
    },
    {
     "t": "{2/2} × {9/4} = {18/8}",
     "why": "{1 1/2} is not {2/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 1 + 1 = 3."
    },
    {
     "t": "{3/2} × {9/4} = {27/8}"
    },
    {
     "t": "{1 1/2} × {2 1/4} = {3 3/4}",
     "why": "That equation's answer, {3 3/4}, is {1 1/2} + {2 1/4}: it adds. \"Times as much\" means multiply, not add."
    },
    {
     "t": "{1 1/2} × {2 1/4} = {2 1/8}",
     "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": [
    0,
    2
   ],
   "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 3 × 9 = 27. Multiply the denominators: 2 × 4 = 8. The product is {27/8}. As a mixed number: {3 3/8}. So {3/2} × {9/4} = {27/8} and {1 1/2} × {2 1/4} = {3 3/8} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     2
    ],
    "b": [
     2,
     1,
     4
    ]
   }
  },
  {
   "id": "W2-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular patio measures {3 3/4} feet long and {3 1/3} feet wide."
    }
   ],
   "ask": "What is the area of the patio in square feet?",
   "choices": [
    {
     "t": "{12 1/2}"
    },
    {
     "t": "{14 1/6}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{7 1/12}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{9 1/4}",
     "why": "You multiplied the whole numbers (3 × 3) and the fractions ({3/4} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": 0,
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = length × width = {3 3/4} × {3 1/3}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. Multiply the numerators: 15 × 10 = 150. Multiply the denominators: 4 × 3 = 12. The product is {150/12}. As a mixed number: {12 6/12} = {12 1/2}. The area is {12 1/2} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     3,
     4
    ],
    "b": [
     3,
     1,
     3
    ]
   }
  },
  {
   "id": "W2-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2/3} × {3 2/3} = □"
    }
   ],
   "ask": "",
   "key": "2 4/9",
   "traps": [
    {
     "v": "3 4/9",
     "why": "You multiplied only the fraction part of {3 2/3} and kept the 3. Change {3 2/3} to an improper fraction first."
    },
    {
     "v": "2",
     "why": "You multiplied only the whole number part of {3 2/3}. Change all of {3 2/3} to an improper fraction."
    },
    {
     "v": "4 1/3",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Multiply the numerators: 2 × 11 = 22. Multiply the denominators: 3 × 3 = 9. The product is {22/9}. As a mixed number: {2 4/9}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 3,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "W2-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2 2/3} × 4 = □"
    }
   ],
   "ask": "",
   "key": "10 2/3",
   "traps": [
    {
     "v": "8 2/3",
     "why": "You multiplied the whole number 2 by 4, but not the fraction {2/3}. Multiply all of {2 2/3}."
    },
    {
     "v": "6 2/3",
     "why": "You added 4. Multiply by 4 instead."
    },
    {
     "v": "2 2/3",
     "why": "Your answer is {2 2/3}, the number you started with. Multiply only the numerator by 4, not the denominator."
    }
   ],
   "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Write 4 as {4/1}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Multiply the numerators: 8 × 4 = 32. Multiply the denominators: 3 × 1 = 3. The product is {32/3}. As a mixed number: {10 2/3}.",
   "check": {
    "kind": "wm",
    "k": 4,
    "w": 2,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "W2-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2 1/3} × {2 3/4} = □"
    }
   ],
   "ask": "",
   "key": "6 5/12",
   "traps": [
    {
     "v": "4 1/4",
     "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "5 1/12",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 7 × 11 = 77. Multiply the denominators: 3 × 4 = 12. The product is {77/12}. As a mixed number: {6 5/12}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     3
    ],
    "b": [
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "W2-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a shelf."
    },
    {
     "rect": {
      "w": "{2/3} ft",
      "h": "{2 3/4} ft",
      "wv": 0.6666666666666666,
      "hv": 2.75
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the shelf.",
   "eqf": [
    "2/3",
    "2 3/4"
   ],
   "eqp": null,
   "key": "{2/3} × {11/4}",
   "traps": [],
   "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
   "explain": "Area = length × width. The two side lengths are {2/3} and {2 3/4}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. So you multiply {2/3} × {11/4}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 2,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "W2-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a shelf."
    },
    {
     "rect": {
      "w": "{2/3} ft",
      "h": "{2 3/4} ft",
      "wv": 0.6666666666666666,
      "hv": 2.75
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the shelf in square feet?",
   "key": "1 5/6",
   "unit": "square feet",
   "traps": [
    {
     "v": "1 1/3",
     "why": "You multiplied {2/3} by 2 only. Use all of {2 3/4}: change it to an improper fraction."
    },
    {
     "v": "3 5/12",
     "why": "You added {2/3} and {2 3/4}. For the area, multiply."
    }
   ],
   "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {2/3} × {2 3/4}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 2 × 11 = 22. Multiply the denominators: 3 × 4 = 12. The product is {22/12}. As a mixed number: {1 10/12} = {1 5/6} square feet.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 2,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "W2-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Omar walks {2 1/3} miles each day for 2 days."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many miles Omar walks in all.",
   "eqf": [
    "2 1/3",
    "2"
   ],
   "eqp": null,
   "key": "{7/3} × {2/1}",
   "traps": [],
   "hint": "The same amount 2 times: multiply {2 1/3} by 2.",
   "explain": "The same amount, 2 times: multiply. The two numbers are {2 1/3} and 2. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Write 2 as {2/1}. So you multiply {7/3} × {2/1}.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 2,
    "n": 1,
    "d": 3
   }
  },
  {
   "id": "W2-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Omar walks {2 1/3} miles each day for 2 days."
    }
   ],
   "ask": "Part B: How many miles does Omar walk in all?",
   "key": "4 2/3",
   "unit": "miles",
   "traps": [
    {
     "v": "4 1/3",
     "why": "You multiplied the 2 by 2, but not the {1/3}. Multiply all of {2 1/3}."
    }
   ],
   "hint": "The same amount 2 times: multiply {2 1/3} by 2.",
   "explain": "Multiply {2 1/3} by 2. Write 2 as {2/1}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 7 × 2 = 14. Multiply the denominators: 3 × 1 = 3. The product is {14/3}. As a mixed number: {4 2/3} miles.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 2,
    "n": 1,
    "d": 3
   }
  },
  {
   "id": "W2-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A tomato plant is {2 2/3} feet tall. A tree is {2 1/3} times as tall."
    }
   ],
   "ask": "How many feet tall is the tree?",
   "key": "6 2/9",
   "unit": "feet",
   "traps": [
    {
     "v": "4 2/9",
     "why": "You multiplied the whole numbers (2 × 2) and the fractions ({2/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "5",
     "why": "You added. \"{2 1/3} times as much\" means multiply."
    }
   ],
   "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
   "explain": "Multiply: {2 2/3} × {2 1/3}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 8 × 7 = 56. Multiply the denominators: 3 × 3 = 9. The product is {56/9}. As a mixed number: {6 2/9} feet.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     2,
     1,
     3
    ]
   }
  },
  {
   "id": "W2-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Tess spent {3 3/4} hours at the fair. Tess spent {2/3} of the time on rides."
    }
   ],
   "ask": "How many hours did Tess spend on rides?",
   "key": "2 1/2",
   "unit": "hours",
   "traps": [
    {
     "v": "3 6/12",
     "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 3/4} to an improper fraction first."
    },
    {
     "v": "2",
     "why": "You found {2/3} of the whole number 3 only. Use all of {3 3/4}."
    },
    {
     "v": "1 1/4",
     "why": "You found the part that is left. The question asks about {2/3} of {3 3/4}."
    }
   ],
   "hint": "Find {2/3} of {3 3/4}: multiply. Change the mixed number to an improper fraction first.",
   "explain": "Find {2/3} of {3 3/4}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. {2/3} × {15/4}: Multiply the numerators: 2 × 15 = 30. Multiply the denominators: 3 × 4 = 12. The product is {30/12}. As a mixed number: {2 6/12} = {2 1/2} hours.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 3,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "W2-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a picture frame."
    },
    {
     "rect": {
      "w": "{2 2/3} in.",
      "h": "{1 2/3} in.",
      "wv": 2.6666666666666665,
      "hv": 1.6666666666666667
     }
    }
   ],
   "ask": "What is the area of the picture frame in square inches?",
   "key": "4 4/9",
   "unit": "square inches",
   "traps": [
    {
     "v": "2 4/9",
     "why": "You multiplied the whole numbers (2 × 1) and the fractions ({2/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "8 2/3",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "4 1/3",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {2 2/3} × {1 2/3}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 8 × 5 = 40. Multiply the denominators: 3 × 3 = 9. The product is {40/9}. As a mixed number: {4 4/9} square inches.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "W2-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Yara's family ate {2 2/3} pizzas at a party. Zane's family ate {1 1/3} times as many pizzas."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "2 2/3",
    "1 1/3"
   ],
   "eqp": null,
   "key": "{8/3} × {4/3}",
   "traps": [],
   "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
   "explain": "\"Times as many\" means multiply. The two numbers are {2 2/3} and {1 1/3}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. So you multiply {8/3} × {4/3}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     1,
     1,
     3
    ]
   }
  },
  {
   "id": "W2-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Yara's family ate {2 2/3} pizzas at a party. Zane's family ate {1 1/3} times as many pizzas."
    }
   ],
   "ask": "Part B: How many pizzas did Zane's family eat?",
   "key": "3 5/9",
   "unit": "pizzas",
   "traps": [
    {
     "v": "2 2/9",
     "why": "You multiplied the whole numbers (2 × 1) and the fractions ({2/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "4",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
   "explain": "{2 2/3} × {1 1/3}: Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 8 × 4 = 32. Multiply the denominators: 3 × 3 = 9. The product is {32/9}. As a mixed number: {3 5/9} pizzas.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     2,
     3
    ],
    "b": [
     1,
     1,
     3
    ]
   }
  }
 ],
 "P": [
  {
   "id": "P-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{1/4}",
      "h": "{2/3}",
      "wv": 0.25,
      "hv": 0.6666666666666666
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{2/12}"
    },
    {
     "t": "{3/7}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{3/8}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{2/7}",
     "why": "You added the denominators. Multiply the denominators too."
    }
   ],
   "answer": 0,
   "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
   "explain": "Area = length × width = {1/4} × {2/3}. Multiply the numerators: 1 × 2 = 2. Multiply the denominators: 4 × 3 = 12. The product is {2/12}. In simplest form: {2/12} = {1/6}. So the area is {2/12} square unit.",
   "check": {
    "kind": "ff",
    "a": 1,
    "b": 4,
    "c": 2,
    "d": 3
   }
  },
  {
   "id": "P-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Lena filled a jug with {5 1/6} liters of water. Lena poured {1/4} of the water into a fish tank."
    }
   ],
   "ask": "How many liters of water did Lena pour into the fish tank?",
   "choices": [
    {
     "t": "{5 1/24}",
     "why": "You found {1/4} of the fraction part only, and kept the 5. Change {5 1/6} to an improper fraction first. Then multiply."
    },
    {
     "t": "{1 1/4}",
     "why": "You found {1/4} of the whole number 5 only. Use all of {5 1/6}: change it to an improper fraction."
    },
    {
     "t": "{1 7/24}"
    },
    {
     "t": "{5 5/12}",
     "why": "You added. To find {1/4} of {5 1/6}, multiply."
    }
   ],
   "answer": 2,
   "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Find {1/4} of {5 1/6}. Change {5 1/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 5 = 30. Then add the numerator: 30 + 1 = 31. So {5 1/6} = {31/6}. {1/4} × {31/6}: Multiply the numerators: 1 × 31 = 31. Multiply the denominators: 4 × 6 = 24. The product is {31/24}. As a mixed number: {1 7/24}.",
   "check": {
    "kind": "fm",
    "u": 1,
    "v": 4,
    "w": 5,
    "n": 1,
    "d": 6
   }
  },
  {
   "id": "P-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "Noor practiced the drums for {1 1/4} hours on Saturday. On Sunday, Noor practiced {1 1/5} times as long."
    }
   ],
   "ask": "Select all the equations that model how many hours Noor practiced on Sunday.",
   "choices": [
    {
     "t": "{4/4} × {6/5} = {24/20}",
     "why": "{1 1/4} is not {4/4}. Multiply the denominator times the whole number, then add the numerator: 4 × 1 + 1 = 5."
    },
    {
     "t": "{1 1/4} × {1 1/5} = {1 1/20}",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/4} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{1 1/4} × {1 1/5} = {1 1/2}"
    },
    {
     "t": "{5/4} × {6/5} = {30/20}"
    },
    {
     "t": "{1 1/4} × {1 1/5} = {2 9/20}",
     "why": "That equation's answer, {2 9/20}, is {1 1/4} + {1 1/5}: it adds. \"Times as long\" means multiply, not add."
    }
   ],
   "answer": [
    2,
    3
   ],
   "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Multiply the numerators: 5 × 6 = 30. Multiply the denominators: 4 × 5 = 20. The product is {30/20}. As a mixed number: {1 10/20} = {1 1/2}. So {5/4} × {6/5} = {30/20} and {1 1/4} × {1 1/5} = {1 1/2} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     4
    ],
    "b": [
     1,
     1,
     5
    ]
   }
  },
  {
   "id": "P-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular play area measures {5 2/3} yards long and {4 1/4} yards wide."
    }
   ],
   "ask": "What is the area of the play area in square yards?",
   "choices": [
    {
     "t": "{9 11/12}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{20 1/6}",
     "why": "You multiplied the whole numbers (5 × 4) and the fractions ({2/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{19 5/6}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{24 1/12}"
    }
   ],
   "answer": 3,
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = length × width = {5 2/3} × {4 1/4}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}. Multiply the numerators: 17 × 17 = 289. Multiply the denominators: 3 × 4 = 12. The product is {289/12}. As a mixed number: {24 1/12}. The area is {24 1/12} square yards.",
   "check": {
    "kind": "mm",
    "a": [
     5,
     2,
     3
    ],
    "b": [
     4,
     1,
     4
    ]
   }
  },
  {
   "id": "P-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 2/3} × {3/4} = □"
    }
   ],
   "ask": "",
   "key": "3 1/2",
   "traps": [
    {
     "v": "4 6/12",
     "why": "You multiplied only the fraction part of {4 2/3} and kept the 4. Change {4 2/3} to an improper fraction first."
    },
    {
     "v": "3",
     "why": "You multiplied only the whole number part of {4 2/3}. Change all of {4 2/3} to an improper fraction."
    },
    {
     "v": "5 5/12",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {4 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 2 = 14. So {4 2/3} = {14/3}. Multiply the numerators: 14 × 3 = 42. Multiply the denominators: 3 × 4 = 12. The product is {42/12}. As a mixed number: {3 6/12} = {3 1/2}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 4,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "P-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "3 × {4 5/6} = □"
    }
   ],
   "ask": "",
   "key": "14 1/2",
   "traps": [
    {
     "v": "12 5/6",
     "why": "You multiplied the whole number 4 by 3, but not the fraction {5/6}. Multiply all of {4 5/6}."
    },
    {
     "v": "7 5/6",
     "why": "You added 3. Multiply by 3 instead."
    },
    {
     "v": "4 5/6",
     "why": "Your answer is {4 5/6}, the number you started with. Multiply only the numerator by 3, not the denominator."
    }
   ],
   "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Write 3 as {3/1}. Change {4 5/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 4 = 24. Then add the numerator: 24 + 5 = 29. So {4 5/6} = {29/6}. Multiply the numerators: 3 × 29 = 87. Multiply the denominators: 1 × 6 = 6. The product is {87/6}. As a mixed number: {14 3/6} = {14 1/2}.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 4,
    "n": 5,
    "d": 6
   }
  },
  {
   "id": "P-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 2/5} × {2 3/4} = □"
    }
   ],
   "ask": "",
   "key": "12 1/10",
   "traps": [
    {
     "v": "8 3/10",
     "why": "You multiplied the whole numbers (4 × 2) and the fractions ({2/5} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "7 3/20",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 22 × 11 = 242. Multiply the denominators: 5 × 4 = 20. The product is {242/20}. As a mixed number: {12 2/20} = {12 1/10}.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     2,
     5
    ],
    "b": [
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "P-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a garden bed."
    },
    {
     "rect": {
      "w": "{4/5} yd",
      "h": "{3 1/4} yd",
      "wv": 0.8,
      "hv": 3.25
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the garden bed.",
   "eqf": [
    "4/5",
    "3 1/4"
   ],
   "eqp": null,
   "key": "{4/5} × {13/4}",
   "traps": [],
   "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
   "explain": "Area = length × width. The two side lengths are {4/5} and {3 1/4}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. So you multiply {4/5} × {13/4}.",
   "check": {
    "kind": "fm",
    "u": 4,
    "v": 5,
    "w": 3,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "P-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a garden bed."
    },
    {
     "rect": {
      "w": "{4/5} yd",
      "h": "{3 1/4} yd",
      "wv": 0.8,
      "hv": 3.25
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the garden bed in square yards?",
   "key": "2 3/5",
   "unit": "square yards",
   "traps": [
    {
     "v": "2 2/5",
     "why": "You multiplied {4/5} by 3 only. Use all of {3 1/4}: change it to an improper fraction."
    },
    {
     "v": "4 1/20",
     "why": "You added {4/5} and {3 1/4}. For the area, multiply."
    }
   ],
   "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {4/5} × {3 1/4}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. Multiply the numerators: 4 × 13 = 52. Multiply the denominators: 5 × 4 = 20. The product is {52/20}. As a mixed number: {2 12/20} = {2 3/5} square yards.",
   "check": {
    "kind": "fm",
    "u": 4,
    "v": 5,
    "w": 3,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "P-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Ines uses {1 4/5} cups of milk in each batch of muffins. Ines makes 2 batches."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many cups of milk Ines uses.",
   "eqf": [
    "1 4/5",
    "2"
   ],
   "eqp": null,
   "key": "{9/5} × {2/1}",
   "traps": [],
   "hint": "The same amount 2 times: multiply {1 4/5} by 2.",
   "explain": "The same amount, 2 times: multiply. The two numbers are {1 4/5} and 2. Change {1 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 4 = 9. So {1 4/5} = {9/5}. Write 2 as {2/1}. So you multiply {9/5} × {2/1}.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 4,
    "d": 5
   }
  },
  {
   "id": "P-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Ines uses {1 4/5} cups of milk in each batch of muffins. Ines makes 2 batches."
    }
   ],
   "ask": "Part B: How many cups of milk does Ines use?",
   "key": "3 3/5",
   "unit": "cups",
   "traps": [
    {
     "v": "2 4/5",
     "why": "You multiplied the 1 by 2, but not the {4/5}. Multiply all of {1 4/5}."
    },
    {
     "v": "3 4/5",
     "why": "You added 2. The same amount 2 times means multiply."
    }
   ],
   "hint": "The same amount 2 times: multiply {1 4/5} by 2.",
   "explain": "Multiply {1 4/5} by 2. Write 2 as {2/1}. Change {1 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 4 = 9. So {1 4/5} = {9/5}. Multiply the numerators: 9 × 2 = 18. Multiply the denominators: 5 × 1 = 5. The product is {18/5}. As a mixed number: {3 3/5} cups.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 4,
    "d": 5
   }
  },
  {
   "id": "P-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "It takes Lila {2 3/5} hours to ride a bike to the beach. It takes {2 1/4} times as long to walk."
    }
   ],
   "ask": "How many hours does it take Lila to walk to the beach?",
   "key": "5 17/20",
   "unit": "hours",
   "traps": [
    {
     "v": "4 3/20",
     "why": "You multiplied the whole numbers (2 × 2) and the fractions ({3/5} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "4 17/20",
     "why": "You added. \"{2 1/4} times as much\" means multiply."
    }
   ],
   "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
   "explain": "Multiply: {2 3/5} × {2 1/4}. Change {2 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 3 = 13. So {2 3/5} = {13/5}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 13 × 9 = 117. Multiply the denominators: 5 × 4 = 20. The product is {117/20}. As a mixed number: {5 17/20} hours.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     3,
     5
    ],
    "b": [
     2,
     1,
     4
    ]
   }
  },
  {
   "id": "P-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A bottle holds {4 1/6} liters of juice. Nell pours {2/3} of the juice into cups."
    }
   ],
   "ask": "How many liters of juice does Nell pour into cups?",
   "key": "2 7/9",
   "unit": "liters",
   "traps": [
    {
     "v": "4 2/18",
     "why": "You found {2/3} of the fraction part only, and kept the 4. Change {4 1/6} to an improper fraction first."
    },
    {
     "v": "2 2/3",
     "why": "You found {2/3} of the whole number 4 only. Use all of {4 1/6}."
    },
    {
     "v": "1 7/18",
     "why": "You found the part that is left. The question asks about {2/3} of {4 1/6}."
    }
   ],
   "hint": "Find {2/3} of {4 1/6}: multiply. Change the mixed number to an improper fraction first.",
   "explain": "Find {2/3} of {4 1/6}. Change {4 1/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 4 = 24. Then add the numerator: 24 + 1 = 25. So {4 1/6} = {25/6}. {2/3} × {25/6}: Multiply the numerators: 2 × 25 = 50. Multiply the denominators: 3 × 6 = 18. The product is {50/18}. As a mixed number: {2 14/18} = {2 7/9} liters.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 4,
    "n": 1,
    "d": 6
   }
  },
  {
   "id": "P-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a window."
    },
    {
     "rect": {
      "w": "{1 3/4} ft",
      "h": "{2 3/4} ft",
      "wv": 1.75,
      "hv": 2.75
     }
    }
   ],
   "ask": "What is the area of the window in square feet?",
   "key": "4 13/16",
   "unit": "square feet",
   "traps": [
    {
     "v": "2 9/16",
     "why": "You multiplied the whole numbers (1 × 2) and the fractions ({3/4} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "9",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "4 1/2",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {1 3/4} × {2 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 7 × 11 = 77. Multiply the denominators: 4 × 4 = 16. The product is {77/16}. As a mixed number: {4 13/16} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     3,
     4
    ],
    "b": [
     2,
     3,
     4
    ]
   }
  },
  {
   "id": "P-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Tara ran {2 1/4} laps around the track. Ula ran {3 1/2} times as many laps."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "2 1/4",
    "3 1/2"
   ],
   "eqp": null,
   "key": "{9/4} × {7/2}",
   "traps": [],
   "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
   "explain": "\"Times as many\" means multiply. The two numbers are {2 1/4} and {3 1/2}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. So you multiply {9/4} × {7/2}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     4
    ],
    "b": [
     3,
     1,
     2
    ]
   }
  },
  {
   "id": "P-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Tara ran {2 1/4} laps around the track. Ula ran {3 1/2} times as many laps."
    }
   ],
   "ask": "Part B: How many laps did Ula run?",
   "key": "7 7/8",
   "unit": "laps",
   "traps": [
    {
     "v": "6 1/8",
     "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/4} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "5 3/4",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
   "explain": "{2 1/4} × {3 1/2}: Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 9 × 7 = 63. Multiply the denominators: 4 × 2 = 8. The product is {63/8}. As a mixed number: {7 7/8} laps.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     4
    ],
    "b": [
     3,
     1,
     2
    ]
   }
  }
 ],
 "P2": [
  {
   "id": "P2-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{3/4}",
      "h": "{1/3}",
      "wv": 0.75,
      "hv": 0.3333333333333333
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{3/7}",
     "why": "You added the denominators. Multiply the denominators too."
    },
    {
     "t": "{4/7}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{9/4}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{3/12}"
    }
   ],
   "answer": 3,
   "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
   "explain": "Area = length × width = {3/4} × {1/3}. Multiply the numerators: 3 × 1 = 3. Multiply the denominators: 4 × 3 = 12. The product is {3/12}. In simplest form: {3/12} = {1/4}. So the area is {3/12} square unit.",
   "check": {
    "kind": "ff",
    "a": 3,
    "b": 4,
    "c": 1,
    "d": 3
   }
  },
  {
   "id": "P2-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "A bike trail is {3 1/5} miles long. Ivy has ridden {2/3} of the trail."
    }
   ],
   "ask": "How many miles has Ivy ridden?",
   "choices": [
    {
     "t": "2",
     "why": "You found {2/3} of the whole number 3 only. Use all of {3 1/5}: change it to an improper fraction."
    },
    {
     "t": "{2 2/15}"
    },
    {
     "t": "{3 2/15}",
     "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 1/5} to an improper fraction first. Then multiply."
    },
    {
     "t": "{3 13/15}",
     "why": "You added. To find {2/3} of {3 1/5}, multiply."
    }
   ],
   "answer": 1,
   "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Find {2/3} of {3 1/5}. Change {3 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 1 = 16. So {3 1/5} = {16/5}. {2/3} × {16/5}: Multiply the numerators: 2 × 16 = 32. Multiply the denominators: 3 × 5 = 15. The product is {32/15}. As a mixed number: {2 2/15}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 3,
    "n": 1,
    "d": 5
   }
  },
  {
   "id": "P2-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "Kira spent {1 1/3} hours building a sandcastle. Kira's cousin spent {3 1/2} times as long building a bigger one."
    }
   ],
   "ask": "Select all the equations that model how many hours Kira's cousin spent.",
   "choices": [
    {
     "t": "{1 1/3} × {3 1/2} = {4 5/6}",
     "why": "That equation's answer, {4 5/6}, is {1 1/3} + {3 1/2}: it adds. \"Times as long\" means multiply, not add."
    },
    {
     "t": "{1 1/3} × {3 1/2} = {4 2/3}"
    },
    {
     "t": "{4/3} × {7/2} = {28/6}"
    },
    {
     "t": "{1 1/3} × {3 1/2} = {3 1/6}",
     "why": "You multiplied the whole numbers (1 × 3) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{3/3} × {7/2} = {21/6}",
     "why": "{1 1/3} is not {3/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 1 = 4."
    }
   ],
   "answer": [
    1,
    2
   ],
   "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 4 × 7 = 28. Multiply the denominators: 3 × 2 = 6. The product is {28/6}. As a mixed number: {4 4/6} = {4 2/3}. So {4/3} × {7/2} = {28/6} and {1 1/3} × {3 1/2} = {4 2/3} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     3
    ],
    "b": [
     3,
     1,
     2
    ]
   }
  },
  {
   "id": "P2-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular rug measures {4 1/4} feet long and {3 3/5} feet wide."
    }
   ],
   "ask": "What is the area of the rug in square feet?",
   "choices": [
    {
     "t": "{15 7/10}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{7 17/20}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{15 3/10}"
    },
    {
     "t": "{12 3/20}",
     "why": "You multiplied the whole numbers (4 × 3) and the fractions ({1/4} × {3/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": 2,
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = length × width = {4 1/4} × {3 3/5}. Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}. Change {3 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 3 = 18. So {3 3/5} = {18/5}. Multiply the numerators: 17 × 18 = 306. Multiply the denominators: 4 × 5 = 20. The product is {306/20}. As a mixed number: {15 6/20} = {15 3/10}. The area is {15 3/10} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     1,
     4
    ],
    "b": [
     3,
     3,
     5
    ]
   }
  },
  {
   "id": "P2-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2/5} × {5 1/4} = □"
    }
   ],
   "ask": "",
   "key": "2 1/10",
   "traps": [
    {
     "v": "5 2/20",
     "why": "You multiplied only the fraction part of {5 1/4} and kept the 5. Change {5 1/4} to an improper fraction first."
    },
    {
     "v": "2",
     "why": "You multiplied only the whole number part of {5 1/4}. Change all of {5 1/4} to an improper fraction."
    },
    {
     "v": "5 13/20",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {5 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 5 = 20. Then add the numerator: 20 + 1 = 21. So {5 1/4} = {21/4}. Multiply the numerators: 2 × 21 = 42. Multiply the denominators: 5 × 4 = 20. The product is {42/20}. As a mixed number: {2 2/20} = {2 1/10}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 5,
    "w": 5,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "P2-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 2/5} × 4 = □"
    }
   ],
   "ask": "",
   "key": "17 3/5",
   "traps": [
    {
     "v": "16 2/5",
     "why": "You multiplied the whole number 4 by 4, but not the fraction {2/5}. Multiply all of {4 2/5}."
    },
    {
     "v": "8 2/5",
     "why": "You added 4. Multiply by 4 instead."
    },
    {
     "v": "4 2/5",
     "why": "Your answer is {4 2/5}, the number you started with. Multiply only the numerator by 4, not the denominator."
    }
   ],
   "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Write 4 as {4/1}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. Multiply the numerators: 22 × 4 = 88. Multiply the denominators: 5 × 1 = 5. The product is {88/5}. As a mixed number: {17 3/5}.",
   "check": {
    "kind": "wm",
    "k": 4,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "P2-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 1/5} × {2 2/5} = □"
    }
   ],
   "ask": "",
   "key": "10 2/25",
   "traps": [
    {
     "v": "8 2/25",
     "why": "You multiplied the whole numbers (4 × 2) and the fractions ({1/5} × {2/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "6 3/5",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Change {4 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 1 = 21. So {4 1/5} = {21/5}. Change {2 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 2 = 12. So {2 2/5} = {12/5}. Multiply the numerators: 21 × 12 = 252. Multiply the denominators: 5 × 5 = 25. The product is {252/25}. As a mixed number: {10 2/25}.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     1,
     5
    ],
    "b": [
     2,
     2,
     5
    ]
   }
  },
  {
   "id": "P2-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a cutting board."
    },
    {
     "rect": {
      "w": "{3/4} ft",
      "h": "{3 2/5} ft",
      "wv": 0.75,
      "hv": 3.4
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the cutting board.",
   "eqf": [
    "3/4",
    "3 2/5"
   ],
   "eqp": null,
   "key": "{3/4} × {17/5}",
   "traps": [],
   "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
   "explain": "Area = length × width. The two side lengths are {3/4} and {3 2/5}. Change {3 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 2 = 17. So {3 2/5} = {17/5}. So you multiply {3/4} × {17/5}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 3,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "P2-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a cutting board."
    },
    {
     "rect": {
      "w": "{3/4} ft",
      "h": "{3 2/5} ft",
      "wv": 0.75,
      "hv": 3.4
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the cutting board in square feet?",
   "key": "2 11/20",
   "unit": "square feet",
   "traps": [
    {
     "v": "2 1/4",
     "why": "You multiplied {3/4} by 3 only. Use all of {3 2/5}: change it to an improper fraction."
    },
    {
     "v": "4 3/20",
     "why": "You added {3/4} and {3 2/5}. For the area, multiply."
    }
   ],
   "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {3/4} × {3 2/5}. Change {3 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 2 = 17. So {3 2/5} = {17/5}. Multiply the numerators: 3 × 17 = 51. Multiply the denominators: 4 × 5 = 20. The product is {51/20}. As a mixed number: {2 11/20} square feet.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 3,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "P2-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Each bag of rice at a store weighs {1 3/5} pounds. The store has 2 bags."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many pounds of rice the store has.",
   "eqf": [
    "1 3/5",
    "2"
   ],
   "eqp": null,
   "key": "{8/5} × {2/1}",
   "traps": [],
   "hint": "The same amount 2 times: multiply {1 3/5} by 2.",
   "explain": "The same amount, 2 times: multiply. The two numbers are {1 3/5} and 2. Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Write 2 as {2/1}. So you multiply {8/5} × {2/1}.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 3,
    "d": 5
   }
  },
  {
   "id": "P2-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Each bag of rice at a store weighs {1 3/5} pounds. The store has 2 bags."
    }
   ],
   "ask": "Part B: How many pounds of rice does the store have?",
   "key": "3 1/5",
   "unit": "pounds",
   "traps": [
    {
     "v": "2 3/5",
     "why": "You multiplied the 1 by 2, but not the {3/5}. Multiply all of {1 3/5}."
    },
    {
     "v": "3 3/5",
     "why": "You added 2. The same amount 2 times means multiply."
    }
   ],
   "hint": "The same amount 2 times: multiply {1 3/5} by 2.",
   "explain": "Multiply {1 3/5} by 2. Write 2 as {2/1}. Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Multiply the numerators: 8 × 2 = 16. Multiply the denominators: 5 × 1 = 5. The product is {16/5}. As a mixed number: {3 1/5} pounds.",
   "check": {
    "kind": "wm",
    "k": 2,
    "w": 1,
    "n": 3,
    "d": 5
   }
  },
  {
   "id": "P2-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A kitten weighs {2 3/5} pounds. A dog weighs {4 1/2} times as much."
    }
   ],
   "ask": "How many pounds does the dog weigh?",
   "key": "11 7/10",
   "unit": "pounds",
   "traps": [
    {
     "v": "8 3/10",
     "why": "You multiplied the whole numbers (2 × 4) and the fractions ({3/5} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "7 1/10",
     "why": "You added. \"{4 1/2} times as much\" means multiply."
    }
   ],
   "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
   "explain": "Multiply: {2 3/5} × {4 1/2}. Change {2 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 3 = 13. So {2 3/5} = {13/5}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Multiply the numerators: 13 × 9 = 117. Multiply the denominators: 5 × 2 = 10. The product is {117/10}. As a mixed number: {11 7/10} pounds.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     3,
     5
    ],
    "b": [
     4,
     1,
     2
    ]
   }
  },
  {
   "id": "P2-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Pearl spent {5 2/3} hours painting last week. This week, Pearl spent {3/4} of that time painting."
    }
   ],
   "ask": "How many hours did Pearl spend painting this week?",
   "key": "4 1/4",
   "unit": "hours",
   "traps": [
    {
     "v": "5 6/12",
     "why": "You found {3/4} of the fraction part only, and kept the 5. Change {5 2/3} to an improper fraction first."
    },
    {
     "v": "3 3/4",
     "why": "You found {3/4} of the whole number 5 only. Use all of {5 2/3}."
    },
    {
     "v": "1 5/12",
     "why": "You found the part that is left. The question asks about {3/4} of {5 2/3}."
    }
   ],
   "hint": "Find {3/4} of {5 2/3}: multiply. Change the mixed number to an improper fraction first.",
   "explain": "Find {3/4} of {5 2/3}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. {3/4} × {17/3}: Multiply the numerators: 3 × 17 = 51. Multiply the denominators: 4 × 3 = 12. The product is {51/12}. As a mixed number: {4 3/12} = {4 1/4} hours.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 5,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "P2-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a chalkboard."
    },
    {
     "rect": {
      "w": "{3 1/2} ft",
      "h": "{2 1/5} ft",
      "wv": 3.5,
      "hv": 2.2
     }
    }
   ],
   "ask": "What is the area of the chalkboard in square feet?",
   "key": "7 7/10",
   "unit": "square feet",
   "traps": [
    {
     "v": "6 1/10",
     "why": "You multiplied the whole numbers (3 × 2) and the fractions ({1/2} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "11 2/5",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "5 7/10",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
   "explain": "Area = {3 1/2} × {2 1/5}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Change {2 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 1 = 11. So {2 1/5} = {11/5}. Multiply the numerators: 7 × 11 = 77. Multiply the denominators: 2 × 5 = 10. The product is {77/10}. As a mixed number: {7 7/10} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     1,
     2
    ],
    "b": [
     2,
     1,
     5
    ]
   }
  },
  {
   "id": "P2-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Vito's class picked {2 1/3} baskets of strawberries. Willa's class picked {2 1/4} times as many baskets."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "2 1/3",
    "2 1/4"
   ],
   "eqp": null,
   "key": "{7/3} × {9/4}",
   "traps": [],
   "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
   "explain": "\"Times as many\" means multiply. The two numbers are {2 1/3} and {2 1/4}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. So you multiply {7/3} × {9/4}.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     3
    ],
    "b": [
     2,
     1,
     4
    ]
   }
  },
  {
   "id": "P2-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Vito's class picked {2 1/3} baskets of strawberries. Willa's class picked {2 1/4} times as many baskets."
    }
   ],
   "ask": "Part B: How many baskets of strawberries did Willa's class pick?",
   "key": "5 1/4",
   "unit": "baskets",
   "traps": [
    {
     "v": "4 1/12",
     "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "4 7/12",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
   "explain": "{2 1/3} × {2 1/4}: Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 7 × 9 = 63. Multiply the denominators: 3 × 4 = 12. The product is {63/12}. As a mixed number: {5 3/12} = {5 1/4} baskets.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     1,
     3
    ],
    "b": [
     2,
     1,
     4
    ]
   }
  }
 ],
 "R": [
  {
   "id": "R-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{3/4}",
      "h": "{3/4}",
      "wv": 0.75,
      "hv": 0.75
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{12/12}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{9/8}",
     "why": "You added the denominators. Multiply the denominators too."
    },
    {
     "t": "{9/16}"
    },
    {
     "t": "{6/8}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    }
   ],
   "answer": 2,
   "explain": "Area = length × width = {3/4} × {3/4}. Multiply the numerators: 3 × 3 = 9. Multiply the denominators: 4 × 4 = 16. The product is {9/16}. So the area is {9/16} square unit.",
   "check": {
    "kind": "ff",
    "a": 3,
    "b": 4,
    "c": 3,
    "d": 4
   }
  },
  {
   "id": "R-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Vik has {5 5/7} cups of flour. Vik uses {1/2} of the flour to make pancakes."
    }
   ],
   "ask": "How many cups of flour does Vik use?",
   "choices": [
    {
     "t": "{2 1/2}",
     "why": "You found {1/2} of the whole number 5 only. Use all of {5 5/7}: change it to an improper fraction."
    },
    {
     "t": "{2 6/7}"
    },
    {
     "t": "{6 3/14}",
     "why": "You added. To find {1/2} of {5 5/7}, multiply."
    },
    {
     "t": "{5 5/14}",
     "why": "You found {1/2} of the fraction part only, and kept the 5. Change {5 5/7} to an improper fraction first. Then multiply."
    }
   ],
   "answer": 1,
   "explain": "Find {1/2} of {5 5/7}. Change {5 5/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 5 = 35. Then add the numerator: 35 + 5 = 40. So {5 5/7} = {40/7}. {1/2} × {40/7}: Multiply the numerators: 1 × 40 = 40. Multiply the denominators: 2 × 7 = 14. The product is {40/14}. As a mixed number: {2 12/14} = {2 6/7}.",
   "check": {
    "kind": "fm",
    "u": 1,
    "v": 2,
    "w": 5,
    "n": 5,
    "d": 7
   }
  },
  {
   "id": "R-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "Leo's puppy weighed {1 3/5} pounds in May. In July, the puppy weighed {1 2/3} times as much."
    }
   ],
   "ask": "Select all the equations that model how many pounds the puppy weighed in July.",
   "choices": [
    {
     "t": "{1 3/5} × {1 2/3} = {3 4/15}",
     "why": "That equation's answer, {3 4/15}, is {1 3/5} + {1 2/3}: it adds. \"Times as much\" means multiply, not add."
    },
    {
     "t": "{1 3/5} × {1 2/3} = {1 2/5}",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({3/5} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{8/5} × {5/3} = {40/15}"
    },
    {
     "t": "{5/5} × {5/3} = {25/15}",
     "why": "{1 3/5} is not {5/5}. Multiply the denominator times the whole number, then add the numerator: 5 × 1 + 3 = 8."
    },
    {
     "t": "{1 3/5} × {1 2/3} = {2 2/3}"
    }
   ],
   "answer": [
    2,
    4
   ],
   "explain": "Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 8 × 5 = 40. Multiply the denominators: 5 × 3 = 15. The product is {40/15}. As a mixed number: {2 10/15} = {2 2/3}. So {8/5} × {5/3} = {40/15} and {1 3/5} × {1 2/3} = {2 2/3} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     3,
     5
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "R-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular swimming pool measures {5 1/5} meters long and {3 3/4} meters wide."
    }
   ],
   "ask": "What is the area of the swimming pool in square meters?",
   "choices": [
    {
     "t": "{19 1/2}"
    },
    {
     "t": "{17 9/10}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{8 19/20}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{15 3/20}",
     "why": "You multiplied the whole numbers (5 × 3) and the fractions ({1/5} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": 0,
   "explain": "Area = length × width = {5 1/5} × {3 3/4}. Change {5 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 5 = 25. Then add the numerator: 25 + 1 = 26. So {5 1/5} = {26/5}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Multiply the numerators: 26 × 15 = 390. Multiply the denominators: 5 × 4 = 20. The product is {390/20}. As a mixed number: {19 10/20} = {19 1/2}. The area is {19 1/2} square meters.",
   "check": {
    "kind": "mm",
    "a": [
     5,
     1,
     5
    ],
    "b": [
     3,
     3,
     4
    ]
   }
  },
  {
   "id": "R-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{7 1/4} × {2/3} = □"
    }
   ],
   "ask": "",
   "key": "4 5/6",
   "traps": [
    {
     "v": "7 2/12",
     "why": "You multiplied only the fraction part of {7 1/4} and kept the 7. Change {7 1/4} to an improper fraction first."
    },
    {
     "v": "4 2/3",
     "why": "You multiplied only the whole number part of {7 1/4}. Change all of {7 1/4} to an improper fraction."
    },
    {
     "v": "7 11/12",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "explain": "Change {7 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 7 = 28. Then add the numerator: 28 + 1 = 29. So {7 1/4} = {29/4}. Multiply the numerators: 29 × 2 = 58. Multiply the denominators: 4 × 3 = 12. The product is {58/12}. As a mixed number: {4 10/12} = {4 5/6}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 7,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "R-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "5 × {3 2/7} = □"
    }
   ],
   "ask": "",
   "key": "16 3/7",
   "traps": [
    {
     "v": "15 2/7",
     "why": "You multiplied the whole number 3 by 5, but not the fraction {2/7}. Multiply all of {3 2/7}."
    },
    {
     "v": "8 2/7",
     "why": "You added 5. Multiply by 5 instead."
    },
    {
     "v": "3 2/7",
     "why": "Your answer is {3 2/7}, the number you started with. Multiply only the numerator by 5, not the denominator."
    }
   ],
   "explain": "Write 5 as {5/1}. Change {3 2/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 3 = 21. Then add the numerator: 21 + 2 = 23. So {3 2/7} = {23/7}. Multiply the numerators: 5 × 23 = 115. Multiply the denominators: 1 × 7 = 7. The product is {115/7}. As a mixed number: {16 3/7}.",
   "check": {
    "kind": "wm",
    "k": 5,
    "w": 3,
    "n": 2,
    "d": 7
   }
  },
  {
   "id": "R-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{6 1/3} × {2 5/6} = □"
    }
   ],
   "ask": "",
   "key": "17 17/18",
   "traps": [
    {
     "v": "12 5/18",
     "why": "You multiplied the whole numbers (6 × 2) and the fractions ({1/3} × {5/6}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "9 1/6",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "explain": "Change {6 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 6 = 18. Then add the numerator: 18 + 1 = 19. So {6 1/3} = {19/3}. Change {2 5/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 2 = 12. Then add the numerator: 12 + 5 = 17. So {2 5/6} = {17/6}. Multiply the numerators: 19 × 17 = 323. Multiply the denominators: 3 × 6 = 18. The product is {323/18}. As a mixed number: {17 17/18}.",
   "check": {
    "kind": "mm",
    "a": [
     6,
     1,
     3
    ],
    "b": [
     2,
     5,
     6
    ]
   }
  },
  {
   "id": "R-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a window box."
    },
    {
     "rect": {
      "w": "{4/5} m",
      "h": "{4 1/4} m",
      "wv": 0.8,
      "hv": 4.25
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the window box.",
   "eqf": [
    "4/5",
    "4 1/4"
   ],
   "eqp": null,
   "key": "{4/5} × {17/4}",
   "traps": [],
   "explain": "Area = length × width. The two side lengths are {4/5} and {4 1/4}. Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}. So you multiply {4/5} × {17/4}.",
   "check": {
    "kind": "fm",
    "u": 4,
    "v": 5,
    "w": 4,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "R-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a window box."
    },
    {
     "rect": {
      "w": "{4/5} m",
      "h": "{4 1/4} m",
      "wv": 0.8,
      "hv": 4.25
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the window box in square meters?",
   "key": "3 2/5",
   "unit": "square meters",
   "traps": [
    {
     "v": "3 1/5",
     "why": "You multiplied {4/5} by 4 only. Use all of {4 1/4}: change it to an improper fraction."
    },
    {
     "v": "5 1/20",
     "why": "You added {4/5} and {4 1/4}. For the area, multiply."
    }
   ],
   "explain": "Area = {4/5} × {4 1/4}. Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}. Multiply the numerators: 4 × 17 = 68. Multiply the denominators: 5 × 4 = 20. The product is {68/20}. As a mixed number: {3 8/20} = {3 2/5} square meters.",
   "check": {
    "kind": "fm",
    "u": 4,
    "v": 5,
    "w": 4,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "R-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Ivy buys 4 ribbons. Each ribbon is {1 1/5} yards long."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many yards of ribbon Ivy buys.",
   "eqf": [
    "1 1/5",
    "4"
   ],
   "eqp": null,
   "key": "{6/5} × {4/1}",
   "traps": [],
   "explain": "The same amount, 4 times: multiply. The two numbers are {1 1/5} and 4. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Write 4 as {4/1}. So you multiply {6/5} × {4/1}.",
   "check": {
    "kind": "wm",
    "k": 4,
    "w": 1,
    "n": 1,
    "d": 5
   }
  },
  {
   "id": "R-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Ivy buys 4 ribbons. Each ribbon is {1 1/5} yards long."
    }
   ],
   "ask": "Part B: How many yards of ribbon does Ivy buy?",
   "key": "4 4/5",
   "unit": "yards",
   "traps": [
    {
     "v": "4 1/5",
     "why": "You multiplied the 1 by 4, but not the {1/5}. Multiply all of {1 1/5}."
    },
    {
     "v": "5 1/5",
     "why": "You added 4. The same amount 4 times means multiply."
    }
   ],
   "explain": "Multiply {1 1/5} by 4. Write 4 as {4/1}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Multiply the numerators: 6 × 4 = 24. Multiply the denominators: 5 × 1 = 5. The product is {24/5}. As a mixed number: {4 4/5} yards.",
   "check": {
    "kind": "wm",
    "k": 4,
    "w": 1,
    "n": 1,
    "d": 5
   }
  },
  {
   "id": "R-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Kira hiked {2 4/5} miles on Saturday. On Sunday, Kira hiked {5 1/2} times as far."
    }
   ],
   "ask": "How many miles did Kira hike on Sunday?",
   "key": "15 2/5",
   "unit": "miles",
   "traps": [
    {
     "v": "10 2/5",
     "why": "You multiplied the whole numbers (2 × 5) and the fractions ({4/5} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "8 3/10",
     "why": "You added. \"{5 1/2} times as much\" means multiply."
    }
   ],
   "explain": "Multiply: {2 4/5} × {5 1/2}. Change {2 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 4 = 14. So {2 4/5} = {14/5}. Change {5 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 5 = 10. Then add the numerator: 10 + 1 = 11. So {5 1/2} = {11/2}. Multiply the numerators: 14 × 11 = 154. Multiply the denominators: 5 × 2 = 10. The product is {154/10}. As a mixed number: {15 4/10} = {15 2/5} miles.",
   "check": {
    "kind": "mm",
    "a": [
     2,
     4,
     5
    ],
    "b": [
     5,
     1,
     2
    ]
   }
  },
  {
   "id": "R-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Nico made {5 1/2} quarts of lemonade. Nico served {6/7} of the lemonade at a picnic."
    }
   ],
   "ask": "How many quarts of lemonade did Nico serve?",
   "key": "4 5/7",
   "unit": "quarts",
   "traps": [
    {
     "v": "5 6/14",
     "why": "You found {6/7} of the fraction part only, and kept the 5. Change {5 1/2} to an improper fraction first."
    },
    {
     "v": "4 2/7",
     "why": "You found {6/7} of the whole number 5 only. Use all of {5 1/2}."
    },
    {
     "v": "11/14",
     "why": "You found the part that is left. The question asks about {6/7} of {5 1/2}."
    }
   ],
   "explain": "Find {6/7} of {5 1/2}. Change {5 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 5 = 10. Then add the numerator: 10 + 1 = 11. So {5 1/2} = {11/2}. {6/7} × {11/2}: Multiply the numerators: 6 × 11 = 66. Multiply the denominators: 7 × 2 = 14. The product is {66/14}. As a mixed number: {4 10/14} = {4 5/7} quarts.",
   "check": {
    "kind": "fm",
    "u": 6,
    "v": 7,
    "w": 5,
    "n": 1,
    "d": 2
   }
  },
  {
   "id": "R-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a garden bed."
    },
    {
     "rect": {
      "w": "{6 1/2} m",
      "h": "{2 2/3} m",
      "wv": 6.5,
      "hv": 2.6666666666666665
     }
    }
   ],
   "ask": "What is the area of the garden bed in square meters?",
   "key": "17 1/3",
   "unit": "square meters",
   "traps": [
    {
     "v": "12 1/3",
     "why": "You multiplied the whole numbers (6 × 2) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "18 1/3",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "9 1/6",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "explain": "Area = {6 1/2} × {2 2/3}. Change {6 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 6 = 12. Then add the numerator: 12 + 1 = 13. So {6 1/2} = {13/2}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Multiply the numerators: 13 × 8 = 104. Multiply the denominators: 2 × 3 = 6. The product is {104/6}. As a mixed number: {17 2/6} = {17 1/3} square meters.",
   "check": {
    "kind": "mm",
    "a": [
     6,
     1,
     2
    ],
    "b": [
     2,
     2,
     3
    ]
   }
  },
  {
   "id": "R-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Wren filled {3 1/5} buckets with sand. Yuki filled {1 2/3} times as many buckets."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "3 1/5",
    "1 2/3"
   ],
   "eqp": null,
   "key": "{16/5} × {5/3}",
   "traps": [],
   "explain": "\"Times as many\" means multiply. The two numbers are {3 1/5} and {1 2/3}. Change {3 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 1 = 16. So {3 1/5} = {16/5}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. So you multiply {16/5} × {5/3}.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     1,
     5
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "R-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Wren filled {3 1/5} buckets with sand. Yuki filled {1 2/3} times as many buckets."
    }
   ],
   "ask": "Part B: How many buckets did Yuki fill?",
   "key": "5 1/3",
   "unit": "buckets",
   "traps": [
    {
     "v": "3 2/15",
     "why": "You multiplied the whole numbers (3 × 1) and the fractions ({1/5} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "4 13/15",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "explain": "{3 1/5} × {1 2/3}: Change {3 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 1 = 16. So {3 1/5} = {16/5}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 16 × 5 = 80. Multiply the denominators: 5 × 3 = 15. The product is {80/15}. As a mixed number: {5 5/15} = {5 1/3} buckets.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     1,
     5
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  }
 ],
 "R2": [
  {
   "id": "R2-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{1/4}",
      "h": "{3/4}",
      "wv": 0.25,
      "hv": 0.75
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{3/8}",
     "why": "You added the denominators. Multiply the denominators too."
    },
    {
     "t": "{4/12}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{4/8}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{3/16}"
    }
   ],
   "answer": 3,
   "explain": "Area = length × width = {1/4} × {3/4}. Multiply the numerators: 1 × 3 = 3. Multiply the denominators: 4 × 4 = 16. The product is {3/16}. So the area is {3/16} square unit.",
   "check": {
    "kind": "ff",
    "a": 1,
    "b": 4,
    "c": 3,
    "d": 4
   }
  },
  {
   "id": "R2-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Ezra worked on a puzzle for {3 1/3} hours. Ezra spent {4/5} of the time on the border."
    }
   ],
   "ask": "How many hours did Ezra spend on the border?",
   "choices": [
    {
     "t": "{3 4/15}",
     "why": "You found {4/5} of the fraction part only, and kept the 3. Change {3 1/3} to an improper fraction first. Then multiply."
    },
    {
     "t": "{2 2/3}"
    },
    {
     "t": "{2 2/5}",
     "why": "You found {4/5} of the whole number 3 only. Use all of {3 1/3}: change it to an improper fraction."
    },
    {
     "t": "{4 2/15}",
     "why": "You added. To find {4/5} of {3 1/3}, multiply."
    }
   ],
   "answer": 1,
   "explain": "Find {4/5} of {3 1/3}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. {4/5} × {10/3}: Multiply the numerators: 4 × 10 = 40. Multiply the denominators: 5 × 3 = 15. The product is {40/15}. As a mixed number: {2 10/15} = {2 2/3}.",
   "check": {
    "kind": "fm",
    "u": 4,
    "v": 5,
    "w": 3,
    "n": 1,
    "d": 3
   }
  },
  {
   "id": "R2-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "A bean plant is {1 1/4} feet tall. A sunflower is {2 2/3} times as tall."
    }
   ],
   "ask": "Select all the equations that model how many feet tall the sunflower is.",
   "choices": [
    {
     "t": "{1 1/4} × {2 2/3} = {3 1/3}"
    },
    {
     "t": "{4/4} × {8/3} = {32/12}",
     "why": "{1 1/4} is not {4/4}. Multiply the denominator times the whole number, then add the numerator: 4 × 1 + 1 = 5."
    },
    {
     "t": "{1 1/4} × {2 2/3} = {3 11/12}",
     "why": "That equation's answer, {3 11/12}, is {1 1/4} + {2 2/3}: it adds. \"Times as tall\" means multiply, not add."
    },
    {
     "t": "{5/4} × {8/3} = {40/12}"
    },
    {
     "t": "{1 1/4} × {2 2/3} = {2 1/6}",
     "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/4} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": [
    0,
    3
   ],
   "explain": "Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Multiply the numerators: 5 × 8 = 40. Multiply the denominators: 4 × 3 = 12. The product is {40/12}. As a mixed number: {3 4/12} = {3 1/3}. So {5/4} × {8/3} = {40/12} and {1 1/4} × {2 2/3} = {3 1/3} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     4
    ],
    "b": [
     2,
     2,
     3
    ]
   }
  },
  {
   "id": "R2-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular stage measures {5 3/4} meters long and {5 2/3} meters wide."
    }
   ],
   "ask": "What is the area of the stage in square meters?",
   "choices": [
    {
     "t": "{32 7/12}"
    },
    {
     "t": "{22 5/6}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{11 5/12}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{25 1/2}",
     "why": "You multiplied the whole numbers (5 × 5) and the fractions ({3/4} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    }
   ],
   "answer": 0,
   "explain": "Area = length × width = {5 3/4} × {5 2/3}. Change {5 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 5 = 20. Then add the numerator: 20 + 3 = 23. So {5 3/4} = {23/4}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. Multiply the numerators: 23 × 17 = 391. Multiply the denominators: 4 × 3 = 12. The product is {391/12}. As a mixed number: {32 7/12}. The area is {32 7/12} square meters.",
   "check": {
    "kind": "mm",
    "a": [
     5,
     3,
     4
    ],
    "b": [
     5,
     2,
     3
    ]
   }
  },
  {
   "id": "R2-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{2/3} × {5 4/5} = □"
    }
   ],
   "ask": "",
   "key": "3 13/15",
   "traps": [
    {
     "v": "5 8/15",
     "why": "You multiplied only the fraction part of {5 4/5} and kept the 5. Change {5 4/5} to an improper fraction first."
    },
    {
     "v": "3 1/3",
     "why": "You multiplied only the whole number part of {5 4/5}. Change all of {5 4/5} to an improper fraction."
    },
    {
     "v": "6 7/15",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "explain": "Change {5 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 5 = 25. Then add the numerator: 25 + 4 = 29. So {5 4/5} = {29/5}. Multiply the numerators: 2 × 29 = 58. Multiply the denominators: 3 × 5 = 15. The product is {58/15}. As a mixed number: {3 13/15}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 3,
    "w": 5,
    "n": 4,
    "d": 5
   }
  },
  {
   "id": "R2-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{5 3/4} × 5 = □"
    }
   ],
   "ask": "",
   "key": "28 3/4",
   "traps": [
    {
     "v": "25 3/4",
     "why": "You multiplied the whole number 5 by 5, but not the fraction {3/4}. Multiply all of {5 3/4}."
    },
    {
     "v": "10 3/4",
     "why": "You added 5. Multiply by 5 instead."
    },
    {
     "v": "5 3/4",
     "why": "Your answer is {5 3/4}, the number you started with. Multiply only the numerator by 5, not the denominator."
    }
   ],
   "explain": "Write 5 as {5/1}. Change {5 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 5 = 20. Then add the numerator: 20 + 3 = 23. So {5 3/4} = {23/4}. Multiply the numerators: 23 × 5 = 115. Multiply the denominators: 4 × 1 = 4. The product is {115/4}. As a mixed number: {28 3/4}.",
   "check": {
    "kind": "wm",
    "k": 5,
    "w": 5,
    "n": 3,
    "d": 4
   }
  },
  {
   "id": "R2-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 3/4} × {4 1/4} = □"
    }
   ],
   "ask": "",
   "key": "20 3/16",
   "traps": [
    {
     "v": "16 3/16",
     "why": "You multiplied the whole numbers (4 × 4) and the fractions ({3/4} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "9",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "explain": "Change {4 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 3 = 19. So {4 3/4} = {19/4}. Change {4 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 1 = 17. So {4 1/4} = {17/4}. Multiply the numerators: 19 × 17 = 323. Multiply the denominators: 4 × 4 = 16. The product is {323/16}. As a mixed number: {20 3/16}.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     3,
     4
    ],
    "b": [
     4,
     1,
     4
    ]
   }
  },
  {
   "id": "R2-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a serving tray."
    },
    {
     "rect": {
      "w": "{3/8} ft",
      "h": "{4 2/5} ft",
      "wv": 0.375,
      "hv": 4.4
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the serving tray.",
   "eqf": [
    "3/8",
    "4 2/5"
   ],
   "eqp": null,
   "key": "{3/8} × {22/5}",
   "traps": [],
   "explain": "Area = length × width. The two side lengths are {3/8} and {4 2/5}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. So you multiply {3/8} × {22/5}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 8,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "R2-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a serving tray."
    },
    {
     "rect": {
      "w": "{3/8} ft",
      "h": "{4 2/5} ft",
      "wv": 0.375,
      "hv": 4.4
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the serving tray in square feet?",
   "key": "1 13/20",
   "unit": "square feet",
   "traps": [
    {
     "v": "1 1/2",
     "why": "You multiplied {3/8} by 4 only. Use all of {4 2/5}: change it to an improper fraction."
    },
    {
     "v": "4 31/40",
     "why": "You added {3/8} and {4 2/5}. For the area, multiply."
    }
   ],
   "explain": "Area = {3/8} × {4 2/5}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. Multiply the numerators: 3 × 22 = 66. Multiply the denominators: 8 × 5 = 40. The product is {66/40}. As a mixed number: {1 26/40} = {1 13/20} square feet.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 8,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "R2-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Vik pours {1 2/3} liters of water into each of 5 buckets."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many liters of water Vik pours in all.",
   "eqf": [
    "1 2/3",
    "5"
   ],
   "eqp": null,
   "key": "{5/3} × {5/1}",
   "traps": [],
   "explain": "The same amount, 5 times: multiply. The two numbers are {1 2/3} and 5. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Write 5 as {5/1}. So you multiply {5/3} × {5/1}.",
   "check": {
    "kind": "wm",
    "k": 5,
    "w": 1,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "R2-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Vik pours {1 2/3} liters of water into each of 5 buckets."
    }
   ],
   "ask": "Part B: How many liters of water does Vik pour in all?",
   "key": "8 1/3",
   "unit": "liters",
   "traps": [
    {
     "v": "5 2/3",
     "why": "You multiplied the 1 by 5, but not the {2/3}. Multiply all of {1 2/3}."
    },
    {
     "v": "6 2/3",
     "why": "You added 5. The same amount 5 times means multiply."
    }
   ],
   "explain": "Multiply {1 2/3} by 5. Write 5 as {5/1}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 5 × 5 = 25. Multiply the denominators: 3 × 1 = 3. The product is {25/3}. As a mixed number: {8 1/3} liters.",
   "check": {
    "kind": "wm",
    "k": 5,
    "w": 1,
    "n": 2,
    "d": 3
   }
  },
  {
   "id": "R2-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A small pot holds {4 2/3} quarts of soup. A big pot holds {2 1/5} times as much."
    }
   ],
   "ask": "How many quarts of soup does the big pot hold?",
   "key": "10 4/15",
   "unit": "quarts",
   "traps": [
    {
     "v": "8 2/15",
     "why": "You multiplied the whole numbers (4 × 2) and the fractions ({2/3} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "6 13/15",
     "why": "You added. \"{2 1/5} times as much\" means multiply."
    }
   ],
   "explain": "Multiply: {4 2/3} × {2 1/5}. Change {4 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 2 = 14. So {4 2/3} = {14/3}. Change {2 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 1 = 11. So {2 1/5} = {11/5}. Multiply the numerators: 14 × 11 = 154. Multiply the denominators: 3 × 5 = 15. The product is {154/15}. As a mixed number: {10 4/15} quarts.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     2,
     3
    ],
    "b": [
     2,
     1,
     5
    ]
   }
  },
  {
   "id": "R2-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A rope is {4 2/5} yards long. Omar cuts off {3/4} of the rope."
    }
   ],
   "ask": "How many yards of rope does Omar cut off?",
   "key": "3 3/10",
   "unit": "yards",
   "traps": [
    {
     "v": "4 6/20",
     "why": "You found {3/4} of the fraction part only, and kept the 4. Change {4 2/5} to an improper fraction first."
    },
    {
     "v": "3",
     "why": "You found {3/4} of the whole number 4 only. Use all of {4 2/5}."
    },
    {
     "v": "1 1/10",
     "why": "You found the part that is left. The question asks about {3/4} of {4 2/5}."
    }
   ],
   "explain": "Find {3/4} of {4 2/5}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. {3/4} × {22/5}: Multiply the numerators: 3 × 22 = 66. Multiply the denominators: 4 × 5 = 20. The product is {66/20}. As a mixed number: {3 6/20} = {3 3/10} yards.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "R2-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a banner."
    },
    {
     "rect": {
      "w": "{6 1/2} ft",
      "h": "{1 3/5} ft",
      "wv": 6.5,
      "hv": 1.6
     }
    }
   ],
   "ask": "What is the area of the banner in square feet?",
   "key": "10 2/5",
   "unit": "square feet",
   "traps": [
    {
     "v": "6 3/10",
     "why": "You multiplied the whole numbers (6 × 1) and the fractions ({1/2} × {3/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "16 1/5",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "8 1/10",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "explain": "Area = {6 1/2} × {1 3/5}. Change {6 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 6 = 12. Then add the numerator: 12 + 1 = 13. So {6 1/2} = {13/2}. Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Multiply the numerators: 13 × 8 = 104. Multiply the denominators: 2 × 5 = 10. The product is {104/10}. As a mixed number: {10 4/10} = {10 2/5} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     6,
     1,
     2
    ],
    "b": [
     1,
     3,
     5
    ]
   }
  },
  {
   "id": "R2-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Tess's team drank {3 2/3} jugs of water at practice. Uri's team drank {2 1/3} times as many jugs."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "3 2/3",
    "2 1/3"
   ],
   "eqp": null,
   "key": "{11/3} × {7/3}",
   "traps": [],
   "explain": "\"Times as many\" means multiply. The two numbers are {3 2/3} and {2 1/3}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. So you multiply {11/3} × {7/3}.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     2,
     3
    ],
    "b": [
     2,
     1,
     3
    ]
   }
  },
  {
   "id": "R2-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Tess's team drank {3 2/3} jugs of water at practice. Uri's team drank {2 1/3} times as many jugs."
    }
   ],
   "ask": "Part B: How many jugs of water did Uri's team drink?",
   "key": "8 5/9",
   "unit": "jugs",
   "traps": [
    {
     "v": "6 2/9",
     "why": "You multiplied the whole numbers (3 × 2) and the fractions ({2/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "6",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "explain": "{3 2/3} × {2 1/3}: Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 11 × 7 = 77. Multiply the denominators: 3 × 3 = 9. The product is {77/9}. As a mixed number: {8 5/9} jugs.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     2,
     3
    ],
    "b": [
     2,
     1,
     3
    ]
   }
  }
 ],
 "T": [
  {
   "id": "T-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{1/2}",
      "h": "{5/9}",
      "wv": 0.5,
      "hv": 0.5555555555555556
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{5/18}"
    },
    {
     "t": "{9/10}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{6/11}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{5/11}",
     "why": "You added the denominators. Multiply the denominators too."
    }
   ],
   "answer": 0,
   "explain": "Area = length × width = {1/2} × {5/9}. Multiply the numerators: 1 × 5 = 5. Multiply the denominators: 2 × 9 = 18. The product is {5/18}. So the area is {5/18} square unit.",
   "check": {
    "kind": "ff",
    "a": 1,
    "b": 2,
    "c": 5,
    "d": 9
   }
  },
  {
   "id": "T-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "A bike trail is {6 3/7} miles long. Hugo has ridden {1/6} of the trail."
    }
   ],
   "ask": "How many miles has Hugo ridden?",
   "choices": [
    {
     "t": "{6 1/14}",
     "why": "You found {1/6} of the fraction part only, and kept the 6. Change {6 3/7} to an improper fraction first. Then multiply."
    },
    {
     "t": "1",
     "why": "You found {1/6} of the whole number 6 only. Use all of {6 3/7}: change it to an improper fraction."
    },
    {
     "t": "{1 1/14}"
    },
    {
     "t": "{6 25/42}",
     "why": "You added. To find {1/6} of {6 3/7}, multiply."
    }
   ],
   "answer": 2,
   "explain": "Find {1/6} of {6 3/7}. Change {6 3/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 6 = 42. Then add the numerator: 42 + 3 = 45. So {6 3/7} = {45/7}. {1/6} × {45/7}: Multiply the numerators: 1 × 45 = 45. Multiply the denominators: 6 × 7 = 42. The product is {45/42}. As a mixed number: {1 3/42} = {1 1/14}.",
   "check": {
    "kind": "fm",
    "u": 1,
    "v": 6,
    "w": 6,
    "n": 3,
    "d": 7
   }
  },
  {
   "id": "T-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "Jada spent {1 7/8} hours building a sandcastle. Jada's cousin spent {1 1/2} times as long building a bigger one."
    }
   ],
   "ask": "Select all the equations that model how many hours Jada's cousin spent.",
   "choices": [
    {
     "t": "{8/8} × {3/2} = {24/16}",
     "why": "{1 7/8} is not {8/8}. Multiply the denominator times the whole number, then add the numerator: 8 × 1 + 7 = 15."
    },
    {
     "t": "{1 7/8} × {1 1/2} = {1 7/16}",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({7/8} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{1 7/8} × {1 1/2} = {3 3/8}",
     "why": "That equation's answer, {3 3/8}, is {1 7/8} + {1 1/2}: it adds. \"Times as long\" means multiply, not add."
    },
    {
     "t": "{1 7/8} × {1 1/2} = {2 13/16}"
    },
    {
     "t": "{15/8} × {3/2} = {45/16}"
    }
   ],
   "answer": [
    3,
    4
   ],
   "explain": "Change {1 7/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 1 = 8. Then add the numerator: 8 + 7 = 15. So {1 7/8} = {15/8}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 15 × 3 = 45. Multiply the denominators: 8 × 2 = 16. The product is {45/16}. As a mixed number: {2 13/16}. So {15/8} × {3/2} = {45/16} and {1 7/8} × {1 1/2} = {2 13/16} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     7,
     8
    ],
    "b": [
     1,
     1,
     2
    ]
   }
  },
  {
   "id": "T-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular rug measures {7 2/3} feet long and {3 4/5} feet wide."
    }
   ],
   "ask": "What is the area of the rug in square feet?",
   "choices": [
    {
     "t": "{11 7/15}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{21 8/15}",
     "why": "You multiplied the whole numbers (7 × 3) and the fractions ({2/3} × {4/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{22 14/15}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{29 2/15}"
    }
   ],
   "answer": 3,
   "explain": "Area = length × width = {7 2/3} × {3 4/5}. Change {7 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 7 = 21. Then add the numerator: 21 + 2 = 23. So {7 2/3} = {23/3}. Change {3 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 4 = 19. So {3 4/5} = {19/5}. Multiply the numerators: 23 × 19 = 437. Multiply the denominators: 3 × 5 = 15. The product is {437/15}. As a mixed number: {29 2/15}. The area is {29 2/15} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     7,
     2,
     3
    ],
    "b": [
     3,
     4,
     5
    ]
   }
  },
  {
   "id": "T-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{7 1/3} × {3/4} = □"
    }
   ],
   "ask": "",
   "key": "5 1/2",
   "traps": [
    {
     "v": "7 3/12",
     "why": "You multiplied only the fraction part of {7 1/3} and kept the 7. Change {7 1/3} to an improper fraction first."
    },
    {
     "v": "5 1/4",
     "why": "You multiplied only the whole number part of {7 1/3}. Change all of {7 1/3} to an improper fraction."
    },
    {
     "v": "8 1/12",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "explain": "Change {7 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 7 = 21. Then add the numerator: 21 + 1 = 22. So {7 1/3} = {22/3}. Multiply the numerators: 22 × 3 = 66. Multiply the denominators: 3 × 4 = 12. The product is {66/12}. As a mixed number: {5 6/12} = {5 1/2}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 4,
    "w": 7,
    "n": 1,
    "d": 3
   }
  },
  {
   "id": "T-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "8 × {5 1/3} = □"
    }
   ],
   "ask": "",
   "key": "42 2/3",
   "traps": [
    {
     "v": "40 1/3",
     "why": "You multiplied the whole number 5 by 8, but not the fraction {1/3}. Multiply all of {5 1/3}."
    },
    {
     "v": "13 1/3",
     "why": "You added 8. Multiply by 8 instead."
    },
    {
     "v": "5 1/3",
     "why": "Your answer is {5 1/3}, the number you started with. Multiply only the numerator by 8, not the denominator."
    }
   ],
   "explain": "Write 8 as {8/1}. Change {5 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 1 = 16. So {5 1/3} = {16/3}. Multiply the numerators: 8 × 16 = 128. Multiply the denominators: 1 × 3 = 3. The product is {128/3}. As a mixed number: {42 2/3}.",
   "check": {
    "kind": "wm",
    "k": 8,
    "w": 5,
    "n": 1,
    "d": 3
   }
  },
  {
   "id": "T-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{6 2/5} × {2 1/5} = □"
    }
   ],
   "ask": "",
   "key": "14 2/25",
   "traps": [
    {
     "v": "12 2/25",
     "why": "You multiplied the whole numbers (6 × 2) and the fractions ({2/5} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "8 3/5",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "explain": "Change {6 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 6 = 30. Then add the numerator: 30 + 2 = 32. So {6 2/5} = {32/5}. Change {2 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 1 = 11. So {2 1/5} = {11/5}. Multiply the numerators: 32 × 11 = 352. Multiply the denominators: 5 × 5 = 25. The product is {352/25}. As a mixed number: {14 2/25}.",
   "check": {
    "kind": "mm",
    "a": [
     6,
     2,
     5
    ],
    "b": [
     2,
     1,
     5
    ]
   }
  },
  {
   "id": "T-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a cutting board."
    },
    {
     "rect": {
      "w": "{3/7} ft",
      "h": "{2 7/9} ft",
      "wv": 0.42857142857142855,
      "hv": 2.7777777777777777
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the cutting board.",
   "eqf": [
    "3/7",
    "2 7/9"
   ],
   "eqp": null,
   "key": "{3/7} × {25/9}",
   "traps": [],
   "explain": "Area = length × width. The two side lengths are {3/7} and {2 7/9}. Change {2 7/9} to an improper fraction. Multiply the denominator times the whole number: 9 × 2 = 18. Then add the numerator: 18 + 7 = 25. So {2 7/9} = {25/9}. So you multiply {3/7} × {25/9}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 7,
    "w": 2,
    "n": 7,
    "d": 9
   }
  },
  {
   "id": "T-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a cutting board."
    },
    {
     "rect": {
      "w": "{3/7} ft",
      "h": "{2 7/9} ft",
      "wv": 0.42857142857142855,
      "hv": 2.7777777777777777
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the cutting board in square feet?",
   "key": "1 4/21",
   "unit": "square feet",
   "traps": [
    {
     "v": "6/7",
     "why": "You multiplied {3/7} by 2 only. Use all of {2 7/9}: change it to an improper fraction."
    },
    {
     "v": "3 13/63",
     "why": "You added {3/7} and {2 7/9}. For the area, multiply."
    }
   ],
   "explain": "Area = {3/7} × {2 7/9}. Change {2 7/9} to an improper fraction. Multiply the denominator times the whole number: 9 × 2 = 18. Then add the numerator: 18 + 7 = 25. So {2 7/9} = {25/9}. Multiply the numerators: 3 × 25 = 75. Multiply the denominators: 7 × 9 = 63. The product is {75/63}. As a mixed number: {1 12/63} = {1 4/21} square feet.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 7,
    "w": 2,
    "n": 7,
    "d": 9
   }
  },
  {
   "id": "T-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Each bag of rice at a store weighs {1 4/5} pounds. The store has 3 bags."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many pounds of rice the store has.",
   "eqf": [
    "1 4/5",
    "3"
   ],
   "eqp": null,
   "key": "{9/5} × {3/1}",
   "traps": [],
   "explain": "The same amount, 3 times: multiply. The two numbers are {1 4/5} and 3. Change {1 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 4 = 9. So {1 4/5} = {9/5}. Write 3 as {3/1}. So you multiply {9/5} × {3/1}.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 1,
    "n": 4,
    "d": 5
   }
  },
  {
   "id": "T-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Each bag of rice at a store weighs {1 4/5} pounds. The store has 3 bags."
    }
   ],
   "ask": "Part B: How many pounds of rice does the store have?",
   "key": "5 2/5",
   "unit": "pounds",
   "traps": [
    {
     "v": "3 4/5",
     "why": "You multiplied the 1 by 3, but not the {4/5}. Multiply all of {1 4/5}."
    },
    {
     "v": "4 4/5",
     "why": "You added 3. The same amount 3 times means multiply."
    }
   ],
   "explain": "Multiply {1 4/5} by 3. Write 3 as {3/1}. Change {1 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 4 = 9. So {1 4/5} = {9/5}. Multiply the numerators: 9 × 3 = 27. Multiply the denominators: 5 × 1 = 5. The product is {27/5}. As a mixed number: {5 2/5} pounds.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 1,
    "n": 4,
    "d": 5
   }
  },
  {
   "id": "T-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A kitten weighs {4 1/2} pounds. A dog weighs {3 1/6} times as much."
    }
   ],
   "ask": "How many pounds does the dog weigh?",
   "key": "14 1/4",
   "unit": "pounds",
   "traps": [
    {
     "v": "12 1/12",
     "why": "You multiplied the whole numbers (4 × 3) and the fractions ({1/2} × {1/6}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "7 2/3",
     "why": "You added. \"{3 1/6} times as much\" means multiply."
    }
   ],
   "explain": "Multiply: {4 1/2} × {3 1/6}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {3 1/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 3 = 18. Then add the numerator: 18 + 1 = 19. So {3 1/6} = {19/6}. Multiply the numerators: 9 × 19 = 171. Multiply the denominators: 2 × 6 = 12. The product is {171/12}. As a mixed number: {14 3/12} = {14 1/4} pounds.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     1,
     2
    ],
    "b": [
     3,
     1,
     6
    ]
   }
  },
  {
   "id": "T-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Ines spent {7 2/5} hours painting last week. This week, Ines spent {2/5} of that time painting."
    }
   ],
   "ask": "How many hours did Ines spend painting this week?",
   "key": "2 24/25",
   "unit": "hours",
   "traps": [
    {
     "v": "7 4/25",
     "why": "You found {2/5} of the fraction part only, and kept the 7. Change {7 2/5} to an improper fraction first."
    },
    {
     "v": "2 4/5",
     "why": "You found {2/5} of the whole number 7 only. Use all of {7 2/5}."
    },
    {
     "v": "4 11/25",
     "why": "You found the part that is left. The question asks about {2/5} of {7 2/5}."
    }
   ],
   "explain": "Find {2/5} of {7 2/5}. Change {7 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 7 = 35. Then add the numerator: 35 + 2 = 37. So {7 2/5} = {37/5}. {2/5} × {37/5}: Multiply the numerators: 2 × 37 = 74. Multiply the denominators: 5 × 5 = 25. The product is {74/25}. As a mixed number: {2 24/25} hours.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 5,
    "w": 7,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "T-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a chalkboard."
    },
    {
     "rect": {
      "w": "{7 2/3} ft",
      "h": "{1 2/3} ft",
      "wv": 7.666666666666667,
      "hv": 1.6666666666666667
     }
    }
   ],
   "ask": "What is the area of the chalkboard in square feet?",
   "key": "12 7/9",
   "unit": "square feet",
   "traps": [
    {
     "v": "7 4/9",
     "why": "You multiplied the whole numbers (7 × 1) and the fractions ({2/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "18 2/3",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "9 1/3",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "explain": "Area = {7 2/3} × {1 2/3}. Change {7 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 7 = 21. Then add the numerator: 21 + 2 = 23. So {7 2/3} = {23/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 23 × 5 = 115. Multiply the denominators: 3 × 3 = 9. The product is {115/9}. As a mixed number: {12 7/9} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     7,
     2,
     3
    ],
    "b": [
     1,
     2,
     3
    ]
   }
  },
  {
   "id": "T-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Nell's class picked {1 3/5} baskets of strawberries. Oren's class picked {3 2/3} times as many baskets."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "1 3/5",
    "3 2/3"
   ],
   "eqp": null,
   "key": "{8/5} × {11/3}",
   "traps": [],
   "explain": "\"Times as many\" means multiply. The two numbers are {1 3/5} and {3 2/3}. Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. So you multiply {8/5} × {11/3}.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     3,
     5
    ],
    "b": [
     3,
     2,
     3
    ]
   }
  },
  {
   "id": "T-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Nell's class picked {1 3/5} baskets of strawberries. Oren's class picked {3 2/3} times as many baskets."
    }
   ],
   "ask": "Part B: How many baskets of strawberries did Oren's class pick?",
   "key": "5 13/15",
   "unit": "baskets",
   "traps": [
    {
     "v": "3 2/5",
     "why": "You multiplied the whole numbers (1 × 3) and the fractions ({3/5} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "5 4/15",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "explain": "{1 3/5} × {3 2/3}: Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Multiply the numerators: 8 × 11 = 88. Multiply the denominators: 5 × 3 = 15. The product is {88/15}. As a mixed number: {5 13/15} baskets.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     3,
     5
    ],
    "b": [
     3,
     2,
     3
    ]
   }
  }
 ],
 "U": [
  {
   "id": "U-01",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "rect": {
      "w": "{8/9}",
      "h": "{1/2}",
      "wv": 0.8888888888888888,
      "hv": 0.5
     }
    }
   ],
   "ask": "What is the area of the rectangle in square units?",
   "choices": [
    {
     "t": "{9/11}",
     "why": "You added the numerators and you added the denominators. To find the area, multiply."
    },
    {
     "t": "{8/18}"
    },
    {
     "t": "{16/9}",
     "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
    },
    {
     "t": "{8/11}",
     "why": "You added the denominators. Multiply the denominators too."
    }
   ],
   "answer": 1,
   "explain": "Area = length × width = {8/9} × {1/2}. Multiply the numerators: 8 × 1 = 8. Multiply the denominators: 9 × 2 = 18. The product is {8/18}. In simplest form: {8/18} = {4/9}. So the area is {8/18} square unit.",
   "check": {
    "kind": "ff",
    "a": 8,
    "b": 9,
    "c": 1,
    "d": 2
   }
  },
  {
   "id": "U-02",
   "skill": "fracmix",
   "type": "mc",
   "parts": [
    {
     "p": "Tara worked on a puzzle for {4 2/5} hours. Tara spent {2/7} of the time on the border."
    }
   ],
   "ask": "How many hours did Tara spend on the border?",
   "choices": [
    {
     "t": "{1 1/7}",
     "why": "You found {2/7} of the whole number 4 only. Use all of {4 2/5}: change it to an improper fraction."
    },
    {
     "t": "{4 4/35}",
     "why": "You found {2/7} of the fraction part only, and kept the 4. Change {4 2/5} to an improper fraction first. Then multiply."
    },
    {
     "t": "{1 9/35}"
    },
    {
     "t": "{4 24/35}",
     "why": "You added. To find {2/7} of {4 2/5}, multiply."
    }
   ],
   "answer": 2,
   "explain": "Find {2/7} of {4 2/5}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. {2/7} × {22/5}: Multiply the numerators: 2 × 22 = 44. Multiply the denominators: 7 × 5 = 35. The product is {44/35}. As a mixed number: {1 9/35}.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 7,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "U-03",
   "skill": "mixmix",
   "type": "multi",
   "parts": [
    {
     "p": "A bean plant is {1 1/4} feet tall. A sunflower is {1 4/5} times as tall."
    }
   ],
   "ask": "Select all the equations that model how many feet tall the sunflower is.",
   "choices": [
    {
     "t": "{1 1/4} × {1 4/5} = {3 1/20}",
     "why": "That equation's answer, {3 1/20}, is {1 1/4} + {1 4/5}: it adds. \"Times as tall\" means multiply, not add."
    },
    {
     "t": "{1 1/4} × {1 4/5} = {2 1/4}"
    },
    {
     "t": "{5/4} × {9/5} = {45/20}"
    },
    {
     "t": "{1 1/4} × {1 4/5} = {1 1/5}",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/4} × {4/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{4/4} × {9/5} = {36/20}",
     "why": "{1 1/4} is not {4/4}. Multiply the denominator times the whole number, then add the numerator: 4 × 1 + 1 = 5."
    }
   ],
   "answer": [
    1,
    2
   ],
   "explain": "Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Change {1 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 4 = 9. So {1 4/5} = {9/5}. Multiply the numerators: 5 × 9 = 45. Multiply the denominators: 4 × 5 = 20. The product is {45/20}. As a mixed number: {2 5/20} = {2 1/4}. So {5/4} × {9/5} = {45/20} and {1 1/4} × {1 4/5} = {2 1/4} both model the problem.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     4
    ],
    "b": [
     1,
     4,
     5
    ]
   }
  },
  {
   "id": "U-04",
   "skill": "area",
   "type": "mc",
   "parts": [
    {
     "p": "A rectangular stage measures {5 1/6} meters long and {4 2/3} meters wide."
    }
   ],
   "ask": "What is the area of the stage in square meters?",
   "choices": [
    {
     "t": "{20 1/9}",
     "why": "You multiplied the whole numbers (5 × 4) and the fractions ({1/6} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "t": "{19 2/3}",
     "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
    },
    {
     "t": "{9 5/6}",
     "why": "You added the length and the width. To find the area, multiply them."
    },
    {
     "t": "{24 1/9}"
    }
   ],
   "answer": 3,
   "explain": "Area = length × width = {5 1/6} × {4 2/3}. Change {5 1/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 5 = 30. Then add the numerator: 30 + 1 = 31. So {5 1/6} = {31/6}. Change {4 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 2 = 14. So {4 2/3} = {14/3}. Multiply the numerators: 31 × 14 = 434. Multiply the denominators: 6 × 3 = 18. The product is {434/18}. As a mixed number: {24 2/18} = {24 1/9}. The area is {24 1/9} square meters.",
   "check": {
    "kind": "mm",
    "a": [
     5,
     1,
     6
    ],
    "b": [
     4,
     2,
     3
    ]
   }
  },
  {
   "id": "U-05",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{3/7} × {4 2/5} = □"
    }
   ],
   "ask": "",
   "key": "1 31/35",
   "traps": [
    {
     "v": "4 6/35",
     "why": "You multiplied only the fraction part of {4 2/5} and kept the 4. Change {4 2/5} to an improper fraction first."
    },
    {
     "v": "1 5/7",
     "why": "You multiplied only the whole number part of {4 2/5}. Change all of {4 2/5} to an improper fraction."
    },
    {
     "v": "4 29/35",
     "why": "You added the two numbers. Multiply them."
    }
   ],
   "explain": "Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. Multiply the numerators: 3 × 22 = 66. Multiply the denominators: 7 × 5 = 35. The product is {66/35}. As a mixed number: {1 31/35}.",
   "check": {
    "kind": "fm",
    "u": 3,
    "v": 7,
    "w": 4,
    "n": 2,
    "d": 5
   }
  },
  {
   "id": "U-06",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{4 4/7} × 4 = □"
    }
   ],
   "ask": "",
   "key": "18 2/7",
   "traps": [
    {
     "v": "16 4/7",
     "why": "You multiplied the whole number 4 by 4, but not the fraction {4/7}. Multiply all of {4 4/7}."
    },
    {
     "v": "8 4/7",
     "why": "You added 4. Multiply by 4 instead."
    },
    {
     "v": "4 4/7",
     "why": "Your answer is {4 4/7}, the number you started with. Multiply only the numerator by 4, not the denominator."
    }
   ],
   "explain": "Write 4 as {4/1}. Change {4 4/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 4 = 28. Then add the numerator: 28 + 4 = 32. So {4 4/7} = {32/7}. Multiply the numerators: 32 × 4 = 128. Multiply the denominators: 7 × 1 = 7. The product is {128/7}. As a mixed number: {18 2/7}.",
   "check": {
    "kind": "wm",
    "k": 4,
    "w": 4,
    "n": 4,
    "d": 7
   }
  },
  {
   "id": "U-07",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Multiply."
    },
    {
     "eq": "{7 8/9} × {2 1/2} = □"
    }
   ],
   "ask": "",
   "key": "19 13/18",
   "traps": [
    {
     "v": "14 4/9",
     "why": "You multiplied the whole numbers (7 × 2) and the fractions ({8/9} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "10 7/18",
     "why": "You added the two mixed numbers. Multiply them."
    }
   ],
   "explain": "Change {7 8/9} to an improper fraction. Multiply the denominator times the whole number: 9 × 7 = 63. Then add the numerator: 63 + 8 = 71. So {7 8/9} = {71/9}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 71 × 5 = 355. Multiply the denominators: 9 × 2 = 18. The product is {355/18}. As a mixed number: {19 13/18}.",
   "check": {
    "kind": "mm",
    "a": [
     7,
     8,
     9
    ],
    "b": [
     2,
     1,
     2
    ]
   }
  },
  {
   "id": "U-08",
   "skill": "area",
   "type": "equation",
   "parts": [
    {
     "p": "The diagram shows the top of a serving tray."
    },
    {
     "rect": {
      "w": "{5/6} ft",
      "h": "{2 1/7} ft",
      "wv": 0.8333333333333334,
      "hv": 2.142857142857143
     }
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find the area of the top of the serving tray.",
   "eqf": [
    "5/6",
    "2 1/7"
   ],
   "eqp": null,
   "key": "{5/6} × {15/7}",
   "traps": [],
   "explain": "Area = length × width. The two side lengths are {5/6} and {2 1/7}. Change {2 1/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 2 = 14. Then add the numerator: 14 + 1 = 15. So {2 1/7} = {15/7}. So you multiply {5/6} × {15/7}.",
   "check": {
    "kind": "fm",
    "u": 5,
    "v": 6,
    "w": 2,
    "n": 1,
    "d": 7
   }
  },
  {
   "id": "U-09",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the top of a serving tray."
    },
    {
     "rect": {
      "w": "{5/6} ft",
      "h": "{2 1/7} ft",
      "wv": 0.8333333333333334,
      "hv": 2.142857142857143
     }
    }
   ],
   "ask": "Part B: What is the area of the top of the serving tray in square feet?",
   "key": "1 11/14",
   "unit": "square feet",
   "traps": [
    {
     "v": "1 2/3",
     "why": "You multiplied {5/6} by 2 only. Use all of {2 1/7}: change it to an improper fraction."
    },
    {
     "v": "2 41/42",
     "why": "You added {5/6} and {2 1/7}. For the area, multiply."
    }
   ],
   "explain": "Area = {5/6} × {2 1/7}. Change {2 1/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 2 = 14. Then add the numerator: 14 + 1 = 15. So {2 1/7} = {15/7}. Multiply the numerators: 5 × 15 = 75. Multiply the denominators: 6 × 7 = 42. The product is {75/42}. As a mixed number: {1 33/42} = {1 11/14} square feet.",
   "check": {
    "kind": "fm",
    "u": 5,
    "v": 6,
    "w": 2,
    "n": 1,
    "d": 7
   }
  },
  {
   "id": "U-10",
   "skill": "wholemix",
   "type": "equation",
   "parts": [
    {
     "p": "Yara pours {2 1/4} liters of water into each of 3 buckets."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to find how many liters of water Yara pours in all.",
   "eqf": [
    "2 1/4",
    "3"
   ],
   "eqp": null,
   "key": "{9/4} × {3/1}",
   "traps": [],
   "explain": "The same amount, 3 times: multiply. The two numbers are {2 1/4} and 3. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Write 3 as {3/1}. So you multiply {9/4} × {3/1}.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 2,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "U-11",
   "skill": "wholemix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Yara pours {2 1/4} liters of water into each of 3 buckets."
    }
   ],
   "ask": "Part B: How many liters of water does Yara pour in all?",
   "key": "6 3/4",
   "unit": "liters",
   "traps": [
    {
     "v": "6 1/4",
     "why": "You multiplied the 2 by 3, but not the {1/4}. Multiply all of {2 1/4}."
    },
    {
     "v": "5 1/4",
     "why": "You added 3. The same amount 3 times means multiply."
    }
   ],
   "explain": "Multiply {2 1/4} by 3. Write 3 as {3/1}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 9 × 3 = 27. Multiply the denominators: 4 × 1 = 4. The product is {27/4}. As a mixed number: {6 3/4} liters.",
   "check": {
    "kind": "wm",
    "k": 3,
    "w": 2,
    "n": 1,
    "d": 4
   }
  },
  {
   "id": "U-12",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A small pot holds {4 1/2} quarts of soup. A big pot holds {6 1/3} times as much."
    }
   ],
   "ask": "How many quarts of soup does the big pot hold?",
   "key": "28 1/2",
   "unit": "quarts",
   "traps": [
    {
     "v": "24 1/6",
     "why": "You multiplied the whole numbers (4 × 6) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "10 5/6",
     "why": "You added. \"{6 1/3} times as much\" means multiply."
    }
   ],
   "explain": "Multiply: {4 1/2} × {6 1/3}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {6 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 6 = 18. Then add the numerator: 18 + 1 = 19. So {6 1/3} = {19/3}. Multiply the numerators: 9 × 19 = 171. Multiply the denominators: 2 × 3 = 6. The product is {171/6}. As a mixed number: {28 3/6} = {28 1/2} quarts.",
   "check": {
    "kind": "mm",
    "a": [
     4,
     1,
     2
    ],
    "b": [
     6,
     1,
     3
    ]
   }
  },
  {
   "id": "U-13",
   "skill": "fracmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "A rope is {5 2/7} yards long. Kira cuts off {2/7} of the rope."
    }
   ],
   "ask": "How many yards of rope does Kira cut off?",
   "key": "1 25/49",
   "unit": "yards",
   "traps": [
    {
     "v": "5 4/49",
     "why": "You found {2/7} of the fraction part only, and kept the 5. Change {5 2/7} to an improper fraction first."
    },
    {
     "v": "1 3/7",
     "why": "You found {2/7} of the whole number 5 only. Use all of {5 2/7}."
    },
    {
     "v": "3 38/49",
     "why": "You found the part that is left. The question asks about {2/7} of {5 2/7}."
    }
   ],
   "explain": "Find {2/7} of {5 2/7}. Change {5 2/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 5 = 35. Then add the numerator: 35 + 2 = 37. So {5 2/7} = {37/7}. {2/7} × {37/7}: Multiply the numerators: 2 × 37 = 74. Multiply the denominators: 7 × 7 = 49. The product is {74/49}. As a mixed number: {1 25/49} yards.",
   "check": {
    "kind": "fm",
    "u": 2,
    "v": 7,
    "w": 5,
    "n": 2,
    "d": 7
   }
  },
  {
   "id": "U-14",
   "skill": "area",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "The diagram shows the size of a banner."
    },
    {
     "rect": {
      "w": "{3 5/8} ft",
      "h": "{1 1/3} ft",
      "wv": 3.625,
      "hv": 1.3333333333333333
     }
    }
   ],
   "ask": "What is the area of the banner in square feet?",
   "key": "4 5/6",
   "unit": "square feet",
   "traps": [
    {
     "v": "3 5/24",
     "why": "You multiplied the whole numbers (3 × 1) and the fractions ({5/8} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "9 11/12",
     "why": "You added all four sides. That is the distance around. Multiply for the area."
    },
    {
     "v": "4 23/24",
     "why": "You added the two sides. To find the area, multiply them."
    }
   ],
   "explain": "Area = {3 5/8} × {1 1/3}. Change {3 5/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 3 = 24. Then add the numerator: 24 + 5 = 29. So {3 5/8} = {29/8}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 29 × 4 = 116. Multiply the denominators: 8 × 3 = 24. The product is {116/24}. As a mixed number: {4 20/24} = {4 5/6} square feet.",
   "check": {
    "kind": "mm",
    "a": [
     3,
     5,
     8
    ],
    "b": [
     1,
     1,
     3
    ]
   }
  },
  {
   "id": "U-15",
   "skill": "mixmix",
   "type": "equation",
   "parts": [
    {
     "p": "Sofi's team drank {1 1/5} jugs of water at practice. Una's team drank {1 7/8} times as many jugs."
    }
   ],
   "ask": "Part A: Write the two numbers you multiply to solve the problem.",
   "eqf": [
    "1 1/5",
    "1 7/8"
   ],
   "eqp": null,
   "key": "{6/5} × {15/8}",
   "traps": [],
   "explain": "\"Times as many\" means multiply. The two numbers are {1 1/5} and {1 7/8}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Change {1 7/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 1 = 8. Then add the numerator: 8 + 7 = 15. So {1 7/8} = {15/8}. So you multiply {6/5} × {15/8}.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     5
    ],
    "b": [
     1,
     7,
     8
    ]
   }
  },
  {
   "id": "U-16",
   "skill": "mixmix",
   "type": "entry",
   "form": "mixed",
   "parts": [
    {
     "p": "Sofi's team drank {1 1/5} jugs of water at practice. Una's team drank {1 7/8} times as many jugs."
    }
   ],
   "ask": "Part B: How many jugs of water did Una's team drink?",
   "key": "2 1/4",
   "unit": "jugs",
   "traps": [
    {
     "v": "1 7/40",
     "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/5} × {7/8}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
    },
    {
     "v": "3 3/40",
     "why": "You added the two mixed numbers. \"Times as many\" means multiply."
    }
   ],
   "explain": "{1 1/5} × {1 7/8}: Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Change {1 7/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 1 = 8. Then add the numerator: 8 + 7 = 15. So {1 7/8} = {15/8}. Multiply the numerators: 6 × 15 = 90. Multiply the denominators: 5 × 8 = 40. The product is {90/40}. As a mixed number: {2 10/40} = {2 1/4} jugs.",
   "check": {
    "kind": "mm",
    "a": [
     1,
     1,
     5
    ],
    "b": [
     1,
     7,
     8
    ]
   }
  }
 ]
};
window.FOLLOW = {
 "W": {
  "W-01": [
   {
    "id": "W-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{2/3}",
       "h": "{1/2}",
       "wv": 0.6666666666666666,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{2/5}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{2/6}"
     },
     {
      "t": "{4/3}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{3/5}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {2/3} × {1/2}. Multiply the numerators: 2 × 1 = 2. Multiply the denominators: 3 × 2 = 6. The product is {2/6}. In simplest form: {2/6} = {1/3}. So the area is {2/6} square unit.",
    "check": {
     "kind": "ff",
     "a": 2,
     "b": 3,
     "c": 1,
     "d": 2
    }
   },
   {
    "id": "W-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/4}",
       "h": "{1/2}",
       "wv": 0.25,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{1/6}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{2/4}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{2/6}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{1/8}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {1/4} × {1/2}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 4 × 2 = 8. The product is {1/8}. So the area is {1/8} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 4,
     "c": 1,
     "d": 2
    }
   }
  ],
  "W-02": [
   {
    "id": "W-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Pearl bought {1 3/4} pounds of clay. Pearl used {1/4} of the clay to make a bowl."
     }
    ],
    "ask": "How many pounds of clay did Pearl use?",
    "choices": [
     {
      "t": "2",
      "why": "You added. To find {1/4} of {1 3/4}, multiply."
     },
     {
      "t": "{7/16}"
     },
     {
      "t": "{1/4}",
      "why": "You found {1/4} of the whole number 1 only. Use all of {1 3/4}: change it to an improper fraction."
     },
     {
      "t": "{1 3/16}",
      "why": "You found {1/4} of the fraction part only, and kept the 1. Change {1 3/4} to an improper fraction first. Then multiply."
     }
    ],
    "answer": 1,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {1/4} of {1 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. {1/4} × {7/4}: Multiply the numerators: 1 × 7 = 7. Multiply the denominators: 4 × 4 = 16. The product is {7/16}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 1,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "W-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Sana filled a jug with {2 1/2} liters of water. Sana poured {1/4} of the water into a fish tank."
     }
    ],
    "ask": "How many liters of water did Sana pour into the fish tank?",
    "choices": [
     {
      "t": "{2 1/8}",
      "why": "You found {1/4} of the fraction part only, and kept the 2. Change {2 1/2} to an improper fraction first. Then multiply."
     },
     {
      "t": "{1/2}",
      "why": "You found {1/4} of the whole number 2 only. Use all of {2 1/2}: change it to an improper fraction."
     },
     {
      "t": "{2 3/4}",
      "why": "You added. To find {1/4} of {2 1/2}, multiply."
     },
     {
      "t": "{5/8}"
     }
    ],
    "answer": 3,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {1/4} of {2 1/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. {1/4} × {5/2}: Multiply the numerators: 1 × 5 = 5. Multiply the denominators: 4 × 2 = 8. The product is {5/8}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 2,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W-03": [
   {
    "id": "W-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "A small bucket holds {1 1/3} gallons of water. A big bucket holds {1 2/3} times as much."
     }
    ],
    "ask": "Select all the equations that model how many gallons the big bucket holds.",
    "choices": [
     {
      "t": "{1 1/3} × {1 2/3} = 3",
      "why": "That equation's answer, 3, is {1 1/3} + {1 2/3}: it adds. \"Times as much\" means multiply, not add."
     },
     {
      "t": "{1 1/3} × {1 2/3} = {2 2/9}"
     },
     {
      "t": "{3/3} × {5/3} = {15/9}",
      "why": "{1 1/3} is not {3/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 1 = 4."
     },
     {
      "t": "{4/3} × {5/3} = {20/9}"
     },
     {
      "t": "{1 1/3} × {1 2/3} = {1 2/9}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": [
     1,
     3
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 3 × 3 = 9. The product is {20/9}. As a mixed number: {2 2/9}. So {4/3} × {5/3} = {20/9} and {1 1/3} × {1 2/3} = {2 2/9} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   },
   {
    "id": "W-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Ezra practiced the drums for {1 1/2} hours on Saturday. On Sunday, Ezra practiced {2 1/3} times as long."
     }
    ],
    "ask": "Select all the equations that model how many hours Ezra practiced on Sunday.",
    "choices": [
     {
      "t": "{1 1/2} × {2 1/3} = {2 1/6}",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{1 1/2} × {2 1/3} = {3 5/6}",
      "why": "That equation's answer, {3 5/6}, is {1 1/2} + {2 1/3}: it adds. \"Times as long\" means multiply, not add."
     },
     {
      "t": "{1 1/2} × {2 1/3} = {3 1/2}"
     },
     {
      "t": "{2/2} × {7/3} = {14/6}",
      "why": "{1 1/2} is not {2/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 1 + 1 = 3."
     },
     {
      "t": "{3/2} × {7/3} = {21/6}"
     }
    ],
    "answer": [
     2,
     4
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 2 × 3 = 6. The product is {21/6}. As a mixed number: {3 3/6} = {3 1/2}. So {3/2} × {7/3} = {21/6} and {1 1/2} × {2 1/3} = {3 1/2} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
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
  "W-04": [
   {
    "id": "W-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular patio measures {3 1/4} feet long and {1 1/2} feet wide."
     }
    ],
    "ask": "What is the area of the patio in square feet?",
    "choices": [
     {
      "t": "{3 1/8}",
      "why": "You multiplied the whole numbers (3 × 1) and the fractions ({1/4} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{4 3/4}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{9 1/2}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{4 7/8}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {3 1/4} × {1 1/2}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 13 × 3 = 39. Multiply the denominators: 4 × 2 = 8. The product is {39/8}. As a mixed number: {4 7/8}. The area is {4 7/8} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      1,
      4
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "W-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular play area measures {1 2/3} yards long and {1 1/3} yards wide."
     }
    ],
    "ask": "What is the area of the play area in square yards?",
    "choices": [
     {
      "t": "3",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{1 2/9}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({2/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "6",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{2 2/9}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {1 2/3} × {1 1/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 5 × 4 = 20. Multiply the denominators: 3 × 3 = 9. The product is {20/9}. As a mixed number: {2 2/9}. The area is {2 2/9} square yards.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      2,
      3
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ],
  "W-05": [
   {
    "id": "W-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1 3/4} × {1/2} = □"
     }
    ],
    "ask": "",
    "key": "7/8",
    "traps": [
     {
      "v": "1 3/8",
      "why": "You multiplied only the fraction part of {1 3/4} and kept the 1. Change {1 3/4} to an improper fraction first."
     },
     {
      "v": "1/2",
      "why": "You multiplied only the whole number part of {1 3/4}. Change all of {1 3/4} to an improper fraction."
     },
     {
      "v": "2 1/4",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 7 × 1 = 7. Multiply the denominators: 4 × 2 = 8. The product is {7/8}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 2,
     "w": 1,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "W-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{3 1/2} × {1/2} = □"
     }
    ],
    "ask": "",
    "key": "1 3/4",
    "traps": [
     {
      "v": "3 1/4",
      "why": "You multiplied only the fraction part of {3 1/2} and kept the 3. Change {3 1/2} to an improper fraction first."
     },
     {
      "v": "1 1/2",
      "why": "You multiplied only the whole number part of {3 1/2}. Change all of {3 1/2} to an improper fraction."
     },
     {
      "v": "4",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 7 × 1 = 7. Multiply the denominators: 2 × 2 = 4. The product is {7/4}. As a mixed number: {1 3/4}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 2,
     "w": 3,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W-06": [
   {
    "id": "W-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "3 × {2 1/2} = □"
     }
    ],
    "ask": "",
    "key": "7 1/2",
    "traps": [
     {
      "v": "6 1/2",
      "why": "You multiplied the whole number 2 by 3, but not the fraction {1/2}. Multiply all of {2 1/2}."
     },
     {
      "v": "5 1/2",
      "why": "You added 3. Multiply by 3 instead."
     },
     {
      "v": "2 1/2",
      "why": "Your answer is {2 1/2}, the number you started with. Multiply only the numerator by 3, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 3 as {3/1}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 1 × 2 = 2. The product is {15/2}. As a mixed number: {7 1/2}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "W-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "4 × {1 2/3} = □"
     }
    ],
    "ask": "",
    "key": "6 2/3",
    "traps": [
     {
      "v": "4 2/3",
      "why": "You multiplied the whole number 1 by 4, but not the fraction {2/3}. Multiply all of {1 2/3}."
     },
     {
      "v": "5 2/3",
      "why": "You added 4. Multiply by 4 instead."
     },
     {
      "v": "1 2/3",
      "why": "Your answer is {1 2/3}, the number you started with. Multiply only the numerator by 4, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 4 as {4/1}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 1 × 3 = 3. The product is {20/3}. As a mixed number: {6 2/3}.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 1,
     "n": 2,
     "d": 3
    }
   }
  ],
  "W-07": [
   {
    "id": "W-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 1/2} × {1 1/2} = □"
     }
    ],
    "ask": "",
    "key": "3 3/4",
    "traps": [
     {
      "v": "2 1/4",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 2 × 2 = 4. The product is {15/4}. As a mixed number: {3 3/4}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "W-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1 2/3} × {1 1/2} = □"
     }
    ],
    "ask": "",
    "key": "2 1/2",
    "traps": [
     {
      "v": "1 1/3",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({2/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 1/6",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 3 × 2 = 6. The product is {15/6}. As a mixed number: {2 3/6} = {2 1/2}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      2,
      3
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   }
  ],
  "W-08": [
   {
    "id": "W-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a shelf."
     },
     {
      "rect": {
       "w": "{2/3} ft",
       "h": "{2 1/3} ft",
       "wv": 0.6666666666666666,
       "hv": 2.3333333333333335
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the shelf.",
    "eqf": [
     "2/3",
     "2 1/3"
    ],
    "eqp": null,
    "key": "{2/3} × {7/3}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {2/3} and {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. So you multiply {2/3} × {7/3}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 2,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "W-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a garden bed."
     },
     {
      "rect": {
       "w": "{1/4} yd",
       "h": "{2 2/3} yd",
       "wv": 0.25,
       "hv": 2.6666666666666665
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the garden bed.",
    "eqf": [
     "1/4",
     "2 2/3"
    ],
    "eqp": null,
    "key": "{1/4} × {8/3}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {1/4} and {2 2/3}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. So you multiply {1/4} × {8/3}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 2,
     "n": 2,
     "d": 3
    }
   }
  ],
  "W-09": [
   {
    "id": "W-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a window box."
     },
     {
      "rect": {
       "w": "{1/4} m",
       "h": "{1 1/2} m",
       "wv": 0.25,
       "hv": 1.5
      }
     }
    ],
    "ask": "What is the area of the top of the window box in square meters?",
    "key": "3/8",
    "unit": "square meters",
    "traps": [
     {
      "v": "1/4",
      "why": "You multiplied {1/4} by 1 only. Use all of {1 1/2}: change it to an improper fraction."
     },
     {
      "v": "1 3/4",
      "why": "You added {1/4} and {1 1/2}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/4} × {1 1/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 1 × 3 = 3. Multiply the denominators: 4 × 2 = 8. The product is {3/8}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 1,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "W-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a serving tray."
     },
     {
      "rect": {
       "w": "{1/2} ft",
       "h": "{2 1/2} ft",
       "wv": 0.5,
       "hv": 2.5
      }
     }
    ],
    "ask": "What is the area of the top of the serving tray in square feet?",
    "key": "1 1/4",
    "unit": "square feet",
    "traps": [
     {
      "v": "1",
      "why": "You multiplied {1/2} by 2 only. Use all of {2 1/2}: change it to an improper fraction."
     },
     {
      "v": "3",
      "why": "You added {1/2} and {2 1/2}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/2} × {2 1/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 1 × 5 = 5. Multiply the denominators: 2 × 2 = 4. The product is {5/4}. As a mixed number: {1 1/4} square feet.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 2,
     "w": 2,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W-10": [
   {
    "id": "W-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Yara walks {1 1/2} miles each day for 3 days."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many miles Yara walks in all.",
    "eqf": [
     "1 1/2",
     "3"
    ],
    "eqp": null,
    "key": "{3/2} × {3/1}",
    "traps": [],
    "hint": "The same amount 3 times: multiply {1 1/2} by 3.",
    "explain": "The same amount, 3 times: multiply. The two numbers are {1 1/2} and 3. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Write 3 as {3/1}. So you multiply {3/2} × {3/1}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 1,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "W-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Ivy uses {1 2/3} cups of milk in each batch of muffins. Ivy makes 2 batches."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many cups of milk Ivy uses.",
    "eqf": [
     "1 2/3",
     "2"
    ],
    "eqp": null,
    "key": "{5/3} × {2/1}",
    "traps": [],
    "hint": "The same amount 2 times: multiply {1 2/3} by 2.",
    "explain": "The same amount, 2 times: multiply. The two numbers are {1 2/3} and 2. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Write 2 as {2/1}. So you multiply {5/3} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 2,
     "d": 3
    }
   }
  ],
  "W-11": [
   {
    "id": "W-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Kira buys 2 ribbons. Each ribbon is {1 1/3} yards long."
     }
    ],
    "ask": "How many yards of ribbon does Kira buy?",
    "key": "2 2/3",
    "unit": "yards",
    "traps": [
     {
      "v": "2 1/3",
      "why": "You multiplied the 1 by 2, but not the {1/3}. Multiply all of {1 1/3}."
     },
     {
      "v": "3 1/3",
      "why": "You added 2. The same amount 2 times means multiply."
     }
    ],
    "hint": "The same amount 2 times: multiply {1 1/3} by 2.",
    "explain": "Multiply {1 1/3} by 2. Write 2 as {2/1}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 4 × 2 = 8. Multiply the denominators: 3 × 1 = 3. The product is {8/3}. As a mixed number: {2 2/3} yards.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "W-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Nico pours {1 1/2} liters of water into each of 3 buckets."
     }
    ],
    "ask": "How many liters of water does Nico pour in all?",
    "key": "4 1/2",
    "unit": "liters",
    "traps": [
     {
      "v": "3 1/2",
      "why": "You multiplied the 1 by 3, but not the {1/2}. Multiply all of {1 1/2}."
     }
    ],
    "hint": "The same amount 3 times: multiply {1 1/2} by 3.",
    "explain": "Multiply {1 1/2} by 3. Write 3 as {3/1}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 3 × 3 = 9. Multiply the denominators: 2 × 1 = 2. The product is {9/2}. As a mixed number: {4 1/2} liters.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 1,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W-12": [
   {
    "id": "W-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A tomato plant is {2 1/3} feet tall. A tree is {1 1/2} times as tall."
     }
    ],
    "ask": "How many feet tall is the tree?",
    "key": "3 1/2",
    "unit": "feet",
    "traps": [
     {
      "v": "2 1/6",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 5/6",
      "why": "You added. \"{1 1/2} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {2 1/3} × {1 1/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 7 × 3 = 21. Multiply the denominators: 3 × 2 = 6. The product is {21/6}. As a mixed number: {3 3/6} = {3 1/2} feet.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "W-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "It takes Wren {2 1/2} hours to ride a bike to the beach. It takes {1 1/2} times as long to walk."
     }
    ],
    "ask": "How many hours does it take Wren to walk to the beach?",
    "key": "3 3/4",
    "unit": "hours",
    "traps": [
     {
      "v": "2 1/4",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4",
      "why": "You added. \"{1 1/2} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {2 1/2} × {1 1/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 2 × 2 = 4. The product is {15/4}. As a mixed number: {3 3/4} hours.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   }
  ],
  "W-13": [
   {
    "id": "W-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Hugo spent {2 1/4} hours at the fair. Hugo spent {2/3} of the time on rides."
     }
    ],
    "ask": "How many hours did Hugo spend on rides?",
    "key": "1 1/2",
    "unit": "hours",
    "traps": [
     {
      "v": "2 2/12",
      "why": "You found {2/3} of the fraction part only, and kept the 2. Change {2 1/4} to an improper fraction first."
     },
     {
      "v": "1 1/3",
      "why": "You found {2/3} of the whole number 2 only. Use all of {2 1/4}."
     },
     {
      "v": "3/4",
      "why": "You found the part that is left. The question asks about {2/3} of {2 1/4}."
     }
    ],
    "hint": "Find {2/3} of {2 1/4}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/3} of {2 1/4}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. {2/3} × {9/4}: Multiply the numerators: 2 × 9 = 18. Multiply the denominators: 3 × 4 = 12. The product is {18/12}. As a mixed number: {1 6/12} = {1 1/2} hours.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 2,
     "n": 1,
     "d": 4
    }
   },
   {
    "id": "W-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A bottle holds {3 1/2} liters of juice. Jada pours {3/4} of the juice into cups."
     }
    ],
    "ask": "How many liters of juice does Jada pour into cups?",
    "key": "2 5/8",
    "unit": "liters",
    "traps": [
     {
      "v": "3 3/8",
      "why": "You found {3/4} of the fraction part only, and kept the 3. Change {3 1/2} to an improper fraction first."
     },
     {
      "v": "2 1/4",
      "why": "You found {3/4} of the whole number 3 only. Use all of {3 1/2}."
     },
     {
      "v": "7/8",
      "why": "You found the part that is left. The question asks about {3/4} of {3 1/2}."
     }
    ],
    "hint": "Find {3/4} of {3 1/2}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {3/4} of {3 1/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. {3/4} × {7/2}: Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 4 × 2 = 8. The product is {21/8}. As a mixed number: {2 5/8} liters.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 3,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W-14": [
   {
    "id": "W-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a picture frame."
     },
     {
      "rect": {
       "w": "{2 1/2} in.",
       "h": "{1 1/3} in.",
       "wv": 2.5,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the picture frame in square inches?",
    "key": "3 1/3",
    "unit": "square inches",
    "traps": [
     {
      "v": "2 1/6",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "7 2/3",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "3 5/6",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {2 1/2} × {1 1/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 5 × 4 = 20. Multiply the denominators: 2 × 3 = 6. The product is {20/6}. As a mixed number: {3 2/6} = {3 1/3} square inches.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   },
   {
    "id": "W-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a window."
     },
     {
      "rect": {
       "w": "{1 1/2} ft",
       "h": "{2 1/2} ft",
       "wv": 1.5,
       "hv": 2.5
      }
     }
    ],
    "ask": "What is the area of the window in square feet?",
    "key": "3 3/4",
    "unit": "square feet",
    "traps": [
     {
      "v": "2 1/4",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "4",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1 1/2} × {2 1/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 2 × 2 = 4. The product is {15/4}. As a mixed number: {3 3/4} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      2,
      1,
      2
     ]
    }
   }
  ],
  "W-15": [
   {
    "id": "W-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Pearl's family ate {2 1/3} pizzas at a party. Reza's family ate {2 1/2} times as many pizzas."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "2 1/3",
     "2 1/2"
    ],
    "eqp": null,
    "key": "{7/3} × {5/2}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {2 1/3} and {2 1/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. So you multiply {7/3} × {5/2}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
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
    "id": "W-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Sana ran {1 1/3} laps around the track. Tomas ran {2 1/3} times as many laps."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/3",
     "2 1/3"
    ],
    "eqp": null,
    "key": "{4/3} × {7/3}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/3} and {2 1/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. So you multiply {4/3} × {7/3}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      2,
      1,
      3
     ]
    }
   }
  ],
  "W-16": [
   {
    "id": "W-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Vito filled {1 1/3} buckets with sand. Willa filled {1 2/3} times as many buckets."
     }
    ],
    "ask": "How many buckets did Willa fill?",
    "key": "2 2/9",
    "unit": "buckets",
    "traps": [
     {
      "v": "1 2/9",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{1 1/3} × {1 2/3}: Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 3 × 3 = 9. The product is {20/9}. As a mixed number: {2 2/9} buckets.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   },
   {
    "id": "W-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Ezra's team drank {1 1/2} jugs of water at practice. Fern's team drank {1 2/3} times as many jugs."
     }
    ],
    "ask": "How many jugs of water did Fern's team drink?",
    "key": "2 1/2",
    "unit": "jugs",
    "traps": [
     {
      "v": "1 1/3",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 1/6",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{1 1/2} × {1 2/3}: Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 2 × 3 = 6. The product is {15/6}. As a mixed number: {2 3/6} = {2 1/2} jugs.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   }
  ]
 },
 "W2": {
  "W2-01": [
   {
    "id": "W2-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/3}",
       "h": "{1/2}",
       "wv": 0.3333333333333333,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{1/5}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{2/5}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{2/3}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{1/6}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {1/3} × {1/2}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 3 × 2 = 6. The product is {1/6}. So the area is {1/6} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 3,
     "c": 1,
     "d": 2
    }
   },
   {
    "id": "W2-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{3/4}",
       "h": "{1/2}",
       "wv": 0.75,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{3/6}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{3/8}"
     },
     {
      "t": "{4/6}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{6/4}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {3/4} × {1/2}. Multiply the numerators: 3 × 1 = 3. Multiply the denominators: 4 × 2 = 8. The product is {3/8}. So the area is {3/8} square unit.",
    "check": {
     "kind": "ff",
     "a": 3,
     "b": 4,
     "c": 1,
     "d": 2
    }
   }
  ],
  "W2-02": [
   {
    "id": "W2-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "A bike trail is {2 1/3} miles long. Nico has ridden {2/3} of the trail."
     }
    ],
    "ask": "How many miles has Nico ridden?",
    "choices": [
     {
      "t": "3",
      "why": "You added. To find {2/3} of {2 1/3}, multiply."
     },
     {
      "t": "{1 1/3}",
      "why": "You found {2/3} of the whole number 2 only. Use all of {2 1/3}: change it to an improper fraction."
     },
     {
      "t": "{2 2/9}",
      "why": "You found {2/3} of the fraction part only, and kept the 2. Change {2 1/3} to an improper fraction first. Then multiply."
     },
     {
      "t": "{1 5/9}"
     }
    ],
    "answer": 3,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {2/3} of {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. {2/3} × {7/3}: Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 3 × 3 = 9. The product is {14/9}. As a mixed number: {1 5/9}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 2,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "W2-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Sofi has {3 1/2} cups of flour. Sofi uses {2/3} of the flour to make pancakes."
     }
    ],
    "ask": "How many cups of flour does Sofi use?",
    "choices": [
     {
      "t": "{3 1/3}",
      "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 1/2} to an improper fraction first. Then multiply."
     },
     {
      "t": "2",
      "why": "You found {2/3} of the whole number 3 only. Use all of {3 1/2}: change it to an improper fraction."
     },
     {
      "t": "{4 1/6}",
      "why": "You added. To find {2/3} of {3 1/2}, multiply."
     },
     {
      "t": "{2 1/3}"
     }
    ],
    "answer": 3,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {2/3} of {3 1/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. {2/3} × {7/2}: Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 3 × 2 = 6. The product is {14/6}. As a mixed number: {2 2/6} = {2 1/3}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 3,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W2-03": [
   {
    "id": "W2-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Wren spent {1 1/3} hours building a sandcastle. Wren's cousin spent {1 1/4} times as long building a bigger one."
     }
    ],
    "ask": "Select all the equations that model how many hours Wren's cousin spent.",
    "choices": [
     {
      "t": "{1 1/3} × {1 1/4} = {2 7/12}",
      "why": "That equation's answer, {2 7/12}, is {1 1/3} + {1 1/4}: it adds. \"Times as long\" means multiply, not add."
     },
     {
      "t": "{1 1/3} × {1 1/4} = {1 2/3}"
     },
     {
      "t": "{3/3} × {5/4} = {15/12}",
      "why": "{1 1/3} is not {3/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 1 = 4."
     },
     {
      "t": "{1 1/3} × {1 1/4} = {1 1/12}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{4/3} × {5/4} = {20/12}"
     }
    ],
    "answer": [
     1,
     4
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 3 × 4 = 12. The product is {20/12}. As a mixed number: {1 8/12} = {1 2/3}. So {4/3} × {5/4} = {20/12} and {1 1/3} × {1 1/4} = {1 2/3} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      1,
      4
     ]
    }
   },
   {
    "id": "W2-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Hugo's puppy weighed {1 1/2} pounds in May. In July, the puppy weighed {1 3/4} times as much."
     }
    ],
    "ask": "Select all the equations that model how many pounds the puppy weighed in July.",
    "choices": [
     {
      "t": "{3/2} × {7/4} = {21/8}"
     },
     {
      "t": "{1 1/2} × {1 3/4} = {3 1/4}",
      "why": "That equation's answer, {3 1/4}, is {1 1/2} + {1 3/4}: it adds. \"Times as much\" means multiply, not add."
     },
     {
      "t": "{2/2} × {7/4} = {14/8}",
      "why": "{1 1/2} is not {2/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 1 + 1 = 3."
     },
     {
      "t": "{1 1/2} × {1 3/4} = {2 5/8}"
     },
     {
      "t": "{1 1/2} × {1 3/4} = {1 3/8}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/2} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": [
     0,
     3
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 2 × 4 = 8. The product is {21/8}. As a mixed number: {2 5/8}. So {3/2} × {7/4} = {21/8} and {1 1/2} × {1 3/4} = {2 5/8} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      1,
      3,
      4
     ]
    }
   }
  ],
  "W2-04": [
   {
    "id": "W2-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular rug measures {3 1/2} feet long and {2 1/2} feet wide."
     }
    ],
    "ask": "What is the area of the rug in square feet?",
    "choices": [
     {
      "t": "{6 1/4}",
      "why": "You multiplied the whole numbers (3 × 2) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{8 3/4}"
     },
     {
      "t": "6",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "12",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {3 1/2} × {2 1/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 2 × 2 = 4. The product is {35/4}. As a mixed number: {8 3/4}. The area is {8 3/4} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      1,
      2
     ],
     "b": [
      2,
      1,
      2
     ]
    }
   },
   {
    "id": "W2-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular swimming pool measures {2 1/2} meters long and {1 1/3} meters wide."
     }
    ],
    "ask": "What is the area of the swimming pool in square meters?",
    "choices": [
     {
      "t": "{3 5/6}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{7 2/3}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{3 1/3}"
     },
     {
      "t": "{2 1/6}",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": 2,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {2 1/2} × {1 1/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 5 × 4 = 20. Multiply the denominators: 2 × 3 = 6. The product is {20/6}. As a mixed number: {3 2/6} = {3 1/3}. The area is {3 1/3} square meters.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ],
  "W2-05": [
   {
    "id": "W2-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1/5} × {1 1/2} = □"
     }
    ],
    "ask": "",
    "key": "3/10",
    "traps": [
     {
      "v": "1 1/10",
      "why": "You multiplied only the fraction part of {1 1/2} and kept the 1. Change {1 1/2} to an improper fraction first."
     },
     {
      "v": "1/5",
      "why": "You multiplied only the whole number part of {1 1/2}. Change all of {1 1/2} to an improper fraction."
     },
     {
      "v": "1 7/10",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 1 × 3 = 3. Multiply the denominators: 5 × 2 = 10. The product is {3/10}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 5,
     "w": 1,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "W2-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1/2} × {3 1/4} = □"
     }
    ],
    "ask": "",
    "key": "1 5/8",
    "traps": [
     {
      "v": "3 1/8",
      "why": "You multiplied only the fraction part of {3 1/4} and kept the 3. Change {3 1/4} to an improper fraction first."
     },
     {
      "v": "1 1/2",
      "why": "You multiplied only the whole number part of {3 1/4}. Change all of {3 1/4} to an improper fraction."
     },
     {
      "v": "3 3/4",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. Multiply the numerators: 1 × 13 = 13. Multiply the denominators: 2 × 4 = 8. The product is {13/8}. As a mixed number: {1 5/8}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 2,
     "w": 3,
     "n": 1,
     "d": 4
    }
   }
  ],
  "W2-06": [
   {
    "id": "W2-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1 2/3} × 2 = □"
     }
    ],
    "ask": "",
    "key": "3 1/3",
    "traps": [
     {
      "v": "2 2/3",
      "why": "You multiplied the whole number 1 by 2, but not the fraction {2/3}. Multiply all of {1 2/3}."
     },
     {
      "v": "3 2/3",
      "why": "You added 2. Multiply by 2 instead."
     },
     {
      "v": "1 2/3",
      "why": "Your answer is {1 2/3}, the number you started with. Multiply only the numerator by 2, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 2 as {2/1}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 5 × 2 = 10. Multiply the denominators: 3 × 1 = 3. The product is {10/3}. As a mixed number: {3 1/3}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "W2-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 1/4} × 2 = □"
     }
    ],
    "ask": "",
    "key": "4 1/2",
    "traps": [
     {
      "v": "4 1/4",
      "why": "You multiplied the whole number 2 by 2, but not the fraction {1/4}. Multiply all of {2 1/4}."
     },
     {
      "v": "2 1/4",
      "why": "Your answer is {2 1/4}, the number you started with. Multiply only the numerator by 2, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 2 as {2/1}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 9 × 2 = 18. Multiply the denominators: 4 × 1 = 4. The product is {18/4}. As a mixed number: {4 2/4} = {4 1/2}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 2,
     "n": 1,
     "d": 4
    }
   }
  ],
  "W2-07": [
   {
    "id": "W2-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 2/3} × {2 1/2} = □"
     }
    ],
    "ask": "",
    "key": "6 2/3",
    "traps": [
     {
      "v": "4 1/3",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({2/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 1/6",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 8 × 5 = 40. Multiply the denominators: 3 × 2 = 6. The product is {40/6}. As a mixed number: {6 4/6} = {6 2/3}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      2,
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
    "id": "W2-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 1/3} × {2 1/2} = □"
     }
    ],
    "ask": "",
    "key": "5 5/6",
    "traps": [
     {
      "v": "4 1/6",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 5/6",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 3 × 2 = 6. The product is {35/6}. As a mixed number: {5 5/6}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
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
  "W2-08": [
   {
    "id": "W2-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a cutting board."
     },
     {
      "rect": {
       "w": "{1/4} ft",
       "h": "{1 1/4} ft",
       "wv": 0.25,
       "hv": 1.25
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the cutting board.",
    "eqf": [
     "1/4",
     "1 1/4"
    ],
    "eqp": null,
    "key": "{1/4} × {5/4}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {1/4} and {1 1/4}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. So you multiply {1/4} × {5/4}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 1,
     "n": 1,
     "d": 4
    }
   },
   {
    "id": "W2-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a window box."
     },
     {
      "rect": {
       "w": "{1/3} m",
       "h": "{2 1/3} m",
       "wv": 0.3333333333333333,
       "hv": 2.3333333333333335
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the window box.",
    "eqf": [
     "1/3",
     "2 1/3"
    ],
    "eqp": null,
    "key": "{1/3} × {7/3}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {1/3} and {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. So you multiply {1/3} × {7/3}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 3,
     "w": 2,
     "n": 1,
     "d": 3
    }
   }
  ],
  "W2-09": [
   {
    "id": "W2-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a desk."
     },
     {
      "rect": {
       "w": "{3/4} m",
       "h": "{2 1/3} m",
       "wv": 0.75,
       "hv": 2.3333333333333335
      }
     }
    ],
    "ask": "What is the area of the top of the desk in square meters?",
    "key": "1 3/4",
    "unit": "square meters",
    "traps": [
     {
      "v": "1 1/2",
      "why": "You multiplied {3/4} by 2 only. Use all of {2 1/3}: change it to an improper fraction."
     },
     {
      "v": "3 1/12",
      "why": "You added {3/4} and {2 1/3}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {3/4} × {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 4 × 3 = 12. The product is {21/12}. As a mixed number: {1 9/12} = {1 3/4} square meters.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 2,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "W2-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a shelf."
     },
     {
      "rect": {
       "w": "{2/3} ft",
       "h": "{1 3/4} ft",
       "wv": 0.6666666666666666,
       "hv": 1.75
      }
     }
    ],
    "ask": "What is the area of the top of the shelf in square feet?",
    "key": "1 1/6",
    "unit": "square feet",
    "traps": [
     {
      "v": "2/3",
      "why": "You multiplied {2/3} by 1 only. Use all of {1 3/4}: change it to an improper fraction."
     },
     {
      "v": "2 5/12",
      "why": "You added {2/3} and {1 3/4}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {2/3} × {1 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 3 × 4 = 12. The product is {14/12}. As a mixed number: {1 2/12} = {1 1/6} square feet.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 1,
     "n": 3,
     "d": 4
    }
   }
  ],
  "W2-10": [
   {
    "id": "W2-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Each bag of rice at a store weighs {1 3/4} pounds. The store has 2 bags."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many pounds of rice the store has.",
    "eqf": [
     "1 3/4",
     "2"
    ],
    "eqp": null,
    "key": "{7/4} × {2/1}",
    "traps": [],
    "hint": "The same amount 2 times: multiply {1 3/4} by 2.",
    "explain": "The same amount, 2 times: multiply. The two numbers are {1 3/4} and 2. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Write 2 as {2/1}. So you multiply {7/4} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "W2-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Vik buys 2 ribbons. Each ribbon is {1 1/3} yards long."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many yards of ribbon Vik buys.",
    "eqf": [
     "1 1/3",
     "2"
    ],
    "eqp": null,
    "key": "{4/3} × {2/1}",
    "traps": [],
    "hint": "The same amount 2 times: multiply {1 1/3} by 2.",
    "explain": "The same amount, 2 times: multiply. The two numbers are {1 1/3} and 2. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Write 2 as {2/1}. So you multiply {4/3} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 1,
     "d": 3
    }
   }
  ],
  "W2-11": [
   {
    "id": "W2-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Leo feeds the ducks {1 2/3} cups of corn each day for 2 days."
     }
    ],
    "ask": "How many cups of corn does Leo feed the ducks?",
    "key": "3 1/3",
    "unit": "cups",
    "traps": [
     {
      "v": "2 2/3",
      "why": "You multiplied the 1 by 2, but not the {2/3}. Multiply all of {1 2/3}."
     },
     {
      "v": "3 2/3",
      "why": "You added 2. The same amount 2 times means multiply."
     }
    ],
    "hint": "The same amount 2 times: multiply {1 2/3} by 2.",
    "explain": "Multiply {1 2/3} by 2. Write 2 as {2/1}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 5 × 2 = 10. Multiply the denominators: 3 × 1 = 3. The product is {10/3}. As a mixed number: {3 1/3} cups.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "W2-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Omar walks {1 1/5} miles each day for 2 days."
     }
    ],
    "ask": "How many miles does Omar walk in all?",
    "key": "2 2/5",
    "unit": "miles",
    "traps": [
     {
      "v": "2 1/5",
      "why": "You multiplied the 1 by 2, but not the {1/5}. Multiply all of {1 1/5}."
     },
     {
      "v": "3 1/5",
      "why": "You added 2. The same amount 2 times means multiply."
     }
    ],
    "hint": "The same amount 2 times: multiply {1 1/5} by 2.",
    "explain": "Multiply {1 1/5} by 2. Write 2 as {2/1}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Multiply the numerators: 6 × 2 = 12. Multiply the denominators: 5 × 1 = 5. The product is {12/5}. As a mixed number: {2 2/5} miles.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 1,
     "d": 5
    }
   }
  ],
  "W2-12": [
   {
    "id": "W2-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A kitten weighs {1 1/2} pounds. A dog weighs {1 2/3} times as much."
     }
    ],
    "ask": "How many pounds does the dog weigh?",
    "key": "2 1/2",
    "unit": "pounds",
    "traps": [
     {
      "v": "1 1/3",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 1/6",
      "why": "You added. \"{1 2/3} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {1 1/2} × {1 2/3}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 2 × 3 = 6. The product is {15/6}. As a mixed number: {2 3/6} = {2 1/2} pounds.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   },
   {
    "id": "W2-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Tess hiked {2 2/3} miles on Saturday. On Sunday, Tess hiked {2 1/2} times as far."
     }
    ],
    "ask": "How many miles did Tess hike on Sunday?",
    "key": "6 2/3",
    "unit": "miles",
    "traps": [
     {
      "v": "4 1/3",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({2/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 1/6",
      "why": "You added. \"{2 1/2} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {2 2/3} × {2 1/2}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 8 × 5 = 40. Multiply the denominators: 3 × 2 = 6. The product is {40/6}. As a mixed number: {6 4/6} = {6 2/3} miles.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      2,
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
  "W2-13": [
   {
    "id": "W2-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Vera spent {2 1/3} hours painting last week. This week, Vera spent {2/3} of that time painting."
     }
    ],
    "ask": "How many hours did Vera spend painting this week?",
    "key": "1 5/9",
    "unit": "hours",
    "traps": [
     {
      "v": "2 2/9",
      "why": "You found {2/3} of the fraction part only, and kept the 2. Change {2 1/3} to an improper fraction first."
     },
     {
      "v": "1 1/3",
      "why": "You found {2/3} of the whole number 2 only. Use all of {2 1/3}."
     },
     {
      "v": "7/9",
      "why": "You found the part that is left. The question asks about {2/3} of {2 1/3}."
     }
    ],
    "hint": "Find {2/3} of {2 1/3}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/3} of {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. {2/3} × {7/3}: Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 3 × 3 = 9. The product is {14/9}. As a mixed number: {1 5/9} hours.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 2,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "W2-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Yara made {3 1/2} quarts of lemonade. Yara served {2/3} of the lemonade at a picnic."
     }
    ],
    "ask": "How many quarts of lemonade did Yara serve?",
    "key": "2 1/3",
    "unit": "quarts",
    "traps": [
     {
      "v": "3 2/6",
      "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 1/2} to an improper fraction first."
     },
     {
      "v": "2",
      "why": "You found {2/3} of the whole number 3 only. Use all of {3 1/2}."
     },
     {
      "v": "1 1/6",
      "why": "You found the part that is left. The question asks about {2/3} of {3 1/2}."
     }
    ],
    "hint": "Find {2/3} of {3 1/2}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/3} of {3 1/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. {2/3} × {7/2}: Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 3 × 2 = 6. The product is {14/6}. As a mixed number: {2 2/6} = {2 1/3} quarts.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 3,
     "n": 1,
     "d": 2
    }
   }
  ],
  "W2-14": [
   {
    "id": "W2-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a chalkboard."
     },
     {
      "rect": {
       "w": "{1 1/3} ft",
       "h": "{1 1/4} ft",
       "wv": 1.3333333333333333,
       "hv": 1.25
      }
     }
    ],
    "ask": "What is the area of the chalkboard in square feet?",
    "key": "1 2/3",
    "unit": "square feet",
    "traps": [
     {
      "v": "1 1/12",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 1/6",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "2 7/12",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1 1/3} × {1 1/4}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 3 × 4 = 12. The product is {20/12}. As a mixed number: {1 8/12} = {1 2/3} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      1,
      4
     ]
    }
   },
   {
    "id": "W2-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a garden bed."
     },
     {
      "rect": {
       "w": "{2 1/3} m",
       "h": "{1 1/3} m",
       "wv": 2.3333333333333335,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the garden bed in square meters?",
    "key": "3 1/9",
    "unit": "square meters",
    "traps": [
     {
      "v": "2 1/9",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "7 1/3",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "3 2/3",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {2 1/3} × {1 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 7 × 4 = 28. Multiply the denominators: 3 × 3 = 9. The product is {28/9}. As a mixed number: {3 1/9} square meters.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ],
  "W2-15": [
   {
    "id": "W2-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Nico's class picked {2 1/3} baskets of strawberries. Raj's class picked {1 1/2} times as many baskets."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "2 1/3",
     "1 1/2"
    ],
    "eqp": null,
    "key": "{7/3} × {3/2}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {2 1/3} and {1 1/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. So you multiply {7/3} × {3/2}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "W2-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Sofi filled {1 2/3} buckets with sand. Una filled {1 1/3} times as many buckets."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 2/3",
     "1 1/3"
    ],
    "eqp": null,
    "key": "{5/3} × {4/3}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {1 2/3} and {1 1/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. So you multiply {5/3} × {4/3}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      2,
      3
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ],
  "W2-16": [
   {
    "id": "W2-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Wren used {1 1/2} rolls of tape to wrap gifts. Yuki used {2 1/3} times as many rolls."
     }
    ],
    "ask": "How many rolls of tape did Yuki use?",
    "key": "3 1/2",
    "unit": "rolls",
    "traps": [
     {
      "v": "2 1/6",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 5/6",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{1 1/2} × {2 1/3}: Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 2 × 3 = 6. The product is {21/6}. As a mixed number: {3 3/6} = {3 1/2} rolls.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      2,
      1,
      3
     ]
    }
   },
   {
    "id": "W2-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Hugo's family ate {1 1/3} pizzas at a party. Iris's family ate {2 1/2} times as many pizzas."
     }
    ],
    "ask": "How many pizzas did Iris's family eat?",
    "key": "3 1/3",
    "unit": "pizzas",
    "traps": [
     {
      "v": "2 1/6",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 5/6",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{1 1/3} × {2 1/2}: Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 4 × 5 = 20. Multiply the denominators: 3 × 2 = 6. The product is {20/6}. As a mixed number: {3 2/6} = {3 1/3} pizzas.",
    "check": {
     "kind": "mm",
     "a": [
      1,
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
  ]
 },
 "P": {
  "P-01": [
   {
    "id": "P-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/2}",
       "h": "{4/5}",
       "wv": 0.5,
       "hv": 0.8
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{5/8}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{4/7}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{5/7}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{4/10}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {1/2} × {4/5}. Multiply the numerators: 1 × 4 = 4. Multiply the denominators: 2 × 5 = 10. The product is {4/10}. In simplest form: {4/10} = {2/5}. So the area is {4/10} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 2,
     "c": 4,
     "d": 5
    }
   },
   {
    "id": "P-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/3}",
       "h": "{1/4}",
       "wv": 0.3333333333333333,
       "hv": 0.25
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{1/7}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{4/3}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{2/7}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{1/12}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {1/3} × {1/4}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 3 × 4 = 12. The product is {1/12}. So the area is {1/12} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 3,
     "c": 1,
     "d": 4
    }
   }
  ],
  "P-02": [
   {
    "id": "P-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Omar worked on a puzzle for {5 4/5} hours. Omar spent {1/3} of the time on the border."
     }
    ],
    "ask": "How many hours did Omar spend on the border?",
    "choices": [
     {
      "t": "{6 2/15}",
      "why": "You added. To find {1/3} of {5 4/5}, multiply."
     },
     {
      "t": "{5 4/15}",
      "why": "You found {1/3} of the fraction part only, and kept the 5. Change {5 4/5} to an improper fraction first. Then multiply."
     },
     {
      "t": "{1 2/3}",
      "why": "You found {1/3} of the whole number 5 only. Use all of {5 4/5}: change it to an improper fraction."
     },
     {
      "t": "{1 14/15}"
     }
    ],
    "answer": 3,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {1/3} of {5 4/5}. Change {5 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 5 = 25. Then add the numerator: 25 + 4 = 29. So {5 4/5} = {29/5}. {1/3} × {29/5}: Multiply the numerators: 1 × 29 = 29. Multiply the denominators: 3 × 5 = 15. The product is {29/15}. As a mixed number: {1 14/15}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 3,
     "w": 5,
     "n": 4,
     "d": 5
    }
   },
   {
    "id": "P-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Quinn picked {5 1/2} pounds of apples. Quinn used {1/3} of the apples to make applesauce."
     }
    ],
    "ask": "How many pounds of apples did Quinn use?",
    "choices": [
     {
      "t": "{5 5/6}",
      "why": "You added. To find {1/3} of {5 1/2}, multiply."
     },
     {
      "t": "{1 5/6}"
     },
     {
      "t": "{1 2/3}",
      "why": "You found {1/3} of the whole number 5 only. Use all of {5 1/2}: change it to an improper fraction."
     },
     {
      "t": "{5 1/6}",
      "why": "You found {1/3} of the fraction part only, and kept the 5. Change {5 1/2} to an improper fraction first. Then multiply."
     }
    ],
    "answer": 1,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {1/3} of {5 1/2}. Change {5 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 5 = 10. Then add the numerator: 10 + 1 = 11. So {5 1/2} = {11/2}. {1/3} × {11/2}: Multiply the numerators: 1 × 11 = 11. Multiply the denominators: 3 × 2 = 6. The product is {11/6}. As a mixed number: {1 5/6}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 3,
     "w": 5,
     "n": 1,
     "d": 2
    }
   }
  ],
  "P-03": [
   {
    "id": "P-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "A bean plant is {2 1/2} feet tall. A sunflower is {1 1/3} times as tall."
     }
    ],
    "ask": "Select all the equations that model how many feet tall the sunflower is.",
    "choices": [
     {
      "t": "{2 1/2} × {1 1/3} = {3 1/3}"
     },
     {
      "t": "{5/2} × {4/3} = {20/6}"
     },
     {
      "t": "{2 1/2} × {1 1/3} = {3 5/6}",
      "why": "That equation's answer, {3 5/6}, is {2 1/2} + {1 1/3}: it adds. \"Times as tall\" means multiply, not add."
     },
     {
      "t": "{2 1/2} × {1 1/3} = {2 1/6}",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{4/2} × {4/3} = {16/6}",
      "why": "{2 1/2} is not {4/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 2 + 1 = 5."
     }
    ],
    "answer": [
     0,
     1
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 5 × 4 = 20. Multiply the denominators: 2 × 3 = 6. The product is {20/6}. As a mixed number: {3 2/6} = {3 1/3}. So {5/2} × {4/3} = {20/6} and {2 1/2} × {1 1/3} = {3 1/3} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   },
   {
    "id": "P-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Vera jogged {2 1/2} miles on Monday. On Friday, Vera jogged {1 1/4} times as far."
     }
    ],
    "ask": "Select all the equations that model how many miles Vera jogged on Friday.",
    "choices": [
     {
      "t": "{2 1/2} × {1 1/4} = {2 1/8}",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{4/2} × {5/4} = {20/8}",
      "why": "{2 1/2} is not {4/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 2 + 1 = 5."
     },
     {
      "t": "{2 1/2} × {1 1/4} = {3 3/4}",
      "why": "That equation's answer, {3 3/4}, is {2 1/2} + {1 1/4}: it adds. \"Times as far\" means multiply, not add."
     },
     {
      "t": "{2 1/2} × {1 1/4} = {3 1/8}"
     },
     {
      "t": "{5/2} × {5/4} = {25/8}"
     }
    ],
    "answer": [
     3,
     4
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 5 × 5 = 25. Multiply the denominators: 2 × 4 = 8. The product is {25/8}. As a mixed number: {3 1/8}. So {5/2} × {5/4} = {25/8} and {2 1/2} × {1 1/4} = {3 1/8} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      4
     ]
    }
   }
  ],
  "P-04": [
   {
    "id": "P-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular stage measures {4 1/3} meters long and {2 1/3} meters wide."
     }
    ],
    "ask": "What is the area of the stage in square meters?",
    "choices": [
     {
      "t": "{10 1/9}"
     },
     {
      "t": "{6 2/3}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{8 1/9}",
      "why": "You multiplied the whole numbers (4 × 2) and the fractions ({1/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{13 1/3}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     }
    ],
    "answer": 0,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {4 1/3} × {2 1/3}. Change {4 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 1 = 13. So {4 1/3} = {13/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 13 × 7 = 91. Multiply the denominators: 3 × 3 = 9. The product is {91/9}. As a mixed number: {10 1/9}. The area is {10 1/9} square meters.",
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
      3
     ]
    }
   },
   {
    "id": "P-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular dog park measures {4 2/3} yards long and {3 3/4} yards wide."
     }
    ],
    "ask": "What is the area of the dog park in square yards?",
    "choices": [
     {
      "t": "{8 5/12}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{17 1/2}"
     },
     {
      "t": "{16 5/6}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{12 1/2}",
      "why": "You multiplied the whole numbers (4 × 3) and the fractions ({2/3} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {4 2/3} × {3 3/4}. Change {4 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 2 = 14. So {4 2/3} = {14/3}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Multiply the numerators: 14 × 15 = 210. Multiply the denominators: 3 × 4 = 12. The product is {210/12}. As a mixed number: {17 6/12} = {17 1/2}. The area is {17 1/2} square yards.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      2,
      3
     ],
     "b": [
      3,
      3,
      4
     ]
    }
   }
  ],
  "P-05": [
   {
    "id": "P-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{5 1/2} × {1/3} = □"
     }
    ],
    "ask": "",
    "key": "1 5/6",
    "traps": [
     {
      "v": "5 1/6",
      "why": "You multiplied only the fraction part of {5 1/2} and kept the 5. Change {5 1/2} to an improper fraction first."
     },
     {
      "v": "1 2/3",
      "why": "You multiplied only the whole number part of {5 1/2}. Change all of {5 1/2} to an improper fraction."
     },
     {
      "v": "5 5/6",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {5 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 5 = 10. Then add the numerator: 10 + 1 = 11. So {5 1/2} = {11/2}. Multiply the numerators: 11 × 1 = 11. Multiply the denominators: 2 × 3 = 6. The product is {11/6}. As a mixed number: {1 5/6}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 3,
     "w": 5,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "P-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{3 3/5} × {2/3} = □"
     }
    ],
    "ask": "",
    "key": "2 2/5",
    "traps": [
     {
      "v": "3 6/15",
      "why": "You multiplied only the fraction part of {3 3/5} and kept the 3. Change {3 3/5} to an improper fraction first."
     },
     {
      "v": "2",
      "why": "You multiplied only the whole number part of {3 3/5}. Change all of {3 3/5} to an improper fraction."
     },
     {
      "v": "4 4/15",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {3 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 3 = 18. So {3 3/5} = {18/5}. Multiply the numerators: 18 × 2 = 36. Multiply the denominators: 5 × 3 = 15. The product is {36/15}. As a mixed number: {2 6/15} = {2 2/5}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 3,
     "n": 3,
     "d": 5
    }
   }
  ],
  "P-06": [
   {
    "id": "P-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "5 × {2 1/3} = □"
     }
    ],
    "ask": "",
    "key": "11 2/3",
    "traps": [
     {
      "v": "10 1/3",
      "why": "You multiplied the whole number 2 by 5, but not the fraction {1/3}. Multiply all of {2 1/3}."
     },
     {
      "v": "7 1/3",
      "why": "You added 5. Multiply by 5 instead."
     },
     {
      "v": "2 1/3",
      "why": "Your answer is {2 1/3}, the number you started with. Multiply only the numerator by 5, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 5 as {5/1}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 5 × 7 = 35. Multiply the denominators: 1 × 3 = 3. The product is {35/3}. As a mixed number: {11 2/3}.",
    "check": {
     "kind": "wm",
     "k": 5,
     "w": 2,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "P-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "3 × {1 1/5} = □"
     }
    ],
    "ask": "",
    "key": "3 3/5",
    "traps": [
     {
      "v": "3 1/5",
      "why": "You multiplied the whole number 1 by 3, but not the fraction {1/5}. Multiply all of {1 1/5}."
     },
     {
      "v": "4 1/5",
      "why": "You added 3. Multiply by 3 instead."
     },
     {
      "v": "1 1/5",
      "why": "Your answer is {1 1/5}, the number you started with. Multiply only the numerator by 3, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 3 as {3/1}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Multiply the numerators: 3 × 6 = 18. Multiply the denominators: 1 × 5 = 5. The product is {18/5}. As a mixed number: {3 3/5}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 1,
     "n": 1,
     "d": 5
    }
   }
  ],
  "P-07": [
   {
    "id": "P-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 2/3} × {3 4/5} = □"
     }
    ],
    "ask": "",
    "key": "10 2/15",
    "traps": [
     {
      "v": "6 8/15",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({2/3} × {4/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "6 7/15",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Change {3 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 4 = 19. So {3 4/5} = {19/5}. Multiply the numerators: 8 × 19 = 152. Multiply the denominators: 3 × 5 = 15. The product is {152/15}. As a mixed number: {10 2/15}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      2,
      3
     ],
     "b": [
      3,
      4,
      5
     ]
    }
   },
   {
    "id": "P-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1 1/5} × {2 1/5} = □"
     }
    ],
    "ask": "",
    "key": "2 16/25",
    "traps": [
     {
      "v": "2 1/25",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/5} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 2/5",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Change {2 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 1 = 11. So {2 1/5} = {11/5}. Multiply the numerators: 6 × 11 = 66. Multiply the denominators: 5 × 5 = 25. The product is {66/25}. As a mixed number: {2 16/25}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      5
     ],
     "b": [
      2,
      1,
      5
     ]
    }
   }
  ],
  "P-08": [
   {
    "id": "P-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a serving tray."
     },
     {
      "rect": {
       "w": "{2/3} ft",
       "h": "{1 2/3} ft",
       "wv": 0.6666666666666666,
       "hv": 1.6666666666666667
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the serving tray.",
    "eqf": [
     "2/3",
     "1 2/3"
    ],
    "eqp": null,
    "key": "{2/3} × {5/3}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {2/3} and {1 2/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. So you multiply {2/3} × {5/3}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 1,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "P-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a desk."
     },
     {
      "rect": {
       "w": "{2/5} m",
       "h": "{1 1/2} m",
       "wv": 0.4,
       "hv": 1.5
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the desk.",
    "eqf": [
     "2/5",
     "1 1/2"
    ],
    "eqp": null,
    "key": "{2/5} × {3/2}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {2/5} and {1 1/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. So you multiply {2/5} × {3/2}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 1,
     "n": 1,
     "d": 2
    }
   }
  ],
  "P-09": [
   {
    "id": "P-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a garden bed."
     },
     {
      "rect": {
       "w": "{1/2} yd",
       "h": "{1 1/3} yd",
       "wv": 0.5,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the top of the garden bed in square yards?",
    "key": "2/3",
    "unit": "square yards",
    "traps": [
     {
      "v": "1/2",
      "why": "You multiplied {1/2} by 1 only. Use all of {1 1/3}: change it to an improper fraction."
     },
     {
      "v": "1 5/6",
      "why": "You added {1/2} and {1 1/3}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/2} × {1 1/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 1 × 4 = 4. Multiply the denominators: 2 × 3 = 6. The product is {4/6}. In simplest form: {4/6} = {2/3}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 2,
     "w": 1,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "P-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a cutting board."
     },
     {
      "rect": {
       "w": "{1/5} ft",
       "h": "{1 1/4} ft",
       "wv": 0.2,
       "hv": 1.25
      }
     }
    ],
    "ask": "What is the area of the top of the cutting board in square feet?",
    "key": "1/4",
    "unit": "square feet",
    "traps": [
     {
      "v": "1/5",
      "why": "You multiplied {1/5} by 1 only. Use all of {1 1/4}: change it to an improper fraction."
     },
     {
      "v": "1 9/20",
      "why": "You added {1/5} and {1 1/4}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/5} × {1 1/4}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 1 × 5 = 5. Multiply the denominators: 5 × 4 = 20. The product is {5/20}. In simplest form: {5/20} = {1/4}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 5,
     "w": 1,
     "n": 1,
     "d": 4
    }
   }
  ],
  "P-10": [
   {
    "id": "P-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Vito pours {2 1/2} liters of water into each of 3 buckets."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many liters of water Vito pours in all.",
    "eqf": [
     "2 1/2",
     "3"
    ],
    "eqp": null,
    "key": "{5/2} × {3/1}",
    "traps": [],
    "hint": "The same amount 3 times: multiply {2 1/2} by 3.",
    "explain": "The same amount, 3 times: multiply. The two numbers are {2 1/2} and 3. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Write 3 as {3/1}. So you multiply {5/2} × {3/1}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "P-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Ezra feeds the ducks {1 1/3} cups of corn each day for 4 days."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many cups of corn Ezra feeds the ducks.",
    "eqf": [
     "1 1/3",
     "4"
    ],
    "eqp": null,
    "key": "{4/3} × {4/1}",
    "traps": [],
    "hint": "The same amount 4 times: multiply {1 1/3} by 4.",
    "explain": "The same amount, 4 times: multiply. The two numbers are {1 1/3} and 4. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Write 4 as {4/1}. So you multiply {4/3} × {4/1}.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 1,
     "n": 1,
     "d": 3
    }
   }
  ],
  "P-11": [
   {
    "id": "P-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Gus uses {1 1/3} cups of milk in each batch of muffins. Gus makes 4 batches."
     }
    ],
    "ask": "How many cups of milk does Gus use?",
    "key": "5 1/3",
    "unit": "cups",
    "traps": [
     {
      "v": "4 1/3",
      "why": "You multiplied the 1 by 4, but not the {1/3}. Multiply all of {1 1/3}."
     }
    ],
    "hint": "The same amount 4 times: multiply {1 1/3} by 4.",
    "explain": "Multiply {1 1/3} by 4. Write 4 as {4/1}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 4 × 4 = 16. Multiply the denominators: 3 × 1 = 3. The product is {16/3}. As a mixed number: {5 1/3} cups.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 1,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "P-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Each bag of rice at a store weighs {2 1/2} pounds. The store has 3 bags."
     }
    ],
    "ask": "How many pounds of rice does the store have?",
    "key": "7 1/2",
    "unit": "pounds",
    "traps": [
     {
      "v": "6 1/2",
      "why": "You multiplied the 2 by 3, but not the {1/2}. Multiply all of {2 1/2}."
     },
     {
      "v": "5 1/2",
      "why": "You added 3. The same amount 3 times means multiply."
     }
    ],
    "hint": "The same amount 3 times: multiply {2 1/2} by 3.",
    "explain": "Multiply {2 1/2} by 3. Write 3 as {3/1}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 2 × 1 = 2. The product is {15/2}. As a mixed number: {7 1/2} pounds.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 1,
     "d": 2
    }
   }
  ],
  "P-12": [
   {
    "id": "P-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A small pot holds {2 1/3} quarts of soup. A big pot holds {3 1/3} times as much."
     }
    ],
    "ask": "How many quarts of soup does the big pot hold?",
    "key": "7 7/9",
    "unit": "quarts",
    "traps": [
     {
      "v": "6 1/9",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 2/3",
      "why": "You added. \"{3 1/3} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {2 1/3} × {3 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. Multiply the numerators: 7 × 10 = 70. Multiply the denominators: 3 × 3 = 9. The product is {70/9}. As a mixed number: {7 7/9} quarts.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      3,
      1,
      3
     ]
    }
   },
   {
    "id": "P-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A baby giraffe is {1 1/5} feet tall. Its mother is {1 3/4} times as tall."
     }
    ],
    "ask": "How many feet tall is the mother giraffe?",
    "key": "2 1/10",
    "unit": "feet",
    "traps": [
     {
      "v": "1 3/20",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/5} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "2 19/20",
      "why": "You added. \"{1 3/4} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {1 1/5} × {1 3/4}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 6 × 7 = 42. Multiply the denominators: 5 × 4 = 20. The product is {42/20}. As a mixed number: {2 2/20} = {2 1/10} feet.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      5
     ],
     "b": [
      1,
      3,
      4
     ]
    }
   }
  ],
  "P-13": [
   {
    "id": "P-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A rope is {3 1/3} yards long. Rhea cuts off {2/3} of the rope."
     }
    ],
    "ask": "How many yards of rope does Rhea cut off?",
    "key": "2 2/9",
    "unit": "yards",
    "traps": [
     {
      "v": "3 2/9",
      "why": "You found {2/3} of the fraction part only, and kept the 3. Change {3 1/3} to an improper fraction first."
     },
     {
      "v": "2",
      "why": "You found {2/3} of the whole number 3 only. Use all of {3 1/3}."
     },
     {
      "v": "1 1/9",
      "why": "You found the part that is left. The question asks about {2/3} of {3 1/3}."
     }
    ],
    "hint": "Find {2/3} of {3 1/3}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/3} of {3 1/3}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. {2/3} × {10/3}: Multiply the numerators: 2 × 10 = 20. Multiply the denominators: 3 × 3 = 9. The product is {20/9}. As a mixed number: {2 2/9} yards.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 3,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "P-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Tara has {2 1/3} pounds of grapes. Tara packs {2/5} of the grapes for lunches."
     }
    ],
    "ask": "How many pounds of grapes does Tara pack?",
    "key": "14/15",
    "unit": "pounds",
    "traps": [
     {
      "v": "2 2/15",
      "why": "You found {2/5} of the fraction part only, and kept the 2. Change {2 1/3} to an improper fraction first."
     },
     {
      "v": "4/5",
      "why": "You found {2/5} of the whole number 2 only. Use all of {2 1/3}."
     },
     {
      "v": "1 2/5",
      "why": "You found the part that is left. The question asks about {2/5} of {2 1/3}."
     }
    ],
    "hint": "Find {2/5} of {2 1/3}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/5} of {2 1/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. {2/5} × {7/3}: Multiply the numerators: 2 × 7 = 14. Multiply the denominators: 5 × 3 = 15. The product is {14/15}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 2,
     "n": 1,
     "d": 3
    }
   }
  ],
  "P-14": [
   {
    "id": "P-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a banner."
     },
     {
      "rect": {
       "w": "{1 1/2} ft",
       "h": "{2 4/5} ft",
       "wv": 1.5,
       "hv": 2.8
      }
     }
    ],
    "ask": "What is the area of the banner in square feet?",
    "key": "4 1/5",
    "unit": "square feet",
    "traps": [
     {
      "v": "2 2/5",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {4/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8 3/5",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "4 3/10",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1 1/2} × {2 4/5}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 4 = 14. So {2 4/5} = {14/5}. Multiply the numerators: 3 × 14 = 42. Multiply the denominators: 2 × 5 = 10. The product is {42/10}. As a mixed number: {4 2/10} = {4 1/5} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      2,
      4,
      5
     ]
    }
   },
   {
    "id": "P-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a placemat."
     },
     {
      "rect": {
       "w": "{2 1/2} in.",
       "h": "{2 1/5} in.",
       "wv": 2.5,
       "hv": 2.2
      }
     }
    ],
    "ask": "What is the area of the placemat in square inches?",
    "key": "5 1/2",
    "unit": "square inches",
    "traps": [
     {
      "v": "4 1/10",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/2} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "9 2/5",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "4 7/10",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {2 1/2} × {2 1/5}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {2 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 1 = 11. So {2 1/5} = {11/5}. Multiply the numerators: 5 × 11 = 55. Multiply the denominators: 2 × 5 = 10. The product is {55/10}. As a mixed number: {5 5/10} = {5 1/2} square inches.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      2,
      1,
      5
     ]
    }
   }
  ],
  "P-15": [
   {
    "id": "P-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Omar's team drank {1 1/2} jugs of water at practice. Priya's team drank {1 2/3} times as many jugs."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/2",
     "1 2/3"
    ],
    "eqp": null,
    "key": "{3/2} × {5/3}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/2} and {1 2/3}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. So you multiply {3/2} × {5/3}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   },
   {
    "id": "P-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Quinn used {1 1/3} rolls of tape to wrap gifts. Rosa used {1 3/4} times as many rolls."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/3",
     "1 3/4"
    ],
    "eqp": null,
    "key": "{4/3} × {7/4}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/3} and {1 3/4}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. So you multiply {4/3} × {7/4}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      3,
      4
     ]
    }
   }
  ],
  "P-16": [
   {
    "id": "P-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Tess ran {2 1/2} laps around the track. Uri ran {1 1/2} times as many laps."
     }
    ],
    "ask": "How many laps did Uri run?",
    "key": "3 3/4",
    "unit": "laps",
    "traps": [
     {
      "v": "2 1/4",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{2 1/2} × {1 1/2}: Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 2 × 2 = 4. The product is {15/4}. As a mixed number: {3 3/4} laps.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "P-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Vera's class picked {2 1/3} baskets of strawberries. Wes's class picked {3 1/2} times as many baskets."
     }
    ],
    "ask": "How many baskets of strawberries did Wes's class pick?",
    "key": "8 1/6",
    "unit": "baskets",
    "traps": [
     {
      "v": "6 1/6",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 5/6",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{2 1/3} × {3 1/2}: Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 7 × 7 = 49. Multiply the denominators: 3 × 2 = 6. The product is {49/6}. As a mixed number: {8 1/6} baskets.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   }
  ]
 },
 "P2": {
  "P2-01": [
   {
    "id": "P2-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/2}",
       "h": "{3/5}",
       "wv": 0.5,
       "hv": 0.6
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{5/6}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{3/10}"
     },
     {
      "t": "{3/7}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{4/7}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {1/2} × {3/5}. Multiply the numerators: 1 × 3 = 3. Multiply the denominators: 2 × 5 = 10. The product is {3/10}. So the area is {3/10} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 2,
     "c": 3,
     "d": 5
    }
   },
   {
    "id": "P2-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{3/4}",
       "h": "{1/2}",
       "wv": 0.75,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{3/6}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{3/8}"
     },
     {
      "t": "{4/6}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{6/4}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     }
    ],
    "answer": 1,
    "hint": "Area = length × width. Multiply the numerators. Multiply the denominators.",
    "explain": "Area = length × width = {3/4} × {1/2}. Multiply the numerators: 3 × 1 = 3. Multiply the denominators: 4 × 2 = 8. The product is {3/8}. So the area is {3/8} square unit.",
    "check": {
     "kind": "ff",
     "a": 3,
     "b": 4,
     "c": 1,
     "d": 2
    }
   }
  ],
  "P2-02": [
   {
    "id": "P2-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Ines bought {2 1/2} pounds of clay. Ines used {3/4} of the clay to make a bowl."
     }
    ],
    "ask": "How many pounds of clay did Ines use?",
    "choices": [
     {
      "t": "{2 3/8}",
      "why": "You found {3/4} of the fraction part only, and kept the 2. Change {2 1/2} to an improper fraction first. Then multiply."
     },
     {
      "t": "{1 1/2}",
      "why": "You found {3/4} of the whole number 2 only. Use all of {2 1/2}: change it to an improper fraction."
     },
     {
      "t": "{3 1/4}",
      "why": "You added. To find {3/4} of {2 1/2}, multiply."
     },
     {
      "t": "{1 7/8}"
     }
    ],
    "answer": 3,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {3/4} of {2 1/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. {3/4} × {5/2}: Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 4 × 2 = 8. The product is {15/8}. As a mixed number: {1 7/8}.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 2,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "P2-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Lila filled a jug with {2 2/3} liters of water. Lila poured {2/3} of the water into a fish tank."
     }
    ],
    "ask": "How many liters of water did Lila pour into the fish tank?",
    "choices": [
     {
      "t": "{1 1/3}",
      "why": "You found {2/3} of the whole number 2 only. Use all of {2 2/3}: change it to an improper fraction."
     },
     {
      "t": "{1 7/9}"
     },
     {
      "t": "{3 1/3}",
      "why": "You added. To find {2/3} of {2 2/3}, multiply."
     },
     {
      "t": "{2 4/9}",
      "why": "You found {2/3} of the fraction part only, and kept the 2. Change {2 2/3} to an improper fraction first. Then multiply."
     }
    ],
    "answer": 1,
    "hint": "To find a fraction of a mixed number, change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Find {2/3} of {2 2/3}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. {2/3} × {8/3}: Multiply the numerators: 2 × 8 = 16. Multiply the denominators: 3 × 3 = 9. The product is {16/9}. As a mixed number: {1 7/9}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 2,
     "n": 2,
     "d": 3
    }
   }
  ],
  "P2-03": [
   {
    "id": "P2-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "A small bucket holds {1 1/3} gallons of water. A big bucket holds {1 1/5} times as much."
     }
    ],
    "ask": "Select all the equations that model how many gallons the big bucket holds.",
    "choices": [
     {
      "t": "{1 1/3} × {1 1/5} = {1 3/5}"
     },
     {
      "t": "{3/3} × {6/5} = {18/15}",
      "why": "{1 1/3} is not {3/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 1 + 1 = 4."
     },
     {
      "t": "{1 1/3} × {1 1/5} = {1 1/15}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/3} × {1/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{1 1/3} × {1 1/5} = {2 8/15}",
      "why": "That equation's answer, {2 8/15}, is {1 1/3} + {1 1/5}: it adds. \"Times as much\" means multiply, not add."
     },
     {
      "t": "{4/3} × {6/5} = {24/15}"
     }
    ],
    "answer": [
     0,
     4
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Multiply the numerators: 4 × 6 = 24. Multiply the denominators: 3 × 5 = 15. The product is {24/15}. As a mixed number: {1 9/15} = {1 3/5}. So {4/3} × {6/5} = {24/15} and {1 1/3} × {1 1/5} = {1 3/5} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      1,
      1,
      5
     ]
    }
   },
   {
    "id": "P2-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Rhea practiced the drums for {1 1/2} hours on Saturday. On Sunday, Rhea practiced {1 2/3} times as long."
     }
    ],
    "ask": "Select all the equations that model how many hours Rhea practiced on Sunday.",
    "choices": [
     {
      "t": "{2/2} × {5/3} = {10/6}",
      "why": "{1 1/2} is not {2/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 1 + 1 = 3."
     },
     {
      "t": "{3/2} × {5/3} = {15/6}"
     },
     {
      "t": "{1 1/2} × {1 2/3} = {1 1/3}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{1 1/2} × {1 2/3} = {2 1/2}"
     },
     {
      "t": "{1 1/2} × {1 2/3} = {3 1/6}",
      "why": "That equation's answer, {3 1/6}, is {1 1/2} + {1 2/3}: it adds. \"Times as long\" means multiply, not add."
     }
    ],
    "answer": [
     1,
     3
    ],
    "hint": "Two equations are right. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 3 × 5 = 15. Multiply the denominators: 2 × 3 = 6. The product is {15/6}. As a mixed number: {2 3/6} = {2 1/2}. So {3/2} × {5/3} = {15/6} and {1 1/2} × {1 2/3} = {2 1/2} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   }
  ],
  "P2-04": [
   {
    "id": "P2-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular patio measures {4 1/2} feet long and {3 2/3} feet wide."
     }
    ],
    "ask": "What is the area of the patio in square feet?",
    "choices": [
     {
      "t": "{12 1/3}",
      "why": "You multiplied the whole numbers (4 × 3) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{8 1/6}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{16 1/3}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{16 1/2}"
     }
    ],
    "answer": 3,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {4 1/2} × {3 2/3}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Multiply the numerators: 9 × 11 = 99. Multiply the denominators: 2 × 3 = 6. The product is {99/6}. As a mixed number: {16 3/6} = {16 1/2}. The area is {16 1/2} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      1,
      2
     ],
     "b": [
      3,
      2,
      3
     ]
    }
   },
   {
    "id": "P2-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular play area measures {3 2/3} yards long and {1 1/4} yards wide."
     }
    ],
    "ask": "What is the area of the play area in square yards?",
    "choices": [
     {
      "t": "{9 5/6}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{3 1/6}",
      "why": "You multiplied the whole numbers (3 × 1) and the fractions ({2/3} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{4 7/12}"
     },
     {
      "t": "{4 11/12}",
      "why": "You added the length and the width. To find the area, multiply them."
     }
    ],
    "answer": 2,
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = length × width = {3 2/3} × {1 1/4}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Multiply the numerators: 11 × 5 = 55. Multiply the denominators: 3 × 4 = 12. The product is {55/12}. As a mixed number: {4 7/12}. The area is {4 7/12} square yards.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      2,
      3
     ],
     "b": [
      1,
      1,
      4
     ]
    }
   }
  ],
  "P2-05": [
   {
    "id": "P2-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2/3} × {5 2/3} = □"
     }
    ],
    "ask": "",
    "key": "3 7/9",
    "traps": [
     {
      "v": "5 4/9",
      "why": "You multiplied only the fraction part of {5 2/3} and kept the 5. Change {5 2/3} to an improper fraction first."
     },
     {
      "v": "3 1/3",
      "why": "You multiplied only the whole number part of {5 2/3}. Change all of {5 2/3} to an improper fraction."
     },
     {
      "v": "6 1/3",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. Multiply the numerators: 2 × 17 = 34. Multiply the denominators: 3 × 3 = 9. The product is {34/9}. As a mixed number: {3 7/9}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 5,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "P2-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2/3} × {4 3/4} = □"
     }
    ],
    "ask": "",
    "key": "3 1/6",
    "traps": [
     {
      "v": "4 6/12",
      "why": "You multiplied only the fraction part of {4 3/4} and kept the 4. Change {4 3/4} to an improper fraction first."
     },
     {
      "v": "2 2/3",
      "why": "You multiplied only the whole number part of {4 3/4}. Change all of {4 3/4} to an improper fraction."
     },
     {
      "v": "5 5/12",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "hint": "Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {4 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 4 = 16. Then add the numerator: 16 + 3 = 19. So {4 3/4} = {19/4}. Multiply the numerators: 2 × 19 = 38. Multiply the denominators: 3 × 4 = 12. The product is {38/12}. As a mixed number: {3 2/12} = {3 1/6}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 4,
     "n": 3,
     "d": 4
    }
   }
  ],
  "P2-06": [
   {
    "id": "P2-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{3 1/5} × 4 = □"
     }
    ],
    "ask": "",
    "key": "12 4/5",
    "traps": [
     {
      "v": "12 1/5",
      "why": "You multiplied the whole number 3 by 4, but not the fraction {1/5}. Multiply all of {3 1/5}."
     },
     {
      "v": "7 1/5",
      "why": "You added 4. Multiply by 4 instead."
     },
     {
      "v": "3 1/5",
      "why": "Your answer is {3 1/5}, the number you started with. Multiply only the numerator by 4, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 4 as {4/1}. Change {3 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 1 = 16. So {3 1/5} = {16/5}. Multiply the numerators: 16 × 4 = 64. Multiply the denominators: 5 × 1 = 5. The product is {64/5}. As a mixed number: {12 4/5}.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 3,
     "n": 1,
     "d": 5
    }
   },
   {
    "id": "P2-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 2/5} × 4 = □"
     }
    ],
    "ask": "",
    "key": "9 3/5",
    "traps": [
     {
      "v": "8 2/5",
      "why": "You multiplied the whole number 2 by 4, but not the fraction {2/5}. Multiply all of {2 2/5}."
     },
     {
      "v": "6 2/5",
      "why": "You added 4. Multiply by 4 instead."
     },
     {
      "v": "2 2/5",
      "why": "Your answer is {2 2/5}, the number you started with. Multiply only the numerator by 4, not the denominator."
     }
    ],
    "hint": "Write the whole number over 1. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Write 4 as {4/1}. Change {2 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 2 = 12. So {2 2/5} = {12/5}. Multiply the numerators: 12 × 4 = 48. Multiply the denominators: 5 × 1 = 5. The product is {48/5}. As a mixed number: {9 3/5}.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 2,
     "n": 2,
     "d": 5
    }
   }
  ],
  "P2-07": [
   {
    "id": "P2-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{4 1/2} × {1 1/2} = □"
     }
    ],
    "ask": "",
    "key": "6 3/4",
    "traps": [
     {
      "v": "4 1/4",
      "why": "You multiplied the whole numbers (4 × 1) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "6",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 9 × 3 = 27. Multiply the denominators: 2 × 2 = 4. The product is {27/4}. As a mixed number: {6 3/4}.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      1,
      2
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "P2-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{4 1/2} × {3 3/5} = □"
     }
    ],
    "ask": "",
    "key": "16 1/5",
    "traps": [
     {
      "v": "12 3/10",
      "why": "You multiplied the whole numbers (4 × 3) and the fractions ({1/2} × {3/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8 1/10",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "hint": "Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {3 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 3 = 18. So {3 3/5} = {18/5}. Multiply the numerators: 9 × 18 = 162. Multiply the denominators: 2 × 5 = 10. The product is {162/10}. As a mixed number: {16 2/10} = {16 1/5}.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      1,
      2
     ],
     "b": [
      3,
      3,
      5
     ]
    }
   }
  ],
  "P2-08": [
   {
    "id": "P2-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a shelf."
     },
     {
      "rect": {
       "w": "{2/5} ft",
       "h": "{1 3/4} ft",
       "wv": 0.4,
       "hv": 1.75
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the shelf.",
    "eqf": [
     "2/5",
     "1 3/4"
    ],
    "eqp": null,
    "key": "{2/5} × {7/4}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {2/5} and {1 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. So you multiply {2/5} × {7/4}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 1,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "P2-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a garden bed."
     },
     {
      "rect": {
       "w": "{3/5} yd",
       "h": "{3 1/2} yd",
       "wv": 0.6,
       "hv": 3.5
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the garden bed.",
    "eqf": [
     "3/5",
     "3 1/2"
    ],
    "eqp": null,
    "key": "{3/5} × {7/2}",
    "traps": [],
    "hint": "Area = length × width. Write the two side lengths. You can change the mixed number to an improper fraction.",
    "explain": "Area = length × width. The two side lengths are {3/5} and {3 1/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. So you multiply {3/5} × {7/2}.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 5,
     "w": 3,
     "n": 1,
     "d": 2
    }
   }
  ],
  "P2-09": [
   {
    "id": "P2-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a window box."
     },
     {
      "rect": {
       "w": "{1/4} m",
       "h": "{3 4/5} m",
       "wv": 0.25,
       "hv": 3.8
      }
     }
    ],
    "ask": "What is the area of the top of the window box in square meters?",
    "key": "19/20",
    "unit": "square meters",
    "traps": [
     {
      "v": "3/4",
      "why": "You multiplied {1/4} by 3 only. Use all of {3 4/5}: change it to an improper fraction."
     },
     {
      "v": "4 1/20",
      "why": "You added {1/4} and {3 4/5}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/4} × {3 4/5}. Change {3 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 4 = 19. So {3 4/5} = {19/5}. Multiply the numerators: 1 × 19 = 19. Multiply the denominators: 4 × 5 = 20. The product is {19/20}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 3,
     "n": 4,
     "d": 5
    }
   },
   {
    "id": "P2-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a serving tray."
     },
     {
      "rect": {
       "w": "{1/4} ft",
       "h": "{1 3/4} ft",
       "wv": 0.25,
       "hv": 1.75
      }
     }
    ],
    "ask": "What is the area of the top of the serving tray in square feet?",
    "key": "7/16",
    "unit": "square feet",
    "traps": [
     {
      "v": "1/4",
      "why": "You multiplied {1/4} by 1 only. Use all of {1 3/4}: change it to an improper fraction."
     },
     {
      "v": "2",
      "why": "You added {1/4} and {1 3/4}. For the area, multiply."
     }
    ],
    "hint": "Area = length × width. Change the mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1/4} × {1 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 1 × 7 = 7. Multiply the denominators: 4 × 4 = 16. The product is {7/16}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 1,
     "n": 3,
     "d": 4
    }
   }
  ],
  "P2-10": [
   {
    "id": "P2-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Wren walks {1 1/5} miles each day for 2 days."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many miles Wren walks in all.",
    "eqf": [
     "1 1/5",
     "2"
    ],
    "eqp": null,
    "key": "{6/5} × {2/1}",
    "traps": [],
    "hint": "The same amount 2 times: multiply {1 1/5} by 2.",
    "explain": "The same amount, 2 times: multiply. The two numbers are {1 1/5} and 2. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Write 2 as {2/1}. So you multiply {6/5} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 1,
     "d": 5
    }
   },
   {
    "id": "P2-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Hugo uses {2 2/3} cups of milk in each batch of muffins. Hugo makes 2 batches."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many cups of milk Hugo uses.",
    "eqf": [
     "2 2/3",
     "2"
    ],
    "eqp": null,
    "key": "{8/3} × {2/1}",
    "traps": [],
    "hint": "The same amount 2 times: multiply {2 2/3} by 2.",
    "explain": "The same amount, 2 times: multiply. The two numbers are {2 2/3} and 2. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Write 2 as {2/1}. So you multiply {8/3} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 2,
     "n": 2,
     "d": 3
    }
   }
  ],
  "P2-11": [
   {
    "id": "P2-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Jada buys 2 ribbons. Each ribbon is {1 1/3} yards long."
     }
    ],
    "ask": "How many yards of ribbon does Jada buy?",
    "key": "2 2/3",
    "unit": "yards",
    "traps": [
     {
      "v": "2 1/3",
      "why": "You multiplied the 1 by 2, but not the {1/3}. Multiply all of {1 1/3}."
     },
     {
      "v": "3 1/3",
      "why": "You added 2. The same amount 2 times means multiply."
     }
    ],
    "hint": "The same amount 2 times: multiply {1 1/3} by 2.",
    "explain": "Multiply {1 1/3} by 2. Write 2 as {2/1}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 4 × 2 = 8. Multiply the denominators: 3 × 1 = 3. The product is {8/3}. As a mixed number: {2 2/3} yards.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 1,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "P2-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Lena pours {2 2/3} liters of water into each of 2 buckets."
     }
    ],
    "ask": "How many liters of water does Lena pour in all?",
    "key": "5 1/3",
    "unit": "liters",
    "traps": [
     {
      "v": "4 2/3",
      "why": "You multiplied the 2 by 2, but not the {2/3}. Multiply all of {2 2/3}."
     }
    ],
    "hint": "The same amount 2 times: multiply {2 2/3} by 2.",
    "explain": "Multiply {2 2/3} by 2. Write 2 as {2/1}. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Multiply the numerators: 8 × 2 = 16. Multiply the denominators: 3 × 1 = 3. The product is {16/3}. As a mixed number: {5 1/3} liters.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 2,
     "n": 2,
     "d": 3
    }
   }
  ],
  "P2-12": [
   {
    "id": "P2-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A tomato plant is {2 1/2} feet tall. A tree is {2 3/4} times as tall."
     }
    ],
    "ask": "How many feet tall is the tree?",
    "key": "6 7/8",
    "unit": "feet",
    "traps": [
     {
      "v": "4 3/8",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/2} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 1/4",
      "why": "You added. \"{2 3/4} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {2 1/2} × {2 3/4}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Multiply the numerators: 5 × 11 = 55. Multiply the denominators: 2 × 4 = 8. The product is {55/8}. As a mixed number: {6 7/8} feet.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      2,
      3,
      4
     ]
    }
   },
   {
    "id": "P2-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "It takes Pearl {3 1/3} hours to ride a bike to the beach. It takes {2 1/2} times as long to walk."
     }
    ],
    "ask": "How many hours does it take Pearl to walk to the beach?",
    "key": "8 1/3",
    "unit": "hours",
    "traps": [
     {
      "v": "6 1/6",
      "why": "You multiplied the whole numbers (3 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 5/6",
      "why": "You added. \"{2 1/2} times as much\" means multiply."
     }
    ],
    "hint": "\"Times as much\" means multiply. Change each mixed number to an improper fraction (denominator × whole number + numerator).",
    "explain": "Multiply: {3 1/3} × {2 1/2}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 10 × 5 = 50. Multiply the denominators: 3 × 2 = 6. The product is {50/6}. As a mixed number: {8 2/6} = {8 1/3} hours.",
    "check": {
     "kind": "mm",
     "a": [
      3,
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
  "P2-13": [
   {
    "id": "P2-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Sana spent {5 2/3} hours at the fair. Sana spent {2/3} of the time on rides."
     }
    ],
    "ask": "How many hours did Sana spend on rides?",
    "key": "3 7/9",
    "unit": "hours",
    "traps": [
     {
      "v": "5 4/9",
      "why": "You found {2/3} of the fraction part only, and kept the 5. Change {5 2/3} to an improper fraction first."
     },
     {
      "v": "3 1/3",
      "why": "You found {2/3} of the whole number 5 only. Use all of {5 2/3}."
     },
     {
      "v": "1 8/9",
      "why": "You found the part that is left. The question asks about {2/3} of {5 2/3}."
     }
    ],
    "hint": "Find {2/3} of {5 2/3}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {2/3} of {5 2/3}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. {2/3} × {17/3}: Multiply the numerators: 2 × 17 = 34. Multiply the denominators: 3 × 3 = 9. The product is {34/9}. As a mixed number: {3 7/9} hours.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 5,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "P2-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A bottle holds {4 1/3} liters of juice. Vito pours {3/4} of the juice into cups."
     }
    ],
    "ask": "How many liters of juice does Vito pour into cups?",
    "key": "3 1/4",
    "unit": "liters",
    "traps": [
     {
      "v": "4 3/12",
      "why": "You found {3/4} of the fraction part only, and kept the 4. Change {4 1/3} to an improper fraction first."
     },
     {
      "v": "3",
      "why": "You found {3/4} of the whole number 4 only. Use all of {4 1/3}."
     },
     {
      "v": "1 1/12",
      "why": "You found the part that is left. The question asks about {3/4} of {4 1/3}."
     }
    ],
    "hint": "Find {3/4} of {4 1/3}: multiply. Change the mixed number to an improper fraction first.",
    "explain": "Find {3/4} of {4 1/3}. Change {4 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 1 = 13. So {4 1/3} = {13/3}. {3/4} × {13/3}: Multiply the numerators: 3 × 13 = 39. Multiply the denominators: 4 × 3 = 12. The product is {39/12}. As a mixed number: {3 3/12} = {3 1/4} liters.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 4,
     "n": 1,
     "d": 3
    }
   }
  ],
  "P2-14": [
   {
    "id": "P2-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a picture frame."
     },
     {
      "rect": {
       "w": "{2 3/4} in.",
       "h": "{1 2/5} in.",
       "wv": 2.75,
       "hv": 1.4
      }
     }
    ],
    "ask": "What is the area of the picture frame in square inches?",
    "key": "3 17/20",
    "unit": "square inches",
    "traps": [
     {
      "v": "2 3/10",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({3/4} × {2/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8 3/10",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "4 3/20",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {2 3/4} × {1 2/5}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Change {1 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 2 = 7. So {1 2/5} = {7/5}. Multiply the numerators: 11 × 7 = 77. Multiply the denominators: 4 × 5 = 20. The product is {77/20}. As a mixed number: {3 17/20} square inches.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      3,
      4
     ],
     "b": [
      1,
      2,
      5
     ]
    }
   },
   {
    "id": "P2-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a window."
     },
     {
      "rect": {
       "w": "{1 1/4} ft",
       "h": "{3 3/4} ft",
       "wv": 1.25,
       "hv": 3.75
      }
     }
    ],
    "ask": "What is the area of the window in square feet?",
    "key": "4 11/16",
    "unit": "square feet",
    "traps": [
     {
      "v": "3 3/16",
      "why": "You multiplied the whole numbers (1 × 3) and the fractions ({1/4} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "10",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "5",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "hint": "Area = length × width. Change each mixed number to an improper fraction (denominator × whole number + numerator). Then multiply.",
    "explain": "Area = {1 1/4} × {3 3/4}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Multiply the numerators: 5 × 15 = 75. Multiply the denominators: 4 × 4 = 16. The product is {75/16}. As a mixed number: {4 11/16} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      4
     ],
     "b": [
      3,
      3,
      4
     ]
    }
   }
  ],
  "P2-15": [
   {
    "id": "P2-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Ines's family ate {1 1/4} pizzas at a party. Kai's family ate {2 3/4} times as many pizzas."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/4",
     "2 3/4"
    ],
    "eqp": null,
    "key": "{5/4} × {11/4}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/4} and {2 3/4}. Change {1 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 1 = 5. So {1 1/4} = {5/4}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. So you multiply {5/4} × {11/4}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      4
     ],
     "b": [
      2,
      3,
      4
     ]
    }
   },
   {
    "id": "P2-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Lila ran {3 1/3} laps around the track. Mateo ran {1 2/3} times as many laps."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "3 1/3",
     "1 2/3"
    ],
    "eqp": null,
    "key": "{10/3} × {5/3}",
    "traps": [],
    "hint": "\"Times as many\" means multiply. Write the two mixed numbers from the story.",
    "explain": "\"Times as many\" means multiply. The two numbers are {3 1/3} and {1 2/3}. Change {3 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 1 = 10. So {3 1/3} = {10/3}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. So you multiply {10/3} × {5/3}.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      1,
      3
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   }
  ],
  "P2-16": [
   {
    "id": "P2-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Nell filled {2 1/3} buckets with sand. Oren filled {2 1/2} times as many buckets."
     }
    ],
    "ask": "How many buckets did Oren fill?",
    "key": "5 5/6",
    "unit": "buckets",
    "traps": [
     {
      "v": "4 1/6",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 5/6",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{2 1/3} × {2 1/2}: Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 3 × 2 = 6. The product is {35/6}. As a mixed number: {5 5/6} buckets.",
    "check": {
     "kind": "mm",
     "a": [
      2,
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
    "id": "P2-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Rhea's team drank {1 1/3} jugs of water at practice. Silas's team drank {2 1/3} times as many jugs."
     }
    ],
    "ask": "How many jugs of water did Silas's team drink?",
    "key": "3 1/9",
    "unit": "jugs",
    "traps": [
     {
      "v": "2 1/9",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 2/3",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "hint": "Multiply the two mixed numbers. Change each one to an improper fraction first (denominator × whole number + numerator).",
    "explain": "{1 1/3} × {2 1/3}: Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Multiply the numerators: 4 × 7 = 28. Multiply the denominators: 3 × 3 = 9. The product is {28/9}. As a mixed number: {3 1/9} jugs.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      3
     ],
     "b": [
      2,
      1,
      3
     ]
    }
   }
  ]
 },
 "R": {
  "R-01": [
   {
    "id": "R-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{3/4}",
       "h": "{1/2}",
       "wv": 0.75,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{4/6}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{3/8}"
     },
     {
      "t": "{3/6}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{6/4}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     }
    ],
    "answer": 1,
    "explain": "Area = length × width = {3/4} × {1/2}. Multiply the numerators: 3 × 1 = 3. Multiply the denominators: 4 × 2 = 8. The product is {3/8}. So the area is {3/8} square unit.",
    "check": {
     "kind": "ff",
     "a": 3,
     "b": 4,
     "c": 1,
     "d": 2
    }
   },
   {
    "id": "R-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/6}",
       "h": "{1/2}",
       "wv": 0.16666666666666666,
       "hv": 0.5
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{2/8}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{2/6}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{1/8}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{1/12}"
     }
    ],
    "answer": 3,
    "explain": "Area = length × width = {1/6} × {1/2}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 6 × 2 = 12. The product is {1/12}. So the area is {1/12} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 6,
     "c": 1,
     "d": 2
    }
   }
  ],
  "R-02": [
   {
    "id": "R-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "A bike trail is {4 2/5} miles long. Lena has ridden {1/6} of the trail."
     }
    ],
    "ask": "How many miles has Lena ridden?",
    "choices": [
     {
      "t": "{11/15}"
     },
     {
      "t": "{4 1/15}",
      "why": "You found {1/6} of the fraction part only, and kept the 4. Change {4 2/5} to an improper fraction first. Then multiply."
     },
     {
      "t": "{2/3}",
      "why": "You found {1/6} of the whole number 4 only. Use all of {4 2/5}: change it to an improper fraction."
     },
     {
      "t": "{4 17/30}",
      "why": "You added. To find {1/6} of {4 2/5}, multiply."
     }
    ],
    "answer": 0,
    "explain": "Find {1/6} of {4 2/5}. Change {4 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 2 = 22. So {4 2/5} = {22/5}. {1/6} × {22/5}: Multiply the numerators: 1 × 22 = 22. Multiply the denominators: 6 × 5 = 30. The product is {22/30}. In simplest form: {22/30} = {11/15}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 6,
     "w": 4,
     "n": 2,
     "d": 5
    }
   },
   {
    "id": "R-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Noor has {7 1/4} cups of flour. Noor uses {1/6} of the flour to make pancakes."
     }
    ],
    "ask": "How many cups of flour does Noor use?",
    "choices": [
     {
      "t": "{1 1/6}",
      "why": "You found {1/6} of the whole number 7 only. Use all of {7 1/4}: change it to an improper fraction."
     },
     {
      "t": "{7 5/12}",
      "why": "You added. To find {1/6} of {7 1/4}, multiply."
     },
     {
      "t": "{7 1/24}",
      "why": "You found {1/6} of the fraction part only, and kept the 7. Change {7 1/4} to an improper fraction first. Then multiply."
     },
     {
      "t": "{1 5/24}"
     }
    ],
    "answer": 3,
    "explain": "Find {1/6} of {7 1/4}. Change {7 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 7 = 28. Then add the numerator: 28 + 1 = 29. So {7 1/4} = {29/4}. {1/6} × {29/4}: Multiply the numerators: 1 × 29 = 29. Multiply the denominators: 6 × 4 = 24. The product is {29/24}. As a mixed number: {1 5/24}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 6,
     "w": 7,
     "n": 1,
     "d": 4
    }
   }
  ],
  "R-03": [
   {
    "id": "R-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Pearl spent {2 1/2} hours building a sandcastle. Pearl's cousin spent {3 1/2} times as long building a bigger one."
     }
    ],
    "ask": "Select all the equations that model how many hours Pearl's cousin spent.",
    "choices": [
     {
      "t": "{2 1/2} × {3 1/2} = {8 3/4}"
     },
     {
      "t": "{4/2} × {7/2} = {28/4}",
      "why": "{2 1/2} is not {4/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 2 + 1 = 5."
     },
     {
      "t": "{5/2} × {7/2} = {35/4}"
     },
     {
      "t": "{2 1/2} × {3 1/2} = 6",
      "why": "That equation's answer, 6, is {2 1/2} + {3 1/2}: it adds. \"Times as long\" means multiply, not add."
     },
     {
      "t": "{2 1/2} × {3 1/2} = {6 1/4}",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": [
     0,
     2
    ],
    "explain": "Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 5 × 7 = 35. Multiply the denominators: 2 × 2 = 4. The product is {35/4}. As a mixed number: {8 3/4}. So {5/2} × {7/2} = {35/4} and {2 1/2} × {3 1/2} = {8 3/4} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   },
   {
    "id": "R-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Sana's puppy weighed {1 1/2} pounds in May. In July, the puppy weighed {3 1/2} times as much."
     }
    ],
    "ask": "Select all the equations that model how many pounds the puppy weighed in July.",
    "choices": [
     {
      "t": "{1 1/2} × {3 1/2} = 5",
      "why": "That equation's answer, 5, is {1 1/2} + {3 1/2}: it adds. \"Times as much\" means multiply, not add."
     },
     {
      "t": "{3/2} × {7/2} = {21/4}"
     },
     {
      "t": "{2/2} × {7/2} = {14/4}",
      "why": "{1 1/2} is not {2/2}. Multiply the denominator times the whole number, then add the numerator: 2 × 1 + 1 = 3."
     },
     {
      "t": "{1 1/2} × {3 1/2} = {3 1/4}",
      "why": "You multiplied the whole numbers (1 × 3) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{1 1/2} × {3 1/2} = {5 1/4}"
     }
    ],
    "answer": [
     1,
     4
    ],
    "explain": "Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 3 × 7 = 21. Multiply the denominators: 2 × 2 = 4. The product is {21/4}. As a mixed number: {5 1/4}. So {3/2} × {7/2} = {21/4} and {1 1/2} × {3 1/2} = {5 1/4} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   }
  ],
  "R-04": [
   {
    "id": "R-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular rug measures {6 2/3} feet long and {3 1/2} feet wide."
     }
    ],
    "ask": "What is the area of the rug in square feet?",
    "choices": [
     {
      "t": "{18 1/3}",
      "why": "You multiplied the whole numbers (6 × 3) and the fractions ({2/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{23 1/3}"
     },
     {
      "t": "{20 1/3}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{10 1/6}",
      "why": "You added the length and the width. To find the area, multiply them."
     }
    ],
    "answer": 1,
    "explain": "Area = length × width = {6 2/3} × {3 1/2}. Change {6 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 6 = 18. Then add the numerator: 18 + 2 = 20. So {6 2/3} = {20/3}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 20 × 7 = 140. Multiply the denominators: 3 × 2 = 6. The product is {140/6}. As a mixed number: {23 2/6} = {23 1/3}. The area is {23 1/3} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      6,
      2,
      3
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   },
   {
    "id": "R-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular swimming pool measures {5 1/3} meters long and {4 2/3} meters wide."
     }
    ],
    "ask": "What is the area of the swimming pool in square meters?",
    "choices": [
     {
      "t": "10",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{24 8/9}"
     },
     {
      "t": "20",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{20 2/9}",
      "why": "You multiplied the whole numbers (5 × 4) and the fractions ({1/3} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": 1,
    "explain": "Area = length × width = {5 1/3} × {4 2/3}. Change {5 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 1 = 16. So {5 1/3} = {16/3}. Change {4 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 4 = 12. Then add the numerator: 12 + 2 = 14. So {4 2/3} = {14/3}. Multiply the numerators: 16 × 14 = 224. Multiply the denominators: 3 × 3 = 9. The product is {224/9}. As a mixed number: {24 8/9}. The area is {24 8/9} square meters.",
    "check": {
     "kind": "mm",
     "a": [
      5,
      1,
      3
     ],
     "b": [
      4,
      2,
      3
     ]
    }
   }
  ],
  "R-05": [
   {
    "id": "R-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{5 1/3} × {1/5} = □"
     }
    ],
    "ask": "",
    "key": "1 1/15",
    "traps": [
     {
      "v": "5 1/15",
      "why": "You multiplied only the fraction part of {5 1/3} and kept the 5. Change {5 1/3} to an improper fraction first."
     },
     {
      "v": "1",
      "why": "You multiplied only the whole number part of {5 1/3}. Change all of {5 1/3} to an improper fraction."
     },
     {
      "v": "5 8/15",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "explain": "Change {5 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 1 = 16. So {5 1/3} = {16/3}. Multiply the numerators: 16 × 1 = 16. Multiply the denominators: 3 × 5 = 15. The product is {16/15}. As a mixed number: {1 1/15}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 5,
     "w": 5,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "R-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{5 1/3} × {2/5} = □"
     }
    ],
    "ask": "",
    "key": "2 2/15",
    "traps": [
     {
      "v": "5 2/15",
      "why": "You multiplied only the fraction part of {5 1/3} and kept the 5. Change {5 1/3} to an improper fraction first."
     },
     {
      "v": "2",
      "why": "You multiplied only the whole number part of {5 1/3}. Change all of {5 1/3} to an improper fraction."
     },
     {
      "v": "5 11/15",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "explain": "Change {5 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 1 = 16. So {5 1/3} = {16/3}. Multiply the numerators: 16 × 2 = 32. Multiply the denominators: 3 × 5 = 15. The product is {32/15}. As a mixed number: {2 2/15}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 5,
     "n": 1,
     "d": 3
    }
   }
  ],
  "R-06": [
   {
    "id": "R-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "3 × {3 1/4} = □"
     }
    ],
    "ask": "",
    "key": "9 3/4",
    "traps": [
     {
      "v": "9 1/4",
      "why": "You multiplied the whole number 3 by 3, but not the fraction {1/4}. Multiply all of {3 1/4}."
     },
     {
      "v": "6 1/4",
      "why": "You added 3. Multiply by 3 instead."
     },
     {
      "v": "3 1/4",
      "why": "Your answer is {3 1/4}, the number you started with. Multiply only the numerator by 3, not the denominator."
     }
    ],
    "explain": "Write 3 as {3/1}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. Multiply the numerators: 3 × 13 = 39. Multiply the denominators: 1 × 4 = 4. The product is {39/4}. As a mixed number: {9 3/4}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 3,
     "n": 1,
     "d": 4
    }
   },
   {
    "id": "R-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "7 × {5 1/2} = □"
     }
    ],
    "ask": "",
    "key": "38 1/2",
    "traps": [
     {
      "v": "35 1/2",
      "why": "You multiplied the whole number 5 by 7, but not the fraction {1/2}. Multiply all of {5 1/2}."
     },
     {
      "v": "12 1/2",
      "why": "You added 7. Multiply by 7 instead."
     },
     {
      "v": "5 1/2",
      "why": "Your answer is {5 1/2}, the number you started with. Multiply only the numerator by 7, not the denominator."
     }
    ],
    "explain": "Write 7 as {7/1}. Change {5 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 5 = 10. Then add the numerator: 10 + 1 = 11. So {5 1/2} = {11/2}. Multiply the numerators: 7 × 11 = 77. Multiply the denominators: 1 × 2 = 2. The product is {77/2}. As a mixed number: {38 1/2}.",
    "check": {
     "kind": "wm",
     "k": 7,
     "w": 5,
     "n": 1,
     "d": 2
    }
   }
  ],
  "R-07": [
   {
    "id": "R-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 6/7} × {1 1/3} = □"
     }
    ],
    "ask": "",
    "key": "3 17/21",
    "traps": [
     {
      "v": "2 2/7",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({6/7} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 4/21",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "explain": "Change {2 6/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 2 = 14. Then add the numerator: 14 + 6 = 20. So {2 6/7} = {20/7}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 20 × 4 = 80. Multiply the denominators: 7 × 3 = 21. The product is {80/21}. As a mixed number: {3 17/21}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      6,
      7
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   },
   {
    "id": "R-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 3/4} × {1 2/3} = □"
     }
    ],
    "ask": "",
    "key": "4 7/12",
    "traps": [
     {
      "v": "2 1/2",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({3/4} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 5/12",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "explain": "Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 11 × 5 = 55. Multiply the denominators: 4 × 3 = 12. The product is {55/12}. As a mixed number: {4 7/12}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      3,
      4
     ],
     "b": [
      1,
      2,
      3
     ]
    }
   }
  ],
  "R-08": [
   {
    "id": "R-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a cutting board."
     },
     {
      "rect": {
       "w": "{4/7} ft",
       "h": "{1 4/7} ft",
       "wv": 0.5714285714285714,
       "hv": 1.5714285714285714
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the cutting board.",
    "eqf": [
     "4/7",
     "1 4/7"
    ],
    "eqp": null,
    "key": "{4/7} × {11/7}",
    "traps": [],
    "explain": "Area = length × width. The two side lengths are {4/7} and {1 4/7}. Change {1 4/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 1 = 7. Then add the numerator: 7 + 4 = 11. So {1 4/7} = {11/7}. So you multiply {4/7} × {11/7}.",
    "check": {
     "kind": "fm",
     "u": 4,
     "v": 7,
     "w": 1,
     "n": 4,
     "d": 7
    }
   },
   {
    "id": "R-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a window box."
     },
     {
      "rect": {
       "w": "{1/4} m",
       "h": "{1 1/3} m",
       "wv": 0.25,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the window box.",
    "eqf": [
     "1/4",
     "1 1/3"
    ],
    "eqp": null,
    "key": "{1/4} × {4/3}",
    "traps": [],
    "explain": "Area = length × width. The two side lengths are {1/4} and {1 1/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. So you multiply {1/4} × {4/3}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 1,
     "n": 1,
     "d": 3
    }
   }
  ],
  "R-09": [
   {
    "id": "R-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a desk."
     },
     {
      "rect": {
       "w": "{3/7} m",
       "h": "{1 3/8} m",
       "wv": 0.42857142857142855,
       "hv": 1.375
      }
     }
    ],
    "ask": "What is the area of the top of the desk in square meters?",
    "key": "33/56",
    "unit": "square meters",
    "traps": [
     {
      "v": "3/7",
      "why": "You multiplied {3/7} by 1 only. Use all of {1 3/8}: change it to an improper fraction."
     },
     {
      "v": "1 45/56",
      "why": "You added {3/7} and {1 3/8}. For the area, multiply."
     }
    ],
    "explain": "Area = {3/7} × {1 3/8}. Change {1 3/8} to an improper fraction. Multiply the denominator times the whole number: 8 × 1 = 8. Then add the numerator: 8 + 3 = 11. So {1 3/8} = {11/8}. Multiply the numerators: 3 × 11 = 33. Multiply the denominators: 7 × 8 = 56. The product is {33/56}.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 7,
     "w": 1,
     "n": 3,
     "d": 8
    }
   },
   {
    "id": "R-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a shelf."
     },
     {
      "rect": {
       "w": "{5/6} ft",
       "h": "{1 4/7} ft",
       "wv": 0.8333333333333334,
       "hv": 1.5714285714285714
      }
     }
    ],
    "ask": "What is the area of the top of the shelf in square feet?",
    "key": "1 13/42",
    "unit": "square feet",
    "traps": [
     {
      "v": "5/6",
      "why": "You multiplied {5/6} by 1 only. Use all of {1 4/7}: change it to an improper fraction."
     },
     {
      "v": "2 17/42",
      "why": "You added {5/6} and {1 4/7}. For the area, multiply."
     }
    ],
    "explain": "Area = {5/6} × {1 4/7}. Change {1 4/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 1 = 7. Then add the numerator: 7 + 4 = 11. So {1 4/7} = {11/7}. Multiply the numerators: 5 × 11 = 55. Multiply the denominators: 6 × 7 = 42. The product is {55/42}. As a mixed number: {1 13/42} square feet.",
    "check": {
     "kind": "fm",
     "u": 5,
     "v": 6,
     "w": 1,
     "n": 4,
     "d": 7
    }
   }
  ],
  "R-10": [
   {
    "id": "R-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Each bag of rice at a store weighs {2 1/2} pounds. The store has 3 bags."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many pounds of rice the store has.",
    "eqf": [
     "2 1/2",
     "3"
    ],
    "eqp": null,
    "key": "{5/2} × {3/1}",
    "traps": [],
    "explain": "The same amount, 3 times: multiply. The two numbers are {2 1/2} and 3. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Write 3 as {3/1}. So you multiply {5/2} × {3/1}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "R-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Vera buys 5 ribbons. Each ribbon is {1 1/2} yards long."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many yards of ribbon Vera buys.",
    "eqf": [
     "1 1/2",
     "5"
    ],
    "eqp": null,
    "key": "{3/2} × {5/1}",
    "traps": [],
    "explain": "The same amount, 5 times: multiply. The two numbers are {1 1/2} and 5. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Write 5 as {5/1}. So you multiply {3/2} × {5/1}.",
    "check": {
     "kind": "wm",
     "k": 5,
     "w": 1,
     "n": 1,
     "d": 2
    }
   }
  ],
  "R-11": [
   {
    "id": "R-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Yara feeds the ducks {1 2/3} cups of corn each day for 4 days."
     }
    ],
    "ask": "How many cups of corn does Yara feed the ducks?",
    "key": "6 2/3",
    "unit": "cups",
    "traps": [
     {
      "v": "4 2/3",
      "why": "You multiplied the 1 by 4, but not the {2/3}. Multiply all of {1 2/3}."
     },
     {
      "v": "5 2/3",
      "why": "You added 4. The same amount 4 times means multiply."
     }
    ],
    "explain": "Multiply {1 2/3} by 4. Write 4 as {4/1}. Change {1 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 2 = 5. So {1 2/3} = {5/3}. Multiply the numerators: 5 × 4 = 20. Multiply the denominators: 3 × 1 = 3. The product is {20/3}. As a mixed number: {6 2/3} cups.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 1,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "R-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Ivy walks {2 1/2} miles each day for 3 days."
     }
    ],
    "ask": "How many miles does Ivy walk in all?",
    "key": "7 1/2",
    "unit": "miles",
    "traps": [
     {
      "v": "6 1/2",
      "why": "You multiplied the 2 by 3, but not the {1/2}. Multiply all of {2 1/2}."
     },
     {
      "v": "5 1/2",
      "why": "You added 3. The same amount 3 times means multiply."
     }
    ],
    "explain": "Multiply {2 1/2} by 3. Write 3 as {3/1}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 5 × 3 = 15. Multiply the denominators: 2 × 1 = 2. The product is {15/2}. As a mixed number: {7 1/2} miles.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 1,
     "d": 2
    }
   }
  ],
  "R-12": [
   {
    "id": "R-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A kitten weighs {2 1/3} pounds. A dog weighs {2 1/2} times as much."
     }
    ],
    "ask": "How many pounds does the dog weigh?",
    "key": "5 5/6",
    "unit": "pounds",
    "traps": [
     {
      "v": "4 1/6",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 5/6",
      "why": "You added. \"{2 1/2} times as much\" means multiply."
     }
    ],
    "explain": "Multiply: {2 1/3} × {2 1/2}. Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 3 × 2 = 6. The product is {35/6}. As a mixed number: {5 5/6} pounds.",
    "check": {
     "kind": "mm",
     "a": [
      2,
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
    "id": "R-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Nico hiked {4 1/2} miles on Saturday. On Sunday, Nico hiked {2 1/2} times as far."
     }
    ],
    "ask": "How many miles did Nico hike on Sunday?",
    "key": "11 1/4",
    "unit": "miles",
    "traps": [
     {
      "v": "8 1/4",
      "why": "You multiplied the whole numbers (4 × 2) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "7",
      "why": "You added. \"{2 1/2} times as much\" means multiply."
     }
    ],
    "explain": "Multiply: {4 1/2} × {2 1/2}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 9 × 5 = 45. Multiply the denominators: 2 × 2 = 4. The product is {45/4}. As a mixed number: {11 1/4} miles.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      1,
      2
     ],
     "b": [
      2,
      1,
      2
     ]
    }
   }
  ],
  "R-13": [
   {
    "id": "R-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Sofi spent {7 1/3} hours painting last week. This week, Sofi spent {2/5} of that time painting."
     }
    ],
    "ask": "How many hours did Sofi spend painting this week?",
    "key": "2 14/15",
    "unit": "hours",
    "traps": [
     {
      "v": "7 2/15",
      "why": "You found {2/5} of the fraction part only, and kept the 7. Change {7 1/3} to an improper fraction first."
     },
     {
      "v": "2 4/5",
      "why": "You found {2/5} of the whole number 7 only. Use all of {7 1/3}."
     },
     {
      "v": "4 2/5",
      "why": "You found the part that is left. The question asks about {2/5} of {7 1/3}."
     }
    ],
    "explain": "Find {2/5} of {7 1/3}. Change {7 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 7 = 21. Then add the numerator: 21 + 1 = 22. So {7 1/3} = {22/3}. {2/5} × {22/3}: Multiply the numerators: 2 × 22 = 44. Multiply the denominators: 5 × 3 = 15. The product is {44/15}. As a mixed number: {2 14/15} hours.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 7,
     "n": 1,
     "d": 3
    }
   },
   {
    "id": "R-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Wren made {6 1/4} quarts of lemonade. Wren served {2/7} of the lemonade at a picnic."
     }
    ],
    "ask": "How many quarts of lemonade did Wren serve?",
    "key": "1 11/14",
    "unit": "quarts",
    "traps": [
     {
      "v": "6 2/28",
      "why": "You found {2/7} of the fraction part only, and kept the 6. Change {6 1/4} to an improper fraction first."
     },
     {
      "v": "1 5/7",
      "why": "You found {2/7} of the whole number 6 only. Use all of {6 1/4}."
     },
     {
      "v": "4 13/28",
      "why": "You found the part that is left. The question asks about {2/7} of {6 1/4}."
     }
    ],
    "explain": "Find {2/7} of {6 1/4}. Change {6 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 6 = 24. Then add the numerator: 24 + 1 = 25. So {6 1/4} = {25/4}. {2/7} × {25/4}: Multiply the numerators: 2 × 25 = 50. Multiply the denominators: 7 × 4 = 28. The product is {50/28}. As a mixed number: {1 22/28} = {1 11/14} quarts.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 7,
     "w": 6,
     "n": 1,
     "d": 4
    }
   }
  ],
  "R-14": [
   {
    "id": "R-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a chalkboard."
     },
     {
      "rect": {
       "w": "{2 1/2} ft",
       "h": "{3 2/5} ft",
       "wv": 2.5,
       "hv": 3.4
      }
     }
    ],
    "ask": "What is the area of the chalkboard in square feet?",
    "key": "8 1/2",
    "unit": "square feet",
    "traps": [
     {
      "v": "6 1/5",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/2} × {2/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "11 4/5",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "5 9/10",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "explain": "Area = {2 1/2} × {3 2/5}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {3 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 2 = 17. So {3 2/5} = {17/5}. Multiply the numerators: 5 × 17 = 85. Multiply the denominators: 2 × 5 = 10. The product is {85/10}. As a mixed number: {8 5/10} = {8 1/2} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      3,
      2,
      5
     ]
    }
   },
   {
    "id": "R-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a garden bed."
     },
     {
      "rect": {
       "w": "{2 3/4} m",
       "h": "{1 3/5} m",
       "wv": 2.75,
       "hv": 1.6
      }
     }
    ],
    "ask": "What is the area of the garden bed in square meters?",
    "key": "4 2/5",
    "unit": "square meters",
    "traps": [
     {
      "v": "2 9/20",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({3/4} × {3/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8 7/10",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "4 7/20",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "explain": "Area = {2 3/4} × {1 3/5}. Change {2 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 3 = 11. So {2 3/4} = {11/4}. Change {1 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 3 = 8. So {1 3/5} = {8/5}. Multiply the numerators: 11 × 8 = 88. Multiply the denominators: 4 × 5 = 20. The product is {88/20}. As a mixed number: {4 8/20} = {4 2/5} square meters.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      3,
      4
     ],
     "b": [
      1,
      3,
      5
     ]
    }
   }
  ],
  "R-15": [
   {
    "id": "R-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Lena's class picked {2 1/4} baskets of strawberries. Milo's class picked {2 1/2} times as many baskets."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "2 1/4",
     "2 1/2"
    ],
    "eqp": null,
    "key": "{9/4} × {5/2}",
    "traps": [],
    "explain": "\"Times as many\" means multiply. The two numbers are {2 1/4} and {2 1/2}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. So you multiply {9/4} × {5/2}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      4
     ],
     "b": [
      2,
      1,
      2
     ]
    }
   },
   {
    "id": "R-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Noor filled {1 1/5} buckets with sand. Otis filled {3 1/4} times as many buckets."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/5",
     "3 1/4"
    ],
    "eqp": null,
    "key": "{6/5} × {13/4}",
    "traps": [],
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/5} and {3 1/4}. Change {1 1/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 1 = 6. So {1 1/5} = {6/5}. Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. So you multiply {6/5} × {13/4}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      5
     ],
     "b": [
      3,
      1,
      4
     ]
    }
   }
  ],
  "R-16": [
   {
    "id": "R-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Pearl used {3 4/5} rolls of tape to wrap gifts. Reza used {1 1/2} times as many rolls."
     }
    ],
    "ask": "How many rolls of tape did Reza use?",
    "key": "5 7/10",
    "unit": "rolls",
    "traps": [
     {
      "v": "3 2/5",
      "why": "You multiplied the whole numbers (3 × 1) and the fractions ({4/5} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 3/10",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "explain": "{3 4/5} × {1 1/2}: Change {3 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 4 = 19. So {3 4/5} = {19/5}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 19 × 3 = 57. Multiply the denominators: 5 × 2 = 10. The product is {57/10}. As a mixed number: {5 7/10} rolls.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      4,
      5
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "R-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Sana's family ate {1 1/2} pizzas at a party. Tomas's family ate {2 2/5} times as many pizzas."
     }
    ],
    "ask": "How many pizzas did Tomas's family eat?",
    "key": "3 3/5",
    "unit": "pizzas",
    "traps": [
     {
      "v": "2 1/5",
      "why": "You multiplied the whole numbers (1 × 2) and the fractions ({1/2} × {2/5}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 9/10",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "explain": "{1 1/2} × {2 2/5}: Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {2 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 2 = 12. So {2 2/5} = {12/5}. Multiply the numerators: 3 × 12 = 36. Multiply the denominators: 2 × 5 = 10. The product is {36/10}. As a mixed number: {3 6/10} = {3 3/5} pizzas.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      2,
      2,
      5
     ]
    }
   }
  ]
 },
 "R2": {
  "R2-01": [
   {
    "id": "R2-01f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/5}",
       "h": "{1/3}",
       "wv": 0.2,
       "hv": 0.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{3/5}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{2/8}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{1/8}",
      "why": "You added the denominators. Multiply the denominators too."
     },
     {
      "t": "{1/15}"
     }
    ],
    "answer": 3,
    "explain": "Area = length × width = {1/5} × {1/3}. Multiply the numerators: 1 × 1 = 1. Multiply the denominators: 5 × 3 = 15. The product is {1/15}. So the area is {1/15} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 5,
     "c": 1,
     "d": 3
    }
   },
   {
    "id": "R2-01f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "rect": {
       "w": "{1/2}",
       "h": "{2/3}",
       "wv": 0.5,
       "hv": 0.6666666666666666
      }
     }
    ],
    "ask": "What is the area of the rectangle in square units?",
    "choices": [
     {
      "t": "{3/4}",
      "why": "You multiplied each numerator by the other denominator. Multiply the numerators. Multiply the denominators."
     },
     {
      "t": "{2/6}"
     },
     {
      "t": "{3/5}",
      "why": "You added the numerators and you added the denominators. To find the area, multiply."
     },
     {
      "t": "{2/5}",
      "why": "You added the denominators. Multiply the denominators too."
     }
    ],
    "answer": 1,
    "explain": "Area = length × width = {1/2} × {2/3}. Multiply the numerators: 1 × 2 = 2. Multiply the denominators: 2 × 3 = 6. The product is {2/6}. In simplest form: {2/6} = {1/3}. So the area is {2/6} square unit.",
    "check": {
     "kind": "ff",
     "a": 1,
     "b": 2,
     "c": 2,
     "d": 3
    }
   }
  ],
  "R2-02": [
   {
    "id": "R2-02f1",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Ivy worked on a puzzle for {6 1/2} hours. Ivy spent {2/3} of the time on the border."
     }
    ],
    "ask": "How many hours did Ivy spend on the border?",
    "choices": [
     {
      "t": "{4 1/3}"
     },
     {
      "t": "{7 1/6}",
      "why": "You added. To find {2/3} of {6 1/2}, multiply."
     },
     {
      "t": "4",
      "why": "You found {2/3} of the whole number 6 only. Use all of {6 1/2}: change it to an improper fraction."
     },
     {
      "t": "{6 1/3}",
      "why": "You found {2/3} of the fraction part only, and kept the 6. Change {6 1/2} to an improper fraction first. Then multiply."
     }
    ],
    "answer": 0,
    "explain": "Find {2/3} of {6 1/2}. Change {6 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 6 = 12. Then add the numerator: 12 + 1 = 13. So {6 1/2} = {13/2}. {2/3} × {13/2}: Multiply the numerators: 2 × 13 = 26. Multiply the denominators: 3 × 2 = 6. The product is {26/6}. As a mixed number: {4 2/6} = {4 1/3}.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 6,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "R2-02f2",
    "skill": "fracmix",
    "type": "mc",
    "parts": [
     {
      "p": "Kira picked {3 2/3} pounds of apples. Kira used {3/4} of the apples to make applesauce."
     }
    ],
    "ask": "How many pounds of apples did Kira use?",
    "choices": [
     {
      "t": "{3 1/2}",
      "why": "You found {3/4} of the fraction part only, and kept the 3. Change {3 2/3} to an improper fraction first. Then multiply."
     },
     {
      "t": "{4 5/12}",
      "why": "You added. To find {3/4} of {3 2/3}, multiply."
     },
     {
      "t": "{2 1/4}",
      "why": "You found {3/4} of the whole number 3 only. Use all of {3 2/3}: change it to an improper fraction."
     },
     {
      "t": "{2 3/4}"
     }
    ],
    "answer": 3,
    "explain": "Find {3/4} of {3 2/3}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. {3/4} × {11/3}: Multiply the numerators: 3 × 11 = 33. Multiply the denominators: 4 × 3 = 12. The product is {33/12}. As a mixed number: {2 9/12} = {2 3/4}.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 3,
     "n": 2,
     "d": 3
    }
   }
  ],
  "R2-03": [
   {
    "id": "R2-03f1",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "A bean plant is {1 5/6} feet tall. A sunflower is {1 1/2} times as tall."
     }
    ],
    "ask": "Select all the equations that model how many feet tall the sunflower is.",
    "choices": [
     {
      "t": "{6/6} × {3/2} = {18/12}",
      "why": "{1 5/6} is not {6/6}. Multiply the denominator times the whole number, then add the numerator: 6 × 1 + 5 = 11."
     },
     {
      "t": "{1 5/6} × {1 1/2} = {1 5/12}",
      "why": "You multiplied the whole numbers (1 × 1) and the fractions ({5/6} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "{11/6} × {3/2} = {33/12}"
     },
     {
      "t": "{1 5/6} × {1 1/2} = {2 3/4}"
     },
     {
      "t": "{1 5/6} × {1 1/2} = {3 1/3}",
      "why": "That equation's answer, {3 1/3}, is {1 5/6} + {1 1/2}: it adds. \"Times as tall\" means multiply, not add."
     }
    ],
    "answer": [
     2,
     3
    ],
    "explain": "Change {1 5/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 1 = 6. Then add the numerator: 6 + 5 = 11. So {1 5/6} = {11/6}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Multiply the numerators: 11 × 3 = 33. Multiply the denominators: 6 × 2 = 12. The product is {33/12}. As a mixed number: {2 9/12} = {2 3/4}. So {11/6} × {3/2} = {33/12} and {1 5/6} × {1 1/2} = {2 3/4} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      5,
      6
     ],
     "b": [
      1,
      1,
      2
     ]
    }
   },
   {
    "id": "R2-03f2",
    "skill": "mixmix",
    "type": "multi",
    "parts": [
     {
      "p": "Sofi jogged {2 1/3} miles on Monday. On Friday, Sofi jogged {2 1/2} times as far."
     }
    ],
    "ask": "Select all the equations that model how many miles Sofi jogged on Friday.",
    "choices": [
     {
      "t": "{2 1/3} × {2 1/2} = {5 5/6}"
     },
     {
      "t": "{7/3} × {5/2} = {35/6}"
     },
     {
      "t": "{2 1/3} × {2 1/2} = {4 5/6}",
      "why": "That equation's answer, {4 5/6}, is {2 1/3} + {2 1/2}: it adds. \"Times as far\" means multiply, not add."
     },
     {
      "t": "{6/3} × {5/2} = {30/6}",
      "why": "{2 1/3} is not {6/3}. Multiply the denominator times the whole number, then add the numerator: 3 × 2 + 1 = 7."
     },
     {
      "t": "{2 1/3} × {2 1/2} = {4 1/6}",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": [
     0,
     1
    ],
    "explain": "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 7 × 5 = 35. Multiply the denominators: 3 × 2 = 6. The product is {35/6}. As a mixed number: {5 5/6}. So {7/3} × {5/2} = {35/6} and {2 1/3} × {2 1/2} = {5 5/6} both model the problem.",
    "check": {
     "kind": "mm",
     "a": [
      2,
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
  "R2-04": [
   {
    "id": "R2-04f1",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular stage measures {4 1/2} meters long and {3 1/2} meters wide."
     }
    ],
    "ask": "What is the area of the stage in square meters?",
    "choices": [
     {
      "t": "{12 1/4}",
      "why": "You multiplied the whole numbers (4 × 3) and the fractions ({1/2} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "t": "16",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "8",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{15 3/4}"
     }
    ],
    "answer": 3,
    "explain": "Area = length × width = {4 1/2} × {3 1/2}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 9 × 7 = 63. Multiply the denominators: 2 × 2 = 4. The product is {63/4}. As a mixed number: {15 3/4}. The area is {15 3/4} square meters.",
    "check": {
     "kind": "mm",
     "a": [
      4,
      1,
      2
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   },
   {
    "id": "R2-04f2",
    "skill": "area",
    "type": "mc",
    "parts": [
     {
      "p": "A rectangular dog park measures {5 2/3} yards long and {3 3/4} yards wide."
     }
    ],
    "ask": "What is the area of the dog park in square yards?",
    "choices": [
     {
      "t": "{9 5/12}",
      "why": "You added the length and the width. To find the area, multiply them."
     },
     {
      "t": "{21 1/4}"
     },
     {
      "t": "{18 5/6}",
      "why": "You added all four sides. That is the distance around the rectangle. To find the area, multiply the length by the width."
     },
     {
      "t": "{15 1/2}",
      "why": "You multiplied the whole numbers (5 × 3) and the fractions ({2/3} × {3/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     }
    ],
    "answer": 1,
    "explain": "Area = length × width = {5 2/3} × {3 3/4}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. Change {3 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 3 = 15. So {3 3/4} = {15/4}. Multiply the numerators: 17 × 15 = 255. Multiply the denominators: 3 × 4 = 12. The product is {255/12}. As a mixed number: {21 3/12} = {21 1/4}. The area is {21 1/4} square yards.",
    "check": {
     "kind": "mm",
     "a": [
      5,
      2,
      3
     ],
     "b": [
      3,
      3,
      4
     ]
    }
   }
  ],
  "R2-05": [
   {
    "id": "R2-05f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{4/5} × {3 1/2} = □"
     }
    ],
    "ask": "",
    "key": "2 4/5",
    "traps": [
     {
      "v": "3 4/10",
      "why": "You multiplied only the fraction part of {3 1/2} and kept the 3. Change {3 1/2} to an improper fraction first."
     },
     {
      "v": "2 2/5",
      "why": "You multiplied only the whole number part of {3 1/2}. Change all of {3 1/2} to an improper fraction."
     },
     {
      "v": "4 3/10",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "explain": "Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 4 × 7 = 28. Multiply the denominators: 5 × 2 = 10. The product is {28/10}. As a mixed number: {2 8/10} = {2 4/5}.",
    "check": {
     "kind": "fm",
     "u": 4,
     "v": 5,
     "w": 3,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "R2-05f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{1/4} × {6 1/4} = □"
     }
    ],
    "ask": "",
    "key": "1 9/16",
    "traps": [
     {
      "v": "6 1/16",
      "why": "You multiplied only the fraction part of {6 1/4} and kept the 6. Change {6 1/4} to an improper fraction first."
     },
     {
      "v": "1 1/2",
      "why": "You multiplied only the whole number part of {6 1/4}. Change all of {6 1/4} to an improper fraction."
     },
     {
      "v": "6 1/2",
      "why": "You added the two numbers. Multiply them."
     }
    ],
    "explain": "Change {6 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 6 = 24. Then add the numerator: 24 + 1 = 25. So {6 1/4} = {25/4}. Multiply the numerators: 1 × 25 = 25. Multiply the denominators: 4 × 4 = 16. The product is {25/16}. As a mixed number: {1 9/16}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 4,
     "w": 6,
     "n": 1,
     "d": 4
    }
   }
  ],
  "R2-06": [
   {
    "id": "R2-06f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 3/7} × 3 = □"
     }
    ],
    "ask": "",
    "key": "7 2/7",
    "traps": [
     {
      "v": "6 3/7",
      "why": "You multiplied the whole number 2 by 3, but not the fraction {3/7}. Multiply all of {2 3/7}."
     },
     {
      "v": "5 3/7",
      "why": "You added 3. Multiply by 3 instead."
     },
     {
      "v": "2 3/7",
      "why": "Your answer is {2 3/7}, the number you started with. Multiply only the numerator by 3, not the denominator."
     }
    ],
    "explain": "Write 3 as {3/1}. Change {2 3/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 2 = 14. Then add the numerator: 14 + 3 = 17. So {2 3/7} = {17/7}. Multiply the numerators: 17 × 3 = 51. Multiply the denominators: 7 × 1 = 7. The product is {51/7}. As a mixed number: {7 2/7}.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 2,
     "n": 3,
     "d": 7
    }
   },
   {
    "id": "R2-06f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 4/5} × 4 = □"
     }
    ],
    "ask": "",
    "key": "11 1/5",
    "traps": [
     {
      "v": "8 4/5",
      "why": "You multiplied the whole number 2 by 4, but not the fraction {4/5}. Multiply all of {2 4/5}."
     },
     {
      "v": "6 4/5",
      "why": "You added 4. Multiply by 4 instead."
     },
     {
      "v": "2 4/5",
      "why": "Your answer is {2 4/5}, the number you started with. Multiply only the numerator by 4, not the denominator."
     }
    ],
    "explain": "Write 4 as {4/1}. Change {2 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 2 = 10. Then add the numerator: 10 + 4 = 14. So {2 4/5} = {14/5}. Multiply the numerators: 14 × 4 = 56. Multiply the denominators: 5 × 1 = 5. The product is {56/5}. As a mixed number: {11 1/5}.",
    "check": {
     "kind": "wm",
     "k": 4,
     "w": 2,
     "n": 4,
     "d": 5
    }
   }
  ],
  "R2-07": [
   {
    "id": "R2-07f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{2 1/3} × {3 1/2} = □"
     }
    ],
    "ask": "",
    "key": "8 1/6",
    "traps": [
     {
      "v": "6 1/6",
      "why": "You multiplied the whole numbers (2 × 3) and the fractions ({1/3} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "5 5/6",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "explain": "Change {2 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 1 = 7. So {2 1/3} = {7/3}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 7 × 7 = 49. Multiply the denominators: 3 × 2 = 6. The product is {49/6}. As a mixed number: {8 1/6}.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      3
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   },
   {
    "id": "R2-07f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Multiply."
     },
     {
      "eq": "{3 2/7} × {3 1/2} = □"
     }
    ],
    "ask": "",
    "key": "11 1/2",
    "traps": [
     {
      "v": "9 1/7",
      "why": "You multiplied the whole numbers (3 × 3) and the fractions ({2/7} × {1/2}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "6 11/14",
      "why": "You added the two mixed numbers. Multiply them."
     }
    ],
    "explain": "Change {3 2/7} to an improper fraction. Multiply the denominator times the whole number: 7 × 3 = 21. Then add the numerator: 21 + 2 = 23. So {3 2/7} = {23/7}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. Multiply the numerators: 23 × 7 = 161. Multiply the denominators: 7 × 2 = 14. The product is {161/14}. As a mixed number: {11 7/14} = {11 1/2}.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      2,
      7
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   }
  ],
  "R2-08": [
   {
    "id": "R2-08f1",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a serving tray."
     },
     {
      "rect": {
       "w": "{3/4} ft",
       "h": "{2 1/2} ft",
       "wv": 0.75,
       "hv": 2.5
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the serving tray.",
    "eqf": [
     "3/4",
     "2 1/2"
    ],
    "eqp": null,
    "key": "{3/4} × {5/2}",
    "traps": [],
    "explain": "Area = length × width. The two side lengths are {3/4} and {2 1/2}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. So you multiply {3/4} × {5/2}.",
    "check": {
     "kind": "fm",
     "u": 3,
     "v": 4,
     "w": 2,
     "n": 1,
     "d": 2
    }
   },
   {
    "id": "R2-08f2",
    "skill": "area",
    "type": "equation",
    "parts": [
     {
      "p": "The diagram shows the top of a desk."
     },
     {
      "rect": {
       "w": "{1/6} m",
       "h": "{4 4/5} m",
       "wv": 0.16666666666666666,
       "hv": 4.8
      }
     }
    ],
    "ask": "Write the two numbers you multiply to find the area of the top of the desk.",
    "eqf": [
     "1/6",
     "4 4/5"
    ],
    "eqp": null,
    "key": "{1/6} × {24/5}",
    "traps": [],
    "explain": "Area = length × width. The two side lengths are {1/6} and {4 4/5}. Change {4 4/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 4 = 20. Then add the numerator: 20 + 4 = 24. So {4 4/5} = {24/5}. So you multiply {1/6} × {24/5}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 6,
     "w": 4,
     "n": 4,
     "d": 5
    }
   }
  ],
  "R2-09": [
   {
    "id": "R2-09f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a garden bed."
     },
     {
      "rect": {
       "w": "{1/5} yd",
       "h": "{1 3/4} yd",
       "wv": 0.2,
       "hv": 1.75
      }
     }
    ],
    "ask": "What is the area of the top of the garden bed in square yards?",
    "key": "7/20",
    "unit": "square yards",
    "traps": [
     {
      "v": "1/5",
      "why": "You multiplied {1/5} by 1 only. Use all of {1 3/4}: change it to an improper fraction."
     },
     {
      "v": "1 19/20",
      "why": "You added {1/5} and {1 3/4}. For the area, multiply."
     }
    ],
    "explain": "Area = {1/5} × {1 3/4}. Change {1 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 1 = 4. Then add the numerator: 4 + 3 = 7. So {1 3/4} = {7/4}. Multiply the numerators: 1 × 7 = 7. Multiply the denominators: 5 × 4 = 20. The product is {7/20}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 5,
     "w": 1,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "R2-09f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the top of a cutting board."
     },
     {
      "rect": {
       "w": "{1/6} ft",
       "h": "{4 1/2} ft",
       "wv": 0.16666666666666666,
       "hv": 4.5
      }
     }
    ],
    "ask": "What is the area of the top of the cutting board in square feet?",
    "key": "3/4",
    "unit": "square feet",
    "traps": [
     {
      "v": "2/3",
      "why": "You multiplied {1/6} by 4 only. Use all of {4 1/2}: change it to an improper fraction."
     },
     {
      "v": "4 2/3",
      "why": "You added {1/6} and {4 1/2}. For the area, multiply."
     }
    ],
    "explain": "Area = {1/6} × {4 1/2}. Change {4 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 4 = 8. Then add the numerator: 8 + 1 = 9. So {4 1/2} = {9/2}. Multiply the numerators: 1 × 9 = 9. Multiply the denominators: 6 × 2 = 12. The product is {9/12}. In simplest form: {9/12} = {3/4}.",
    "check": {
     "kind": "fm",
     "u": 1,
     "v": 6,
     "w": 4,
     "n": 1,
     "d": 2
    }
   }
  ],
  "R2-10": [
   {
    "id": "R2-10f1",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Nell pours {2 2/3} liters of water into each of 2 buckets."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many liters of water Nell pours in all.",
    "eqf": [
     "2 2/3",
     "2"
    ],
    "eqp": null,
    "key": "{8/3} × {2/1}",
    "traps": [],
    "explain": "The same amount, 2 times: multiply. The two numbers are {2 2/3} and 2. Change {2 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 2 = 6. Then add the numerator: 6 + 2 = 8. So {2 2/3} = {8/3}. Write 2 as {2/1}. So you multiply {8/3} × {2/1}.",
    "check": {
     "kind": "wm",
     "k": 2,
     "w": 2,
     "n": 2,
     "d": 3
    }
   },
   {
    "id": "R2-10f2",
    "skill": "wholemix",
    "type": "equation",
    "parts": [
     {
      "p": "Rhea feeds the ducks {1 1/3} cups of corn each day for 5 days."
     }
    ],
    "ask": "Write the two numbers you multiply to find how many cups of corn Rhea feeds the ducks.",
    "eqf": [
     "1 1/3",
     "5"
    ],
    "eqp": null,
    "key": "{4/3} × {5/1}",
    "traps": [],
    "explain": "The same amount, 5 times: multiply. The two numbers are {1 1/3} and 5. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Write 5 as {5/1}. So you multiply {4/3} × {5/1}.",
    "check": {
     "kind": "wm",
     "k": 5,
     "w": 1,
     "n": 1,
     "d": 3
    }
   }
  ],
  "R2-11": [
   {
    "id": "R2-11f1",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Tara uses {1 2/5} cups of milk in each batch of muffins. Tara makes 3 batches."
     }
    ],
    "ask": "How many cups of milk does Tara use?",
    "key": "4 1/5",
    "unit": "cups",
    "traps": [
     {
      "v": "3 2/5",
      "why": "You multiplied the 1 by 3, but not the {2/5}. Multiply all of {1 2/5}."
     },
     {
      "v": "4 2/5",
      "why": "You added 3. The same amount 3 times means multiply."
     }
    ],
    "explain": "Multiply {1 2/5} by 3. Write 3 as {3/1}. Change {1 2/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 1 = 5. Then add the numerator: 5 + 2 = 7. So {1 2/5} = {7/5}. Multiply the numerators: 7 × 3 = 21. Multiply the denominators: 5 × 1 = 5. The product is {21/5}. As a mixed number: {4 1/5} cups.",
    "check": {
     "kind": "wm",
     "k": 3,
     "w": 1,
     "n": 2,
     "d": 5
    }
   },
   {
    "id": "R2-11f2",
    "skill": "wholemix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Each bag of rice at a store weighs {2 1/2} pounds. The store has 5 bags."
     }
    ],
    "ask": "How many pounds of rice does the store have?",
    "key": "12 1/2",
    "unit": "pounds",
    "traps": [
     {
      "v": "10 1/2",
      "why": "You multiplied the 2 by 5, but not the {1/2}. Multiply all of {2 1/2}."
     },
     {
      "v": "7 1/2",
      "why": "You added 5. The same amount 5 times means multiply."
     }
    ],
    "explain": "Multiply {2 1/2} by 5. Write 5 as {5/1}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Multiply the numerators: 5 × 5 = 25. Multiply the denominators: 2 × 1 = 2. The product is {25/2}. As a mixed number: {12 1/2} pounds.",
    "check": {
     "kind": "wm",
     "k": 5,
     "w": 2,
     "n": 1,
     "d": 2
    }
   }
  ],
  "R2-12": [
   {
    "id": "R2-12f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A small pot holds {2 1/2} quarts of soup. A big pot holds {2 1/4} times as much."
     }
    ],
    "ask": "How many quarts of soup does the big pot hold?",
    "key": "5 5/8",
    "unit": "quarts",
    "traps": [
     {
      "v": "4 1/8",
      "why": "You multiplied the whole numbers (2 × 2) and the fractions ({1/2} × {1/4}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 3/4",
      "why": "You added. \"{2 1/4} times as much\" means multiply."
     }
    ],
    "explain": "Multiply: {2 1/2} × {2 1/4}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {2 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 2 = 8. Then add the numerator: 8 + 1 = 9. So {2 1/4} = {9/4}. Multiply the numerators: 5 × 9 = 45. Multiply the denominators: 2 × 4 = 8. The product is {45/8}. As a mixed number: {5 5/8} quarts.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      2,
      1,
      4
     ]
    }
   },
   {
    "id": "R2-12f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A baby giraffe is {2 1/2} feet tall. Its mother is {5 2/3} times as tall."
     }
    ],
    "ask": "How many feet tall is the mother giraffe?",
    "key": "14 1/6",
    "unit": "feet",
    "traps": [
     {
      "v": "10 1/3",
      "why": "You multiplied the whole numbers (2 × 5) and the fractions ({1/2} × {2/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "8 1/6",
      "why": "You added. \"{5 2/3} times as much\" means multiply."
     }
    ],
    "explain": "Multiply: {2 1/2} × {5 2/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. Change {5 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 5 = 15. Then add the numerator: 15 + 2 = 17. So {5 2/3} = {17/3}. Multiply the numerators: 5 × 17 = 85. Multiply the denominators: 2 × 3 = 6. The product is {85/6}. As a mixed number: {14 1/6} feet.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      2
     ],
     "b": [
      5,
      2,
      3
     ]
    }
   }
  ],
  "R2-13": [
   {
    "id": "R2-13f1",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "A rope is {7 3/4} yards long. Quinn cuts off {2/3} of the rope."
     }
    ],
    "ask": "How many yards of rope does Quinn cut off?",
    "key": "5 1/6",
    "unit": "yards",
    "traps": [
     {
      "v": "7 6/12",
      "why": "You found {2/3} of the fraction part only, and kept the 7. Change {7 3/4} to an improper fraction first."
     },
     {
      "v": "4 2/3",
      "why": "You found {2/3} of the whole number 7 only. Use all of {7 3/4}."
     },
     {
      "v": "2 7/12",
      "why": "You found the part that is left. The question asks about {2/3} of {7 3/4}."
     }
    ],
    "explain": "Find {2/3} of {7 3/4}. Change {7 3/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 7 = 28. Then add the numerator: 28 + 3 = 31. So {7 3/4} = {31/4}. {2/3} × {31/4}: Multiply the numerators: 2 × 31 = 62. Multiply the denominators: 3 × 4 = 12. The product is {62/12}. As a mixed number: {5 2/12} = {5 1/6} yards.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 3,
     "w": 7,
     "n": 3,
     "d": 4
    }
   },
   {
    "id": "R2-13f2",
    "skill": "fracmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Tess has {3 3/5} pounds of grapes. Tess packs {2/5} of the grapes for lunches."
     }
    ],
    "ask": "How many pounds of grapes does Tess pack?",
    "key": "1 11/25",
    "unit": "pounds",
    "traps": [
     {
      "v": "3 6/25",
      "why": "You found {2/5} of the fraction part only, and kept the 3. Change {3 3/5} to an improper fraction first."
     },
     {
      "v": "1 1/5",
      "why": "You found {2/5} of the whole number 3 only. Use all of {3 3/5}."
     },
     {
      "v": "2 4/25",
      "why": "You found the part that is left. The question asks about {2/5} of {3 3/5}."
     }
    ],
    "explain": "Find {2/5} of {3 3/5}. Change {3 3/5} to an improper fraction. Multiply the denominator times the whole number: 5 × 3 = 15. Then add the numerator: 15 + 3 = 18. So {3 3/5} = {18/5}. {2/5} × {18/5}: Multiply the numerators: 2 × 18 = 36. Multiply the denominators: 5 × 5 = 25. The product is {36/25}. As a mixed number: {1 11/25} pounds.",
    "check": {
     "kind": "fm",
     "u": 2,
     "v": 5,
     "w": 3,
     "n": 3,
     "d": 5
    }
   }
  ],
  "R2-14": [
   {
    "id": "R2-14f1",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a banner."
     },
     {
      "rect": {
       "w": "{6 1/2} ft",
       "h": "{1 1/3} ft",
       "wv": 6.5,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the banner in square feet?",
    "key": "8 2/3",
    "unit": "square feet",
    "traps": [
     {
      "v": "6 1/6",
      "why": "You multiplied the whole numbers (6 × 1) and the fractions ({1/2} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "15 2/3",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "7 5/6",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "explain": "Area = {6 1/2} × {1 1/3}. Change {6 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 6 = 12. Then add the numerator: 12 + 1 = 13. So {6 1/2} = {13/2}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 13 × 4 = 52. Multiply the denominators: 2 × 3 = 6. The product is {52/6}. As a mixed number: {8 4/6} = {8 2/3} square feet.",
    "check": {
     "kind": "mm",
     "a": [
      6,
      1,
      2
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   },
   {
    "id": "R2-14f2",
    "skill": "area",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "The diagram shows the size of a placemat."
     },
     {
      "rect": {
       "w": "{3 2/3} in.",
       "h": "{1 1/3} in.",
       "wv": 3.6666666666666665,
       "hv": 1.3333333333333333
      }
     }
    ],
    "ask": "What is the area of the placemat in square inches?",
    "key": "4 8/9",
    "unit": "square inches",
    "traps": [
     {
      "v": "3 2/9",
      "why": "You multiplied the whole numbers (3 × 1) and the fractions ({2/3} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "10",
      "why": "You added all four sides. That is the distance around. Multiply for the area."
     },
     {
      "v": "5",
      "why": "You added the two sides. To find the area, multiply them."
     }
    ],
    "explain": "Area = {3 2/3} × {1 1/3}. Change {3 2/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 3 = 9. Then add the numerator: 9 + 2 = 11. So {3 2/3} = {11/3}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 11 × 4 = 44. Multiply the denominators: 3 × 3 = 9. The product is {44/9}. As a mixed number: {4 8/9} square inches.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      2,
      3
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ],
  "R2-15": [
   {
    "id": "R2-15f1",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Ivy's team drank {1 1/2} jugs of water at practice. Jude's team drank {3 1/2} times as many jugs."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/2",
     "3 1/2"
    ],
    "eqp": null,
    "key": "{3/2} × {7/2}",
    "traps": [],
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/2} and {3 1/2}. Change {1 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 1 = 2. Then add the numerator: 2 + 1 = 3. So {1 1/2} = {3/2}. Change {3 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 3 = 6. Then add the numerator: 6 + 1 = 7. So {3 1/2} = {7/2}. So you multiply {3/2} × {7/2}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
      1,
      2
     ],
     "b": [
      3,
      1,
      2
     ]
    }
   },
   {
    "id": "R2-15f2",
    "skill": "mixmix",
    "type": "equation",
    "parts": [
     {
      "p": "Kira used {1 1/3} rolls of tape to wrap gifts. Luis used {2 1/2} times as many rolls."
     }
    ],
    "ask": "Write the two numbers you multiply to solve the problem.",
    "eqf": [
     "1 1/3",
     "2 1/2"
    ],
    "eqp": null,
    "key": "{4/3} × {5/2}",
    "traps": [],
    "explain": "\"Times as many\" means multiply. The two numbers are {1 1/3} and {2 1/2}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Change {2 1/2} to an improper fraction. Multiply the denominator times the whole number: 2 × 2 = 4. Then add the numerator: 4 + 1 = 5. So {2 1/2} = {5/2}. So you multiply {4/3} × {5/2}.",
    "check": {
     "kind": "mm",
     "a": [
      1,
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
  "R2-16": [
   {
    "id": "R2-16f1",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Nico ran {2 1/6} laps around the track. Raj ran {1 1/3} times as many laps."
     }
    ],
    "ask": "How many laps did Raj run?",
    "key": "2 8/9",
    "unit": "laps",
    "traps": [
     {
      "v": "2 1/18",
      "why": "You multiplied the whole numbers (2 × 1) and the fractions ({1/6} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "3 1/2",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "explain": "{2 1/6} × {1 1/3}: Change {2 1/6} to an improper fraction. Multiply the denominator times the whole number: 6 × 2 = 12. Then add the numerator: 12 + 1 = 13. So {2 1/6} = {13/6}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 13 × 4 = 52. Multiply the denominators: 6 × 3 = 18. The product is {52/18}. As a mixed number: {2 16/18} = {2 8/9} laps.",
    "check": {
     "kind": "mm",
     "a": [
      2,
      1,
      6
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   },
   {
    "id": "R2-16f2",
    "skill": "mixmix",
    "type": "entry",
    "form": "mixed",
    "parts": [
     {
      "p": "Sofi's class picked {3 1/4} baskets of strawberries. Una's class picked {1 1/3} times as many baskets."
     }
    ],
    "ask": "How many baskets of strawberries did Una's class pick?",
    "key": "4 1/3",
    "unit": "baskets",
    "traps": [
     {
      "v": "3 1/12",
      "why": "You multiplied the whole numbers (3 × 1) and the fractions ({1/4} × {1/3}) apart. That leaves out part of the product. Change each mixed number to an improper fraction. Then multiply."
     },
     {
      "v": "4 7/12",
      "why": "You added the two mixed numbers. \"Times as many\" means multiply."
     }
    ],
    "explain": "{3 1/4} × {1 1/3}: Change {3 1/4} to an improper fraction. Multiply the denominator times the whole number: 4 × 3 = 12. Then add the numerator: 12 + 1 = 13. So {3 1/4} = {13/4}. Change {1 1/3} to an improper fraction. Multiply the denominator times the whole number: 3 × 1 = 3. Then add the numerator: 3 + 1 = 4. So {1 1/3} = {4/3}. Multiply the numerators: 13 × 4 = 52. Multiply the denominators: 4 × 3 = 12. The product is {52/12}. As a mixed number: {4 4/12} = {4 1/3} baskets.",
    "check": {
     "kind": "mm",
     "a": [
      3,
      1,
      4
     ],
     "b": [
      1,
      1,
      3
     ]
    }
   }
  ]
 }
};
