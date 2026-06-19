const arrayContainer = document.querySelector(".array-container");
const generateBtn = document.querySelector(".generate-btn");
const bubbleBtn = document.querySelector(".bubble-btn");
const selectionBtn = document.querySelector(".selection-btn");
const insertionBtn = document.querySelector(".insertion-btn");
const sizeSlider = document.querySelector(".size-slider");
const sizeValue = document.querySelector(".size-value");
const speedSlider = document.querySelector(".speed-slider");
const speedValue = document.querySelector(".speed-value");
const comparisonCount = document.querySelector(".comparison-count");
const swapCount = document.querySelector(".swap-count");
const algorithmName = document.querySelector(".algorithm-name");
const bestCase = document.querySelector(".best-case");
const averageCase = document.querySelector(".average-case");
const worstCase = document.querySelector(".worst-case");
const spaceCase = document.querySelector(".space-case");

let array = [];
let isSorting = false;

sizeSlider.addEventListener("input", () => {
  sizeValue.textContent = sizeSlider.value;
  generateArray();
});

speedSlider.addEventListener("input", () => {
  speedValue.textContent = speedSlider.value;
});

function generateArray() {
  array = [];
  arrayContainer.innerHTML = "";

  for (let i = 0; i < sizeSlider.value; i++) {
    const value = Math.floor(Math.random() * 300) + 20;
    array.push(value);

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;

    arrayContainer.appendChild(bar);
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function bubbleSort() {
  if (isSorting) return;
  updateComplexity("Bubble Sort", "O(n)", "O(n²)", "O(n²)", "O(1)");
  isSorting = true;
  generateBtn.disabled = true;
  bubbleBtn.disabled = true;
  selectionBtn.disabled = true;
  insertionBtn.disabled = true;
  let comparisons = 0;
  let swaps = 0;
  comparisonCount.textContent = 0;
  swapCount.textContent = 0;
  const bars = document.querySelectorAll(".bar");

  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      comparisons++;
      comparisonCount.textContent = comparisons;

      bars[j].style.backgroundColor = "#f78166";
      bars[j + 1].style.backgroundColor = "#f78166";

      await sleep(speedSlider.value);

      if (array[j] > array[j + 1]) {
        swaps++;
        swapCount.textContent = swaps;

        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;

        bars[j].style.height = `${array[j]}px`;
        bars[j + 1].style.height = `${array[j + 1]}px`;
      }

      bars[j].style.backgroundColor = "#58a6ff";
      bars[j + 1].style.backgroundColor = "#58a6ff";
    }

    bars[array.length - i - 1].style.backgroundColor = "#3fb950";
  }

  bars[0].style.backgroundColor = "#3fb950";
  generateBtn.disabled = false;
  bubbleBtn.disabled = false;
  selectionBtn.disabled = false;
  insertionBtn.disabled = false;

  isSorting = false;
}

async function selectionSort() {
  if (isSorting) return;
  updateComplexity("Selection Sort", "O(n²)", "O(n²)", "O(n²)", "O(1)");
  isSorting = true;

  generateBtn.disabled = true;
  bubbleBtn.disabled = true;
  selectionBtn.disabled = true;
  insertionBtn.disabled = true;

  let comparisons = 0;
  let swaps = 0;

  comparisonCount.textContent = 0;
  swapCount.textContent = 0;

  const bars = document.querySelectorAll(".bar");

  for (let i = 0; i < array.length - 1; i++) {
    let minIndex = i;

    bars[minIndex].style.backgroundColor = "#d2a8ff";

    for (let j = i + 1; j < array.length; j++) {
      comparisons++;
      comparisonCount.textContent = comparisons;

      bars[j].style.backgroundColor = "#f78166";

      await sleep(speedSlider.value);

      if (array[j] < array[minIndex]) {
        bars[minIndex].style.backgroundColor = "#58a6ff";

        minIndex = j;

        bars[minIndex].style.backgroundColor = "#d2a8ff";
      }

      if (j !== minIndex) {
        bars[j].style.backgroundColor = "#58a6ff";
      }
    }

    if (minIndex !== i) {
      swaps++;
      swapCount.textContent = swaps;

      let temp = array[i];
      array[i] = array[minIndex];
      array[minIndex] = temp;

      bars[i].style.height = `${array[i]}px`;

      bars[minIndex].style.height = `${array[minIndex]}px`;
    }

    bars[i].style.backgroundColor = "#3fb950";
  }

  bars[array.length - 1].style.backgroundColor = "#3fb950";

  generateBtn.disabled = false;
  bubbleBtn.disabled = false;
  selectionBtn.disabled = false;
  insertionBtn.disabled = false;

  isSorting = false;
}

async function insertionSort() {
  if (isSorting) return;
  updateComplexity("Insertion Sort", "O(n)", "O(n²)", "O(n²)", "O(1)");
  isSorting = true;

  generateBtn.disabled = true;
  bubbleBtn.disabled = true;
  selectionBtn.disabled = true;
  insertionBtn.disabled = true;

  let comparisons = 0;
  let swaps = 0;

  comparisonCount.textContent = 0;
  swapCount.textContent = 0;

  const bars = document.querySelectorAll(".bar");

  bars[0].style.backgroundColor = "#3fb950";

  for (let i = 1; i < array.length; i++) {
    let key = array[i];

    let j = i - 1;

    bars[i].style.backgroundColor = "#d2a8ff";

    await sleep(speedSlider.value);

    while (j >= 0 && array[j] > key) {
      comparisons++;

      comparisonCount.textContent = comparisons;

      bars[j].style.backgroundColor = "#f78166";

      await sleep(speedSlider.value);

      array[j + 1] = array[j];

      bars[j + 1].style.height = `${array[j + 1]}px`;

      swaps++;

      swapCount.textContent = swaps;

      bars[j].style.backgroundColor = "#3fb950";

      j--;
    }

    array[j + 1] = key;

    bars[j + 1].style.height = `${key}px`;

    for (let k = 0; k <= i; k++) {
      bars[k].style.backgroundColor = "#3fb950";
    }
  }

  generateBtn.disabled = false;
  bubbleBtn.disabled = false;
  selectionBtn.disabled = false;
  insertionBtn.disabled = false;

  isSorting = false;
}

generateBtn.addEventListener("click", generateArray);
bubbleBtn.addEventListener("click", bubbleSort);
selectionBtn.addEventListener("click", selectionSort);
insertionBtn.addEventListener("click", insertionSort);
generateArray();

function updateComplexity(algorithm, best, average, worst, space) {
  algorithmName.textContent = algorithm;

  bestCase.textContent = best;

  averageCase.textContent = average;

  worstCase.textContent = worst;

  spaceCase.textContent = space;
}
