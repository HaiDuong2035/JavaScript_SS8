// HOF
// const sum = (a, b) => {
//     return a + b;
// }
const handleSum = (callback) => {
    console.log(callback(1, 2));
}
// handleSum(sum);
handleSum((a, b) => {
    return a + b;
});

// forEach();
let listNum = [10, 20, 30, 40, 50];
for (let i = 0; i <listNum.length; i++){
    console.log(listNum[i]);
}
listNum.forEach((item, index, array) => {
    console.log(`${index}: ${item}`);
    console.log(array);
});
const newList = listNum.map((num, index, array) => {
    if (index % 2 === 0) {
        num = num * 2;
    }
    return num;
});
console.log(newList);
const num = [1, 2, 3, 4];
const newNum = num.filter(item => item % 2 === 0);
console.log(newNum);
sum = num.reduce((acc, curent, index, array) => {
    return (acc *= curent);
},1);
console.log(sum);