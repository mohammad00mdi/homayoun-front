module.exports = {
  // ...existing code...
  theme: {
    extend: {
      // ...existing code...
      scrollSnapType: {
        y: 'y mandatory',
      },
      scrollSnapAlign: {
        start: 'start',
      },
    },
  },
  variants: {
    extend: {
      scrollSnapType: ['responsive'],
      scrollSnapAlign: ['responsive'],
    },
  },
}