import { ReferenceHero } from "@/components/ReferencePages";
import { BlogCollection, Newsletter } from "@/components/ReferenceCollections";
import { getBlogEntries } from "@/lib/content";
import { meta } from "@/lib/seo";
export const generateMetadata=()=>meta("/blog","Insights","Articles on software, cloud, design and search.");
export default async function Page(){const items=await getBlogEntries();return <div className="rp-page">
 <ReferenceHero label="Blog" path="/blog" title={<>Insights That Drive <em>Digital Innovation</em></>} intro="Explore practical ideas, engineering insights and technology trends to help your business grow." artwork="blog" compact/>
 <BlogCollection items={items}/><Newsletter/>
 </div>}
