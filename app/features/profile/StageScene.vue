<template>
  <!-- One scene per theme: sun and clouds, moon and stars, planet with a ring. Tokens show the active one. -->
  <svg
    class="stage-scene"
    viewBox="0 0 400 600"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        v-for="body in ['sun', 'moon', 'planet']"
        :id="`scene-${body}`"
        :key="body"
        x2="1"
        y2="1"
      >
        <stop :class="`stage-scene__${body}-from`" offset="0" />
        <stop :class="`stage-scene__${body}-to`" offset="1" />
      </linearGradient>
      <path id="scene-spark" d="M0-14C1-5 5-1 14 0 5 1 1 5 0 14-1 5-5 1-14 0-5-1-1-5 0-14Z" />
    </defs>
    <g class="stage-scene__light" :style="{ '--depth': -8 }">
      <circle cx="200" cy="270" r="165" fill="url(#scene-sun)" />
    </g>
    <g class="stage-scene__light stage-scene__plate" :style="{ '--depth': 26 }">
      <circle cx="58" cy="150" r="22" />
      <circle cx="86" cy="140" r="28" />
      <circle cx="118" cy="152" r="20" />
      <rect x="40" y="150" width="96" height="22" rx="11" />
    </g>
    <g class="stage-scene__light stage-scene__plate" :style="{ '--depth': -34 }">
      <circle cx="318" cy="400" r="18" />
      <circle cx="342" cy="390" r="24" />
      <circle cx="368" cy="402" r="16" />
      <rect x="300" y="400" width="82" height="18" rx="9" />
    </g>
    <g class="stage-scene__dark" :style="{ '--depth': -8 }">
      <circle cx="200" cy="270" r="165" fill="url(#scene-moon)" />
      <g class="stage-scene__crater">
        <circle cx="150" cy="210" r="26" />
        <circle cx="250" cy="330" r="34" />
        <circle cx="262" cy="190" r="14" />
        <circle cx="140" cy="340" r="12" />
      </g>
    </g>
    <g class="stage-scene__dark stage-scene__plate" :style="{ '--depth': 28 }">
      <use href="#scene-spark" x="60" y="110" />
      <use href="#scene-spark" x="330" y="440" />
      <use href="#scene-spark" x="350" y="150" />
      <circle cx="40" cy="380" r="3" />
      <circle cx="372" cy="90" r="3" />
      <circle cx="90" cy="470" r="2.5" />
    </g>
    <g class="stage-scene__multicolor" :style="{ '--depth': -8 }">
      <circle cx="200" cy="280" r="130" fill="url(#scene-planet)" />
    </g>
    <g class="stage-scene__multicolor stage-scene__ring" :style="{ '--depth': 14 }">
      <ellipse
        cx="200"
        cy="290"
        rx="205"
        ry="48"
        stroke-width="12"
        transform="rotate(-16 200 290)"
      />
    </g>
    <g class="stage-scene__multicolor stage-scene__star" :style="{ '--depth': 30 }">
      <use href="#scene-spark" x="56" y="120" />
      <use href="#scene-spark" x="352" y="150" />
      <use href="#scene-spark" x="344" y="470" />
      <circle cx="48" cy="400" r="3.5" />
    </g>
  </svg>
</template>

<style lang="scss" scoped>
.stage-scene {
  position: absolute;
  inset: 0;
  z-index: -1;
  inline-size: 100%;
  block-size: 100%;
  overflow: visible;

  // --px / --py come from the stage (pointer parallax); --depth is how far each layer moves.
  > g {
    translate: calc(var(--px, 0) * var(--depth, 0) * 1px) calc(var(--py, 0) * var(--depth, 0) * 1px);
    transition: translate var(--motion-parallax) var(--ease-out);
  }

  &__light {
    display: var(--show-light);
  }

  &__dark {
    display: var(--show-dark);
  }

  &__multicolor {
    display: var(--show-multicolor);
  }

  &__plate {
    fill: var(--color-plate);
  }

  &__crater {
    fill: var(--scene-crater);
  }

  &__ring {
    fill: none;
    stroke: var(--scene-ring);
  }

  &__star {
    fill: var(--scene-star);
  }

  @each $body in sun, moon, planet {
    &__#{$body}-from {
      stop-color: var(--scene-#{$body}-from);
    }

    &__#{$body}-to {
      stop-color: var(--scene-#{$body}-to);
    }
  }
}
</style>
