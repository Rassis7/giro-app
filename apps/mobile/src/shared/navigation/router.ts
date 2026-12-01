import { router, type Href } from 'expo-router';

export const navigation = {
  push(href: Href) {
    router.push(href);
  },

  replace(href: Href) {
    router.replace(href);
  },

  back() {
    router.back();
  },

  present(href: Href) {
    router.push(href);
  },

  dismiss() {
    router.back();
  },
};
