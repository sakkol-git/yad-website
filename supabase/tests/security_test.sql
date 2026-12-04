-- Access-control and write-path checks. Run through supabase/tests/run.sh.
-- Every statement under test runs as the given role and is rolled back.
\set ON_ERROR_STOP on
\set QUIET on
CREATE SCHEMA t;
GRANT USAGE ON SCHEMA t TO anon, authenticated;
-- run a statement as a role; report whether it failed or how many rows it touched/returned
CREATE FUNCTION t.run(role_name text, uid uuid, q text) RETURNS text LANGUAGE plpgsql AS $$
DECLARE n bigint; res text;
BEGIN
  PERFORM set_config('test.uid', coalesce(uid::text,''), true);
  BEGIN
    EXECUTE format('SET LOCAL ROLE %I', role_name);
    EXECUTE q; GET DIAGNOSTICS n = ROW_COUNT; res := 'rows=' || n;
    RAISE EXCEPTION USING errcode = 'T0000', message = res;   -- always roll back
  EXCEPTION
    WHEN SQLSTATE 'T0000' THEN res := SQLERRM;
    WHEN OTHERS THEN res := 'denied';
  END;
  RESET ROLE; RETURN res;
END $$;
CREATE TABLE t.results(item text, name text, expected text, got text);

INSERT INTO auth.users(id,email) VALUES
 ('aaaaaaaa-0000-4000-8000-000000000001','admin@x.co'),
 ('aaaaaaaa-0000-4000-8000-000000000002','user@x.co');
UPDATE user_roles SET role='admin' WHERE user_id='aaaaaaaa-0000-4000-8000-000000000001';
INSERT INTO partners(name,contact_person,email) VALUES('P','secret','s@x.co');
INSERT INTO donors(name,email,is_public,status) VALUES('pub','d@x.co',true,'Active'),('hidden','h@x.co',false,'Archived');
INSERT INTO members(first_name,last_name,email,type,status,slug) VALUES('p','pending','p@x.co','Resident','Pending','pend');
INSERT INTO members(first_name,last_name,email,type,status,slug) VALUES('a','active','a@x.co','Resident','Active','act');
INSERT INTO events(id,name) VALUES('eeeeeeee-0000-4000-8000-000000000001','E');

\set A '''aaaaaaaa-0000-4000-8000-000000000001'''
\set U '''aaaaaaaa-0000-4000-8000-000000000002'''
INSERT INTO t.results VALUES
-- anonymous and ordinary users cannot read personal data
('9','anon partners table','rows=0',t.run('anon',NULL,'select * from partners')),
('9','user partners table','rows=0',t.run('authenticated',:U,'select * from partners')),
('9','anon partners view','rows=1',t.run('anon',NULL,'select * from public_partners')),
('9','view hides contact','denied',t.run('anon',NULL,'select contact_person from public_partners')),
('10','anon members table','rows=0',t.run('anon',NULL,'select * from members')),
('10','user members table','rows=0',t.run('authenticated',:U,'select * from members')),
('10','view only Active','rows=1',t.run('anon',NULL,'select * from public_members')),
('10','view hides email','denied',t.run('anon',NULL,'select email from public_members')),
('13','anon donors table','rows=0',t.run('anon',NULL,'select * from donors')),
('13','donor view public only','rows=1',t.run('anon',NULL,'select * from public_donors')),
('13','view hides email','denied',t.run('anon',NULL,'select email from public_donors')),
('views','anon cannot insert partner view','denied',t.run('anon',NULL,'insert into public_partners(name) values(''x'')')),
('views','anon cannot update member view','denied',t.run('anon',NULL,'update public_members set first_name=''x''')),
('views','anon cannot delete donor view','denied',t.run('anon',NULL,'delete from public_donors')),
('views','user cannot delete partner view','denied',t.run('authenticated',:U,'delete from public_partners')),
('26','admin sees all donors','rows=2',t.run('authenticated',:A,'select * from donors')),
('26','admin sees all members','rows=2',t.run('authenticated',:A,'select * from members')),
('26','admin sees partners','rows=1',t.run('authenticated',:A,'select * from partners')),
-- writes
('11','anon inquiry insert','denied',t.run('anon',NULL,'insert into inquiries(first_name,last_name,email,interest) values(''a'',''b'',''c'',''fund'')')),
('11','anon donation insert','denied',t.run('anon',NULL,'insert into donations(amount) values(1)')),
('11','anon booking insert','denied',t.run('anon',NULL,'insert into bookings(check_in,check_out) values(now(),now())')),
('11','anon application insert','denied',t.run('anon',NULL,'insert into student_applications(first_name,last_name,email,phone,education_level,essay) values(1,1,1,1,1,1)')),
('12','user self-approve','denied',t.run('authenticated',:U,format('insert into event_volunteers(user_id,event_id,status) values(%L,''eeeeeeee-0000-4000-8000-000000000001'',''Approved'')',:U))),
('12','user signs up someone else','denied',t.run('authenticated',:U,format('insert into event_volunteers(user_id,event_id,status) values(%L,''eeeeeeee-0000-4000-8000-000000000001'',''Pending'')',:A))),
('12','anon signup','denied',t.run('anon',NULL,'insert into event_volunteers(status) values(''Pending'')')),
('21','user signs up Pending','rows=1',t.run('authenticated',:U,format('insert into event_volunteers(user_id,event_id,status) values(%L,''eeeeeeee-0000-4000-8000-000000000001'',''Pending'')',:U))),
('27','admin writes audit','rows=1',t.run('authenticated',:A,format('insert into audit_logs(user_id,entity,action) values(%L,''e'',''a'')',:A))),
('27','user cannot write audit','denied',t.run('authenticated',:U,format('insert into audit_logs(user_id,entity,action) values(%L,''e'',''a'')',:U))),
('27','admin cannot forge author','denied',t.run('authenticated',:A,format('insert into audit_logs(user_id,entity,action) values(%L,''e'',''a'')',:U))),
('28','null actor audit (service)','rows=1',t.run('service_role',NULL,'insert into audit_logs(user_id,entity,action) values(null,''e'',''a'')')),
-- application write paths, exactly as the server actions send them
('15','contact insert','rows=1',t.run('service_role',NULL,'insert into inquiries(first_name,last_name,email,interest,message,status) values(''a'',''b'',''a@b.co'',''fund'','''',''Pending'')')),
('16','all contact topics','rows=8',t.run('service_role',NULL,'insert into inquiries(first_name,last_name,email,interest) select ''a'',''b'',''c'',x::inquiry_interest from unnest(array[''fund'',''mentor'',''partner'',''partnership'',''volunteer'',''donation'',''media'',''other'']) x')),
('17','student application','rows=1',t.run('service_role',NULL,'insert into student_applications(first_name,last_name,email,phone,education_level,essay,status) values(''a'',''b'',''c'',''d'',''e'',''f'',''pending'')')),
('17','admin lists applications','rows=0',t.run('authenticated',:A,'select * from student_applications')),
('18','member types/statuses','rows=3',t.run('authenticated',:A,'insert into members(first_name,last_name,type,status,slug) values(''a'',''b'',''Founder'',''Archived'',''m1''),(''a'',''b'',''Alumni'',''Pending'',''m2''),(''a'',''b'',''Resident'',''Active'',''m3'')')),
('19','two members without email','rows=2',t.run('authenticated',:A,'insert into members(first_name,last_name,email,slug) values(''a'',''b'',null,''n1''),(''c'',''d'',null,''n2'')')),
('20','program create','rows=1',t.run('service_role',NULL,'insert into programs(title,description,category,status,start_date,end_date,beneficiaries_count,image_url) values(''t'',''d'',''c'',''Active'',null,null,3,null)')),
('23','donor archived','rows=1',t.run('service_role',NULL,'insert into donors(name,status) values(''x'',''Archived'')')),
('24','dashboard donations query','rows=0',t.run('service_role',NULL,'select id, amount, method, created_at, donor_name, status from donations')),
('25','booking inquiry','rows=1',t.run('service_role',NULL,'insert into bookings(guest_name,email,phone,check_in,check_out,guests_count,room_preference,special_request,status,payment_status) values(''g'',''e'',''p'',current_date,current_date+1,2,null,null,''Inquiry'',''Pending'')')),
('3','local booking ref','rows=0',t.run('service_role',NULL,'update bookings set status=''Pending Confirmation'', payment_status=''Pending'', reference_id=''r'', updated_at=now() where status in (''Reserved'',''Payment Pending'')'));

-- Workflow rules
INSERT INTO rooms(id,name) VALUES('bbbbbbbb-0000-4000-8000-000000000001','Room 1');
INSERT INTO bookings(room_id,check_in,check_out,status)
  VALUES('bbbbbbbb-0000-4000-8000-000000000001','2027-01-10','2027-01-15','Confirmed');
INSERT INTO t.results VALUES
('36','overlapping stay refused','denied',t.run('service_role',NULL,'insert into bookings(room_id,check_in,check_out,status) values(''bbbbbbbb-0000-4000-8000-000000000001'',''2027-01-14'',''2027-01-16'',''Payment Pending'')')),
('36','back-to-back stay allowed','rows=1',t.run('service_role',NULL,'insert into bookings(room_id,check_in,check_out,status) values(''bbbbbbbb-0000-4000-8000-000000000001'',''2027-01-15'',''2027-01-16'',''Payment Pending'')')),
('36','unheld inquiry may overlap','rows=1',t.run('service_role',NULL,'insert into bookings(room_id,check_in,check_out,status) values(''bbbbbbbb-0000-4000-8000-000000000001'',''2027-01-12'',''2027-01-13'',''Inquiry'')')),
('36','reversed dates refused','denied',t.run('service_role',NULL,'insert into bookings(check_in,check_out) values(''2027-02-02'',''2027-02-01'')')),
('64','anon cannot read subscribers','rows=0',t.run('anon',NULL,'select * from newsletter_subscribers')),
('64','pending subscriber insert','rows=1',t.run('service_role',NULL,'insert into newsletter_subscribers(email) values(''n@x.co'')')),
('47','record partial refund','rows=0',t.run('service_role',NULL,'update donations set refunded_amount=1 where false')),
('webhook','ledger hidden from users','rows=0',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000002','select * from stripe_webhook_events'));

-- Media uploads
INSERT INTO storage.objects(bucket_id,name,created_at) VALUES
  ('media','member/a.webp',now()),
  ('uploads','incoming/member/u/new',now()),
  ('uploads','incoming/member/u/old',now() - interval '2 days');
INSERT INTO rooms(id,name) VALUES('bbbbbbbb-0000-4000-8000-000000000002','Room 2');
INSERT INTO t.results VALUES
('media','anon reads public images','rows=1',t.run('anon',NULL,'select * from storage.objects where bucket_id=''media''')),
('media','anon cannot read pending uploads','rows=0',t.run('anon',NULL,'select * from storage.objects where bucket_id=''uploads''')),
('media','staff cannot read pending uploads','rows=0',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select * from storage.objects where bucket_id=''uploads''')),
('media','anon cannot add files','denied',t.run('anon',NULL,'insert into storage.objects(bucket_id,name) values(''media'',''x'')')),
('media','staff cannot add files directly','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','insert into storage.objects(bucket_id,name) values(''media'',''x'')')),
('media','anon cannot delete images','rows=0',t.run('anon',NULL,'delete from storage.objects where bucket_id=''media''')),
('media','uploads bucket is private','rows=1',t.run('postgres',NULL,'select 1 from storage.buckets where id=''uploads'' and public=false and file_size_limit=20971520')),
('media','media bucket is public webp only','rows=1',t.run('postgres',NULL,'select 1 from storage.buckets where id=''media'' and public and allowed_mime_types=array[''image/webp'']')),
('media','stale uploads listed','rows=1',t.run('service_role',NULL,'select * from stale_uploads()')),
('media','anon cannot list uploads','denied',t.run('anon',NULL,'select * from stale_uploads()')),
('media','staff cannot list uploads','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select * from stale_uploads()')),
('photos','five member photos allowed','rows=1',t.run('service_role',NULL,'insert into members(first_name,last_name,slug,photos) values(''p'',''5'',''p5'',''[{"url":"a"},{"url":"b"},{"url":"c"},{"url":"d"},{"url":"e"}]'')')),
('photos','six member photos refused','denied',t.run('service_role',NULL,'insert into members(first_name,last_name,slug,photos) values(''p'',''6'',''p6'',''[{"url":"a"},{"url":"b"},{"url":"c"},{"url":"d"},{"url":"e"},{"url":"f"}]'')')),
('photos','photos must be a list','denied',t.run('service_role',NULL,'insert into members(first_name,last_name,slug,photos) values(''p'',''o'',''po'',''{"url":"a"}'')')),
('photos','seven room photos refused','denied',t.run('service_role',NULL,'update rooms set photos=''[1,2,3,4,5,6,7]'' where id=''bbbbbbbb-0000-4000-8000-000000000002''')),
('photos','six room photos allowed','rows=1',t.run('service_role',NULL,'update rooms set photos=''[1,2,3,4,5,6]'' where id=''bbbbbbbb-0000-4000-8000-000000000002''')),
('photos','public view shows photos','rows=1',t.run('anon',NULL,'select photos from public_members where slug=''act''')),
('photos','public view hides email','denied',t.run('anon',NULL,'select email from public_members'));

-- Media library
-- runs a replace, then reads the records in a later statement (which sees the change)
CREATE FUNCTION t.replace_then(asset uuid, check_q text) RETURNS SETOF int LANGUAGE plpgsql AS $$
BEGIN
  PERFORM replace_media_file(asset,'partner/22222222-0000-4000-8000-000000000001.webp',10,20,30);
  RETURN QUERY EXECUTE check_q;
END $$;
GRANT USAGE ON SCHEMA t TO service_role;
GRANT EXECUTE ON FUNCTION t.replace_then(uuid, text) TO service_role;
INSERT INTO auth.users(id,email) VALUES ('aaaaaaaa-0000-4000-8000-000000000003','manager@x.co');
UPDATE user_roles SET role='manager' WHERE user_id='aaaaaaaa-0000-4000-8000-000000000003';
INSERT INTO storage.objects(bucket_id,name,created_at) VALUES
  ('media','partner/11111111-0000-4000-8000-000000000001.webp',now() - interval '2 days'),
  ('media','general/11111111-0000-4000-8000-000000000002.webp',now() - interval '2 days'),
  ('media','member/11111111-0000-4000-8000-000000000003.webp',now() - interval '2 days'),
  ('media','event/11111111-0000-4000-8000-000000000004.webp',now() - interval '2 days');
INSERT INTO media_assets(id,path,name,category) VALUES
  ('cccccccc-0000-4000-8000-000000000001','partner/11111111-0000-4000-8000-000000000001.webp','Logo','partner'),
  ('cccccccc-0000-4000-8000-000000000002','general/11111111-0000-4000-8000-000000000002.webp','Spare','general'),
  ('cccccccc-0000-4000-8000-000000000003','donor/11111111-0000-4000-8000-000000000005.webp','Portrait','donor');
INSERT INTO partners(name,logo_url) VALUES('Used','https://x.supabase.co/storage/v1/object/public/media/partner/11111111-0000-4000-8000-000000000001.webp');
INSERT INTO members(first_name,last_name,slug,photos) VALUES('m','photo','mphoto','[{"url":"https://x.supabase.co/storage/v1/object/public/media/partner/11111111-0000-4000-8000-000000000001.webp","alt":"a"}]');
INSERT INTO events(name,image_url) SELECT 'Ev','https://x.supabase.co/storage/v1/object/public/media/event/11111111-0000-4000-8000-000000000004.webp';
INSERT INTO t.results VALUES
('library','admin reads every image','rows=3',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select * from media_assets')),
('library','manager does not see donor portraits','rows=2',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000003','select * from media_assets')),
('library','non-staff read nothing','rows=0',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000002','select * from media_assets')),
('library','anon cannot read the library','denied',t.run('anon',NULL,'select * from media_assets')),
('library','staff cannot write the library directly','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','insert into media_assets(path,name,category) values(''general/11111111-0000-4000-8000-000000000009.webp'',''x'',''general'')')),
('library','staff cannot rename directly','rows=0',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','update media_assets set name=''x''')),
('library','unknown type refused','denied',t.run('service_role',NULL,'insert into media_assets(path,name,category) values(''general/11111111-0000-4000-8000-000000000009.webp'',''x'',''poster'')')),
('library','core program type allowed','rows=1',t.run('service_role',NULL,'insert into media_assets(path,name,category) values(''library/11111111-0000-4000-8000-000000000009.webp'',''x'',''program-porridge-nutrition'')')),
('library','center type allowed','rows=1',t.run('service_role',NULL,'insert into media_assets(path,name,category) values(''library/11111111-0000-4000-8000-000000000009.webp'',''x'',''center-ylc-7ng'')')),
('library','blank name refused','denied',t.run('service_role',NULL,'insert into media_assets(path,name,category) values(''general/11111111-0000-4000-8000-000000000009.webp'','' '',''general'')')),
('library','usage found in links and photo lists','rows=2',t.run('service_role',NULL,'select * from media_usage(array[''partner/11111111-0000-4000-8000-000000000001.webp''])')),
('library','staff cannot call usage directly','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select * from media_usage()')),
('library','image in use cannot be deleted','denied',t.run('service_role',NULL,'select delete_media_asset(''cccccccc-0000-4000-8000-000000000001'')')),
('library','unused image can be deleted','rows=1',t.run('service_role',NULL,'select delete_media_asset(''cccccccc-0000-4000-8000-000000000002'')')),
('library','staff cannot delete through the function','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select delete_media_asset(''cccccccc-0000-4000-8000-000000000002'')')),
('library','replace rewrites partner link','rows=1',t.run('service_role',NULL,'select * from t.replace_then(''cccccccc-0000-4000-8000-000000000001'',''select 1 from partners where logo_url like ''''%/media/partner/22222222-0000-4000-8000-000000000001.webp'''''')')),
('library','replace rewrites photo lists and keeps alt','rows=1',t.run('service_role',NULL,'select * from t.replace_then(''cccccccc-0000-4000-8000-000000000001'',''select 1 from members where slug=''''mphoto'''' and photos->0->>''''alt''''=''''a'''' and (photos->0->>''''width'''')::int=10 and photos->0->>''''url'''' like ''''%22222222-0000-4000-8000-000000000001.webp'''''')')),
('library','replace moves the library record','rows=1',t.run('service_role',NULL,'select * from t.replace_then(''cccccccc-0000-4000-8000-000000000001'',''select 1 from media_assets where path=''''partner/22222222-0000-4000-8000-000000000001.webp'''' and bytes=30'')')),
('library','replace refuses a bad path','denied',t.run('service_role',NULL,'select replace_media_file(''cccccccc-0000-4000-8000-000000000001'',''../x'',1,1,1)')),
('library','staff cannot replace through the function','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select replace_media_file(''cccccccc-0000-4000-8000-000000000001'',''partner/22222222-0000-4000-8000-000000000001.webp'',1,1,1)')),
('library','orphans exclude registered and used images','rows=1',t.run('service_role',NULL,'select * from orphan_media() o where o like ''%11111111%''')),
('library','used unregistered image is never an orphan','rows=0',t.run('service_role',NULL,'select * from orphan_media() o where o like ''event/%''')),
('library','staff cannot list orphans','denied',t.run('authenticated','aaaaaaaa-0000-4000-8000-000000000001','select * from orphan_media()'));

\pset pager off
SELECT item, name, expected, got FROM t.results WHERE expected <> got ORDER BY item;
SELECT count(*) AS checks, count(*) FILTER (WHERE expected <> got) AS failed FROM t.results;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM t.results WHERE expected <> got) THEN
    RAISE EXCEPTION 'security_test: some checks failed';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND cmd IN ('INSERT', 'UPDATE', 'DELETE', 'ALL')
      AND roles && ARRAY['anon', 'public']::name[]
      AND policyname <> 'Service role full access on newsletter_subscribers'
  ) THEN
    RAISE EXCEPTION 'security_test: an anonymous write policy exists';
  END IF;
END $$;
