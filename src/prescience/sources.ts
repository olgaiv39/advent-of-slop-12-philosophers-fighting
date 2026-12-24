import type { Requirement } from '../reading.js';

export type Tr = readonly [en: string, pl: string, ru: string];
type Source = { title: Tr; url: string; note: Tr; access?: Requirement };

export const extensionSources = {
  'three-official': {
    title: ['Warner Bros. and Legendary · Dune: Part Three', 'Warner Bros. i Legendary · Diuna: Część trzecia', 'Warner Bros. и Legendary · «Дюна: Часть третья»'],
    url: 'https://www.dunemovie.com/ownitnow/',
    note: ['Official release, credits and public synopsis.', 'Oficjalne informacje o premierze, twórcach i fabule.', 'Официальные сведения о выпуске, создателях и сюжете.'],
  },
  'three-production': {
    title: ['Skydance · The filmmakers on Part Three', 'Skydance · Twórcy o części trzeciej', 'Skydance · Создатели о третьей части'],
    url: 'https://www.skydance.com/news/dune-part-three-delivers-an-epic-conclusion-to-denis-villeneuves-trilogy',
    note: ['Production interviews with Villeneuve, Zendaya, Pugh and the creative team.', 'Rozmowy z Villeneuve’em, Zendayą, Pugh i ekipą filmu.', 'Интервью с Вильнёвом, Зендеей, Пью и съёмочной группой.'],
    access: { film: 3 },
  },
  'three-director': {
    title: ['/Film · Villeneuve on the opening battle', '/Film · Villeneuve o początkowej bitwie', '/Film · Вильнёв о начальной битве'],
    url: 'https://www.slashfilm.com/2343513/dune-part-three-opening-battle-explained-director-denis-villeneuve/',
    note: ['The director explains why the film follows fighters before returning to the ruler.', 'Reżyser wyjaśnia, dlaczego film podąża za walczącymi, zanim wróci do władcy.', 'Режиссёр объясняет, почему фильм сначала следует за бойцами, а затем возвращается к правителю.'],
    access: { film: 3 },
  },
  'three-adaptation': {
    title: ['Los Angeles Times · Villeneuve on adaptation', 'Los Angeles Times · Villeneuve o adaptacji', 'Los Angeles Times · Вильнёв об адаптации'],
    url: 'https://www.latimes.com/entertainment-arts/awards/story/2026-12-17/dune-part-three-denis-villeneuve-envelope-podcast',
    note: ['Interview about Chani’s political independence and the filmmaker’s adaptation choices.', 'Rozmowa o politycznej samodzielności Chani i decyzjach adaptacyjnych.', 'Разговор о политической самостоятельности Чани и решениях при адаптации.'],
    access: { film: 3 },
  },
  'three-bfi': {
    title: ['Sight and Sound · Riders on the sandstorm', 'Sight and Sound · Recenzja części trzeciej', 'Sight and Sound · Рецензия на третью часть'],
    url: 'https://www.bfi.org.uk/sight-and-sound/reviews/dune-part-three-denis-villeneuve-brings-his-trilogy-spectacular-close',
    note: ['Independent theatrical review, including the attempt to lift a sandworm.', 'Niezależna recenzja kinowa opisująca między innymi próbę uniesienia czerwia.', 'Независимая рецензия на прокатную версию, в том числе на попытку поднять червя.'],
    access: { film: 3 },
  },
  'three-wbur': {
    title: ['WBUR · The politics of the sandworm plot', 'WBUR · Polityka wątku czerwia', 'WBUR · Политика в сюжете о черве'],
    url: 'https://www.wbur.org/news/2026/12/16/dune-part-three-film-review',
    note: ['Review of Chani’s objective and her alliance with Scytale’s group.', 'Recenzja omawiająca cel Chani i jej sojusz z grupą Scytale’a.', 'Рецензия о цели Чани и её союзе с группой Скиталя.'],
    access: { film: 3 },
  },
  'three-new-yorker': {
    title: ['The New Yorker · The Worm Turns', 'The New Yorker · Recenzja części trzeciej', 'The New Yorker · Рецензия на третью часть'],
    url: 'https://www.newyorker.com/magazine/2026/12/21/dune-part-three-movie-review',
    note: ['Justin Chang’s review distinguishes the film’s depiction of power from its handling of Paul’s responsibility.', 'Justin Chang rozróżnia sposób pokazania władzy i sposób rozliczenia Paula z odpowiedzialności.', 'Джастин Чанг разделяет изображение власти и то, как фильм рассматривает ответственность Пола.'],
    access: { film: 3 },
  },
  'film-book': {
    title: ['Space.com · Five adaptation changes', 'Space.com · Pięć zmian adaptacyjnych', 'Space.com · Пять изменений в экранизации'],
    url: 'https://www.space.com/entertainment/space-movies-shows/dune-part-three-vs-dune-messiah-the-5-biggest-changes-between-the-movie-and-the-book',
    note: ['Compares the opening war, worm subplot and character changes across the film and the novel.', 'Porównuje wojnę, wątek czerwia i zmiany w postaciach w filmie i powieści.', 'Сравнивает войну, сюжет о черве и изменения персонажей в фильме и романе.'],
    access: { film: 3, literature: true },
  },
  'three-time': {
    title: ['TIME · The ending of Dune: Part Three', 'TIME · Zakończenie Diuny: Części trzeciej', 'TIME · Финал «Дюны: Часть третья»'],
    url: 'https://time.com/article/2026/12/18/dune-part-three-ending-explained/',
    note: ['Detailed account of the heist and succession. Also discusses later literary events.', 'Szczegóły próby wywiezienia czerwia i sukcesji. Tekst omawia też późniejsze wydarzenia książkowe.', 'Подробности попытки вывезти червя и передачи власти. Статья также раскрывает события поздних книг.'],
    access: { film: 3, literature: true },
  },
  'two-margot': {
    title: ['Radio Times · Lady Margot Fenring in Part Two', 'Radio Times · Lady Margot Fenring w części drugiej', 'Radio Times · Леди Марго Фенринг во второй части'],
    url: 'https://www.radiotimes.com/movies/scifi/dune-part-2-lea-seydoux-lady-margot-fenring-explained/',
    note: ['Explains Feyd’s evaluation and the pregnancy. The external article also discusses expanded books.', 'Omawia ocenę Feyda i ciążę. Artykuł zawiera także informacje z rozszerzonego cyklu.', 'Описывает проверку Фейда и беременность. В статье также есть сведения из расширенного цикла.'],
    access: { film: 2, literature: true },
  },
  'two-fenring': {
    title: ['CinemaBlend · Part One and Part Two compared with Dune', 'CinemaBlend · Dwie pierwsze części a Diuna', 'CinemaBlend · Первые два фильма и роман «Дюна»'],
    url: 'https://www.cinemablend.com/movies/dune-standout-differences-between-denis-villeneuve-two-movies-frank-herbert-s-book',
    note: ['Independent account of Margot’s role and changes in the first two films.', 'Niezależne omówienie roli Margot i zmian w dwóch pierwszych filmach.', 'Независимый разбор роли Марго и изменений в первых двух фильмах.'],
    access: { film: 2, literature: true },
  },
  'one-jessica': {
    title: ['/Film · Jessica and Leto’s political standing', '/Film · Pozycja polityczna Jessiki i Leta', '/Film · Политическое положение Джессики и Лето'],
    url: 'https://www.slashfilm.com/1796052/why-duke-leto-lady-jessica-not-married-dune/',
    note: ['Identifies the film’s distinction between partnership and marriage. The article also compares the novels.', 'Omawia rozróżnienie między związkiem a małżeństwem w filmie. Tekst porównuje także powieści.', 'Разбирает различие между союзом и браком в фильме. Статья также обращается к романам.'],
    access: { film: 2, literature: true },
  },
  'children-primary': {
    title: ['Frank Herbert · Children of Dune (1976)', 'Frank Herbert · Dzieci Diuny (1976)', 'Фрэнк Герберт · «Дети Дюны» (1976)'],
    url: 'https://penguinrandomhouselibrary.com/book/?isbn=9780593098240',
    note: ['Publisher synopsis and excerpt about the children’s inheritance, regency and changing Arrakis.', 'Opis wydawcy i fragment o dziedzictwie dzieci, regencji i przemianach Arrakis.', 'Аннотация и фрагмент о наследии детей, регентстве и изменениях на Арракисе.'],
    access: { literature: true },
  },
  'come-and-see': {
    title: ['BFI · Come and See (1985)', 'BFI · Idź i patrz (1985)', 'BFI · «Иди и смотри» (1985)'],
    url: 'https://www.bfi.org.uk/film/7400501f-e65d-5e1c-9ba7-847a1a680978/come-and-see',
    note: ['Catalogue reference for the film named in the author’s personal note.', 'Nota katalogowa filmu wymienionego w osobistej nocie autorskiej.', 'Каталожная справка о фильме, названном в личной авторской заметке.'],
  },
  'dune-ecology': {
    title: ['Frank Herbert · Dune, Appendix I', 'Frank Herbert · Diuna, dodatek I', 'Фрэнк Герберт · «Дюна», приложение I'],
    url: 'https://www.penguinrandomhouse.com/books/352036/dune-by-frank-herbert/',
    note: ['Primary reference for sandtrout, water and the pre-spice mass. The publisher page identifies the edition.', 'Źródło o pstrągach piaskowych, wodzie i masie przedprzyprawowej. Link prowadzi do strony wydania.', 'Первоисточник о песчаной форели, воде и предспайсовой массе. Ссылка ведёт на страницу издания.'],
  },
  'dune-programme': {
    title: ['Frank Herbert · Dune, Appendix III and Book I', 'Frank Herbert · Diuna, dodatek III i księga I', 'Фрэнк Герберт · «Дюна», приложение III и книга I'],
    url: 'https://www.penguinrandomhouse.com/books/352036/dune-by-frank-herbert/',
    note: ['The breeding programme, Mohiam’s orders and Jessica’s political standing. See also the novel’s terminology.', 'Program hodowlany, polecenia Mohiam i pozycja polityczna Jessiki. Zob. też słownik powieści.', 'Программа отбора, распоряжения Мохиам и политическое положение Джессики. См. также словарь романа.'],
    access: { literature: true },
  },
  'messiah-primary': {
    title: ['Frank Herbert · Dune Messiah (1969)', 'Frank Herbert · Mesjasz Diuny (1969)', 'Фрэнк Герберт · «Мессия Дюны» (1969)'],
    url: 'https://www.penguinrandomhouseretail.com/book/?isbn=9780593548448',
    note: ['The opening conspiracy, council scene and final succession in the published novel.', 'Spisek otwierający powieść, scena rady i finałowa sukcesja.', 'Заговор в начале романа, заседание совета и передача власти в финале.'],
    access: { literature: true },
  },
  'responsibility': {
    title: ['Stanford Encyclopedia · Moral Responsibility', 'Stanford Encyclopedia · Odpowiedzialność moralna', 'Стэнфордская энциклопедия · Моральная ответственность'],
    url: 'https://plato.stanford.edu/entries/moral-responsibility/',
    note: ['Epistemic conditions, control and moral accountability.', 'Wiedza, kontrola i rozliczalność moralna.', 'Знание, контроль и моральная подотчётность.'],
  },
  'republicanism': {
    title: ['Stanford Encyclopedia · Republicanism', 'Stanford Encyclopedia · Republikanizm', 'Стэнфордская энциклопедия · Республиканизм'],
    url: 'https://plato.stanford.edu/entries/republicanism/',
    note: ['Freedom as non-domination and the role of contestable power.', 'Wolność jako brak dominacji i znaczenie władzy podlegającej kontroli.', 'Свобода как недоминирование и возможность оспаривать власть.'],
  },
  'kant': {
    title: ['Stanford Encyclopedia · Kant’s Moral Philosophy', 'Stanford Encyclopedia · Etyka Kanta', 'Стэнфордская энциклопедия · Этика Канта'],
    url: 'https://plato.stanford.edu/entries/kant-moral/',
    note: ['Autonomy and the requirement to treat persons as ends.', 'Autonomia i wymóg traktowania osób jako celów samych w sobie.', 'Автономия и требование относиться к человеку как к цели.'],
  },
  'eugenics': {
    title: ['Stanford Encyclopedia · Eugenics', 'Stanford Encyclopedia · Eugenika', 'Стэнфордская энциклопедия · Евгеника'],
    url: 'https://plato.stanford.edu/entries/eugenics/',
    note: ['Historical coercion and ethical questions about choice, disability and inequality.', 'Historyczny przymus oraz pytania o wybór, niepełnosprawność i nierówności.', 'История принуждения и вопросы выбора, инвалидности и неравенства.'],
  },
} as const satisfies Record<string, Source>;
export type ExtensionSourceId = keyof typeof extensionSources;
