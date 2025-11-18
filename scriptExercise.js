/* const nums = [10, 20, 30];
console.log(nums);
nums[2] = 99;
console.log(nums);

function getLastElement(array) {
    lastIndex = array.length - 1;
    console.log(array[lastIndex]);
};

getLastElement(nums);
getLastElement(['Cap', 'Jack', 'Sparrow']);


function arraySwap(array) {
    firstElement = array[0];
    lastIndex = array.length - 1;
    array[0] = array[lastIndex];
    array[lastIndex] = firstElement;
    console.log(array);
};

arraySwap(nums);
arraySwap([1, 2, 3, 4, 5]);
arraySwap(['hi', 'hello', 'welcome', 'thank you']); */


/* for(i = 0; i <= 10; i += 2) {
    console.log(i);
};

for(i = 5; i >= 0; i--) {
    console.log(i);
}; */

/* let i = 0;

while (i <= 10) {
    console.log(i);
    i += 2;
}

let j = 5;

while (j >= 0) {
    console.log(j);
    j--;
} */

/* const nums = [1, 2, 3];
const result = [];

for(i=0; i < nums.length; i++) {
    result.push(nums[i] + 1);
}
console.log(result); */



/* function addOne(array) {

    const result = [];

    for (i=0; i < array.length; i++){
        result.push(array[i] + 1);
    }
    console.log(result);
}

addOne([1, 2, 3]);
addOne([-2, -1, 0, 99]); */

/* function addNum(array, num) {
    let result = [];
    for (i=0; i<array.length; i++) {
        result.push(array[i] + num)
    }
    console.log(result);
}

addNum([1, 2, 3], 2);
addNum([1, 2, 3], 3);
addNum([-2, -1, 0, 99], 2); */

/* function addArrays(array1 = [0,0], array2 = [0,0]) {
    let result = [];
    for(i = 0; i < array1.length; i++) {
        result.push(array1[i] + array2[i]);
    }
    console.log(result);
}

addArrays([1, 2], [2 , 3]);
addArrays([1, 1, 2], [1, 1, 3]);
addArrays([1, 2, 3], [4, 5, 6]); */

/* function countPositive (array) {
    let count = 0;
    for (i = 0; i < array.length; i++) {
        if (array[i] >= 0) {
            count++;
        }
    }
    console.log(count);
}

countPositive([1, -3, 5]);
countPositive([-2, 3, -5, 7, 10]); */

/* function minMax (array) {
    const result = {
        min: null, // Default to first element
        max: null // Default to first element
    };
    

    for(let i = 0; i < array.length; i++) {
        const value = array[i];

        if (array.length === 0) {
            result.min = null;
            result.max = null;
        }else {
            if (value < result.min) {
                result.min = value;
            }

            if (value > result.max) {
                result.max = value;
            }

            if (array.length === 1) {
                result.min = array[0];
                result.max = array[0];
            }
        }
    }
    
    console.log(result);
    // return result;
}

minMax([1, 2, 3]);
minMax([-2, -1, 0, 99]);
minMax([]);
minMax([5]); */


function countWords(array) {
    const result = {};

    for (let i = 0; i < array.length; i++) {
        const word = array[i]; 
        // Check if the word already exists in the result object
        // If it does, increment its count; if not, initialize it with a count of 1
        
        if (result[word]) {
            // If the word already exists in the result, increment its count
            result[word]++;
        } else {
            // If the word does not exist, initialize it with a count of 1
            result[word] = 1;
        }
    }
    console.log(result);
}

countWords(['apple', 'banana', 'apple', 'orange', 'banana', 'apple']);
countWords(['hello', 'world', 'hello', 'javascript']);



