function openAnimation(){
    var tl=gsap.timeline()
tl.from("#page1",{
    opacity:0
})
tl.from("#page1",{
    transform:"scaleX(0.7) scaleY()",
    borderRadius:"50px",
    duration:2,
    ease:"expo.out"
})
tl.from("nav",{
    opacity:0
})
tl.from("#page1 h1,#page1 p, #page1 div",{
    opacity:0,
    duration:0.5,
    stagger:0.2
})
}
function navAnimation(){
    var nav = document.querySelector("nav");
var tl;  // declare timeline globally to access it later

nav.addEventListener("mouseenter", function () {
    // If timeline exists and is active, kill it before creating new
    if (tl) {
        tl.kill();
    }

    // Reset display before animating
    document.querySelectorAll(".nav-elem p").forEach(p => p.style.display = "block");
    document.querySelectorAll(".nav-elem p span").forEach(span => {
        span.style.display = "inline-block";
    });

    tl = gsap.timeline();
    tl.to("#nav-bottom", { height: "26vh", duration: 0.3 });
    tl.to(".nav-elem p span", { y: 0, stagger: { amount: 0.6 } });
});

nav.addEventListener("mouseleave", function () {
    if (tl) {
        tl.kill();  // kill any ongoing timeline immediately
    }

    // Create new timeline for mouse leave animation
    tl = gsap.timeline();
    tl.to(".nav-elem p span", {
        y: 40,
        stagger: { amount: 0.2 },
        duration: 0.3
    });
    tl.to("#nav-bottom", { height: 0, duration: 0.3 });  // overlap a bit
    tl.set(".nav-elem p span", { display: "none" });
});
}
function page2Animation(){
    var relems=document.querySelectorAll('.right-elem')
relems.forEach(elem=>{
    const img = elem.querySelector('img');

    elem.addEventListener("mouseenter",()=>{
    gsap.to(img,{
        opacity:0.6,
        scale:1,
        duration:-0.3
    })
})
    elem.addEventListener("mouseleave",()=>{
         gsap.to(img,{
        opacity:0,
        scale:0,
        duration: -0.3
    })
})
    elem.addEventListener("mousemove",(dets)=>{
        console.log(elem.getBoundingClientRect())

        gsap.to(img,{
            x:dets.x-elem.getBoundingClientRect().x-30,
            y:dets.y-elem.getBoundingClientRect().y-100
        })
    })
})
}
function page3Animation(){
    var button = document.querySelector("#page3-something button");
var text = button.querySelector("#page3-something h5");
var img=button.querySelector("#page3-something button svg")

button.addEventListener('mouseenter', () => {
    gsap.killTweensOf([text,img]);
 gsap.to([text,img], {
    y: -10,
    duration: 1,
    ease: "bounce"
  });
});

button.addEventListener('mouseleave', () => {
    gsap.killTweensOf([text,img]);
    gsap.to([text,img], {
        y: 0,
        ease: 'elastic',
        duration: 2
    });
});

}
function page4Animation(){
    var videopage4=document.querySelectorAll("#sec-right")

videopage4.forEach(elem=>{
var video=elem.querySelector("video")
elem.addEventListener("mouseenter",()=>{
    gsap.killTweensOf(video)
    video.currentTime = 0;
    video.play()
    gsap.to(video,{
        opacity:1,
        duration:0,
    })    
})
})
videopage4.forEach(elem=>{
var video=elem.querySelector("video")
elem.addEventListener("mouseleave",()=>{
    gsap.killTweensOf(video)
    video.pause()
    gsap.to(video,{
        opacity:0,
        duration:.1,
    })    
})
})
}
function page5Animation(){ 
    var page5image=document.querySelector("#page5")
var icon=document.querySelector(".icon")
var text=document.querySelector("#watchour")
page5image.addEventListener("mouseenter",()=>{
    gsap.killTweensOf([icon,text])
    gsap.to([icon,text],{
        opacity:0.8,
        duration:1,
    })
})
page5image.addEventListener("mouseleave",()=>{
    gsap.killTweensOf([icon,text])
    gsap.to([icon,text],{
        opacity:0,
        
    })
})
var videoplay=document.querySelector(".icon")
var video=document.querySelector("#page5 video")
videoplay.addEventListener("click",()=>{
    video.play()
    document.body.style.overflow = 'hidden';//stop scroll
    gsap.to(video,{
        transform:"scaleX(1) scaleY(1)"
    })
})
video.addEventListener("click",()=>{
    video.pause()
    document.body.style.overflow = 'auto';//start scroll
    gsap.to(video,{
        transform:"scaleX(0.7) scaleY(0)"
    })
})
}
function page6Animation(){
    var video6page=document.querySelectorAll("#blockbeat")
video6page.forEach(elem=>{
    var video=elem.querySelector("video")
    elem.addEventListener("mouseenter",()=>{
        gsap.killTweensOf(video)
        video.currentTime=0
        video.play()
        gsap.to(video,{
            opacity:2,
            transformOrigin: "bottom",
            scaleY: 1.6,
            ease:"bounce",
            duration:1
        })
    })
})
video6page.forEach(elem=>{
    var video=elem.querySelector("video")
    elem.addEventListener("mouseleave",()=>{
        gsap.killTweensOf(video)
        video.pause()
        gsap.to(video,{
            opacity:0,
            scaleY: 1,
            ease:"power4"
        })
    })
})
}
function page7Animation(){
    gsap.from("#btm7-2 p",{
    x:0,
    duration:3,
    scrollTrigger:{
        trigger:"#btm7-2",
        scroller:"body",
        // markers:true,
        start:"top 70%",
        end:"top 10%",
        scrub:true
    }
})
gsap.from("#btm7-3 p",{
    x:0,
    duration:3,
    scrollTrigger:{
        trigger:"#btm7-2",
        scroller:"body",
        // markers:true,
        start:"top 70%",
        end:"top 10%",
        scrub:true
    }
})
gsap.from("#btm7-4 p",{
    x:0,
    duration:3,
    scrollTrigger:{
        trigger:"#btm7-2",
        scroller:"body",
        // markers:true,
        start:"top 70%",
        end:"top 10%",
        scrub:true
    }
})
}

openAnimation()
navAnimation()
page2Animation()
page3Animation()
page4Animation()
page5Animation()
page6Animation()
page7Animation()
