import{describe,expect,it}from'vitest';
import{filterMenu,getPublishedMenu,menuItems,type MenuItem}from'./menu';

const items:MenuItem[]=[
  {id:'1',name:'Costela',description:'',price:10,image:'',category:'Carnes',pendingConfirmation:false},
  {id:'2',name:'Pendente',description:'',price:null,image:'',category:'Carnes',pendingConfirmation:true},
];

describe('cardápio',()=>{
  it('oculta pendentes',()=>expect(getPublishedMenu(items)).toHaveLength(1));
  it('filtra busca',()=>expect(filterMenu(items,'cost','Carnes')[0]?.name).toBe('Costela'));
  it('busca também na descrição',()=>expect(filterMenu(menuItems,'farofa','Todos').length).toBeGreaterThan(0));
  it('tem estado vazio',()=>expect(filterMenu(items,'burger','Todos')).toEqual([]));
  it('mantém todos os ids únicos',()=>expect(new Set(menuItems.map(item=>item.id)).size).toBe(menuItems.length));
  it('cadastra todos os itens legíveis dos dois cardápios, sem duplicados',()=>expect(menuItems).toHaveLength(145));
});
