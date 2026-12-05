import Link from "next/link";

export const metadata={title:"Learning sessions under maintenance"};

export default function MyLearningPage(){
 return <section className="section-pad"><div className="shell"><span className="eyebrow">Wapgudys Learning Hub</span><h1>Learning sessions are <em>under maintenance.</em></h1><p>Our student learning area is temporarily unavailable while we complete platform updates. Your account and course information remain separate from this maintenance notice.</p><p>For course enquiries or updates, contact the team. We’ll announce when learning sessions reopen.</p><Link className="button button-gold" href="/contact?service=Learning%20Hub%20maintenance%20enquiry">Contact the Learning Hub team ↗</Link><p style={{marginTop:24}}><Link className="text-link" href="/learning-hub">Return to the course catalogue ↗</Link></p></div></section>;
}
