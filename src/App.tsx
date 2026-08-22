import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { CategoriesPage } from './pages/CategoriesPage'
import { CommentsPage } from './pages/CommentsPage'
import { ContentPage } from './pages/ContentPage'
import { DashboardPage } from './pages/DashboardPage'
import { EditorPage } from './pages/EditorPage'
import { MediaPage } from './pages/MediaPage'
import { SettingsPage } from './pages/SettingsPage'
import { TeamPage } from './pages/TeamPage'

export default function App() {
  return <BrowserRouter><Routes><Route element={<AppShell/>}><Route index element={<DashboardPage/>}/><Route path="content" element={<ContentPage/>}/><Route path="media" element={<MediaPage/>}/><Route path="categories" element={<CategoriesPage/>}/><Route path="comments" element={<CommentsPage/>}/><Route path="team" element={<TeamPage/>}/><Route path="settings" element={<SettingsPage/>}/></Route><Route path="content/new" element={<EditorPage/>}/><Route path="content/:id/edit" element={<EditorPage/>}/></Routes></BrowserRouter>
}
