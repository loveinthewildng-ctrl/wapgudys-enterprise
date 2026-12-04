-- Learning Hub access hardening and instructor scoping.
-- Apply after 0001_integrated_platform.sql.

drop policy if exists "learning staff manage courses" on public.courses;
drop policy if exists "modules visible for published course or staff" on public.course_modules;
drop policy if exists "learning staff manage modules" on public.course_modules;
drop policy if exists "preview lessons or enrolled students or staff" on public.lessons;
drop policy if exists "learning staff manage lessons" on public.lessons;
drop policy if exists "students manage own progress" on public.lesson_progress;
drop policy if exists "learning admins manage enrolments" on public.enrolments;

-- Learning administrators own course authoring and enrolment administration.
create policy "learning admins manage courses" on public.courses
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- Instructors can manage only courses assigned to their account.
create policy "instructors manage assigned courses" on public.courses
for update using (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
with check (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]));

create policy "modules visible to published courses or authorised staff" on public.course_modules
for select using (
  exists(select 1 from public.courses c where c.id=course_id and c.status='published')
  or public.has_role(array['super_admin','learning_admin']::public.app_role[])
  or exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
);
create policy "learning admins manage modules" on public.course_modules
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));
create policy "instructors manage modules for assigned courses" on public.course_modules
for all using (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
) with check (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
);

create policy "preview or enrolled lessons or authorised staff" on public.lessons
for select using (
  (is_preview and exists(
    select 1 from public.course_modules m join public.courses c on c.id=m.course_id
    where m.id=module_id and c.status='published'
  ))
  or public.has_role(array['super_admin','learning_admin']::public.app_role[])
  or exists(
    select 1 from public.course_modules m join public.courses c on c.id=m.course_id
    where m.id=module_id and c.instructor_id=auth.uid()
      and public.has_role(array['instructor']::public.app_role[])
  )
  or exists(
    select 1 from public.course_modules m join public.enrolments e on e.course_id=m.course_id
    where m.id=module_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
);
create policy "learning admins manage lessons" on public.lessons
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));
create policy "instructors manage lessons for assigned courses" on public.lessons
for all using (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.course_modules m join public.courses c on c.id=m.course_id where m.id=module_id and c.instructor_id=auth.uid())
) with check (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.course_modules m join public.courses c on c.id=m.course_id where m.id=module_id and c.instructor_id=auth.uid())
);

create policy "learning admins manage enrolments" on public.enrolments
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- A learner may record progress only against lessons in a course they are enrolled in.
create policy "students manage enrolled lesson progress" on public.lesson_progress
for all using (
  student_id=auth.uid()
  and exists(
    select 1 from public.lessons l
    join public.course_modules m on m.id=l.module_id
    join public.enrolments e on e.course_id=m.course_id
    where l.id=lesson_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
) with check (
  student_id=auth.uid()
  and exists(
    select 1 from public.lessons l
    join public.course_modules m on m.id=l.module_id
    join public.enrolments e on e.course_id=m.course_id
    where l.id=lesson_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
);
create policy "learning staff read and manage progress" on public.lesson_progress
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- Additional instructor visibility boundaries for learner records.
drop policy if exists "published courses public read" on public.courses;
create policy "published or assigned courses visible" on public.courses for select using (
 status='published'
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
);
drop policy if exists "students read own enrolments" on public.enrolments;
create policy "students and learning admins read enrolments" on public.enrolments for select using (
 student_id=auth.uid() or public.has_role(array['super_admin','learning_admin']::public.app_role[])
);
create policy "instructors read assigned course enrolments" on public.enrolments for select using (
 public.has_role(array['instructor']::public.app_role[])
 and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
);
create policy "instructors read progress for assigned courses" on public.lesson_progress for select using (
 public.has_role(array['instructor']::public.app_role[])
 and exists(select 1 from public.lessons l join public.course_modules m on m.id=l.module_id join public.courses c on c.id=m.course_id where l.id=lesson_id and c.instructor_id=auth.uid())
);

-- Preserve course-room access for already enrolled learners if a course is later unpublished.
drop policy if exists "published or assigned courses visible" on public.courses;
create policy "published assigned or enrolled courses visible" on public.courses for select using (
 status='published'
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 or exists(select 1 from public.enrolments e where e.course_id=id and e.student_id=auth.uid() and e.status in ('active','completed'))
);
drop policy if exists "modules visible to published courses or authorised staff" on public.course_modules;
create policy "modules visible to published enrolled or authorised users" on public.course_modules for select using (
 exists(select 1 from public.courses c where c.id=course_id and c.status='published')
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 or exists(select 1 from public.enrolments e where e.course_id=course_id and e.student_id=auth.uid() and e.status in ('active','completed'))
);
