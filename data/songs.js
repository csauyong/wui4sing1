/*
  曠野回聲 wui4sing1: every song and album on the website.

  ADDING A NEW SONG
  1. Copy the first { ... } block in `songs` below and paste it at the very top
     of the list. Newest goes first: the first five songs fill the logo at the
     top of the home page, and the very first one is the "latest song" button.
  2. Change the values. Only id, title, book, ref, colour and video are needed
     on day one. Leave a line out if you don't have it yet.
  Everything else (the song count, the Bible order, the buttons) updates itself.

  WHAT EACH LINE MEANS
    id       short name for links and file names; never change it once published
    title    song title
    book     Bible book in Chinese, full name     bookEn   the same in English
    ref      chapter, or chapter and verses
    short    short form of the passage
    kind     mv | lyrics | live
    released the day it came out on YouTube, as year-month-day
    credits  who made it, in the order shown; add or remove roles freely
    video    the part of the YouTube link after "watch?v="
    still    16:9 picture in media/stills; without it YouTube's own is used
    focus    how far down the picture the lettering sits, 0 to 100 (50 if left out)
    colour   background colour taken from the song's artwork; keep it light
             enough for black text
    album    id of the album it belongs to
    spotify  the part of the Spotify song link after "/track/"
    apple    the number at the end of the Apple Music song link

  ALBUMS are at the bottom of this file and work the same way. `kind` is what the
  website calls it, such as 'EP'; leave it out and it says 專輯. `idea` is the short text about
  the concept, best under 80 characters. `colour` is the
  background behind the cover; pick one the cover stands out against.
*/
window.WUI4SING1 = {
  artist: {
    youtube: 'https://www.youtube.com/@wui4sing1',
    spotify: 'https://open.spotify.com/artist/11Ty7d0lBmsk3HkiYvg7sV',
    apple:   'https://music.apple.com/gb/artist/6775379465'
  },

  // Newest first.
  songs: [
    {
      id: 'fong-sau',
      title: '放手抓緊一次',
      book: '創世記', bookEn: 'Genesis', ref: '32', short: '創 32',
      kind: 'mv',
      released: '2026-09-03',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生、Moto Leung', 編: 'Moto Leung', 唱: 'Moto Leung', 導演: 'HinSoot', 題字: 'Sam Po、Valerie Tse' },
      video: 'YlfYLRLOfpM',
      still: 'media/stills/fong-sau.jpg',
      focus: 34,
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
      released: '2026-08-23',
      credits: { 曲: 'Moto Leung', 詞: 'Moto Leung', 編: 'Moto Leung', 唱: 'Moto Leung', 影像: 'Yulanda Chow' },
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
      released: '2026-08-06',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'Sheren Hong', 導演: 'Yulanda Chow', 題字: 'Yulanda Chow' },
      video: '_vsztMTppbc',
      still: 'media/stills/long-zi.jpg',
      focus: 48,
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
      released: '2026-07-23',
      credits: { 曲: 'Moto Leung、歐陽俊生', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'Moto Leung', 插畫: 'Rachael Chan' },
      video: 'B4QuXCp9MXA',
      focus: 26,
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
      released: '2026-07-09',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'wui4sing1 Band', 唱: 'Sheren Hong', 題字: 'Sam Po' },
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
      released: '2026-06-26',
      credits: { 曲: 'Moto Leung、歐陽俊生', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'YIN YEUNG', 動畫: 'Jason Tung' },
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
      released: '2026-06-11',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'wui4sing1 Band', 唱: 'Moto Leung', 題字: 'Sam Po' },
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
      book: '路加福音', bookEn: 'Luke', ref: '24:13–16', short: '路 24',
      kind: 'live',
      released: '2026-02-18',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'wui4sing1 Band', 唱: 'Moto Leung', 題字: 'Sam Po' },
      video: 'Wj-O20vY3GY',
      still: 'media/stills/emmaus.jpg',
      focus: 16,
      colour: '#E6D3BC',
      album: 'manger-to-tomb',
      spotify: '1qPHmY97tvjnQSUHOc6vWM',
      apple: '1889628379'
    },
    {
      id: 'gwong-jyun',
      title: '光源',
      book: '創世記', bookEn: 'Genesis', ref: '1', short: '創 1',
      kind: 'mv',
      released: '2026-02-16',
      credits: { 曲: '歐陽俊生、Moto Leung', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'Moto Leung', 影像: 'Yulanda Chow', 題字: '心' },
      video: 'desTmeeLZAQ',
      colour: '#A9C3CB',
      album: 'faithful',
      spotify: '7sfLQmzL6BQjbb4lqd27rW',
      apple: '1876668973'
    },
    {
      id: 'fuk-sou',
      title: '復甦',
      book: '以西結書', bookEn: 'Ezekiel', ref: '37:7–10', short: '結 37',
      kind: 'mv',
      released: '2026-01-01',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'Moto Leung', 動畫: 'Valerie Tse' },
      video: '9UQqpZN0M24',
      colour: '#ECECE6',
      album: 'faithful',
      spotify: '5kTG3UGIG3vyITTFN5YTzv',
      apple: '1876668975'
    },
    {
      id: 'shepherd',
      title: '十二月的牧羊人',
      book: '路加福音', bookEn: 'Luke', ref: '2', short: '路 2',
      kind: 'live',
      released: '2025-12-14',
      credits: { 曲: 'Moto Leung、歐陽俊生', 詞: '歐陽俊生', 編: 'wui4sing1 Band', 唱: 'Sheren Hong', 題字: 'Sam Po' },
      video: 'XaLVCyAlKtI',
      still: 'media/stills/shepherd.jpg',
      focus: 28,
      colour: '#6FBAD6',
      album: 'manger-to-tomb',
      spotify: '5ZqvU7IHHQ91Z0TzrRALrq',
      apple: '1889628377'
    },
    {
      id: 'si-soeng',
      title: '詩想',
      book: '詩篇', bookEn: 'Psalm', ref: '119:54', short: '詩 119',
      kind: 'mv',
      released: '2025-11-19',
      credits: { 曲: 'Moto Leung', 詞: '歐陽俊生', 編: 'Moto Leung、Elijah Choi', 唱: 'Elijah Choi', 導演: 'Yulanda Chow', 題字: 'Yulanda Chow' },
      video: '3DXzTrqY4xs',
      still: 'media/stills/si-soeng.jpg',
      colour: '#F3C433',
      album: 'faithful',
      spotify: '3vM5znXLeeMKRBUL0QZHUQ',
      apple: '1876668976'
    },
    {
      id: 'dang-hau',
      title: '等後',
      book: '耶利米哀歌', bookEn: 'Lamentations', ref: '3:25–26', short: '哀 3',
      kind: 'lyrics',
      released: '2025-08-19',
      credits: { 曲: '歐陽俊生、Moto Leung', 詞: '歐陽俊生', 編: 'Moto Leung', 唱: 'Moto Leung', 影像: 'Sam Po' },
      video: '0E8PlXmr3f4',
      colour: '#93A5EA',
      album: 'faithful',
      spotify: '75qUNBIgsqhEl1xa6zO7vk',
      apple: '1876668974'
    }
  ],

  // In the order shown. spotify is the part after "/album/"; apple is the last number.
  albums: [
    {
      id: 'adolescence',
      title: '信仰青春期',
      released: '2026-09-15',
      idea: '如果信仰也有青春期，那會是一段怎樣的日子？青春期的我們或許就像這顆平平無奇的薯仔，看似充滿瑕疵，但我們是祂親手所造的，在祂眼中是美好的。',
      cover: 'media/covers/adolescence.jpg',
      alt: '藍底上一個貼着星星和愛心貼紙的薯仔',
      colour: '#FFD452',
      spotify: '7GKhGsdPUnYm7aeVsSltRx',
      apple: '6809076404'
    },
    {
      id: 'spring-onion',
      title: '信仰青蔥期 (Instrumental)',
      kind: '純音樂 EP',
      released: '2026-09-29',
      idea: '《信仰青春期》的純音樂版本，收錄專輯裏的五首詩歌。',
      cover: 'media/covers/spring-onion.jpg',
      alt: '藍底上一束貼着星星貼紙的青蔥',
      colour: '#BFE36B',
      spotify: '61S0KqH2T78d6CffV2HOh2',
      apple: '6810215668'
    },
    {
      id: 'manger-to-tomb',
      title: '從馬槽到空墓',
      kind: 'EP',
      released: '2026-04-05',
      idea: '救恩不是一個瞬間，是一段旅程。牧羊人聽見的那個喜訊，與以馬忤斯路上擘餅的那一刻，其實是連貫的一個故事。',
      cover: 'media/covers/manger-to-tomb.jpg',
      alt: '粉彩色的屋形與圓形構圖',
      colour: '#FBCFC0',
      spotify: '3nXFriEz9hTGFgu4JNZQ57',
      apple: '1889628376'
    },
    {
      id: 'faithful',
      title: '從一而終',
      released: '2026-02-06',
      idea: '如果信仰是一本書，那麼專輯裏的四首詩歌，就像是它的目錄，各自描述了一個篇章：從創造開始，經歷等候和救贖，直至在神同在裏的永生。',
      cover: 'media/covers/faithful.jpg',
      alt: '灰色布面書封，中間開了一個方窗',
      colour: '#B4C4F0',
      spotify: '7bxmI8uprqqGav1NPO7AIv',
      apple: '1876668972'
    }
  ]
};
