<template>
  <span class="status" :class="status.toLowerCase()">{{ statusText[status] || status }}</span>
</template>

<script setup>
import { statusText } from "../mock/data";

defineProps({
  status: {
    type: String,
    required: true
  }
});
</script>
