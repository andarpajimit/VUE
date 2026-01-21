// import Vue from 'vue';
// import App from './App.vue';

// import ViewUI from 'view-design';
// import 'view-design/dist/styles/iview.css';
// import locale from 'view-design/dist/locale/en-US';

// import VueRouter from 'vue-router';
// import ResumeForm from './components/ResumeForm.vue';
// import ResumeSearchPage from './views/ResumeSearchPage.vue';

// Vue.use(ViewUI, { locale });
// Vue.use(VueRouter);

// // const routes = [
// //   { path: '/', component: ResumeForm },
// //   { path: '/search-resumes', component: ResumeSearchPage }
// // ];

// const router = new VueRouter({
//   mode: 'history',
//   routes
// });

// new Vue({
//   router,
//   render: h => h(App)
// }).$mount('#app');
import Vue from 'vue';
import App from './App.vue';

import ViewUI from 'view-design';
import 'view-design/dist/styles/iview.css';
import locale from 'view-design/dist/locale/en-US';

import VueRouter from 'vue-router';
import ResumeForm from './components/ResumeForm.vue';
import ResumeSearch from './views/ResumeSearchPage.vue';
import LandingPage from './views/LandingPage.vue';

Vue.use(ViewUI, { locale });
Vue.use(VueRouter);


const routes = [
  { path: '/', 
    name: 'Home',
    component: LandingPage },
  {
    path: '/ResumeForm',
    name: 'ResumeForm',
    component: ResumeForm
  },
  {
    path: '/search-resumes',
    name: 'ResumeSearch',
    component: ResumeSearch
  }
];


const router = new VueRouter({
  mode: 'history',
  routes
});


new Vue({
  router,
  render: h => h(App)
}).$mount('#app');
