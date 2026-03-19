const model = {
	app: {
		currentPage: "meny",
		pages: [
			"home",
			"meny",
			"kaker",
			"kakeTilleg",
			"handlekurv",
			"hentekode",
		],
	},
	viewState: {
		inputs: {},
		orderInfo: undefined,
	},
	data: {
		menuData: [
			{
				category: "Kaffe",
				items: [
					{
						id: 1,
						name: "Espresso",
						description: "Sterk og intens kaffe.",
						allergens: [],
						price: 30,
						remainingStock: 50,
						modifications: [
							{
								id: 1,
								name: "Med krem",
								price: 10,
							},
							{
								id: 2,
								name: "Dobbel espresso",
								price: 10,
							},
						],
					},
					{
						id: 2,
						name: "Latte",
						description: "Kaffe med steamed melk.",
						allergens: ["melk"],
						price: 50,
						remainingStock: 40,
						modifications: [
							{
								id: 3,
								name: "Med ekstra melk",
								price: 5,
							},
							{
								id: 4,
								name: "Vaniljesirup",
								price: 15,
							},
						],
					},
					{
						id: 3,
						name: "Cappuccino",
						description: "Kaffe med melkeskum.",
						allergens: ["melk"],
						price: 55,
						remainingStock: 30,
						modifications: [
							{
								id: 5,
								name: "Med sjokolade",
								price: 10,
							},
							{
								id: 6,
								name: "Uten melk",
								price: 0,
							},
						],
					},
					{
						id: 4,
						name: "Americano",
						description: "Espresso med varmt vann.",
						allergens: [],
						price: 35,
						remainingStock: 45,
						modifications: [
							{
								id: 7,
								name: "Med krem",
								price: 10,
							},
						],
					},
					{
						id: 5,
						name: "Kald Brygget Kaffe",
						description: "Forfriskende kaffe servert kald.",
						allergens: [],
						price: 40,
						remainingStock: 25,
						modifications: [
							{
								id: 8,
								name: "Med melk",
								price: 5,
							},
						],
					},
				],
			},
			{
				category: "Baguetter",
				items: [
					{
						id: 6,
						name: "Kylling Baguett",
						description: "Baguett med kylling og salat.",
						allergens: ["gluten"],
						price: 75,
						remainingStock: 20,
						modifications: [
							{
								id: 9,
								name: "Ekstra skinke",
								price: 15,
							},
							{
								id: 10,
								name: "Uten løk",
								price: 0,
							},
						],
					},
					{
						id: 7,
						name: "Vegetar Baguett",
						description: "Med hummus og grønnsaker.",
						allergens: ["gluten"],
						price: 70,
						remainingStock: 15,
						modifications: [
							{
								id: 11,
								name: "Med ekstra hummus",
								price: 5,
							},
							{
								id: 12,
								name: "Uten tomat",
								price: 0,
							},
						],
					},
					{
						id: 8,
						name: "Baguett med Skinke",
						description: "Med skinke, ost og salat.",
						allergens: ["gluten", "melk"],
						price: 80,
						remainingStock: 10,
						modifications: [
							{
								id: 13,
								name: "Ekstra ost",
								price: 10,
							},
							{
								id: 14,
								name: "Uten sennep",
								price: 0,
							},
						],
					},
					{
						id: 9,
						name: "Tunfisk Baguett",
						description: "Med tunfisk og majones.",
						allergens: ["gluten", "fisk"],
						price: 85,
						remainingStock: 8,
						modifications: [
							{
								id: 15,
								name: "Med ekstra majones",
								price: 5,
							},
							{
								id: 16,
								name: "Uten agurk",
								price: 0,
							},
						],
					},
					{
						id: 10,
						name: "Kalkun Baguett",
						description: "Baguett med kalkun og pesto.",
						allergens: ["gluten", "nøtter"],
						price: 90,
						remainingStock: 12,
						modifications: [
							{
								id: 17,
								name: "Ekstra pesto",
								price: 10,
							},
							{
								id: 18,
								name: "Uten paprika",
								price: 0,
							},
						],
					},
				],
			},
			{
				category: "Bakverk",
				items: [
					{
						id: 11,
						name: "Kanelbolle",
						description: "Saftig kanelbolle med glasur.",
						allergens: ["gluten", "melk"],
						price: 30,
						remainingStock: 50,
					},
					{
						id: 12,
						name: "Makroner",
						description: "Små søte makroner i forskjellige smaker.",
						allergens: ["mandler", "egg"],
						price: 15,
						remainingStock: 100,
						options: [
							{
								id: 1,
								name: "Smak",
								options: ["Pistacie", "Himbeer", "Sjokolade"],
							},
						],
					},
					{
						id: 13,
						name: "Suksesskake",
						description: "Kake med mandler og sjokolade.",
						allergens: ["gluten", "egg", "melk"],
						price: 60,
						remainingStock: 20,
					},
					{
						id: 14,
						name: "Lefse",
						description: "Tradisjonell norsk lefse med smør.",
						allergens: ["gluten", "melk"],
						price: 25,
						remainingStock: 70,
					},
					{
						id: 15,
						name: "Pavlova",
						description: "Bunn av marengs med friske bær.",
						allergens: ["egg"],
						price: 95,
						remainingStock: 15,
					},
				],
			},
		],
		cakeData: [
			{
				id: 16,
				name: "Sjokoladekake",
				description: "En deilig sjokoladekake med krem.",
				allergens: ["gluten", "melk"],
				price: 250,
				remainingStock: 15,
			},
			{
				id: 17,
				name: "Ostekake",
				description: "Klassisk ostekake med bær.",
				allergens: ["gluten", "melk"],
				price: 300,
				remainingStock: 10,
			},
			{
				id: 18,
				name: "Gulrotkake",
				description: "Saftig gulrotkake med kremostglasur.",
				allergens: ["gluten", "egg", "melk"],
				price: 270,
				remainingStock: 8,
			},
			{
				id: 19,
				name: "Lemon Drizzle Kake",
				description: "Frisk sitronkake med glasur.",
				allergens: ["gluten", "egg"],
				price: 230,
				remainingStock: 12,
			},
			{
				id: 20,
				name: "Nøttekake",
				description: "Kake med valnøtter og sjokolade.",
				allergens: ["gluten", "nøtter", "melk"],
				price: 290,
				remainingStock: 6,
			},
			{
				id: 21,
				name: "Mandelkake",
				description: "Lett mandelkake med fløtekrem.",
				allergens: ["gluten", "egg", "melk"],
				price: 260,
				remainingStock: 5,
			},
			{
				id: 22,
				name: "Brownie",
				description: "Saftig brownie med nøtter.",
				allergens: ["gluten", "nøtter", "melk"],
				price: 150,
				remainingStock: 20,
			},
		],
	},
};
