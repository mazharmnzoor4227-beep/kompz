"use client";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/motion/resizable";
export function ResizablePreview() {
  return <div style={{width:"min(420px,100%)",height:220,border:"1px solid #e4e4e7",borderRadius:16,overflow:"hidden"}}><ResizablePanelGroup direction="horizontal"><ResizablePanel defaultSize={38} minSize={24}><div style={{height:"100%",padding:16}}>Library</div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel defaultSize={62} minSize={30}><div style={{height:"100%",padding:16}}>Preview</div></ResizablePanel></ResizablePanelGroup></div>;
}
