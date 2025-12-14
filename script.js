

var totalMarks = 980;
var marksObtained = 804;


var percentage = (marksObtained / totalMarks) * 100;


console.log("Marks Obtained:", marksObtained);
console.log("Total Marks:", totalMarks);
console.log("Calculated Percentage:", percentage + "%");






var usdAmount = 10;
var sarAmount = 25;

const usdToPkrRate = 279.81 ;
const sarToPkrRate = 74.68;

var totalPkr = (usdAmount * usdToPkrRate) + (sarAmount * sarToPkrRate);

alert("Total Currency in PKR: " + totalPkr);
