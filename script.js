class Person {
    constructor(name,age,job){
        this.name = name;
        this.age = age;
        this.job = job;
    
    }

    fullData(){
        return`Hi, I'm ${this.name}, i am ${this.age} years old, i'm a${this.job}`;
    }
}

let person1 = new Person('ronaldo',42,'football player');
console.log(person1);

