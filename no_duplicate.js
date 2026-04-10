function noDuplicate(array){
    const unique=[];
    for(const item of array ){
        if(unique.includes(item)==false){
            unique.push(item)
        }

    }
    return unique;
}

const multiName =['abul','kabul','abul','babul','khabul']
const uniqueArray = noDuplicate(multiName);

console.log(uniqueArray);