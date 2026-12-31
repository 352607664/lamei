<script setup>
import { NAV_COUNTRIES, SITE } from '~/data/site'

const route = useRoute()
const mobileOpen = ref(false)

const currentPath = computed(() => route.path)

function isCountryActive(slug) {
  return currentPath.value === `/${slug}` || currentPath.value.startsWith(`/${slug}/`)
}

function closeAll() {
  mobileOpen.value = false
}

watch(() => route.fullPath, () => closeAll())
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <NuxtLink to="/" class="brand" @click="closeAll">
        <img :src="SITE.logo" :alt="SITE.name + ' Logo'" width="46" height="46" />
        <span class="brand-text">
          <span class="brand-name">{{ SITE.name }}</span>
          <span class="brand-slogan">{{ SITE.slogan }}</span>
        </span>
      </NuxtLink>

      <nav class="nav-desktop" aria-label="主导航">
        <div v-for="country in NAV_COUNTRIES" :key="country.slug" class="nav-item">
          <NuxtLink
            :to="`/${country.slug}`"
            class="nav-link"
            :class="{ active: isCountryActive(country.slug) }"
          >
            <span>{{ country.flag }}</span>{{ country.name }}
          </NuxtLink>
        </div>
        <div class="nav-item">
          <NuxtLink
            to="/payment"
            class="nav-link"
            :class="{ active: currentPath === '/payment' || currentPath.endsWith('/payment') }"
          >回款软件</NuxtLink>
        </div>
        <div class="nav-item">
          <NuxtLink to="/faq" class="nav-link" :class="{ active: currentPath === '/faq' }">常见问题</NuxtLink>
        </div>
        <div class="nav-item">
          <NuxtLink to="/about" class="nav-link" :class="{ active: currentPath === '/about' }">关于我们</NuxtLink>
        </div>
      </nav>

      <div class="header-actions">
        <NuxtLink to="/contact" class="btn btn-primary btn-sm">免费对接服务商</NuxtLink>
        <button
          class="nav-toggle"
          type="button"
          :aria-expanded="mobileOpen"
          aria-label="打开菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <span></span>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div class="mobile-menu" :class="{ open: mobileOpen }">
      <NuxtLink
        v-for="country in NAV_COUNTRIES"
        :key="country.slug"
        :to="`/${country.slug}`"
        class="mobile-link"
        :class="{ active: isCountryActive(country.slug) }"
        @click="closeAll"
      >
        <span class="flag">{{ country.flag }}</span>{{ country.name }}
      </NuxtLink>
      <NuxtLink to="/payment" class="mobile-link" @click="closeAll">回款软件</NuxtLink>
      <NuxtLink to="/faq" class="mobile-link" @click="closeAll">常见问题</NuxtLink>
      <NuxtLink to="/about" class="mobile-link" @click="closeAll">关于我们</NuxtLink>
      <div class="mobile-cta">
        <NuxtLink to="/contact" class="btn btn-primary" @click="closeAll">免费对接服务商</NuxtLink>
      </div>
    </div>
  </header>
</template>
