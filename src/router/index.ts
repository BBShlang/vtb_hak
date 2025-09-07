import { createRouter, createWebHistory } from "vue-router"
import { h } from "vue"

// Public
import Home from "@/views/public/HomeView.vue"
import Login from "@/views/public/LoginView.vue"
import Register from "@/views/public/RegisterView.vue"

// Candidate
import Vacancies from "@/views/candidate/VacanciesView.vue"
import Profile from "@/views/candidate/ProfileView.vue"
import Applications from "@/views/candidate/ApplicationsView.vue"
import Interview from "@/views/candidate/InterviewView.vue"

// Employer
import Dashboard from "@/views/employer/DashboardView.vue"
import VacanciesList from "@/views/employer/VacanciesListView.vue"
import VacancyForm from "@/views/employer/VacancyFormView.vue"
import CandidatesList from "@/views/employer/CandidatesListView.vue"
import CandidateDetail from "@/views/employer/CandidateDetailView.vue"
import Analytics from "@/views/employer/AnalyticsView.vue"

const routes = [
  { path: "/", name: "home", component: Home, meta: { hideHeader: true, hideFooter: true } },
  { path: "/login", name: "login", component: Login, meta: { hideHeader: true, hideFooter: true } },
  { path: "/register", name: "register", component: Register, meta: { hideHeader: true, hideFooter: true } },

  // Candidate
  {
    path: "/candidate",
    meta: { role: "candidate" },
    children: [
      { path: "", redirect: "/candidate/vacancies" },
      { path: "vacancies", name: "candidate-vacancies", component: Vacancies },
      { path: "profile", name: "candidate-profile", component: Profile },
      { path: "applications", name: "candidate-applications", component: Applications },
      { path: "interview/:id", name: "candidate-interview", component: Interview, props: true },
    ],
  },

  // Employer
  {
    path: "/employer",
    meta: { role: "employer" },
    children: [
      { path: "dashboard", name: "employer-dashboard", component: Dashboard, meta: { hideHeader: true }},
      { path: "vacancies", name: "employer-vacancies", component: VacanciesList, meta: { hideHeader: true } },
      { path: "vacancies/new", name: "employer-vacancy-new", component: VacancyForm, meta: { hideHeader: true } },
      { path: "candidates", name: "employer-candidates", component: CandidatesList, meta: { hideHeader: true } },
      { path: "candidates/:id", name: "employer-candidate-detail", component: CandidateDetail, meta: { hideHeader: true } },
      { path: "analytics", name: "employer-analytics", component: Analytics, meta: { hideHeader: true } },
    ],
  },

  // 404
  { path: "/:pathMatch(.*)*", name: "not-found", component: () => h("div", "Страница не найдена") }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 🔐 Guard
router.beforeEach((to, from, next) => {
  const userRole = localStorage.getItem("role") // candidate | employer
  if (to.meta.role && to.meta.role !== userRole) {
    return next("/") // редирект на главную
  }
  next()
})

export default router
