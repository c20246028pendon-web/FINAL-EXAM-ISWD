export interface Festival {
	number: string;
	name: string;
	place: string;
	season: string;
	description: string;
	image: string;
	alt: string;
	photoCredit: string;
	photoSource?: string;
}

export const festivals: Festival[] = [
	{
		number: '01',
		name: 'Ibalong Festival',
		place: 'Legazpi City, Albay',
		season: 'AUGUST',
		description: 'An energetic celebration of the Bicol epic, brought to life in the streets of Legazpi.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/PP24-2_Participates_in_Ibalong_Festival_in_Legazpi_%288588600%29.jpg/960px-PP24-2_Participates_in_Ibalong_Festival_in_Legazpi_%288588600%29.jpg',
		alt: 'Parade participants wave to spectators at the Ibalong Festival in Legazpi',
		photoCredit: 'Ryan D. McLearnon / U.S. Navy · Public domain',
		photoSource: 'https://commons.wikimedia.org/wiki/File:PP24-2_Participates_in_Ibalong_Festival_in_Legazpi_(8588600).jpg',
	},
	{
		number: '02',
		name: 'Magayon Festival',
		place: 'Across Albay',
		season: 'MAY',
		description: 'A province-wide celebration of Albay’s beauty, stories, and local culture.',
		image: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Magayon_Festival.jpg',
		alt: 'Dancers and performers celebrating at the Magayon Festival in Albay',
		photoCredit: 'Dexbaldon · CC BY-SA 4.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Magayon_Festival.jpg',
	},
	{
		number: '03',
		name: 'Tabak Festival',
		place: 'Ligao City, Albay',
		season: 'CHECK LOCAL DATES',
		description: 'Ligao’s city celebration honors local identity and the community’s traditions.',
		image: '/images/tabak-festival.png',
		alt: 'Dancers in colorful costumes perform at the Tabak Festival in Ligao City',
		photoCredit: 'Image provided by site owner',
	},
	{
		number: '04',
		name: 'Sarung Banggi Festival',
		place: 'Santo Domingo, Albay',
		season: 'MAY',
		description: 'A celebration of the beloved Bicolano song and its composer, Potenciano V. Gregorio Sr.',
		image: '/images/sarung-banggi-festival.png',
		alt: 'Performers in colorful costumes dance at the Sarung Banggi Festival in Albay',
		photoCredit: 'Image provided by site owner',
	},
];
