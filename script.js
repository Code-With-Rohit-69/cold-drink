let tl = gsap.timeline({scrollTrigger: {
    trigger: "#page2",
    scrub: true,
    start: "0% 95%",
    end: "50% 50%",
    markers: true
}});

tl.to("#fanta", {
    top: "110%",
    left: "5%"
}, 'both')

tl.to("#orange",{
    top: "160%",
    left: "25%"
}, 'both')

tl.to("#leaf1",{
    top: "105%",
    left: "9%",
    rotate: "180deg"
}, 'both')

tl.to("#fullOrange",{
    width: "15%",
    top: "160%",
    right: "5%"
}, 'both')

tl.to("#leaf2",{
    top: "100%",
    rotate: "360deg",
}, 'both')

let tl2 = gsap.timeline({scrollTrigger: {
    trigger: "#page3",
    scrub: true,
    markers: true,
    start: "0% 95%",
    end: "50% 50%"
}});

tl2.to("#fanta", {
    top: "212%",
    left: "38%",
    width: "23%"
},'both')

tl2.to("#orange",{
    top: "205%",
    left: "38%",
    width: "15%"
},'both')