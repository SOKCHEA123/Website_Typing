--
-- PostgreSQL database dump
--

\restrict vOxPL9a0djEfAER8WbzizNX1FqlXmxJheGLmMSfzQRozKvIwjVlJ1y2r9gIhXcC

-- Dumped from database version 16.3
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: admin_settings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.admin_settings (
    id integer NOT NULL,
    key character varying(80) NOT NULL,
    value json NOT NULL,
    updated_at timestamp with time zone NOT NULL
);


--
-- Name: admin_settings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.admin_settings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: admin_settings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.admin_settings_id_seq OWNED BY public.admin_settings.id;


--
-- Name: lesson_categories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lesson_categories (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    slug character varying(120) NOT NULL,
    description text NOT NULL,
    created_at timestamp with time zone NOT NULL
);


--
-- Name: lesson_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lesson_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lesson_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lesson_categories_id_seq OWNED BY public.lesson_categories.id;


--
-- Name: lessons; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lessons (
    id integer NOT NULL,
    title character varying(160) NOT NULL,
    level character varying(80) NOT NULL,
    target_wpm integer NOT NULL,
    duration_seconds integer NOT NULL,
    content_text text NOT NULL,
    is_challenge boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    category character varying(30) DEFAULT 'paragraph'::character varying NOT NULL,
    category_id integer
);


--
-- Name: lessons_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lessons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lessons_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lessons_id_seq OWNED BY public.lessons.id;


--
-- Name: revoked_tokens; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.revoked_tokens (
    id integer NOT NULL,
    jti character varying(64) NOT NULL,
    expires_at timestamp with time zone NOT NULL
);


--
-- Name: revoked_tokens_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.revoked_tokens_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: revoked_tokens_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.revoked_tokens_id_seq OWNED BY public.revoked_tokens.id;


--
-- Name: typing_results; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.typing_results (
    id integer NOT NULL,
    player_name character varying(100) NOT NULL,
    player_title character varying(100) NOT NULL,
    mode character varying(30) NOT NULL,
    lesson_id integer,
    lesson_title character varying(160),
    wpm double precision NOT NULL,
    accuracy double precision NOT NULL,
    duration_seconds double precision NOT NULL,
    created_at timestamp with time zone NOT NULL,
    user_id integer,
    errors integer DEFAULT 0 NOT NULL
);


--
-- Name: typing_results_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.typing_results_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: typing_results_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.typing_results_id_seq OWNED BY public.typing_results.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    username character varying(80) NOT NULL,
    email character varying(150) NOT NULL,
    password_hash character varying(255) NOT NULL,
    role character varying(30) NOT NULL,
    created_at timestamp with time zone NOT NULL,
    avatar character varying(500),
    lang character varying(10) DEFAULT 'KH'::character varying NOT NULL
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: admin_settings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.admin_settings ALTER COLUMN id SET DEFAULT nextval('public.admin_settings_id_seq'::regclass);


--
-- Name: lesson_categories id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lesson_categories ALTER COLUMN id SET DEFAULT nextval('public.lesson_categories_id_seq'::regclass);


--
-- Name: lessons id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons ALTER COLUMN id SET DEFAULT nextval('public.lessons_id_seq'::regclass);


--
-- Name: revoked_tokens id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.revoked_tokens ALTER COLUMN id SET DEFAULT nextval('public.revoked_tokens_id_seq'::regclass);


--
-- Name: typing_results id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.typing_results ALTER COLUMN id SET DEFAULT nextval('public.typing_results_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: admin_settings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.admin_settings (id, key, value, updated_at) FROM stdin;
1	admin_console	{"settings": {"language": "km", "theme": "dark", "timeFormat": "12h", "timezone": "Asia/Phnom_Penh", "defaultTargetWpm": 35, "defaultTargetAccuracy": 90, "defaultDuration": 60, "passingAccuracy": 80, "showKeyboardGuide": true, "errorMode": "strict", "notifyNewRecord": true, "notifyNewReport": true}, "roles": [{"id": "admin", "name": "Admin", "description": "\\u1782\\u17d2\\u179a\\u1794\\u17cb\\u1782\\u17d2\\u179a\\u1784\\u1794\\u17d2\\u179a\\u1796\\u17d0\\u1793\\u17d2\\u1792\\u1791\\u17b6\\u17c6\\u1784\\u1798\\u17bc\\u179b", "permissions": ["\\u1782\\u17d2\\u179a\\u1794\\u17cb\\u1782\\u17d2\\u179a\\u1784\\u1798\\u17c1\\u179a\\u17c0\\u1793", "\\u179b\\u17bb\\u1794\\u179b\\u1791\\u17d2\\u1792\\u1795\\u179b", "\\u1798\\u17be\\u179b\\u179a\\u1794\\u17b6\\u1799\\u1780\\u17b6\\u179a\\u178e\\u17cd", "\\u1782\\u17d2\\u179a\\u1794\\u17cb\\u1782\\u17d2\\u179a\\u1784\\u17a2\\u17d2\\u1793\\u1780\\u1794\\u17d2\\u179a\\u17be\\u1794\\u17d2\\u179a\\u17b6\\u179f\\u17cb"]}, {"id": "moderator", "name": "Moderator / Teacher", "description": "\\u1782\\u17d2\\u179a\\u1794\\u17cb\\u1782\\u17d2\\u179a\\u1784\\u1798\\u17c1\\u179a\\u17c0\\u1793 \\u1793\\u17b7\\u1784\\u1798\\u17be\\u179b\\u179a\\u1794\\u17b6\\u1799\\u1780\\u17b6\\u179a\\u178e\\u17cd", "permissions": ["\\u1782\\u17d2\\u179a\\u1794\\u17cb\\u1782\\u17d2\\u179a\\u1784\\u1798\\u17c1\\u179a\\u17c0\\u1793", "\\u1798\\u17be\\u179b\\u179a\\u1794\\u17b6\\u1799\\u1780\\u17b6\\u179a\\u178e\\u17cd"]}, {"id": "user", "name": "User / Player", "description": "\\u17a0\\u17d2\\u179c\\u17b9\\u1780\\u17a0\\u17b6\\u178f\\u17cb \\u1793\\u17b7\\u1784\\u1794\\u17d2\\u179a\\u1780\\u17bd\\u178f\\u1794\\u17d2\\u179a\\u1787\\u17c2\\u1784", "permissions": ["\\u17a0\\u17d2\\u179c\\u17b9\\u1780\\u17a0\\u17b6\\u178f\\u17cb\\u179c\\u17b6\\u1799\\u17a2\\u1780\\u17d2\\u179f\\u179a", "\\u1798\\u17be\\u179b\\u178f\\u17b6\\u179a\\u17b6\\u1784\\u1796\\u17b7\\u1793\\u17d2\\u1791\\u17bb"]}]}	2026-12-17 20:18:18.911101+07
\.


--
-- Data for Name: lesson_categories; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lesson_categories (id, name, slug, description, created_at) FROM stdin;
1	មេរៀនទី១	category		2026-12-17 12:13:32.539128+07
2	មេរៀនទី ២	category-2		2026-12-17 12:27:43.880354+07
\.


--
-- Data for Name: lessons; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lessons (id, title, level, target_wpm, duration_seconds, content_text, is_challenge, created_at, category, category_id) FROM stdin;
3	មូលដ្ឋាន	Beginner	30	60	ក ខ គ ឃ ង ច	f	2026-12-17 12:20:15.637303+07	paragraph	1
2	កំណាព្យ	Intermediate	30	60	កុំព្យូទ័រ កម្មវិធី បច្ចេកវិទ្យា អ៊ីនធឺណិត ទិន្នន័យ គម្រោង ការងារ ប្រព័ន្ធ ទូរស័ព្ទ សុវត្ថិភាព ឯកសារ ព័ត៌មាន ដំណោះស្រាយ ការអភិវឌ្ឍ បណ្ដាញ ទំនាក់ទំនង វិទ្យាសាស្ត្រ ការសិក្សា សមត្ថភាព ប្រសិទ្ធភាព	f	2026-12-17 11:41:03.031607+07	paragraph	2
1	មូលដ្ឋាន	Beginner	30	30	ក ខ គ ឃ ង\nច ឆ ជ ឈ ញ \nដ ឋ ឌ ឍ ណ\nត ថ ទ ធ ន\nប ផ ព ភ ម\nយ រ ល វ ស ហ ឡ អ	f	2026-12-17 11:40:19.104885+07	words	1
\.


--
-- Data for Name: revoked_tokens; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.revoked_tokens (id, jti, expires_at) FROM stdin;
1	97a9786c6a234bf39e52574a7ea305db	2026-12-18 11:31:10+07
2	ae447077af0942f6bac162c7da5c01b6	2026-12-18 11:32:06+07
3	8a0be9217504404bbdd85ccf24b16a00	2026-12-18 11:38:36+07
4	f9ef256f3f4143bb9c6913748ac0d4ba	2026-12-18 11:38:59+07
5	ac07c2f4229349a88a4a8ccf5c36e4a3	2026-12-18 11:39:20+07
6	c287d19a4228482381635f0e235f8c0a	2026-12-18 12:48:07+07
\.


--
-- Data for Name: typing_results; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.typing_results (id, player_name, player_title, mode, lesson_id, lesson_title, wpm, accuracy, duration_seconds, created_at, user_id, errors) FROM stdin;
1	TypingCambodia	អ្នកហ្វឹកហាត់	practice	1	មេរៀនទី១	19	86	12	2026-12-17 11:43:57.396543+07	5	3
2	Mao Sokchea	អ្នកហ្វឹកហាត់	practice	1	មេរៀនទី១	28.6	100	8	2026-12-17 11:44:40.636523+07	2	0
3	Mao Sokchea	អ្នកហ្វឹកហាត់	practice	1	មូលដ្ឋាន	1.8	8	60	2026-12-17 19:47:42.285475+07	2	105
4	Mao Sokchea	អ្នកហ្វឹកហាត់	practice	1	មូលដ្ឋាន	1.8	11	60	2026-12-17 20:12:48.924232+07	2	72
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, username, email, password_hash, role, created_at, avatar, lang) FROM stdin;
1	string	user@example.com	$2b$12$EzyBfPuoaOGoAD73K2FeJ.YriWkSB2cJ0f.ATHjVbPN8gO98EJa7G	user	2026-12-14 11:12:52.273284+07	\N	KH
3	Mao sokchea	mrrsokchea569@gmail.com	$2b$12$K6TWR9BpG6qMC8lH2eCHXOB44.wjKUUc2tkA8yFIp.V3CB72fwSWO	user	2026-12-17 09:31:37.841515+07	https://lh3.googleusercontent.com/a/ACg8ocL61f4SNvW8ze0PMl7lE3IWcw8bTBBuNGTNjRY2CVaBmTIAsA=s96-c	KH
4	Mao Sokchea-1	maosokchea032@gmail.com	$2b$12$q8/bmAAKMuLHR581fk2LEOxu/CNLd53/OZyxeuJbuGdgQJ5OKKihq	user	2026-12-17 10:24:51.131791+07	https://lh3.googleusercontent.com/a/ACg8ocIpsKnOz2m0GdjMxvLaRwKdQR1FxvmvuJ_LLZESga36mtpVlA=s96-c	KH
5	TypingCambodia	admin.typingcambodia@gmail.com	$2b$12$weMxD7wE0nWOhDV86aHXhOO2EOL/pr/6WkArOe.noMixFkUU060Mm	admin	2026-12-17 11:28:50.083676+07	\N	KH
2	Mao Sokchea	mrrsokchea0@gmail.com	$2b$12$MCrU.VsDsAUFWVQGzqgdf.PuCNr4J3BRrVprW0E5C5RL3c5ZRi18u	staff	2026-12-14 11:17:13.22481+07	https://lh3.googleusercontent.com/a/ACg8ocJLAK4Ekcg9blFjllqpcJi7Kjg09W7Kmd0UJ-6huexe_RJSxzGu=s96-c	KH
\.


--
-- Name: admin_settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.admin_settings_id_seq', 1, true);


--
-- Name: lesson_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lesson_categories_id_seq', 2, true);


--
-- Name: lessons_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lessons_id_seq', 3, true);


--
-- Name: revoked_tokens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.revoked_tokens_id_seq', 6, true);


--
-- Name: typing_results_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.typing_results_id_seq', 4, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 5, true);


--
-- Name: admin_settings admin_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.admin_settings
    ADD CONSTRAINT admin_settings_pkey PRIMARY KEY (id);


--
-- Name: lesson_categories lesson_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lesson_categories
    ADD CONSTRAINT lesson_categories_pkey PRIMARY KEY (id);


--
-- Name: lesson_categories lesson_categories_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lesson_categories
    ADD CONSTRAINT lesson_categories_slug_key UNIQUE (slug);


--
-- Name: lessons lessons_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_pkey PRIMARY KEY (id);


--
-- Name: revoked_tokens revoked_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.revoked_tokens
    ADD CONSTRAINT revoked_tokens_pkey PRIMARY KEY (id);


--
-- Name: typing_results typing_results_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.typing_results
    ADD CONSTRAINT typing_results_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: ix_admin_settings_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_admin_settings_id ON public.admin_settings USING btree (id);


--
-- Name: ix_admin_settings_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ix_admin_settings_key ON public.admin_settings USING btree (key);


--
-- Name: ix_lesson_categories_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_lesson_categories_id ON public.lesson_categories USING btree (id);


--
-- Name: ix_lessons_category_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_lessons_category_id ON public.lessons USING btree (category_id);


--
-- Name: ix_lessons_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_lessons_id ON public.lessons USING btree (id);


--
-- Name: ix_revoked_tokens_jti; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ix_revoked_tokens_jti ON public.revoked_tokens USING btree (jti);


--
-- Name: ix_typing_results_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_typing_results_id ON public.typing_results USING btree (id);


--
-- Name: ix_typing_results_player_name; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_typing_results_player_name ON public.typing_results USING btree (player_name);


--
-- Name: ix_typing_results_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_typing_results_user_id ON public.typing_results USING btree (user_id);


--
-- Name: ix_typing_results_wpm; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_typing_results_wpm ON public.typing_results USING btree (wpm);


--
-- Name: ix_users_email; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ix_users_email ON public.users USING btree (email);


--
-- Name: ix_users_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ix_users_id ON public.users USING btree (id);


--
-- Name: ix_users_username; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX ix_users_username ON public.users USING btree (username);


--
-- Name: lessons lessons_category_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.lesson_categories(id) ON DELETE SET NULL;


--
-- Name: typing_results typing_results_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.typing_results
    ADD CONSTRAINT typing_results_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON DELETE SET NULL;


--
-- Name: typing_results typing_results_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.typing_results
    ADD CONSTRAINT typing_results_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE SET NULL;


--
-- PostgreSQL database dump complete
--

\unrestrict vOxPL9a0djEfAER8WbzizNX1FqlXmxJheGLmMSfzQRozKvIwjVlJ1y2r9gIhXcC

    