type Model = {
	app: {
		currentPage: Page;
		pages: Page[];
	};
	viewState: {
		inputs: {
			currentItem?: {
				modifications: Modification[];
				notes?: string;
				pickupTime?: string;
			};
		};
		orderInfo?: {
			orderGuid: string;
			pickupTime: string;
			pickupCode: string;
			items: ProductItem[];
		};
		shoppingCart: ShoppingCart;
	};

	data: {
		menuData: [{ category: string; items: MenuItem[] }];
		cakeData: CakeItem[];
	};
};

type Page =
	| "home"
	| "meny"
	| "kaker"
	| "kakeTilleg"
	| "handlekurv"
	| "hentekode";

type Option = {
	id: number;
	name: string;
	options: string[];
	allergens?: string[];
};

type Modification = {
	id: number;
	name: string;
	price: number;
	allergens?: string[];
};

interface ProductItem {
	id: number;
	name: string;
	description: string;
	allergens?: string[];
	price: number;
	remainingStock?: number;
	options?: Option[];
}

interface MenuItem extends ProductItem {
	modifications: Modification[];
}

interface CakeItem extends ProductItem {}

type ShoppingCart = {};
