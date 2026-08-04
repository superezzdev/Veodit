export type UserLike = {
  firstName?: string | null;
  lastName?: string | null;
  username?: string | null;
  emailAddresses?: Array<{ id?: string; emailAddress: string }> | null;
  primaryEmailAddressId?: string | null;
  imageUrl?: string | null;
} | null | undefined;

export function getUserDisplayName(user: UserLike): string {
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

export function getUserPrimaryEmail(user: UserLike): string {
  if (!user || !user.emailAddresses || user.emailAddresses.length === 0) {
    return "";
  }
  const primary = user.emailAddresses.find(
    (e) => e.id === user.primaryEmailAddressId
  );
  return primary ? primary.emailAddress : user.emailAddresses[0].emailAddress;
}

export function getUserAvatarUrl(user: UserLike): string {
  if (!user) return "";
  return user.imageUrl || "";
}
