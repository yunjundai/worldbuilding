/**
 * 世界各國代表建築 - 遊戲資料 (地圖尋寶版)
 * World Landmark Buildings - Game Data (Map Hunt Edition)
 */

const BUILDINGS = [
  // ===== 亞洲 Asia =====
  {
    id: 'great-wall',
    nameZh: '萬里長城',
    nameEn: 'Great Wall of China',
    countryZh: '中國',
    countryEn: 'China',
    mapX: 75,
    mapY: 35,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/The_Great_Wall_of_China_at_Jinshanling-edit.jpg/330px-The_Great_Wall_of_China_at_Jinshanling-edit.jpg',
    huntClueZh: '這是一座能從太空中看到的巨大城牆，橫跨超過兩萬公里。',
    huntClueEn: 'A massive wall spanning over 20,000 kilometers, visible from space.'
  },
  {
    id: 'tokyo-tower',
    nameZh: '東京鐵塔',
    nameEn: 'Tokyo Tower',
    countryZh: '日本',
    countryEn: 'Japan',
    mapX: 85,
    mapY: 35,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tokyo_Tower_2023.jpg/330px-Tokyo_Tower_2023.jpg',
    huntClueZh: '一座紅白相間的通訊塔，靈感來自巴黎，位於動漫與壽司之國。',
    huntClueEn: 'A red and white communications tower inspired by Paris, located in the land of anime and sushi.'
  },
  {
    id: 'taj-mahal',
    nameZh: '泰姬瑪哈陵',
    nameEn: 'Taj Mahal',
    countryZh: '印度',
    countryEn: 'India',
    mapX: 70,
    mapY: 45,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/330px-Taj_Mahal_%28Edited%29.jpeg',
    huntClueZh: '這座白色大理石陵墓，是一位皇帝為了紀念愛妻而建的。',
    huntClueEn: 'A white marble mausoleum built by an emperor in memory of his beloved wife.'
  },

  // ===== 歐洲 Europe =====
  {
    id: 'eiffel-tower',
    nameZh: '艾菲爾鐵塔',
    nameEn: 'Eiffel Tower',
    countryZh: '法國',
    countryEn: 'France',
    mapX: 48,
    mapY: 30,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/330px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg',
    huntClueZh: '世界上最知名的鐵塔，位於浪漫之都，最初只是一座臨時建築。',
    huntClueEn: 'The most famous iron tower in the world, located in the "City of Love", originally built temporarily.'
  },
  {
    id: 'leaning-tower',
    nameZh: '比薩斜塔',
    nameEn: 'Leaning Tower of Pisa',
    countryZh: '義大利',
    countryEn: 'Italy',
    mapX: 52,
    mapY: 32,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/330px-Italy_-_Pisa_-_Leaning_Tower.jpg',
    huntClueZh: '這座白色的圓柱形塔，因為地基不穩，在建造過程中就開始傾斜。',
    huntClueEn: 'This white cylindrical tower started tilting during construction due to an unstable foundation.'
  },
  {
    id: 'big-ben',
    nameZh: '大笨鐘',
    nameEn: 'Big Ben',
    countryZh: '英國',
    countryEn: 'United Kingdom',
    mapX: 46,
    mapY: 26,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Elizabeth_Tower%2C_June_2022.jpg/330px-Elizabeth_Tower%2C_June_2022.jpg',
    huntClueZh: '位於泰晤士河畔的國會大廈旁，這座巨大的時鐘每隔一小時就會響起。',
    huntClueEn: 'Standing beside the Houses of Parliament along the Thames, its massive clock chimes every hour.'
  },

  // ===== 美洲 Americas =====
  {
    id: 'statue-of-liberty',
    nameZh: '自由女神像',
    nameEn: 'Statue of Liberty',
    countryZh: '美國',
    countryEn: 'United States',
    mapX: 25,
    mapY: 35,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/330px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg',
    huntClueZh: '這座高舉火炬的雕像是法國送的禮物，矗立在島上歡迎各國移民。',
    huntClueEn: 'Holding a torch high, this statue was a gift from France, welcoming immigrants on an island.'
  },
  {
    id: 'christ-redeemer',
    nameZh: '基督像',
    nameEn: 'Christ the Redeemer',
    countryZh: '巴西',
    countryEn: 'Brazil',
    mapX: 33,
    mapY: 65,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/330px-Christ_the_Redeemer_-_Cristo_Redentor.jpg',
    huntClueZh: '這座巨大的雕像雙手張開，矗立在山頂，俯瞰著以嘉年華聞名的城市。',
    huntClueEn: 'This giant statue stands with arms wide open on a mountaintop, overlooking a city famous for carnival.'
  },
  {
    id: 'machu-picchu',
    nameZh: '馬丘比丘',
    nameEn: 'Machu Picchu',
    countryZh: '秘魯',
    countryEn: 'Peru',
    mapX: 26,
    mapY: 60,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/330px-Machu_Picchu%2C_2023_%28012%29.jpg',
    huntClueZh: '這座被雲霧繚繞的「失落的天空之城」，是印加帝國留下來的遺跡。',
    huntClueEn: 'This cloud-covered "Lost City in the Sky" is an ancient ruin of the Inca Empire.'
  },

  // ===== 非洲 & 大洋洲 Africa & Oceania =====
  {
    id: 'pyramids',
    nameZh: '吉薩金字塔',
    nameEn: 'Pyramids of Giza',
    countryZh: '埃及',
    countryEn: 'Egypt',
    mapX: 55,
    mapY: 42,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/330px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg',
    huntClueZh: '這些位於沙漠中的巨大三角形石頭建築，是超過四千五百年歷史的法老王陵墓。',
    huntClueEn: 'These massive triangular stone tombs in the desert are over 4,500 years old.'
  },
  {
    id: 'sydney-opera',
    nameZh: '雪梨歌劇院',
    nameEn: 'Sydney Opera House',
    countryZh: '澳洲',
    countryEn: 'Australia',
    mapX: 88,
    mapY: 75,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Sydney_Australia._%2821339175489%29.jpg/330px-Sydney_Australia._%2821339175489%29.jpg',
    huntClueZh: '這座表演藝術中心的屋頂形狀像一片片巨大的帆，位於一個美麗的海港旁邊。',
    huntClueEn: 'This performing arts center has a roof shaped like giant sails, located beside a beautiful harbor.'
  },
  {
    id: 'table-mountain',
    nameZh: '桌山',
    nameEn: 'Table Mountain',
    countryZh: '南非',
    countryEn: 'South Africa',
    mapX: 54,
    mapY: 75,
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Table_Mountain_DanieVDM.jpg/330px-Table_Mountain_DanieVDM.jpg',
    huntClueZh: '這座山的山頂非常平坦，經常被稱為「桌布」的雲霧覆蓋，位於非洲最南端。',
    huntClueEn: 'This mountain has a very flat top often covered by a "tablecloth" of clouds, near the southern tip of Africa.'
  }
];

/**
 * 取得建築物件 by ID
 */
function getBuildingById(id) {
  return BUILDINGS.find(b => b.id === id);
}

/**
 * 隨機取得干擾選項（排除正確答案）
 */
function getDistractors(correctBuilding, count = 3) {
  const others = BUILDINGS.filter(b => b.id !== correctBuilding.id);
  const shuffled = others.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
