let home = document.querySelector('#home');
let skills = document.querySelector('#skillsLink');
let about = document.querySelector('#about');
let contact = document.querySelector('#contactLink');
window.addEventListener('scroll', () => {
    home.classList.remove('active');
    skills.classList.remove('active');
    about.classList.remove('active');
    contact.classList.remove('active');

    if(window.scrollY >= 1334   ){
        contact.classList.add('active');
    }
    else if(window.scrollY >= 1000){
        about.classList.add('active');
    }
    else if(window.scrollY >= 400){
        skills.classList.add('active');
    }
    else{
        home.classList.add('active');
    }
});