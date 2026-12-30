const u=(id)=>`https://images.unsplash.com/photo-${id}?fm=jpg&q=75&w=1600&auto=format&fit=crop`;
export const PHOTOS={machine:u('1607273177127-47ec33b5be3f'),pour:u('1777558578066-44266564ee65')};
export const PRODUCTS=[{slug:'cleaning-tablets',name:'Cleaning Tablets',text:'Lifts coffee oils and residue from the brew path.'},{slug:'descaling',name:'Descaling Products',text:'Clears limescale left behind by hard water.'},{slug:'water-filters',name:'Water Filters',text:'Reduces scale-forming minerals before they get in.'},{slug:'maintenance',name:'Machine Maintenance',text:'Brushes and cloths for routine upkeep.'}];
export const MACHINES={Sage:['Barista Express','Bambino Plus'],"De'Longhi":['Magnifica S','Dedica'],Philips:['2200 Series','3200 LatteGo'],Gaggia:['Classic','Magenta'],Breville:['Barista Max','Bijou']};

// Add an entry only after checking the manufacturer's guidance. Key: 'Brand|Model' or 'Brand|Model|Variant'.
// Shape: {products:[{slug,source,checked}], routine:[{when,task,slug,source}]}
// For models with variants, also add 'Brand|Model':{variants:['...']}
export const MATCHES={};

export const COMPARE=[
  {slug:'cleaning-tablets',purpose:'Removes coffee oils and residue',notFor:'Does not remove limescale',pack:null,price:null},
  {slug:'descaling',purpose:'Removes limescale (mineral deposits)',notFor:'Does not remove coffee oils',pack:null,price:null},
  {slug:'water-filters',purpose:'Reduces scale-forming minerals in the water',notFor:'Does not clean or descale',pack:null,price:null},
];

export const CATEGORIES=['Cleaning','Descaling','Filters','Troubleshooting','Machine Guides'];
export const ARTICLES=[
  {slug:'cleaning-vs-descaling',category:'Descaling',title:"Cleaning vs descaling: what's the difference?",product:'descaling',body:[
    ['Cleaning','Cleaning removes the oils and fine grounds that coffee leaves behind.'],
    ['Descaling','Descaling removes limescale, the mineral deposit left by water. Harder water leaves it faster.'],
    ['Why it matters','One does not replace the other. Use the product and method your machine manual names.']]},
  {slug:'clean-an-espresso-machine',category:'Cleaning',title:'How to clean an espresso machine',product:'cleaning-tablets',body:null},
  {slug:'replace-a-water-filter',category:'Filters',title:'When should you replace a water filter?',product:'water-filters',body:null},
];
