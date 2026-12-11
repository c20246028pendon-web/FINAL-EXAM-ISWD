export interface Landmark {
	number: string;
	name: string;
	place: string;
	description: string;
	image: string;
	alt: string;
	photoCredit: string;
	photoSource: string;
}

export const landmarks: Landmark[] = [
	{
		number: '01',
		name: 'Cagsawa Ruins',
		place: 'Daraga, Albay',
		description: 'A church tower standing in the shadow of Mayon—a poignant window into the region’s past.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Cagsawa_ruins.jpg/960px-Cagsawa_ruins.jpg',
		alt: 'The bell tower of Cagsawa Ruins with Mayon in the background',
		photoCredit: 'Alienscream · CC BY-SA 3.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Cagsawa_ruins.jpg',
	},
	{
		number: '02',
		name: 'Daraga Church',
		place: 'Daraga, Albay',
		description: 'Baroque stonework, centuries of stories, and one of the most beautiful views of the volcano.',
		image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/The_Daraga_Church_in_Albay_Province.jpg/330px-The_Daraga_Church_in_Albay_Province.jpg',
		alt: 'The historic Daraga Church in Albay',
		photoCredit: 'Chito64 · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:The_Daraga_Church_in_Albay_Province.jpg',
	},
	{
		number: '03',
		name: 'Sumlang Lake',
		place: 'Camalig, Albay',
		description: 'Take the water slowly: bamboo rafts, reflections, and the mountain watching over it all.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mayon_at_Sumlang_Lake.jpg/960px-Mayon_at_Sumlang_Lake.jpg',
		alt: 'Mayon Volcano viewed from Sumlang Lake',
		photoCredit: 'MarvinBikolano · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Mayon_at_Sumlang_Lake.jpg',
	},
	{
		number: '04',
		name: 'Hoyop-Hoyopan Cave',
		place: 'Camalig, Albay',
		description: 'Cool limestone chambers shaped by time, with a little local legend around every turn.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Mayon_Volcano_View_at_Hoyop-Hoyopan_Cave.jpg/960px-Mayon_Volcano_View_at_Hoyop-Hoyopan_Cave.jpg',
		alt: 'Mayon Volcano viewed from Hoyop-Hoyopan Cave',
		photoCredit: 'Christopher Punzalan · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Mayon_Volcano_View_at_Hoyop-Hoyopan_Cave.jpg',
	},
	{
		number: '05',
		name: 'Mayon Volcano',
		place: 'Albay',
		description: 'The region’s iconic near-perfect cone, best admired from a safe, locally approved viewpoint.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg/960px-Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg',
		alt: 'Mayon Volcano rising above the landscape in Albay',
		photoCredit: 'Patrick Roque · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Mount_Mayon_Cagsawa_field_view_close-up_(Busay,_Daraga,_Albay;_04-21-2023).jpg',
	},
	{
		number: '06',
		name: 'Legazpi Boulevard',
		place: 'Legazpi City, Albay',
		description: 'A waterfront road with sunrise views toward Mayon and the Gulf of Albay.',
		image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Legazpi_Boulevard_sunrise_with_Mount_Mayon_view_%28Legazpi%2C_Albay%3B_04-25-2023%29.jpg/960px-Legazpi_Boulevard_sunrise_with_Mount_Mayon_view_%28Legazpi%2C_Albay%3B_04-25-2023%29.jpg',
		alt: 'Sunrise over Legazpi Boulevard with Mount Mayon in view',
		photoCredit: 'Patrick Roque · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Legazpi_Boulevard_sunrise_with_Mount_Mayon_view_(Legazpi,_Albay;_04-25-2023).jpg',
	},
	{
		number: '07',
		name: 'Quitinday Green Hills',
		place: 'Camalig, Albay',
		description: 'Rolling green hills and open views across the countryside near Mayon.',
		image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Quitinday_Green_Hills_south_view_%28Camalig%2C_Albay%3B_04-22-2023%29.jpg/960px-Quitinday_Green_Hills_south_view_%28Camalig%2C_Albay%3B_04-22-2023%29.jpg',
		alt: 'Green hills and Mount Masaraga viewed from Quitinday in Camalig',
		photoCredit: 'Patrick Roque · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Quitinday_Green_Hills_south_view_(Camalig,_Albay;_04-22-2023).jpg',
	},
];
