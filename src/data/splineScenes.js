/**
 * =========================================================================
 *  CENTRAL SPLINE 3D SCENE CONFIGURATION
 *  Paste your published `.splinecode` URLs from https://app.spline.design
 *  in ONE place right here.
 *
 *  HOW IT WORKS:
 *  - While a `url` is empty (''), the website automatically displays a
 *    rich, interactive CSS 3D fallback scene (floating glass heart,
 *    metallic silver 3D "21", and interactive 3D midnight-blue gift box).
 *  - As soon as you paste your real Spline scene URL below, the website
 *    lazy-loads that Spline scene when its section enters the viewport,
 *    and still keeps the interactive fallback if offline or if loading fails.
 *
 *  IMPORTANT: No placeholder fake Spline URLs are included here so we
 *  never pretend a remote Spline scene exists before you publish yours.
 *  See README.md for step-by-step instructions to build all 3 scenes!
 * =========================================================================
 */

export const splineScenes = {
  // Section 1: Floating translucent glass heart + midnight-blue stars
  welcome: {
    url: '', // Example: 'https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode'
    label: 'Welcome Glass Heart 3D Scene',
  },

  // Sections 2 & 6: Metallic silver & icy-blue 3D number "21"
  birthday21: {
    url: '', // Example: 'https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode'
    label: 'Metallic Silver 21 3D Scene',
  },

  // Section 8: Midnight-blue gift box with silver ribbon & open animation
  giftBox: {
    url: '', // Example: 'https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode'
    label: 'Interactive 3D Gift Box Scene',
    // Optional: name of the object or event inside your Spline file to trigger on click
    openEventName: 'OpenGift',
  },
};
