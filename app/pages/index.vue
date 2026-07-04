<template>
  <div>
    <!-- ========================================== -->
    <!-- Hero Section (แบบมีรูปภาพพื้นหลัง) -->
    <!-- ========================================== -->
    <header class="relative bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center text-white text-center py-32 px-4">
      
      <!-- ฟิลเตอร์สีทึบ (Overlay) -->
      <div class="absolute inset-0 bg-primary/75"></div>
      
      <!-- เนื้อหา -->
      <div class="relative z-10">
        <h1 class="text-white mb-4 drop-shadow-md">Find Your Perfect Property in Ubon</h1>
        <p class="mb-10 text-gray-200 text-lg drop-shadow">Trained bilingual agents, English & Thai</p>
        
        <div class="bg-white p-4 rounded-xl shadow-2xl max-w-4xl mx-auto flex flex-wrap gap-3 text-gray-800 text-left">
          <select class="p-3 border border-gray-200 rounded-lg flex-1 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary cursor-pointer">
            <option>All type</option>
            <option>House</option>
            <option>Condo</option>
            <option>Land</option>
          </select>
          <select class="p-3 border border-gray-200 rounded-lg flex-1 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary cursor-pointer">
            <option>All areas in Ubon</option>
            <option>Mueang</option>
            <option>Warin Chamrap</option>
            <option>Det Udom</option>
          </select>
          <button class="bg-secondary hover:bg-secondary/90 text-white px-10 py-3 rounded-lg font-bold transition duration-200 shadow-md">
            Search
          </button>
        </div>
      </div>
    </header>

    <!-- ========================================== -->
    <!-- Hot Properties Section -->
    <!-- ========================================== -->
    <main class="max-w-6xl mx-auto py-16 px-4">
      <h2 class="mb-10 text-center md:text-left">Hot Properties - Must See</h2>
      
      <p v-if="pending" class="text-center text-gray-500 animate-pulse">กำลังโหลดข้อมูล...</p>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div v-for="property in properties" :key="property.id" class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
          
          <div class="h-56 bg-gray-200 relative overflow-hidden">
            <img v-if="property.image_url" :src="property.image_url" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <span class="absolute top-4 left-4 bg-accent text-primary text-xs font-bold px-3 py-1.5 rounded shadow-sm tracking-wide">
              {{ property.status }}
            </span>
          </div>
          
          <div class="p-6">
            <h3 class="text-[20px] mb-1 truncate group-hover:text-secondary transition-colors duration-200">{{ property.title }}</h3>
            <p class="text-sm text-gray-500 mb-5 truncate">{{ property.address }}</p>
            
            <div class="text-2xl font-bold text-primary mb-5">
              ฿ {{ property.price ? property.price.toLocaleString() : 'N/A' }}
            </div>
            
            <div class="flex justify-between text-sm text-gray-600 border-t border-gray-100 pt-4">
              <span class="flex items-center gap-1"><span class="text-accent text-lg">🛏️</span> {{ property.bedrooms || 0 }} Bed</span>
              <span class="flex items-center gap-1"><span class="text-accent text-lg">🛁</span> {{ property.bathrooms || 0 }} Bath</span>
              <span class="flex items-center gap-1"><span class="text-accent text-lg">📐</span> {{ property.area_sqm || 0 }} SqM</span>
            </div>
            
            <NuxtLink :to="`/property/${property.id}`" class="block w-full text-center mt-6 bg-secondary hover:bg-secondary/90 text-white font-semibold py-3 rounded-lg transition duration-200">
              View Detail
            </NuxtLink>
          </div>
        </div>

      </div>
    </main>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient()

// ดึงข้อมูล
const { data: properties, pending } = await useAsyncData('properties', async () => {
  const { data } = await supabase.from('properties').select('*').order('id', { ascending: false })
  return data
})
</script>