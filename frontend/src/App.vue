<script setup>
  
</script>

<template>
  
  <nav>
    <RouterLink to="/api/">Home</RouterLink> | 
    <RouterLink to="/api/about">About</RouterLink> |
    <RouterLink to="/api/login">Login</RouterLink> | 
    <RouterLink to="/api/artist">Artist</RouterLink> | 
    <RouterLink to="/api/album">Album</RouterLink> | 
    <RouterLink to="/api/label">Label</RouterLink> | 
    <RouterLink to="/api/personnel">Personnel</RouterLink>
  </nav>
  
  <div id="app">      
    <RouterView />
  </div>  
</template>

