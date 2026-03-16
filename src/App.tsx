import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom"
import { HomePage } from "./pages/HomePage"
import { ProfilesPage } from "./pages/ProfilesPage"
import { ProfilePage } from "./pages/ProfilePage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { Layout } from "./components/Layout"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { AboutPage } from "./pages/AboutPage"
import { LoginPage } from "./pages/LoginPage"


enum RouteNames {
  PROFILES = '/profiles',
  LOGIN = '/login',
  ABOUT = "/about",
}

const router = createBrowserRouter([
  {
    Component: ProtectedRoute,
    children: [
      {
        Component: Layout,
        children: [
          { path: '/', Component: HomePage },
          {
            path: RouteNames.PROFILES,
            Component: ProfilesPage,
            children: [
              {
                index: true, element: <Navigate to="1" replace />
              },
              { path: ':profileId', Component: ProfilePage }
            ]
          },
          { path: '*', Component: NotFoundPage }
        ]
      }
    ]
  },
  { path: RouteNames.LOGIN, Component: LoginPage },
  { path: RouteNames.ABOUT, Component: AboutPage },
])

export const App = () => {
  return (
    <RouterProvider router={router} />
  )
}
