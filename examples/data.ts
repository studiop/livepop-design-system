// Sample content for the pattern screens. Same copy and photos as Figma › ❖ Patterns.
// Replace with your API data. Images are real photos exported from Figma (examples/assets).
import cover from './assets/cover.jpg';
import host from './assets/host.jpg';
import liveBg from './assets/live-bg.jpg';
import chat1 from './assets/chat-1.jpg';
import chat3 from './assets/chat-3.jpg';
import chat4 from './assets/chat-4.jpg';
import perfume from './assets/perfume.png';
import handcream from './assets/handcream.jpg';
import rhode from './assets/brand-rhode.jpg';
import offhour from './assets/brand-offhour.png';

export const IMG = { cover, host, liveBg, perfume, handcream };

export const HOST = { name: 'NayeonKIM6', avatar: host };

export type Show = { id: string; image: string; host: { name: string; avatar?: string }; title: string; meta?: string; live?: boolean };

export const FEATURED: Show = {
  id: 'f1', image: cover, host: HOST, title: 'byredo gypsy\ntime sale', meta: 'GYPSY WATER 오 드 퍼퓸 100ml\nByredo · 우디 아로마틱',
};
export const SHOWS: Show[] = [1, 2, 3].map((i) => ({ id: `s${i}`, image: cover, host: HOST, title: 'byredo gypsy time sale' }));

export type Product = { id: string; image: string; brand: string; name: string; amount: number; discount?: number; original?: number };
export const PRODUCTS: Product[] = [
  { id: 'p1', image: perfume, brand: 'BYREDO', name: '집시 워터 오 드 퍼퓸 100ml', amount: 159600, discount: 30, original: 228000 },
  { id: 'p2', image: perfume, brand: 'BYREDO', name: '블랑쉬 오 드 퍼퓸 50ml', amount: 148000, discount: 20, original: 185000 },
  { id: 'p3', image: handcream, brand: 'BYREDO', name: '핸드크림 로즈 오브 노 맨즈 랜드', amount: 49500, discount: 10, original: 55000 },
];

export const CHATS = [
  { id: 'c1', nickname: 'scent_note', message: '여름에도 부담 없이 쓰기 좋을까요?', avatar: chat1 },
  { id: 'c2', nickname: 'woody', message: '지금 보여주시는 거 몇 ml예요?' },
  { id: 'c3', nickname: 'summer_02', message: '블랑쉬 쓰는데 이 향도 궁금해요 👀', avatar: chat3 },
  { id: 'c4', nickname: 'yoon_daily', message: '설명 듣고 방금 주문했어요!', avatar: chat4 },
];

export const LIVE = { video: liveBg, host: HOST, viewers: 7931 };

export const RECENT = ['바이레도', '립 틴트', '여름 원피스'];
export const BRANDS = [
  { name: 'BYREDO', logo: perfume },
  { name: 'RHODE', logo: rhode },
  { name: 'TAMBURINS', logo: handcream },
  { name: 'OFF HOUR', logo: offhour },
];

export const ADDRESS = { name: '김나연 · 010-1234-5678', detail: '서울 성동구 왕십리로 83-21, 1204호' };
