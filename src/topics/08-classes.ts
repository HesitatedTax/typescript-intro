export class Person{

    // public name: string;
    // private address: string ;

    constructor(public firstname: string, 
        public lastname: string, 
        private address: string = 'No address' ){
        // this.name = name ;
        // this.address= address ;
    }

}

// export class Hero extends Person {

    

//     constructor(
//         public alterEgo: string,
//         public age: number,
//          public realName: string ,
//     ){
//         super(realName, 'New York'
//         );
//     }
// }

export class Hero {
    // public person: Person;

    

    constructor(
        public alterEgo: string,
        public age: number,
         public realName: string ,
         public person: Person ,
    ){
    // this.person = new Person(realName);    
    }
}
const Tony = new Person('Tony','Stark', 'New York')
const ironman =  new Hero('IronMan',45, 'Tony', Tony);

console.log(ironman)
