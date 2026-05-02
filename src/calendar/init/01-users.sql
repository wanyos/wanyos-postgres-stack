CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO users (email, password_hash, name) VALUES
  ('admin@calendar.dev', '$2b$10$placeholder.hash.for.testing', 'Admin'),
  ('alice@calendar.dev', '$2b$10$placeholder.hash.for.testing', 'Alice'),
  ('bob@calendar.dev',   '$2b$10$placeholder.hash.for.testing', 'Bob');
