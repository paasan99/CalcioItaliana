-- ============================================================
-- SEED DATA — Italiensk innhold for fotballcamp
-- Kjør ETTER schema.sql
-- ============================================================

insert into public.categories (slug, name_no, name_it, icon, sort_order) values
  ('basics', 'Grunnleggende', 'Basi', '👋', 1),
  ('numbers', 'Tall', 'Numeri', '🔢', 2),
  ('football_gear', 'Utstyr', 'Attrezzatura', '🎽', 3),
  ('training', 'Trening', 'Allenamento', '🏃', 4),
  ('match', 'Kamp', 'Partita', '⚽', 5),
  ('body_parts', 'Kroppsdeler', 'Parti del corpo', '🦵', 6),
  ('coach_commands', 'Trenerkommandoer', 'Comandi del mister', '📣', 7),
  ('food', 'Mat og drikke', 'Cibo e bevande', '🍝', 8),
  ('locker_room', 'Garderobe', 'Spogliatoio', '🚪', 9),
  ('feelings', 'Følelser og smerte', 'Sentimenti e dolore', '😅', 10),
  ('directions', 'Retninger', 'Direzioni', '🧭', 11),
  ('time', 'Tid og klokke', 'Tempo e orologio', '⏰', 12);

-- ---------- BASICS ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(1, 'Ciao', 'Hei / Hade', 'TSCHAU', 1, 'Brukes både ved møte og avskjed'),
(1, 'Buongiorno', 'God morgen / God dag', 'bwon-DJOR-no', 1, 'Frem til ca kl 17'),
(1, 'Buonasera', 'God kveld', 'bwo-na-SEH-ra', 1, NULL),
(1, 'Come ti chiami?', 'Hva heter du?', 'KO-me ti KJA-mi', 1, NULL),
(1, 'Mi chiamo...', 'Jeg heter...', 'mi KJA-mo', 1, NULL),
(1, 'Piacere', 'Hyggelig å møte deg', 'pja-TSCHE-re', 1, NULL),
(1, 'Grazie', 'Takk', 'GRAT-sje', 1, NULL),
(1, 'Grazie mille', 'Tusen takk', 'GRAT-sje MIL-le', 1, NULL),
(1, 'Per favore', 'Vær så snill', 'per fa-VO-re', 1, NULL),
(1, 'Prego', 'Vær så god / Ingen problem', 'PREH-go', 1, 'Svar på takk, eller når du holder opp en dør'),
(1, 'Scusa', 'Beklager / Unnskyld (du-form)', 'SKU-za', 1, NULL),
(1, 'Sì', 'Ja', 'SI', 1, NULL),
(1, 'No', 'Nei', 'NO', 1, NULL),
(1, 'Come stai?', 'Hvordan har du det?', 'KO-me STAI', 1, NULL),
(1, 'Sto bene, grazie', 'Jeg har det bra, takk', 'sto BE-ne GRAT-sje', 1, NULL),
(1, 'Non capisco', 'Jeg forstår ikke', 'non ka-PI-sko', 1, NULL),
(1, 'Puoi ripetere?', 'Kan du si det igjen?', 'PWOI ri-pe-TE-re', 2, NULL),
(1, 'Parli inglese?', 'Snakker du engelsk?', 'PAR-li in-GLE-ze', 1, NULL),
(1, 'Dov''è il bagno?', 'Hvor er toalettet?', 'do-VE il BA-njo', 1, 'Viktig å vite!'),
(1, 'Aiuto!', 'Hjelp!', 'a-YU-to', 1, NULL);

-- ---------- NUMBERS ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(2, 'uno', 'én', 'U-no', 1, NULL),
(2, 'due', 'to', 'DU-e', 1, NULL),
(2, 'tre', 'tre', 'TRE', 1, NULL),
(2, 'quattro', 'fire', 'KWAT-tro', 1, NULL),
(2, 'cinque', 'fem', 'TSJIN-kwe', 1, NULL),
(2, 'sei', 'seks', 'SEI', 1, NULL),
(2, 'sette', 'sju', 'SET-te', 1, NULL),
(2, 'otto', 'åtte', 'OT-to', 1, NULL),
(2, 'nove', 'ni', 'NO-ve', 1, NULL),
(2, 'dieci', 'ti', 'DJE-tsji', 1, NULL),
(2, 'undici', 'elleve', 'UN-di-tsji', 2, 'Antall spillere på laget!'),
(2, 'venti', 'tjue', 'VEN-ti', 2, NULL),
(2, 'trenta', 'tretti', 'TREN-ta', 2, NULL),
(2, 'novanta', 'nitti', 'no-VAN-ta', 2, 'Kampen varer i novanta minuti'),
(2, 'primo', 'først / 1.', 'PRI-mo', 2, NULL),
(2, 'secondo', 'andre / 2.', 'se-KON-do', 2, 'Betyr også "sekund"');

-- ---------- FOOTBALL GEAR ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(3, 'la maglia', 'trøyen', 'la MA-lja', 1, NULL),
(3, 'i pantaloncini', 'shortsen', 'i pan-ta-lon-TSJI-ni', 2, NULL),
(3, 'i calzettoni', 'leggene/strømpene', 'i kal-tset-TO-ni', 2, NULL),
(3, 'gli scarpini', 'fotballskoene', 'lji skar-PI-ni', 2, 'Spesifikt fotballsko, ikke vanlig "scarpe"'),
(3, 'i parastinchi', 'leggskinnene', 'i pa-ra-STIN-ki', 2, NULL),
(3, 'il pallone', 'fotballen', 'il pal-LO-ne', 1, NULL),
(3, 'la porta', 'målet', 'la POR-ta', 1, NULL),
(3, 'la rete', 'nettet / mål (scoring)', 'la RE-te', 1, 'Fare gol = score, men "rete" brukes også om selve målet'),
(3, 'il campo', 'banen', 'il KAM-po', 1, NULL),
(3, 'la borraccia', 'drikkeflasken', 'la bor-RAT-tscha', 2, NULL),
(3, 'i guanti', 'hanskene', 'i GWAN-ti', 2, 'Keeperhansker'),
(3, 'il fischietto', 'fløyten', 'il fis-KJET-to', 2, 'Den dommeren bruker');

-- ---------- TRAINING ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(4, 'l''allenamento', 'treningen', 'lal-le-na-MEN-to', 1, NULL),
(4, 'riscaldamento', 'oppvarming', 'ris-kal-da-MEN-to', 2, NULL),
(4, 'lo scatto', 'sprinten / spurten', 'lo SKAT-to', 2, NULL),
(4, 'il passaggio', 'pasningen', 'il pas-SAD-jo', 1, NULL),
(4, 'il tiro', 'skuddet', 'il TI-ro', 1, NULL),
(4, 'il dribbling', 'driblingen', 'il DRIB-bling', 1, 'Lånord, uttales nesten som engelsk'),
(4, 'il controllo palla', 'ballkontroll', 'il kon-TROL-lo PAL-la', 2, NULL),
(4, 'lo stretching', 'utstrekking', 'lo STRET-sjing', 1, 'Lånord fra engelsk'),
(4, 'la resistenza', 'utholdenhet/kondis', 'la re-zis-TEN-tsa', 2, NULL),
(4, 'esercizio', 'øvelse', 'e-zer-TSJI-tsjo', 2, NULL),
(4, 'di nuovo', 'igjen / på nytt', 'di NWO-vo', 1, 'Trener sier ofte "ancora una volta, di nuovo!"'),
(4, 'piano piano', 'rolig, ta det med ro', 'PJA-no PJA-no', 1, NULL),
(4, 'forza!', 'kom igjen! / heia!', 'FOR-tsa', 1, 'Brukes hele tiden i italiensk fotball'),
(4, 'dai!', 'kom igjen!', 'DAI', 1, 'Kort og kraftig oppmuntring'),
(4, 'bravo / brava', 'bra gjort (mann/kvinne)', 'BRA-vo / BRA-va', 1, NULL);

-- ---------- MATCH ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(5, 'la partita', 'kampen', 'la par-TI-ta', 1, NULL),
(5, 'il gol / il goal', 'målet (scoring)', 'il GOL', 1, NULL),
(5, 'il calcio d''angolo', 'corner', 'il KAL-tsjo DAN-go-lo', 2, NULL),
(5, 'il calcio di rigore', 'straffe', 'il KAL-tsjo di ri-GO-re', 2, NULL),
(5, 'il fallo', 'frispark / forseelse', 'il FAL-lo', 1, NULL),
(5, 'il fuorigioco', 'offside', 'il fwo-ri-DJO-ko', 2, NULL),
(5, 'l''arbitro', 'dommeren', 'LAR-bi-tro', 1, NULL),
(5, 'il cartellino giallo', 'gult kort', 'il kar-tel-LI-no DJAL-lo', 2, NULL),
(5, 'il cartellino rosso', 'rødt kort', 'il kar-tel-LI-no ROS-so', 2, NULL),
(5, 'il primo tempo', 'første omgang', 'il PRI-mo TEM-po', 2, NULL),
(5, 'il secondo tempo', 'andre omgang', 'il se-KON-do TEM-po', 2, NULL),
(5, 'il pareggio', 'uavgjort', 'il pa-RED-jo', 2, NULL),
(5, 'la vittoria', 'seieren', 'la vit-TO-rja', 1, NULL),
(5, 'la sconfitta', 'tapet (nederlaget)', 'la skon-FIT-ta', 2, NULL),
(5, 'il portiere', 'keeperen', 'il por-TJE-re', 1, NULL),
(5, 'il difensore', 'forsvarsspilleren', 'il di-fen-SO-re', 2, NULL),
(5, 'il centrocampista', 'midtbanespilleren', 'il tsjen-tro-kam-PIS-ta', 3, NULL),
(5, 'l''attaccante', 'spissen/angriperen', 'lat-tak-KAN-te', 2, NULL),
(5, 'il capitano', 'kapteinen', 'il ka-pi-TA-no', 1, NULL),
(5, 'la panchina', 'reservebenken', 'la pan-KI-na', 2, NULL),
(5, 'il cambio', 'innbyttingen', 'il KAM-bjo', 2, NULL),
(5, 'il tifoso', 'supporteren', 'il ti-FO-zo', 2, NULL);

-- ---------- BODY PARTS ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty) values
(6, 'la testa', 'hodet', 'la TES-ta', 1),
(6, 'il piede', 'foten', 'il PJE-de', 1),
(6, 'la gamba', 'beinet', 'la GAM-ba', 1),
(6, 'il ginocchio', 'kneet', 'il dji-NOK-kjo', 2),
(6, 'la caviglia', 'ankelen', 'la ka-VI-lja', 2),
(6, 'la mano', 'hånden', 'la MA-no', 1),
(6, 'il braccio', 'armen', 'il BRAT-tscho', 2),
(6, 'la spalla', 'skulderen', 'la SPAL-la', 2),
(6, 'la schiena', 'ryggen', 'la SKJE-na', 2),
(6, 'il muscolo', 'muskelen', 'il MUS-ko-lo', 2),
(6, 'il petto', 'brystet', 'il PET-to', 2);

-- ---------- COACH COMMANDS ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(7, 'Vai!', 'Gå! / Løp!', 'VAI', 1, NULL),
(7, 'Corri!', 'Løp!', 'KOR-ri', 1, NULL),
(7, 'Passa!', 'Pass (ballen)!', 'PAS-sa', 1, NULL),
(7, 'Tira!', 'Skyt!', 'TI-ra', 1, NULL),
(7, 'Marca!', 'Marker (motspilleren)!', 'MAR-ka', 2, NULL),
(7, 'Difendi!', 'Forsvar!', 'di-FEN-di', 2, NULL),
(7, 'Attenzione!', 'Pass opp!', 'at-ten-TSJO-ne', 1, NULL),
(7, 'Veloce!', 'Fort! / Raskt!', 've-LO-tsje', 1, NULL),
(7, 'Calma', 'Ro deg ned / Vær rolig', 'KAL-ma', 1, NULL),
(7, 'Bene così', 'Bra sånn / Akkurat sånn', 'BE-ne ko-ZI', 1, NULL),
(7, 'Ancora una volta', 'En gang til', 'an-KO-ra U-na VOL-ta', 2, NULL),
(7, 'Cambio!', 'Bytte!', 'KAM-bjo', 1, 'Roper trener ved innbytting'),
(7, 'Riposo', 'Pause / Hvile', 'ri-PO-zo', 1, NULL),
(7, 'Tutti in cerchio', 'Alle i en sirkel', 'TUT-ti in TSJER-kjo', 2, NULL),
(7, 'Formate due squadre', 'Del dere i to lag', 'for-MA-te DU-e SKWA-dre', 3, NULL),
(7, 'Bevete acqua', 'Drikk vann', 'be-VE-te AK-kwa', 2, NULL);

-- ---------- FOOD AND DRINK ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(8, 'l''acqua', 'vannet', 'LAK-kwa', 1, NULL),
(8, 'la pasta', 'pastaen', 'la PAS-ta', 1, NULL),
(8, 'il pane', 'brødet', 'il PA-ne', 1, NULL),
(8, 'la colazione', 'frokosten', 'la ko-la-TSJO-ne', 2, NULL),
(8, 'il pranzo', 'lunsjen', 'il PRAN-tso', 1, NULL),
(8, 'la cena', 'kvelds/middagen', 'la TSJE-na', 1, NULL),
(8, 'Ho fame', 'Jeg er sulten', 'O FA-me', 1, NULL),
(8, 'Ho sete', 'Jeg er tørst', 'O SE-te', 1, NULL),
(8, 'Posso avere...?', 'Kan jeg få...?', 'POS-so a-VE-re', 1, NULL),
(8, 'il succo', 'juicen', 'il SUK-ko', 1, NULL),
(8, 'la frutta', 'frukten', 'la FRUT-ta', 1, NULL),
(8, 'buonissimo', 'veldig godt (mat)', 'bwo-NIS-si-mo', 1, NULL),
(8, 'il gelato', 'iskremen', 'il dje-LA-to', 1, 'Ikke gå glipp av denne etter trening'),
(8, 'Basta, grazie', 'Det er nok, takk', 'BAS-ta GRAT-sje', 1, NULL);

-- ---------- LOCKER ROOM ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(9, 'lo spogliatoio', 'garderoben', 'lo spo-lja-TO-jo', 2, NULL),
(9, 'la doccia', 'dusjen', 'la DOT-tscha', 1, NULL),
(9, 'l''armadietto', 'skapet', 'lar-ma-DJET-to', 2, NULL),
(9, 'l''asciugamano', 'håndkleet', 'la-sju-ga-MA-no', 2, NULL),
(9, 'Dove è la mia maglia?', 'Hvor er trøya min?', 'DO-ve e la MI-a MA-lja', 2, NULL),
(9, 'Posso usare il telefono?', 'Kan jeg bruke telefonen?', 'POS-so u-ZA-re il te-LE-fo-no', 2, NULL),
(9, 'Ho dimenticato...', 'Jeg har glemt...', 'O di-men-ti-KA-to', 2, NULL),
(9, 'silenzio', 'stillhet', 'si-LEN-tsjo', 1, 'Trener roper ofte dette');

-- ---------- FEELINGS AND PAIN ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(10, 'Sono stanco / stanca', 'Jeg er trøtt (mann/kvinne)', 'SO-no STAN-ko', 1, NULL),
(10, 'Mi fa male', 'Det gjør vondt', 'mi fa MA-le', 1, 'F.eks "il ginocchio mi fa male" = kneet gjør vondt'),
(10, 'Sto bene', 'Jeg har det bra', 'sto BE-ne', 1, NULL),
(10, 'Sono felice', 'Jeg er glad', 'SO-no fe-LI-tsje', 1, NULL),
(10, 'Sono nervoso / nervosa', 'Jeg er nervøs', 'SO-no ner-VO-zo', 2, NULL),
(10, 'Va tutto bene?', 'Går det bra?', 'va TUT-to BE-ne', 1, NULL),
(10, 'Ho un crampo', 'Jeg har krampe', 'O un KRAM-po', 2, NULL),
(10, 'Mi sono fatto male', 'Jeg har skadet meg', 'mi SO-no FAT-to MA-le', 2, NULL),
(10, 'Sono orgoglioso / orgogliosa', 'Jeg er stolt', 'SO-no or-go-LJO-zo', 3, NULL);

-- ---------- DIRECTIONS ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty) values
(11, 'a sinistra', 'til venstre', 'a si-NIS-tra', 1),
(11, 'a destra', 'til høyre', 'a DES-tra', 1),
(11, 'avanti', 'fremover', 'a-VAN-ti', 1),
(11, 'indietro', 'bakover', 'in-DJE-tro', 2),
(11, 'dritto', 'rett fram', 'DRIT-to', 1),
(11, 'qui', 'her', 'KWI', 1),
(11, 'lì', 'der', 'LI', 1),
(11, 'vicino', 'nær', 'vi-TSJI-no', 2),
(11, 'lontano', 'langt', 'lon-TA-no', 2);

-- ---------- TIME ----------
insert into public.phrases (category_id, italian, norwegian, phonetic, difficulty, context_note) values
(12, 'Che ora è?', 'Hva er klokken?', 'ke O-ra e', 1, NULL),
(12, 'oggi', 'i dag', 'OD-dji', 1, NULL),
(12, 'domani', 'i morgen', 'do-MA-ni', 1, NULL),
(12, 'adesso', 'nå', 'a-DES-so', 1, NULL),
(12, 'dopo', 'etterpå / senere', 'DO-po', 1, NULL),
(12, 'presto', 'tidlig / snart', 'PRES-to', 1, NULL),
(12, 'tardi', 'sent', 'TAR-di', 1, NULL),
(12, 'il minuto', 'minuttet', 'il mi-NU-to', 1, NULL),
(12, 'l''ora', 'timen / klokketiden', 'LO-ra', 1, NULL);

-- ============================================================
-- FERDIG! Sjekk at alt gikk bra: select count(*) from phrases;
-- ============================================================
