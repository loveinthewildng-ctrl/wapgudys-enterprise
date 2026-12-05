-- Learning administration RPCs. Public self-enrolment remains disabled.
create or replace function public.create_learning_course(
 p_title text,p_slug text,p_subtitle text,p_description text,p_outcomes jsonb,p_level text,p_cover_url text,p_price numeric,p_currency text,p_instructor_id uuid,p_status public.publish_state
) returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[]) then raise exception 'Learning administrator access required'; end if;
 if p_instructor_id is not null and not exists(select 1 from public.user_roles where user_id=p_instructor_id and role='instructor') then raise exception 'Assigned user does not have instructor role'; end if;
 if p_price is not null and p_price<0 then raise exception 'Invalid course price'; end if;
 insert into public.courses(title,slug,subtitle,description,learning_outcomes,level,cover_url,price,currency,instructor_id,status)
 values(trim(p_title),lower(trim(p_slug)),nullif(trim(p_subtitle),''),coalesce(p_description,''),coalesce(p_outcomes,'[]'::jsonb),nullif(trim(p_level),''),nullif(trim(p_cover_url),''),p_price,coalesce(p_currency,'NGN'),p_instructor_id,p_status)
 returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_learning_course(text,text,text,text,jsonb,text,text,numeric,text,uuid,public.publish_state) from public,anon;
grant execute on function public.create_learning_course(text,text,text,text,jsonb,text,text,numeric,text,uuid,public.publish_state) to authenticated;

create or replace function public.create_course_module(p_course_id uuid,p_title text,p_description text,p_sort_order integer default 0)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[])
  and not exists(select 1 from public.courses c where c.id=p_course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 then raise exception 'Course authorisation required'; end if;
 insert into public.course_modules(course_id,title,description,sort_order) values(p_course_id,trim(p_title),nullif(trim(p_description),''),p_sort_order) returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_course_module(uuid,text,text,integer) from public,anon;
grant execute on function public.create_course_module(uuid,text,text,integer) to authenticated;

create or replace function public.create_course_lesson(p_module_id uuid,p_title text,p_content jsonb,p_media_url text,p_duration integer,p_is_preview boolean,p_sort_order integer default 0)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid; cid uuid;
begin
 select course_id into cid from public.course_modules where id=p_module_id;
 if cid is null then raise exception 'Module not found'; end if;
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[])
  and not exists(select 1 from public.courses c where c.id=cid and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 then raise exception 'Course authorisation required'; end if;
 if p_duration is not null and (p_duration<1 or p_duration>1440) then raise exception 'Invalid lesson duration'; end if;
 insert into public.lessons(module_id,title,content,media_url,duration_minutes,is_preview,sort_order)
 values(p_module_id,trim(p_title),coalesce(p_content,'{}'::jsonb),nullif(trim(p_media_url),''),p_duration,coalesce(p_is_preview,false),p_sort_order)
 returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_course_lesson(uuid,text,jsonb,text,integer,boolean,integer) from public,anon;
grant execute on function public.create_course_lesson(uuid,text,jsonb,text,integer,boolean,integer) to authenticated;

create or replace function public.approve_course_enrolment(p_course_id uuid,p_student_id uuid,p_payment_verified boolean,p_note text)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid; course_price numeric;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[]) then raise exception 'Learning administrator access required'; end if;
 if not p_payment_verified then raise exception 'Payment or free-course eligibility must be verified'; end if;
 select price into course_price from public.courses where id=p_course_id and status='published';
 if not found then raise exception 'Published course not found'; end if;
 if not exists(select 1 from auth.users where id=p_student_id) then raise exception 'Student account not found'; end if;
 insert into public.enrolments(course_id,student_id,status)
 values(p_course_id,p_student_id,'active')
 on conflict(course_id,student_id) do update set status='active',completed_at=null
 returning id into new_id;
 insert into public.audit_logs(actor_id,action,entity_type,entity_id,details)
 values(auth.uid(),'course_enrolment_approved','enrolment',new_id::text,jsonb_build_object('course_id',p_course_id,'student_id',p_student_id,'course_price',course_price,'staff_note',left(coalesce(p_note,''),500)));
 return new_id;
end $$;
revoke all on function public.approve_course_enrolment(uuid,uuid,boolean,text) from public,anon;
grant execute on function public.approve_course_enrolment(uuid,uuid,boolean,text) to authenticated;
