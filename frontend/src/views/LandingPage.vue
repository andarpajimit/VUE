<template>
    <div class="landing-container">
      <img src="../assets/logo.png" alt="Logo" class="logo" />
  
      <h1>Welcome to Resume Portal</h1>
  
      <div class="button-group">
        <Button type="primary" size="large" @click="goToSubmit">Submit Resume</Button>
        <Button size="large" @click="goToSearch">Search Resume</Button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'LandingPage',
    methods: {
      goToSubmit() {
        this.$router.push('/ResumeForm');
      },
      goToSearch() {
        this.$router.push('/search-resumes');
      }
    }
  };
  </script>
  
  <style scoped>
  .landing-container {
    text-align: center;
    margin-top: 60px;
  }
  
  .logo {
    width: 150px;
    margin-bottom: 20px;
  }
  
  .button-group {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 30px;
  }
  </style>
  