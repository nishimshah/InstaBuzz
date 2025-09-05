//sidebar
const menuItems = document.querySelectorAll('.menu-item');
//messages
const messagesNotification=document.querySelector('#messages-notification');
const messages=document.querySelector('.messages');
const message=messages.querySelectorAll('.message');
const messageSearch=document.querySelector('#message-search');
//theme
const theme= document.querySelector('#theme');
const themeModal = document.querySelector('.customize-theme');
const fontsizes = document.querySelectorAll('.choose-size span');
var root = document.querySelector(':root');
const colorpalette = document.querySelectorAll('.choose-color span');
const bg1 = document.querySelector('.bg-1');
const bg2 = document.querySelector('.bg-2');
const bg3 = document.querySelector('.bg-3');


//remove active class from all
const changeActiveItem = () => {
    menuItems.forEach(item => {
        item.classList.remove('active');
    })
}

menuItems.forEach(item =>{
    item.addEventListener('click',() => {
        changeActiveItem();
        item.classList.add('active');
        if(item.id != 'notifications'){
            document.querySelector('.notifications-popup').style.display='none';
        }
        else{
            document.querySelector('.notifications-popup').style.display='block';
            document.querySelector('#notifications .notification-count').style.display='none';
        }
    })
})

//search chat
const searchMessage = () =>{
    const val = messageSearch.value.toLowerCase();
    message.forEach(user =>{
        let name = user.querySelector('h5').textContent.toLowerCase();
        if(name.indexOf(val)!=-1){
            user.style.display='flex';
        }
        else{
            user.style.display='none';
        }
    })
}
//search chat
messageSearch.addEventListener('keyup',searchMessage);

//highlight messages
messagesNotification.addEventListener('click', () =>{
    messages.style.boxShadow = '0 0 1rem var(--color-primary)';
    messagesNotification.querySelector('.notification-count').style.display='none';
    setTimeout(() =>{
        messages.style.boxShadow = 'none';
    }, 2000);
})

//theme
//opens modal
const openThemeModal = () =>{
    themeModal.style.display='grid';
}
//closes modal
const closeThemeModal = (e) =>{
    if(e.target.classList.contains('customize-theme')){
        themeModal.style.display = 'none';
    }
}
//close modal
themeModal.addEventListener('click',closeThemeModal);
//open modal
theme.addEventListener('click',openThemeModal);


//font
//remove activeclass from font sixe
const removesizeselector = () =>{
    fontsizes.forEach(size =>{
        size.classList.remove('active');
    })
}

fontsizes.forEach(size => {
    
    size.addEventListener('click',() =>{
        removesizeselector();
        let fontsize;
        size.classList.toggle('active');
    if(size.classList.contains('font-size-1')){
        fontsize='10px';
        root.style.setProperty('----sticky-top-left','5.4rem');
        root.style.setProperty('----sticky-top-right','5.4rem');
    }
    else if(size.classList.contains('font-size-2')){
        fontsize='13px';
        root.style.setProperty('----sticky-top-left','5.4rem');
        root.style.setProperty('----sticky-top-right','-7rem');
    }
    else if(size.classList.contains('font-size-3')){
        fontsize='16px';
        root.style.setProperty('----sticky-top-left','-2rem');
        root.style.setProperty('----sticky-top-right','-17rem');
    }
    else if(size.classList.contains('font-size-4')){
        fontsize='19px';
        root.style.setProperty('----sticky-top-left','-5rem');
        root.style.setProperty('----sticky-top-right','-25rem');
    }
    else if(size.classList.contains('font-size-5')){
        fontsize='22px';
        root.style.setProperty('----sticky-top-left','-12rem');
        root.style.setProperty('----sticky-top-right','-35rem');
    }
    //change font of root html element
    document.querySelector('html').style.fontSize = fontsize;
})
})

//change color
const changeActiveColorClass = () =>{
    colorpalette.forEach(colorpicker =>{
        colorpicker.classList.remove('active');
    })
}

colorpalette.forEach(color =>{
    color.addEventListener('click',() =>{
        let primary;
        changeActiveColorClass();

        if(color.classList.contains('color-1')){
            primaryHue = 252;
        }
        else if(color.classList.contains('color-2')){
            primaryHue = 52;
        }
        else if(color.classList.contains('color-3')){
            primaryHue = 352;
        }
        else if(color.classList.contains('color-4')){
            primaryHue = 152;
        }
        else if(color.classList.contains('color-5')){
            primaryHue = 202;
        }
        color.classList.add('active');

        root.style.setProperty('--primary-color-hue',primaryHue);
    })
})

//bg
let lightcolor;
let darkcolor;
let whitecolor;
let textcolor; 

const changebg = () => {
    // Existing variables
    root.style.setProperty('--light-color', lightcolor);
    root.style.setProperty('--dark-color', darkcolor);
    root.style.setProperty('--white-color', whitecolor);
    root.style.setProperty('--bg-text', textcolor);
    
    // Stories container variables
    root.style.setProperty('--stories-bg', lightcolor);
    root.style.setProperty('--stories-border', darkcolor);
    root.style.setProperty('--stories-text', textcolor);
    root.style.setProperty('--stories-nav-bg', whitecolor);
    root.style.setProperty('--stories-nav-shadow', darkcolor + ' 0.1)');
};
bg1.addEventListener('click',() =>{
    //adds active class
    bg1.classList.add('active');
    //removes active from others
    bg2.classList.remove('active');
    bg3.classList.remove('active');
    //reload
    window.location.reload();
})
// Update your theme click handlers
bg2.addEventListener('click', () => {
    // Existing settings
    darkcolor = '95%';
    whitecolor = '20%';
    lightcolor = '15%';
    textcolor = 'white';
    bg2.classList.add('active');
    
    
    // New stories-specific settings
    root.style.setProperty('--stories-bg', '#1a1a1a');
    root.style.setProperty('--stories-border', '#333333');
    changebg();
});

bg3.addEventListener('click', () => {
    // Existing settings
    darkcolor = '95%';
    whitecolor = '10%';
    lightcolor = '0%';
    textcolor = 'white';
    
    // New stories-specific settings
    bg3.classList.add('active');
    root.style.setProperty('--stories-bg', '#000000');
    root.style.setProperty('--stories-border', '#222222');
    changebg();
});