create table if not exists docs(path text primary key, coll text not null, data jsonb not null default '{}');
create index if not exists docs_coll on docs(coll);
alter table docs enable row level security;
insert into storage.buckets (id,name,public) values ('media','media',true) on conflict do nothing;
