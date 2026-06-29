const images=[
    "images.jpeg",
    "img1.jpg",
    "img22.jpg",
    "img27.jpg"
];

let index=0;
setInterval(() =>{
    index=(index+1)%images.length;
    document.getElementById("slider").src=
    images[index];
},4000);

