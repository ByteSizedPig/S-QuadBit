const SOLD_OUT = 0
const IN_STOCK = 1

const model = {
	app: {
		currentPage: "home",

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
		meny: {
			kaffe: [],
			baguette: [],
			boller: [],
		},
		kaker: {
			kake: "",
		},
		kakeTilleg: {
			tilleg: [],
			notat: "",
		},
		handlekurv: {
			varer: [
				{
					name: "Sjokoladekake",
					options: {
						frostingType: "Bringebær",
					},
					quantity: 1,
					notes: "Kan du skrive 'Gratulerer med dagen Anna, 25' i frostingen?",
					pickupTime: "2026-04-10T09:00:00.000Z",
				},
				{
					name: "Frappucino",
					quantity: 1,
					pickupTime: "2026-03-18T12:48:45.052Z",
				},
				{
					name: "Grov baguette m. Skinke og Ost",
					options: {},
					quantity: 1,
					pickupTime: "2026-03-18T12:48:45.052Z",
				},
			],
		},
		hentekode: {
			kode: "",
		},
	},

	/* 
    
    product model
    {
        id:number
        name:string
        description:string
        possibleModifications: [
            {
                id:1
                name:"Uten løk",
                price:0
            },
            {
                id:2
                name:"Ekstra skinke",
                price:7.50
            }
        ]   
    }

    shopping cart item model
    {
        id:number
        quantity:number
        modifications:[
            {name:"Uten løk",price:0}
        ]
    }

    */

	data: {
		menyData: [
			{
				name: "Kaffe",
                
				items: [
					{ id: 1, name: "Cappucino" ,status:SOLD_OUT},
					{ id: 2, name: "Frappucino" },
					{ id: 3, name: "Latte" },
				],
			},

			{
				name: "Baguetter",
				items: [
					{
						id: 4,
						name: "Ost og Skinke",
						allergens: "Peanøtter, Gluten",
						price: 200,
						possibleModifications: [
							{
								id: 1,
								name: "Uten løk",
								price: 0,
							},
							{
								id: 2,
								name: "Ekstra skinke",
								price: 7.5,
							},
						],
						options: [
							{ name: "Type brød", options: ["Fint", "Grovt"] },
							{
								name: "Saus",
								options: ["Majones", "Hvitløk", "Salsa"],
							},
						],
					},
					{
						id: 5,
						name: "Kylling",
						allergens: "Peanøtter, Gluten",
						price: 200,
					},
					{
						id: 14,
						name: "BLT",
						allergens: "Peanøtter, Gluten",
						price: 200,
					},
				],
			},

			{
				name: "Bakstverk",
				items: [
					{
						id: 6,
						name: "Sjokolade",
						allergens: "Peanøtter, Gluten",
						price: 200,
					},
					{
						id: 7,
						name: "Skolebolle",
						allergens: "Peanøtter, Gluten",
						price: 200,
					},
					{
						id: 8,
						name: "Kanelsnurr",
						allergens: "Peanøtter, Gluten",
						price: 200,
					},
				],
			},
		],

		Kakedata: [
			{
				id: 9,
				name: "Sjokolade",
				allergens: "Peanøtter, Gluten",
				price: 200,
				options: {
					frostingType: ["Sjokolade", "Vanilje", "Bringebær"],
				},
			},
			{
				id: 10,
				name: "Gulrotkake",
				allergens: "Peanøtter, Gluten",
				price: 200,
			},
			{
				id: 11,
				name: "Sitroniskake",
				allergens: "Peanøtter, Gluten",
				price: 200,
			},
			{
				id: 12,
				name: "Eplekake",
				allergens: "Peanøtter, Gluten",
				price: 200,
			},
			{
				id: 13,
				name: "MARSIPANKAKE",
				allergens: "Peanøtter, Gluten",
				price: 200,
			},
		],
	},
};
