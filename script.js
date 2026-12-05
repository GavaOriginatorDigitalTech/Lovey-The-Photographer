const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".main-nav");
if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Open menu");
  }));
}
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();

const bookingForm=document.querySelector("#booking-form");
if(bookingForm){
  bookingForm.addEventListener("submit",event=>{
    event.preventDefault();
    const name=document.querySelector("#client-name").value.trim();
    const session=document.querySelector("#session-type").value;
    const details=document.querySelector("#session-message").value.trim();
    if(!name||!session){alert("Please enter your name and choose what you have in mind.");return;}
    const message=["Hello Lovey The Photographer!","","I'd like to enquire about a photography session.","Name: "+name,"Enquiry: "+session,"Details: "+(details||"I'd like to discuss the details.")].join("\n");
    window.open("https://wa.me/27677504303?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
  });
}


const collectionGrid=document.querySelector("#collection-photo-grid");
if(collectionGrid){
  const collectionFiles=["471308990_637576301932344_2126745243047520496_n.jpg","471425883_637051451984829_5883520850650698933_n.jpg","471589745_637568101933164_6524929683144109706_n.jpg","471692687_637568351933139_918331466039077042_n.jpg","471750770_637585321931442_6968310246634869096_n.jpg","471781432_637568095266498_7451588384375634728_n.jpg","471984671_637568255266482_2558833969508549574_n.jpg","472106640_642642304759077_7989565307254708913_n.jpg","472181370_641879794835328_1389156106870825808_n.jpg","472252474_641880121501962_6239816957336488626_n.jpg","472331836_641880128168628_9195835983872782730_n.jpg","picture.jpg","picture2.jpg"];
  collectionGrid.innerHTML=collectionFiles.map((file,index)=>'<figure class="collection-photo-card"><button class="photo-open" type="button" data-index="'+index+'" aria-label="Open photograph '+(index+1)+'"><img src="'+file+'" alt="Selected photograph '+(index+1)+' by Lovey" loading="lazy"><span>'+String(index+1).padStart(2,"0")+'</span></button><figcaption>LOVEY / FRAME '+String(index+1).padStart(2,"0")+'</figcaption></figure>').join("");
}
\nconst galleryImages=[...document.querySelectorAll(".photo-open")];
const lightbox=document.querySelector("#lightbox");
const lightboxImage=document.querySelector(".lightbox-image");
const lightboxCount=document.querySelector(".lightbox-count");
let activeImage=0;
let previousFocus=null;
if(lightbox&&lightboxImage&&lightboxCount&&galleryImages.length){
  function showImage(index){
    activeImage=(index+galleryImages.length)%galleryImages.length;
    const button=galleryImages[activeImage];
    const image=button.querySelector("img");
    lightboxImage.src=image.currentSrc||image.src;
    lightboxImage.alt=image.alt;
    lightboxCount.textContent=String(activeImage+1).padStart(2,"0")+" / "+String(galleryImages.length).padStart(2,"0");
  }
  function openLightbox(index){
    previousFocus=document.activeElement;
    showImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }
  function closeLightbox(){
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
    if(previousFocus)previousFocus.focus();
  }
  galleryImages.forEach(button=>button.addEventListener("click",()=>openLightbox(Number(button.dataset.index))));
  lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>showImage(activeImage-1));
  lightbox.querySelector(".lightbox-next").addEventListener("click",()=>showImage(activeImage+1));
  lightbox.addEventListener("click",event=>{if(event.target===lightbox)closeLightbox();});
  document.addEventListener("keydown",event=>{
    if(!lightbox.classList.contains("is-open"))return;
    if(event.key==="Escape")closeLightbox();
    if(event.key==="ArrowLeft")showImage(activeImage-1);
    if(event.key==="ArrowRight")showImage(activeImage+1);
    if(event.key==="Tab"){
      const controls=[...lightbox.querySelectorAll("button")];
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
}

// Reveal editorial sections as the visitor moves through the page.
const revealTargets=document.querySelectorAll(".hero-copy,.hero-image-wrap,.section-heading,.gallery-intro,.photo-card,.gallery-end,.statement-band,.about-photo,.about-copy,.service-list article,.booking-inner,.contact-layout");
revealTargets.forEach((element,index)=>{
  element.classList.add("reveal");
  if(element.classList.contains("photo-card")) element.style.transitionDelay=(index%4)*70+"ms";
});
if("IntersectionObserver" in window){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealTargets.forEach(element=>revealObserver.observe(element));
}else{
  revealTargets.forEach(element=>element.classList.add("is-visible"));
}
