/* Dolce Mahal – données du menu (partagées par index.html et admin.html) */
const SEC={
 entrees:['Entrées','Voorgerechten','Starters','Başlangıçlar'],
 salades:['Salades','Salades','Salads','Salatalar'],
 plats:['Plats en sauce','Gerechten in saus','Mains in sauce','Soslu yemekler'],
 pates:['Pâtes','Pasta','Pasta','Makarnalar'],
 pizza:['Pizzas','Pizza’s','Pizzas','Pizzalar'],
 snack:['Snacking','Snacks','Snacks','Atıştırmalık'],
 burger:['Burgers','Burgers','Burgers','Burgerler'],
 texmex:['Tex Mex','Tex Mex','Tex Mex','Tex Mex'],
 couscous:['Couscous & tajine','Couscous & tajine','Couscous & tagine','Kuskus & tajin'],
 kids:['Menu enfant','Kindermenu','Kids’ menu','Çocuk menüsü'],
 sign:['Signatures','Signatures','Signatures','İmza tatlılar'],
 build:['Composez votre dessert','Stel je dessert samen','Build your dessert','Tatlını kendin yap'],
 classic:['Desserts','Desserts','Desserts','Klasik tatlılar'],
 bowls:['Bowls','Bowls','Bowls','Bowl’lar'],
 iced:['Cafés glacés','IJskoffie','Iced coffee','Soğuk kahveler'],
 sale:['Gourmand salé','Hartige snacks','Savoury bites','Tuzlu lezzetler'],
 formules:['Formules signature','Signature-formules','Signature sets','İmza kahvaltılar'],
 bowlsbk:['Bowls','Bowls','Bowls','Bowl’lar'],
 toasts:['Toasts','Toasts','Toasts','Tostlar'],
 omelette:['Omelette','Omelet','Omelette','Omlet'],
 croque:['Menu croque','Croque-menu','Croque meal','Croque menü'],
 brunch:['Brunch sucré','Zoete brunch','Sweet brunch','Tatlı brunch'],
 matcha:['Matcha & ube','Matcha & ube','Matcha & ube','Matcha & ube'],
 hot:['Boissons chaudes','Warme dranken','Hot drinks','Sıcak içecekler'],
 mojito:['Mojitos','Mojito’s','Mojitos','Mojitolar'],
 mocktail:['Mocktails','Mocktails','Mocktails','Mocktailler'],
 smoothie:['Smoothies & jus','Smoothies & sap','Smoothies & juice','Smoothie & meyve suyu'],
 milk:['Milkshakes','Milkshakes','Milkshakes','Milkshake’ler'],
 royal:['Milkshakes royaux','Royale milkshakes','Royal milkshakes','Özel milkshake’ler'],
 soft:['Softs & eaux','Frisdrank & water','Soft drinks & water','Meşrubat & su']
};
const NOTE={
 brunch:['Base au choix : crêpe, pancake ou pain perdu','Basis naar keuze: crêpe, pancake of wentelteefje','Choose your base: crêpe, pancake or French toast','Taban seçimi: krep, pankek veya pain perdu'],
 plats:['Servi avec légumes sautés et riz, penne ou frites au choix','Geserveerd met gewokte groenten en rijst, penne of frietjes naar keuze','Served with sautéed vegetables and rice, penne or fries','Sote sebze ve tercihen pilav, penne veya patates kızartmasıyla'],
 pizza:['Base au choix : tomate ou crème fraîche','Basis naar keuze: tomaat of verse room','Choose your base: tomato or crème fraîche','Taban seçimi: domates veya krema'],
 texmex:['Accompagnement : salade et sauce au choix','Met salade en saus naar keuze','With salad and a sauce of your choice','Salata ve seçtiğiniz sos ile']
};
const S=(n,p,d,img,sub)=>({n,p,d:d?d.split(', '):[],img,sub});
const F=(n,p,img,base,acc,bois,des)=>({n,p,d:[],img,f:[['base',base],['acc',acc],['bois',bois],['des',des]].filter(x=>x[1])});
const E=(...a)=>({...S(...a),early:true});
const X=it=>({...it,out:true});
const BOWLS=[S('Pop bowl',null,'fraises, banane, myrtilles, kiwi, yaourt grec, granola, miel'),S('Mango tropical',null,'mangue concentré, mangue, ananas, banane, lait de coco, kiwi, fruits de la passion, granola, coco râpé')];
const DIN=[
 {id:'pates',lay:'grid',items:[
  S('Bolognaise',10.9,'viande hachée, sauce bolognaise, fromage','p_bolo'),
  S('4 fromages',10.9,'chèvre, gorgonzola, parmesan, emmental','p_4f'),
  S('Poulet champignons',10.9,'poulet, sauce champignon, fromage','p_poulet')]},
 {id:'snack',lay:'list',items:[S('Panini poulet',7.9,'','panini'),S('Panini kefta',7.9)],exl:'supp',
  extras:[['frites',3.5]]},
 {id:'salades',lay:'list',items:[
  S('Salade César',12,'salade, tomates, poulet, parmesan, croûtons, sauce caesar'),
  S('Salade burrata & mangue',12,'salade, roquette, tomates cerises, sésame, purée de mangue, fraises','burrata')]}
];
const DES=[
 {id:'sign',lay:'list',items:[
  S('Dubaï',12.9,'kunafeh, crème pistache, chocolat blanc, fraise','dubai'),S('B’Fruity',10.9,'chocolat, fraise, banane, glace vanille','bfruity'),S('Bonofraise',10.9,'coulis de bueno, bueno, fraises, vanille'),
  S('Gourmande',11.9,'fraise, banane, kiwi, myrtilles, caramel beurre salé, vanille','crepekiwi'),S('Banana confort',10.9,'spéculoos, banane, coulis de spéculoos','banana'),S('Cocoello',9.9,'chocolat, noix de coco, raffaello'),
  S('Coco blanco',11.9,'chocolat blanc, bueno white, noix de coco'),S('Rougissimo',9.9,'coulis de fruits rouges, chocolat blanc, noisettes','rougissimo'),S('Choco crunch',9.9,'chocolat, cookies, chocolat blanc'),S('Fit boost',10.9,'chocolat blanc, banane, avoine')]},
 {id:'build',lay:'build'},
 {id:'bowls',lay:'list',items:BOWLS},
 {id:'classic',lay:'list',items:[S('Crème brûlée',5.9,'','brulee'),S('Tiramisu',4.9,'','tiramisu'),S('Tarte du jour',6.9),S('Moelleux au chocolat',5.9,'','moelleux'),S('Cup Dubaï',7.9),S('Salade de fruits',8.9)]},
];
const DRK=[
 {id:'hot',lay:'list',banner:'bn_hot',items:[S('Expresso',2.5),S('Café au lait',2.5),S('Cappuccino',3),S('Latte macchiato',3),S('Chocolat chaud',3.5),S('Thé à la menthe',2.5),S('Matcha latte',4.5),S('Ube latte',4.5)],
  extras:[['sirop vanille, sirop caramel, sirop noisette',1],['sirop chocolat blanc',0.7],['sirop coco',0.7],['chantilly',0.5]]},
 {id:'iced',lay:'list',items:[S('Ice americano',4),S('Ice latte',4.5,'','g_latte'),S('Ice matcha',5.5),S('Ice matcha mangue',7),S('Ice ube',5.5),S('Ube coco',6.5)],
  extras:[['sirop vanille, sirop caramel, sirop noisette',1],['sirop chocolat blanc',0.7],['sirop coco',0.7],['chantilly',0.5]]},
 {id:'mojito',lay:'list',banner:'bn_mojito',items:[S('Menthe-citron',6.5),S('Violette',6.5),S('Fraise',6.5),S('Passion',6.5),S('Bubble gum',6.5)]},
 {id:'mocktail',lay:'list',items:[S('Piña colada',8.5),S('Passion',8.5),S('Flamenco',8.5)]},
 {id:'smoothie',lay:'list',banner:'bn_smoothie',items:[S('Jus d’orange',4.9),S('King',5.9,'orange, mangue, ananas, banane, passion'),S('Dolcezza',5.9,'mangue, fraises, citron, menthe'),S('Caliente',6.9,'pastèque, fraise, orange'),S('Phuket',5.9,'orange, fraise, ananas'),S('Hawaï',5.9,'orange, mangue, ananas, coco'),S('Marbella',5.9,'orange, mangue, fraise, banane'),S('Costa Rica',5.9,'orange, ananas, citron, menthe'),S('Fresh Tek',5.9,'mangue, gingembre, citron'),S('Rio',5.9,'fraise, mangue, vanille'),S('Tokyo',4.9,'fraise, banane, vanille'),S('Havana',5.9,'orange, ananas, banane, citron'),S('Marrakech',5.9,'orange, mangue, banane, vanille, dattes, amandes'),S('Antalya',5.9,'orange, fraise, banane')]},
 {id:'milk',lay:'list',banner:'bn_milk',items:[S('Vanille',4.9),S('Fraise & banane',5.9,'','g_straw'),S('Bueno',5.9,'','g_choco'),S('Oreo',5.9),S('Spéculoos',5.9),S('Avocat',5.9),S('Avocat & banane',5.9)]},
 {id:'royal',lay:'list',items:[S('Vanaccino',6.9,'cappuccino, vanille, caramel beurre salé'),S('Pecan bliss',6.9,'noix de pécan, caramel beurre salé, vanille'),S('Bueno blanco',5.9),S('Raffaello',6.9),S('Zahzah',6.9,'avocat, banane, amandes, dattes')]},
 {id:'soft',lay:'list',banner:'bn_soft',items:[S('Palescola',2.5),S('Sprite',2.5),S('Iced tea pêche',2.5),S('Oasis',2.5),S('Capri-Sun',2.5),S('Schweppes agrumes',2.5),S('Eau plate',2.5),S('Eau pétillante',2.5)]}
];
const BUILD=[
 {k:'base',one:true,p:4,t:['Base','Basis','Base','Taban'],o:'crêpe, bubble cup, gaufre, pancake, pain perdu'},
 {k:'top',p:1.5,t:['Toppings','Toppings','Toppings','Soslar'],o:'chocolat, caramel beurre salé, spéculoos, fraise, chocolat noir, chocolat blanc, bueno, coulis de fruits rouges'},
 {k:'pist',p:2,t:['Crème pistache','Pistachecrème','Pistachio cream','Fıstık kreması'],o:'crème pistache'},
 {k:'fruit',p:2,t:['Fruits','Fruit','Fruit','Meyveler'],o:'fraise, banane, kiwi, mangue, myrtilles'},
 {k:'nuts',p:2.5,t:['Fruits secs & céréales','Noten & granen','Nuts & grains','Kuruyemiş & tahıl'],o:'noix de pécan, pistache, noisettes, amandes, noix de coco, avoine'},
 {k:'irr',p:2.5,t:['Irrésistibles','Onweerstaanbaar','Irresistibles','Vazgeçilmezler'],o:'Bueno, Oreo, Spéculoos, M&M’s, Raffaello, Snickers, Brownie, Kinder Country, Kinder Maxi, Cookies'},
 {k:'ice',p:2.5,t:['Boule de glace','IJsbol','Ice cream scoop','Top dondurma'],o:'vanille, chocolat, fraise, mangue, framboise, spéculoos, citron'}
].map(g=>({...g,o:g.o.split(', ')}));
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
[DIN,DES,DRK].forEach(ss=>ss.forEach(s=>(s.items||[]).forEach(it=>{it.id=it.id||slug(s.id+'-'+it.n)})));
const optId=(g,o)=>slug('build-'+g+'-'+o);
