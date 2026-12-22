export function isExternalUser(loginName?: string) {
  return loginName?.includes("#ext#") ?? false;
}