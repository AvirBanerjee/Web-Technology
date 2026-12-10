class Student{
    constructor(name,age){
        this.name=name
        this.age=age
    }
    greet() {
       console.log(`${this.name} ,Welcome`) 
    }
    
}
class employee extends Student{
    constructor(name,age,salary,years){
        super(name,age)
        this.salary=salary
        this.years=years
    }
    static kaamKyaKArteHo(){
        console.log("kuch nhi")
    }
}
let employee_01=new employee("kuchbhi",-999,"thodisi","-0")
employee.kaamKyaKArteHo()


