export const NARRATION_PHRASES = [
  // Wonder Hook
  { id: "wonder_hook_1", text: "Ready to crack the code of numbers? Let's discover how letters can represent mysterious values!" },
  { id: "wonder_hook_2", text: "Maya has a locked backpack with some pencils inside, plus 5 extra pencils on her desk. We don't know how many pencils are inside the box — so how can we write her total pencils without knowing the exact number?" },

  // Story Phase (8 Slides)
  { id: "story_slide1_text", text: "Maya and her brother Alex are setting up a sticker stall for the school fair. Maya brings a mystery box filled with stickers. Since we don't know how many stickers are inside, we call this unknown quantity 'x'!" },
  { id: "story_slide1_quote", text: "How can we describe a secret quantity without knowing its exact number?" },
  { id: "story_slide1_mascot", text: "In math, a letter like 'x' is just a placeholder for any secret or changing number!" },

  { id: "story_slide2_text", text: "Alex puts 3 extra shiny stickers on top of Maya's mystery box. Now, the total number of stickers is the unknown quantity 'x' plus 3. We write this expression as x + 3!" },
  { id: "story_slide2_quote", text: "When we add to an unknown number, we write x plus 3!" },
  { id: "story_slide2_mascot", text: "Notice how we don't need the exact total yet! The algebraic expression x + 3 tells the whole story." },

  { id: "story_slide3_text", text: "Later, their friend Leo brings 2 identical mystery boxes of stickers! Each box holds 'x' stickers. Together, 2 mystery boxes give us x + x, which we write simply as 2x!" },
  { id: "story_slide3_quote", text: "Instead of writing x + x, mathematicians multiply and write 2x!" },
  { id: "story_slide3_mascot", text: "When a number sits right next to a variable like 2x, it means 2 times x! We leave out the multiplication sign." },

  { id: "story_slide4_text", text: "Leo sells 1 sticker from his 3 mystery boxes. He started with 3x stickers and sold 1. So the remaining total is 3x - 1!" },
  { id: "story_slide4_quote", text: "Subtracting from a group of unknowns gives us 3x minus 1!" },
  { id: "story_slide4_mascot", text: "Awesome! Now you can subtract quantities from variable groups!" },

  { id: "story_slide5_text", text: "Emma arrives with 2 bags. Each bag has 1 mystery box of 'x' stickers and 1 loose bonus sticker inside. So each bag has (x + 1) stickers. For 2 bags, we write 2 times (x + 1) or 2(x + 1)!" },
  { id: "story_slide5_quote", text: "Brackets help us group terms together before multiplying!" },
  { id: "story_slide5_mascot", text: "Brackets show that the multiplier applies to everything inside the group!" },

  { id: "story_slide6_text", text: "Now comes the grand reveal! Maya opens her mystery box and counts 8 stickers inside. That means x equals 8! Let's substitute x = 8 into Alex's expression 2x + 3. 2 times 8 plus 3 equals 19 stickers!" },
  { id: "story_slide6_quote", text: "Substituting a known number for a variable lets us evaluate the exact value!" },
  { id: "story_slide6_mascot", text: "Replacing a letter with its numeric value is called substitution!" },

  { id: "story_slide7_text", text: "At the end of the day, Alex has 3x stickers and Maya has 2x stickers. When we combine like terms, 3x plus 2x simplifies to 5x stickers in total!" },
  { id: "story_slide7_quote", text: "We can add or subtract like terms because they share the exact same variable!" },
  { id: "story_slide7_mascot", text: "Just like combining 3 apples and 2 apples into 5 apples, 3x plus 2x equals 5x!" },

  { id: "story_slide8_text", text: "Congratulations! You have mastered the basics of algebraic expressions. You know how to use letters as unknowns, form expressions, evaluate values, and combine like terms!" },
  { id: "story_slide8_quote", text: "You are now an official Algebra Quest Explorer!" },
  { id: "story_slide8_mascot", text: "Head to the Simulation Station to test your hands-on tile skills!" },

  // Simulate Phase
  { id: "sim_intro", text: "Welcome to the Simulation Station! Hands-on tools make algebraic concepts crystal clear." },
  { id: "sim_st1_intro", text: "Welcome to the Tile Table! Build algebraic expressions by combining variable x tiles and unit 1 tiles." },
  { id: "sim_st1_target1", text: "Drag or tap 3 variable 'x' tiles and 2 unit '1' tiles onto the workspace to form 3x + 2!" },
  { id: "sim_st1_target2", text: "Great job! Now build 2x + 4 by adding 2 variable 'x' tiles and 4 unit '1' tiles." },
  { id: "sim_st1_target3", text: "Fantastic! Now combine 4 variable 'x' tiles and 1 unit '1' tile to build 4x + 1!" },

  { id: "sim_st2_intro", text: "Welcome to the Balance Bench! Adjust the slider for variable 'x' and watch the balance scale evaluate the expression in real time." },
  { id: "sim_st2_target1", text: "Set x to 4. Evaluate the expression 2x + 5 to balance the scale!" },
  { id: "sim_st2_target2", text: "Set x to 6. Evaluate the expression 3x - 2 to find the balanced total!" },
  { id: "sim_st2_target3", text: "Set x to 5. Evaluate the expression 4x + 3 to complete the balance!" },

  { id: "sim_st3_intro", text: "Welcome to the Term Sorter! Drag like-term cards into the correct bins to simplify expressions!" },
  { id: "sim_st3_target1", text: "Sort 3x, 4, 2x, and 1 into x-terms and numbers to simplify 3x + 4 + 2x + 1 into 5x + 5!" },
  { id: "sim_st3_target2", text: "Sort 4a, 6, 2a, and 3 into 'a' terms and constants to simplify 4a + 6 + 2a + 3 into 6a + 9!" },
  { id: "sim_st3_target3", text: "Sort 5y, 2, 3y, and 7 into 'y' terms and constants to simplify 5y + 2 + 3y + 7 into 8y + 9!" },

  // Practice & Feedback
  { id: "practice_intro", text: "Choose your world and test your skills! Earn XP, stars, and maintain your streak." },
  { id: "feedback_correct", text: "Awesome work! That's mathematically spot on! 🎉" },
  { id: "feedback_incorrect", text: "Not quite! Remember to evaluate or combine like terms carefully. Let's look at the worked solution." },

  // Reflect Phase
  { id: "reflect_prompt", text: "What did you learn about writing algebraic expressions? Explain it to your mascot guide with an example!" },
  { id: "reflect_complete", text: "Lesson Complete! You've mastered Grade 6 Simple Algebraic Expressions!" }
];
