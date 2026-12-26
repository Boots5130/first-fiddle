/* Built-in songs. All of these tunes are old enough to belong to everyone (public domain). */
(function (root) {
  const S = [];
  const add = (id, title, level, color, art, bpm, head, abc, w) => S.push({ id, title, level, color, art, bpm, abc: `${head}\n${abc}\nw: ${w || ''}` });
  const A4 = 'M:4/4\nL:1/4\nK:A', D4 = 'M:4/4\nL:1/4\nK:D', G4 = 'M:4/4\nL:1/4\nK:G', D3 = 'M:3/4\nL:1/4\nK:D', G3 = 'M:3/4\nL:1/4\nK:G';

  add('buns', 'Hot Cross Buns', 1, 'A', 'bun', 110, A4, 'c2 B2 | A4 | c2 B2 | A4 | A A A A | B B B B | c2 B2 | A4 |',
    'Hot cross buns Hot cross buns One a pen ny two a pen ny Hot cross buns');
  add('mary', 'Mary Had a Little Lamb', 1, 'D', 'lamb', 120, A4, 'c B A B | c c c2 | B B B2 | c e e2 | c B A B | c c c c | B B c B | A4 |',
    'Ma ry had a lit tle lamb lit tle lamb lit tle lamb Ma ry had a lit tle lamb its fleece was white as snow');
  add('rain', 'Rain, Rain, Go Away', 1, 'G', 'rain', 120, A4, 'e2 c2 | e e c2 | e e c f | e e c2 |',
    'Rain rain go a way come a gain a noth er day');
  add('twinkle', 'Twinkle Twinkle', 1, 'G', 'star', 120, A4, 'A A e e | f f e2 | d d c c | B B A2 | e e d d | c c B2 | e e d d | c c B2 | A A e e | f f e2 | d d c c | B B A2 |',
    'Twin kle twin kle lit tle star How I won der what you are Up a bove the world so high Like a dia mond in the sky Twin kle twin kle lit tle star How I won der what you are');
  add('sleeping', 'Are You Sleeping?', 1, 'D', 'moon', 120, D4, 'D E F D | D E F D | F G A2 | F G A2 | A/B/A/G/ F D | A/B/A/G/ F D | D A, D2 | D A, D2 |',
    'Are you sleep ing are you sleep ing Broth er John Broth er John Morn ing bells are ring ing Morn ing bells are ring ing Ding dang dong Ding dang dong');
  add('bridge', 'London Bridge', 1, 'A', 'bridge', 120, D4, 'A>B A G | F G A2 | E F G2 | F G A2 | A>B A G | F G A2 | E2 A2 | F D3 |',
    'Lon don bridge is fall ing down fall ing down fall ing down Lon don bridge is fall ing down my fair la dy');
  add('row', 'Row, Row, Row Your Boat', 1, 'D', 'boat', 110, 'M:6/8\nL:1/8\nK:D', 'D3 D3 | D2 E F3 | F2 E F2 G | A6 | ddd AAA | FFF DDD | A2 G F2 E | D6 |',
    'Row row row your boat gent ly down the stream mer ri ly mer ri ly mer ri ly mer ri ly life is but a dream');
  add('ode', 'Ode to Joy', 1, 'E', 'sun', 120, D4, 'F F G A | A G F E | D D E F | F>E E2 | F F G A | A G F E | D D E F | E>D D2 | E E F D | E F/G/ F D | E F/G/ F E | D E A,2 | F F G A | A G F E | D D E F | E>D D2 |');

  add('jingle', 'Jingle Bells', 2, 'E', 'bell', 140, D4, 'F F F2 | F F F2 | F A D>E | F4 | G G G>G | G F F F/F/ | F E E F | E2 A2 | F F F2 | F F F2 | F A D>E | F4 | G G G>G | G F F F/F/ | A A G E | D4 |',
    'Jin gle bells jin gle bells jin gle all the way Oh what fun it is to ride in a one horse o pen sleigh hey Jin gle bells jin gle bells jin gle all the way Oh what fun it is to ride in a one horse o pen sleigh');
  add('macdonald', 'Old MacDonald', 2, 'A', 'barn', 130, D4, 'd d d A | B B A2 | f f e e | d3 A | d d d A | B B A2 | f f e e | d3 A/A/ | d d d A/A/ | d d d2 | d/d/ d d/d/ d | d/d/ d/d/ d d | d d d A | B B A2 | f f e e | d4 |',
    'Old Mac Don ald had a farm E I E I O And on that farm he had a cow E I E I O With a moo moo here and a moo moo there here a moo there a moo ev ery where a moo moo Old Mac Don ald had a farm E I E I O');
  add('oldman', 'This Old Man', 2, 'G', 'drum', 120, D4, 'A F A2 | A F A2 | B A G F | E F G F/G/ | A D D/D/ D | D/E/F/G/ A2 | A E E G | F E D2 |',
    'This old man he played one he played knick knack on my thumb with a knick knack pad dy whack give the dog a bone this old man came roll ing home');
  add('birthday', 'Happy Birthday', 2, 'E', 'cake', 110, D3, 'A/A/ | B A d | c2 A/A/ | B A e | d2 A/A/ | a f d | c B g/g/ | f d e | d3 |',
    'Hap py birth day to you Hap py birth day to you Hap py birth day dear friend _ Hap py birth day to you');
  add('lou', 'Skip to My Lou', 2, 'D', 'shoe', 130, G4, 'B2 G2 | B B/B/ d2 | A2 F2 | A A/A/ c2 | B2 G2 | B B/B/ d2 | A B/c/ B A | G2 G2 |',
    'Skip skip skip to my Lou Skip skip skip to my Lou Skip skip skip to my Lou Skip to my Lou my dar ling');
  add('saints', 'When the Saints Go Marching In', 2, 'A', 'horn', 150, D4, 'z D F G | A4 | z D F G | A4 | z D F G | A2 F2 | D2 F2 | E4 | z F F E | D3 D | F2 A A | A G3 | z2 F G | A2 F2 | D2 E2 | D4 |',
    'Oh when the saints go march ing in Oh when the saints go march ing in Oh Lord I want to be in that num ber when the saints go march ing in');
  add('wish', 'We Wish You a Merry Christmas', 2, 'G', 'tree', 130, G3, 'D | G G/A/G/F/ | E E E | A A/B/A/G/ | F D D | B B/c/B/A/ | G E D/D/ | E A F | G2 |',
    'We wish you a mer ry Christ mas we wish you a mer ry Christ mas we wish you a mer ry Christ mas and a hap py new year');
  add('cabbage', 'Boil Em Cabbage Down', 2, 'D', 'cabbage', 140, A4, 'c c c c | d2 d2 | c c c c | B2 B2 | c/c/ c c c | d d d d | c c B B | A4 |',
    'Boil em cab bage down down turn the hoe cakes round round the on ly song that I can sing is boil em cab bage down');

  add('susanna', 'Oh! Susanna', 3, 'E', 'banjo', 150, D4, 'D/E/ | F A A>B | A F D>E | F F E D | E3 D/E/ | F A A>B | A F D>E | F F E E | D4 | G2 G2 | B B2 B | A A F D | E3 D/E/ | F A A>B | A F D>E | F F E E | D3 |',
    "I _ come from Al a bam a with my ban jo on my knee I'm _ goin' to Loui si an a my true love _ for to see Oh Su san na oh don't you cry for me I've _ come from Al a bam a with my ban jo on my knee");
  add('yankee', 'Yankee Doodle', 3, 'A', 'hat', 150, G4, 'G G A B | G B A D | G G A B | G2 F2 | G G A B | c B A G | F D E F | G2 G2 | E>F E D | E F G2 | D>E D C | B,2 D2 | E>F E D | E F G E | D G F A | G2 G2 |',
    'Yan kee Doo dle went to town a rid ing on a po ny stuck a feath er in his cap and called it mac a ro ni Yan kee Doo dle keep it up Yan kee Doo dle dan dy mind the mus ic and the step and with the girls be han dy');
  add('grace', 'Amazing Grace', 3, 'D', 'dove', 90, G3, 'D | G2 B/G/ | B2 A | G2 E | D2 D | G2 B/G/ | B2 A | d3- | d2 B | d2 B/G/ | B2 A | G2 E | D2 D | G2 B/G/ | B2 A | G3 |',
    'A maz ing _ grace how sweet the sound that saved a _ wretch like me I once was _ lost but now am found was blind but _ now I see');
  add('silent', 'Silent Night', 3, 'G', 'night', 95, D3, 'A>B A | F3 | A>B A | F3 | e2 e | c3 | d2 d | A3 | B2 B | d>c B | A>B A | F3 | B2 B | d>c B | A>B A | F3 | e2 e | g>e c | d3 | f3 | d>A F | A>G E | D3 |',
    'Si _ lent night ho _ ly night all is calm all is bright round yon vir _ gin moth er and child ho ly in fant so ten der and mild sleep in heav en ly peace _ sleep _ in heav en ly peace');
  add('joy', 'Joy to the World', 3, 'E', 'globe', 125, D4, 'd2 c>B | A3 G | F2 E2 | D3 A | B3 B | c3 c | d3 d | d c B A | A>G F d | d c B A | A>G F F | F F F F/G/ | A3 G/F/ | E E E E/F/ | G3 F/E/ | D d2 B | A>G F G | F2 E2 | D4 |',
    "Joy to the world the Lord is come Let earth re ceive her King Let ev _ 'ry _ heart _ _ pre pare _ Him _ room _ _ and heav'n and na ture _ sing and _ heav'n and na ture _ sing and _ heav'n _ and heav'n _ _ and na ture sing");
  add('auld', 'Auld Lang Syne', 3, 'A', 'clock', 105, D4, 'A, | D>D D F | E>D E F | D>D F A | B3 B | A>F F D | E>D E F | D>B, B, A, | D3 B | A>F F D | E>D E B | A>F F A | B3 d | A>F F D | E>D E F | D>B, B, A, | D3 |',
    'Should auld ac quaint ance be for got and nev er brought to mind Should auld ac quaint ance be for got and days of auld lang syne For auld _ lang _ syne my dear for auld _ lang _ syne we\'ll take a cup of kind ness yet for auld _ lang _ syne');

  add('camptown', 'Camptown Races', 5, 'E', 'horse', 150, D4, 'A A F A | B A F2 | F E3 | F E3 | A A F A | B A F2 | E2 F E | D4 |',
    'Camp town la dies sing this song doo dah doo dah Camp town race track five miles long oh doo dah day');
  add('clementine', 'Oh My Darling, Clementine', 5, 'A', 'hill', 115, G3, 'G/G/ | G D B/B/ | B G G/B/ | d d c/B/ | A2 A/B/ | c c B/A/ | B G G/B/ | A D F/A/ | G2 G/G/ | G D B/B/ | B G G/B/ | d d c/B/ | A2 A/B/ | c c B/A/ | B G G/B/ | A D F/A/ | G2 |',
    'In a cav ern in a can yon ex ca vat ing for a mine dwelt a min er for ty nin er and his daugh ter Clem en tine Oh my dar ling oh my dar ling oh my dar ling Clem en tine you are lost and gone for ev er dread ful sor ry Clem en tine');
  add('redriver', 'Red River Valley', 5, 'D', 'river', 130, G4, 'D G | B2 B A | G2 A G | E2 G2- | G2 D G | B2 G B | d2 c B | A4- | A2 d c | B2 B A | G2 A B | d2 c2- | c2 E E | D2 F G | A2 B A | G2 |',
    'From this val ley they say you are go ing we will miss your bright eyes and sweet smile for they say you are tak ing the sun shine that has bright ened our path way a while');
  add('range', 'Home on the Range', 5, 'G', 'cactus', 115, G3, 'D | D G A | B2 G/F/ | E c c | c2 c/c/ | d2 G/G/ | G F G | A3- | A2 D | D G A | B2 G/F/ | E c c | c2 c/c/ | B A G | F G A | G3- | G3 | d3 | c2 B/A/ | B3- | B2 D/D/ | G2 G/G/ | G F G | A3- | A2 D | D G A | B2 G/F/ | E c c | c2 c/c/ | B A G | F G A | G2 |',
    'Oh give me a home where the buf fa lo roam where the deer and the an te lope play where sel dom is heard a dis cour ag ing word and the skies are not cloud y all day Home home on the range where the deer and the an te lope play where sel dom is heard a dis cour ag ing word and the skies are not cloud y all day');
  add('auralee', 'Aura Lee', 5, 'A', 'heart', 100, G4, 'D G F G | A E A2 | G F E F | G4 | D G F G | A E A2 | G F E F | G4 | B B B2 | B B B2 | B A G A | B4 | B B c B | A E A2 | G F B>A | G4 |',
    'As the black bird in the spring neath the wil low tree sat and piped I heard him sing sing ing Au ra Lee Au ra Lee Au ra Lee maid with gold en hair sun shine came a long with thee swal lows in the air');
  add('bonnie', 'My Bonnie', 5, 'D', 'boat', 140, G3, 'D | B A G | A G E | D B,2- | B,2 D | B A G | G F G | A3- | A2 D | B A G | A G E | D B,2- | B,2 D | E A G | F E F | G3- | G3 |',
    'My Bon nie lies o ver the o cean my Bon nie lies o ver the sea my Bon nie lies o ver the o cean oh bring back my Bon nie to me');
  add('risingsun', 'House of the Rising Sun', 5, 'E', 'sun', 130, 'M:3/4\nL:1/4\nK:Em', 'E | E2 F | G2 B | A2 E | E3- | E2 e | e2 e | d2 B | B3- | B2 e | e2 e | B2 A | G2 E | E3- | E2 E | E2 E | D2 E | E3- | E2 |');

  const J = 'M:6/8\nL:1/8\nK:', R = 'M:4/4\nL:1/8\nK:';
  add('scarborough', 'Scarborough Fair', 4, 'G', 'flower', 110, 'M:3/4\nL:1/4\nK:Ddor', 'D2 D | A2 A | E>F E | D3 | z A c | d2 c | A B G | A3 | z z d | d2 d | c2 A | A G F | E C2 | D2 A | G2 F | E D C | D3 |',
    'Are you go ing to Scar bor ough Fair pars ley sage rose ma ry and thyme re mem ber me to one who lives there she once was a true love of mine');
  add('greensleeves', 'Greensleeves', 4, 'D', 'dress', 130, J + 'Am', 'A | c2 d e>f e | d2 B G>A B | c2 A A>^G A | B2 ^G E2 A | c2 d e>f e | d2 B G>A B | c>B A ^G>^F ^G | A3 A3 | g3 g>f e | d2 B G>A B | c2 A A>^G A | B2 ^G E3 | g3 g>f e | d2 B G>A B | c>B A ^G>^F ^G | A3 A2 |');
  add('swallowtail', 'Swallowtail Jig', 4, 'A', 'bird', 165, J + 'Edor', '|: GEE BEE | GEE BAG | FDD ADD | dcd AGF | GEE BEE | GEE B2 c | dcd AGF | GEE E3 :||: Bcd e2 f | e2 f edB | Bcd e2 f | edB d3 | Bcd e2 f | e2 f edB | dcd AGF | GEE E3 :|');
  add('washerwoman', 'Irish Washerwoman', 4, 'E', 'bubbles', 165, J + 'G', '|: BGG DGG | BGB dcB | cAA EAA | cAc edc | BGG DGG | BGB dcB | cBc Adc | BGG G3 :||: gdg gdg | gdg bag | fdf fdf | fdf agf | egg dgg | cgg Bgg | cBc Adc | BGG G3 :|');
  add('kesh', 'The Kesh Jig', 4, 'G', 'fiddle', 165, J + 'G', '|: G3 GAB | A3 ABd | edd gdd | edB dBA | G3 GAB | A3 ABd | edd gdB | AGF G3 :||: B2 B dBd | ege dBG | B2 B dBG | ABA AGA | B2 B dBd | ege dBd | gfg aga | bgg g3 :|');
  add('joyreel', "Soldier's Joy", 4, 'D', 'medal', 160, R + 'D', '|: AFDF AFDF | A2 d2 d2 cB | AFDF AFDF | G2 E2 E2 FG | AFDF AFDF | A2 d2 d2 ef | gfed cABc | d2 d2 d4 :||: f2 fg fedf | e2 ef edce | f2 fg fedf | edcB A2 de | f2 fg fedf | e2 ef edce | gfed cABc | d2 d2 d4 :|');
  add('drowsy', 'Drowsy Maggie', 4, 'A', 'zzz', 165, R + 'Edor', '|: E2 BE dEBE | E2 BE AFDF | E2 BE dEBE | BABc dAFD :||: d2 fd c2 ec | defg afge | d2 fd c2 ec | BABc dAFD :|');

  // Names to try in the big tune library
  const TRY = ['Old Joe Clark', 'Cripple Creek', 'Cotton-Eyed Joe', 'Turkey in the Straw', 'Angeline the Baker', 'Arkansas Traveler'];
  root.Songs = { list: S, TRY };
})(typeof globalThis !== 'undefined' ? globalThis : window);
