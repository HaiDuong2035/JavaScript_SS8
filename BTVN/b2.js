const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];
const getUpperNames = playerNames.map((item) => {
        return item.toUpperCase();
    });
console.log(getUpperNames);