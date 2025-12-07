create table user(
    userid varchar(50) primary key,
    usename varchar(50) not null,
    email varchar(50) unique not null,
    password varchar(50) not null
);