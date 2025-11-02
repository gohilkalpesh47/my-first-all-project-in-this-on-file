function mycard(thumbnail1, time1,title1, logo1, chname, views,duration1 ){

let viewStr

if (views >= 1000 && views < 1000000) {
    viewStr = views / 1000 + "K"
}
else if (views >= 1000000) {
    viewStr = views / 1000000 + "M"

}
else {
    viewStr = views
}
let html= `<div class="container">
        <div class="thumbnail">
            <img src="${thumbnail1}" alt="Video thumbnail">
            <div class="time">${time1}</div>
        </div>

        <div class="box">
            <h3 class="title">${title1}</h3>

            <div class="innerbox">
                <div class="icon"><img src="${logo1}" alt="">
                    <div class="channel-name">${chname}</div>
                </div>

                <div class="views">• ${viewStr} views</div>
                <div class="duration">• ${duration1} months</div>
            </div>
        </div>
    </div>`
    document.querySelector(".main").innerHTML =document.querySelector(".main").innerHTML + html
}

mycard("vyclvUeQ4bo-HD.jpg","02:45", "Jethalal kispe gussa ho rha hai or kyo 😢", "t6oj3a2Rw9s-HD.jpg","TMKOC",524668,8 )
mycard("t6oj3a2Rw9s-HD.jpg","02:45", "Sajna Tenu ek baat kehnda chahta hu❤️", "t6oj3a2Rw9s-HD.jpg","T-SERIES",524668,8 )