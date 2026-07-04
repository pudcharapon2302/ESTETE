<template>
  <header class="w-full text-white">
    
    <!-- ========================================== -->
    <!-- Top Bar (ชั้นบน) : ข้อมูลติดต่อ -->
    <!-- ========================================== -->
    <!-- ใช้สี primary แต่ปรับให้เข้มขึ้นนิดนึงเพื่อแบ่งสัดส่วนกับชั้นล่าง -->
    <div class="bg-[#051726] py-2 px-4 md:px-8 text-[13px] flex flex-col md:flex-row justify-between items-center border-b border-white/10">
      
      <div class="flex items-center space-x-4 mb-2 md:mb-0 text-gray-300">
        <span>(+66) 000-000000 | 000-900-0000</span>
        <span class="text-gray-600">|</span>
        <span>sales@realegurus.com</span>
      </div>

      <div class="flex items-center space-x-4 text-gray-300">
        <!-- ใส่ Hover effect เป็นสี accent (สีทอง) -->
        <NuxtLink to="/login" class="hover:text-accent transition duration-200">Login</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Favorites</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Contact</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Language</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Edit Profile</NuxtLink>
        
        <!-- CTA Button ใช้สี secondary (Emerald Green) -->
        <NuxtLink to="/register" class="bg-secondary hover:bg-secondary/90 text-white px-4 py-1.5 rounded font-medium transition duration-200 shadow-sm">
          Register
        </NuxtLink>

        <!-- ไอคอนโซเชียล -->
        <div class="flex space-x-2 pl-2">
          <a href="#" class="w-6 h-6 bg-white/10 hover:bg-accent hover:text-primary text-white rounded-full flex items-center justify-center text-xs font-bold transition duration-200">f</a>
          <a href="#" class="w-6 h-6 bg-white/10 hover:bg-accent hover:text-primary text-white rounded-full flex items-center justify-center text-xs font-bold transition duration-200">L</a>
          <a href="#" class="w-6 h-6 bg-white/10 hover:bg-accent hover:text-primary text-white rounded-full flex items-center justify-center text-xs font-bold transition duration-200">▶</a>
        </div>
      </div>
    </div>

    <!-- ========================================== -->
    <!-- Bottom Bar (ชั้นล่าง) : โลโก้ และ เมนูหลัก -->
    <!-- ========================================== -->
    <!-- ใช้สี primary ตาม Brand Identity -->
    <div class="bg-primary py-4 px-4 md:px-8 flex items-center">
      
      <div class="mr-6">
        <NuxtLink to="/" class="text-2xl font-heading font-bold tracking-wider">REAL E GURUS</NuxtLink>
        <p class="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Ubon Ratchathani</p>
      </div>

      <div class="hidden md:block h-8 w-px bg-white/20 mx-4"></div>

      <nav class="hidden md:flex space-x-6 text-sm font-medium text-gray-200">
        <!-- เปลี่ยน Hover effect เป็นสี accent (สีทอง) ให้ดูพรีเมียม -->
        <NuxtLink to="/" class="hover:text-accent transition duration-200">Home</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">For Sale</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">For Rent</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Agents</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Resources</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Contact</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Commercial</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">Services</NuxtLink>
        <NuxtLink to="#" class="hover:text-accent transition duration-200">FAQ</NuxtLink>
      </nav>
    </div>
    
  </header>
</template>