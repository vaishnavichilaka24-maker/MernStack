console.log("vaishu")
//console.log(vaishu)
console.log(26)
console.log(true)
const a = 4;
console.log (a)
//a = 67;
{
    const b=20;
    console.log(20)
}
//console.log(b)
{
    var c=10;
    console.log(c)
}
console.log(c)
 let d=10;
    console.log(d)

    d=56
    console.log(d)

    d=9.6
    console.log(d);

    d=true
    console.log(d)

    var e=10;
    console.log(e)

    e="vaishu"
    console.log(e)

    e=56
    console.log(e)

    e=9.6
    console.log(e);

    e=true
    console.log(e)

    let i=0;
    do{
        console.log(i);
        i++;
    }while(i<=5)

        let j = 5;
         do{
        console.log(j);
            j++;
    }while(j<5)

        console.log("=====Array=====")

        let arr = [10, " vaishu" ,true, 25.38,92];
        console.log(arr);

        for(let x of arr) {
            console.log(x);
        }
        let obj = {
            "key":"value",
            "Name":"vaishu",
            "Age":18,
            "city":"vizag"
        }
        for(let x in obj){
            console.log(x);
           console.log(x + ":"+obj[x]);
        }