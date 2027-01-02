import {VENTORI} from './ventori';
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
 "sage-descaler": "https://assets-dam.foodthinkers.com/ZKCA55LU/at/kmc3rtcxjz79r97m6n77b9c9/SCC101_NEU_EMEA_Product_Front_View_01_RGB_v4.png?format=png&width=1000",
 "sage-claroswiss-filter": "https://assets.breville.com/cdn-cgi/image/width%3D1000%2Cformat%3Dauto%2Cquality%3D90/BES008WHT0NUC1/pdp1.png?pdp=",
 "delonghi-ecodecalk-dlsc500": "https://dam.delonghi.com/902x902/assets/383283",
 "delonghi-water-filter-dlsc002": "https://dam.delonghi.com/902x902/assets/380819"
};
PRODUCT_ITEMS.forEach((p)=>{p.image=IMAGES[p.slug]??null});
export const MACHINE_IMAGES={"Sage|Barista Express":"https://assets.sageappliances.com/cdn-cgi/image/width%3D1000%2Cformat%3Dauto%2Cquality%3D90/BES875/SES875BSS2EEU1A/pdp.png?pdp=","De'Longhi|Magnifica S":"https://dam.delonghi.com/902x902/assets/223655"};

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

// Machine photo links supplied by the client. Keep written permission on file; replace with self-hosted files when possible.
Object.assign(MACHINE_IMAGES,{
  'Sage|Bambino Plus':'https://elshubbo-cdn.sirv.com/ecookshop/products/SES500BSS.jpg?profile=1200',
  'Sage|Bambino':'https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202209/30/00107741565795____12__1200x1200.jpg',
  'Sage|Barista Pro':'https://clumsygoat.co.uk/cdn/shop/products/sage-barista-pro-coffee-machine-silver.jpg?v=1763483348&width=1946',
  'Sage|Barista Touch':'https://bybeans.com/uploads/SES880_CAROUSEL1.png',
  'Sage|Barista Express Impress':'https://www.way.gent/cdn/shop/files/Sage_Barista_Express_Impress_Stainless_Steel.png?v=1750854037&width=1445',
  'Sage|Duo-Temp Pro':'https://www.breville.com/content/dam/breville/uk/catalog/products/images/bes/bes810bssuk/pdp.jpg',
  'Sage|Dual Boiler':'https://www.breville.com/content/dam/breville/uk/catalog/products/images/bes/bes920uk/pdp.jpg',
  'Sage|Oracle Touch':'https://breville-production-aem-assets.s3.us-west-2.amazonaws.com/BES990/SES990BSS4EEU1/pdp1.png',
  "De'Longhi|Dedica":'https://cdn11.bigcommerce.com/s-sp9oc95xrw/products/41968/images/109249/dl1-1__91105.1753079026.386.513.png?c=2',
  "De'Longhi|Magnifica Evo":'https://ownpetz.com/oc-content/uploads/blog/blog/5265.jpg',
  "De'Longhi|Dinamica":'https://images.kaina24.lt/98/23/de-longhi-ecam350-50-sb-1.jpg',
  "De'Longhi|Eletta Explore":'https://img14.360buyimg.com/pop/jfs/t1/196130/8/33690/70325/642aa669Fd33699f4/fb5d978b093753b4.png',
  "De'Longhi|La Specialista Arte":'https://www.broadwaylifestyle.com/cdn/shop/files/74204296bffd2024935ea1eddb5d83aa.jpg?v=1767681653',
  'Philips|1200 Series':'https://www.printink.si/content/images/thumbs/0133262_kavni-aparat-philips-series-1200-ep122000_600.jpeg',
  'Philips|2200 Series':'https://www.mespiecesdetachees.com/media/catalog/product/cache/53eb7893423626700a06e8f0fc78f854/e/p/ep2220.jpg',
  'Philips|3200 LatteGo':'https://img.joomcdn.net/a00f58703957a13b75f7b9c72ac82d28c06c03d3_original.jpeg',
  'Philips|4300 Series':'https://www.mall.hr/i/92221220',
  'Philips|5400 Series':'https://us.home-appliances.philips/cdn/shop/files/EP5447_94_00_hero_image_1646x.jpg?v=1765212441',
  'Gaggia|Anima':'https://images.squarespace-cdn.com/content/v1/614a928a5998ba450b3477f6/1632474718821-A5K9EWHRXB1Q4W6PO8X3/gaggia_anima%2Bscont.jpg',
  'Gaggia|Cadorna':'https://www.wholelattelove.com/cdn/shop/files/CadornaStyle_TrequartiBianco_2019.jpg?v=1727293739',
  'Gaggia|Brera':'https://www.cafefacil.com.br/media/product/02d/cafeteira-expresso-gaggia-automatica-brera-fee.jpg',
  'Gaggia|Classic':'https://media.johnlewis.com/i/JohnLewis/233136636alt7?%24background-off-white%24=&fmt=auto',
  'Gaggia|Magenta':'https://www.coffeeitalia.de/wp-content/uploads/2022/05/Gaggia-Magenta-Prestige-5.jpg',
  'Breville|Barista Max':'https://eplaneta.rs/media/catalog/product/cache/4bba7dcefa7ca6d07a06e8f0fc78f854/v/c/vcf126x01_44867.jpg',
  'Breville|Bijou':'https://media.4rgos.it/i/Argos/9497865_R_Z001A',
  'Breville|Barista Max+':'https://lcdn.mediagalaxy.ro/media/catalog/product/e/x/exsvcf152x01_5_ce15312c.jpg',
  'Breville|Barista Mini':'https://www.breville.co.uk/on/demandware.static/-/Sites-master-catalog/default/dwe76b0939/images/highres/UKImages/VCF125_X_FRONT_Retouched.jpg',
});
export const BRAND_IMAGES={
  Sage:'https://www.idooka.com/cdn/shop/files/9033d9e8-a9a0-49b3-b527-0c5973279243_9d11df0f-be8c-4d2c-9263-d9ce6aef71d9.jpg?v=1750687404',
  "De'Longhi":'https://assets.wsimgs.com/wsimgs/rk/images/dp/wcm/202231/0393/delonghi-magnifica-evo-fully-automatic-espresso-machine-wi-o.jpg',
  Philips:'https://craftcoffeespot.com/wp-content/uploads/2023/02/020-Philips-espresso-machine-lineup-1024x576.png',
  Gaggia:'https://www.gaggia.com/app/uploads/2024/10/gaggia-vollautomaten-homebarista-1896x2560px.jpg',
};

// Ventori range. No prices or links until checked against Ventori's feed.
[['ventori-descaler-tablets','descaling','Ventori Descaler Tablets','24 tablets','Tablets for removing limescale.'],
 ['ventori-espresso-cleaning-tablets','cleaning-tablets','Ventori Espresso Cleaning Tablets','24 tablets','Tablets for removing coffee oils from espresso machines.'],
 ['ventori-bean-to-cup-cleaning-tablets','cleaning-tablets','Ventori Bean-to-Cup Cleaning Tablets','24 tablets','Tablets for removing coffee oils from bean-to-cup machines.'],
 ['ventori-aquaclean-compatible-filters','water-filters','Ventori AquaClean Compatible Filters','Twin pack','Water filters described as AquaClean compatible.'],
 ['ventori-claroswiss-compatible-filters','water-filters','Ventori Sage ClaroSwiss Compatible Filters','Twin pack','Water filters described as compatible with Sage ClaroSwiss.'],
].forEach(([slug,category,name,packLabel,text])=>PRODUCT_ITEMS.push({slug,category,brand:'Ventori',name,packLabel,text,sku:'',compat:'To be confirmed from supplier documents.',features:[packLabel],price:null,image:null,affiliateUrl:null,availability:'pending'}));

const more=(slug,category,title,product,body)=>({slug,category,title,product,body,sources:[SAGE],image:photo(category==='Filters'?'1616556425595-93db848a50c7':'1607273177127-47ec33b5be3f'),alt:title});
ARTICLES.push(
  more('how-often-to-descale','Descaling','How often should you descale a coffee machine?','descaling',[
    ['It depends','Water hardness and the machine decide how often. Follow your manual or the machine prompt.'],
    ['An example','For the Sage Barista Express BES875, Sage gives every 90 days at water hardness level 4 and 60 days at level 6.']]),
  more('replace-your-water-filter','Filters','How to replace a coffee machine water filter','water-filters',[
    ['Find the right filter','Use the filter your manual names for your exact model and batch.'],
    ['Fit it','Prepare and fit it as the manual and pack describe, then note the date.'],
    ['Keep descaling','A filter slows scale build-up but does not replace descaling.']]),
);

// Prices supplied by the client (GBP). Update here when they change.
const PRICES={'delonghi-water-filter-dlsc002':[15.99],'ventori-descaler-tablets':[16.99,24],'ventori-espresso-cleaning-tablets':[16.99,24],'ventori-bean-to-cup-cleaning-tablets':[16.99,24],'ventori-aquaclean-compatible-filters':[16.99,2],'ventori-claroswiss-compatible-filters':[19.99,2]};
PRODUCT_ITEMS.forEach((p)=>{const x=PRICES[p.slug];if(x){p.price=x[0];if(x[1])p.pack=x[1]}});

// Approved Ventori listings: tracked links, photos and supplier copy.
PRODUCT_ITEMS.forEach((p)=>{const v=VENTORI[p.slug];if(v)Object.assign(p,v,{availability:'available',compat:'See the supplier details on the product page and check your exact model.',features:null,text:v.details.split('. ')[0].replace(/\.$/,'')+'.'})});
export const AD_NOTE='Ad: we earn commission on qualifying purchases through these links.';

// Only list products a customer can actually buy (ones with a tracked link).
PRODUCT_ITEMS.splice(0,PRODUCT_ITEMS.length,...PRODUCT_ITEMS.filter((p)=>p.affiliateUrl));
