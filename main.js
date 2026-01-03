var age = 17;
var visits = 3;
var birthyear = 2008;
var visitorName = "Jihan";
var productName ="Hot Chocolate";
var productQuantity = 8;
alert("I am " + age + " years old.");
alert("I have visited this site " + visits + " times.");
alert("I was born in " + birthyear + ".");
alert("My name is " + visitorName + ".");
alert("you've ordered " + productQuantity + " of " + productName + " from our store");  
var age = 17,visits = 3,birthyear = 2008;
var legalvariableName = "Legal varible names:\n" +
"1) myvar\n" +
"2) $money\n" +
"3) _name\n" +
"4) age1\n" +
"5) user_123";
var legalvariableName = legalvariableName + "\n\nIllegal variable names:\n" +
"1) 1stname (start with a number)\n" +
"2) my-var (hyphens are not allowed)\n" +
"3) var (reserved keywords)\n" +
"4) user name (no spaces allowed)\n" +
"5) @namee (special characters are not allowed)";
alert("Rules for naming JS variables");
alert("a) Variable names can only contain letters, numbers, dollar signs, and underscores. For example $my_1stVariable");
alert("b) Variables must begin with a letter, dollar sign, or underscore. For example $name, _name or name");
alert("c) Variable names are case sensitive");
alert("d) Variable names should not be JS keywords");
alert(legalvariableNames);
alert(illegalvariableNames);
alert("Declared variables in one statement:\nage = " + age + ", visits = " + visits + ", birthYear = " + birthyear);