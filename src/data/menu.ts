import {menuSource,type MenuCategory} from './menuData';

export type MenuItem={
  id:string;
  name:string;
  description?:string;
  price:number|null;
  priceLabel?:string;
  image?:string;
  category:MenuCategory|string;
  pendingConfirmation?:boolean;
};

export const menuDocuments=[
  {src:'/images/cardapio/cardapio-principal.webp',label:'Cardápio de comidas e bebidas'},
  {src:'/images/cardapio/cardapio-drinks.webp',label:'Cardápio de drinks'},
] as const;

const slug=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

export const menuItems:MenuItem[]=menuSource.flatMap(section=>section.items.map(([name,value,description],index)=>({
  id:`${slug(section.category)}-${slug(name)}-${index+1}`,
  name,
  description,
  price:typeof value==='number'?value:null,
  priceLabel:typeof value==='string'?value:undefined,
  category:section.category,
})));

export const getPublishedMenu=(items:MenuItem[])=>items.filter(item=>!item.pendingConfirmation);
export const filterMenu=(items:MenuItem[],query:string,category:string)=>{
  const normalized=query.trim().toLocaleLowerCase('pt-BR');
  return getPublishedMenu(items).filter(item=>(category==='Todos'||item.category===category)&&(!normalized||`${item.name} ${item.description??''}`.toLocaleLowerCase('pt-BR').includes(normalized)));
};
