export const lessons = [
  {
    id: 'hotel', date: '2026-12-16', tag: 'Hotel', title: 'Problem w pokoju hotelowym', symbol: '宿',
    intro: 'Zgłoś usterkę w recepcji i zapytaj o zmianę pokoju.',
    tasks: [
      {title: 'Rozmowa z recepcją', instruction: 'Uzupełnij trzy luki. Użyj każdego zwrotu raz.', bank: ['かえて', 'つきません', 'きて'], items: [
        {prompt: 'Ty: すみません。へやの エアコンが ＿＿＿。', jp: true, answers: ['つきません'], note: 'つきません to uprzejme przeczenie od つきます: klimatyzacja się nie włącza.'},
        {prompt: 'Recepcja: へやは なんばんですか。\nTy: よんひゃくごばんです。へやに ＿＿＿ ください。', jp: true, answers: ['きて'], note: 'きて to forma て od きます (przychodzić).'},
        {prompt: 'Ty: へやを ＿＿＿ も いいですか。', jp: true, answers: ['かえて'], note: 'Forma て + も いいですか służy do pytania o pozwolenie.'}
      ]},
      {title: 'Jeszcze dwa zdania do recepcji', instruction: 'Przetłumacz na japoński. Możesz użyć słów z podpowiedzi.', bank: ['シャワー', 'つかえません', 'フロント', 'でんわします'], bankLabel: 'Podpowiedzi', items: [
        {prompt: 'Prysznic nie działa.', answers: ['シャワーが つかえません。', 'シャワー は つかえません', 'シャワーがでません', 'シャワーのみずがでません', 'シャワーがこわれています'], note: 'つかえません oznacza „nie da się używać”. To prosty sposób na zgłoszenie problemu.', open: true},
        {prompt: 'Proszę zadzwonić do recepcji.', answers: ['フロントに でんわして ください。', 'フロント へ でんわしてください', 'フロントにおでんわしてください'], note: 'でんわします zmienia się w でんわして przed ください. に wskazuje, do kogo dzwonimy.', open: true}
      ]},
      {title: 'Katakana i kanji', instruction: 'Dwa słowa zapisz katakaną, a dwa odczyty — hiraganą.', items: [
        {prompt: '„Klimatyzacja” → katakana', answers: ['エアコン'], note: 'エアコン to zwykłe, krótkie określenie klimatyzacji.'},
        {prompt: '„Prysznic” → katakana', answers: ['シャワー'], note: 'Małe ャ tworzy z シ sylabę シャ. Kreska ー wydłuża końcową samogłoskę.'},
        {prompt: '上（na górze）→ hiragana', jp: true, answers: ['うえ'], note: 'W znaczeniu „na górze” odczyt to うえ.'},
        {prompt: '下（na dole）→ hiragana', jp: true, answers: ['した'], note: 'W znaczeniu „na dole” odczyt to した.'}
      ]}
    ]
  },
  {
    id: 'droga', date: '2026-12-12', tag: 'Orientacja', title: 'Pytanie o drogę', symbol: '道',
    intro: 'Zapytaj, ile zajmuje dojście na stację, i zrozum wskazówki.',
    tasks: [
      {title: 'Jak dojść na stację?', instruction: 'Uzupełnij luki zgodnie z tłumaczeniem.', bank: ['まっすぐ', 'あるいて', 'みぎ'], items: [
        {prompt: 'すみません。えきまで ＿＿＿ どのくらい かかりますか。', detail: 'Przepraszam, ile zajmuje dojście pieszo na stację?', jp: true, answers: ['あるいて'], note: 'あるいて w tym zdaniu oznacza „pieszo”.'},
        {prompt: '＿＿＿ いって ください。', detail: 'Proszę iść prosto.', jp: true, answers: ['まっすぐ'], note: 'まっすぐ oznacza „prosto”. Nie dodajemy po nim を.'},
        {prompt: 'つぎの かどを ＿＿＿ に まがって ください。', detail: 'Proszę skręcić w prawo na następnym rogu.', jp: true, answers: ['みぎ'], note: 'みぎに wskazuje kierunek skrętu: w prawo.'}
      ]},
      {title: 'Przejście przez ulicę', instruction: 'Od podanego czasownika utwórz formę potrzebną w każdym zdaniu.', items: [
        {prompt: 'この みちを ＿＿＿ ください。', detail: 'Proszę przejść przez tę ulicę. Użyj わたります w formie て.', jp: true, answers: ['わたって'], note: 'W わたる końcówka る zmienia się w って w formie て.'},
        {prompt: 'ここで みちを ＿＿＿ で ください。', detail: 'Proszę nie przechodzić tutaj przez ulicę. Użyj わたります w formie ない.', jp: true, answers: ['わたらない'], note: 'Forma わたらない + で ください to prośba, żeby nie przechodzić.'}
      ]},
      {title: 'Katakana i kanji', instruction: 'Dwa słowa zapisz katakaną, a dwa odczyty — hiraganą.', items: [
        {prompt: '„Autobus” → katakana', answers: ['バス'], note: 'Dwie kreski przy ハ zmieniają je w バ.'},
        {prompt: '„Taksówka” → katakana', answers: ['タクシー'], note: 'Na końcu タクシー kreska ー wydłuża samogłoskę.'},
        {prompt: '右（prawo）→ hiragana', jp: true, answers: ['みぎ'], note: 'Na oznaczeniach kierunku 右 czytamy みぎ.'},
        {prompt: '左（lewo）→ hiragana', jp: true, answers: ['ひだり'], note: 'Na oznaczeniach kierunku 左 czytamy ひだり.'}
      ]}
    ]
  },
  {
    id: 'konbini', date: '2026-12-11', tag: 'Zakupy', title: 'Zakupy w konbini', symbol: '店',
    intro: 'Odmów torby, zapłać kartą i poproś o paragon.',
    tasks: [
      {title: 'Co odpowiesz przy kasie?', instruction: 'Wstaw odpowiednie słowo lub zwrot w każdą lukę.', bank: ['レシート', 'カード', 'いりません'], items: [
        {prompt: 'Kasjer: ふくろは いりますか。\nTy: いいえ、＿＿＿。', jp: true, answers: ['いりません', 'だいじょうぶです', 'けっこうです'], note: 'いりません znaczy „nie potrzebuję”. だいじょうぶです też pasuje jako uprzejma odmowa.'},
        {prompt: 'Kasjer: おしはらいは？\nTy: ＿＿＿ で おねがいします。', detail: 'Chcesz zapłacić kartą.', jp: true, answers: ['カード', 'クレジットカード'], note: 'で wskazuje sposób płatności, np. カードで (kartą).'},
        {prompt: 'Ty: ＿＿＿ も おねがいします。', detail: 'Prosisz również o paragon.', jp: true, answers: ['レシート'], note: 'も oznacza tutaj „też, również”.'}
      ]},
      {title: 'Czasowniki przy płaceniu', instruction: 'Wstaw formę czasownika, której wymaga sytuacja.', items: [
        {prompt: 'カードで ＿＿＿ も いいですか。', detail: 'Czy mogę zapłacić kartą? Użyj はらいます w formie て.', jp: true, answers: ['はらって'], note: 'W formie て końcówka う z はらう zmienia się w って.'},
        {prompt: 'きょうは カードを ＿＿＿。', detail: 'Dziś nie używam karty. Użyj つかいます w zwykłej formie ない.', jp: true, answers: ['つかわない'], note: 'W formie ない czasowniki zakończone na う zmieniają je w わ przed ない.'}
      ]},
      {title: 'Katakana i kanji', instruction: 'Dwa słowa zapisz katakaną, a dwa odczyty — hiraganą.', items: [
        {prompt: '„Karta” → katakana', answers: ['カード'], note: 'Kreska ー wydłuża samogłoskę po カ.'},
        {prompt: '„Paragon” → katakana', answers: ['レシート'], note: 'W レシート długa samogłoska jest po シ.'},
        {prompt: '水（woda）→ hiragana', jp: true, answers: ['みず'], note: 'Jako samodzielny rzeczownik 水 czytamy みず.'},
        {prompt: '百円（sto jenów）→ hiragana', jp: true, answers: ['ひゃくえん'], note: '百 to ひゃく, a 円 jako jednostka waluty to えん.'}
      ]}
    ]
  }
];
