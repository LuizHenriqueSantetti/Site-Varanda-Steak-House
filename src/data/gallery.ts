export type GalleryCategory='Pratos'|'Drinks';
export type GalleryImage={id:string;src:string;alt:string;label:string;category:GalleryCategory;width:number;height:number;position?:string};

export const gallery:GalleryImage[]=[
  {id:'prato-carne-risoto',src:'/images/destaques/prato-varanda.webp',alt:'Prato com carne grelhada e risoto servido no Varanda Steak House',label:'Da cozinha',category:'Pratos',width:1170,height:1454,position:'center'},
  {id:'pizza-carne',src:'/images/galeria/pratos/pizza-varanda.webp',alt:'Pizza com carne preparada no Varanda Steak House',label:'Para compartilhar',category:'Pratos',width:890,height:1600,position:'center'},
  {id:'drink-caneca-cobre',src:'/images/galeria/drinks/drink-varanda.webp',alt:'Drink servido em caneca de cobre no Varanda Steak House',label:'Um brinde',category:'Drinks',width:1170,height:1163,position:'center'},
];

export const galleryCategories=['Todas',...new Set(gallery.map(image=>image.category))];
