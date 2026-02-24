const players = [
    "Messi - Forward - 25",
    "Ronaldo - Forward - 30",
    "Neymar - Forward - 18",
    "De Bruyne - Midfielder - 8",
    "Kante - Midfielder - 2",
    "Van Dijk - Defender - 5",
    "Alisson - Goalkeeper - 0",
];
const newPlayer = players.map(item => {
    let newItem = item.split("-");
    return newItem[0];
});
console.log(newPlayer.reverse());