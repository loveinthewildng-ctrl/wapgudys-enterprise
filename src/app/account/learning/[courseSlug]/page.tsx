import Link from "next/link";

export const metadata={title:"Learning sessions under maintenance"};

export default function EnrolledCoursePage(){
 return <section className="section-pad"><div className="shell"><span className="eyebrow">Wapgudys Learning Hub</span><h1>Course sessions are <em>under maintenance.</em></h1><p>Student course rooms and lesson materials are temporarily unavailable while we complete platform updates.</p><p>For assistance with an existing enrolment, contact the Learning Hub team.</p><Link className="button button-gold" href="/contact?service=Learning%20Hub%20maintenance%20enquiry">Contact the team ↗</Link><p style={{marginTop:24}}><Link className="text-link" href="/learning-hub">View course information ↗</Link></p></div></section>;
}
