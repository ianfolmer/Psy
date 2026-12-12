import Home from './pages/Home'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export interface RouteConfig {
  path: string
  label: string
  element: React.ReactNode
  showInNav: boolean
  layout: 'default' | 'bare'
}

export const routes: RouteConfig[] = [
  {
    path: '/',
    label: 'Главная',
    element: <Home />,
    showInNav: true,
    layout: 'default'
  },
  {
    path: '/contact',
    label: 'Контакты',
    element: <Contact />,
    showInNav: true,
    layout: 'default'
  },
  {
    path: '*',
    label: '404',
    element: <NotFound />,
    showInNav: false,
    layout: 'default'
  }
]
