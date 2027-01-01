const u=(id)=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=1600&auto=format&fit=crop`;
export const PHOTOS={machine:u('1607273177127-47ec33b5be3f'),pour:u('1777558578066-44266564ee65')};
export const PRODUCTS=[{slug:'cleaning-tablets',name:'Cleaning Tablets',text:'Lifts coffee oils and residue from the brew path.'},{slug:'descaling',name:'Descaling Products',text:'Clears limescale left behind by hard water.'},{slug:'water-filters',name:'Water Filters',text:'Reduces scale-forming minerals before they get in.'},{slug:'maintenance',name:'Cleaning Accessories',text:'Brushes and cloths for routine upkeep.'}];
export const MACHINES={Sage:['Barista Express','Bambino Plus'],"De'Longhi":['Magnifica S','Dedica'],Philips:['2200 Series','3200 LatteGo'],Gaggia:['Classic','Magenta'],Breville:['Barista Max','Bijou']};

export const COMPARE=[
  {slug:'cleaning-tablets',purpose:'Removes coffee oils and residue',notFor:'Does not remove limescale',pack:null,price:null},
  {slug:'descaling',purpose:'Removes limescale (mineral deposits)',notFor:'Does not remove coffee oils',pack:null,price:null},
  {slug:'water-filters',purpose:'Reduces scale-forming minerals in the water',notFor:'Does not clean or descale',pack:null,price:null},
];

export const CATEGORIES=['Cleaning','Descaling','Filters','Troubleshooting','Machine Guides'];
// Add an entry only after checking the manufacturer's guidance. Key: 'Brand|Model' or 'Brand|Model|Variant'.
// products stays empty until a supplier confirms compatibility.
// A product entry is shown only when it is {slug,status:'verified',source,checked}.
const SM='Sage Barista Express BES875/SES875 manual';
const DM="De'Longhi Magnifica S ECAM22.110 manual and support page";
export const MATCHES={
  'Sage|Barista Express':{variants:['BES875 / SES875']},
  'Sage|Barista Express|BES875 / SES875':{products:[{slug:'sage-cleaning-tablets-bec250uk',status:'verified',source:'Sage product page, Works With list',checked:'31 December 2026'}],routine:[
    {when:'After use',task:'Rinse the filter basket and portafilter. After milk, wipe the steam wand and give a short burst of steam.',source:SM},
    {when:'When the CLEAN ME light comes on',task:'Run the cleaning cycle with the cleaning disc and a tablet.',slug:'cleaning-tablets',source:SM},
    {when:'Every 3 months or 40 litres',task:'Replace the water filter (40 litres applies at water hardness level 4).',slug:'water-filters',source:SM},
    {when:'Every 90 days at hardness 4, 60 days at 6',task:'Descale. The machine does not remind you. Remove the water filter first.',slug:'descaling',source:SM},
  ]},
  "De'Longhi|Magnifica S":{variants:['ECAM22.110']},
  "De'Longhi|Magnifica S|ECAM22.110":{products:[],routine:[
    {when:'At least once a month',task:'Remove the infuser with the machine off, soak it for about 5 minutes and rinse. Do not use washing-up liquid.',source:DM},
    {when:'About once a month',task:'Check that the pre-ground coffee funnel is not blocked.',source:DM},
    {when:'When the descale light flashes',task:"Descale with De'Longhi descaler. Remove the water filter first.",slug:'descaling',source:DM},
  ]},
};

const SAGE={label:SM,url:'https://assets.sageappliances.com/BES875/SES875_UK_UG1_C21_FA_LR.pdf'};
const DL={label:"De'Longhi support: Magnifica S descaling and cleaning",url:'https://www.delonghi.com/en-ca/faqs/Magnifica-S%3A-Descaling-and-Cleaning/a/570270'};
const DLM={label:'De\'Longhi ECAM22.110 manual (copy on ManualsLib)',url:'https://manualslib.com/manual/744430/Delonghi-Ecam-22-110.html?page=10'};
export const ARTICLES=[
  {slug:'descale-a-sage-barista-express',category:'Descaling',title:'How to descale a Sage Barista Express',product:'descaling',sources:[SAGE],body:[
    ['Which model','This applies to the BES875 and SES875. Other Sage machines differ.'],
    ['How often','Sage gives every 90 days at water hardness level 4 and every 60 days at level 6. The machine does not remind you.'],
    ['Before you start','Take out the water filter and empty the drip tray. Fully dissolve one sachet of Sage descaling powder in one litre of cold tap water, not bottled water, and pour it into the tank.'],
    ['Run it','With the machine off, hold 2 CUP and POWER to enter descale mode. Then follow the manual to run the solution through the coffee, steam and hot water parts. Hot steam may be released, so take care.'],
    ['Rinse','Rinse the tank, fill it with fresh water and run the same steps again. Keep the manual open while you work.']]},
  {slug:'clean-a-delonghi-magnifica-s',category:'Cleaning',title:"How to clean a De'Longhi Magnifica S",product:'descaling',sources:[DLM,DL],body:[
    ['Which model','This applies to the ECAM22.110. Check the code on your machine.'],
    ['Infuser, monthly','Turn the machine off, remove the water tank and open the side door. Press the two red buttons and pull the infuser out.'],
    ['Wash it','Soak for about 5 minutes and rinse under the tap without washing-up liquid. Clear grounds from its housing, refit until it clicks and close the door.'],
    ['Funnel','Check monthly that the pre-ground coffee funnel is clear.'],
    ['Descaling','Do this when the light flashes, with De\'Longhi descaler, and remove any water filter first.']]},
  {slug:'cleaning-vs-descaling',category:'Descaling',title:"Cleaning vs descaling: what is the difference?",product:'descaling',sources:[SAGE],body:[
    ['Cleaning','Removes coffee oils and grounds.'],
    ['Descaling','Removes the mineral build-up left by hard water, which can affect flow, temperature and taste.'],
    ['Do both','One does not replace the other. Use the product and method your manual names.']]},
  {slug:'replace-a-water-filter',category:'Filters',title:'How often should you replace a water filter?',product:'water-filters',sources:[SAGE],body:[
    ['It depends on the machine','Check your own manual, because intervals differ.'],
    ['Sage Barista Express','Every three months or 40 litres at water hardness level 4. At level 2, Sage says this can rise to 60 litres.'],
    ['You still need to descale','A filter reduces scale build-up but does not end the need to descale.']]},
  {slug:'why-is-my-coffee-bitter',category:'Troubleshooting',title:'Why does your coffee taste bitter?',product:'cleaning-tablets',sources:[SAGE],body:[
    ['Over-extraction','In Sage guidance for the Barista Express, a bitter shot that drips slowly or takes over 35 seconds is over-extracted.'],
    ['Try this','Change one thing at a time. Grind a little coarser or use slightly less coffee.'],
    ['Check upkeep','A blocked filter basket or a machine that needs descaling can slow the flow too.']]},
];

// Individual products. Compatibility lives only in MATCHES, which refers to these slugs.
// Shape: {slug,category,name,brand,price,pack,image,use}  price in GBP, pack = number of units, unknown = null
// slug must be unique and differ from the category slugs in PRODUCTS.
// price stays null until an approved supplier price exists.
export const PRODUCT_ITEMS=[
 {
  "slug": "sage-cleaning-tablets-bec250uk",
  "category": "cleaning-tablets",
  "brand": "Sage",
  "name": "Espresso Cleaning Tablets",
  "sku": "BEC250UK",
  "pack": 8,
  "text": "Removes coffee oils and residue.",
  "info": "https://www.sageappliances.com/en-gb/product/bec250uk",
  "price": null,
  "image": null,
  "use": null,
  "availability": "pending",
  "affiliateUrl": null
 },
 {
  "slug": "sage-descaler",
  "category": "descaling",
  "brand": "Sage",
  "name": "Machine Descaler",
  "sku": "SCC101NEU0ZEU1",
  "pack": null,
  "text": "Removes limescale. Check your model before use.",
  "info": "https://www.sageappliances.com/en-gb/product/scc101neu0zeu1",
  "price": null,
  "image": null,
  "use": null,
  "availability": "pending",
  "affiliateUrl": null
 },
 {
  "slug": "sage-claroswiss-filter",
  "category": "water-filters",
  "brand": "Sage",
  "name": "ClaroSwiss Water Filter",
  "sku": "SES008WHT0NEU1",
  "pack": null,
  "text": "Fit depends on your machine’s production batch. Check before buying.",
  "info": "https://www.sageappliances.com/en-gb/product/ses008wht0neu1",
  "price": null,
  "image": null,
  "use": null,
  "availability": "pending",
  "affiliateUrl": null
 },
 {
  "slug": "delonghi-ecodecalk-dlsc500",
  "category": "descaling",
  "brand": "De'Longhi",
  "name": "EcoDecalk Descaler 500 ml",
  "sku": "DLSC500",
  "pack": 5,
  "text": "Descaler for De’Longhi coffee machines. Check your manual.",
  "info": "https://www.delonghi.com/en-gb/p/descalers-and-water-filters-decalk-care--500-ml--bottle-with-5-doses/DLSC500.html",
  "price": null,
  "image": null,
  "use": null,
  "availability": "pending",
  "affiliateUrl": null
 },
 {
  "slug": "delonghi-water-filter-dlsc002",
  "category": "water-filters",
  "brand": "De'Longhi",
  "name": "Water Filter",
  "sku": "DLSC002",
  "pack": null,
  "text": "For De’Longhi automatic machines. Check your model takes it.",
  "info": "https://www.delonghi.com/en-gb/p/descalers-and-water-filters-water-filter--softener-and-purifier/DLSC002.html",
  "price": null,
  "image": null,
  "use": null,
  "availability": "pending",
  "affiliateUrl": null
 }
];

export const modelsFor=(slug)=>Object.entries(MATCHES).filter(([,m])=>m.products?.some((p)=>p.slug===slug&&p.status==='verified')).map(([k])=>k.split('|').join(' '));

// Link each routine step to the document it came from.
const SOURCE_URLS={[SM]:SAGE.url,[DM]:DL.url};
Object.values(MATCHES).forEach((m)=>m.routine?.forEach((r)=>{r.sourceUrl=SOURCE_URLS[r.source]}));

export const AFFILIATE_DISCLOSURE='Ad — We earn commission on qualifying purchases through these links.';

// Topic photos from Unsplash (Unsplash License). They illustrate the subject, not a specific product or model.
const photo=(id)=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=900&auto=format&fit=crop`;
const ARTICLE_PHOTOS={
  'descale-a-sage-barista-express':[photo('1607273177127-47ec33b5be3f'),'Espresso machine'],
  'clean-a-delonghi-magnifica-s':[photo('1767515341418-2f67d387c88c'),'Barista tools on a wooden counter'],
  'cleaning-vs-descaling':[photo('1766250343186-847200b11032'),'Barista making coffee with an espresso machine'],
  'replace-a-water-filter':[photo('1616556425595-93db848a50c7'),'Water pouring into a clear glass'],
  'why-is-my-coffee-bitter':[photo('1777558578066-44266564ee65'),'Espresso pouring into a small glass'],
};
ARTICLES.forEach((a)=>{[a.image,a.alt]=ARTICLE_PHOTOS[a.slug]||[]});

// Product and machine images: used on the owner’s confirmation that Ventori allows it.
const IMAGES={
 "sage-cleaning-tablets-bec250uk": "https://product-image.hbh-woolacotts.co.uk/JFnvX5qTWKkM4PW82f_ZzRk0-QI%3D/fit-in/500x500/filters%3Afill%28transparent%29/BEC250UK-1.jpg",
 "sage-descaler": "https://assets-dam.foodthinkers.com/ZKCA55LU/at/kmc3rtcxjz79r97m6n77b9c9/SCC101_NEU_EMEA_Product_Front_View_01_RGB_v4.png?format=png&width=600",
 "sage-claroswiss-filter": "https://assets.breville.com/cdn-cgi/image/width%3D333%2Cformat%3Dauto%2Cquality%3D75/BES008WHT0NUC1/pdp1.png?pdp=",
 "delonghi-ecodecalk-dlsc500": "https://dam.delonghi.com/902x902/assets/383283",
 "delonghi-water-filter-dlsc002": "https://dam.delonghi.com/902x902/assets/380819"
};
PRODUCT_ITEMS.forEach((p)=>{p.image=IMAGES[p.slug]??null});
export const MACHINE_IMAGES={
  "Sage|Barista Express":"https://assets.sageappliances.com/cdn-cgi/image/width%3D1400%2Cformat%3Dauto%2Cquality%3D90/BES875/SES875BSS2EEU1A/pdp.png?pdp=",
  "De'Longhi|Magnifica S":"https://dam.delonghi.com/902x902/assets/223655"
};

// Clear real machine-family photographs for directory entries without a confirmed model-specific photo.
// These are reference images only, not compatibility evidence.
export const MACHINE_IMAGE_FALLBACKS={
  Sage:'https://www.idooka.com/cdn/shop/files/9033d9e8-a9a0-49b3-b527-0c5973279243_9d11df0f-be8c-4d2c-9263-d9ce6aef71d9_1500x.jpg?v=1750687404',
  "De'Longhi":'https://www.comunicacoesdelonghi.pt/wp-content/uploads/2025/04/Cafeteras-CoffeeClub-Mobile-Portugal.png',
  Philips:'https://craftcoffeespot.com/wp-content/uploads/2023/02/020-Philips-espresso-machine-lineup-1024x576.png',
  Gaggia:'https://image.rakuten.co.jp/tels/cabinet/takechi/gaggia/sin035r_01.jpg',
  Breville:'https://images.unsplash.com/photo-1607273177127-47ec33b5be3f?fm=jpg&q=90&w=1400&auto=format&fit=crop'
};
export const MACHINE_IMAGE_CAPTIONS={
  Sage:'Sage espresso machine range reference. Exact model appearance may vary.',
  "De'Longhi":"De'Longhi coffee machine range reference. Exact model appearance may vary.",
  Philips:'Philips espresso machine range reference. Exact model appearance may vary.',
  Gaggia:'Gaggia espresso machine reference. Exact model appearance may vary.',
  Breville:'Illustrative espresso machine photo. Exact Breville model photo is being sourced.'
};

// Client shop copy, applied by SKU so photos and other fields stay untouched.
const COPY={
  BEC250UK:{text:"Designed to remove coffee oils and residue from the machine's cleaning system, helping maintain cleanliness and support consistent coffee quality.",
    features:['Helps remove coffee oils and residue','Designed for supported Sage cleaning cycles','Pack of 8 tablets'],
    compat:'Sage Barista Express BES875, Barista Touch BES880, Duo-Temp Pro BES810, Barista Pro BES878 and Dual Boiler BES920.'},
  SCC101NEU0ZEU1:{pack:6,text:'Limescale can build up inside your machine over time. This descaler helps remove deposits and support long-term maintenance of compatible Sage machines.',
    features:['Helps remove limescale deposits','Six-sachet pack','Supports routine maintenance'],
    compat:'Sage Barista Express BES875, Barista Touch BES880, Dual Boiler BES920 and Duo-Temp Pro BES810.'},
  DLSC500:{text:'A specialist descaling solution that helps remove limescale deposits from everyday use.',
    features:['Helps remove limescale',"Designed for De'Longhi coffee machines",'500 ml bottle'],
    compat:"De'Longhi Magnifica S ECAM22.110, subject to the manufacturer's instructions."},
  DLSC002:{text:'Designed for compatible automatic coffee machines, this filter helps reduce unwanted substances in the water used for your coffee.',
    features:["Designed for compatible De'Longhi machines",'Supports water filtration','Replacement filter'],
    compat:'Exact model compatibility to be confirmed before purchase.'},
  SES008WHT0NEU1:{text:"Maintain your machine's water filtration system. Designed for compatible Sage machines.",
    features:['Genuine Sage ClaroSwiss filter','Supports water filtration','Check your machine batch before purchase'],
    compat:'Sage Barista Express SES875, eligible batches only.'},
};
PRODUCT_ITEMS.forEach((p)=>Object.assign(p,COPY[p.sku]));

// SCC101 lists the BES875 on Sage's UK product page.
const barista=MATCHES['Sage|Barista Express|BES875 / SES875'].products;
if(!barista.some((p)=>p.slug==='sage-descaler'))barista.push({slug:'sage-descaler',status:'verified',source:'Sage product page, Works With list',checked:'1 January 2027'});

// Extra models customers can select. Listing a model does not mean any product is verified for it.
const MORE_MODELS={
  Sage:['Bambino','Barista Pro','Barista Touch','Barista Express Impress','Duo-Temp Pro','Dual Boiler','Oracle Touch'],
  "De'Longhi":['Magnifica Evo','Dinamica','Eletta Explore','La Specialista Arte'],
  Philips:['1200 Series','4300 Series','5400 Series'],
  Gaggia:['Anima','Cadorna','Brera'],
  Breville:['Barista Max+','Barista Mini'],
};
Object.entries(MORE_MODELS).forEach(([brand,list])=>{MACHINES[brand]=[...new Set([...(MACHINES[brand]??[]),...list])]});
