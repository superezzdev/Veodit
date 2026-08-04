import type { User } from "@clerk/nextjs/server";

export function getUserDisplayName(user: User | null | undefined): string {
  if (!user) return "Creator";
  if (user.firstName && user.lastName) {
    return `${user.firstName} ${user.lastName}`;
  }
  if (user.firstName) return user.firstName;
  if (user.username) return user.username;
  if (user.emailAddresses && user.emailAddresses.length > 0) {
    return user.emailAddresses[0].emailAddress.split("@")[0];
  }
  return "Creator";
}

export function getUserPrimaryEmail(user: User | null | undefined): string {
  if (!user || !user.emailAddresses || user.emailAddresses.length === 0) {
    return "";
  }
  const primary = user.emailAddresses.find(
    (e) => e.id === user.primaryEmailAddressId
  );
  return primary ? primary.emailAddress : user.emailAddresses[0].emailAddress;
}

export function getUserAvatarUrl(user: User | null | undefined): string {
  if (!user) return "";
  return user.imageUrl || "";
}
