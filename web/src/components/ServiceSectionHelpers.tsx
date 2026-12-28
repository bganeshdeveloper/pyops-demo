import type { ReactNode } from "react";
import type { StackGroup, StackTool } from "./WebTechStack";
import type { ProcessStep } from "./WebDevelopmentProcess";

export type StackRow = {title: string; icon: string; tone: string; start: number; end: number};
export function groupServiceTools(tools: StackTool[], rows: StackRow[]): StackGroup[] {
  return rows.map(({title,icon,tone,start,end})=>({title,icon,tone,tools:tools.slice(start,end)})).filter(group=>group.tools.length>0);
}

const tones = ["blue","violet","green","orange","violet","blue"];
export function serviceProcess(steps: readonly (readonly string[])[], icon: (name:string)=>ReactNode): ProcessStep[] {
  return steps.map(([name,title,description],i)=>({title,description,icon:name,tone:tones[i%tones.length],visual:icon(name)}));
}
