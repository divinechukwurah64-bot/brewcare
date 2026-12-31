const u=(id)=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=1600&auto=format&fit=crop`;
export const PHOTOS={machine:u('1607273177127-47ec33b5be3f'),pour:u('1777558578066-44266564ee65')};
export const PRODUCTS=[{slug:'cleaning-tablets',name:'Cleaning Tablets',text:'Lifts coffee oils and residue from the brew path.'},{slug:'descaling',name:'Descaling Products',text:'Clears limescale left behind by hard water.'},{slug:'water-filters',name:'Water Filters',text:'Reduces scale-forming minerals before they get in.'},{slug:'maintenance',name:'Machine Maintenance',text:'Brushes and cloths for routine upkeep.'}];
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
  'Sage|Barista Express|BES875 / SES875':{products:[],routine:[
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
const NOTE='Not yet stocked. Awaiting supplier confirmation.';
const item=(slug,category,brand,name,pack)=>({slug,category,brand,name,pack,price:null,image:null,use:null,text:NOTE,availability:'pending',affiliateUrl:null});
export const PRODUCT_ITEMS=[
  item('sage-cleaning-tablets-sec250','cleaning-tablets','Sage','Sage cleaning tablets (SEC250)',8),
  item('sage-descaler-bes007uk','descaling','Sage','Sage The Descaler (BES007UK)',8),
  item('delonghi-ecodecalk-dlsc500','descaling',"De'Longhi","De'Longhi EcoDecalk descaler 500 ml (DLSC500)",5),
  item('sage-claroswiss-filter-bes008','water-filters','Sage','Sage ClaroSwiss water filter (BES008)',null),
  item('delonghi-water-filter-dlsc002','water-filters',"De'Longhi","De'Longhi water filter (DLSC002)",null),
];

export const modelsFor=(slug)=>Object.entries(MATCHES).filter(([,m])=>m.products?.some((p)=>p.slug===slug&&p.status==='verified')).map(([k])=>k.split('|').join(' '));

// Link each routine step to the document it came from.
const SOURCE_URLS={[SM]:SAGE.url,[DM]:DL.url};
Object.values(MATCHES).forEach((m)=>m.routine?.forEach((r)=>{r.sourceUrl=SOURCE_URLS[r.source]}));

export const AFFILIATE_DISCLOSURE='Some links on BrewCare are referral links. If you buy through them, BrewCare may earn a commission.';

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
