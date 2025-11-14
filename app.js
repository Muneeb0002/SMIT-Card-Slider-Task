let employees = [
    {
        image: "https://avatars.githubusercontent.com/u/182341535?v=4",
        name: "M Muneeb",
        title: "Developer",
        description: "Lorem, ipsum..."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcjjW_9groeUNyQ7ilQYSVRYigwS_Ww6zquRZoQ6aWEzLvSal74Fvn-AR_1YSvs1lrKsE&usqp=CAU",
        name: "Abdullah",
        title: ".net Developer",
        description: "Lorem, ipsum..."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyoEMsxt5qkxYCnl7Wx9fRtS439zwUtv7i8PEcZWHNpNgbseY4eWQEE-9Zb55M2Y2DvFc&usqp=CAU",
        name: "Muhammad",
        title: "Backend Developer",
        description: "Lorem, ipsum..."
    },
    {
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_lBI5ZEAbB7cKDfaHczuCsy80bSNlIvNT9WS0UQRzUYgzLY4Fp0gjvqLQNLtgS2lGsSI&usqp=CAU",
        name: "Jawad",
        title: "frontend Developer",
        description: "Lorem, ipsum..."
    },
];


let heading = document.querySelector('h2');
let title = document.querySelector('p');
let description = document.querySelector('#description');
let image=document.querySelector('img')
console.log(image)


let starter = 0;


// NEXT BUTTON
function next() {
    starter++;

    if (starter >= employees.length) {
        starter = 0;
    }
    image.src=employees[starter].image  
    heading.innerHTML = employees[starter].name;
    title.innerHTML = employees[starter].title;
    description.innerHTML = employees[starter].description;
}


// PREVIOUS BUTTON
function previous() {
    starter--;

    if (starter < 0) {
        starter = employees.length - 1;
    }
    image.src=employees[starter].image    
    heading.innerHTML = employees[starter].name;
    title.innerHTML = employees[starter].title;
    description.innerHTML = employees[starter].description;
}
