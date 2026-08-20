import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#fafafa]">
      <div className="p-3">
        <Sidebar />
      </div>

      <div className="flex-1 overflow-auto p-3">
        <Outlet />
      </div>
    </div>
  )
}
