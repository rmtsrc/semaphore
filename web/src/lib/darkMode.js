// jsdom (and some browsers) do not implement matchMedia.
const prefersDarkMode = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : {
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  };

export default {
  data() {
    return {
      darkModeListener: null,
    };
  },

  watch: {
    darkMode(val) {
      this.$vuetify.theme.change(val ? 'dark' : 'light');
      // Native scrollbars (and other browser-drawn chrome) follow the theme;
      // otherwise a light scrollbar track shows up on dark pages.
      document.documentElement.style.colorScheme = val ? 'dark' : 'light';
      if (val && !prefersDarkMode.matches) {
        localStorage.setItem('darkMode', '1');
      } else if (!val && prefersDarkMode.matches) {
        localStorage.setItem('darkMode', '0');
      } else {
        localStorage.removeItem('darkMode');
      }
    },
  },

  methods: {
    initDarkMode() {
      const isDarkMode = localStorage.getItem('darkMode');
      if (isDarkMode !== null) {
        this.darkMode = isDarkMode === '1';
      } else {
        this.darkModeListener = (e) => {
          this.darkMode = e.matches;
        };
        prefersDarkMode.addEventListener('change', this.darkModeListener);

        if (prefersDarkMode.matches) {
          this.darkMode = true;
        }
      }
    },
  },

  beforeUnmount() {
    if (this.darkModeListener) {
      prefersDarkMode.removeEventListener('change', this.darkModeListener);
    }
  },
};
