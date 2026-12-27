<script setup lang="ts">
import Icon from './Icon.vue'
import { isMac, openSearch } from '../useSearch'
</script>

<template>
  <button type="button" class="NavSearch" aria-label="Search study materials" @click="openSearch()">
    <Icon name="search" :size="16" />
    <span class="NavSearch__label">Search</span>
    <kbd class="NavSearch__kbd">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
  </button>
</template>
