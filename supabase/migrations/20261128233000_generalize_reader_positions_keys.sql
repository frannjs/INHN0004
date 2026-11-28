begin;

alter table public.reader_positions
  drop constraint if exists reader_positions_page_key_check,
  drop constraint if exists reader_positions_section_id_check,
  add constraint reader_positions_page_key_check
    check (page_key ~ '^[a-z0-9][a-z0-9_-]{0,99}$'),
  add constraint reader_positions_section_id_check
    check (section_id is null or section_id ~ '^[a-z0-9][a-z0-9_-]{0,99}$');

commit;
