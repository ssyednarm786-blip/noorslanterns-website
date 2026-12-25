-- Made by scripts/make-seed.mjs from src/data. Do not edit by hand. Safe to run again.

insert into public.games (slug, title) values
  ('kanzquest', 'KanzQuest'),
  ('lantern-race', 'Lantern Race'),
  ('sky-of-noor', 'Sky of Noor'),
  ('quran-garden', 'Quran Garden'),
  ('ramadan-bazaar', 'Ramadan Bazaar'),
  ('jannahcraft', 'JannahCraft')
on conflict (slug) do update set title = excluded.title;

insert into public.quests (game_slug, id, name, gems, learns, skill) values
  ('kanzquest', 'first-trickle', 'First Trickle', 20, 'Kindness to animals', 'Planning a path'),
  ('kanzquest', 'share-the-water', 'Share the Water', 20, 'Sharing fairly', 'Adding up'),
  ('kanzquest', 'water-wheel', 'The Water Wheel', 20, 'Looking after things', 'Comparing sizes'),
  ('kanzquest', 'thirsty-visitors', 'Thirsty Visitors', 20, 'Not wasting water', 'Measuring'),
  ('kanzquest', 'garden-of-thanks', 'Garden of Thanks', 20, 'Thankfulness (shukr)', 'Solving in steps'),
  ('kanzquest', 'water-quiz', 'Lantern Quiz', 30, 'Water in the Quran, and saying Bismillah', 'Remembering'),
  ('kanzquest', 'water-chest', 'Treasure chest', 50, 'Finishing what you start', 'Sticking with it'),
  ('kanzquest', 'story-adam', 'The story of Prophet Adam', 40, 'Saying Astaghfirullah and making things right', 'Listening and choosing'),
  ('kanzquest', 'story-nuh', 'The story of Prophet Nuh', 40, 'Doing good even when others laugh', 'Listening and choosing'),
  ('kanzquest', 'story-hud', 'The story of Prophet Hud', 40, 'Thanking Allah instead of showing off', 'Listening and choosing'),
  ('kanzquest', 'story-yunus', 'The story of Prophet Yunus', 40, 'Calling on Allah when you feel sad or scared', 'Listening and choosing'),
  ('lantern-race', 'first-race', 'First race', 10, 'Good manners when you win and when you lose', 'Having a go'),
  ('lantern-race', 'full-board', 'Light a whole board', 20, 'Quran and hadith facts', 'Remembering'),
  ('lantern-race', 'play-together', 'Play together', 10, 'Taking turns', 'Playing fairly'),
  ('lantern-race', 'first-daily', 'Today''s race', 10, 'Learning a little every day', 'Quick thinking'),
  ('lantern-race', 'daily-7', 'Seven days of races', 30, 'Coming back to learn, day after day', 'Sticking with it'),
  ('lantern-race', 'remember-10', 'Remember 10 answers', 30, 'Going back to what you did not know', 'Remembering'),
  ('lantern-race', 'win-courtyard', 'Light the Courtyard', 20, 'The five pillars, wudu and the prophets'' names', 'Remembering'),
  ('lantern-race', 'win-school', 'Light the School', 20, 'Short surahs, and what Muslims believe', 'Remembering'),
  ('lantern-race', 'win-city', 'Light the City', 30, 'Prophets'' stories, and good character', 'Quick thinking'),
  ('lantern-race', 'win-country', 'Light the Country', 40, 'People and places in the Quran', 'Quick thinking'),
  ('lantern-race', 'win-world', 'Light the World', 50, 'Deeper Quran and hadith knowledge', 'Sticking with it')
on conflict (game_slug, id) do update set name = excluded.name, gems = excluded.gems, learns = excluded.learns, skill = excluded.skill;

insert into public.items (id, slot, name, price) values
  ('kufi-plain', 'head', 'Plain kufi', 0),
  ('hijab-plain', 'head', 'Plain hijab', 0),
  ('kufi-embroidered', 'head', 'Embroidered kufi', 40),
  ('hijab-gold', 'head', 'Gold-trimmed hijab', 40),
  ('turban', 'head', 'Traveler''s turban', 60),
  ('kufi-star', 'head', 'Starry kufi', 80),
  ('hijab-star', 'head', 'Starry hijab', 80),
  ('cloak-none', 'cloak', 'No cloak', 0),
  ('cloak-sand', 'cloak', 'Desert cloak', 50),
  ('cloak-garden', 'cloak', 'Garden cloak', 80),
  ('cloak-night', 'cloak', 'Night sky cloak', 120),
  ('lantern-brass', 'lantern', 'Brass lantern', 0),
  ('lantern-teal', 'lantern', 'Sea glass lantern', 60),
  ('lantern-star', 'lantern', 'Star lantern', 120),
  ('pet-none', 'pet', 'No companion', 0),
  ('pet-cat', 'pet', 'Courtyard cat', 70),
  ('pet-lamb', 'pet', 'Little lamb', 70),
  ('pet-hoopoe', 'pet', 'Hoopoe', 100),
  ('mount-none', 'mount', 'On foot', 0),
  ('mount-camel', 'mount', 'Desert camel', 150),
  ('mount-horse', 'mount', 'Swift horse', 150)
on conflict (id) do update set slot = excluded.slot, name = excluded.name, price = excluded.price;
