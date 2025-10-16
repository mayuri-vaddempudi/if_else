// don't touch the window.addEventListener line, or the closing }); at the end of the file
window.addEventListener('load', function () {

    /*   
    Complete each exercise, test by running if.html, then comment out the code to stop it running again when you move on to subsequent exercises. 
    
    If you don't the prompts and alerts from previous exercises will run whenever you reload the page
    
    Use the exercise number as the variable for the prompt.
    
    Eg:
    let exercise1 = prompt("Enter a number");
    */

    /*let exercise1 = prompt("Enter a number");
    if (exercise1 > 5) {
       document.getElementById("result1").textContent = exercise1 + " is the greater than 5";
    }*/


    /* let exercise2 = prompt("Enter a number");
     if (exercise2 > 5) {
         document.getElementById("result2").textContent = exercise2 + " is the greater than 5";
     } else {
         document.getElementById("result2").textContent = exercise2 + " is the lessthan than 5";
     }*/


    /*let exercise3 = prompt("Enter a number");
    if (exercise3 > 5) {
        document.getElementById("resuli3").textContent = exercise3 + " is the greater than 5";
    } else {
        if (exercise3 < 5) {
            document.getElementById("resuli3").textContent = exercise3 + " is the less than 5";
        } else {
            document.getElementById("result3").textContent = exercise3 + " is equal to 5";
        }
    }*/

    /*let exercise4 = prompt("Enter a number")

    // Without parsing
    let withoutParsing = exercise4 * 10;
    let typeWithoutParsing = typeof exercise4;

    // With parsing
    let exercise4Parsed = Number(exercise4);
    let withParsing = exercise4Parsed * 10;
    let typeWithParsing = typeof exercise4Parsed;

    document.getElementById("result4").innerHTML = `
      <strong>Without parsing:</strong><br>
      Input: ${exercise4} (type: ${typeWithoutParsing})<br>
      10 times: ${withoutParsing}<br><br>

      <strong>With parsing:</strong><br>
      Input: ${exercise4Parsed} (type: ${typeWithParsing})<br>
      10 times: ${withParsing}
    `;*/

    /*let exercise5 = prompt("Enter a number")

    if (exercise5 >= 5 && exercise5 <= 10) {
        document.getElementById("result5").textContent = exercise5 + " is between 5 and 10 (inclusive).";
    } else {
        document.getElementById("result5").textContent = exercise5 + " is NOT between 5 and 10.";
    }*/

    /*let exercise6 = prompt("Enter a number")

    if (exercise6 < 5 || exercise6 > 10) {
        document.getElementById("result6").textContent = "Yes"
    } else {
        document.getElementById("result6").textContent = "No"
    }*/

    /*let exercise7 = prompt("Enter a number")

    if (exercise7 < 5) {
        document.getElementById("result7").textContent = exercise7 + "is less than 5";
    } else if (exercise7 > 10) {
        document.getElementById("result7").textContent = exercise7 + "is greater than 10";
    } else {
        document.getElementById("result7").textContent = exercise7 + "is between 5 to 10"
    }*/

    /*let num1 = Number(prompt("Enter the first number:"));
    let num2 = Number(prompt("Enter the second number:"));
    const result = document.getElementById("result8");

    if (num1 > num2) {
        result.textContent = num1 + " is larger than " + num2 + ".";
    } else if (num2 > num1) {
        result.textContent = num2 + " is larger than " + num1 + ".";
    } else {
        result.textContent = "Both numbers are equal.";
    }*/

    /*let num1 = Number(prompt("Enter the first number:"));
    let num2 = Number(prompt("Enter the second number:"));
    let num3 = Number(prompt("Enter the third number:"));

    let largest, middle, smallest;
    // Determine the largest
    if (num1 > num2 && num1 > num3) {
        largest = num1;
        if (num2 > num3) {
            middle = num2;
            smallest = num3;
        } else {
            middle = num3;
            smallest = num2;
        }
    } else if (num2 > num1 && num2 > num3) {
        largest = num2;
        if (num1 > num3) {
            middle = num1;
            smallest = num3;
        } else {
            middle = num3;
            smallest = num1;
        }
    } else {
        largest = num3;
        if (num1 > num2) {
            middle = num1;
            smallest = num2;
        } else {
            middle = num2;
            smallest = num1;
        }
    }

    // Show the result
    let resultText = "Numbers from largest to smallest: " + largest + ", " + middle + ", " + smallest;
    alert(resultText);
    document.getElementById("result9").textContent = resultText;*/

    let animalType = prompt("Are you a cat or a dog person?").toLowerCase();
    let breed, sound;

    if (animalType === "cat") {
        breed = prompt("Do you prefer a tabby or a tiger?").toLowerCase();
        if (breed === "tabby") {
            sound = "miaow";
        } else if (breed === "tiger") {
            sound = "growl";
        } else {
            sound = "unknown sound";
        }
    } else if (animalType === "dog") {
        breed = prompt("Do you prefer a chihuahua or a wolf?").toLowerCase();
        if (breed === "chihuahua") {
            sound = "yap";
        } else if (breed === "wolf") {
            sound = "howl";
        } else {
            sound = "unknown sound";
        }
    } else {
        breed = "unknown";
        sound = "unknown";
    }

    let resultText = "You chose: " + breed + ". It says: " + sound + ".";
    document.getElementById("result10").textContent = resultText;
});