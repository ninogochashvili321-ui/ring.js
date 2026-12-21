// Declare apprentice information
const apprenticeName = "Nino";
const birthYear = 1994;
const isActive = true;
let rank = "შეგირდი";
let completedQuests = 1;

// Calculate apprentice age
const currentYear = 2026;
const age = currentYear - birthYear;

// Print apprentice information
console.log(apprenticeName);
console.log(birthYear);
console.log(isActive);
console.log(rank);
console.log(completedQuests);
console.log(age);

// Check variable types
console.log(typeof apprenticeName);
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rank);
console.log(typeof completedQuests);

// Print the full apprentice ring description
console.log(`==========
Apprentice Card
Name: ${apprenticeName}
Birth year: ${birthYear}
Active status: ${isActive}
Rank: ${rank}
Completed quests: ${completedQuests}
Age: ${age}
==========`);

// Update rank and completed quests
rank = "ოსტატი";
completedQuests = 2;

// Print updated apprentice card
console.log(`==========
Apprentice Card
Name: ${apprenticeName}
Birth year: ${birthYear}
Active status: ${isActive}
Rank: ${rank}
Completed quests: ${completedQuests}
Age: ${age}
==========`); 