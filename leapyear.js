
function isLeapYear(year){

    if(year % 100 !== 0 && year % 4 == 0){
        console.log('Yes Leap Year');
    }
    else if(year % 100 == 0 && year % 400 == 0){
        console.log('Yes Leap Year');
    }

    else{
        console.log('Not leap Year');
    }
}

isLeapYear(2052);


/////////////  OR ////////