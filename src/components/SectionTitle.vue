<template>
  <div class="section-title">
    <router-link v-if="to" :to="to" class="title-link">
      {{ title }}
    </router-link>
    <h2 v-else class="title-text">
      {{ title }}
    </h2>
  </div>
</template>

<script>
export default {
  name: "SectionTitle",
  props: {
    title: {
      type: String,
      required: true,
    },
    to: {
      type: String,
      default: "",
    },
  },
};
</script>

<style scoped>
.section-title {
  width: 100%;
  padding: 16px;
}

.title-text {
  font-size: 32px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #000;
  margin: 0;
  text-decoration: none;
}

.title-link {
  font-size: 32px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #000;
  margin: 0;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
  cursor: pointer;
  transition: opacity 0.2s ease;
  display: inline-block;
}

.title-link:hover {
  opacity: 0.7;
}

/* Для мобильных устройств */
@media (max-width: 375px) {
  .section-title {
    padding: 12px;
  }

  .title-text,
  .title-link {
    font-size: 24px;
  }

  .title-link {
    text-underline-offset: 6px;
  }
}
</style>
