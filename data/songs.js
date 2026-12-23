/*
  曠野回聲 wui4sing1: every song and album on the website.

  ADDING A NEW SONG
  1. Copy the first { ... } block in `songs` below and paste it at the very top
     of the list. Newest goes first: the home page's "latest release" button
     always opens the first song.
  2. Change the values. Only id, title, book, bookEn, ref, short, video and kind
     are needed on day one. Leave a line out if you don't have it yet.
  3. If the song joins the record player, add its id to `player` and give it a
     `line` and an `audio` clip (30 to 60 seconds, see media/tracks/README.txt).

  WHAT EACH LINE MEANS
    id       short name for links and file names; never change it once published
    title    song title
    line     one English line, shown in the record player
    book     Bible book in Chinese        bookEn   the same book in English
    ref      chapter, or chapter and verses
    short    short form of the passage
    kind     mv | lyrics | live
    video    the part of the YouTube link after "watch?v="
    still    16:9 picture in media/stills; without it YouTube's own is used
    colour   background colour taken from the song's artwork; keep it light
             enough for black text
    album    id of the album it belongs to
    spotify  the part of the Spotify song link after "/track/"
    apple    the number at the end of the Apple Music song link
    audio    highlight clip for the record player
    disc     square picture for the record label in the player
*/
window.WUI4SING1 = {
  artist: {
    youtube: 'https://www.youtube.com/@wui4sing1',
    spotify: 'https://open.spotify.com/artist/11Ty7d0lBmsk3HkiYvg7sV',
    apple:   'https://music.apple.com/gb/artist/6775379465'
  },

  // Songs in the record player, in playing order.
  player: ['dang-hau', 'fuk-sou', 'si-soeng', 'emmaus'],

  // Newest first.
  songs: [
    {
      id: 'fong-sau',
      title: '放手抓緊一次',
      book: '創世記', bookEn: 'Genesis', ref: '32', short: '創 32',
      kind: 'mv',
      video: 'YlfYLRLOfpM',
      still: 'media/stills/fong-sau.jpg',
      colour: '#FFF04A',
      album: 'adolescence',
      spotify: '61iGeiZmuBziL6YxeiCdAD',
      apple: '6809076408'
    },
    {
      id: 'lok-ji',
      title: '樂意被神陶造',
      book: '詩篇', bookEn: 'Psalm', ref: '139', short: '詩 139',
      kind: 'lyrics',
      video: 'yy6knfQ7KUM',
      colour: '#A9B6EE',
      album: 'adolescence',
      spotify: '3C17BxQRiD1pJ9YuHTLBQv',
      apple: '6809076411'
    },
    {
      id: 'long-zi',
      title: '兩個浪子的比喻',
      book: '路加福音', bookEn: 'Luke', ref: '15', short: '路 15',
      kind: 'mv',
      video: '_vsztMTppbc',
      still: 'media/stills/long-zi.jpg',
      colour: '#D9A9FA',
      album: 'adolescence',
      spotify: '2QNb70RfpyvdH9hPUdeLCN',
      apple: '6809076410'
    },
    {
      id: 'tyun-kai',
      title: '團契',
      book: '約翰一書', bookEn: '1 John', ref: '1', short: '約一 1',
      kind: 'mv',
      video: 'B4QuXCp9MXA',
      colour: '#F2BC45',
      album: 'adolescence',
      spotify: '59FkkQcZDUcrikV8WPfzsN',
      apple: '6809076409'
    },
    {
      id: 'can-mat',
      title: '親密關係',
      book: '羅馬書', bookEn: 'Romans', ref: '5', short: '羅 5',
      kind: 'live',
      video: 'w6qlZhH4OTo',
      still: 'media/stills/can-mat.jpg',
      colour: '#CFD3D2',
      album: 'adolescence',
      spotify: '5wTWXVdVZtBQ8rDtKEr1tq',
      apple: '6809076407'
    },
    {
      id: 'dit-dou',
      title: '跌倒',
      book: '詩篇', bookEn: 'Psalm', ref: '56', short: '詩 56',
      kind: 'mv',
      video: '_c0CkrYXiIc',
      still: 'media/stills/dit-dou.jpg',
      colour: '#F4A66C',
      album: 'adolescence',
      spotify: '4ifNHfzFYnHmOM2ElGHzsj',
      apple: '6809076406'
    },
    {
      id: 'bou-gwong',
      title: '曝光',
      book: '哥林多前書', bookEn: '1 Corinthians', ref: '2', short: '林前 2',
      kind: 'live',
      video: 'NOKQbpjJ2SI',
      still: 'media/stills/bou-gwong.jpg',
      colour: '#8FD0B8',
      album: 'adolescence',
      spotify: '1V1Z5G5kcNyOzt2RSzhFoU',
      apple: '6809076405'
    },
    {
      id: 'emmaus',
      title: '以馬忤斯',
      line: 'On the road to Emmaus.',
      book: '路加福音', bookEn: 'Luke', ref: '24:13–16', short: '路 24',
      kind: 'live',
      video: 'Wj-O20vY3GY',
      still: 'media/stills/emmaus.jpg',
      colour: '#E6D3BC',
      album: 'manger-to-tomb',
      spotify: '1qPHmY97tvjnQSUHOc6vWM',
      apple: '1889628379',
      audio: 'media/tracks/track-04-highlight.m4a',
      disc: 'media/tracks/track-04-cover-web.jpg'
    },
    {
      id: 'gwong-jyun',
      title: '光源',
      book: '創世記', bookEn: 'Genesis', ref: '1', short: '創 1',
      kind: 'mv',
      video: 'desTmeeLZAQ',
      colour: '#A9C3CB',
      album: 'faithful',
      spotify: '7sfLQmzL6BQjbb4lqd27rW',
      apple: '1876668973'
    },
    {
      id: 'fuk-sou',
      title: '復甦',
      line: 'Breath into dry bones.',
      book: '以西結書', bookEn: 'Ezekiel', ref: '37:7–10', short: '結 37',
      kind: 'mv',
      video: '9UQqpZN0M24',
      colour: '#ECECE6',
      album: 'faithful',
      spotify: '5kTG3UGIG3vyITTFN5YTzv',
      apple: '1876668975',
      audio: 'media/tracks/track-02-highlight.m4a',
      disc: 'media/tracks/track-02-cover-web.jpg'
    },
    {
      id: 'shepherd',
      title: '十二月的牧羊人',
      book: '路加福音', bookEn: 'Luke', ref: '2', short: '路 2',
      kind: 'live',
      video: 'XaLVCyAlKtI',
      still: 'media/stills/shepherd.jpg',
      colour: '#6FBAD6',
      album: 'manger-to-tomb',
      spotify: '5ZqvU7IHHQ91Z0TzrRALrq',
      apple: '1889628377'
    },
    {
      id: 'si-soeng',
      title: '詩想',
      line: 'Meditate on God\'s words.',
      book: '詩篇', bookEn: 'Psalm', ref: '119:54', short: '詩 119',
      kind: 'mv',
      video: '3DXzTrqY4xs',
      still: 'media/stills/si-soeng.jpg',
      colour: '#F3C433',
      album: 'faithful',
      spotify: '3vM5znXLeeMKRBUL0QZHUQ',
      apple: '1876668976',
      audio: 'media/tracks/track-03-highlight.m4a',
      disc: 'media/tracks/track-03-cover-web.jpg'
    },
    {
      id: 'dang-hau',
      title: '等後',
      line: 'Wait on the Lord.',
      book: '耶利米哀歌', bookEn: 'Lamentations', ref: '3:25–26', short: '哀 3',
      kind: 'lyrics',
      video: '0E8PlXmr3f4',
      colour: '#93A5EA',
      album: 'faithful',
      spotify: '75qUNBIgsqhEl1xa6zO7vk',
      apple: '1876668974',
      audio: 'media/tracks/track-01-highlight.m4a',
      disc: 'media/tracks/track-01-cover-web.jpg'
    }
  ],

  // Newest first. spotify is the part after "/album/"; apple is the last number.
  albums: [
    {
      id: 'spring-onion',
      title: '信仰青蔥期 (Instrumental)',
      released: '2026-09-29',
      cover: 'media/covers/spring-onion.jpg',
      spotify: '61S0KqH2T78d6CffV2HOh2',
      apple: '6810215668'
    },
    {
      id: 'adolescence',
      title: '信仰青春期',
      released: '2026-09-15',
      cover: 'media/covers/adolescence.jpg',
      spotify: '7GKhGsdPUnYm7aeVsSltRx',
      apple: '6809076404'
    },
    {
      id: 'manger-to-tomb',
      title: '從馬槽到空墓',
      released: '2026-04-05',
      cover: 'media/covers/manger-to-tomb.jpg',
      spotify: '3nXFriEz9hTGFgu4JNZQ57',
      apple: '1889628376'
    },
    {
      id: 'faithful',
      title: '從一而終',
      released: '2026-02-06',
      cover: 'media/covers/faithful.jpg',
      spotify: '7bxmI8uprqqGav1NPO7AIv',
      apple: '1876668972'
    }
  ]
};
