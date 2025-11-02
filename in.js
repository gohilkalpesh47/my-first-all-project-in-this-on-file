

function getData(Getdata) {
    return new Promise(resolve => {


        setTimeout(() => {

            console.log(Getdata)
            resolve("success")

        }, 2000)
    });
}

async function Mydata() {
    while(true){
    await getData("my");
    await getData("name");
    }}

Mydata()


