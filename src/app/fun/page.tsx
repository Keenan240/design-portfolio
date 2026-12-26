import { redirect } from "next/navigation";

/** The photo gallery moved to Side Stuff; keep old links working. */
export default function FunPage() {
  redirect("/side-stuff");
}
