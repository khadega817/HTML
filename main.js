const employe1= {
    name: "John Doe",
    age: 30,
    jopTitle: "Software Engineer",
    isManager : false,
    skills: ["JavaScript", "React", "Node.js", "CSS"],
    salary: [ 90, 95, 100 ],   
    country: "USA",
    city: "New York", 
}
   
console .log(typeof employe1 )


const employe2= {
    name: "John Doe",
    age: 30,
    jopTitle: "Software Engineer",
    isManager : false,
    skills: ["JavaScript", "React", "Node.js", "CSS"],
    salary: [ 90, 95, 100 ],   
    country: "USA",
    city: "New York", 
}


console .log(typeof employe2 )




const employe3= {
    name: "John Doe",
    age: 30,
    jopTitle: "Software Engineer",
    isManager : false,
    skills: ["JavaScript", "React", "Node.js", "CSS"],
    salary: [ 90, 95, 100 ],   
    country: "USA",
    city: "New York", 
}

console .log(typeof employe3 )




var employees = [employe1, employe2, employe3];
console.log(employees);

console.log(employe1.name);
console.log(employe1.jopTitle);
console.log(employe1.isManager);
var totalSalary1 = employe1.salary[0] + employe1.salary[1] + employe1.salary[2];
var avg = totalSalary1 / employe1.salary.length;
console.log( avg);

var salary2month = totalSalary1 * 2
console.log( salary2month);



console.log(employe2.name);
console.log(employe2.jopTitle);
console.log(employe2.isManager);
var totalSalary2 = employe2.salary[0] + employe2.salary[1] + employe2.salary[2];
var avg = totalSalary2 / employe2.salary.length;
console.log( avg);

var salary2month = totalSalary2 * 2
console.log( salary2month);





console.log(employe3.name);
console.log(employe3.jopTitle);
console.log(employe3.isManager);
var totalSalary3 = employe3.salary[0] + employe3.salary[1] + employe3.salary[2];
var avg = totalSalary3 / employe3.salary.length;
console.log( avg);

var salary2month = totalSalary3 * 2
console.log( salary2month);






var totalSalaryCompany = totalSalary1 + totalSalary1 + totalSalary1
console .log (totalSalaryCompany);




const sentence = "Hi My Name is Khadija and I am 21 years old i work as Software Engineer My salary is 5000$ I live in Cairo and I am a manager true my skills is 3."

console .log (sentence )