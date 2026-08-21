import { createRNG, getRandomInt, getRandomItem, shuffleArray } from './rng.js';

const NAMES = ["Alex", "Maya", "Leo", "Emma", "Oliver", "Sophia", "Liam", "Ava", "Lucas", "Isla", "Ethan", "Chloe"];
const ITEMS = ["stickers", "marbles", "erasers", "pencils", "trading cards", "apples", "books", "stamps", "crayons"];
const VARIABLES = ["x", "n", "a", "y", "p", "m", "k", "b"];

export function generateQuestion(worldId, qIndex, sessionSeed = Date.now()) {
  const seed = sessionSeed + hashString(worldId) * 1000 + qIndex;
  const rng = createRNG(seed);

  const name = getRandomItem(rng, NAMES);
  const item = getRandomItem(rng, ITEMS);
  const v = getRandomItem(rng, VARIABLES);
  const num1 = getRandomInt(rng, 2, 9);
  const num2 = getRandomInt(rng, 1, 8);
  const num3 = getRandomInt(rng, 2, 6);

  let stem = "";
  let correctAnswer = "";
  let distractors = [];
  let explanation = "";

  switch (worldId) {
    case "w1": {
      // Letters as Unknowns
      if (qIndex % 2 === 1) {
        stem = `${name} has a closed box containing a secret number of ${item}, which we represent as ${v}. ${name} puts ${num1} more ${item} on top of the box. Which expression shows the total number of ${item}?`;
        correctAnswer = `${v} + ${num1}`;
        distractors = [`${num1}${v}`, `${v} - ${num1}`, `${num1} - ${v}`];
        explanation = `The unknown amount inside the box is ${v}. Adding ${num1} more gives ${v} + ${num1}.`;
      } else {
        stem = `${name} has ${v} ${item}. ${name} gives away ${num2} ${item} to a friend. Write an algebraic expression for the number of ${item} ${name} has left.`;
        correctAnswer = `${v} - ${num2}`;
        distractors = [`${v} + ${num2}`, `${num2}${v}`, `${num2} - ${v}`];
        explanation = `Starting with ${v} and taking away ${num2} gives ${v} - ${num2}.`;
      }
      break;
    }

    case "w2": {
      // One-Operation Expressions
      if (qIndex <= 4) {
        stem = `${name} buys ${num1} packs of ${item}. Each pack contains ${v} ${item}. How do we write the total number of ${item} without a multiplication sign?`;
        correctAnswer = `${num1}${v}`;
        distractors = [`${v} + ${num1}`, `${v}/${num1}`, `${num1} + ${v}`];
        explanation = `In algebra, ${num1} times ${v} is written as ${num1}${v} by omitting the multiplication sign.`;
      } else {
        stem = `A container has ${v} liters of juice. ${num2} liters are poured out. What is the remaining amount of juice?`;
        correctAnswer = `${v} - ${num2}`;
        distractors = [`${num2} - ${v}`, `${num2}${v}`, `${v} + ${num2}`];
        explanation = `Subtracting the poured amount ${num2} from total ${v} yields ${v} - ${num2}.`;
      }
      break;
    }

    case "w3": {
      // Bracket Bay / Two Operations
      const mult = num1;
      const addVal = num2;
      if (qIndex % 2 === 1) {
        stem = `${name} has ${mult} mystery bags of ${item}. Each bag has ${v} ${item} plus ${addVal} bonus ${item}. Write an expression for the total number of ${item}.`;
        correctAnswer = `${mult}(${v} + ${addVal})`;
        distractors = [`${mult}${v} + ${addVal}`, `${v} + ${mult * addVal}`, `${mult} + ${v} + ${addVal}`];
        explanation = `Each bag holds (${v} + ${addVal}). For ${mult} bags, we multiply the whole group: ${mult}(${v} + ${addVal}).`;
      } else {
        stem = `Express '${mult} times the quantity of ${v} minus ${addVal}' in algebraic form.`;
        correctAnswer = `${mult}(${v} - ${addVal})`;
        distractors = [`${mult}${v} - ${addVal}`, `${v} - ${mult * addVal}`, `${mult} - ${v}`];
        explanation = `'Quantity of ${v} minus ${addVal}' means (${v} - ${addVal}). Multiplying by ${mult} gives ${mult}(${v} - ${addVal}).`;
      }
      break;
    }

    case "w4": {
      // Coefficient Cove
      stem = `What is the coefficient of ${v} in the expression ${num1}${v} + ${num2}?`;
      correctAnswer = `${num1}`;
      distractors = [`${num2}`, `${v}`, `${num1 + num2}`];
      explanation = `The coefficient is the numerical factor multiplying the variable ${v}, which is ${num1}.`;
      break;
    }

    case "w5": {
      // Substitution Station
      const val = getRandomInt(rng, 2, 7);
      const coeff = num1;
      const constVal = num2;
      const evaluated = coeff * val + constVal;
      stem = `Evaluate the expression ${coeff}${v} + ${constVal} when ${v} = ${val}.`;
      correctAnswer = `${evaluated}`;
      distractors = [`${coeff * val}`, `${coeff + val + constVal}`, `${evaluated + getRandomInt(rng, 1, 3)}`];
      explanation = `Substitute ${v} = ${val}: ${coeff}(${val}) + ${constVal} = ${coeff * val} + ${constVal} = ${evaluated}.`;
      break;
    }

    case "w6": {
      // Like Terms Lagoon
      const coeffA = num1;
      const coeffB = num2;
      const constA = num3;
      const totalCoeff = coeffA + coeffB;
      stem = `Simplify by combining like terms: ${coeffA}${v} + ${constA} + ${coeffB}${v}.`;
      correctAnswer = `${totalCoeff}${v} + ${constA}`;
      distractors = [`${totalCoeff + constA}${v}`, `${coeffA}${v} + ${coeffB + constA}`, `${coeffA * coeffB}${v} + ${constA}`];
      explanation = `Combine like terms ${coeffA}${v} + ${coeffB}${v} = ${totalCoeff}${v}. The constant ${constA} remains unchanged: ${totalCoeff}${v} + ${constA}.`;
      break;
    }

    case "w7": {
      // Fraction Field
      if (qIndex % 2 === 1) {
        stem = `${name} divides ${v} chocolates equally among ${num1} friends. Which expression represents each friend's share?`;
        correctAnswer = `${v}/${num1}`;
        distractors = [`${num1}/${v}`, `${num1}${v}`, `${v} - ${num1}`];
        explanation = `Dividing ${v} by ${num1} is written in fractional notation as ${v}/${num1}.`;
      } else {
        stem = `Write 'the quantity ${v} plus ${num2}, divided by ${num1}' as an algebraic fraction.`;
        correctAnswer = `(${v} + ${num2})/${num1}`;
        distractors = [`${v} + ${num2}/${num1}`, `${num1}/(${v} + ${num2})`, `${num1}${v} + ${num2}`];
        explanation = `The quantity (${v} + ${num2}) is placed in the numerator: (${v} + ${num2})/${num1}.`;
      }
      break;
    }

    case "w8": {
      // Word Problem Woods
      const pricePerItem = num1;
      const bonusMoney = num2 * 5;
      stem = `${name} earns $${pricePerItem} for every car washed. ${name} also receives a $${bonusMoney} tip from their neighbor. If ${name} washes ${v} cars, write an expression for total earnings in dollars.`;
      correctAnswer = `${pricePerItem}${v} + ${bonusMoney}`;
      distractors = [`${pricePerItem + bonusMoney}${v}`, `${v} + ${pricePerItem * bonusMoney}`, `${pricePerItem}(${v} + ${bonusMoney})`];
      explanation = `Earning $${pricePerItem} per car gives ${pricePerItem}${v}. Adding the $${bonusMoney} tip gives ${pricePerItem}${v} + ${bonusMoney}.`;
      break;
    }

    case "w9": {
      // Mixed Market
      const c1 = num1;
      const c2 = num2;
      const val = getRandomInt(rng, 2, 5);
      const totalCoeff = c1 + c2;
      const evaluated = totalCoeff * val;
      stem = `First simplify ${c1}${v} + ${c2}${v}, then evaluate the simplified expression when ${v} = ${val}. What is the final value?`;
      correctAnswer = `${evaluated}`;
      distractors = [`${totalCoeff + val}`, `${c1 * val}`, `${evaluated + getRandomInt(rng, 2, 4)}`];
      explanation = `Simplifying ${c1}${v} + ${c2}${v} gives ${totalCoeff}${v}. Substituting ${v} = ${val} yields ${totalCoeff} × ${val} = ${evaluated}.`;
      break;
    }

    case "w10": {
      // Challenge Castle (Multi-step PSLE style)
      const multiplier = num1;
      const insideAdd = num2;
      const subVal = getRandomInt(rng, 2, 6);
      const step1 = multiplier * (subVal + insideAdd);
      stem = `Challenge Gate: Evaluate the two-operation expression ${multiplier}(${v} + ${insideAdd}) when ${v} = ${subVal}.`;
      correctAnswer = `${step1}`;
      distractors = [`${multiplier * subVal + insideAdd}`, `${subVal + insideAdd * multiplier}`, `${step1 + 5}`];
      explanation = `First compute inside brackets: (${subVal} + ${insideAdd}) = ${subVal + insideAdd}. Then multiply by ${multiplier}: ${multiplier} × ${subVal + insideAdd} = ${step1}.`;
      break;
    }

    default:
      stem = `What is the simplified form of ${v} + ${v}?`;
      correctAnswer = `2${v}`;
      distractors = [`${v}^2`, `2 + ${v}`, `${v}`];
      explanation = `${v} + ${v} = 2${v}.`;
  }

  // Ensure options are distinct
  const rawOptions = [correctAnswer, ...distractors];
  const uniqueOptions = Array.from(new Set(rawOptions));

  // If set shrank due to duplicate generator values, push fallback options
  let fallbackCount = 1;
  while (uniqueOptions.length < 4) {
    uniqueOptions.push(`${correctAnswer} + ${fallbackCount++}`);
  }

  const shuffledOptions = shuffleArray(rng, uniqueOptions);

  return {
    id: `${worldId}-q${qIndex}-${seed}`,
    worldId,
    questionNumber: qIndex,
    stem,
    options: shuffledOptions,
    correctAnswer,
    explanation,
    format: "mcq"
  };
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}
