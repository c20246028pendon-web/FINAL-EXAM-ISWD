export interface Festival {
	number: string;
	name: string;
	place: string;
	season: string;
	description: string;
	image: string;
	alt: string;
	photoCredit: string;
	photoSource: string;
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
		image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Munisipyo_kan_Ligao.JPG/960px-Munisipyo_kan_Ligao.JPG',
		alt: 'The old municipal hall in Ligao City, home of the Tabak Festival',
		photoCredit: 'Ringer · CC BY-SA 3.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Munisipyo_kan_Ligao.JPG',
	},
	{
		number: '04',
		name: 'Sarung Banggi Festival',
		place: 'Santo Domingo, Albay',
		season: 'MAY',
		description: 'A celebration of the beloved Bicolano song and its composer, Potenciano V. Gregorio Sr.',
		image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Sto._Domingo%2C_Albay_church_%28S._Ciencia%29_-_Flickr.jpg/960px-Sto._Domingo%2C_Albay_church_%28S._Ciencia%29_-_Flickr.jpg',
		alt: 'The parish church in Santo Domingo, Albay, the hometown of Sarung Banggi composer Potenciano Gregorio',
		photoCredit: 'Shubert Ciencia · CC BY 2.0',
		photoSource: 'https://commons.wikimedia.org/wiki/File:Sto._Domingo,_Albay_church_(S._Ciencia)_-_Flickr.jpg',
	},
];
