import { atom } from 'jotai';

export const sessionAtom = atom<string | null>(null);

export const isAuthenticatedAtom = atom((get) => get(sessionAtom) !== null);

export const sessionHydratedAtom = atom(false);
