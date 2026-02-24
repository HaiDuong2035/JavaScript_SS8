const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper",
];
const filterPlayersByPosition = (pos, list) => {
    let result = list.filter(item => {
        return item.includes(pos);
    });
    return result;
};
console.log(filterPlayersByPosition("Forward",players));