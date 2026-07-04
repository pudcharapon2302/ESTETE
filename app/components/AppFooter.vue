<template>
  <!-- ใช้ bg-primary ตาม Color Palette ที่เราตั้งไว้ -->
  <footer class="bg-primary text-gray-300 py-12 px-6 md:px-12 font-body mt-auto">
    <div class="max-w-7xl mx-auto">
      
      <!-- ========================================== -->
      <!-- ส่วนบน: แบ่งเป็น 4 คอลัมน์ -->
      <!-- ========================================== -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        <!-- คอลัมน์ 1: โลโก้ และ ข้อมูลติดต่อ -->
        <div class="space-y-4">
          <h2 class="text-white text-2xl font-heading font-bold mb-4">REAL E GURUS</h2>
          <p class="text-sm leading-relaxed pr-4">
            Ubon Ratchathani's first professional real estate agency English owned, Thai registered, fully bilingual team.
          </p>
          <div class="text-sm space-y-1 pt-2">
            <p>(+66) 045-252550</p>
            <p>sales@realegurus.com</p>
          </div>
          <!-- ไอคอน Social Media -->
          <div class="flex space-x-3 pt-3">
            <a href="#" class="w-8 h-8 bg-[#1877F2] text-white rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform">f</a>
            <a href="#" class="w-8 h-8 bg-[#06C755] text-white rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform">L</a>
            <a href="#" class="w-8 h-8 bg-[#FF0000] text-white rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform">▶</a>
          </div>
        </div>

        <!-- คอลัมน์ 2: PROPERTIES -->
        <div>
          <!-- หัวข้อมีเส้นใต้บางๆ -->
          <h3 class="text-white text-lg font-heading font-semibold mb-5 border-b border-gray-600 pb-2">PROPERTIES</h3>
          <ul class="space-y-3 text-sm">
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Sale</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Rent</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Commercial</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Land</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Recently Sold</NuxtLink></li>
          </ul>
        </div>

        <!-- คอลัมน์ 3: RESOURCES -->
        <div>
          <h3 class="text-white text-lg font-heading font-semibold mb-5 border-b border-gray-600 pb-2">RESOURCES</h3>
          <ul class="space-y-3 text-sm">
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Sale</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Rent</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Commercial</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Land</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Recently Sold</NuxtLink></li>
          </ul>
        </div>

        <!-- คอลัมน์ 4: COMPANY -->
        <div>
          <h3 class="text-white text-lg font-heading font-semibold mb-5 border-b border-gray-600 pb-2">COMPANY</h3>
          <ul class="space-y-3 text-sm">
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Sale</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">For Rent</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Commercial</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Land</NuxtLink></li>
            <li><NuxtLink to="#" class="hover:text-accent transition duration-200">Recently Sold</NuxtLink></li>
          </ul>
        </div>

      </div>

      <!-- ========================================== -->
      <!-- ส่วนล่าง: ลิขสิทธิ์ และ นโยบาย -->
      <!-- ========================================== -->
      <div class="border-t border-gray-600 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <p>© 2025 Real E Gurus Co., Ltd. All rights reserved.</p>
        <div class="flex space-x-2 mt-4 md:mt-0">
          <NuxtLink to="#" class="hover:text-accent transition duration-200">Privacy Policy</NuxtLink>
          <span>·</span>
          <NuxtLink to="#" class="hover:text-accent transition duration-200">Terms</NuxtLink>
          <span>·</span>
          <NuxtLink to="#" class="hover:text-accent transition duration-200">Sitemap</NuxtLink>
        </div>
      </div>

    </div>
  </footer>
</template>