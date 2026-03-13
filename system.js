function calculate(){

let age = Number(document.getElementById("age").value);
let heightCm = Number(document.getElementById("height").value);
let weight = Number(document.getElementById("weight").value);

if(!age || !heightCm || !weight){
document.getElementById("result").innerHTML="Please fill all fields";
return;
}

let gender = document.getElementById("gender").value;
let activity = Number(document.getElementById("activity").value);

let height = heightCm / 100;
let bmi = weight / (height * height);

let category="";
let explanation="";

if(bmi < 18.5){
category="Underweight";
explanation="Your BMI indicates you are underweight. Consider increasing calorie intake and focusing on nutritious foods.";
}
else if(bmi < 25){
category="Normal Weight";
explanation="Your BMI is in the healthy range. Maintain your current lifestyle with balanced diet and regular exercise.";
}
else if(bmi < 30){
category="Overweight";
explanation="Your BMI indicates you are slightly overweight. A balanced diet and regular physical activity can help improve your health.";
}
else{
category="Obese";
explanation="Your BMI indicates obesity. It may increase risk of health issues. Consider improving diet, exercise, and consulting a healthcare professional.";
}

let bmr;

if(gender==="male"){
bmr = 10*weight + 6.25*heightCm - 5*age + 5;
}else{
bmr = 10*weight + 6.25*heightCm - 5*age - 161;
}

let calories = bmr * activity;

document.getElementById("result").innerHTML =
"<b>BMI:</b> "+bmi.toFixed(2)+
"<br><b>Status:</b> "+category+
"<br><b>Maintenance Calories:</b> "+calories.toFixed(0)+" kcal/day"+
"<br><br><b>Health Advice:</b> "+explanation;

}