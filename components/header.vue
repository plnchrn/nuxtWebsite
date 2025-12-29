<script setup lang="ts">
const props = defineProps({
  isFon: {
    type: Boolean,
    required: false,
  },
});
</script>
<template>
  <header class="header">
    <!--    v-if="props.isFon"-->
    <div v-if="props.isFon" class="header__fon"></div>

    <img src="../imeges/logo.svg" alt="Логотип" class="header__logo" />
    <div class="header__menu">
      <ul class="header__menu__list">
        <li class="item">Gallery</li>
        <li class="item">Prices for services</li>
        <li class="item">About us</li>
        <li class="item">Contact</li>
      </ul>
    </div>
  </header>
</template>
<style scoped lang="scss">
.header {
  position: relative;
  display: flex;
  justify-content: space-between;
  padding-top: 50px;
  padding-right: 110px;
  padding-bottom: 50px;
  padding-left: 110px;
  .header__menu__list {
    display: flex;
    gap: 55px;
    align-self: center;
    justify-content: space-between;
    font-size: 20px;
  }
  .header__logo {
    width: 195px;
    height: 80px;
  }
  .header__menu {
    display: flex;
    align-items: center;
  }
  .header__fon {
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: black;
    border-bottom-right-radius: 80px;
    border-bottom-left-radius: 80px;
  }
}
</style>
