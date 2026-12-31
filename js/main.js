/* CONFIG — change only here:
   brand          = website name
   googleClientId = Google sign-in Client ID for Create Account
                    (ends with .apps.googleusercontent.com)
   orderSheetUrl  = orders + accounts go straight to this sheet (Apps Script) */
var CONFIG = {
  brand: "Webday",
  googleClientId: "729729523192-77ud42d1bcedt44l8sd35hc9ug3hiavn.apps.googleusercontent.com",
  orderSheetUrl: "https://script.google.com/macros/s/AKfycbyG4AKREo6IPJvnwfmgNjfpgkEPJuEGX9oSszf5Fx4mdS7oNKjPLMIgnSABm8iGDxlyVA/exec"
};
var PRICE = 5000;
var ADVANCE = 500;
var REMAINING = PRICE - ADVANCE;
var currentLang = "en";
var T = {};
T.en = {
  titleTag:"Webday — Get a Website, Grow Your Business",
  navExamples:"Demo Websites", navPrice:"Price", navOrder:"Order", navOrderBtn:"Order Now",
  heroSmall:"Restaurant, Shop, Salon — a website for everyone",
  heroTitle1:"Get a Website,", heroTitle2:"Grow Your Business",
  heroLead:"Your business's own beautiful website — customers see your menu or products and order online. Whatever website you want, the price is always the same.",
  heroOrder:"Order a Website", heroPriceBtn:"See Price", heroPriceText:"Any Website You Want — Fixed Price",
  hp1t:"Best on Mobile", hp1p:"Most customers come from mobile, so the design is made best for them.",
  hp2t:"Easy Online Orders", hp2p:"Customers order or book on the website — every order reaches you with their name and phone number.",
  hp3t:"Only Rs 500 First", hp3p:"Pay only Rs 500 first, the remaining Rs 4,500 when the website goes live.",
  exSmall:"Real Demo Websites", exTitle:"A Demo Website For Every Business",
  exSub:"Every demo is a complete business website with real photos — it really opens and works. Open the demo for your business, add items to the cart or make a booking, then order a website just like it.",
  ex1t:"Restaurant Order Website", ex1p:"Menu and prices online, customers order food from home.",
  ex2t:"Coffee Shop Website", ex2p:"Your cafe's own identity, with coffee menu and prices.",
  ex3t:"Flower Shop Website", ex3p:"A gallery of bouquets, customers order from home.",
  ex4t:"Beauty Shop Website", ex4p:"Makeup and skincare products online with prices.",
  ex5t:"Juice Shop Website", ex5p:"Fresh juice menu and ordering, in a clean, tasty design.",
  ex6t:"Salon / Clinic Booking Website", ex6p:"Customers book a time online, the appointment reaches you with their details.",
  priceSmall:"One Price, No Packages", priceTitle:"Any Website You Want", priceFix:"FIXED",
  priceNote:"Only Rs 500 first, the remaining Rs 4,500 when the website goes live.",
  includesTitle:"What Do You Get for Rs 5,000?",
  inc1:"Best design on mobile", inc2:"Photos of your business",
  inc3:"Menu / products with prices", inc4:"Online order / booking form",
  inc5:"Order form — customers order directly", inc6:"Your name, address and timings",
  orderNow:"Order Now",
  domainNote:"The domain (website name, like yourshop.com) will be the customer's own.",
  procSmall:"How It Works", procTitle:"How Does Ordering Work?", procSub:"Just four easy steps — the rest is our job.",
  st1t:"Place the Order", st1p:"Fill the form below. Your order reaches us straight away.",
  st2t:"Pay Rs 500 First", st2p:"Pay only Rs 500 first so work can start.",
  st3t:"Website Is Made", st3p:"The website is prepared with the business name, photos and menu.",
  st4t:"It Goes Live", st4p:"The remaining Rs 4,500 when the website goes live — customers start ordering.",
  ordSmall:"Webday — Order", ordTitle:"Order a Website",
  ordSub:"Create your account with Google and add your details below — we will contact you ourselves on your phone number.",
  fName:"Your Name", fPhone:"Phone Number", fType:"What Kind of Website Do You Want?", fDetail:"Details of Your Business",
  phName:"Example: Ahmed Khan", phPhone:"Example: 0300 1234567",
  phDetail:"Example: I have a burger shop. I want a menu, photos and online ordering.",
  errName:"Write your name (at least 3 letters).", errPhone:"Write a correct phone number (10 to 13 digits).",
  errType:"Choose the website type.",
  type0:"— Choose —", type1:"Restaurant Order Website", type2:"Coffee Shop Website",
  type3:"Shop / Store Website", type4:"Flower / Gift Shop Website", type5:"Beauty Shop Website",
  type6:"Juice Shop Website", type7:"Salon / Clinic Booking Website", type8:"Academy Website", type9:"Other Type",
  sumPrice:"Website (fixed price)", sumAdvance:"First (advance)", sumLive:"When website goes live",
  submitBtn:"Send Order", sendingBtn:"Sending your order…",
  formNote:"Pressing the button sends your order straight to us.",
  confirmTitle:"Order Received — Thank You!",
  confirmMsg:"The order has been sent to Webday successfully. We will contact you soon on the phone number you gave. Pay only Rs 500 first; the remaining Rs 4,500 when the website goes live.",
  errorTitle:"Order Could Not Be Sent",
  errorMsg:"Sorry, your order could not be sent. Please go back and try again — your details are still filled in.",
  timeoutMsg:"We could not confirm your order. Please go back and send it once more so your order is not missed.",
  againBtn:"Place a new order", tryAgainBtn:"Go back and try again",
  orderNoLabel:"Order Number", cName:"Name", cPhone:"Phone Number", cType:"Website Type",
  cPrice:"Price (Fixed)", cAdvance:"First (advance)", cLive:"When live", cDetail:"Details",
  faqSmall:"Questions & Answers", faqTitle:"Common Questions",
  faqSub:"Anything you don't understand, write it in the order form — we will contact you and answer everything.",
  q1:"Is every website really Rs 5,000?",
  a1:"Yes. Restaurant or shop, salon or clinic — whatever website you want, the price is fixed at Rs 5,000. No packages, no hidden charges.",
  q2:"How many days will the website take?",
  a2:"Usually the website is ready in 2 to 4 days. Work starts as soon as the advance arrives, and the sooner you send photos and menu, the sooner it goes live.",
  q3:"Whose will the domain be?",
  a3:"The domain (website name) will be your own, in your name. Its cost is not included in Rs 5,000 — it is paid once a year and the website always stays yours.",
  q4:"How is payment made?",
  a4:"Only Rs 500 first, the remaining Rs 4,500 when the website is ready and live. Full payment is never asked before the website goes live.",
  q5:"I don't know computers, how will I get orders?",
  a5:"The customer orders on the website and that order reaches you with their name and phone number. You just contact them — there is no difficult system.",
  footerP:"Your business website — beautiful, fast, with easy online ordering. Any website you want, fixed price Rs 5,000.",
  footerFine:"— To order, create your account and fill the form above; we will contact you.",
  mobileFrom:"Fixed price", mobileOrder:"Order Now"
};
