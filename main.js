///1
input: [1, 2, 3]

input: [4, 1, 1, 1, 4]

input: [2, 2, 2, 2, 2, 2]



function umnojenie(arr){
    return arr.map(num => num * 2)
};

console.log(umnojenie([1, 2, 3]));
console.log(umnojenie([4, 1, 1, 1, 4]));
console.log(umnojenie([2, 2, 2, 2, 2, 2]));



//2
input: ['Привет', 'Пока', 'Снова привет']
input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
input: ['Пока', {'Цвет': 'Синий'}]


function deletesecond(arr){
return arr.filter (( item, index) => index % 2 === 0);
}

console.log(deletesecond(['Привет', 'Пока', 'Снова привет']));
console.log(deletesecond([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log(deletesecond(['Пока', {'Цвет': 'Синий'}]));



///3
input: [1, 2, 3, 4, 5]
input: [1, -2, 3, -4, 5]
input: []
input: [0]


function changeSign(arr) {
    return arr.map(num => num * - 1);
}

console.log(changeSign([1, 2, 3, 4, 5]));
console.log(changeSign([1, -2, 3, -4, 5]));
console.log(changeSign([]));
console.log(changeSign([0]));


//4
input: [0, 1, 2, 3, 5, 8, 13], 3

input: [0, 1, 2, 3, 5, 8, 13], 5


function getFirstElements(arr, num){
    return arr.slice(0, num);
}
console.log(getFirstElements([0, 1, 2, 3, 5, 8, 13], 3));

console.log(getFirstElements([0, 1, 2, 3, 5, 8, 13], 5));

//5
input: [22, -6, 32, 82, 9, 25]
input: [68, -1, 1, -7, 10, 10]
input: [11, -11]



function filterarr(arr){
    return arr.filter((item,index)=>{
        if (index === 0){
            return false  
        } 
        return item % index === 0 ;
    })
}
 console.log(filterarr ([22, -6, 32, 82, 9, 25]))
 console.log(filterarr ([68, -1, 1, -7, 10, 10]))
 console.log(filterarr ([11, -11]))


 
//6

input: [4, 6, 'Ivan', 5, 'Denis '] 



function strings(arr) {
    return arr.map(item => {
        
        if (typeof item === 'string') {
            return null; 
        }
    
       
        return item;
    });
}


console.log(strings([4, 6, 'Ivan', 5, 'Denis '])); 

