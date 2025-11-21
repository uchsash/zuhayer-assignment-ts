type mixedFormat = string | number | boolean;

function formatValue (value: mixedFormat): mixedFormat {
    
    if(typeof value === 'string'){
        return value.toUpperCase();
    } else if (typeof value === 'number'){
        return value * 10;
    }else {
        return !value;
    }
}


type ArrString = string | any[];

function getLength (value: ArrString): number {
    let lengths: number = 0;
    
    if(typeof value === 'string'){
        lengths = value.length;
    }else if(Array.isArray(value)){
        lengths = value.length;
    }

    return lengths;
}


class Person{
    name: string;
    age: number;

    constructor(name:string, age: number){
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`
    }
}


type Books = {
    title: string;
    rating: number; 
};

function filterByRating(bookList: Books[]): Books[] {
    return bookList.filter(book => book.rating >= 4)
}


type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function filterActiveUsers(usersarray: User[]) : User[] {
    return usersarray.filter(user => user.isActive)
}


interface Book {
  title: string,
  author: string,
  publishedYear: number,
  isAvailable: boolean,
};

function printBookDetails(bookDetails: Book): void {
    console.log(`Title: ${bookDetails.title}, Author: ${bookDetails.author}, Published: ${bookDetails.publishedYear}, Available: ${bookDetails.isAvailable ? 'Yes': 'No'}`)
}


type ArrayValue = (string | number)[];

function getUniqueValues(array1: ArrayValue, array2: ArrayValue): ArrayValue {
    let uniqueArray: ArrayValue = [];
    let mergedArray: ArrayValue = [...array1, ...array2];
    let i: number = 0;

    for(const eachValue of mergedArray){
        let isFound = false;

        for(const item of uniqueArray){
            if(item === eachValue){
                isFound = true;
                break;
            }
        }

        if(isFound == false){
            uniqueArray[i] = eachValue;
            i++;
        }
    }

    return uniqueArray;
}


interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(productList: Product[]): number{
    let totalPrice = productList.reduce((prevTotal, currentItem) => {
        const priceWithoutDisc = currentItem.price * currentItem.quantity;

        if(currentItem.discount){
            const discountedPrice = priceWithoutDisc * currentItem.discount / 100;

            return prevTotal + (priceWithoutDisc - discountedPrice);
        }

        return prevTotal + priceWithoutDisc;
    }, 0);
  
    return totalPrice;
}