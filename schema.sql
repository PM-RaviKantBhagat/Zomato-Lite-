-- Zomato Lite database, PostgreSQL 16 or newer. Run once on an empty database.
CREATE TABLE restaurants (
  id         int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       text        NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80),
  cuisine    text        NOT NULL CHECK (char_length(cuisine) BETWEEN 1 AND 60),
  area       text        NOT NULL CHECK (char_length(area) BETWEEN 1 AND 80),
  is_sample  boolean     NOT NULL DEFAULT false,
  is_active  boolean     NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Anonymous visitors. Only a keyed hash of the cookie is stored.
CREATE TABLE visitors (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  key_hash     bytea       NOT NULL UNIQUE CHECK (octet_length(key_hash) = 32),
  created_at   timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE TYPE review_status AS ENUM ('pending', 'published', 'hidden');

CREATE TABLE reviews (
  id               int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  restaurant_id    int           NOT NULL REFERENCES restaurants(id) ON DELETE RESTRICT,
  visitor_id       uuid          REFERENCES visitors(id) ON DELETE SET NULL,
  rating           int           NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment          text          NOT NULL CHECK (char_length(comment) BETWEEN 1 AND 1000),
  display_name     text          CHECK (char_length(display_name) BETWEEN 1 AND 40),
  status           review_status NOT NULL,
  status_reason    text,
  submission_token uuid          NOT NULL UNIQUE,
  content_hash     bytea         NOT NULL,
  network_hash     bytea,
  created_at       timestamptz   NOT NULL DEFAULT now(),
  updated_at       timestamptz   NOT NULL DEFAULT now()
);
CREATE INDEX reviews_newest  ON reviews (restaurant_id, created_at DESC, id DESC) WHERE status = 'published';
CREATE INDEX reviews_highest ON reviews (restaurant_id, rating DESC, created_at DESC, id DESC) WHERE status = 'published';
CREATE INDEX reviews_queue   ON reviews (created_at) WHERE status = 'pending';
CREATE INDEX reviews_visitor ON reviews (visitor_id, created_at DESC) WHERE visitor_id IS NOT NULL;
CREATE INDEX reviews_network ON reviews (network_hash, created_at DESC) WHERE network_hash IS NOT NULL;

CREATE TABLE moderators (
  id         int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name       text        NOT NULL UNIQUE,
  is_active  boolean     NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE review_reports (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  review_id   int         NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  visitor_id  uuid        REFERENCES visitors(id) ON DELETE SET NULL,
  reason      text        NOT NULL CHECK (reason IN ('fake', 'abusive', 'personal_info', 'wrong_place', 'my_review', 'other')),
  note        text        CHECK (char_length(note) <= 300),
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  UNIQUE (review_id, visitor_id)
);
CREATE INDEX review_reports_open ON review_reports (review_id) WHERE resolved_at IS NULL;

-- History of every status change. An empty moderator means it was automatic.
CREATE TABLE moderation_actions (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  review_id    int           NOT NULL REFERENCES reviews(id) ON DELETE RESTRICT,
  moderator_id int           REFERENCES moderators(id) ON DELETE RESTRICT,
  from_status  review_status NOT NULL,
  to_status    review_status NOT NULL,
  reason       text          NOT NULL,
  created_at   timestamptz   NOT NULL DEFAULT now()
);
CREATE INDEX moderation_actions_review ON moderation_actions (review_id, created_at);

-- Usage counts. Never holds review text, a name or a visitor.
CREATE TABLE events (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          text        NOT NULL,
  restaurant_id int         REFERENCES restaurants(id) ON DELETE SET NULL,
  details       jsonb       NOT NULL DEFAULT '{}',
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX events_name_time ON events (name, created_at);

-- The score is always worked out from published reviews, never stored.
CREATE VIEW restaurant_ratings AS
SELECT r.id AS restaurant_id,
       count(v.id)::int                            AS review_count,
       round(avg(v.rating), 1)::float8             AS average_rating,
       (count(*) FILTER (WHERE v.rating = 5))::int AS stars_5,
       (count(*) FILTER (WHERE v.rating = 4))::int AS stars_4,
       (count(*) FILTER (WHERE v.rating = 3))::int AS stars_3,
       (count(*) FILTER (WHERE v.rating = 2))::int AS stars_2,
       (count(*) FILTER (WHERE v.rating = 1))::int AS stars_1
FROM restaurants r
LEFT JOIN reviews v ON v.restaurant_id = r.id AND v.status = 'published'
GROUP BY r.id;

INSERT INTO moderators (name) VALUES ('Site moderator');
INSERT INTO restaurants (name, cuisine, area, is_sample) VALUES
  ('Ludhiana Burrito', 'Indian, Burritos and wraps', 'MP Nagar, Bhopal', false),
  ('Sample Dhaba', 'North Indian, Thali', 'New Market, Bhopal', true),
  ('Sample Dosa Corner', 'South Indian, Dosa', 'Arera Colony, Bhopal', true);

-- The app's own user can read and write rows, but cannot change tables or
-- edit the moderation history. Create it first: CREATE ROLE zomato_app LOGIN PASSWORD '...';
GRANT USAGE ON SCHEMA public TO zomato_app;
GRANT SELECT, INSERT, UPDATE ON restaurants, visitors, reviews, review_reports TO zomato_app;
GRANT DELETE ON visitors TO zomato_app;
GRANT SELECT, INSERT ON moderation_actions, events TO zomato_app;
GRANT SELECT ON moderators, restaurant_ratings TO zomato_app;
