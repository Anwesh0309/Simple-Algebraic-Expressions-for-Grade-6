export const NARRATION_PHRASES = [
  // Wonder Hook
  { id: "wonder_hook_1", text: "Welcome to Substitution City! Ready to crack the code of mysterious gadgets with Mika and Byte?" },
  { id: "wonder_hook_main", text: "A gadget vending machine charges 5 energy coins for each power cell n. The cost formula is C = 5n. How many coins will Byte pay if he needs 8 power cells?" },
  { id: "wonder_hook_reveal", text: "When n = 8, C = 5 times 8 = 40 energy coins! You just substituted a number into a formula!" },

  // Story Phase (8 Slides starring Mika & Byte)
  { id: "story_slide1_text", text: "Mika the inventor and her robot assistant Byte are opening their gadget workshop in Substitution City! Byte holds a power unit box marked 'x'. Since we don't know the exact charge inside yet, 'x' stands for the unknown value!" },
  { id: "story_slide1_quote", text: "Replacing a variable letter with a real number is called substitution!" },
  { id: "story_slide1_mascot", text: "In algebra, a letter like 'x' is just waiting to be given a real value!" },

  { id: "story_slide2_text", text: "Mika plugs in 7 extra energy units to Byte's power unit 'x'. The new formula for total energy is x + 7. When Byte's power unit equals 5, we substitute x = 5 to get 5 + 7 = 12 energy units!" },
  { id: "story_slide2_quote", text: "Substitute x = 5 into x + 7 to find 12 energy units!" },
  { id: "story_slide2_mascot", text: "Just swap the letter 'x' with 5 and add!" },

  { id: "story_slide3_text", text: "Byte stacks 4 identical energy cells together. The expression is 4x, which means 4 times x! If each cell holds x = 6 energy units, we substitute x = 6 to get 4 times 6 = 24 energy units!" },
  { id: "story_slide3_quote", text: "4x means 4 times x! When x = 6, 4 times 6 equals 24!" },
  { id: "story_slide3_mascot", text: "Remember, a number next to a letter means multiplication!" },

  { id: "story_slide4_text", text: "Mika builds a two-step laser gadget using the formula 3x - 2. When the core crystal x = 4, we substitute x = 4 into 3x - 2. First multiply 3 times 4 = 12, then subtract 2 to get 10 energy units!" },
  { id: "story_slide4_quote", text: "For 3x - 2 with x = 4, multiply first: 3 times 4 = 12, then subtract 2 = 10!" },
  { id: "story_slide4_mascot", text: "Always follow the order of operations: multiply before subtracting!" },

  { id: "story_slide5_text", text: "Byte configures a bracketed gear system formula: 2 times the quantity x + 3, written as 2(x + 3). If gear size x = 5, we solve inside the brackets first: 5 + 3 = 8, then multiply by 2 to get 16 RPM!" },
  { id: "story_slide5_quote", text: "In 2(x + 3), calculate the brackets (5 + 3 = 8) first, then multiply by 2 to get 16!" },
  { id: "story_slide5_mascot", text: "Brackets always take priority before multiplying!" },

  { id: "story_slide6_text", text: "Mika designs a rectangular circuit board using the real-world perimeter formula P = 2(l + b). If length l = 8 cm and width b = 4 cm, we substitute both values: P = 2(8 + 4) = 2 times 12 = 24 cm!" },
  { id: "story_slide6_quote", text: "Substitute length l = 8 and width b = 4 into P = 2(l + b) to get 24 cm!" },
  { id: "story_slide6_mascot", text: "Formulas are just recipes waiting for numbers to be plugged in!" },

  { id: "story_slide7_text", text: "Byte balances a twin-variable power grid with formula 3a - 2b. If solar array a = 5 and wind generator b = 2, we substitute both variables: 3 times 5 minus 2 times 2 = 15 minus 4 = 11 power units!" },
  { id: "story_slide7_quote", text: "Substitute a = 5 and b = 2 into 3a - 2b: 15 minus 4 = 11!" },
  { id: "story_slide7_mascot", text: "When an expression has two variables, substitute each letter with its own value!" },

  { id: "story_slide8_text", text: "Fantastic job! Substitution City's power grid is fully activated thanks to your substitution skills! You're ready to test your hands-on skills in the Simulation Stations and conquer the Practice Worlds!" },
  { id: "story_slide8_quote", text: "You are now an official Substitution Master!" },
  { id: "story_slide8_mascot", text: "Head to the Simulation Station to test your hands-on skills!" },

  // Simulate Phase
  { id: "sim_intro", text: "Welcome to the Simulation Station! Master substitution with interactive hands-on gadgets." },
  { id: "sim_st1_intro", text: "Welcome to the Value Vault! One-step substitution station. Adjust the value of x and evaluate the expression!" },
  { id: "sim_st1_target1", text: "Set x = 6. Substitute x into 4x to calculate the vault total!" },
  { id: "sim_st1_target2", text: "Set x = 5. Substitute x into x + 7 to find the vault total!" },
  { id: "sim_st1_target3", text: "Set x = 4. Substitute x into 20 / x to unlock the vault!" },

  { id: "sim_st2_intro", text: "Welcome to the Formula Factory! Drag given values into formula placeholders and reveal step-by-step arithmetic." },
  { id: "sim_st2_target1", text: "Substitute l = 8 and b = 4 into perimeter formula P = 2(l + b)!" },
  { id: "sim_st2_target2", text: "Substitute n = 7 into cost formula C = 5n + 3!" },
  { id: "sim_st2_target3", text: "Substitute w = 6 and h = 3 into area formula A = w * h!" },

  { id: "sim_st3_intro", text: "Welcome to Twin Variables! Two-variable substitution station. Set values for both a and b!" },
  { id: "sim_st3_target1", text: "Set a = 5 and b = 2. Evaluate 3a - 2b!" },
  { id: "sim_st3_target2", text: "Set x = 4 and y = 3. Evaluate 2x + 3y!" },
  { id: "sim_st3_target3", text: "Swap values: Set a = 2 and b = 5. Evaluate 3a - 2b!" },

  // Practice & Feedback
  { id: "practice_intro", text: "Choose your world and test your substitution skills! Earn XP, stars, and keep your streak alive." },
  { id: "feedback_correct", text: "Awesome work! Your substitution is mathematically spot on! 🎉" },
  { id: "feedback_incorrect", text: "Not quite! Remember to substitute the given numbers and follow order of operations. Let's look at the solution." },

  // Reflect Phase
  { id: "reflect_prompt", text: "What did you learn about substituting numbers into algebraic expressions? Explain it to Byte with an example!" },
  { id: "reflect_complete", text: "Lesson Complete! You've mastered Grade 6 Algebraic Substitution!" }
];
