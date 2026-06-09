const menuBtn1 = document.getElementById("nav_item2");
const menuBtn2 = document.getElementById("featured_full_menu_btn");
const menuBtn3 = document.getElementById("hero_menu_btn");
const menuBtn4 = document.getElementById("nav_item2_footer"); 
const mainDisplay = document.getElementById("main");


const menuBtns = [menuBtn1, menuBtn2, menuBtn3, menuBtn4];

menuBtns.forEach(element => {
    if (element) {
        element.addEventListener('click', (e) => {
            e.preventDefault();

            const iframe = document.getElementById("menu_frame");
            const iframeContent = iframe.contentDocument.body.innerHTML;

            if (iframeContent) {
                window.scrollTo({ top: 0, behavior: 'instant' });
                mainDisplay.innerHTML = iframeContent;
                // Wait for images inside injected menu to load before running animation
                (async () => {
                    const grid = mainDisplay.querySelector('.menu_grid');
                    if (!grid) return;
                    grid.classList.remove('animate-ready');
                    const imgs = Array.from(grid.querySelectorAll('img'));
                    try {
                        await Promise.all(imgs.map(img => {
                            if (img.complete) return Promise.resolve();
                            return img.decode ? img.decode() : new Promise(res => { img.onload = img.onerror = res; });
                        }));
                    } catch (e) {
                        // ignore decode errors
                    }
                    requestAnimationFrame(() => grid.classList.add('animate-ready'));
                })();
                document.querySelectorAll('.nav_item').forEach(li => li.classList.remove('active'));
                menuBtn1.classList.add('active');
            } else {
                console.error("Menu content not loaded yet!");
            }
        });
    }
});



const reserveBtn1=document.getElementById("nav_item3");
const reserveBtn2=document.getElementById("reserve")
const reserveBtn3=document.getElementById("nav_item3_footer");
const reserveBtns=[reserveBtn1,reserveBtn2,reserveBtn3];

reserveBtns.forEach(element=>{
    if (element) {
        element.addEventListener('click', (e) => {
            e.preventDefault();

            const iframe = document.getElementById("reservation_frame");
            const iframeContent = iframe.contentDocument.body.innerHTML;

            if (iframeContent) {
                window.scrollTo({ top: 0, behavior: 'instant' });
                mainDisplay.innerHTML = iframeContent;
                document.querySelectorAll('.nav_item').forEach(li => li.classList.remove('active'));
                reserveBtn1.classList.add('active');
            } else {
                console.error("Menu content not loaded yet!");
            }
        });
    }
})

const contactBtn1 = document.getElementById("nav_item4");
const contactBtn2 = document.getElementById("nav_item4_footer");


const contactBtns = [contactBtn1, contactBtn2];

contactBtns.forEach(element => {
    if (element) {
        element.addEventListener('click', (e) => {
            e.preventDefault();
            const iframe = document.getElementById("contact_frame");
            const iframeContent = iframe.contentDocument.body.innerHTML;

            if (iframeContent) {
                window.scrollTo({ top: 0, behavior: 'instant' });
                mainDisplay.innerHTML = iframeContent;
                document.querySelectorAll('.nav_item').forEach(li => li.classList.remove('active'));
                contactBtn1.classList.add('active');
            } else {
                console.error("Menu content not loaded yet!");
            }
        });
    }
});


const cart=document.getElementById("cart");
cart.addEventListener("click",(e)=>{
    e.preventDefault();
            const iframe = document.getElementById("cart_frame");
            
            const iframeContent = iframe.contentDocument.body.innerHTML;

            if (iframeContent) {
                window.scrollTo({ top: 0, behavior: 'instant' });
                mainDisplay.innerHTML = iframeContent;
                document.querySelectorAll('.nav_item').forEach(li => li.classList.remove('active'));
            } else {
                console.error("Menu content not loaded yet!");
            }
})





document.addEventListener("DOMContentLoaded", () => {
    const hamburger_btn = document.getElementById("hamburger");
    const menu = document.getElementById("navigations_container");
    const menuItems = document.querySelectorAll(".nav_item");


    if (hamburger_btn && menu) {
        hamburger_btn.addEventListener("click", event => {
            menu.classList.toggle("active");
            hamburger_btn.classList.toggle("active");
        });
    } else {
        console.warn("Hamburger or Menu element not found in HTML.");
    }


    if (menu) {
        menuItems.forEach(item => {
            item.addEventListener("click", event => {
                menu.classList.remove("active");
                hamburger_btn.classList.remove("active")
            });
        });
    }

    // Close the menu when clicking outside of it
    document.addEventListener('click', (event) => {
        if (!menu || !hamburger_btn) return;

        // If menu is open and the click target is outside both the menu and hamburger button
        if (menu.classList.contains('active') && !menu.contains(event.target) && !hamburger_btn.contains(event.target)) {
            menu.classList.remove('active');
            hamburger_btn.classList.remove('active');
        }
    });
});
