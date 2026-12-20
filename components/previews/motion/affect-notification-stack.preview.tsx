"use client";
import { NotificationStack } from "@/components/motion/affect-notification-stack";
export function AffectNotificationStackPreview() {
  return <NotificationStack notices={[{id:"1",badge:"Notice",title:"Deploy finished",text:"Your site is live on the new build."},{id:"2",badge:"Update",title:"New components",text:"Fresh pieces were added to the library."},{id:"3",badge:"Tip",title:"Copy the code",text:"Every component ships as copy-paste source."}]} />;
}
