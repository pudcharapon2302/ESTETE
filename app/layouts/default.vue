<template>
  <div class="min-h-screen flex flex-col">
    
    <!-- แถบเมนูด้านบน (จะอยู่ทุกหน้า) -->
    <AppNavbar />
    
    <!-- พื้นที่เนื้อหาหลัก -->
    <main class="flex-grow">
      <!-- <slot /> คือจุดที่ Nuxt จะเอาเนื้อหาจากโฟลเดอร์ pages มาแทรกให้แบบอัตโนมัติ -->
      <slot />
    </main>

    <!-- แถบด้านล่างสุด (จะอยู่ทุกหน้า) -->
    <AppFooter />
    
  </div>
</template>