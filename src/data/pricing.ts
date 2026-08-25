export interface PricingPlan {
	id: 'drop-in' | 'monthly' | 'team';
	name: string;
	price: string;
	unit: string;
	description: string;
	features: string[];
	featured: boolean;
	bestFor: string;
	useStyle: string;
	availability: string;
	meetingRoom: string;
	notes: string[];
}

export const pricingPlans: PricingPlan[] = [
	{
		id: 'drop-in',
		name: 'DROP-IN',
		price: '¥1,500',
		unit: '／日',
		description: '必要な日だけ、気軽にNOVA BASEを利用したい方へ。',
		features: ['営業時間内の利用', '共用設備の利用', 'フリードリンク'],
		featured: false,
		bestFor: '月に数回、必要な日だけ利用したい方',
		useStyle: '1日単位',
		availability: '利用日の営業時間内',
		meetingRoom: '通常料金で予約',
		notes: ['利用前に受付での登録が必要です', '混雑状況により利用人数を調整する場合があります'],
	},
	{
		id: 'monthly',
		name: 'MONTHLY',
		price: '¥22,000',
		unit: '／月',
		description: '日常の仕事場として、集中できる拠点を持ちたい方へ。',
		features: ['月内いつでも利用', '会議室の優待', '住所利用オプション'],
		featured: true,
		bestFor: '週2日以上、継続して使える仕事場がほしい方',
		useStyle: '月額・個人利用',
		availability: '月内いつでも利用可能',
		meetingRoom: '会員向け優待あり',
		notes: ['住所利用には別途申し込みが必要です', '利用開始日は申し込み時に選べます'],
	},
	{
		id: 'team',
		name: 'TEAM',
		price: '¥55,000〜',
		unit: '／月',
		description: '少人数チームで、柔軟なワークスペースを共有したい方へ。',
		features: ['3名から利用可能', '会議室利用枠', '法人向けサポート'],
		featured: false,
		bestFor: '3名以上の小規模チームで利用したい法人・グループ',
		useStyle: '月額・3名から',
		availability: '登録メンバーが営業時間内に利用',
		meetingRoom: '月ごとの利用枠あり',
		notes: ['表示価格は3名利用時の目安です', '人数やオプションに応じて個別にご案内します'],
	},
];
