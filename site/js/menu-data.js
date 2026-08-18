const DEFAULT_MENU = {
  burgers: [
    {
      id: "b1",
      name: "Classic Smash",
      price: 32,
      description: "Patty smashed la 180°C, cheddar American topit, pickles crispy, muștar Dijon, ketchup artizanal",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
      badge: "BESTSELLER",
      badgeType: "red",
      calories: 650,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b2",
      name: "Double Smash",
      price: 44,
      description: "Două patty-uri smashed, double cheddar, castraveți, ceapă caramelizată, special sauce",
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80",
      badge: "POPULAR",
      badgeType: "red",
      calories: 980,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b3",
      name: "Smoky BBQ Smash",
      price: 38,
      description: "Patty smashed, bacon crocant, sos BBQ afumat, ceapă caramelizată, cheddar aged",
      image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 820,
      allergens: "Gluten, Lactate"
    },
    {
      id: "b4",
      name: "Spicy Inferno",
      price: 36,
      description: "Patty smashed, jalapeños proaspeți, sriracha mayo, pepper jack cheese, roșii cherry",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80",
      badge: "🔥 SPICY",
      badgeType: "red",
      calories: 710,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b5",
      name: "Truffle & Mushroom",
      price: 45,
      description: "Patty smashed, cremă de trufe negre, ciuperci sautéed, gruyère, rucola proaspătă",
      image: "https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?auto=format&fit=crop&w=600&q=80",
      badge: "PREMIUM",
      badgeType: "gold",
      calories: 750,
      allergens: "Gluten, Lactate"
    },
    {
      id: "b6",
      name: "Crispy Chicken Smash",
      price: 35,
      description: "Piept de pui crispy, coleslaw artizanal, pickles, sos ranch homemade, lettuce crunch",
      image: "https://images.unsplash.com/photo-1626082927389-7ba9a54d1e68?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 680,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b7",
      name: "Veggie Smash",
      price: 30,
      description: "Patty plant-based, avocado cremă, roșii heirloom, ridichi, sos tahini, rucola",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      badge: "🌱 VEGAN",
      badgeType: "green",
      calories: 520,
      allergens: "Gluten, Susan"
    },
    {
      id: "b8",
      name: "The Godfather",
      price: 55,
      description: "Triple patty smashed, triple cheddar, bacon triplu, sos special, onion rings crocante",
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=600&q=80",
      badge: "XXL",
      badgeType: "dark",
      calories: 1400,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b9",
      name: "Bacon Ranch Smash",
      price: 40,
      description: "Patty smashed, bacon crocant extra, sos ranch homemade, cheddar, lettuce, roșii proaspete",
      image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 760,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "b10",
      name: "Korean Fusion Smash",
      price: 44,
      description: "Patty smashed, kimchi crocant, sos gochujang, scallions, mayo cu sesam, provolone topit",
      image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80",
      badge: "NEW",
      badgeType: "red",
      calories: 720,
      allergens: "Gluten, Soia, Susan"
    }
  ],
  fries: [
    {
      id: "f1",
      name: "Classic Fries",
      price: 15,
      description: "Cartofi tăiați artizanal, prăjiți perfect în ulei de arahide, sare de mare",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 380,
      allergens: "Gluten"
    },
    {
      id: "f2",
      name: "Loaded Cheese Fries",
      price: 25,
      description: "Fries clasice, sos cheddar topit, bacon crispy, sour cream, ceapă verde, jalapeños",
      image: "https://images.unsplash.com/photo-1576107232684-1279f903f8fd?auto=format&fit=crop&w=600&q=80",
      badge: "POPULAR",
      badgeType: "red",
      calories: 680,
      allergens: "Gluten, Lactate"
    },
    {
      id: "f3",
      name: "Truffle Parmesan Fries",
      price: 28,
      description: "Fries crispy, ulei de trufe negre, parmezan ras fin, rozmarin proaspăt, mayo cu usturoi",
      image: "https://images.unsplash.com/photo-1583309219338-0ef7f7b7d9c6?auto=format&fit=crop&w=600&q=80",
      badge: "PREMIUM",
      badgeType: "gold",
      calories: 520,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "f4",
      name: "Spicy Chili Fries",
      price: 22,
      description: "Fries hot & spicy, chili homemade, jalapeños proaspeți, sos chipotle, cheddar topit",
      image: "https://images.unsplash.com/photo-1576107232684-1279f903f8fd?auto=format&fit=crop&w=600&q=80",
      badge: "🔥 HOT",
      badgeType: "red",
      calories: 560,
      allergens: "Gluten, Lactate"
    }
  ],
  drinks: [
    {
      id: "d1",
      name: "Craft Lemonade",
      price: 12,
      description: "Limonadă proaspătă cu lămâie, mentă și zahăr de trestie, preparată la comandă",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 120,
      allergens: "-"
    },
    {
      id: "d2",
      name: "Vanilla Milkshake",
      price: 22,
      description: "Milkshake cremos cu vanilie Bourbon, frișcă naturală, wafer crocant",
      image: "https://images.unsplash.com/photo-1577805947564-bc80d16bcc15?auto=format&fit=crop&w=600&q=80",
      badge: "FAVORIT",
      badgeType: "red",
      calories: 480,
      allergens: "Lactate, Gluten"
    },
    {
      id: "d3",
      name: "Chocolate Milkshake",
      price: 22,
      description: "Milkshake cu ciocolată belgiană 70%, frișcă naturală, sirop de ciocolată extra",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 520,
      allergens: "Lactate, Gluten"
    },
    {
      id: "d4",
      name: "Strawberry Milkshake",
      price: 22,
      description: "Milkshake cu căpșuni proaspete sau congelate IQF, frișcă, topping căpșuni",
      image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 460,
      allergens: "Lactate"
    },
    {
      id: "d5",
      name: "Soft Drink",
      price: 10,
      description: "Cola / Fanta / Sprite / Fanta Zero – la alegere, 330ml rece",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 130,
      allergens: "-"
    },
    {
      id: "d6",
      name: "Iced Tea",
      price: 12,
      description: "Ceai rece de piersici sau lămâie, preparat fresh, servit cu gheață",
      image: "https://images.unsplash.com/photo-1556679908-8316f6cf7e71?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 80,
      allergens: "-"
    }
  ],
  desserts: [
    {
      id: "des1",
      name: "Death by Chocolate Brownie",
      price: 20,
      description: "Brownie cald cu ciocolată belgiana 70%, înghețată vanilie artizanală, sos caramel sărat",
      image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80",
      badge: "MUST TRY",
      badgeType: "red",
      calories: 620,
      allergens: "Gluten, Lactate, Ouă, Nuci"
    },
    {
      id: "des2",
      name: "NY Cheesecake",
      price: 22,
      description: "Cheesecake clasic New York, coulis de fructe de pădure, biscuiți graham crocanti",
      image: "https://images.unsplash.com/photo-1533134242898-c68f2a14abe7?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 540,
      allergens: "Gluten, Lactate, Ouă"
    },
    {
      id: "des3",
      name: "Churros & Dip",
      price: 18,
      description: "Churros crocante cu scorțișoară și zahăr, sos de ciocolată neagră sau caramel sarat",
      image: "https://images.unsplash.com/photo-1585478516896-ead12b13e74c?auto=format&fit=crop&w=600&q=80",
      badge: null,
      badgeType: null,
      calories: 480,
      allergens: "Gluten, Ouă"
    }
  ]
};

function getMenu() {
  const stored = localStorage.getItem('smashbro_menu');
  if (stored) {
    try { return JSON.parse(stored); } catch(e) {}
  }
  return DEFAULT_MENU;
}

function getAllProducts() {
  const menu = getMenu();
  return [
    ...menu.burgers.map(p => ({...p, category: 'burgers', categoryLabel: 'Burgers'})),
    ...menu.fries.map(p => ({...p, category: 'fries', categoryLabel: 'Fries'})),
    ...menu.drinks.map(p => ({...p, category: 'drinks', categoryLabel: 'Băuturi'})),
    ...menu.desserts.map(p => ({...p, category: 'desserts', categoryLabel: 'Deserturi'}))
  ];
}

function getProductById(id) {
  return getAllProducts().find(p => p.id === id);
}
