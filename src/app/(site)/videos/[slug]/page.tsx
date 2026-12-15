import { redirect } from "next/navigation";

// Video invitations were retired; old links land on the designs.
export default function OldVideo() {
  redirect("/designs");
}
