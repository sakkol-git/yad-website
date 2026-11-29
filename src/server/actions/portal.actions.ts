"use server";

import { UserFacingError } from "../errors";

// Reject stale clients as well as page navigation. No member records are read or changed.
export async function getUserDashboardSummary() {
  throw new UserFacingError("The member portal is no longer available.");
}

export async function getUserDonations() {
  throw new UserFacingError("The member portal is no longer available.");
}

export async function getUserBookings() {
  throw new UserFacingError("The member portal is no longer available.");
}

export async function getUserVolunteerEvents() {
  throw new UserFacingError("The member portal is no longer available.");
}

export async function signUpForEventAction(_eventId: string) {
  return { error: "The member portal is no longer available. Please contact YAD to volunteer." };
}
