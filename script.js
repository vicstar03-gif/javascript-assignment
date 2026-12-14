//Print Array Elements
let fruits = ["Apple", "Mango", "Banana", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
//Print Array Numbers
let numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
//Print Array Indexes
let names = ["John", "Mary", "Peter", "Jane"];

for (let i = 0; i < names.length; i++) {
    console.log(i, names[i]);
}
//Calculate the Sum
let number = [5, 10, 15, 20, 25];
let sum = 0;

for (let i = 0; i < number.length; i++) {
    sum += number[i];
}
console.log(sum);
//Find the Largest Number
let num = [12, 45, 7, 89, 23, 56];
let largest = num[0];

for (let i = 1; i < num.length; i++) {
    if (num[i] > largest) {
        largest = num[i];
    }
}
console.log(largest);
//Count Even Numbers
let nums = [2, 5, 8, 11, 14, 17, 20];
let evenCount = 0;
for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        evenCount++;
    }
}
console.log(evenCount);
//Print Numbers in Reverse
let arr = [1, 2, 3, 4, 5];
for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
}

//Section 2: Intermediate (Questions 8–15)
//Find the Smallest Number
let numbersArray = [34, 12, 89, 5, 67, 2];
let smallest = numbersArray[0];

for (let i = 1; i < numbersArray.length; i++) {
    if (numbersArray[i] < smallest) {
        smallest = numbersArray[i];
    }
}
console.log(smallest);
//Count Positive and Negative Numbers
let numArray = [10, -5, 20, -8, 0, 15, -3];
let positiveCount = 0;
let negativeCount = 0;

for (let i = 0; i < numArray.length; i++) {
    if (numArray[i] > 0) {
        positiveCount++;
    } else if (numArray[i] < 0) {
        negativeCount++;
    }
}
console.log("Positive numbers:", positiveCount);
console.log("Negative numbers:", negativeCount);
//Create a New Array of Even Numbers
let allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];

for (let i = 0; i < allNumbers.length; i++) {
    if (allNumbers[i] % 2 === 0) {
        evenNumbers.push(allNumbers[i]);
    }
}
console.log("Even numbers:", evenNumbers);
//calculate the Average
let marks = [70, 85, 90, 65, 80];
let sums = 0;
for (let i = 0; i < marks.length; i++) {
    sums += marks[i];
}
let average = sums / marks.length;
console.log("Average:", average);
//Search for an Element
let namelist = ["Brian", "John", "Mary", "Peter"];
let searchName = "Mary";
let found = false;

for (let i = 0; i < namelist.length; i++) {
    if (namelist[i] === searchName) {
        found = true;
        break;
    }
}
if (found) {
    console.log(searchName + "Name found");
} else {
    console.log(searchName + " Name not found");
}
//Count Occurrences
let numberArray = [2, 5, 2, 8, 2, 9, 5, 2];
let count = 0;
for (let i = 0; i < numberArray.length; i++) {
    if (numberArray[i] === 2) {
        count++;
    }
}
console.log(count);
//Multiply Every Element
let numsArray = [1, 2, 3, 4, 5];
for (let i = 0; i < numsArray.length; i++) {
    numsArray[i] *= 2;
}
console.log(numsArray);
//Combine Two Arrays
let firstArray = [1, 2, 3];
let secondArray = [4, 5, 6];
let combinedArray = [];
for (let i = 0; i < firstArray.length; i++) {
    combinedArray.push(firstArray[i]);
}
for (let i = 0; i < secondArray.length; i++) {
    combinedArray.push(secondArray[i]);
}
console.log(combinedArray);

//Section 3: Hard (Questions 16–20)
//Find Duplicate Numbers
let numsList = [1, 2, 3, 4, 2, 5, 3, 6];
let duplicates = [];
for (let i = 0; i < numsList.length; i++) {
    for (let j = i + 1; j < numsList.length; j++) {
        if (numsList[i] === numsList[j] && !duplicates.includes(numsList[i])) {
            duplicates.push(numsList[i]);
        }
    }
}
console.log(duplicates);
//Remove Duplicate Elements
let numsList2 = [1, 2, 2, 3, 4, 4, 5, 1];
let uniqueNumbers = [];
for (let i = 0; i < numsList2.length; i++) {
    if (!uniqueNumbers.includes(numsList2[i])) {
        uniqueNumbers.push(numsList2[i]);
    }
}
console.log(uniqueNumbers);
//Find the Second Largest Number
let numsList3 = [10, 45, 20, 89, 67, 89, 34];
let largestNum = -Infinity;
let secondLargestNum = -Infinity;
for (let i = 0; i < numsList3.length; i++) {
    if (numsList3[i] > largestNum) {
        secondLargestNum = largestNum;
        largestNum = numsList3[i];
    } else if (numsList3[i] > secondLargestNum && numsList3[i] !== largestNum) {
        secondLargestNum = numsList3[i];
    }
}
console.log(secondLargestNum);
//Compare Two Arrays
let array1 = [1, 2, 3, 4, 5];
let array2 = [1, 2, 3, 4, 6];
let areEqual = true;
let difference = [];

for (let i = 0; i < array1.length; i++) {
    let found = false;

    for (let j = 0; j < array2.length; j++) {
        if (array1[i] === array2[j]) {
            found = true;
        }
    }

    if (!found) {
        difference.push(array1[i]);
    }
}

console.log(difference);
//Nested Array Challenge
let students = [
    [80, 75, 90],
    [60, 85, 70],
    [95, 90, 85]
];
let highestAverage = 0;
let topStudentIndex = -1;

for (let i = 0; i < students.length; i++) {
    let total = 0;
    for (let j = 0; j < students[i].length; j++) {
        total += students[i][j];
    }
    let average = total / students[i].length;
    if (average > highestAverage) {
        highestAverage = average;
        topStudentIndex = i;
    }
}
console.log(topStudentIndex);