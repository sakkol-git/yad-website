import { redirect } from "next/navigation";

/** Member self-service is retired. Existing records remain available to staff. */
export default function PortalLayout() {
  redirect("/");
}
