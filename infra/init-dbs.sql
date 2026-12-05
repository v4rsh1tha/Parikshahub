-- Runs once, on an empty Postgres data volume, via docker-entrypoint-initdb.d.
-- The default maintenance database stays "postgres". Each API owns one database.
CREATE DATABASE application_db;
CREATE DATABASE exam_db;
CREATE DATABASE result_db;
