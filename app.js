//write a program that takes two user inputs for first name and last name using prompt and merge them into a new variable titled full name. greet the user using his full name.

var firstName = prompt(" Enter your first name ");
var lastName = prompt(" Enter your last name ");
var fullName = firstName + lastName ;
document.write("Welcome!"+ fullName + "We're happy to have you. Let us know if you have any questions!");


//write a program to take a user input about his favorite mobile phone model and display the length of string in your browser.

var mobileModel = prompt("Enter your favorite mobile phone model:");
var modelLength = mobileModel.length;
alert("my favourite mobile phone model is " + mobileModel + " and the length of your favorite mobile phone model is: " + modelLength);


//write a program to find the index of letter "n" in the word "Pakistani" and display the result in your browser.

var word = "Pakistani";
var indexN = word.indexOf("n");
document.write("The index of letter 'n' in the word 'Pakistani' is: " + indexN);


//write a program to find the last index of letter "l" in the word "Hello World" and display the result in your browser.

var letter = "Hello World";
var lastIndexL = letter.lastIndexOf("l");
document.write("The last index of letter 'l' in the phrase 'Hello World' is: " + lastIndexL);


//write a program to find the character at 3rd index in the word "Pakistani" and display the result in your browser.

var word = "Pakistani";
var charAtIndex3 = word.charAt(3);
document.write("The character at index 3 in the word 'Pakistani' is: " + charAtIndex3);


//Repeat Q1 using string concat() method.

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
alert("Assalamualikum.." + fullName + "!");


//write a program to replace the "Hyder" to "Islam" in the word "Hyderabad" and display the result in your browser.

var cityName = "Hyderabad";
var newCity = cityName.replace("Hyder" , "Islam");
document.write("After replacement: " + newCity);


//write a program to replace all occurrences of "and" in the string with "&"  and display the result in your browser.

var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
document.write("After replacement:" + newMessage);


//write a program that converts a string "472" to a number 472. display the values & types in your browser.
 var stringNumber = "472"; 
 var numNumber = Number(stringNumber); 
 document.write("Value: " + numNumber + ", Type: " + typeof numNumber);


//write a program that takes user input. Convert and show the input in title case.

var userInput = prompt("Enter a string:");
var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toUpperCase();
console.log("Title Case: " + titleCaseInput);


//write a program that takes user input. Convert and show the input in title case.

var userInput = prompt("Enter a string:");
var titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
console.log("Title Case: " + titleCaseInput);


//write a program to convert the variable num to string.

var num = 35.36;
var strNum = num.toString().replace(".", "");
document.write("Number as string without dot: " + strNum);


//write a program to take user input and store username in a variable. if the username contains any special symbol among [@ . , !], prompt the user to enter a valid username.For character codes of [@ .
// Note:
//ASCII code of ! is 33
//ASCII code of , is 44
//ASCII code of . is 46
//ASCII code of @ is 64

var userName = prompt("Enter your username:");
var isValid = true;

for (var i = 0; i < userName.length; i++) {
    var code = userName.charCodeAt(i);


    if (code === 33 || code === 44 || code === 46 || code === 64) {
        isValid = false;
        break;
    }
}

if (isValid) {
    document.write("Username accepted: " + userName + "</br>");
} else {
    alert("Please enter a valid username (@ . , ! ) are not allowed");
}


//you have an array A = [cake", "apple pie", "cookie", "chips", "patties"] . Write a program to enable "search by user input" in an array. After searching, prompt the user whether the given item is found in the list or not. Note: Perform case insensitive search. Whether the user enters cookie, Cookie, COOKIE or coOkIE , program should inform about its 
// availability.Example:

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome! to JANNAT'S bakery .... Come in, get cozy, and smell the sugar. Everything is baked with love just for you.").toLowerCase();
var found = false;

for (var i = 0; i < A.length; i++) 
{
    if (A[i].toLowerCase() === userInput) 
    {
        found = true;
        break;
    }
}


if (found) 
    {
    document.write(userInput + " is <b>available</b> in our bakery ");
    } 
else {
    document.write("Sorry, " + userInput + " is <b>not available</b> in our bakery ");
     }


//write a program to take password as an input from user. The password must qualify these requirements:
//a. It should contain alphabets and numbers
//b. It should not start with a number
//c. It must at least 6 characters long
//If the password does not meet above requirements, prompt the user to enter a valid password.
//For character codes of a-z, A-Z & 0-9, refer to ASCII table at the end of this document.

var password = prompt("Enter your password:");
var hasAlphabet = false;
var hasNumber = false;

if (password.length < 6) 
{
    alert(" Your password must be atleast 6 characters long.");
}

else {
    var firstCharCode = password.charCodeAt(0);
    if (firstCharCode >= 48 && firstCharCode <= 57) 
{
        alert("Password should not start with a number.");
} 
    else {

        for (var i = 0; i < password.length; i++)
        {
            var code = password.charCodeAt(i);


            if (code >= 97 && code <= 122) 
            {
                hasAlphabet = true;
            }

            else if (code >= 65 && code <= 90) 
            {
                hasAlphabet = true;
            }
            else if (code >= 48 && code <= 57) 
            {
                hasNumber = true;
            }
        }

        if (hasAlphabet && hasNumber) 
        {
            document.write("Password is <b>valid</b>");
        } 
        else {
            alert("Password must contain both alphabets and numbers.");
        }
    }
}

//write a program to convert the following string to an array using string split method. Display the elements of array in your browser.

var university = "Jinnah University for Women";
var array = university.split("");
for (var i = 0; i < array.length; i++) 
{
    document.write(array[i] + "<br>");
}


//write a program to display the last character of a user input.

var userInput = prompt("Enter a string:");
var lastChar = userInput.charAt(userInput.length - 1);
document.write("The last character of your input is: " + lastChar);


//you have a string "The quick brown fox jumps over the lazy dog". Write a program to count number of occurrences of word "the" in given string.

var text = "The quick brown fox jumps over the lazy dog";
var lowerText = text.toLowerCase();
var words = lowerText.split(" ");
var count = 0;
for (var i = 0; i < words.length; i++) 
{
    if (words[i] === "the") 
    {
        count++;
    }
}

//---------------------------THE END----------------------------//