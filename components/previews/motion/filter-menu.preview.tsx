"use client";
import { FilterMenu } from "@/components/motion/filter-menu";
export function FilterMenuPreview() {
  return <div style={{width:"min(360px,100%)"}}><FilterMenu title="Filters" defaultValue={{status:["open"]}} groups={[{id:"status",label:"Status",options:[{id:"open",label:"Open"},{id:"done",label:"Done"},{id:"blocked",label:"Blocked"}]},{id:"owner",label:"Owner",options:[{id:"ada",label:"Ada"},{id:"alan",label:"Alan"}]}]} /></div>;
}
