
let letterSearch = ['non', 'asal', 'banan', 'olma', 'aziza', 'Gul', 'mashina','ndh'];

let nBor = letterSearch.filter(word => word.toLowerCase().includes('n'));

let nYoQ = letterSearch.filter(word => !word.toLowerCase().includes('n'));

console.log(nBor, "'n' harfi ishtirok etgan so'zlar");
console.log(nYoQ, "'n' harfi ishtirok etmagan so'zlar");
