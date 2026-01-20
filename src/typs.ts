export type Color = {
	primary: string;
	secondary: string;
};

export type Message = {
	id: number;
	text: string;
	date: string;
	image?: string;
	imageName?: string;
	createdAt?: Date;
};
