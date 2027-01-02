/** Day is beige, night is dark green. Without a choice, the site follows the device. */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme-preference";

/**
 * Sets data-theme on <html> before the page paints, so there's no flash of the
 * wrong colors. Rendered as an inline script in the layout's <head>.
 */
export const THEME_INIT_SCRIPT = `(function(){var r='light';try{var p=null;try{p=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}r=p==='light'||p==='dark'?p:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){}document.documentElement.dataset.theme=r})();`;
