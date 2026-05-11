-- 잠시섬 Supabase 설정
-- Supabase 대시보드 > SQL Editor 에서 이 내용을 붙여넣고 실행하세요

-- 1. 방문자 테이블
create table if not exists visitors (
  id uuid default gen_random_uuid() primary key,
  user_id text unique not null,
  nickname text not null,
  last_seen timestamptz default now(),
  created_at timestamptz default now()
);

-- 2. 메시지 테이블
create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  nickname text not null,
  user_id text not null,
  created_at timestamptz default now()
);

-- 3. 실시간 기능 켜기
alter publication supabase_realtime add table visitors;
alter publication supabase_realtime add table messages;

-- 4. 누구나 읽고 쓸 수 있도록 (초대코드로 입장 제어하므로 OK)
create policy "anyone can read visitors"
  on visitors for select using (true);

create policy "anyone can insert visitors"
  on visitors for insert with check (true);

create policy "anyone can update visitors"
  on visitors for update using (true);

create policy "anyone can read messages"
  on messages for select using (true);

create policy "anyone can insert messages"
  on messages for insert with check (true);

-- Row Level Security 켜기
alter table visitors enable row level security;
alter table messages enable row level security;
