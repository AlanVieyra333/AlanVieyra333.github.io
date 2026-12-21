export interface ContactChannel { readonly id: 'email'; readonly title: string; readonly detail: string; readonly cta: string; readonly href: string; }
export const CONTACT_CHANNELS: readonly ContactChannel[] = [];
