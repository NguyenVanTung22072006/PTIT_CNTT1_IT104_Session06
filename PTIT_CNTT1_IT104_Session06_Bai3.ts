// abstract method
abstract class Animal2 {
    abstract makeSound(): void; 
}

// normal method
abstract class Animal3 {
    move(): void { 
        console.log("The animal moves.");
    }
}

// Abstract Method được khai báo trong abstract class nhưng không có phần thân , dùng khi muốn các lớp con phải có phương thức đó, nhưng cách thực hiện thì tùy từng lớp con
// Method Là phương thức có phần thân , dùng khi muốn một phương thức chung có sẵn để tái sử dụng