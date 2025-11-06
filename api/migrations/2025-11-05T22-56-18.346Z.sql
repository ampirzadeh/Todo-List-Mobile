create table "users" ("id" integer not null primary key, "email" text not null unique, "name" text not null, "createdAt" date not null, "password" text not null);
