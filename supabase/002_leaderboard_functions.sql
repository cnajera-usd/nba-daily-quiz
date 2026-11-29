drop function if exists get_average_leaderboard();

create function get_average_leaderboard()
returns table (username text, average_score numeric, games_played bigint, best_streak bigint)
language sql
security definer
set search_path = public
as $$
with numbered as (
  select user_id, quiz_date,
         quiz_date - (row_number() over (partition by user_id order by quiz_date))::int as streak_group
  from attempts
),
streaks as (
  select user_id, streak_group, count(*) as streak_length
  from numbered
  group by user_id, streak_group
),
best as (
  select user_id, max(streak_length) as best_streak
  from streaks
  group by user_id
)

  select
  profiles.username,
  round(avg(attempts.score), 2) as average_score,
  count(*) as games_played,
  best.best_streak
from attempts
join profiles on attempts.user_id = profiles.profile_id  
join best on best.user_id = attempts.user_id
group by profiles.username, best.best_streak        
having count(*) >= 1           
order by average_score desc, games_played desc;  
$$;