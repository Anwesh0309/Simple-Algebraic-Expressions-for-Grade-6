import { createRNG, getRandomInt, getRandomItem, shuffleArray } from './rng.js';

const NAMES = ["Mika", "Byte", "Leo", "Emma", "Oliver", "Sophia", "Liam", "Ava", "Lucas", "Chloe"];
const ITEMS = ["power cells", "energy crystals", "microchips", "gears", "circuits", "gadgets", "batteries", "sensors"];
const VARIABLES = ["x", "n", "a", "y", "p", "k", "b", "m"];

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
      // Code Cabin: One-step substitution
      if (qIndex % 2 === 1) {
        const val = getRandomInt(rng, 3, 9);
        const ans = num1 * val;
        stem = `Byte's gadget expression is ${num1}${v}. If ${v} = ${val}, what is the evaluated value?`;
        correctAnswer = `${ans}`;
        distractors = [`${num1 + val}`, `${ans + num1}`, `${ans - 1}`];
        explanation = `Substitute ${v} = ${val} into ${num1}${v}. Multiply ${num1} × ${val} = ${ans}.`;
      } else {
        const val = getRandomInt(rng, 4, 12);
        const ans = val + num2;
        stem = `Mika's formula is ${v} + ${num2}. Find the total value when ${v} = ${val}.`;
        correctAnswer = `${ans}`;
        distractors = [`${val * num2}`, `${ans + 2}`, `${val - num2}`];
        explanation = `Substitute ${v} = ${val} into ${v} + ${num2}. Compute ${val} + ${num2} = ${ans}.`;
      }
      break;
    }

    case "w2": {
      // Robot Workshop: Two-step substitution (+, −)
      const val = getRandomInt(rng, 3, 8);
      if (qIndex % 2 === 1) {
        const ans = num1 * val + num2;
        stem = `Evaluate the expression ${num1}${v} + ${num2} when ${v} = ${val}.`;
        correctAnswer = `${ans}`;
        distractors = [`${num1 * (val + num2)}`, `${num1 + val + num2}`, `${ans - num1}`];
        explanation = `Substitute ${v} = ${val}: ${num1}(${val}) + ${num2} = ${num1 * val} + ${num2} = ${ans}.`;
      } else {
        const subConst = getRandomInt(rng, 1, Math.min(6, num1 * val - 1));
        const ans = num1 * val - subConst;
        stem = `Evaluate ${num1}${v} − ${subConst} when ${v} = ${val}.`;
        correctAnswer = `${ans}`;
        distractors = [`${num1 * (val - subConst)}`, `${ans + subConst}`, `${num1 + val - subConst}`];
        explanation = `Substitute ${v} = ${val}: ${num1}(${val}) − ${subConst} = ${num1 * val} − ${subConst} = ${ans}.`;
      }
      break;
    }

    case "w3": {
      // Gadget Garage: Multiplication & Division
      if (qIndex % 2 === 1) {
        const val = getRandomInt(rng, 2, 6);
        const numerator = num1 * val;
        const ans = num1;
        stem = `Evaluate the expression ${numerator} / ${v} when ${v} = ${val}.`;
        correctAnswer = `${ans}`;
        distractors = [`${numerator - val}`, `${numerator * val}`, `${ans + 2}`];
        explanation = `Substitute ${v} = ${val}: ${numerator} ÷ ${val} = ${ans}.`;
      } else {
        const divisor = 2;
        const val = getRandomInt(rng, 2, 6) * 2; // ensure even number
        const ans = (num1 * val) / divisor;
        stem = `Evaluate ${num1}${v} / ${divisor} when ${v} = ${val}.`;
        correctAnswer = `${ans}`;
        distractors = [`${num1 * val}`, `${ans + divisor}`, `${num1 + val}`];
        explanation = `Substitute ${v} = ${val}: (${num1} × ${val}) ÷ ${divisor} = ${num1 * val} ÷ ${divisor} = ${ans}.`;
      }
      break;
    }

    case "w4": {
      // Bracket Bay: Brackets & Order of Operations
      const val = getRandomInt(rng, 2, 7);
      const mult = num1;
      const insideAdd = num2;
      const ans = mult * (val + insideAdd);
      stem = `Byte configures the bracket expression ${mult}(${v} + ${insideAdd}). Find the total when ${v} = ${val}.`;
      correctAnswer = `${ans}`;
      distractors = [`${mult * val + insideAdd}`, `${mult + val + insideAdd}`, `${ans - mult}`];
      explanation = `First evaluate inside brackets (${val} + ${insideAdd} = ${val + insideAdd}). Then multiply by ${mult}: ${mult} × ${val + insideAdd} = ${ans}.`;
      break;
    }

    case "w5": {
      // Formula Falls: Real-world formulas
      if (qIndex % 2 === 1) {
        const l = getRandomInt(rng, 5, 12);
        const b = getRandomInt(rng, 3, 8);
        const ans = 2 * (l + b);
        stem = `The perimeter formula for a circuit panel is P = 2(l + b). If length l = ${l} cm and width b = ${b} cm, calculate P.`;
        correctAnswer = `${ans} cm`;
        distractors = [`${l + b} cm`, `${2 * l + b} cm`, `${l * b} cm`];
        explanation = `Substitute l = ${l} and b = ${b}: P = 2(${l} + ${b}) = 2(${l + b}) = ${ans} cm.`;
      } else {
        const nVal = getRandomInt(rng, 4, 10);
        const costPerUnit = 5;
        const baseFee = 3;
        const ans = costPerUnit * nVal + baseFee;
        stem = `The cost formula for ${nVal} gadget parts is C = ${costPerUnit}n + ${baseFee}. If n = ${nVal}, find the total cost C in energy coins.`;
        correctAnswer = `${ans}`;
        distractors = [`${costPerUnit * nVal}`, `${costPerUnit + nVal + baseFee}`, `${ans - baseFee}`];
        explanation = `Substitute n = ${nVal}: C = ${costPerUnit}(${nVal}) + ${baseFee} = ${costPerUnit * nVal} + ${baseFee} = ${ans}.`;
      }
      break;
    }

    case "w6": {
      // Twin Towers: Two-variable substitution
      const aVal = getRandomInt(rng, 4, 8);
      const bVal = getRandomInt(rng, 2, 5);
      const ans = 3 * aVal - 2 * bVal;
      if (ans > 0) {
        stem = `Evaluate 3a − 2b when a = ${aVal} and b = ${bVal}.`;
        correctAnswer = `${ans}`;
        distractors = [`${3 * aVal + 2 * bVal}`, `${3 * bVal - 2 * aVal}`, `${ans + 3}`];
        explanation = `Substitute a = ${aVal} and b = ${bVal}: 3(${aVal}) − 2(${bVal}) = ${3 * aVal} − ${2 * bVal} = ${ans}.`;
      } else {
        const sumAns = 2 * aVal + 3 * bVal;
        stem = `Evaluate 2x + 3y when x = ${aVal} and y = ${bVal}.`;
        correctAnswer = `${sumAns}`;
        distractors = [`${2 * aVal * 3 * bVal}`, `${2 + aVal + 3 + bVal}`, `${sumAns - 2}`];
        explanation = `Substitute x = ${aVal} and y = ${bVal}: 2(${aVal}) + 3(${bVal}) = ${2 * aVal} + ${3 * bVal} = ${sumAns}.`;
      }
      break;
    }

    case "w7": {
      // Puzzle Peak: Word problems requiring substitution
      const perItem = num1;
      const count = getRandomInt(rng, 3, 9);
      const bonus = num2 * 2;
      const ans = perItem * count + bonus;
      stem = `${name} charges $${perItem} for each gadget repaired, plus a fixed setup fee of $${bonus}. If ${name} repairs ${count} gadgets (${v} = ${count}), what is the total charge in dollars?`;
      correctAnswer = `$${ans}`;
      distractors = [`$${perItem * count}`, `$${perItem + count + bonus}`, `$${ans - bonus}`];
      explanation = `Using formula Total = ${perItem}${v} + ${bonus}: Substitute ${v} = ${count} → ${perItem}(${count}) + ${bonus} = ${perItem * count} + ${bonus} = $${ans}.`;
      break;
    }

    case "w8": {
      // Mixed Meadow: Mixed operations
      const val = getRandomInt(rng, 3, 7);
      const mult1 = num1;
      const mult2 = num2;
      const ans = (mult1 + mult2) * val;
      stem = `Evaluate ${mult1}${v} + ${mult2}${v} when ${v} = ${val}.`;
      correctAnswer = `${ans}`;
      distractors = [`${mult1 * val + mult2}`, `${(mult1 + mult2) + val}`, `${ans - val}`];
      explanation = `Method 1: Combine like terms (${mult1} + ${mult2})${v} = ${mult1 + mult2}${v}. Substitute ${v} = ${val}: ${mult1 + mult2} × ${val} = ${ans}.`;
      break;
    }

    case "w9": {
      // Speed Station: Rapid substitution
      const val = getRandomInt(rng, 2, 10);
      const ans = num1 * val + 1;
      stem = `Rapid Fire: Find ${num1}${v} + 1 when ${v} = ${val}.`;
      correctAnswer = `${ans}`;
      distractors = [`${num1 * val}`, `${num1 + val + 1}`, `${ans + num1}`];
      explanation = `${num1}(${val}) + 1 = ${num1 * val} + 1 = ${ans}.`;
      break;
    }

    case "w10": {
      // Mastery Mountain: Boss round multi-step
      const aVal = getRandomInt(rng, 3, 6);
      const bVal = getRandomInt(rng, 2, 5);
      const ans = 4 * (aVal + bVal) - 3;
      stem = `Mastery Challenge: Evaluate 4(a + b) − 3 when a = ${aVal} and b = ${bVal}.`;
      correctAnswer = `${ans}`;
      distractors = [`${4 * aVal + bVal - 3}`, `${4 * (aVal + bVal)}`, `${ans + 5}`];
      explanation = `Step 1: Compute inside brackets (a + b) = ${aVal} + ${bVal} = ${aVal + bVal}. Step 2: Multiply by 4 → 4 × ${aVal + bVal} = ${4 * (aVal + bVal)}. Step 3: Subtract 3 → ${4 * (aVal + bVal)} − 3 = ${ans}.`;
      break;
    }

    default:
      stem = `Evaluate ${v} + 5 when ${v} = 7.`;
      correctAnswer = `12`;
      distractors = [`35`, `7`, `13`];
      explanation = `7 + 5 = 12.`;
  }

  // Ensure options are distinct
  const rawOptions = [correctAnswer, ...distractors];
  const uniqueOptions = Array.from(new Set(rawOptions));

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

