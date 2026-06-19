-- ============================================================
-- NULLSTILL phrases og categories helt (kjøres FØR seed-data.sql
-- på nytt, slik at vi får en garantert ren start)
-- ============================================================

delete from public.answer_log;       -- referer til phrases, må tømmes først
delete from public.word_mastery;     -- referer til phrases
delete from public.phrases;
delete from public.categories;

-- Nullstill auto-increment-tellerne slik at id starter på 1 igjen
alter sequence public.categories_id_seq restart with 1;
alter sequence public.phrases_id_seq restart with 1;

-- Sjekk at alt er tomt:
select 'categories' as tabell, count(*) from public.categories
union all
select 'phrases', count(*) from public.phrases;
